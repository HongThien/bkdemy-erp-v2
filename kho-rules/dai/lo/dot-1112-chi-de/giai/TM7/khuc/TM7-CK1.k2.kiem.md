KẾT LUẬN: ĐẠT

# Biên bản kiểm — TM7-CK1 khúc k2 (trạm kiểm Opus, 13/12)

Mã luật tệp giải: `d879b1c53981` = mã hiện hành.
Số câu: 26 tự luận (Bài 3a–3i · 4a–4i · Bài 5–8 · Bài 14–17). Giải mù: `TM7-CK1.k2.mu.md` (ghi trước khi mở tệp giải). Bản gốc: `TM7-CK1.k2.soan.goc.md`.
Pha 0: phần đề đối chiếu ảnh gốc `goc.pdf` trang 4–7 (phóng 220–900 dpi) — không sót bài / ý, số và ký hiệu khớp.
Thử máy (script riêng của trạm kiểm, viết từ đề: `LV\tam-k2-kiem\t.mjs`): 37 phép thử, 0 FAIL — Bài 3, 4 thay ngược + quét lưới hữu tỉ (bắt sót nghiệm), Bài 7 tính %, Bài 8 dãy tăng / giảm, Bài 14–15 lưới số thực + kiểm cả đoạn dấu bằng (14c, 14d), Bài 16 vét cạn $|x|,|y|\le500$, Bài 17 vét cạn $n\le100000$.

## Đáp án mù ↔ tệp giải
Lệch kết quả toán: 0 / 26 câu (mọi `dap_an=` và từng ý của Bài 5–8, 14–17 khớp).
Lệch trường `dap_an`: 1 — Bài 6 tệp giải ghi `dap_an=Không`; câu hỏi "có … không? Vì sao?" là giải thích ⇒ `dap_an=—` (§A10). Đã sửa (`nen_sua`).

## Bảng lỗi theo loại (số câu đã sửa)
- Chép đề: 0.
- Đáp số: 0.
- Lập luận: 1 — Bài 14d: tệp giải kết "$D=6$ khi $1\le x\le7$" nhưng chỉ chứng minh $D=6$ trên $1<x<7$; đã thêm dòng thay $x=1$, $x=7$.
- Phạm vi kiến thức: 0.
- Định dạng: 3 — Bài 16, Bài 17a dùng bảng Markdown (cấm, §A10) ⇒ viết lại thành từng dòng trường hợp; Bài 6 `dap_an` (trên).
- Khuôn Bước: 4 câu (9 ý) sửa tiêu đề / cách chia —
  - Bài 14c, 14d, 14e, 14f, Bài 16, Bài 17a, 17b: tiêu đề Bước chung chung ("Xét …", "Đánh giá mẫu số", "So sánh hai trường hợp", "Lập bảng giá trị", "Tách phần nguyên …") ⇒ đổi thành ĐÍCH của bước (vd "Bước 2: Với $x<\dfrac{-1}{2}$ thì $C>\dfrac{7}{2}$", "Bước 1: Đưa về $(x+2).(y-1)=3$"); nội dung giữ, chỉ thêm lí do "tử dương, mẫu càng lớn thì giá trị càng nhỏ" ở 14e, 14f.
  - Bài 15d, 15e: tệp giải chia 3 bước mỗi bước một dòng (bước 3 lặp lại kết luận bước 2) — lời giải chỉ ~4 dòng, cùng cỡ 15a–c (không chia) ⇒ bỏ Bước, viết dòng liền + `Vậy …` (§A6c "bài nâng cao chỉ một hai dòng thì không chia", §A6b "mốc một dòng thì gộp").
  - Giữ chia Bước: 14c, 14d, 14e, 14f, 16, 17a, 17b (≥ 2 chặng thật). Không chia: Bài 3, 4, 5–8, 14a, 14b, 15a–e — đúng §A6c.
- Phân loại (kho / loại câu): 0 — mọi câu `kho=dai`, `tu_luan` đúng (đáp án tập nghiệm / phân số / nhiều ý).
- Hình: 3 hình đề `nguon=goc` (b6 bảng, b7 quạt, b8 đoạn thẳng) — ảnh đọc được, không lộ đáp án ⇒ giữ `goc`. Khúc `k*` không cần hình giải.

## Phạm vi (từng câu)
- Bài 3a–3i: phạm vi: đạt (chuyển vế, nhân chia số hữu tỉ, luỹ thừa $a^0=1$ — Ch I).
- Bài 4a–4c, 4i: phạm vi: đạt (giá trị tuyệt đối, căn bậc hai $\sqrt{\dfrac19}=\dfrac13$ — Ch II).
- Bài 4d–4h: phạm vi: đạt (đưa về cùng số mũ, mũ chẵn hai trường hợp, tích bằng 0 — không hằng đẳng thức).
- Bài 5–8: phạm vi: đạt (Ch V — phân loại dữ liệu, tính đại diện, biểu đồ quạt, biểu đồ đoạn thẳng).
- Bài 14–15: phạm vi: đạt ($A^2\ge0$, $|A|\ge0$, $\sqrt{A}\ge0$, xét dấu bỏ giá trị tuyệt đối, so sánh phân số cùng tử dương — không dùng $|a|+|b|\ge|a+b|$).
- Bài 16, 17: phạm vi: đạt (đặt nhân tử chung, ước của số nguyên — lớp 6; số lẻ / chẵn).

## Cờ `**Chưa chắc:**` / Ghi chú
- Đã XOÁ cờ Bài 7 (ghép hoa văn chú giải): phóng chú giải 900 dpi — Toán = ô gạch ngang ($30\%$), Thể thao = chấm ($10\%$), Tiếng anh = đan dày ($45\%$), Âm nhạc = lưới chéo ($15\%$); nhân chứng thứ hai độc lập: thứ tự chú giải trùng thứ tự các phần theo chiều kim đồng hồ từ đỉnh ($30\to10\to45\to15$). Cách ghép nối vào cuối dòng `**Ghi chú:**` có sẵn của câu (cho người duyệt). Đáp số 150 / 75 giữ nguyên.
- Bài 8: giữ `Lưu ý:` đầu Phần 2 + Ghi chú bước 1 (điểm tháng 12 không có nhãn số). Phóng 400–600 dpi: điểm cuối nằm trên vạch 90, cao hẳn mọi điểm (hai điểm 70 nằm dưới) ⇒ a) tháng 12 chắc theo hình, không cần cờ.
- Bài 17: Ghi chú lỗi in "sô" của bước 1 — giữ.
- Còn lại: 0 cờ `**Chưa chắc:**`.

## Cổng
- `dung-de-tu-soan.mjs … --khoi 7 --buoc-3 --chi-kiem` ⇒ ✔ đạt cổng (26 câu, hình 3, chưa chắc 0).
- `khuc.mjs kiem TM7 TM7-CK1 k2` ⇒ ✔ 26 câu, phần đề y nguyên tệp chỉ-đề.
