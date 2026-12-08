-- ============================================================================
-- 202612081753 — bai_test_to_o_gon_ham
-- ----------------------------------------------------------------------------
-- VÌ SAO: mig 202612081751 (2 phút trước, cùng phiên) tách danh sách khối ra hàm `_bt_khoi_to_o`. Hàm tên bắt đầu `_` mà người
--   đăng nhập gọi được ⇒ cổng `check:kien-truc` mục K1 tăng. Trigger chạy bằng quyền người ghi nên không thu quyền hàm đó được
--   (thu là người phát hành bài bị chặn). Gọn nhất: ghi thẳng danh sách khối trong thân hàm trigger — vẫn MỘT chỗ.
--
-- MẤT GÌ: bỏ hàm `_bt_khoi_to_o(text)` — hàm thuần, vừa tạo ở mig 202612081751, chưa nơi nào khác gọi. Không mất dữ liệu.
-- ============================================================================
set local lock_timeout = '3s';

create or replace function public._trg_bai_test_cau_to_o()
returns trigger language plpgsql set search_path = public as $$
begin
  -- WHEN của trigger đã lọc: loai_cau = 'tra_loi_ngan' và kieu_nhap còn trống.
  -- Khối dùng tấm tô 4 ô cho MỌI câu trả lời ngắn (Thùy 08/12): 10 · 11 · 12 — nới thì sửa đúng dòng dưới.
  if public._de_thi_hop_le_4o(new.dap_an_key #>> '{}')
     and exists (select 1 from bai_test b join lop l on l.id = b.lop_id
                  where b.id = new.bai_test_id and l.khoi in ('10', '11', '12')) then
    new.kieu_nhap := 'phieu_4o';
  end if;
  return new;
end $$;

drop function if exists public._bt_khoi_to_o(text);
