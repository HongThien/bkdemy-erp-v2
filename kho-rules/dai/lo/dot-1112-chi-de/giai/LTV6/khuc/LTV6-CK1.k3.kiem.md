# Biên bản kiểm LTV6-CK1 khúc k3 (Opus, 11/12)

- Mã luật tệp giải: `84f98d975c3b` = mã hiện hành.
- Số câu: 22 (tự luận, thực hiện phép tính: Bài 1a–1h, 2a–2f, 3a–3h). Giải mù 22/22 (tệp `.mu.md`, thử máy BigInt `tam-kiem-k2k3/k3.mjs`).
- Lệch đáp án mù: 0/22.

## Chỗ sửa
- Lập luận (nhảy bước): Bài 3d — dòng `(-52).35+35.52+52.6-35.6` sang thẳng `0+6.(52-35)` ⇒ thêm dòng gom nhóm `[(-52).35+52.35]+(52.6-35.6)`.
- Phạm vi: đạt cả 22 câu (tính chất phân phối, quy tắc dấu ngoặc, luỹ thừa cơ số âm mũ chẵn ở Bài 1h — trong mốc cuối kì I; tổng dãy Bài 3g, 3h tự ghép cặp, không dùng công thức có sẵn).
- Bước: không câu nào cần chia Bước (Dạng 1 tính thường) — đúng.
- Định dạng: dấu nhân dấu chấm, số âm trong ngoặc, mỗi phép biến đổi một dòng — đạt.
- Phần đề: `khuc.mjs kiem` ✔ y nguyên. (Đáp số các câu là một số nhưng `loai=tu_luan` theo tệp đề — không đổi loại theo luật giữ nguyên phần đề.)

## Câu còn Chưa chắc
Không.

Cổng `dung-de-tu-soan.mjs --khoi 6 --buoc-3 --chi-kiem` ✔ · `khuc.mjs kiem LTV6 LTV6-CK1 k3` ✔.

KẾT LUẬN: ĐẠT
