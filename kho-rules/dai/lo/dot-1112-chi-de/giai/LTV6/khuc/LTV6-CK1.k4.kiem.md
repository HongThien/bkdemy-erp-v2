# Biên bản kiểm LTV6-CK1 khúc k4 (Opus, bước 3)

- Mã luật tệp giải: `84f98d975c3b` = mã hiện hành.
- Số câu: 35 (Bài 4a → Bài 17), tự luận cả 35. Giải mù: `LTV6-CK1.k4.mu.md` (thử máy: `LV\tam-k4-kiem\mu.mjs`, quét $x\in[-2000;2000]$ cho mọi câu tìm $x$, vét cạn chữ số 7a/7b).
- Lệch đáp án mù ↔ tệp giải: 0 câu (35/35 khớp, kể cả đủ nghiệm ở 4f, 5e, 5h, 5j, 6a–6d, 7b).

## Phạm vi (đối chiếu bảng CẤM Khối 6 + mục Đại (a))
- Bài 4f, 5j: viết $x^2=x.x$ rồi đặt thừa số chung (tính chất phân phối) và "tích bằng 0" — "tích bằng 0" có trong danh sách công cụ số nguyên được phép ⇒ phạm vi: đạt.
- Bài 5g, 5h: tích bằng 0; 5g dùng $x^2\ge 0$ (luỹ thừa mũ chẵn) ⇒ phạm vi: đạt.
- Bài 5e: $5^2=(-5)^2=25$ (luỹ thừa cơ số âm mũ chẵn) ⇒ phạm vi: đạt.
- Bài 6d: không phải "nhân hai vế phương trình" mà là tính chất bội ($a\vdots b\Rightarrow 2a\vdots b$), có thử lại đủ 4 giá trị — đúng khuôn NNB00911 ⇒ phạm vi: đạt.
- Bài 7b: chia hết cho 18 qua 2 và 9 với $\text{ƯCLN}(2;9)=1$ — đúng luật [10/10] ⇒ đạt.
- Không có chuyển vế đổi dấu, giá trị tuyệt đối, hằng đẳng thức, "phương trình", "tập nghiệm". Phạm vi: đạt cho cả 35 câu.

## Chỗ đã sửa
- Lập luận / phạm vi — Bài 5b: dòng $x=(-58)+54$ nhảy thẳng (dáng chuyển vế) ⇒ thêm dòng tìm số hạng $x=(-58)-(-54)$ trước.
- Bước: không câu nào cần chia (không bài nâng cao) — giữ nguyên. Định dạng: dấu nhân chấm, `\text{Ư}`, `\vdots` đúng — không sửa.

## Chưa chắc
- Không câu nào.

Cổng `dung-de-tu-soan.mjs --khoi 6 --buoc-3 --chi-kiem`: ✔ · `khuc.mjs kiem LTV6 LTV6-CK1 k4`: ✔ (35 câu, đề y nguyên).

KẾT LUẬN: ĐẠT
