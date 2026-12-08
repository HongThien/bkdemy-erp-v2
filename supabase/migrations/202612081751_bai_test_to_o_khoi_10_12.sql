-- ============================================================================
-- 202612081751 — bai_test_to_o_khoi_10_12
-- ----------------------------------------------------------------------------
-- VÌ SAO: Thùy 08/12 — "mọi câu trả lời ngắn của 10 11 12 chuyển sang phương án tô các ô" + "giờ có cách tô trả lời ngắn chính xác
--   rồi thì các bài cấp 3 hiện đúng form gốc". Tấm tô 4 cột trên app HS đã có từ 04/12 (bai_test_cau.kieu_nhap = 'phieu_4o') nhưng
--   chỉ bài phát hành TỪ ĐỀ THI mới được gắn (fn_de_thi_hoan_thien_bai_test). Đo 08/12 trên bài của lớp khối 10–12 trong 60 ngày:
--   807 câu trả lời ngắn, 716 câu đáp số tô được, mới 178 câu có tấm tô — 538 câu còn lại em phải gõ tự do.
--   Kho khối 10–12 (Đại + Hình giải tích, câu đã duyệt): 5.988 câu trả lời ngắn, 5.791 câu (96,7%) tô được ngay.
--
-- LÀM GÌ: luật nằm ở MỘT chỗ — trigger BEFORE INSERT trên bai_test_cau. Câu 'tra_loi_ngan' chưa có kieu_nhap, bài thuộc lớp
--   khối 10–12 (bai_test.lop_id → lop.khoi) và đáp số tô được (_de_thi_hop_le_4o) ⇒ kieu_nhap = 'phieu_4o'. Mọi đường ghi bài
--   (phát hành tài liệu từ client · _kho_snapshot_cau của bổ trợ / bù / thi thử / tự luyện) ăn theo, không sửa từng hàm.
--   Không lọc theo môn (đối xứng: phiếu trả lời ngắn 4 ô là chung cho các môn thi tốt nghiệp).
--   Câu đáp số KHÔNG tô được ⇒ kieu_nhap để trống ⇒ ô gõ tự do như cũ. Cách chấm KHÔNG đổi (fn_tln_normalize).
--   Bài ĐÃ phát hành giữ nguyên (không dò lại). Khối 9 trở xuống không đổi (bài từ đề thi vẫn do fn_de_thi_hoan_thien_bai_test gắn).
--   Điều kiện WHEN của trigger chỉ cho dòng trả lời ngắn đi vào hàm ⇒ dòng trắc nghiệm (phần lớn lượt ghi của tự luyện) không tốn gì thêm.
--
-- MẤT GÌ: không xoá / thu hẹp gì.
-- ============================================================================
set local lock_timeout = '3s';

-- Khối nào dùng phiếu tô 4 ô cho MỌI câu trả lời ngắn — một chỗ để sau này nới.
create or replace function public._bt_khoi_to_o(p_khoi text)
returns boolean language sql immutable as $$
  select p_khoi in ('10', '11', '12')
$$;
comment on function public._bt_khoi_to_o(text) is
  'Khối mà mọi câu trả lời ngắn trên app dùng tấm tô 4 ô (Thùy 08/12: khối 10 · 11 · 12). Luật ở một chỗ.';

create or replace function public._trg_bai_test_cau_to_o()
returns trigger language plpgsql set search_path = public as $$
begin
  -- WHEN của trigger đã lọc: loai_cau = 'tra_loi_ngan' và kieu_nhap còn trống
  if public._de_thi_hop_le_4o(new.dap_an_key #>> '{}')
     and exists (select 1 from bai_test b join lop l on l.id = b.lop_id
                  where b.id = new.bai_test_id and public._bt_khoi_to_o(l.khoi)) then
    new.kieu_nhap := 'phieu_4o';
  end if;
  return new;
end $$;

drop trigger if exists trg_bai_test_cau_to_o on public.bai_test_cau;
create trigger trg_bai_test_cau_to_o
  before insert on public.bai_test_cau
  for each row when (new.loai_cau = 'tra_loi_ngan' and new.kieu_nhap is null)
  execute function public._trg_bai_test_cau_to_o();
