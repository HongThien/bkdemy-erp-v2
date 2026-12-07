KẾT LUẬN: ĐẠT

# Biên bản SOÁT — TM-CKI-2026 phần 1 (Câu 1–8) — trạm kiểm Opus, 07/12/2026

- Mã luật tệp soạn: `luat: 6bbed6fa1f75` = mã hiện hành (dòng đầu `brief-soat.md`).
- Giải mù trước: `TM-CKI-2026.p1.kiem.md` (16 phép thử máy, 0 FAIL). Bản gốc đã sao: `TM-CKI-2026.p1.soan.goc.md`.
- Pha 0: đối chiếu ảnh `anh/t-2.png`, `anh/t-3.png` — đủ 8 câu, đủ 4 phương án mỗi câu, chép đúng số và ký hiệu.
- Đáp án in kèm: không có (đề cương). Đáp số mù khớp bản soạn 8/8.
- Cổng `dung-de-tu-soan.mjs … --khoi 6 --chi-kiem`: ✔ đạt cổng (8 TN, dạng từ tệp soạn 7 câu cao, chưa chắc 0).

## Số câu sửa theo loại lỗi

| Loại lỗi | Số câu sửa | Câu |
|---|---|---|
| Chép đề | 0 | — |
| Đáp số | 0 | — |
| Lập luận | 0 | — |
| Phạm vi kiến thức | 0 | — |
| Định dạng | 2 | Câu 7 (hai câu chung một dòng ⇒ tách) · Câu 6 (hai dòng `**Ghi chú:**` ⇒ gộp một dòng, §A10) |
| Phân loại (loại câu / kho / dạng) | 0 | — |
| Hình | 0 | — |
| Cờ / ghi chú | 1 | Câu 6 (xoá `**Chưa chắc:**`) · mục GHI CHÚ CHO NGƯỜI DUYỆT: bỏ dòng nhắc vết khoanh của học sinh (brief: "không nhắc tới"), cập nhật dòng Câu 6 |

## Từng câu

| nhãn | đáp số mù | đáp số soạn | khớp? | phạm vi | dạng | sửa gì |
|---|---|---|---|---|---|---|
| Câu 1 | A | A | khớp | phạm vi: đạt (dấu hiệu chia hết cho 3, 9 — Ch II) | giữ NDB00374 cao | — |
| Câu 2 | C | C | khớp | phạm vi: đạt (định nghĩa số nguyên tố — Ch II) | giữ NDB00376 cao | — |
| Câu 3 | A | A | khớp | phạm vi: đạt (định nghĩa hợp số, $0$ không là hợp số — Ch II) | giữ NDB00376 cao | — |
| Câu 4 | C | C | khớp | phạm vi: đạt (phân tích TSNT, ƯCLN — Ch II) | giữ NDB00402 cao | — |
| Câu 5 | A | A | khớp | phạm vi: đạt (BC, BCNN bằng phân tích TSNT — Ch II) | giữ NDB00414 cao | — |
| Câu 6 | B | B | khớp | phạm vi: đạt (định nghĩa BC, BCNN; phản ví dụ bằng số) | giữ `—` (THIẾU DẠNG; không ép `cao`) | xoá `**Chưa chắc:**`; gộp hai `**Ghi chú:**` thành một |
| Câu 7 | C | C | khớp | phạm vi: đạt (thứ tự số nguyên — Ch III) | giữ NDB01292 cao | tách "Hai số âm là … . Vì … nên …" thành hai dòng |
| Câu 8 | D | D | khớp | phạm vi: đạt (ước của số nguyên — Ch III Bài 17) | giữ NDB01323 cao | — |

## Cờ `**Chưa chắc:**`

- **Xoá** — Câu 6: trạm soạn treo vì "phương án A có thể hiểu là đúng nếu bỏ qua số 0". Luật Khối 6 (a): "B(a) có 0; BCNN là số nhỏ nhất **khác 0**"; lý thuyết bản đồ NNB00923 / NDB00408 cũng ghi "BCNN là số nhỏ nhất khác 0 trong tập hợp BC". Tập bội chung luôn chứa $0$ nên "số nhỏ nhất trong tập bội chung" là $0$ ≠ BCNN ⇒ A sai chắc chắn theo SGK; câu có đúng một đáp án (B), không có hai cách hiểu hợp lý theo chương trình. Máy: `min BC(4;6)=0`, `BCNN(4;6)=12`; B đúng với mọi $a, b\le 60$; C có phản ví dụ, thực tế $x\vdots y$ ⇒ $\text{BCNN}(x;y)=x$; D sai với $(2;3)$.
- **Thêm**: không.
- Còn lại trong phần: 0 cờ.

## Ghi chú khác (không sửa, mức `hoi`)

- Câu 5: dòng `**Ghi chú:** Đề cương in ký hiệu chia hết "⋮" — đã nhập thành $\vdots$.` có từ khung điều phối; ảnh in đúng ký hiệu ⋮ (không phải dấu ":"), nên ghi chú này không báo lỗi đề — để nguyên vì vô hại.
- Câu 6: `dang=—` đúng quy ước (không dạng nào nói về tính chất BCNN); dạng gần nhất NDB00408 đã ghi ở GHI CHÚ CHO NGƯỜI DUYỆT cho trưởng khối.
