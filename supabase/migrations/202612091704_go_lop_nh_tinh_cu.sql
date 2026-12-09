-- ============================================================================
-- 202612091704 — go_lop_nh_tinh_cu
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Mig 202612091657 thay `_lop_nh_tinh(uuid[])` (gom lần đo MỌI môn — lẫn Toán vào Hóa…)
--   bằng `_lop_nh_tinh(uuid[], text)` theo môn. Bản cũ để lại thì là bẫy: ai gọi nhầm
--   bản một tham số là lẫn môn trở lại, không lỗi gì báo.
--   Kiểm trước khi gỡ (09/12): chỉ `_lop_dang_da_hoc_lam_moi` và `_hs_dang_da_hoc` nhắc tên
--   hàm, cả hai gọi bản 2 tham số · 0 view · 0 dòng pg_depend · 0 chỗ trong src/scripts/functions.
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá):
--   Đúng một hàm: public._lop_nh_tinh(uuid[]) — thân SQL còn trong mig 202611121507 nếu cần đối chiếu.
--   Không đụng dữ liệu. Thùy gật 09/12: "Gỡ đi".
-- ============================================================================

drop function public._lop_nh_tinh(uuid[]);
