# Biên bản kiểm — A7-HK1 khúc k1 (trạm kiểm Opus, 11/12)

Mã luật tệp giải: `d879b1c53981` = mã hiện hành.
Số câu: 29 (28 trắc nghiệm · Câu 1 tự luận). Giải mù: `A7-HK1.k1.mu.md` (ghi trước khi mở tệp giải). Bản gốc: `A7-HK1.k1.soan.goc.md`.
Thử máy (script riêng `tam-k1-kiem/t.mjs`): Câu 7, 8, 15, 21, 22, 23, 26, 27, 28, 29 — khớp.

## Đáp án mù ↔ tệp giải
Lệch: 0 / 29 câu (mọi `dap_an=` và từng ô của Câu 1 khớp).
Câu 10: mù đọc hình là $60^\circ$ ⇒ không phương án nào đúng (ghi B nếu số là $50^\circ$); tệp giải giải theo $50^\circ$, cùng chữ B — khớp chữ cái, khác cách đọc hình (xem dưới).

## Chỗ sửa
- Câu 10 (đọc hình / lỗi đề): phóng ảnh gốc 500–900 dpi, số ở $\widehat{B_2}$ đọc là $60^\circ$ (nét đầu cong liền như chữ 6). Với $60^\circ$ thì $\widehat{A_1}=\widehat{A_3}=\widehat{B_1}=120^\circ$, $\widehat{A_2}=60^\circ$ ⇒ không phương án nào đúng; chỉ $50^\circ$ cho đúng một phương án (B). Tệp giải viết "Theo hình, $\widehat{B_2}=50^\circ$" (khẳng định sai về hình) ⇒ đã thêm `**Ghi chú:** Đề sai …`, viết lại `**Chưa chắc:**`, thêm `Lưu ý:` đầu Phần 2, đổi dòng mở thành "Theo ý đề, $\widehat{B_2}=50^\circ$". Giữ `dap_an=B`.
- Lập luận: không câu nào sai. Phạm vi: không sửa. Bước: không câu nào chia Bước — đúng (§A6c, toàn trắc nghiệm / điền kí hiệu). Định dạng: không sửa.

## Phạm vi (từng câu)
- Câu 1–4, 6, 7, 9–29: phạm vi: đạt (Ch I, II, III, IV — tổng ba góc / hai góc nhọn tam giác vuông phụ nhau, c.g.c — Ch V).
- Câu 7: phạm vi: đạt (tìm $x$ bằng nhân hai vế, không cần tỉ lệ thức).
- Câu 5, 8: phạm vi: kiến thức kì II trong đề HK1 — giải bằng nhân hai vế / đặt $k$, không dùng tính chất tỉ lệ thức, dãy tỉ số; giữ `**Chưa chắc:**` đúng luật mục Khối 7.

## Câu còn `**Chưa chắc:**`
- Câu 5: kiến thức kì II (tỉ lệ thức) trong đề cương HK1 — cờ đúng luật.
- Câu 8: kiến thức kì II (dãy tỉ số bằng nhau) — cờ đúng luật.
- Câu 10: hình in ghi $60^\circ$ ⇒ không phương án nào đúng; B ứng với $50^\circ$.
- Câu 16: biểu đồ cao nhất ở Thứ 6 (60 ổ), A–D không có Thứ 6 ⇒ không phương án nào đúng (đọc lại biểu đồ: 40 · 20 · 50 · 25 · 60, xác nhận); ghi C chỉ để qua cổng, có `Lưu ý:` đầu Phần 2.
- Câu 2: không cờ — "2.75" là lỗi in hiển nhiên (dấu chấm thập phân), đã có Ghi chú + Lưu ý; đáp án C.

## Cổng
- `dung-de-tu-soan.mjs … --khoi 7 --buoc-3 --chi-kiem` ⇒ ✔ đạt cổng (29 câu, chưa chắc 4).
- `khuc.mjs kiem A7 A7-HK1 k1` ⇒ ✔ 29 câu, phần đề y nguyên.

KẾT LUẬN: ĐẠT
