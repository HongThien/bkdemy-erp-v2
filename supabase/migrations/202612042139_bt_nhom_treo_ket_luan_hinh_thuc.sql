-- ============================================================================
-- 202612042139 — bt_nhom_treo_ket_luan_hinh_thuc  (spec-luyen-de.md §6.2, §11 đợt 2 việc 3)
-- ----------------------------------------------------------------------------
-- VÌ SAO: kết luận ở Hồ sơ (`bo_tro_ket_luan`) là phần CHUNG của hai hình thức bổ trợ — mốc "đã xem / đã kết luận"
--   (`_bt_moc_xem`), số chốt / huỷ / giữ trên Dashboard đều đọc bảng này. Với hình thức TỰ LÀM, một lần chốt
--   không trỏ hoạt động xếp ca nào (`de_xuat_id` = NULL — KHÔNG ÁP DỤNG), mà CHECK cũ bắt
--   "(kieu = khong_can) = (de_xuat_id is null)". Thêm cột hinh_thuc và nới CHECK đúng cho nhánh mới:
--     hinh_thuc = 'ca'     ⇒ luật cũ giữ NGUYÊN;
--     hinh_thuc = 'tu_lam' ⇒ de_xuat_id NULL, kiểu chỉ chot · giu · huy (nhóm nào → bt_nhom_treo_giao / bt_nhom_treo.dong_*).
--
-- DDL trên bảng app đọc ⇒ file riêng, giao dịch ngắn, lock_timeout (K26a). Cột NOT NULL default hằng = chỉ đổi catalog.
-- CHECK mới thêm NOT VALID rồi VALIDATE, xong mới bỏ CHECK cũ (CHECK mới bao trọn luật cũ cho mọi dòng 'ca').
-- MẤT GÌ: không dữ liệu nào. CHECK `bo_tro_ket_luan_dx_ck` được THAY bằng `bo_tro_ket_luan_dx_ht_ck` (rộng hơn đúng nhánh tu_lam).
-- ============================================================================
set local lock_timeout = '2s';

alter table public.bo_tro_ket_luan add column if not exists hinh_thuc text not null default 'ca';
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'bo_tro_ket_luan_hinh_thuc_ck') then
    alter table public.bo_tro_ket_luan add constraint bo_tro_ket_luan_hinh_thuc_ck check (hinh_thuc in ('ca', 'tu_lam')) not valid;
  end if;
  if not exists (select 1 from pg_constraint where conname = 'bo_tro_ket_luan_dx_ht_ck') then
    alter table public.bo_tro_ket_luan add constraint bo_tro_ket_luan_dx_ht_ck check (
      case when hinh_thuc = 'tu_lam' then de_xuat_id is null and kieu in ('chot', 'giu', 'huy')
           else (kieu = 'khong_can') = (de_xuat_id is null) end) not valid;
  end if;
end $$;
alter table public.bo_tro_ket_luan validate constraint bo_tro_ket_luan_hinh_thuc_ck;
alter table public.bo_tro_ket_luan validate constraint bo_tro_ket_luan_dx_ht_ck;
alter table public.bo_tro_ket_luan drop constraint if exists bo_tro_ket_luan_dx_ck;
comment on column public.bo_tro_ket_luan.hinh_thuc is
  'ca = bổ trợ xếp ca L1–L4 (de_xuat_id trỏ hoạt động) · tu_lam = bài tập bổ trợ tự làm của lớp luyện đề (nhóm ở bt_nhom_treo_giao, de_xuat_id NULL). spec-luyen-de.md §6.';
