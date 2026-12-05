-- ============================================================================
-- 202612042141 — bt_nhom_treo_ham  (spec-luyen-de.md §6, §8, §10, §11 đợt 2 việc 2–4)
-- ----------------------------------------------------------------------------
-- VÌ SAO: hình thức BÀI TẬP BỔ TRỢ TỰ LÀM của lớp giai đoạn luyện đề — giao · nhắc lại · huỷ ở Hồ sơ; em luyện / test
--   trên app lúc nào cũng được (không ca, không cần có mặt); nhóm rời khi em NỘP test (trigger).
--
-- Gồm:
--   _bt_lop_luyen_de(hs, mon)            — lớp (của em × môn) đang ở giai đoạn luyện đề?
--   _bt_nhom_treo_dang_goi_y(hs, mon, nhom[]) — dạng của từng nhóm (CÙNG luật với _btk_do_dang của bổ trợ yếu)
--   fn_bt_giao_bai_tap(hs, mon, nhom[], ghi chú) — chốt nhánh tự làm: nhóm mới ⇒ treo; nhóm đang treo ⇒ "nhắc lại · lần n"
--   fn_bt_huy_nhom(id, lý do)            — huỷ tay một nhóm (người chốt bổ trợ của khối, BẮT BUỘC lý do)
--   fn_bt_chot                           — CHẶN với lớp luyện đề (lớp này không xếp ca — spec §6.1)
--   fn_bt_ket_luan                       — lớp luyện đề: Giữ nguyên = còn nhóm treo; Không cần = không còn nhóm treo
--   _bt_nhom_treo_ds(hs, mon)            — thẻ nhóm (đang treo + đã xong 14 ngày) cho Hồ sơ và app em: dạng, lô đã luyện,
--                                          điều kiện mở test, VÌ SAO có bài (câu sai ở đề nào), test đang dở
--   _ho_so_ngay                          — thêm 'luyen_de' + 'bai_tap' (sinh từ thân hàm đang chạy)
--   fn_hs_bai_tap_bo_tro()               — app em: một lượt gọi · fn_hs_bai_tap_dem() — số nhóm treo cho thẻ ở màn chính
--   fn_hs_bt_luyen_sinh(nhóm, dạng, n)   — lô luyện (mặc định 3 câu), MCQ trước, CHỪA 2 câu của dạng cho test
--   fn_hs_bt_test_sinh(nhóm)             — test: mỗi dạng ≥ 2 câu, tổng 6–10 (spec §12.5), chỉ mở khi mỗi dạng đã luyện ≥ 1 câu
--   _bt_nhom_treo_dong_tg + trigger      — bai_lam của bài TEST chuyển sang da_nop ⇒ đóng nhóm (dong_kieu = test)
--   fn_bt_nhom_treo_lop(mon, lop)        — màn trợ giảng / Danh sách bổ trợ: từng em, theo nhóm, số đầu tuần · gỡ · mới giao
--
-- SỐ ĐẦU TUẦN SUY TỪ SỔ, KHÔNG CHỤP: giao_at / dong_at ghi một lần, không sửa ⇒ "đang treo lúc 00:00 thứ Hai" =
--   giao_at < mốc và (dong_at is null or dong_at >= mốc) — đúng tuyệt đối, không cần job chụp / bộ điều phối
--   (lệch câu chữ §11 đợt 2 việc 7 — ghi vào spec).
--
-- Quyền: hàm `_` nội bộ thu EXECUTE của authenticated (cổng db_ham_noi_bo_mo); hàm `fn_` security definer có cổng đầu thân.
-- MẤT GÌ: không xoá gì. fn_bt_chot / fn_bt_ket_luan / _ho_so_ngay thay thân (thêm nhánh, nhánh cũ giữ nguyên).
-- ============================================================================

-- ── 1. Lớp luyện đề? ─────────────────────────────────────────────────────────
create or replace function public._bt_lop_luyen_de(p_hs uuid, p_mon text) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select l.giai_doan = 'luyen_de' from public._btk_lop_hs(p_hs, p_mon) x join lop l on l.id = x.lop_id), false)
$$;
revoke execute on function public._bt_lop_luyen_de(uuid, text) from public, anon, authenticated;

-- ── 2. Dạng gợi ý của từng nhóm — cùng luật _btk_do_dang (dạng chưa đạt; nhóm đạt hết thì dạng kém nhất),
--       nhóm chưa có dạng đo được ⇒ mọi dạng của nhóm trong bản đồ (Đại: dai_bdm_dang_bai; Hình: bài chính là dạng).
create or replace function public._bt_nhom_treo_dang_goi_y(p_hs uuid, p_mon text, p_nhom text[])
returns table (nhom text, dang text[])
language sql stable security definer set search_path = public as $$
  with dg as (
    select m.nut as ma_dang, m.score, m.n, m.muc, coalesce(hh.ma_bai, db.nhom_id, mhl.ma) as nhom
      from public._mastery_lan_cap_nhanh(public._mastery_bdm_bat(), array[p_hs], true, null, null, array['dang', 'nhom'], 5, 5, 3) m
      left join hinh_hoc_bai hh on hh.ma_bai = m.nut left join dai_bdm_dang_bai db on db.id = m.nut
      left join hinh_mo_hinh mhl on m.cap = 'nhom' and mhl.ma = m.nut and mhl.la_mo_hinh is distinct from false
     where (m.cap = 'dang' or mhl.id is not null)
  ),
  ung as (select dg.*, row_number() over (partition by dg.nhom order by dg.score, dg.n desc, dg.ma_dang) as rn from dg where dg.nhom = any(p_nhom)),
  chon as (
    select u.nhom, array_agg(u.ma_dang order by u.score, u.ma_dang) as dang from ung u
     where (u.muc <> 'dat' or u.rn = 1)
       and public._kho_ten_dang(p_mon, u.ma_dang) is not null and not public._kho_dang_da_xoa_mem(u.ma_dang)
     group by u.nhom
  )
  select x.ma, coalesce(c.dang,
           (select array_agg(d.id order by d.id) from dai_bdm_dang_bai d
             where d.nhom_id = x.ma and public._kho_ten_dang(p_mon, d.id) is not null and not public._kho_dang_da_xoa_mem(d.id)),
           (select array[hb.ma_bai] from hinh_hoc_bai hb where hb.ma_bai = x.ma),
           '{}')
    from (select distinct unnest(p_nhom) as ma) x left join chon c on c.nhom = x.ma
$$;
revoke execute on function public._bt_nhom_treo_dang_goi_y(uuid, text, text[]) from public, anon, authenticated;

-- ── 3. Giao / nhắc lại ───────────────────────────────────────────────────────
create or replace function public.fn_bt_giao_bai_tap(p_hs uuid, p_mon text, p_nhom text[], p_ghi_chu text default null)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_lop record; v_me uuid := public.current_nhan_su_id(); v_nhom jsonb; v_kl uuid; e jsonb; v_id uuid; v_lan integer;
  v_moi integer := 0; v_nhac integer := 0; v_ra jsonb := '[]'::jsonb; v_dang text[];
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  select * into v_lop from public._btk_lop_hs(p_hs, p_mon);
  if v_lop.khoi is null then raise exception 'Em không học lớp % nào đang mở.', p_mon; end if;
  if not public._bt_duoc_chot(p_mon, v_lop.khoi) then
    raise exception 'Chỉ trưởng khối % môn % (hoặc trưởng bộ môn) giao bài tập bổ trợ.', v_lop.khoi, p_mon using errcode = '42501'; end if;
  if not public._bt_lop_luyen_de(p_hs, p_mon) then
    raise exception 'Lớp của em chưa ở giai đoạn luyện đề — bổ trợ của lớp này đi đường Chốt bổ trợ (xếp ca).'; end if;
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
end $$;
revoke execute on function public.fn_bt_giao_bai_tap(uuid, text, text[], text) from public, anon;

-- ── 4. Huỷ tay một nhóm ──────────────────────────────────────────────────────
create or replace function public.fn_bt_huy_nhom(p_id uuid, p_ly_do text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare t bt_nhom_treo; v_ly text := nullif(btrim(coalesce(p_ly_do, '')), ''); v_me uuid := public.current_nhan_su_id(); v_kl uuid;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if v_ly is null then raise exception 'Phải ghi lý do huỷ.'; end if;
  select * into t from bt_nhom_treo where id = p_id for update;
  if t.id is null then raise exception 'Không thấy nhóm bài tập bổ trợ.'; end if;
  if not public._bt_duoc_chot(t.mon, t.khoi) then
    raise exception 'Chỉ trưởng khối % môn % (hoặc trưởng bộ môn) huỷ bài tập bổ trợ.', t.khoi, t.mon using errcode = '42501'; end if;
  if t.dong_at is not null then raise exception 'Nhóm này đã rời danh sách (%).', case t.dong_kieu when 'test' then 'em đã nộp test' else 'đã huỷ' end; end if;
  update bt_nhom_treo set dong_at = now(), dong_kieu = 'huy', dong_boi = v_me, dong_ly_do = v_ly where id = p_id;
  insert into bo_tro_ket_luan (hoc_sinh_id, mon, khoi, kieu, de_xuat_id, ghi_chu, nguoi, hinh_thuc)
  values (t.hoc_sinh_id, t.mon, t.khoi, 'huy', null, (t.nhom->>'ten') || ' — ' || v_ly, v_me, 'tu_lam') returning id into v_kl;
  return jsonb_build_object('id', p_id, 'ket_luan_id', v_kl);
end $$;
revoke execute on function public.fn_bt_huy_nhom(uuid, text) from public, anon;

-- ── 5. fn_bt_chot: lớp luyện đề không xếp ca (sinh từ thân đang chạy) ─────────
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
  -- 04/12 spec-luyen-de §6.1: lớp giai đoạn luyện đề chỉ có hình thức TỰ LÀM (fn_bt_giao_bai_tap), không xếp ca
  if public._bt_lop_luyen_de(p_hs, p_mon) then raise exception 'Lớp của em đang ở giai đoạn luyện đề — dùng Giao bài tập bổ trợ (không xếp ca).'; end if;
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

-- ── 6. fn_bt_ket_luan: nhánh lớp luyện đề ────────────────────────────────────
create or replace function public.fn_bt_ket_luan(p_hs uuid, p_mon text, p_kieu text, p_ghi_chu text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_lop record; v_mo uuid; v_me uuid := public.current_nhan_su_id(); v_id uuid; v_treo integer;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  select * into v_lop from public._btk_lop_hs(p_hs, p_mon);
  if v_lop.khoi is null then raise exception 'Em không học lớp % nào đang mở.', p_mon; end if;
  if not public._bt_duoc_chot(p_mon, v_lop.khoi) then
    raise exception 'Chỉ trưởng khối % môn % (hoặc trưởng bộ môn) kết luận.', v_lop.khoi, p_mon using errcode = '42501'; end if;
  if p_kieu is null or p_kieu not in ('khong_can', 'giu') then raise exception 'Kết luận phải là khong_can | giu.'; end if;

  -- 04/12 (spec-luyen-de §6): lớp luyện đề — "đang có bổ trợ" = còn nhóm bài tập treo
  if public._bt_lop_luyen_de(p_hs, p_mon) then
    select count(*) into v_treo from bt_nhom_treo where hoc_sinh_id = p_hs and mon = p_mon and dong_at is null;
    if p_kieu = 'khong_can' and v_treo > 0 then raise exception 'Em đang có % nhóm bài tập bổ trợ treo — chọn Giữ nguyên hoặc giao thêm.', v_treo; end if;
    if p_kieu = 'giu' and v_treo = 0 then raise exception 'Em không có nhóm bài tập bổ trợ nào đang treo.'; end if;
    insert into bo_tro_ket_luan (hoc_sinh_id, mon, khoi, kieu, de_xuat_id, ghi_chu, nguoi, hinh_thuc)
    values (p_hs, p_mon, v_lop.khoi, p_kieu, null, coalesce(btrim(p_ghi_chu), ''), v_me, case when p_kieu = 'giu' then 'tu_lam' else 'ca' end)
    returning id into v_id;
    return jsonb_build_object('id', v_id, 'kieu', p_kieu);
  end if;

  select id into v_mo from bo_tro_de_xuat where hoc_sinh_id = p_hs and mon = p_mon and trang_thai = 'da_duyet' and dong_at is null;
  if p_kieu = 'khong_can' and v_mo is not null then raise exception 'Em đang có hoạt động bổ trợ mở — chọn Giữ nguyên, Sửa hoặc Huỷ.'; end if;
  if p_kieu = 'giu' and v_mo is null then raise exception 'Em không có hoạt động bổ trợ nào đang mở.'; end if;
  insert into bo_tro_ket_luan (hoc_sinh_id, mon, khoi, kieu, de_xuat_id, ghi_chu, nguoi)
  values (p_hs, p_mon, v_lop.khoi, p_kieu, v_mo, coalesce(btrim(p_ghi_chu), ''), v_me) returning id into v_id;
  return jsonb_build_object('id', v_id, 'kieu', p_kieu);
end $$;

-- ── 7. Thẻ nhóm của một em (Hồ sơ + app em) ──────────────────────────────────
--   p_mon NULL = mọi môn (app em). Tốn theo MỘT em (K2).
create or replace function public._bt_nhom_treo_ds(p_hs uuid, p_mon text)
returns jsonb language sql stable security definer set search_path = public as $$
  with hn as (select (now() at time zone 'Asia/Ho_Chi_Minh')::date as d),
  nt as (
    select t.* from bt_nhom_treo t
     where t.hoc_sinh_id = p_hs and (p_mon is null or t.mon = p_mon)
       and (t.dong_at is null or t.dong_at >= now() - interval '14 days')
  ),
  -- bài em đã làm cho nhóm: số câu đã trả lời / đúng
  bai as (
    select b.nhom_treo_id, b.loai, b.ma_dang, b.bai_test_id, bt.created_at, bl.trang_thai, bl.nop_at,
           (select count(*) from bai_lam_cau c where c.bai_lam_id = bl.id)::int as tra_loi,
           (select count(*) from bai_lam_cau c where c.bai_lam_id = bl.id and c.verdict = 'correct')::int as dung,
           bt.so_cau
      from bt_nhom_treo_bai b join nt on nt.id = b.nhom_treo_id
      join bai_test bt on bt.id = b.bai_test_id
      left join bai_lam bl on bl.bai_test_id = b.bai_test_id and bl.hoc_sinh_id = p_hs
  ),
  the as (
    select nt.*, (select coalesce(max(g.lan), 1) from bt_nhom_treo_giao g where g.nhom_treo_id = nt.id) as lan,
           (select max(g.tao_at) from bt_nhom_treo_giao g where g.nhom_treo_id = nt.id) as nhac_at
      from nt
  )
  select jsonb_build_object(
    'treo', coalesce((select jsonb_agg(jsonb_build_object(
        'id', t.id, 'mon', t.mon, 'ma', t.ma_nhom, 'ten', t.nhom->>'ten', 'cha', t.nhom->>'cha',
        'giao_at', t.giao_at, 'so_ngay', (select d from hn) - (t.giao_at at time zone 'Asia/Ho_Chi_Minh')::date,
        'lan', t.lan, 'nhac_at', t.nhac_at, 'giao_ten', (select n.ho_ten from nhan_su n where n.id = t.giao_boi),
        'dang', coalesce((select jsonb_agg(jsonb_build_object(
                   'ma_dang', d.ma, 'ten', public._kho_ten_dang(t.mon, d.ma),
                   'so_lo', (select count(*) from bai x where x.nhom_treo_id = t.id and x.loai = 'luyen' and x.ma_dang = d.ma)::int,
                   'tra_loi', (select coalesce(sum(x.tra_loi), 0) from bai x where x.nhom_treo_id = t.id and x.loai = 'luyen' and x.ma_dang = d.ma)::int,
                   'dung', (select coalesce(sum(x.dung), 0) from bai x where x.nhom_treo_id = t.id and x.loai = 'luyen' and x.ma_dang = d.ma)::int)
                 order by d.o) from unnest(t.dang) with ordinality d(ma, o)), '[]'::jsonb),
        'luyen_gan_nhat', (select max(x.created_at) from bai x where x.nhom_treo_id = t.id and x.loai = 'luyen' and x.tra_loi > 0),
        'so_dang_da_luyen', (select count(distinct x.ma_dang) from bai x where x.nhom_treo_id = t.id and x.loai = 'luyen' and x.tra_loi > 0)::int,
        'luyen_tra_loi', (select coalesce(sum(x.tra_loi), 0) from bai x where x.nhom_treo_id = t.id and x.loai = 'luyen')::int,
        'luyen_dung', (select coalesce(sum(x.dung), 0) from bai x where x.nhom_treo_id = t.id and x.loai = 'luyen')::int,
        'test', (select jsonb_build_object('bai_test_id', x.bai_test_id, 'so_cau', x.so_cau, 'tra_loi', x.tra_loi)
                   from bai x where x.nhom_treo_id = t.id and x.loai = 'test' and x.trang_thai is distinct from 'da_nop' order by x.created_at desc limit 1),
        -- VÌ SAO có bài: câu SAI của dạng trong nhóm, ở bài có tính đo, 30 ngày trước lần giao đầu (mỗi bài một dòng)
        'vi_sao', coalesce((select jsonb_agg(v order by v->>'ngay' desc) from (
            select jsonb_build_object('bai_test_id', bt.id, 'ngay', bt.ngay, 'loai', bt.loai, 'luyen_de', bt.luyen_de,
                     'ten', coalesce(tl.ten, case bt.loai when 'et' then 'ET' when 'btvn' then 'BTVN' when 'giao_trinh' then 'Bài trên lớp' when 'de_thi' then 'Đề' else bt.loai end),
                     'so_sai', count(*), 'cau', array_agg(btc.thu_tu order by btc.thu_tu)) as v
              from bai_lam bl join bai_test bt on bt.id = bl.bai_test_id
              join bai_lam_cau c on c.bai_lam_id = bl.id and c.verdict in ('wrong', 'partial')
              join bai_test_cau btc on btc.id = c.bai_test_cau_id and btc.ma_dang = any(t.dang)
              left join tai_lieu tl on tl.id = bt.nguon_tai_lieu_id
             where bl.hoc_sinh_id = p_hs and bt.mon = t.mon
               and bt.loai in ('et', 'de_thi', 'btvn', 'giao_trinh', 'bo_tro_test', 'retest', 'bu_test', 'htd_test')
               and coalesce(bl.nop_at, bl.bat_dau_at) between t.giao_at - interval '30 days' and t.giao_at
             group by bt.id, bt.ngay, bt.loai, bt.luyen_de, tl.ten
             order by bt.ngay desc limit 5) z), '[]'::jsonb))
      order by t.giao_at, t.ma_nhom) from the t where t.dong_at is null), '[]'::jsonb),
    'xong', coalesce((select jsonb_agg(jsonb_build_object(
        'id', t.id, 'mon', t.mon, 'ten', t.nhom->>'ten', 'giao_at', t.giao_at, 'dong_at', t.dong_at, 'dong_kieu', t.dong_kieu,
        'dong_ly_do', t.dong_ly_do, 'lan', t.lan,
        'so_ngay', (t.dong_at at time zone 'Asia/Ho_Chi_Minh')::date - (t.giao_at at time zone 'Asia/Ho_Chi_Minh')::date,
        'test_dung', (select x.dung from bai x where x.bai_test_id = t.dong_bai_test_id),
        'test_tong', (select x.so_cau from bai x where x.bai_test_id = t.dong_bai_test_id))
      order by t.dong_at desc) from the t where t.dong_at is not null), '[]'::jsonb))
$$;
revoke execute on function public._bt_nhom_treo_ds(uuid, text) from public, anon, authenticated;

-- ── 8. _ho_so_ngay: thêm luyen_de + bai_tap (sinh từ thân đang chạy) ──────────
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
  select k.tao_at, k.kieu, k.nguoi, k.ghi_chu, n.ho_ten into v_kl
    from bo_tro_ket_luan k left join nhan_su n on n.id = k.nguoi
   where k.hoc_sinh_id = p_hs and k.mon = p_mon order by k.tao_at desc limit 1;
  -- 04/12 (2): mốc ĐÃ XEM = lần mở hồ sơ (ho_so_da_xem) hoặc kết luận gần nhất; "chưa xem" tính trong 7 ngày
  select m.at, m.kieu, m.nguoi, n.ho_ten into v_moc from public._bt_moc_xem(p_hs, p_mon) m left join nhan_su n on n.id = m.nguoi;
  v_tu := greatest(coalesce(v_moc.at, '-infinity'), now() - interval '7 days');
  v_ls := public._bt_lich_su_hs(p_hs, p_mon, v_hn - 90);

  return jsonb_build_object(
    'khoi', v_khoi,
    -- 04/12 spec-luyen-de §6, §10: lớp luyện đề ⇒ bài tập bổ trợ tự làm (nhóm treo) thay "Kế hoạch đang triển khai"
    'luyen_de', public._bt_lop_luyen_de(p_hs, p_mon),
    'bai_tap', public._bt_nhom_treo_ds(p_hs, p_mon),
    'quyen_chot', v_khoi is not null and public._bt_duoc_chot(p_mon, v_khoi),
    'ket_luan', case when v_kl.tao_at is not null then jsonb_build_object('at', v_kl.tao_at, 'kieu', v_kl.kieu, 'nguoi', v_kl.ho_ten, 'ghi_chu', v_kl.ghi_chu,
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

-- ── 9. App em ────────────────────────────────────────────────────────────────
create or replace function public.fn_hs_bai_tap_bo_tro()
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v_hs uuid := public.my_hoc_sinh_id();
begin
  if v_hs is null then raise exception 'Chỉ học sinh.' using errcode = '42501'; end if;
  -- + buổi bổ trợ của lớp (tự nguyện, spec §7): khung hằng tuần của lớp luyện đề em đang học — chỉ để em biết lịch
  return public._bt_nhom_treo_ds(v_hs, null) || jsonb_build_object('buoi', coalesce((
    select jsonb_agg(public._lop_bo_tro_lich_json(l.id) || jsonb_build_object('ten_lop', l.ten_lop, 'mon', l.mon) order by l.mon)
      from hoc_sinh_lop hl join lop l on l.id = hl.lop_id
     where hl.hoc_sinh_id = v_hs and hl.trang_thai = 'dang_hoc' and l.giai_doan = 'luyen_de'
       and exists (select 1 from lop_bo_tro_lich k where k.lop_id = l.id and k.hieu_luc_den is null)), '[]'::jsonb));
end $$;
revoke execute on function public.fn_hs_bai_tap_bo_tro() from public, anon;

-- màn chính của app em: thẻ "Bài tập bổ trợ" chỉ hiện khi có nhóm treo — đếm theo index (hoc_sinh_id, mon), không đọc gì khác
create or replace function public.fn_hs_bai_tap_dem()
returns integer language sql stable security definer set search_path = public as $$
  select count(*)::int from bt_nhom_treo where hoc_sinh_id = public.my_hoc_sinh_id() and dong_at is null
$$;
revoke execute on function public.fn_hs_bai_tap_dem() from public, anon;

create or replace function public.fn_hs_bt_luyen_sinh(p_nhom_treo uuid, p_ma_dang text, p_so_cau integer default 3)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_hs uuid := public.my_hoc_sinh_id(); t bt_nhom_treo; v_nhanh text; v_cautbl text; v_lttbl text;
  v_tru text[]; v_caus text[]; v_bt uuid; i integer := 0; c text; v_n integer := greatest(1, least(coalesce(p_so_cau, 3), 10));
begin
  if v_hs is null then raise exception 'Chỉ học sinh.' using errcode = '42501'; end if;
  select * into t from bt_nhom_treo where id = p_nhom_treo;
  if t.id is null or t.hoc_sinh_id <> v_hs then raise exception 'Không phải bài tập bổ trợ của em.'; end if;
  if t.dong_at is not null then raise exception 'Nhóm này đã xong rồi.'; end if;
  if not (p_ma_dang = any(t.dang)) then raise exception 'Dạng không thuộc nhóm này.'; end if;
  v_nhanh := public._kho_nhanh_cua_dang(t.mon, p_ma_dang);
  if v_nhanh = 'hinh_mo_hinh' then raise exception 'Bài Hình theo mô hình làm trên GIẤY — em mang vở đến buổi bổ trợ của lớp nhé.'; end if;
  v_cautbl := public._kho_cau_tbl(t.mon, v_nhanh); v_lttbl := public._kho_lt_tbl(t.mon, v_nhanh);
  -- câu đã gặp trong MỌI bài của nhóm (luyện + test) — né trước; CHỪA 2 câu của dạng cho test
  select coalesce(array_agg(distinct btc.ma_cau), '{}') into v_tru
    from bt_nhom_treo_bai b join bai_test_cau btc on btc.bai_test_id = b.bai_test_id where b.nhom_treo_id = t.id and btc.ma_cau is not null;
  v_caus := public._btyeu_chon_cau_khac(v_cautbl, p_ma_dang, null, v_tru, v_n, 2);
  if coalesce(array_length(v_caus, 1), 0) = 0 then   -- hết câu mới ⇒ ôn lại câu đã luyện của dạng (không lấy câu chừa)
    select coalesce(array_agg(s.ma_cau), '{}') into v_caus from (
      select btc.ma_cau from bt_nhom_treo_bai b join bai_test_cau btc on btc.bai_test_id = b.bai_test_id
       where b.nhom_treo_id = t.id and b.loai = 'luyen' and b.ma_dang = p_ma_dang and btc.ma_cau is not null
       group by btc.ma_cau order by random() limit v_n) s;
  end if;
  if coalesce(array_length(v_caus, 1), 0) = 0 and coalesce(array_length(public._btyeu_chon_cau_khac(v_cautbl, p_ma_dang, null, v_tru, 1, 0), 1), 0) > 0 then
    raise exception 'Dạng này còn quá ít câu trong kho để tách bài luyện và bài test — em bấm Test luôn nhé.';
  end if;
  if coalesce(array_length(v_caus, 1), 0) = 0 then raise exception 'Dạng này chưa có câu làm được trên app — em hỏi thầy cô ở buổi bổ trợ của lớp nhé.'; end if;

  insert into bai_test (nguon_tai_lieu_id, lop_id, hoc_sinh_id, ngay, loai, mon, so_cau, trang_thai, buoi_hoc_id)
    values (null, t.lop_id, v_hs, public._btyeu_today(), 'bo_tro', t.mon, 0, 'mo', null) returning id into v_bt;
  foreach c in array v_caus loop
    i := i + 1; perform public._kho_snapshot_cau(v_bt, v_cautbl, v_lttbl, c, i, null);
  end loop;
  update bai_test set so_cau = i where id = v_bt;
  insert into bt_nhom_treo_bai (bai_test_id, nhom_treo_id, loai, ma_dang) values (v_bt, t.id, 'luyen', p_ma_dang);
  return jsonb_build_object('bai_test_id', v_bt, 'so_cau', i);
end $$;
revoke execute on function public.fn_hs_bt_luyen_sinh(uuid, text, integer) from public, anon;

create or replace function public.fn_hs_bt_test_sinh(p_nhom_treo uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_hs uuid := public.my_hoc_sinh_id(); t bt_nhom_treo; v_bt uuid; d record; v_k integer; v_moi integer;
  v_nhanh text; v_cautbl text; v_lttbl text; v_tru text[]; v_caus text[]; c text; i integer := 0; v_thieu text[] := '{}';
begin
  if v_hs is null then raise exception 'Chỉ học sinh.' using errcode = '42501'; end if;
  select * into t from bt_nhom_treo where id = p_nhom_treo for update;
  if t.id is null or t.hoc_sinh_id <> v_hs then raise exception 'Không phải bài tập bổ trợ của em.'; end if;
  if t.dong_at is not null then raise exception 'Nhóm này đã xong rồi.'; end if;
  -- test đang dở ⇒ trả lại đúng bài đó (idempotent)
  select b.bai_test_id into v_bt from bt_nhom_treo_bai b
    where b.nhom_treo_id = t.id and b.loai = 'test'
      and not exists (select 1 from bai_lam bl where bl.bai_test_id = b.bai_test_id and bl.trang_thai = 'da_nop')
    order by b.tao_at desc limit 1;
  if v_bt is not null then return jsonb_build_object('bai_test_id', v_bt, 'da_co', true); end if;

  select coalesce(array_agg(distinct btc.ma_cau), '{}') into v_tru
    from bt_nhom_treo_bai b join bai_test_cau btc on btc.bai_test_id = b.bai_test_id where b.nhom_treo_id = t.id and btc.ma_cau is not null;

  -- dạng làm được trên app (có câu trong kho, không phải Hình mô hình) + đã luyện bao nhiêu câu
  drop table if exists _bt_dang;
  create temp table _bt_dang on commit drop as
    select x.ma, x.o,
           (select count(*) from bt_nhom_treo_bai b join bai_lam bl on bl.bai_test_id = b.bai_test_id and bl.hoc_sinh_id = v_hs
              join bai_lam_cau lc on lc.bai_lam_id = bl.id where b.nhom_treo_id = t.id and b.loai = 'luyen' and b.ma_dang = x.ma)::int as tra_loi,
           (select count(*) filter (where lc.verdict = 'correct') from bt_nhom_treo_bai b join bai_lam bl on bl.bai_test_id = b.bai_test_id and bl.hoc_sinh_id = v_hs
              join bai_lam_cau lc on lc.bai_lam_id = bl.id where b.nhom_treo_id = t.id and b.loai = 'luyen' and b.ma_dang = x.ma)::int as dung,
           public._kho_nhanh_cua_dang(t.mon, x.ma) as nhanh
      from unnest(t.dang) with ordinality x(ma, o);
  delete from _bt_dang where nhanh = 'hinh_mo_hinh'
     or coalesce(array_length(public._btyeu_chon_cau(public._kho_cau_tbl(t.mon, nhanh), ma, null, '{}', 1), 1), 0) = 0;
  analyze _bt_dang;
  if not exists (select 1 from _bt_dang) then raise exception 'Nhóm này chưa có dạng nào làm được trên app — em hỏi thầy cô ở buổi bổ trợ của lớp nhé.'; end if;
  select array_agg(public._kho_ten_dang(t.mon, ma) order by o) into v_thieu from _bt_dang where tra_loi = 0;
  if coalesce(cardinality(v_thieu), 0) > 0 then
    raise exception 'Em luyện ít nhất một lô ở mỗi dạng rồi mới làm Test nhé. Còn: %', array_to_string(v_thieu, ' · '); end if;

  -- spec-luyen-de §12.5: mỗi dạng ≥ 2 câu, tổng 6–10 ⇒ n/dạng = max(2, ceil(6/k)); quá 5 dạng thì lấy 5 dạng em luyện kém nhất
  select count(*) into v_k from _bt_dang;
  v_k := least(v_k, 5);
  v_moi := greatest(2, ceil(6.0 / v_k)::int);
  if v_moi * v_k > 10 then v_moi := greatest(2, 10 / v_k); end if;

  insert into bai_test (nguon_tai_lieu_id, lop_id, hoc_sinh_id, ngay, loai, mon, so_cau, trang_thai, buoi_hoc_id)
    values (null, t.lop_id, v_hs, public._btyeu_today(), 'bo_tro_test', t.mon, 0, 'mo', null) returning id into v_bt;
  for d in select * from _bt_dang order by (dung::numeric / nullif(tra_loi, 0)) nulls first, o limit 5 loop
    v_cautbl := public._kho_cau_tbl(t.mon, d.nhanh); v_lttbl := public._kho_lt_tbl(t.mon, d.nhanh);
    v_caus := public._btyeu_chon_cau_khac(v_cautbl, d.ma, null, v_tru, v_moi, 0);   -- câu CHƯA gặp trong nhóm
    if coalesce(array_length(v_caus, 1), 0) < v_moi then                           -- cạn ⇒ cho lặp câu đã luyện
      v_caus := coalesce(v_caus, '{}') || public._btyeu_chon_cau(v_cautbl, d.ma, null, v_caus, v_moi - coalesce(array_length(v_caus, 1), 0));
    end if;
    foreach c in array v_caus loop
      i := i + 1; perform public._kho_snapshot_cau(v_bt, v_cautbl, v_lttbl, c, i, null); v_tru := v_tru || c;
    end loop;
  end loop;
  if i = 0 then raise exception 'Không lấy được câu cho bài test — em báo thầy cô nhé.'; end if;
  update bai_test set so_cau = i where id = v_bt;
  insert into bt_nhom_treo_bai (bai_test_id, nhom_treo_id, loai, ma_dang) values (v_bt, t.id, 'test', null);
  return jsonb_build_object('bai_test_id', v_bt, 'so_cau', i, 'da_co', false);
end $$;
revoke execute on function public.fn_hs_bt_test_sinh(uuid) from public, anon;

-- ── 10. Nộp test ⇒ nhóm rời danh sách ────────────────────────────────────────
create or replace function public._bt_nhom_treo_dong_tg() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  update bt_nhom_treo t set dong_at = coalesce(new.nop_at, now()), dong_kieu = 'test', dong_bai_test_id = b.bai_test_id
    from bt_nhom_treo_bai b
   where b.bai_test_id = new.bai_test_id and b.loai = 'test' and t.id = b.nhom_treo_id and t.dong_at is null
     and t.hoc_sinh_id = new.hoc_sinh_id;
  return new;
end $$;
revoke execute on function public._bt_nhom_treo_dong_tg() from public, anon, authenticated;
drop trigger if exists trg_bt_nhom_treo_dong on public.bai_lam;
create trigger trg_bt_nhom_treo_dong after update of trang_thai on public.bai_lam
  for each row when (new.trang_thai = 'da_nop' and old.trang_thai is distinct from 'da_nop')
  execute function public._bt_nhom_treo_dong_tg();

-- ── 11. Màn trợ giảng / Danh sách bổ trợ: nhóm treo theo lớp ─────────────────
--   p_cua_toi = false: Danh sách bổ trợ — môn trong phạm vi xem (_mon_duoc_xem); p_lop NULL = mọi lớp luyện đề của môn.
--   p_cua_toi = true : lá "Bài tập bổ trợ" của trợ giảng — chỉ lớp luyện đề NGƯỜI GỌI được phân công (mọi môn nếu p_mon NULL).
--   Tốn theo số em của các lớp đó (K2).
create or replace function public.fn_bt_nhom_treo_lop(p_mon text, p_lop uuid default null, p_cua_toi boolean default false)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare
  v_hn date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  v_t2 timestamptz := ((v_hn - (extract(isodow from v_hn)::int - 1))::timestamp at time zone 'Asia/Ho_Chi_Minh');   -- 00:00 thứ Hai tuần này
  v jsonb;
begin
  if not public.la_thanh_vien() then raise exception 'Chỉ nhân sự.' using errcode = '42501'; end if;
  if not coalesce(p_cua_toi, false) and not public._mon_duoc_xem(p_mon) then raise exception 'Không có quyền xem môn %.', coalesce(p_mon, '(trống)') using errcode = '42501'; end if;
  with lp as (select l.id, l.ten_lop, l.khoi, l.mon from lop l
               where l.trang_thai = 'dang_hoc' and (p_mon is null or l.mon = p_mon) and (p_lop is null or l.id = p_lop)
                 and (l.giai_doan = 'luyen_de' or l.id = p_lop)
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
end $$;
revoke execute on function public.fn_bt_nhom_treo_lop(text, uuid, boolean) from public, anon;

-- ── 12. Lá menu "Bài tập bổ trợ" (bt_nhom_treo): trợ giảng (lớp mình) + mọi vai đang có Danh sách bổ trợ ───
--   Lá chỉ là cửa vào; phạm vi dữ liệu do fn_bt_nhom_treo_lop kiểm.
insert into public.vai_tro_chuc_nang (vai_tro_id, chuc_nang, chi_xem)
select id, 'bt_nhom_treo', true from public.vai_tro where ten = 'Trợ giảng'
on conflict do nothing;
insert into public.vai_tro_chuc_nang (vai_tro_id, chuc_nang, chi_xem)
select vai_tro_id, 'bt_nhom_treo', true from public.vai_tro_chuc_nang where chuc_nang = 'ds_bo_tro'
on conflict do nothing;
