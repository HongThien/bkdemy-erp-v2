-- ============================================================================
-- BẢN NHÁP đợt 4b Kho Test — CHƯA ÁP. Lượt GHI DỮ LIỆU một lần: đánh dấu 'bai_test' cho mọi câu đã nằm trong bài test TRƯỚC khi có
-- trigger tự rơi (4_kho_test_tu_roi.sql). Áp SAU file 4 (câu lưu trong khoảng giữa đã được trigger đánh dấu; on conflict do nothing).
-- Khi Thùy cho phép: chuyển vào supabase/migrations/<timestamp>_kho_test_danh_dau_bai_test_cu.sql, chạy thử trong giao dịch (đếm
-- khớp số đã báo) rồi ROLLBACK, áp bằng `node scripts/migrate.mjs --only <file>`.
-- ----------------------------------------------------------------------------
-- kho_test_danh_dau_bai_test_cu  (đợt 4 của spec-kho-cau-hoi.md §16)
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Thùy 01/12 luật "câu đã từng ở trong bài test thì rơi vào Kho Test" + chọn phương án B cho bài test CŨ (chỉ đúng câu đã nằm trong đề,
--   bản sao chưa thi ở lại luyện). Bài test = ET (bản đồ cũ + mới) · MT đã gán buổi · đề test đầu vào; tính cả mã đề 2 / 3 (cau_hinh.etMaDe).
--   MT MẪU (loai 'mt', chưa gán lớp) không tính. tai_lieu_id = bài test ĐẦU TIÊN có câu đó (ngày sớm nhất).
--   Đếm 05/12 (chỉ đọc, đúng logic file này): Đại 7.912 câu (1.075 bài test) · Hình giải tích 385 · Hình–Học 347 đơn vị (bài nhiều ý
--   tính 1). Ảnh hưởng luyện của học sinh CHỈ xảy ra ở đợt 5 (chưa áp) — đợt này chỉ đổi thứ tự câu của ET / MT.
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Không mất gì — chỉ CHÈN dòng dấu vào kho_test_cau (on conflict do nothing). Gỡ lại được: delete from kho_test_cau where nguon = 'bai_test'
--   and at = <thời điểm áp> (cần Thùy gật như mọi lệnh xoá).
-- ============================================================================

with cap as (
  select tc.ma_cau as ma, d.id as tl, d.ngay, d.created_at
    from tai_lieu_cau tc join tai_lieu_phan p on p.id = tc.phan_id join tai_lieu d on d.id = p.tai_lieu_id
   where d.loai in ('et', 'mt_buoi', 'de_test_dau_vao')
  union all
  select v.ma, d.id, d.ngay, d.created_at
    from tai_lieu d
   cross join lateral jsonb_each(case when jsonb_typeof(d.cau_hinh -> 'etMaDe') = 'object' then d.cau_hinh -> 'etMaDe' else '{}'::jsonb end) e
   cross join lateral jsonb_array_elements_text(case when jsonb_typeof(e.value) = 'array' then e.value else '[]'::jsonb end) v(ma)
   where d.loai in ('et', 'mt_buoi', 'de_test_dau_vao') and v.ma is not null
),
k as (
  select 'dai'::text as kho, q.ma_cau as dv, cap.tl, cap.ngay, cap.created_at from cap join dai_cau_hoi q on q.ma_cau = cap.ma
  union all
  select 'hgt', q.ma_cau, cap.tl, cap.ngay, cap.created_at from cap join hgt_cau_hoi q on q.ma_cau = cap.ma
  union all
  select 'hinh_hoc', coalesce(q.bai_y, q.ma_cau), cap.tl, cap.ngay, cap.created_at from cap join hinh_hoc_cau_hoi q on q.ma_cau = cap.ma
)
insert into public.kho_test_cau (kho, ma, nguon, mon, tai_lieu_id)
select distinct on (k.kho, k.dv) k.kho, k.dv, 'bai_test', public._kho_test_mon(k.kho), k.tl
  from k
 order by k.kho, k.dv, k.ngay nulls last, k.created_at
on conflict do nothing;
