-- BÀI TẬP BỔ TRỢ CHO MỌI EM (Thùy 14/12 — bước 2 của đợt đổi logic, DEVLOG 2026-12-14 "Bài tập bổ trợ: Thùy đổi logic").
--   Thùy: "Ko cần chế độ luyện đề. Mọi học sinh đều có thể có chế độ Giao bài tập bổ trợ" ·
--         "phân biệt ra 2 loại: 1 là phải đi bổ trợ L1–L4, còn giao bài tập bổ trợ nghĩa là giao thêm, ko tính bổ trợ yếu" · hai nút song song.
--   Trước (mig 202612042141): giao bài tập chỉ cho lớp lop.giai_doan = 'luyen_de' và THAY cho chốt xếp ca; 0 / 77 lớp bật ⇒ không ai dùng được.
--   Nay: 5 hàm dưới đây thôi đọc giai đoạn của lớp. Thân hàm lấy từ định nghĩa ĐANG CHẠY (pg_get_functiondef 14/12), chỉ đổi đúng các đoạn nêu ở từng mục.
--   KHÔNG xoá gì: cột lop.giai_doan, bảng lop_giai_doan_log, hàm _bt_lop_luyen_de / fn_lop_giai_doan_dat còn nguyên (gỡ ở bước 4, theo Luật xoá).
--   Chưa đụng (bước sau): fn_lop_bo_tro_lich_luu + phần 'buoi' của fn_hs_bai_tap_bo_tro (buổi bổ trợ của lớp — bước 5) · fn_luyen_de_giao (bước 4).
--   Quyền gọi không đổi (create or replace giữ nguyên ACL). Không đổi bảng, không đổi dữ liệu.

-- ── 1. fn_bt_giao_bai_tap — bỏ cổng "lớp phải ở giai đoạn luyện đề": mọi em đang học môn đều được giao bài tập bổ trợ ──
CREATE OR REPLACE FUNCTION public.fn_bt_giao_bai_tap(p_hs uuid, p_mon text, p_nhom text[], p_ghi_chu text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_lop record; v_me uuid := public.current_nhan_su_id(); v_nhom jsonb; v_kl uuid; e jsonb; v_id uuid; v_lan integer;
  v_moi integer := 0; v_nhac integer := 0; v_ra jsonb := '[]'::jsonb; v_dang text[];
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  select * into v_lop from public._btk_lop_hs(p_hs, p_mon);
  if v_lop.khoi is null then raise exception 'Em không học lớp % nào đang mở.', p_mon; end if;
  if not public._bt_duoc_chot(p_mon, v_lop.khoi) then
    raise exception 'Chỉ trưởng khối % môn % (hoặc trưởng bộ môn) giao bài tập bổ trợ.', v_lop.khoi, p_mon using errcode = '42501'; end if;
  if coalesce(cardinality(p_nhom), 0) = 0 then raise exception 'Chọn ít nhất 1 nhóm.'; end if;
  v_nhom := public._btk_nhom_chup(p_hs, p_mon, p_nhom);
  if v_nhom is null or jsonb_array_length(v_nhom) <> (select count(distinct x) from unnest(p_nhom) x) then
    raise exception 'Có nhóm không có trong bản đồ môn %.', p_mon; end if;

  insert into bo_tro_ket_luan (hoc_sinh_id, mon, khoi, kieu, de_xuat_id, ghi_chu, nguoi, hinh_thuc)
  values (p_hs, p_mon, v_lop.khoi, 'chot', null, coalesce(btrim(p_ghi_chu), ''), v_me, 'tu_lam') returning id into v_kl;

  for e in select * from jsonb_array_elements(v_nhom) loop
    select id into v_id from bt_nhom_treo where hoc_sinh_id = p_hs and mon = p_mon and ma_nhom = e->>'ma' and dong_at is null for update;
    if v_id is null then
      select g.dang into v_dang from public._bt_nhom_treo_dang_goi_y(p_hs, p_mon, array[e->>'ma']) g;
      insert into bt_nhom_treo (hoc_sinh_id, mon, khoi, lop_id, ma_nhom, nhom, dang, giao_boi)
      values (p_hs, p_mon, v_lop.khoi, v_lop.lop_id, e->>'ma', e, coalesce(v_dang, '{}'), v_me) returning id into v_id;
      v_lan := 1; v_moi := v_moi + 1;
    else
      select coalesce(max(lan), 0) + 1 into v_lan from bt_nhom_treo_giao where nhom_treo_id = v_id;
      v_nhac := v_nhac + 1;
    end if;
    insert into bt_nhom_treo_giao (nhom_treo_id, ket_luan_id, lan, nguoi) values (v_id, v_kl, v_lan, v_me);
    v_ra := v_ra || jsonb_build_object('id', v_id, 'ma', e->>'ma', 'ten', e->>'ten', 'lan', v_lan);
  end loop;
  return jsonb_build_object('ket_luan_id', v_kl, 'moi', v_moi, 'nhac_lai', v_nhac, 'nhom', v_ra);
end $function$;

-- ── 2. fn_bt_chot — bỏ chặn lớp luyện đề: Chốt bổ trợ (xếp ca L1–L4) và Giao bài tập bổ trợ đứng song song ──
CREATE OR REPLACE FUNCTION public.fn_bt_chot(p_hs uuid, p_mon text, p_nhom text[], p_muc integer, p_uu_tien integer, p_ghi_chu text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_lop record; v_mo bo_tro_de_xuat; v_nhom jsonb; v_id uuid; v_me uuid := public.current_nhan_su_id();
  v_kieu text := 'chot'; v_lv_cu smallint; v_nhe uuid; v_n integer;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  select * into v_lop from public._btk_lop_hs(p_hs, p_mon);
  if v_lop.khoi is null then raise exception 'Em không học lớp % nào đang mở.', p_mon; end if;
  if not public._bt_duoc_chot(p_mon, v_lop.khoi) then
    raise exception 'Chỉ trưởng khối % môn % (hoặc trưởng bộ môn) chốt bổ trợ.', v_lop.khoi, p_mon using errcode = '42501'; end if;
  if coalesce(cardinality(p_nhom), 0) = 0 then raise exception 'Chọn ít nhất 1 nhóm.'; end if;
  if p_muc is null or p_muc not in (1, 2, 3, 4) or p_uu_tien is null or p_uu_tien not in (1, 2, 3) then raise exception 'Mức / ưu tiên không hợp lệ.'; end if;
  v_nhom := public._btk_nhom_chup(p_hs, p_mon, p_nhom);
  if v_nhom is null then raise exception 'Nhóm không có trong bản đồ.'; end if;

  select * into v_mo from bo_tro_de_xuat where hoc_sinh_id = p_hs and mon = p_mon and trang_thai = 'da_duyet' and dong_at is null for update;

  if v_mo.id is not null then
    v_kieu := 'sua';
    if public._bt_em_da_co_mat(v_mo.id) then raise exception 'Em đã có mặt ở ca — không sửa được nữa; chờ ca xong rồi chốt hoạt động kế tiếp.'; end if;
    if (v_mo.muc = 1) = (p_muc = 1) then
      -- ── cùng đường: sửa TẠI CHỖ ──
      update bo_tro_de_xuat set nhom = v_nhom, muc = p_muc, uu_tien = p_uu_tien, ghi_chu = coalesce(p_ghi_chu, ''), updated_at = now() where id = v_mo.id;
      if v_mo.muc <> p_muc then
        select level into v_lv_cu from hs_level where hoc_sinh_id = p_hs and mon = p_mon and loai = 'kien_thuc';
        insert into hs_level_log (hoc_sinh_id, mon, loai, level_cu, level_may_de_xuat, ly_do_may, level_chot, ly_do_nguoi, actor)
        values (p_hs, p_mon, 'kien_thuc', coalesce(v_lv_cu, 0), null, jsonb_build_object('nguon', 'sua_hoat_dong', 'de_xuat_id', v_mo.id), p_muc, 'Trưởng khối sửa mức hoạt động bổ trợ', public.jwt_uid());
        insert into hs_level (hoc_sinh_id, mon, loai, level, updated_at) values (p_hs, p_mon, 'kien_thuc', p_muc, now())
        on conflict (hoc_sinh_id, mon, loai) do update set level = excluded.level, updated_at = now();
      end if;
      if p_muc >= 2 and v_mo.case_id is not null then
        update bo_tro_yeu set uu_tien = p_uu_tien where id = v_mo.case_id;
        -- dạng chưa dạy của lần chốt cũ: bỏ, đổ lại theo nhóm mới (dòng suy ra từ nhóm, chưa mang kết quả nào)
        delete from bo_tro_yeu_dang where bo_tro_yeu_id = v_mo.case_id and nguon = 'duyet' and day_at is null and dong_at is null;
        v_n := public._btk_do_dang(v_mo.case_id, p_hs, p_mon, p_nhom);
        update bo_tro_de_xuat set so_dang = (select count(*) from bo_tro_yeu_dang where bo_tro_yeu_id = v_mo.case_id and dong_at is null) where id = v_mo.id;
        update buoi_hoc_hs hh set don_vi = public._ca_bo_tro_don_vi('yeu', p_hs, p_mon)
          from buoi_hoc b where b.id = hh.buoi_hoc_id and hh.bo_tro_yeu_id = v_mo.case_id and b.trang_thai = 'mo' and b.danh_gia_xong_at is null and hh.don_vi is not null;
      elsif p_muc = 1 then
        -- lần xếp sau giờ đang sống mà CHƯA soạn bài ⇒ đổ lại dạng theo nhóm mới; đã soạn thì giữ bài đã soạn
        select y.id into v_nhe from bo_tro_yeu y where y.de_xuat_id = v_mo.id and y.trang_thai = 'nhe_mo'
           and not exists (select 1 from buoi_hoc_hs hh join bai_test bt on bt.buoi_hoc_id = hh.buoi_hoc_id where hh.bo_tro_yeu_id = y.id) limit 1;
        if v_nhe is not null then
          delete from bo_tro_yeu_dang where bo_tro_yeu_id = v_nhe and day_at is null and dong_at is null;
          perform public.fn_btnhe_fill_dang(v_nhe);
        end if;
        update bo_tro_de_xuat set so_dang = (select count(*) from public._btnhe_dang_chot(p_hs, p_mon)) where id = v_mo.id;
      end if;
      v_id := v_mo.id;
    end if;
    -- đổi đường: rơi xuống "chốt mới" — _btk_duyet_chay tự huỷ hoạt động cũ (huỷ buổi chưa học) rồi mở hoạt động mới
  end if;

  if v_id is null then
    select id into v_id from bo_tro_de_xuat where hoc_sinh_id = p_hs and mon = p_mon and trang_thai in ('nhap', 'cho_duyet', 'tra_lai') for update;
    if v_id is null then
      insert into bo_tro_de_xuat (hoc_sinh_id, mon, khoi, lop_id, nhom, muc, uu_tien, ghi_chu, tao_boi, trang_thai, gui_boi, gui_at)
      values (p_hs, p_mon, v_lop.khoi, v_lop.lop_id, v_nhom, p_muc, p_uu_tien, coalesce(p_ghi_chu, ''), v_me, 'cho_duyet', v_me, now())
      returning id into v_id;
    else
      update bo_tro_de_xuat set nhom = v_nhom, muc = p_muc, uu_tien = p_uu_tien, ghi_chu = coalesce(p_ghi_chu, ''), khoi = v_lop.khoi, lop_id = v_lop.lop_id,
             trang_thai = 'cho_duyet', gui_boi = v_me, gui_at = now(), ly_do_tra = null, updated_at = now()
       where id = v_id;
    end if;
    perform public._btk_duyet_chay(v_id);
  end if;

  insert into bo_tro_ket_luan (hoc_sinh_id, mon, khoi, kieu, de_xuat_id, ghi_chu, nguoi)
  values (p_hs, p_mon, v_lop.khoi, v_kieu, v_id, coalesce(p_ghi_chu, ''), v_me);
  return jsonb_build_object('id', v_id, 'kieu', v_kieu, 'muc', p_muc);
end $function$;

-- ── 3. fn_bt_ket_luan — bỏ nhánh lớp luyện đề ──
CREATE OR REPLACE FUNCTION public.fn_bt_ket_luan(p_hs uuid, p_mon text, p_kieu text, p_ghi_chu text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v_lop record; v_mo uuid; v_me uuid := public.current_nhan_su_id(); v_id uuid;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  select * into v_lop from public._btk_lop_hs(p_hs, p_mon);
  if v_lop.khoi is null then raise exception 'Em không học lớp % nào đang mở.', p_mon; end if;
  if not public._bt_duoc_chot(p_mon, v_lop.khoi) then
    raise exception 'Chỉ trưởng khối % môn % (hoặc trưởng bộ môn) kết luận.', v_lop.khoi, p_mon using errcode = '42501'; end if;
  if p_kieu is null or p_kieu not in ('khong_can', 'giu') then raise exception 'Kết luận phải là khong_can | giu.'; end if;

  -- 14/12 (Thùy): bài tập bổ trợ = giao THÊM, không tính bổ trợ yếu ⇒ kết luận "không cần / giữ nguyên" chỉ xét hoạt động L1–L4 đang mở;
  -- nhóm bài tập đang treo không chặn "không cần bổ trợ" và không phải thứ để "giữ nguyên".
  select id into v_mo from bo_tro_de_xuat where hoc_sinh_id = p_hs and mon = p_mon and trang_thai = 'da_duyet' and dong_at is null;
  if p_kieu = 'khong_can' and v_mo is not null then raise exception 'Em đang có hoạt động bổ trợ mở — chọn Giữ nguyên, Sửa hoặc Huỷ.'; end if;
  if p_kieu = 'giu' and v_mo is null then raise exception 'Em không có hoạt động bổ trợ nào đang mở.'; end if;
  insert into bo_tro_ket_luan (hoc_sinh_id, mon, khoi, kieu, de_xuat_id, ghi_chu, nguoi)
  values (p_hs, p_mon, v_lop.khoi, p_kieu, v_mo, coalesce(btrim(p_ghi_chu), ''), v_me) returning id into v_id;
  return jsonb_build_object('id', v_id, 'kieu', p_kieu);
end $function$;

-- ── 4. _ho_so_ngay — bỏ cờ luyen_de, thêm ket_luan.hinh_thuc (ca | tu_lam) ──
CREATE OR REPLACE FUNCTION public._ho_so_ngay(p_hs uuid, p_mon text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_hn date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  v_khoi text; v_kl record; v_moc record; v_tu timestamptz; v_ls jsonb;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  select x.khoi into v_khoi from public._btk_lop_hs(p_hs, p_mon) x;
  select k.tao_at, k.kieu, k.nguoi, k.ghi_chu, k.hinh_thuc, n.ho_ten into v_kl
    from bo_tro_ket_luan k left join nhan_su n on n.id = k.nguoi
   where k.hoc_sinh_id = p_hs and k.mon = p_mon order by k.tao_at desc limit 1;
  -- 04/12 (2): mốc ĐÃ XEM = lần mở hồ sơ (ho_so_da_xem) hoặc kết luận gần nhất; "chưa xem" tính trong 7 ngày
  select m.at, m.kieu, m.nguoi, n.ho_ten into v_moc from public._bt_moc_xem(p_hs, p_mon) m left join nhan_su n on n.id = m.nguoi;
  v_tu := greatest(coalesce(v_moc.at, '-infinity'), now() - interval '7 days');
  v_ls := public._bt_lich_su_hs(p_hs, p_mon, v_hn - 90);

  return jsonb_build_object(
    'khoi', v_khoi,
    -- 14/12 (Thùy): bài tập bổ trợ (nhóm treo, giao thêm) đứng SONG SONG với "Kế hoạch đang triển khai" (L1–L4) cho mọi em — không còn cờ luyen_de
    'bai_tap', public._bt_nhom_treo_ds(p_hs, p_mon),
    'quyen_chot', v_khoi is not null and public._bt_duoc_chot(p_mon, v_khoi),
    'ket_luan', case when v_kl.tao_at is not null then jsonb_build_object('at', v_kl.tao_at, 'kieu', v_kl.kieu, 'hinh_thuc', v_kl.hinh_thuc, 'nguoi', v_kl.ho_ten, 'ghi_chu', v_kl.ghi_chu,
                                                                         'hom_nay', (v_kl.tao_at at time zone 'Asia/Ho_Chi_Minh')::date = v_hn) end,
    'xem', case when v_moc.at is not null then jsonb_build_object('at', v_moc.at, 'kieu', v_moc.kieu, 'nguoi', v_moc.ho_ten,
                                                                  'hom_nay', (v_moc.at at time zone 'Asia/Ho_Chi_Minh')::date = v_hn) end,
    'moi_tu', (select (min(e.at) at time zone 'Asia/Ho_Chi_Minh')::date from public._bt_su_kien(p_hs, p_mon, v_tu) e
                where not (e.loai in ('ghi_chu', 'huy') and e.nguoi is not distinct from v_moc.nguoi)),
    -- Mới nhất: sự kiện 7 ngày (Thùy 04/12 "tối đa 1 tuần"), mới nhất trước; `moi` = xảy ra sau lần xem / kết luận gần nhất
    'su_kien', (select coalesce(jsonb_agg(x.j order by x.at desc), '[]'::jsonb) from (
        select e.at, jsonb_build_object('loai', e.loai, 'id', e.ref, 'at', e.at, 'ngay', (e.at at time zone 'Asia/Ho_Chi_Minh')::date,
                 'moi', e.at > v_tu and not (e.loai in ('ghi_chu', 'huy') and e.nguoi is not distinct from v_moc.nguoi))
               || coalesce(case e.loai
                    when 'ca' then (
                      select jsonb_build_object('ca_loai', b.loai, 'ca_ngay', b.ngay, 'diem_danh', hh.diem_danh, 'huy', b.trang_thai = 'huy', 'nguoi', ns.ho_ten,
                               'muc', case when b.loai = 'bo_tro_nhe' then 1 else (select d.muc from bo_tro_yeu y join bo_tro_de_xuat d on d.id = y.de_xuat_id where y.id = hh.bo_tro_yeu_id) end,
                               'nhom', (select string_agg(n->>'ten', ' · ') from bo_tro_yeu y join bo_tro_de_xuat d on d.id = y.de_xuat_id cross join lateral jsonb_array_elements(d.nhom) n where y.id = hh.bo_tro_yeu_id),
                               'so_dang', (select count(*)::int from bo_tro_yeu_dang x where x.bo_tro_yeu_id = hh.bo_tro_yeu_id and x.day_buoi_id = b.id),
                               'het_yeu', (select count(*)::int from bo_tro_yeu_dang x join mastery_luu_san m on m.hoc_sinh_id = p_hs and m.btvn and m.cap = 'dang' and m.nut = x.ma_dang
                                            where x.bo_tro_yeu_id = hh.bo_tro_yeu_id and x.day_buoi_id = b.id and m.muc <> 'yeu'),
                               'test_dung', t.dung, 'test_tong', t.tong, 'nhan_xet', nullif(btrim(dg.nhan_xet), ''))
                        from buoi_hoc b join buoi_hoc_hs hh on hh.buoi_hoc_id = b.id and hh.hoc_sinh_id = p_hs
                        left join nhan_su ns on ns.id = b.nguoi_day_tg
                        left join buoi_danh_gia dg on dg.buoi_hoc_id = b.id and dg.hoc_sinh_id = p_hs
                        cross join lateral (select count(*)::int as tong, count(*) filter (where blc.verdict = 'correct')::int as dung
                                              from bai_test bt join bai_lam bl on bl.bai_test_id = bt.id and bl.hoc_sinh_id = p_hs join bai_lam_cau blc on blc.bai_lam_id = bl.id
                                             where bt.buoi_hoc_id = b.id) t
                       where b.id = e.ref)
                    when 'bao_dong' then (
                      select jsonb_build_object('nguon', cb.nguon, 'nguoi', ns.ho_ten,
                               'ghi_chu', (select string_agg(distinct nullif(btrim(o.ghi_chu), ''), ' · ') from canh_bao_yeu o
                                            where o.hoc_sinh_id = p_hs and o.buoi_hoc_id is not distinct from cb.buoi_hoc_id and o.created_by is not distinct from cb.created_by
                                              and (o.created_at at time zone 'Asia/Ho_Chi_Minh')::date = (cb.created_at at time zone 'Asia/Ho_Chi_Minh')::date),
                               'dang', (select string_agg(distinct public._kho_ten_dang(p_mon, o.ma_dang), ' · ') from canh_bao_yeu o
                                         where o.hoc_sinh_id = p_hs and o.buoi_hoc_id is not distinct from cb.buoi_hoc_id and o.created_by is not distinct from cb.created_by
                                           and (o.created_at at time zone 'Asia/Ho_Chi_Minh')::date = (cb.created_at at time zone 'Asia/Ho_Chi_Minh')::date and o.ma_dang is not null))
                        from canh_bao_yeu cb left join nhan_su ns on ns.id = cb.created_by where cb.id = e.ref)
                    when 'ghi_chu' then (
                      select jsonb_build_object('nguon', g.nguon, 'noi_dung', g.noi_dung, 'nguoi', ns.ho_ten)
                        from ho_so_ghi_chu g left join nhan_su ns on ns.id = g.nguoi where g.id = e.ref)
                    when 'huy' then (
                      select jsonb_build_object('muc', d.muc, 'ly_do', d.dong_ly_do, 'nguoi', ns.ho_ten)
                        from bo_tro_de_xuat d left join nhan_su ns on ns.id = d.dong_boi where d.id = e.ref)
                  end, '{}'::jsonb) as j
          from public._bt_su_kien(p_hs, p_mon, now() - interval '7 days') e
         order by e.at desc limit 20) x),
    -- Kế hoạch đang triển khai: hoạt động mở (tối đa một)
    'ke_hoach', (select jsonb_build_object('id', v.id, 'muc', v.muc, 'uu_tien', v.uu_tien, 'nhom', v.nhom, 'ghi_chu', v.ghi_chu, 'so_dang', v.so_dang,
                          'chot_at', v.chot_at, 'chot_ten', ns.ho_ten, 'tt', v.tt, 'lan', v.so_lan_hut + 1,
                          'cho_ngay', v_hn - (v.chot_at at time zone 'Asia/Ho_Chi_Minh')::date,
                          'sua_duoc', v.tt <> 'cho_ket_qua',
                          'hut_ngay', v.hut_ngay, 'hut_ly_do', v.hut_ly_do,
                          'ca', case when v.buoi_id is not null then jsonb_build_object('ngay', v.ngay, 'gio', to_char(v.gio_bat_dau, 'HH24:MI'), 'phong', v.phong, 'nguoi', nd.ho_ten, 'diem_danh', v.diem_danh, 'qua_ngay', v.ngay < v_hn) end)
                   from bt_hoat_dong_v v left join nhan_su ns on ns.id = v.chot_boi left join nhan_su nd on nd.id = v.nguoi_day
                  where v.hoc_sinh_id = p_hs and v.mon = p_mon and v.dong_at is null limit 1),
    -- đề xuất của luật cũ còn treo (nháp / chờ trưởng bộ môn duyệt / bị trả lại) — chốt ở Hồ sơ là dùng luôn dòng này
    'cho_duyet', (select jsonb_build_object('id', dx.id, 'tt', dx.trang_thai, 'muc', dx.muc, 'nhom', dx.nhom, 'uu_tien', dx.uu_tien, 'ghi_chu', dx.ghi_chu)
                    from bo_tro_de_xuat dx where dx.hoc_sinh_id = p_hs and dx.mon = p_mon and dx.trang_thai in ('nhap', 'cho_duyet', 'tra_lai') limit 1),
    -- Lịch sử bổ trợ: tóm tắt 30 ngày + danh sách ca 90 ngày (bảng đầy đủ trong popup)
    'ls', (select jsonb_build_object(
                    'ca', v_ls,
                    'gan_nhat', (select to_jsonb(c) from jsonb_to_recordset(v_ls) as c(ngay date, loai text, muc int, diem_danh text, xong boolean, test_dung int, test_tong int)
                                  where c.diem_danh is distinct from 'vang' and c.diem_danh is distinct from 'vang_phep' and (c.xong or c.diem_danh = 'co_mat') order by c.ngay desc limit 1),
                    'so_ca_30', count(*) filter (where c.ngay >= v_hn - 30 and (c.xong or c.diem_danh = 'co_mat')),
                    'vang_30', count(*) filter (where c.ngay >= v_hn - 30 and c.diem_danh in ('vang', 'vang_phep')),
                    'l1_30', count(*) filter (where c.ngay >= v_hn - 30 and (c.xong or c.diem_danh = 'co_mat') and c.muc = 1),
                    'dang_30', coalesce(sum(c.so_dang) filter (where c.ngay >= v_hn - 30 and (c.xong or c.diem_danh = 'co_mat')), 0),
                    'het_yeu_30', coalesce(sum(c.het_yeu) filter (where c.ngay >= v_hn - 30 and (c.xong or c.diem_danh = 'co_mat')), 0))
             from jsonb_to_recordset(v_ls) as c(ngay date, muc int, diem_danh text, xong boolean, so_dang int, het_yeu int)),
    'huy_30', (select count(*) from bo_tro_de_xuat d where d.hoc_sinh_id = p_hs and d.mon = p_mon and d.dong_kieu = 'huy' and d.dong_at >= now() - interval '30 days'),
    'ghi_chu', (select coalesce(jsonb_agg(jsonb_build_object('id', g.id, 'at', g.tao_at, 'nguon', g.nguon, 'noi_dung', g.noi_dung, 'nguoi', ns.ho_ten) order by g.tao_at desc), '[]'::jsonb)
                  from (select * from ho_so_ghi_chu g0 where g0.hoc_sinh_id = p_hs and g0.mon = p_mon order by g0.tao_at desc limit 30) g
                  left join nhan_su ns on ns.id = g.nguoi));
end $function$;

-- ── 5. fn_bt_nhom_treo_lop — lọc lớp theo "có bài tập bổ trợ", không theo lop.giai_doan ──
CREATE OR REPLACE FUNCTION public.fn_bt_nhom_treo_lop(p_mon text, p_lop uuid DEFAULT NULL::uuid, p_cua_toi boolean DEFAULT false)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_hn date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  v_t2 timestamptz := ((v_hn - (extract(isodow from v_hn)::int - 1))::timestamp at time zone 'Asia/Ho_Chi_Minh');   -- 00:00 thứ Hai tuần này
  v jsonb;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if not coalesce(p_cua_toi, false) and not public._mon_duoc_xem(p_mon) then raise exception 'Không có quyền xem môn %.', coalesce(p_mon, '(trống)') using errcode = '42501'; end if;
  with lp as (select l.id, l.ten_lop, l.khoi, l.mon from lop l
               where l.trang_thai = 'dang_hoc' and (p_mon is null or l.mon = p_mon) and (p_lop is null or l.id = p_lop)
                 -- 14/12: không còn "lớp luyện đề" — lớp hiện ở đây khi CÓ bài tập bổ trợ (đang treo, hoặc giao / rời trong tuần) hoặc có khung buổi bổ trợ
                 and (l.id = p_lop
                      or exists (select 1 from bt_nhom_treo t where t.lop_id = l.id and t.mon = l.mon and (t.dong_at is null or t.dong_at >= v_t2 or t.giao_at >= v_t2))
                      or exists (select 1 from lop_bo_tro_lich k where k.lop_id = l.id and k.hieu_luc_den is null))
                 and (p_mon is not null or coalesce(p_cua_toi, false))
                 and (not coalesce(p_cua_toi, false)
                      or exists (select 1 from phan_cong_lop pc where pc.lop_id = l.id and pc.nhan_su_id = public.current_nhan_su_id()))),
  nt as (select t.*, lp.ten_lop from bt_nhom_treo t join lp on lp.id = t.lop_id and lp.mon = t.mon where (t.dong_at is null or t.dong_at >= v_t2 or t.giao_at >= v_t2)),
  mo as (select * from nt where dong_at is null),
  em as (
    select m.hoc_sinh_id, m.mon, m.lop_id, m.ten_lop, count(*) as so_treo, max(v_hn - (m.giao_at at time zone 'Asia/Ho_Chi_Minh')::date) as lau_nhat,
           jsonb_agg(jsonb_build_object('id', m.id, 'ten', m.nhom->>'ten', 'ngay', v_hn - (m.giao_at at time zone 'Asia/Ho_Chi_Minh')::date,
                      'lan', (select max(g.lan) from bt_nhom_treo_giao g where g.nhom_treo_id = m.id))
                     order by m.giao_at) as nhom,
           (select max(bt.created_at) from bt_nhom_treo_bai b join bai_test bt on bt.id = b.bai_test_id
              where b.nhom_treo_id in (select m2.id from mo m2 where m2.hoc_sinh_id = m.hoc_sinh_id and m2.mon = m.mon)) as luyen_gan_nhat
      from mo m group by m.hoc_sinh_id, m.mon, m.lop_id, m.ten_lop
  ),
  go as (select hoc_sinh_id, mon, count(*) as n from nt where dong_kieu = 'test' and dong_at >= v_t2 group by 1, 2)
  select jsonb_build_object(
    'tinh_at', now(), 'tuan_tu', (v_t2 at time zone 'Asia/Ho_Chi_Minh')::date,
    'lop', coalesce((select jsonb_agg(jsonb_build_object(
        'lop_id', lp.id, 'ten_lop', lp.ten_lop, 'khoi', lp.khoi, 'mon', lp.mon,
        'dang_treo', (select count(*) from bt_nhom_treo t where t.lop_id = lp.id and t.mon = lp.mon and t.dong_at is null),
        'dau_tuan', (select count(*) from bt_nhom_treo t where t.lop_id = lp.id and t.mon = lp.mon and t.giao_at < v_t2 and (t.dong_at is null or t.dong_at >= v_t2)),
        'go_tuan', (select count(*) from bt_nhom_treo t where t.lop_id = lp.id and t.mon = lp.mon and t.dong_kieu = 'test' and t.dong_at >= v_t2),
        'huy_tuan', (select count(*) from bt_nhom_treo t where t.lop_id = lp.id and t.mon = lp.mon and t.dong_kieu = 'huy' and t.dong_at >= v_t2),
        'moi_tuan', (select count(*) from bt_nhom_treo t where t.lop_id = lp.id and t.mon = lp.mon and t.giao_at >= v_t2),
        'lau_nhat', (select max(v_hn - (t.giao_at at time zone 'Asia/Ho_Chi_Minh')::date) from bt_nhom_treo t where t.lop_id = lp.id and t.mon = lp.mon and t.dong_at is null),
        'lich', public._lop_bo_tro_lich_json(lp.id))   -- buổi bổ trợ hằng tuần của lớp (mig 202612042140), null = chưa đặt
      order by lp.ten_lop) from lp), '[]'::jsonb),
    'em', coalesce((select jsonb_agg(jsonb_build_object(
        'hoc_sinh_id', e.hoc_sinh_id, 'mon', e.mon, 'ho_ten', s.ho_ten, 'ma_hs', s.ma_hs, 'lop_id', e.lop_id, 'ten_lop', e.ten_lop,
        'so_treo', e.so_treo, 'lau_nhat', e.lau_nhat, 'nhom', e.nhom, 'luyen_gan_nhat', e.luyen_gan_nhat, 'go_tuan', coalesce(g.n, 0))
      order by e.so_treo desc, e.lau_nhat desc, s.ho_ten) from em e join hoc_sinh s on s.id = e.hoc_sinh_id left join go g on g.hoc_sinh_id = e.hoc_sinh_id and g.mon = e.mon), '[]'::jsonb),
    'nhom', coalesce((select jsonb_agg(jsonb_build_object('ma', x.ma_nhom, 'mon', x.mon, 'ten', x.ten, 'so_em', x.n, 'lau_nhat', x.lau, 'lop', x.lops) order by x.n desc, x.lau desc)
        from (select m.ma_nhom, m.mon, min(m.nhom->>'ten') as ten, count(*) as n, max(v_hn - (m.giao_at at time zone 'Asia/Ho_Chi_Minh')::date) as lau,
                     array_agg(distinct m.ten_lop) as lops from mo m group by m.ma_nhom, m.mon) x), '[]'::jsonb)
  ) into v;
  return v;
end $function$;
