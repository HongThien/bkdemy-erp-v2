-- Hàm nội bộ của mig 202612121530 chỉ được gọi từ hàm secdef (chạy bằng owner) ⇒ client không cần EXECUTE (cổng K1 của check:kien-truc).
revoke execute on function public._de_thi_kiem_cau_de(uuid, text) from authenticated;
revoke execute on function public._de_thi_go_ban_luyen(text) from authenticated;
revoke execute on function public._de_thi_don_khi_roi_kho(text, text) from authenticated;
