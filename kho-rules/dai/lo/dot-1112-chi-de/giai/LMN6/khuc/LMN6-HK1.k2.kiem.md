# Biên bản kiểm — LMN6-HK1 khúc k2 (Bài 1a → Bài 4s) · trạm kiểm Opus · 11/12

- Mã luật tệp giải: `84f98d975c3b` = mã hiện hành.
- Số câu: 44 (16 câu tính · 28 câu tìm $x$), tất cả tự luận, kho=dai.
- Giải mù: `LMN6-HK1.k2.mu.md` (ghi trước khi mở tệp giải), số tính bằng `LV/tam-k2-kiem/mu.mjs` (BigInt; tìm $x$ quét nguyên trên $[-3000;3000]$ để bắt sót nghiệm).
- Lệch đáp án mù ↔ tệp giải: **0 / 44**.

## Bài 3j, 4e — số mũ đọc từ bản in mờ
- Mở `goc.pdf` trang 4 (3j) và trang 5 (4e), phóng 400 dpi: nét số mũ cùng dáng số mũ 3 ở 4d, 4g (khác dáng số mũ 2 ở 4i, 4l). Vẫn chưa chắc 100% vì bản chụp mờ.
- Đối chứng: số mũ 2 ⇒ 3j không có số nguyên $x$ ($(2x+3)^2=125$), 4e vô nghiệm ($2(x-2024)^2=-2$). Số mũ 3 ⇒ $x=1$, $x=2023$.
- Giữ lời giải theo đề đã chép (mũ 3); dòng `**Ghi chú:**` của hai câu sửa phần nối thêm để nói rõ "Số mũ đọc từ bản in mờ" + kết quả phóng to + đối chứng mũ 2. Ghi chú cuối tệp sửa theo.

## Chỗ sửa
- Lập luận / phạm vi:
  - Bài 4q, 4s: bỏ chữ "Chuyển cả hai vế về một vế" (gợi quy tắc chuyển vế — CẤM K6) ⇒ "Trừ cả hai vế cho …" (được phép).
  - Bài 4r: viết lại — bỏ đặt ẩn phụ $a$ và "chia hai vế cho $a^2$" (ngoài công cụ K6) ⇒ trừ hai vế, đặt thừa số chung $(2-x)^2$, tích bằng 0, xét hai trường hợp; đáp án giữ $\{1;2;3\}$.
  - Bài 1h: dòng dẫn "$-23=-23.1$" sai so với dòng dưới ⇒ "$-23=23.(-1)$".
- Trình bày: Bài 4q, 4s — mỗi trường hợp tách một suy ra một dòng (§A18). Bài 1i — dòng kết thêm dấu nhân $(-45).36$.
- Bước: không câu nào chia Bước — đúng §A6c (tính / tìm $x$ thường).
- Phần đề: `khuc.mjs kiem` ✔ y nguyên.
- Phạm vi: đạt cả 44 câu (sau khi sửa 4q, 4r, 4s) — chỉ dùng tìm thành phần chưa biết, cộng / trừ hai vế, luỹ thừa số nguyên, đặt thừa số chung, tích bằng 0; không chuyển vế, không giá trị tuyệt đối, không hằng đẳng thức.

## Câu còn `**Chưa chắc:**`
Không. (3j, 4e không treo cờ; điểm chưa chắc về số mũ ghi ở `**Ghi chú:**` cho người duyệt.)

## Cổng
- `dung-de-tu-soan.mjs … --khoi 6 --buoc-3 --chi-kiem` ⇒ ✔ đạt cổng (44 câu).
- `khuc.mjs kiem LMN6 LMN6-HK1 k2` ⇒ ✔.

KẾT LUẬN: ĐẠT
