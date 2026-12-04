-- ============================================================================
-- de_thi_key_4o_thu_quyen
-- ----------------------------------------------------------------------------
-- VÌ SAO: mig 202612041921 cấp EXECUTE `_de_thi_key_4o` cho người đăng nhập "để màn nhân sự soi cùng luật" — nhưng màn dùng
--   bản soi ở client (`hopLePhieu4O`), không gọi hàm này. Hàm tên bắt đầu `_` là hàm nội bộ, client không được gọi
--   (spec-kien-truc K1; cổng `check:kien-truc` mục db_ham_noi_bo_mo tăng 1 vì nó). Thu lại; hàm trong DB (chủ sở hữu) vẫn gọi được.
-- MẤT GÌ: quyền gọi `_de_thi_key_4o` của role authenticated — chưa có chỗ nào ở client gọi (grep src: 0).
-- ============================================================================
revoke execute on function public._de_thi_key_4o(text) from authenticated;
