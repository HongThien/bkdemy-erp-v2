-- ============================================================================
-- 202612162205 — bt_quyen_giao_tro_giang
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Thùy 16/12/2026: "Cho trợ giảng Phạm Quang Minh được quyền giao bài tập bổ trợ khối 12".
--   Trước đây chỉ trưởng khối đúng (môn × khối) / trưởng bộ môn / toàn hệ giao được (_bt_duoc_chot). Minh là trợ giảng
--   (12A1 · 11A1 Toán), không có ghế quản lý khối — phan_cong_quan_ly_khoi khoá (môn, khối, vai) nên KHÔNG gán làm
--   trưởng / phó được, và cũng không nên: ghế đó kéo theo chốt L1–L4, kết luận, huỷ nhóm, duyệt kho, gậy…
--   ⇒ sổ cấp quyền RIÊNG, hẹp: bt_quyen_giao (người × môn × khối) chỉ mở GIAO bài tập bổ trợ (app + phiếu giấy).
--   Không mở: chốt / kết luận / huỷ bổ trợ L1–L4, huỷ nhóm bài tập (fn_bt_huy_nhom vẫn _bt_duoc_chot), dấu "đã xem" khi mở hồ sơ.
--   Thùy chọn: lần giao của người được cấp quyền TÍNH NHƯ trưởng khối giao (ghi bo_tro_ket_luan như cũ ⇒ em rời hàng việc tồn).
--   Ba hàm đọc của hộp Giao (fn_btk_goi_y · fn_btk_goi_y_tat_ca · fn_btk_dang_nhom) mở thêm cho người được cấp quyền giao — nếu không, hộp báo "Không có quyền".
--   _ho_so_ngay thêm cờ quyen_giao (giữ quyen_chot y nguyên) — màn Hồ sơ dùng cờ mới cho nút Giao.
--   Phạm vi theo bảng, không uuid trong logic; dòng của Minh là DỮ LIỆU nạp ở cuối file. Chưa có màn sửa sổ này.
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Không mất gì. Hai hàm thay thân (_bt_giao: đổi cổng _bt_duoc_chot → _bt_duoc_giao, rộng hơn; _ho_so_ngay: thêm một khoá; 3 hàm đọc fn_btk_*: cổng rộng hơn).
-- ============================================================================

-- ── 1. Sổ cấp quyền giao bài tập bổ trợ ──
create table if not exists public.bt_quyen_giao (
  nhan_su_id uuid not null references public.nhan_su(id),
  mon        text not null,
  khoi       text not null,
  ly_do      text not null check (btrim(ly_do) <> ''),
  cap_at     timestamptz not null default now(),
  primary key (nhan_su_id, mon, khoi)
);
comment on table public.bt_quyen_giao is
  'Người được GIAO bài tập bổ trợ ngoài trưởng khối / trưởng bộ môn (Thùy 16/12/2026). Chỉ mở giao (app + phiếu giấy) — không chốt / huỷ L1–L4, không huỷ nhóm. Đọc qua _bt_duoc_giao.';
alter table public.bt_quyen_giao enable row level security;
drop policy if exists bt_quyen_giao_doc on public.bt_quyen_giao;
create policy bt_quyen_giao_doc on public.bt_quyen_giao for select to authenticated using ((select public.la_thanh_vien()));
-- không policy ghi: chỉ migration / hàm secdef ghi.

-- ── 2. Cổng giao: người chốt khối HOẶC có dòng trong sổ (nhân sự còn làm) ──
create or replace function public._bt_duoc_giao(p_mon text, p_khoi text)
returns boolean language sql stable security definer set search_path to 'public'
as $function$
  select coalesce(public.la_thanh_vien() and (
           public._btnhe_duoc_tao(p_mon, p_khoi)
           or exists (select 1 from bt_quyen_giao q join nhan_su n on n.id = q.nhan_su_id and n.trang_thai = 'dang_lam'
                       where q.nhan_su_id = public.current_nhan_su_id() and q.mon = p_mon and q.khoi = p_khoi)), false)
$function$;
revoke execute on function public._bt_duoc_giao(text, text) from public, anon, authenticated;

-- ── 3. _bt_giao — thân như mig 202612141921, chỉ đổi cổng ──
CREATE OR REPLACE FUNCTION public._bt_giao(p_hs uuid, p_mon text, p_nhom text[], p_ghi_chu text, p_hien_app boolean)
 RETURNS jsonb
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
declare
  v_lop record; v_me uuid := public.current_nhan_su_id(); v_nhom jsonb; v_kl uuid; e jsonb; v_id uuid; v_lan integer;
  v_moi integer := 0; v_nhac integer := 0; v_giay integer := 0; v_ra jsonb := '[]'::jsonb; v_dang text[]; v_la_giay boolean;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  select * into v_lop from public._btk_lop_hs(p_hs, p_mon);
  if v_lop.khoi is null then raise exception 'Em không học lớp % nào đang mở.', p_mon; end if;
  if not public._bt_duoc_giao(p_mon, v_lop.khoi) then
    raise exception 'Chỉ trưởng khối % môn % (hoặc trưởng bộ môn, người được cấp quyền giao) giao bài tập bổ trợ.', v_lop.khoi, p_mon using errcode = '42501'; end if;
  if coalesce(cardinality(p_nhom), 0) = 0 then raise exception 'Chọn ít nhất 1 nhóm.'; end if;
  v_nhom := public._btk_nhom_chup(p_hs, p_mon, p_nhom);
  if v_nhom is null or jsonb_array_length(v_nhom) <> (select count(distinct x) from unnest(p_nhom) x) then
    raise exception 'Có nhóm không có trong bản đồ môn %.', p_mon; end if;

  -- giao (cả hai kiểu) vẫn là một lần trưởng khối đã xem em ⇒ em rời hàng việc tồn của ngày
  insert into bo_tro_ket_luan (hoc_sinh_id, mon, khoi, kieu, de_xuat_id, ghi_chu, nguoi, hinh_thuc)
  values (p_hs, p_mon, v_lop.khoi, 'chot', null, coalesce(btrim(p_ghi_chu), ''), v_me, 'tu_lam') returning id into v_kl;

  for e in select * from jsonb_array_elements(v_nhom) loop
    v_la_giay := false;
    select id into v_id from bt_nhom_treo where hoc_sinh_id = p_hs and mon = p_mon and ma_nhom = e->>'ma' and dong_at is null for update;
    if v_id is null then
      select g.dang into v_dang from public._bt_nhom_treo_dang_goi_y(p_hs, p_mon, array[e->>'ma']) g;
      if coalesce(p_hien_app, true) then
        insert into bt_nhom_treo (hoc_sinh_id, mon, khoi, lop_id, ma_nhom, nhom, dang, giao_boi)
        values (p_hs, p_mon, v_lop.khoi, v_lop.lop_id, e->>'ma', e, coalesce(v_dang, '{}'), v_me) returning id into v_id;
        v_moi := v_moi + 1;
      else   -- chỉ phiếu giấy: dòng sinh ra đã đóng — không treo, không lên app
        insert into bt_nhom_treo (hoc_sinh_id, mon, khoi, lop_id, ma_nhom, nhom, dang, giao_boi, dong_at, dong_kieu, dong_boi)
        values (p_hs, p_mon, v_lop.khoi, v_lop.lop_id, e->>'ma', e, coalesce(v_dang, '{}'), v_me, now(), 'giay', v_me) returning id into v_id;
        v_giay := v_giay + 1; v_la_giay := true;
      end if;
      v_lan := 1;
    else   -- nhóm ĐANG treo trên app: chọn lại (dù bật hay tắt ô hiện app) = nhắc lại, nhóm vẫn ở trên app
      select coalesce(max(lan), 0) + 1 into v_lan from bt_nhom_treo_giao where nhom_treo_id = v_id;
      v_nhac := v_nhac + 1;
    end if;
    insert into bt_nhom_treo_giao (nhom_treo_id, ket_luan_id, lan, nguoi) values (v_id, v_kl, v_lan, v_me);
    v_ra := v_ra || jsonb_build_object('id', v_id, 'ma', e->>'ma', 'ten', e->>'ten', 'lan', v_lan, 'giay', v_la_giay);
  end loop;
  return jsonb_build_object('ket_luan_id', v_kl, 'moi', v_moi, 'nhac_lai', v_nhac, 'giay', v_giay, 'nhom', v_ra);
end $function$;
revoke execute on function public._bt_giao(uuid, text, text[], text, boolean) from public, anon, authenticated;

-- ── 4. _ho_so_ngay — thân như đang chạy, thêm khoá quyen_giao ──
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
    -- 16/12: cờ RIÊNG cho nút Giao bài tập (người được cấp quyền giao không có quyen_chot — mở hồ sơ không ghi dấu đã xem)
    'quyen_giao', v_khoi is not null and public._bt_duoc_giao(p_mon, v_khoi),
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
revoke execute on function public._ho_so_ngay(uuid, text) from public, anon, authenticated;

-- ── 4b. Ba hàm ĐỌC của hộp Giao (gợi ý nhóm · mọi nhóm · dạng trong nhóm) — thêm người được cấp quyền giao vào cổng; thân như đang chạy ──
CREATE OR REPLACE FUNCTION public.fn_btk_goi_y(p_hs uuid, p_mon text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v_lop record; v jsonb;
begin
  select * into v_lop from public._btk_lop_hs(p_hs, p_mon);
  if v_lop.khoi is null then raise exception 'Em không học lớp % nào đang mở.', p_mon; end if;
  if not (public._btk_la_tk(p_mon, v_lop.khoi) or public._btk_la_tbm(p_mon, v_lop.khoi) or public._bt_duoc_giao(p_mon, v_lop.khoi)) then
    raise exception 'Không có quyền với khối % môn %', v_lop.khoi, p_mon using errcode = '42501';
  end if;
  with nh as (select * from public._btk_nhom_hs(array[p_hs], p_mon)),
  dg as (   -- dạng đã đo / chưa đạt trong nhóm — biết tick nhóm này sẽ đổ bao nhiêu dạng
    select coalesce(hh.ma_bai, db.nhom_id, mhl.ma) as nhom, count(*) filter (where m.muc <> 'dat')::int as chua_dat, count(*)::int as da_do,
           count(*) filter (where m.muc = 'yeu')::int as yeu
      from public._mastery_lan_cap_nhanh(public._mastery_bdm_bat(), array[p_hs], true, null, null, array['dang', 'nhom'], 5, 5, 3) m
      left join hinh_hoc_bai hh on hh.ma_bai = m.nut left join dai_bdm_dang_bai db on db.id = m.nut
      left join hinh_mo_hinh mhl on m.cap = 'nhom' and mhl.ma = m.nut and mhl.la_mo_hinh is distinct from false   /* 30/11: mô hình = dạng duy nhất của chính nó */
     where (m.cap = 'dang' or mhl.id is not null) group by 1
  )
  select jsonb_build_object(
    'khoi', v_lop.khoi,
    'so_nhom_do', (select count(*) from nh),
    'so_nhom_yeu', (select count(*) from nh where muc = 'yeu'),
    'dang_yeu', (select coalesce(sum(yeu), 0)::int from dg),   -- 13/11: cùng luật với nhóm (mastery theo lần), không lấy dang_yeu_hien_tai (luật 2 cửa sổ)
    'dang_yeu_trong_nhom_yeu', (select coalesce(sum(dg.yeu), 0)::int from dg join nh on nh.ma = dg.nhom where nh.muc = 'yeu'),
    'nhom', coalesce((select jsonb_agg(jsonb_build_object('ma', z.ma, 'ten', z.ten, 'cha', z.cha || case when exists (select 1 from hinh_mo_hinh mh2 where mh2.ma = z.ma and mh2.la_mo_hinh is distinct from false) then ' · kho ' || kb.k || ' bài in được' else '' end, 'p', round(100 * z.score)::int, 'n', z.n,
                         'muc', z.muc, 'tin', z.tin, 'dang_chua_dat', coalesce(dg.chua_dat, 0), 'dang_da_do', coalesce(dg.da_do, 0), 'dang_yeu', coalesce(dg.yeu, 0), 'tick', z.muc = 'yeu' and not (exists (select 1 from hinh_mo_hinh mh3 where mh3.ma = z.ma and mh3.la_mo_hinh is distinct from false) and kb.k < 3))
                       order by z.score, z.ten)
                      from (select * from nh order by score, ten limit 5) z left join dg on dg.nhom = z.ma left join lateral (select count(*)::int as k from hmh_cau_hoi c where z.cha = 'Hình học' and c.dang_chinh = z.ma and c.kho_chuan and c.xoa_at is null
                                    and exists (select 1 from hinh_mo_hinh mh1 where mh1.ma = z.ma and mh1.la_mo_hinh is distinct from false)) kb on true), '[]'::jsonb),
    'de_xuat', (select to_jsonb(dx) - 'tao_boi' - 'gui_boi' - 'duyet_boi' from bo_tro_de_xuat dx
                 where dx.hoc_sinh_id = p_hs and dx.mon = p_mon and dx.trang_thai in ('nhap', 'cho_duyet', 'tra_lai') limit 1),
    'dang_bo_tro', exists (select 1 from bo_tro_yeu y where y.hoc_sinh_id = p_hs and y.mon = p_mon and y.trang_thai = 'dang_xu')
  ) into v;
  return v;
end $function$;
CREATE OR REPLACE FUNCTION public.fn_btk_goi_y_tat_ca(p_hs uuid, p_mon text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v_lop record;
begin
  select * into v_lop from public._btk_lop_hs(p_hs, p_mon);
  if v_lop.khoi is null then raise exception 'Em không học lớp % nào đang mở.', p_mon; end if;
  if not (public._btk_la_tk(p_mon, v_lop.khoi) or public._btk_la_tbm(p_mon, v_lop.khoi) or public._bt_duoc_giao(p_mon, v_lop.khoi)) then
    raise exception 'Không có quyền với khối % môn %', v_lop.khoi, p_mon using errcode = '42501';
  end if;
  return (
    with nh as (select * from public._btk_nhom_hs(array[p_hs], p_mon)),
    dg as (
      select coalesce(hh.ma_bai, db.nhom_id, mhl.ma) as nhom, count(*) filter (where m.muc <> 'dat')::int as chua_dat, count(*)::int as da_do
        from public._mastery_lan_cap_nhanh(public._mastery_bdm_bat(), array[p_hs], true, null, null, array['dang', 'nhom'], 5, 5, 3) m
        left join hinh_hoc_bai hh on hh.ma_bai = m.nut left join dai_bdm_dang_bai db on db.id = m.nut
      left join hinh_mo_hinh mhl on m.cap = 'nhom' and mhl.ma = m.nut and mhl.la_mo_hinh is distinct from false   /* 30/11: mô hình = dạng duy nhất của chính nó */
       where (m.cap = 'dang' or mhl.id is not null) group by 1
    )
    select coalesce(jsonb_agg(jsonb_build_object('ma', z.ma, 'ten', z.ten, 'cha', z.cha || case when exists (select 1 from hinh_mo_hinh mh2 where mh2.ma = z.ma and mh2.la_mo_hinh is distinct from false) then ' · kho ' || kb.k || ' bài in được' else '' end, 'p', round(100 * z.score)::int, 'n', z.n,
                     'muc', z.muc, 'tin', z.tin, 'dang_chua_dat', coalesce(dg.chua_dat, 0), 'dang_da_do', coalesce(dg.da_do, 0), 'tick', z.muc = 'yeu' and not (exists (select 1 from hinh_mo_hinh mh3 where mh3.ma = z.ma and mh3.la_mo_hinh is distinct from false) and kb.k < 3))
                   order by z.score, z.ten), '[]'::jsonb)
      from nh z left join dg on dg.nhom = z.ma left join lateral (select count(*)::int as k from hmh_cau_hoi c where z.cha = 'Hình học' and c.dang_chinh = z.ma and c.kho_chuan and c.xoa_at is null
                                    and exists (select 1 from hinh_mo_hinh mh1 where mh1.ma = z.ma and mh1.la_mo_hinh is distinct from false)) kb on true
  );
end $function$;
CREATE OR REPLACE FUNCTION public.fn_btk_dang_nhom(p_hs uuid, p_mon text, p_nhom text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v_lop record; v jsonb;
begin
  select * into v_lop from public._btk_lop_hs(p_hs, p_mon);
  if v_lop.khoi is null then raise exception 'Em không học lớp % nào đang mở.', p_mon; end if;
  if not (public._btk_la_tk(p_mon, v_lop.khoi) or public._btk_la_tbm(p_mon, v_lop.khoi) or public._bt_duoc_giao(p_mon, v_lop.khoi)) then
    raise exception 'Không có quyền với khối % môn %', v_lop.khoi, p_mon using errcode = '42501';
  end if;
  with ds as (
    select db.id as ma_dang, db.thu_tu from dai_bdm_dang_bai db where db.nhom_id = p_nhom
    union all
    select hh.ma_bai, 0 from hinh_hoc_bai hh where hh.ma_bai = p_nhom
    union all   /* 30/11: mô hình Hình–Luyện — không có dạng bên dưới, chính nó là mục duy nhất */
    select mh.ma, 0 from hinh_mo_hinh mh where mh.ma = p_nhom and mh.la_mo_hinh is distinct from false
  ),
  m as (select * from public._mastery_lan_cap_nhanh(public._mastery_bdm_bat(), array[p_hs], true, null, null, array['dang', 'nhom'], 5, 5, 3) x0
             where x0.cap = 'dang' or (x0.cap = 'nhom' and exists (select 1 from hinh_mo_hinh mh0 where mh0.ma = x0.nut and mh0.la_mo_hinh is distinct from false)))
  select coalesce(jsonb_agg(jsonb_build_object('ma_dang', ds.ma_dang, 'ten_dang', t.ten_dang,
           'muc', coalesce(m.muc, 'chua_do'), 'p', case when m.score is not null then round(100 * m.score)::int end, 'n', coalesce(m.n, 0))
         order by case coalesce(m.muc, 'chua_do') when 'yeu' then 0 when 'can_luyen' then 1 when 'dat' then 2 else 3 end, m.score nulls last, ds.thu_tu), '[]'::jsonb)
    into v
    from ds left join m on m.nut = ds.ma_dang
    cross join lateral (select public._kho_ten_dang(p_mon, ds.ma_dang) as ten_dang) t
   where t.ten_dang is not null and not public._kho_dang_da_xoa_mem(ds.ma_dang);
  return v;
end $function$;

-- ── 5. Dữ liệu: Phạm Quang Minh — Toán khối 12 ──
insert into public.bt_quyen_giao (nhan_su_id, mon, khoi, ly_do)
select n.id, 'Toán', '12', 'Thùy 16/12/2026: trợ giảng được giao bài tập bổ trợ khối 12'
  from public.nhan_su n where n.id = '4fa06ca9-29b8-477b-b9c2-763b0f8ff982' and n.ho_ten = 'Phạm Quang Minh'
on conflict do nothing;
do $$ begin
  if not exists (select 1 from public.bt_quyen_giao where nhan_su_id = '4fa06ca9-29b8-477b-b9c2-763b0f8ff982' and mon = 'Toán' and khoi = '12') then
    raise exception 'Không nạp được quyền giao cho Phạm Quang Minh'; end if;
end $$;
