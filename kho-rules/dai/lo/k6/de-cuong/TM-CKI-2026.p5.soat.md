KẾT LUẬN: ĐẠT

# Biên bản SOÁT — TM-CKI-2026 phần 5 (Bài 5, 6, 7, 8a–8e)

- Trạm kiểm: Opus · luật hiện hành `6bbed6fa1f75` — tệp soạn mang đúng mã `luat: 6bbed6fa1f75` ✓.
- Giải mù trước: `TM-CKI-2026.p5.kiem.md` (script `tam\kiem-p5\kiem.mjs`, 15 PASS / 0 FAIL). Bản gốc đã sao: `TM-CKI-2026.p5.soan.goc.md`.
- Đối chiếu đề (Pha 0) với ảnh `t-4.png`, `t-5.png`: 8/8 câu chép đúng, không sót ý. Đề không có đáp án in ⇒ không có cột "khớp đáp án in".
- So đáp số: **8/8 khớp** đáp số mù; 0 câu lệch.
- Cổng `dung-de-tu-soan.mjs --khoi 6 --chi-kiem`: **✔ đạt cổng** (8 câu · 3 TLN · 5 tự luận · chưa chắc 0).

## Số câu sửa theo loại lỗi

| Loại lỗi | Số câu sửa | Câu |
|---|---|---|
| Chép đề | 0 | — |
| Đáp số | 0 | — |
| Lập luận | 0 | — |
| Phạm vi kiến thức | 1 | Bài 8e |
| Định dạng (Ghi chú nói chuyện trạm, khuôn "Đề sai") | 3 | Bài 8c, 8d, 8e |
| Phân loại (loại câu / kho / dạng / mức chắc) | 0 | — |
| Hình | 0 | — |

## Từng câu

| nhãn | đáp số mù | đáp số soạn | khớp? | phạm vi | dạng | sửa gì |
|---|---|---|---|---|---|---|
| Bài 5 | 6 | 6 (TLN) | khớp | phạm vi: đạt (ƯC, ƯCLN qua phân tích TSNT — Ch II) | giữ NDB00404 cao | không |
| Bài 6 | 600 | 600 (TLN) | khớp | phạm vi: đạt (BC = B(BCNN), khoảng có hai đầu mút — Ch II) | giữ NDB00410 cao (khớp gần nguyên ví dụ 1 của dạng) | không |
| Bài 7 | 119 | 119 (TLN) | khớp | phạm vi: đạt (thiếu 1 ⇒ $x+1\in$ BC; xét chia hết cho 7 bằng phép chia có dư — Ch I–II) | giữ NDB00411 cao | không |
| Bài 8a | C 26 cm; S 36 cm² | C 26 cm; S 36 cm² | khớp | phạm vi: đạt (công thức HCN — Ch IV) | giữ `—` (kho hinh_hoc; GHI CHÚ: NDB01218) | không |
| Bài 8b | C 12 cm; S 9 cm² | C 12 cm; S 9 cm² | khớp | phạm vi: đạt (công thức hình vuông) | giữ `—` (NDB01218) | không |
| Bài 8c | C 23 cm; S 22 cm² | C 23 cm; S 22 cm² | khớp | phạm vi: đạt (tính theo số in, không Pythagore) | giữ `—` (NDB01218) | Ghi chú: bỏ câu "(trạm soạn kiểm lại bằng toạ độ)" (§A14 cấm chuyện trạm), viết lại theo khuôn "Đề sai: …" (§A14; dòng "Lưu ý:" đầu Phần 2 đã có) |
| Bài 8d | C 28 cm; S 48 cm² | C 28 cm; S 48 cm² | khớp | phạm vi: đạt (S thoi = tích hai chéo : 2; không dùng "chéo chia đôi nhau") | giữ `—` (NDB01218) | như 8c: Ghi chú bỏ chuyện trạm, khuôn "Đề sai (lệch nhẹ): …" |
| Bài 8e | C 16 cm; S 12 cm² | C 16 cm; S 12 cm² | khớp | phạm vi (bản soạn): **vi phạm "đường vuông góc ngắn hơn đường xiên" (Toán 7)** — Phần 1 Bước 2 và dòng Lưu ý Phần 2 lập luận "AH = 4 > AB = 3 nên AH không thể vuông góc BC"; **sau sửa: đạt** (chỉ nêu cách hiểu AH ⊥ CD, dùng cạnh đối HBH bằng nhau — tính chất SGK 6 Bài 19, không làm dấu hiệu) | giữ `—` (NDB01218) | Viết lại Bước 1–2 Phần 1 + mở Phần 2 (Lưu ý cách hiểu · chép dữ kiện · "Vì $ABCD$ là hình bình hành nên $CD=AB$"); Ghi chú viết lại cho người duyệt (lí do loại cách đọc AH ⊥ BC, bỏ chuyện trạm); xoá cờ Chưa chắc (xem dưới) |

Kiểm toạ độ hình (script `kiem-p5`): 8c cạnh bên dựng được 4,717 cm ≠ 6 · 8d cạnh dựng được 7,211 cm ≠ 7 · 8e khoảng cách lớn nhất từ A tới BC = 3,000 < 4 (cách đọc AH ⊥ BC không tồn tại), cách đọc AH ⊥ CD dựng được với 2 bộ toạ độ (A(3;4), A(−3;4)), S = 12 cả hai. 15 phép kiểm, 0 FAIL.

## Cờ `**Chưa chắc:**`

- **Đã xoá — Bài 8e** ("đề không nói AH ứng với cạnh nào… đáp số theo hướng dẫn của giáo viên có thể là cách đọc kia"): kiểm chắc bằng toạ độ — cách đọc AH ⊥ BC làm hình không tồn tại (khoảng cách từ A tới BC ≤ AB = 3 < 4), nên chỉ còn MỘT cách đọc có nghĩa (Hình chung › Giải: "cách đọc làm bài vô lí là cách sai"), trùng với hình vẽ thông thường (AH hạ từ A xuống đáy DC). Điều người duyệt cần biết đã nằm ở `**Ghi chú:**`.
- Đã thêm: không.
- Còn lại: 0.

## Ghi chú khác (không sửa)

- Bài 8c, 8d: đề sai số liệu (không dựng được hình) — giữ giải theo số in đúng luật §A4 "Đề sai"; người duyệt có thể quyết có đưa vào kho hay không.
- Kho Bài 8a–8e = `hinh_hoc`, `dang=—` `chac=—` đúng quy ước; dạng Đại tương ứng NDB01218 đã ghi ở bảng GHI CHÚ cuối tệp.
