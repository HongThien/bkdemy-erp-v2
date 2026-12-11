# Biên bản kiểm — LTV6-CK1 khúc k5 (Bài 18.1 → Bài 34) · trạm kiểm Opus · 11/12

- Số câu: 22 (13 Đại nâng cao + 9 Hình). Mã luật tệp giải `84f98d975c3b` = mã hiện hành.
- Pha 1 giải mù: `LTV6-CK1.k5.mu.md` (ghi trước khi mở tệp giải); thử máy `LV/tam-k5-kiem/k.py` (vét cạn 18.x, 19.x; mod 21.x, 22.x; tiền 30, 31, 32).
- Bản gốc trước khi sửa: `LTV6-CK1.k5.soan.goc.md`.

## Đáp án mù ↔ tệp giải
- Lệch: 0 câu. Mọi `dap_an=` và kết quả từng ý của 22 câu khớp mù (kể cả 22.5 n ∈ {1;3}, 32b 3 210 975 đồng theo đề in, 32c 122 cây).

## Sửa
- Lập luận / trình bày: Bài 22 ý 3 — đổi tên thương $p$ → $s$ (trùng chữ $p$ số nguyên tố của các ý khác).
- Bước (§A6c): Bài 22 ý 5 — sắp lại 2 bước có đích (loại $n\ge4$ · thử $n\in\{0;1;2;3\}$), bỏ bước chỉ một dòng "Xét n=3". Bài 32a, 33b — BỎ Bước (chỉ là tính diện tích nhiều phép song song, không phải bài nâng cao). Bài 32c — giữ Bước (đếm cây trên đường gấp khúc hở, có bẫy hai đầu), gộp bước 4 một dòng vào bước 3 (còn 3 bước).
- Bài 34 — đổi lời giải chính sang cách hiểu thông thường SGK (chữ cái không kể dấu: tâm O, H, I, N; trục C, O, H, I, T, E), giữ cờ và nêu kết quả khi tính cả dấu (tâm H, N; trục C, H, T); sửa Ghi chú + Chưa chắc theo đó.
- GHI CHÚ CHO NGƯỜI DUYỆT: cập nhật danh sách Bước, ghi đã xem bản gốc Bài 32.
- Phạm vi: đạt cả 22 câu — không chuyển vế, không giá trị tuyệt đối, không ƯCLN.BCNN = a.b (19.2 / 19.3 lập luận bằng ước của BCNN + bội của ƯCLN rồi lọc), không $(a^m)^n$ như quy tắc (20 viết ra tích / nhóm thừa số), không số đo góc, không "đường chéo chia đôi" làm dấu hiệu.
- Lập luận đã soát đủ: 18.1–18.4 xét đủ ước nguyên (âm lẫn dương); 19.1 chứng minh ƯCLN(m,n)=1 tại chỗ; 21.4 đếm 63 số hạng, $A$ lẻ ⇒ không chia hết 10; 22.2, 22.3 (thử lại 3 phép chia), 22.6 chu kì tận cùng đúng. Số đo đọc từ hình 25–31, 33 khớp ảnh.

## Câu còn `**Chưa chắc:**`
- Bài 32: bản gốc (goc.pdf trang 14, phóng 300 dpi) in đúng "giá cam là 25 đồng/kg" ⇒ giải theo đề in, cờ nêu kết quả nếu là 25 nghìn (10 179 000 đồng).
- Bài 34: đề in chữ có dấu ⇒ hai cách hiểu (không kể dấu / kể dấu), lời giải nêu cả hai.
- Bài 31: không cờ — nhãn ý thứ ba in "a)" đã có Ghi chú; công thợ 350 000 đồng tính một lần (Ghi chú).

## Cổng
- `dung-de-tu-soan.mjs … --khoi 6 --buoc-3 --chi-kiem` ⇒ ✔ đạt cổng.
- `khuc.mjs kiem LTV6 LTV6-CK1 k5` ⇒ ✔ 22 câu, phần đề y nguyên.

KẾT LUẬN: ĐẠT
