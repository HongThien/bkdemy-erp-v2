-- ============================================================================
-- 202612041921 — de_thi_4o_nhan_dau_cham
-- ----------------------------------------------------------------------------
-- VÌ SAO: Thùy 04/12 — ô trả lời ngắn trên app đổi sang TẤM TÔ 4 cột như phiếu của Bộ, và "đáp án cũng phải khớp với cái này".
--   Đo 04/12 trên đề khối 12 ĐÃ DUYỆT (289 đề, 1.691 câu trả lời ngắn): 1.119 câu đáp số ghi kiểu "1,5" — được nhận là 4 ô;
--   569 câu kho ghi dấu CHẤM ("1.5") ⇒ `_de_thi_hop_le_4o` từ chối ⇒ bài phát hành từ đề rơi về ô gõ tự do, không có tấm tô;
--   3 câu thật sự không tô được (5 ký tự: 11664 · 65.41 · 14.83) — chờ người sửa, migration này KHÔNG đụng.
--   Dấu chấm và dấu phẩy là MỘT đáp số (chấm đã coi 23,9 = 23.9 qua fn_tln_normalize, mig 202610011759) ⇒ luật "tô được 4 ô"
--   phải nhìn đáp số SAU khi đưa về cách ghi của phiếu: dấu thập phân là phẩy, dấu trừ là "-".
--
-- LÀM GÌ: `_de_thi_key_4o(p)` = đáp số theo cách ghi của phiếu (NULL nếu không tô được) — một nguồn cho cả luật lẫn hiển thị.
--   `_de_thi_hop_le_4o(p)` giữ chữ ký, giờ soi đáp số sau khi đưa về cách ghi của phiếu ⇒ 7 chỗ đang gọi (fn_de_thi_hoan_thien_bai_test,
--   các hàm thi thử…) tự nhận dấu chấm, không phải sửa từng hàm. Bản soi ở client: KhoDeThi.tsx `hopLePhieu4O` (sửa cùng commit).
--   Đáp số trong kho KHÔNG bị sửa; cách chấm KHÔNG đổi. Bài đã phát hành trước đó giữ nguyên ô nhập cũ (không dò lại).
--
-- MẤT GÌ: không xoá / thu hẹp gì. Chỉ NỚI: thêm đáp số được coi là tô được.
-- ============================================================================

-- Luật nằm ở MỘT chỗ (_de_thi_hop_le_4o, tự đứng — không gọi hàm khác để mọi role đang có quyền gọi nó vẫn gọi được).
create or replace function public._de_thi_hop_le_4o(p text)
returns boolean language sql immutable as $$
  select k is not null and length(k) between 1 and 4 and k ~ '^-?[0-9]*,?[0-9]+$'
         and (position(',' in k) = 0 or position(',' in k) in (2, 3))
  from (select translate(btrim(p), '.−', ',-') k) x
$$;

create or replace function public._de_thi_key_4o(p text)
returns text language sql immutable as $$
  select case when public._de_thi_hop_le_4o(p) then translate(btrim(p), '.−', ',-') end
$$;
comment on function public._de_thi_key_4o(text) is
  'Đáp số trả lời ngắn theo cách ghi của phiếu 4 ô (dấu thập phân là phẩy, dấu trừ "-"); NULL nếu không tô được. Nhận cả "1.5" lẫn "1,5".';

-- Hàm thuần (không đọc bảng): cho người đã đăng nhập gọi để màn nhân sự soi cùng một luật; người chưa đăng nhập thì không.
revoke all on function public._de_thi_key_4o(text) from public, anon;
grant execute on function public._de_thi_key_4o(text) to authenticated;
