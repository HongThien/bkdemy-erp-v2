KẾT LUẬN: ĐẠT

# Biên bản SOÁT — TM-CKI-2026 phần 6 (Bài 9, 10, 11, 12a, 12b)

- Trạm kiểm: Opus · luật hiện hành `6bbed6fa1f75` — tệp soạn mang đúng mã `luat: 6bbed6fa1f75` ✓.
- Giải mù trước: `TM-CKI-2026.p6.kiem.md` (script `tam\kiem-p6\kiem.mjs`, 17 PASS / 0 FAIL). Bản gốc đã sao: `TM-CKI-2026.p6.soan.goc.md`.
- Đối chiếu đề (Pha 0) với ảnh `t-5.png` + `img/de_bai9.png`: 5/5 câu chép đúng, không sót ý. Đề không có đáp án in.
- So đáp số: **5/5 khớp** đáp số mù; 0 câu lệch.
- Cổng `dung-de-tu-soan.mjs --khoi 6 --chi-kiem`: **✔ đạt cổng** (5 câu · 1 TLN · 4 tự luận · hình 1 · chưa chắc 0).

## Số câu sửa theo loại lỗi

| Loại lỗi | Số câu sửa | Câu |
|---|---|---|
| Chép đề | 0 | — |
| Đáp số | 0 | — |
| Lập luận | 1 | Bài 12a (thêm "Vì $1=2^0$" trước khi đếm $119-0+1$) |
| Phạm vi kiến thức | 0 | — |
| Định dạng | 4 | Bài 9, 12b (hai dòng `**Ghi chú:**` ⇒ một dòng, §A10 "mỗi loại MỘT dòng") · Bài 11 (Ghi chú nói chuyện trạm, §A14; `1{,}5.2` ⇒ `1{,}5 . 2` cho khỏi lẫn dấu phẩy thập phân) |
| Phân loại (loại câu / kho / dạng / mức chắc) | 2 | Bài 11 `tu_luan` ⇒ `tra_loi_ngan` (đáp số MỘT số 73 vừa 4 ô, đúng đơn vị đề hỏi — §A7, Khối 6 (b)) · Bài 9 bảng GHI CHÚ: dạng tương ứng ghi gộp "NDB01218 + NDB01219" ⇒ NDB01219 (bối cảnh thực tế, dạng sau) |
| Hình | 0 | — |

## Từng câu

| nhãn | đáp số mù | đáp số soạn | khớp? | phạm vi | dạng | sửa gì |
|---|---|---|---|---|---|---|
| Bài 9 | đường 240 m²; rau 1560 m² | 240; 1560 | khớp | phạm vi: đạt (S HBH = đáy . chiều cao, S HCN — Ch IV) | giữ `—` (kho hinh_hoc); bảng GHI CHÚ đổi về NDB01219 | gộp 2 dòng Ghi chú thành 1 |
| Bài 10 | 4800000 đồng (400 viên) | 4800000 | khớp | phạm vi: đạt (đổi m² ⇒ cm², chia diện tích — tiểu học + Ch IV) | giữ `—` (NDB01219) | không |
| Bài 11 | 73 m² (chỉ 4 tường) | 73 | khớp | phạm vi: đạt (diện tích xung quanh = chu vi đáy . cao — tiểu học lớp 5; số thập phân 1,5 — tiểu học) | giữ `—` (NDB01219) | loại câu ⇒ `tra_loi_ngan`; Ghi chú bỏ "(trạm soạn nêu rõ cách hiểu)", thêm "nếu dán cả trần thì 121 m²" cho người duyệt; `1{,}5 . 2` |
| Bài 12a | chứng minh (—) | — | khớp (cả 4 số chia, cách ghép 2/3/5/8 số hạng) | phạm vi: đạt (đặt thừa số chung, $a^0=1$, tính chất chia hết của tổng/tích — Ch I–II; không dùng $2^{120}-1$, đồng dư) | giữ NDB00385 vừa (ứng viên khác: NDB00384, NDB00815 — ý ⋮17 giải được bằng ghép cách $2^k+2^{k+4}$; bản soạn ghép 8 liên tiếp; mức `vua` nên chỉ là đề xuất, không đổi) | thêm "Vì $1=2^0$ nên" ở dòng đếm số hạng |
| Bài 12b | chứng minh (—) | — | khớp ($\overline{abc}-(9a+3b+c)=7.(13a+b)$) | phạm vi: đạt (cấu tạo số $\overline{abc}$, tính chất chia hết của hiệu; số bị trừ ≥ số trừ) | giữ NDB00382 vừa | gộp 2 dòng Ghi chú thành 1 |

Kiểm máy (script `kiem-p6`): Bài 9 toạ độ HBH (0;30),(0;26),(60;0),(60;4) — shoelace 240, đếm lưới 240,15; Bài 10 lát khít 20 × 20 viên; Bài 11 tính theo dm²; 12a BigInt $A=2^{120}-1$ chia hết 3, 7, 31, 17, 120 chia hết 2, 3, 5, 8, $1+2+\dots+2^7=255=15.17$; 12b vét 128 số $\overline{abc}$ chia hết 7, 0 phản ví dụ. 17 phép kiểm, 0 FAIL.

Hình đề Bài 9: `de_bai9.png | nguon=goc` — ảnh cắt sạch, đọc chắc nhãn 60 m / 30 m / 4m, không lộ đáp số, không vết bút ⇒ giữ `goc` (không mã lỗi a–f).

## Cờ `**Chưa chắc:**`

- Đã xoá: không (bản soạn không treo cờ nào).
- Đã thêm: không. Bài 11 (dán trần hay không) để ở `**Ghi chú:**` + câu nêu cách hiểu ở đầu Phần 2, theo chỉ đạo điểm cần xét của điều phối.
- Còn lại: 0.
