-- ============================================================================
-- 202612162212 — bat_co_1_1_lop_7f1
-- ----------------------------------------------------------------------------
-- VÌ SAO — Thùy 16/12: "Quỳnh Trang vì sao không hiện lương trợ giảng" → 7F1 là lớp kèm 1-1 (tạo 25/11, 1 học sinh),
--   Lộc phân công Quỳnh Trang vai 'gv' ở 7F1 ngày 10/12. Cờ lop.la_1_1 (mig 202610211555) chỉ bật tay cho 8F1, 11F1
--   lúc thêm cột; lớp 1-1 mở SAU đó mang mặc định false và trên app chưa có ô nào để bật ⇒ _la_gv_kiem_ta coi
--   Quỳnh Trang là GV kiêm TA ⇒ _ta_luong_tinh loại dòng lương TA của bạn ấy ở MỌI kỳ chưa chốt (10, 11, 12/2026 —
--   hàm đọc phân công hiện tại, spec-luong-gay.md §9.2 mục 6). Thùy xác nhận 7F1 là 1-1 và ra lệnh "Bật cờ 7F1".
--   Lớp 1-1 mở sau này vẫn phải bật cờ bằng migration tới khi màn Lớp có ô này.
-- MẤT GÌ (Luật xoá): không xoá gì. Đổi 1 ô của 1 dòng lop (7F1: la_1_1 false → true).
-- ============================================================================

do $$
declare n int;
begin
  -- bám mã gốc (id) của lớp; kèm tên để lệch dù một bên là dừng, không bật nhầm lớp khác
  update public.lop set la_1_1 = true
   where id = '5e329814-af2e-4b52-ac7d-a91fd8feb56f' and ten_lop = '7F1';
  get diagnostics n = row_count;
  if n <> 1 then raise exception 'Không thấy đúng 1 lớp 7F1 để bật cờ 1-1 (thấy %)', n; end if;
end $$;
