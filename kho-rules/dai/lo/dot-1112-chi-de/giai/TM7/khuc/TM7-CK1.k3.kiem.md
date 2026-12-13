# Biên bản kiểm — TM7-CK1 khúc k3 (trạm kiểm Opus, 13/12)

KẾT LUẬN: ĐẠT

Mã luật tệp giải: `d879b1c53981` = mã hiện hành.
Số câu: 16 (MH Câu 1–8 trắc nghiệm · MH Bài 1a–c, 2a–c, 3, 5 tự luận). Giải mù: `TM7-CK1.k3.mu.md` (ghi trước khi mở tệp giải). Bản gốc: `TM7-CK1.k3.soan.goc.md`.
Pha 0: đối chiếu ảnh gốc trang 19–20 (goc.pdf tr. 8–9) — đủ câu, phương án, số liệu; biểu đồ `mh3.png` khớp (25% · 25% · 50%), nhãn `nguon=goc` đúng (ảnh đọc rõ).
Thử máy (script riêng `LV\tam-k3\kiem\t.mjs`, phân số BigInt): MH Câu 1, 2, 3, 7 · MH Bài 1a, 1b, 1c, 2a, 2b, 2c (quét lưới hữu tỉ mẫu ≤ 33 bắt sót nghiệm), 3b, 5 (vét cạn $x,y\in[-200;200]$ + kiểm dấu bằng VT $=4\Leftrightarrow1\le x\le5$) — 13 phép thử, 0 FAIL.

## Đáp án mù ↔ tệp giải
Lệch: 0 / 16 câu (mọi `dap_an=` khớp; MH Bài 3 và MH Bài 5 khớp nội dung: biểu đồ hình quạt tròn, $75\%$; năm cặp $(x;-1)$, $x\in\{1;…;5\}$).

## Chỗ sửa (bảng lỗi theo loại)
| Loại | Số câu sửa | Câu |
|---|---|---|
| Chép đề | 0 | — |
| Đáp số | 0 | — |
| Lập luận | 0 | — |
| Phạm vi | 0 | — |
| Định dạng / trình bày | 2 | MH Câu 6, MH Bài 5 |
| Ghi chú lỗi đề | 2 | MH Câu 6, MH Câu 7 |
| Phân loại · hình | 0 | — |

- MH Câu 6: xoá `**Chưa chắc:**` — thiếu kí hiệu tam giác ở A, B là lỗi in hiển nhiên, mọi cách đọc B, C, D đều sai ⇒ A duy nhất, không có hai cách hiểu cho đáp số khác nhau. Nối vào dòng `**Ghi chú:**` cách đọc A, B; thêm `Lưu ý:` đầu Phần 2 để học sinh hiểu phương án. Giữ `dap_an=A`.
- MH Câu 7: nối vào `**Ghi chú:**` "Lỗi in hiển nhiên, đề hỏi số đo góc $E$" (bản cũ chỉ ghi "có vẻ").
- MH Bài 5: "Cộng hai vế:" ⇒ "Cộng vế theo vế hai bất đẳng thức trên:" và tách công thức ra dòng riêng (§A18).

## Bước (§A6c)
- MH Bài 5 (bài cuối đề minh hoạ, nâng cao): chia 4 Bước, tiêu đề là đích (VT $\ge4$ · VP $\le4$ · hai vế cùng bằng 4 ⇒ $y$ · tìm $x$), kết `Vậy …` ngoài các bước — đúng.
- Các câu còn lại (trắc nghiệm, tính, tìm $x$, thống kê): không chia Bước — đúng.

## Phạm vi (từng câu)
- MH Câu 1, 2, 3, MH Bài 1a–c, 2a–c: phạm vi: đạt (Ch I số hữu tỉ, Ch II căn bậc hai số học · làm tròn · giá trị tuyệt đối).
- MH Câu 4, MH Bài 3: phạm vi: đạt (Ch V — dữ liệu định lượng, biểu đồ hình quạt tròn).
- MH Câu 5, 8: phạm vi: đạt (Ch III — tiên đề Ơ-clit, góc đối đỉnh).
- MH Câu 6, 7: phạm vi: đạt (Ch IV — định nghĩa hai tam giác bằng nhau, tổng ba góc).
- MH Bài 5: phạm vi: đạt — dùng $|a|\ge a$, $|a|\ge -a$ (định nghĩa GTTĐ) rồi đánh giá hai vế; đúng phương pháp dạng "đánh giá riêng từng vế" có trong bản đồ K7 (lý thuyết ghi BĐT giá trị tuyệt đối), không dùng công cụ lớp trên.

## Cờ
- Đã xoá: `**Chưa chắc:**` MH Câu 6 (lí do ở trên).
- Đã thêm: không. Câu còn `**Chưa chắc:**`: 0.

## Cổng
- `dung-de-tu-soan.mjs … --khoi 7 --buoc-3 --chi-kiem` ⇒ ✔ đạt cổng (16 câu, 8 TN · 8 tự luận, hình 1, chưa chắc 0).
- `khuc.mjs kiem TM7 TM7-CK1 k3` ⇒ ✔ 16 câu, phần đề y nguyên tệp chỉ-đề.

KẾT LUẬN: ĐẠT
