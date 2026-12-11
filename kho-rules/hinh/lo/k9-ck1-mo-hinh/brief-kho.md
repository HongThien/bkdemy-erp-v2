# Brief — câu nào KHÔNG phải Hình mà là Hình giải tích (K9, đề thi + đề cương Cuối kì I)

Thùy 11/12: "Các bài toán lượng giác có hình, thì tính là Hình giải tích, ko tính là Hình." Luật phân kho K9 (`spec-giai-bai.md` Phần B K9 "Phân kho"):
- **Hình giải tích (`hgt`)**: tỉ số lượng giác góc nhọn, hệ thức cạnh–góc trong tam giác vuông, giải tam giác vuông, bài THỰC TẾ đo đạc (tháp, hải đăng, cột cờ, thang, bóng nắng, góc nâng / góc hạ, khoảng cách, dốc…) — CÓ HÌNH VẼ cũng vẫn là `hgt`. Và **hình không gian trụ – nón – cầu** (diện tích, thể tích) cũng là `hgt` (Thùy 30/11).
- **Hình (`giu`)**: đường tròn, tiếp tuyến, góc nội tiếp, tứ giác nội tiếp, chứng minh hình phẳng, độ dài cung / diện tích quạt – viên phân – vành khuyên, bài Hình nhiều ý có chứng minh mà lượng giác chỉ là một bước / một ý trong đó.
- **Đại (`dai`)**: bài cực trị / tối ưu bối cảnh hình mà lời giải thuần đại số; bài không có nội dung hình.

Xét câu HỎI gì (đọc cả đề + lời giải), không xét "có hình vẽ hay không".

## Đầu ra — ghi `kho-N.json` (N = số lô), mảng JSON, CHỈ các câu KHÔNG giữ ở Hình:
[{"ma_cau":"HHC…","kho":"hgt","chac":"cao","ly_do":"≤ 12 từ"}]
- `kho`: "hgt" hoặc "dai". `chac`: "cao" (chắc) hoặc "vua" (phân vân — vd bài nhiều ý trộn đường tròn + lượng giác).
- Câu ở lại Hình ⇒ KHÔNG ghi.
- Cuối cùng trả lời ngắn: số câu đã đọc, số hgt / dai (cao · vừa), 3 câu kém chắc nhất.
