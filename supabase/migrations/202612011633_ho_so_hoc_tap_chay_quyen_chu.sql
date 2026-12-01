-- ============================================================================
-- 202612011633_ho_so_hoc_tap_chay_quyen_chu
-- ----------------------------------------------------------------------------
-- VÌ SAO (không phải "làm gì" — đọc SQL là biết làm gì):
--   Mở màn Hồ sơ học tập bằng tài khoản nhân sự thật báo: "permission denied for function _btk_nhom_lich_su".
--   `fn_ho_so_hoc_tap` (mig 202612011544) chạy bằng quyền NGƯỜI GỌI, nhưng 2 hàm nội bộ nó dùng — `_btk_nhom_lich_su` và
--   `_btk_lich_su_hs` — đã đóng với người đăng nhập (K1; chỉ vào được qua hàm chạy quyền chủ như `fn_btk_ds`).
--   Lượt thử 01/12 không lộ vì chạy bằng role chủ `claude_build` (role này không `set role authenticated` được).
--   Sửa theo đúng khuôn `fn_btk_ds` / `fn_btk_dang_nhom`: cho `fn_ho_so_hoc_tap` chạy bằng quyền CHỦ. Hàm đã có sẵn 2 cổng ở
--   đầu thân (chỉ nhân sự `la_thanh_vien()` + đúng quyền môn `_mon_duoc_xem(p_mon)`), cả hai đọc danh tính từ token của người gọi
--   nên không đổi ai xem được gì. KHÔNG mở thêm quyền cho hàm nội bộ nào (giữ K1). search_path đã ghim `public` từ lúc tạo.
--
-- MẤT GÌ (nếu có delete/drop/alter thu hẹp — liệt kê CHÍNH XÁC, Luật xoá): KHÔNG. Chỉ đổi thuộc tính chạy của 1 hàm.
-- ============================================================================

alter function public.fn_ho_so_hoc_tap(uuid, text, integer) security definer;

comment on function public.fn_ho_so_hoc_tap(uuid, text, integer) is
  'Hồ sơ học tập 1 em × 1 môn, MỘT lượt gọi cho cả màn (01/12/2026). Chạy quyền chủ, cổng ở đầu thân: chỉ nhân sự + _mon_duoc_xem. Luật cờ: đầu mig 202612011544.';
