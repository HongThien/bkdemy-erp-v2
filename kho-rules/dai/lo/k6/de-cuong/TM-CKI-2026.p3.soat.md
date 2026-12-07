KẾT LUẬN: ĐẠT

# Biên bản SOÁT — TM-CKI-2026 phần 3 (Bài 1.1, 1.2, 2a–2h)

- Trạm kiểm: Opus. Mã luật tệp soạn `6bbed6fa1f75` = mã hiện hành.
- Giải mù trước: `TM-CKI-2026.p3.kiem.md` (20 phép thử máy, 0 FAIL). Bản gốc trước khi sửa: `TM-CKI-2026.p3.soan.goc.md`.
- Pha 0: đủ 10 câu, đề chép khớp ảnh `anh/t-4.png` + `z/p4-bai2.png`; không sót ý.
- Cổng `dung-de-tu-soan.mjs --khoi 6 --chi-kiem` sau khi sửa: ✔ đạt cổng (10 câu: 7 TLN · 3 tự luận; dạng cao 5 · vừa 5; chưa chắc 0).
- Đáp số: 10/10 câu khớp đáp số mù; không câu nào lệch.

## Số câu sửa theo loại lỗi

| Loại lỗi | Số câu sửa |
|---|---|
| chép đề | 0 |
| đáp số | 0 |
| lập luận | 1 (Bài 2a) |
| phạm vi kiến thức | 0 |
| định dạng | 0 |
| phân loại (loại câu / kho / dạng / mức chắc) | 1 (Bài 2f) |
| hình | 0 |

## Từng câu

| nhãn | đáp số mù | đáp số soạn | khớp? | phạm vi | dạng | sửa gì |
|---|---|---|---|---|---|---|
| Bài 1.1 | $B=\{-2;\dots;4\}$, tổng 7; $-1;2;4$ | như mù | khớp | phạm vi: đạt (liệt kê số nguyên, ghép cặp số đối) | giữ NDB01296 vừa | — |
| Bài 1.2 | tính chất $x\in\mathbb{N}$, $x\vdots 3$, $x\le 99$; 34 phần tử; tổng 1683 | như mù | khớp | phạm vi: đạt (số số hạng theo công thức được phép ở Khối 6 (a); tổng tự ghép cặp, không dùng $\dfrac{n(n+1)}{2}$) | giữ NDB00337 vừa | — |
| Bài 2a | $-100$ | $-100$ | khớp | phạm vi: đạt (giao hoán, kết hợp) | giữ NDB01306 cao | Phần 1 Bước 1 ghi "các số hạng khác dấu cho tổng đẹp" — sai với đề ($109$ và $91$ cùng dấu) ⇒ viết lại: hai số âm, hai số dương có tổng tròn trăm |
| Bài 2b | 17200 | 17200 | khớp | phạm vi: đạt (rút thừa số chung) | giữ NDB00346 vừa | — |
| Bài 2c | 3600 | 3600 | khớp | phạm vi: đạt | giữ NDB00356 cao (luỹ thừa $6^2$ phải đổi ra $36$ mới hiện thừa số chung; NDB00345 cũng hợp, dạng sau thắng) | — |
| Bài 2d | $-298$ | $-298$ | khớp | phạm vi: đạt (quy tắc dấu ngoặc, số đối) | giữ NDB01306 cao (ví dụ b của dạng chính là "bỏ ngoặc rồi nhóm số đối") | — |
| Bài 2e | 3 | 3 | khớp | phạm vi: đạt ($a^m:a^n$, thứ tự ngoặc) | giữ NDB01310 cao | — |
| Bài 2f | $-3$ | $-3$ | khớp | phạm vi: đạt ($a^m:a^n$) | giữ NDB01310, hạ `cao` → `vua` | chỉ một cấp ngoặc, trọng tâm chia luỹ thừa cùng cơ số (NDB00354 chỉ số tự nhiên, kết quả lại âm) ⇒ không khớp rõ một dạng; thêm `**Ghi chú:**` lí do + sửa dòng phân dạng cuối tệp |
| Bài 2g | 100 | 100 | khớp | phạm vi: đạt | giữ NDB01310 vừa (NDB00360 cũng hợp — thuần số tự nhiên, hai cấp ngoặc) | — |
| Bài 2h | 17 | 17 | khớp | phạm vi: đạt (quy tắc dấu ngoặc hai chiều) | giữ NDB01306 cao | — |

## Cờ `**Chưa chắc:**`

- Trạm soạn không treo cờ nào; trạm kiểm không thêm cờ nào.

## Ghi chú cho điều phối

- Định dạng đã soát: dấu nhân chấm, không `\cdot`/`\times`, Phần 1 không lộ đáp số cuối, card 3–5 bước, Phần 2 tính mở bằng dòng chép biểu thức, mỗi dòng một đoạn.
- Loại câu: 2b đáp số 17200 (5 chữ số) để `tu_luan` là đúng luật 4 ô.
