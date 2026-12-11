# Biên bản kiểm — LTV6-CK1 khúc k6 (Bài 35 → MH Bài 5) · trạm kiểm Opus · 11/12

- Mã luật tệp giải: `84f98d975c3b` = mã hiện hành ✔.
- Số câu: 22 (Bài 35–37 Hình đối xứng · Đề minh hoạ: 4 TN · 4 Đúng/Sai · 2 TLN · Bài 1a–c, 2a–c, 3, 4, 5).
- Giải mù trước (`LTV6-CK1.k6.mu.md`), thử máy: tổng, đếm vét cạn Câu 9, Câu 10, Câu 8, Bài 1–3, Bài 4 (d/e/f), Bài 5 (BigInt x = 0..3, dư mod 3).
- Lệch đáp án mù ↔ tệp giải: 0 câu (22/22 khớp; Câu 4 cả hai cùng B).

## Chỗ đã sửa
- Bài 36 (bỏ `**Chưa chắc:**`): ảnh 300–500 dpi của `goc.pdf` trang 15 cho thấy 4 hình, mỗi hình một trục nét đứt đậm ở mép phải (trục hình thứ ba nằm giữa ô); nhãn a)–d) in lệch dần nên "d) để trống" là do lệch nhãn. Viết lại Phần 2: cách vẽ chung + điều cần chú ý từng hình (đỉnh trên trục giữ nguyên, trục giữa ô đếm nửa ô, kết quả cây thông thân 1 ô, nhà cửa ra vào 2 ô). Nối thêm vào cuối dòng `**Ghi chú:**` có sẵn: cách đọc 4 hình + "lời giải chưa có hình vẽ". dap_an=— giữ.
- Bài 37: bỏ bước "kẻ đường thẳng qua A và I, lấy $IA'=IA$" (độ dài đoạn thẳng / trung điểm là Ch VIII) — chỉ còn đếm ô + quay nửa vòng.
- MH Câu 4: giữ B (chỉ S; Á, Ĩ có dấu thanh nên mất tâm — cùng quy ước Bài 34 khúc k5), THÊM `**Ghi chú:**` quy ước + `**Chưa chắc:**` (bỏ qua dấu thì S, I ⇒ C).
- MH Câu 6, 7, 8: bỏ dòng kết lặp ("Vì … nên khẳng định trên sai." + "Vậy khẳng định trên sai.") ⇒ "Mà … ≠ …." + "Vậy …".
- MH Bài 4 f: dòng "Vậy" nằm trong Bước 2 ⇒ "Do đó"; lí do dự định 1 viết rõ "400 không chia hết cho 6".
- MH Bài 5: tiêu đề "Bước 1: Xét $x=0$" ⇒ "Bước 1: Tìm $y$ khi $x=0$".
- `## GHI CHÚ CHO NGƯỜI DUYỆT`: cập nhật theo các sửa trên.

## Bước (§A6c)
- MH Bài 4 f: giữ Bước (ý cuối, 3 chặng thật: chiều dài lối đi → chọn dự định theo chia hết → đếm viên).
- MH Bài 5 (bài cuối đề minh hoạ, nâng cao): đã chia 3 Bước đúng đích, lập luận chặt bằng chữ số tận cùng (công cụ lớp 6, luỹ thừa viết thành tích, không dùng $(a^m)^n$ như quy tắc), kết "Vậy" ngoài các bước ✔.
- Các câu khác không có Bước ✔.

## Phạm vi (từng câu)
- phạm vi: đạt — cả 22 câu (đối xứng trục / tâm bằng gấp hình, quay nửa vòng; chu vi, diện tích tiểu học + hình thang cân; số nguyên, quy tắc dấu ngoặc, ước nguyên; BC/BCNN; chia hết 2, 5, 9; chữ số tận cùng). Không chuyển vế (Bài 2 dùng tìm thành phần), không giá trị tuyệt đối, không "phương trình".
- Câu 10 dùng $x$ làm đại lượng chưa biết + tìm thành phần — trong phạm vi.

## Còn `**Chưa chắc:**`
- MH Câu 4 — đề không nói có xét dấu thanh hay không: tính dấu ⇒ 1 (B, đã chọn), bỏ dấu ⇒ 2 (C).

## Cổng
- `khuc.mjs kiem LTV6 LTV6-CK1 k6` ⇒ ✔ 22 câu, phần đề y nguyên.
- `dung-de-tu-soan.mjs … --khoi 6 --buoc-3 --chi-kiem` ⇒ ✔ đạt cổng (chưa chắc 1).

KẾT LUẬN: ĐẠT
