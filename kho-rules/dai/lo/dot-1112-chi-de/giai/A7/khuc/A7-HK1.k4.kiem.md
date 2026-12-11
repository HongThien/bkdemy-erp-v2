# Biên bản kiểm khúc k4 — A7-HK1 (Đề ôn tập số 2, tự luận: Đề 2 Câu 9a → Câu 15) · trạm kiểm Opus

- Mã luật tệp giải: `d879b1c53981` = mã hiện hành.
- Số câu: 10 (tự luận Đại). Giải mù trước (`A7-HK1.k4.mu.md`), kiểm bằng script `LV\tam-kiem-k4\kiem.py` (9 phép so OK; Câu 15 giải hệ bằng sympy: nghiệm duy nhất $x=34$, $y=-6$, $z=26$). Đã mở hình d2c12.png: 2016: 21589 · 2017: 20080 · 2018: 18736 · 2019: 17621 · 2020: 14510.
- Bản gốc: `A7-HK1.k4.soan.goc.md`.

## Đáp án mù ↔ tệp giải
- Lệch: 0/10 câu (Câu 12c: 5,95% ≈ 6%; 12d: 17,66% ≈ 18% — khớp).

## Đã sửa
- Lập luận:
  - Đề 2 Câu 15, Bước 3: "Từ $3z=-13y$ nên $y$ chia hết cho $3$" là SAI ($x$, $y$, $z$ là số hữu tỉ, không phải số nguyên) ⇒ viết lại "Đặt $t=\dfrac{y}{3}$ thì $y=3t$; từ (3) $3z=-13.3t$ suy ra $z=-13t$". Dòng "Vậy …" giữa bước đổi thành "Do đó …".
- Bước (§A6c): Câu 15 là bài cuối nâng cao của Đề ôn tập số 2, chia 5 Bước là đúng; sửa tiêu đề cho nói đích cụ thể: "suy ra $x=3y+2z$" · "suy ra $13y+3z=0$" · "Biểu diễn $x$, $y$, $z$ theo $t=\dfrac{y}{3}$" · "tìm được $t=-2$" · "Tính $x$, $y$, $z$ và thử lại". Lập luận là chuỗi suy ra một chiều, $t$ xác định duy nhất, có thử lại ⇒ nghiệm duy nhất, đủ chặt.
- Nhất quán cách giải (cùng dạng, cùng cách trong đề — k2 Câu 32a–32d, 33–39 dùng tính chất dãy tỉ số bằng nhau):
  - Đề 2 Câu 11 (cho hiệu $x-y$): đổi từ đặt $k$ sang tính chất dãy tỉ số bằng nhau; bỏ đoạn "Thử lại"; dòng Chưa chắc viết lại cho đúng cách giải mới.
  - Đề 2 Câu 13 (chia tỉ lệ theo tổng): đổi từ đặt $k$ sang tính chất dãy tỉ số bằng nhau (khuôn như k2 Câu 35); dòng Chưa chắc viết lại.
- Định dạng: Đề 2 Câu 9c — dòng tính $\sqrt{36}$ chen giữa dòng chép biểu thức và dòng `=…` ⇒ đưa lên trước + "Do đó:".

## Phạm vi (từng câu)
- Câu 9a–10c, 12: phạm vi: đạt (Ch I, II, V).
- Câu 11, 13: kiến thức kì II (dãy tỉ số, chia tỉ lệ) — giữ câu + `**Chưa chắc:**` đúng luật Khối 7.
- Câu 15: chỉ dùng nhân hai vế, chuyển vế, thế, đặt ẩn phụ (Ch I) — không công cụ cấm; cờ Chưa chắc giữ vì đề thuộc dạng dãy tỉ số (kì II).

## Câu còn `**Chưa chắc:**`
- Đề 2 Câu 11, 13, 15: kiến thức Chương VI (kì II) trong đề cương HK1 — giữ cờ theo luật; lời giải đã kiểm đúng.

## Cổng
- `dung-de-tu-soan.mjs --khoi 7 --buoc-3 --chi-kiem` ⇒ ✔ đạt cổng.
- `khuc.mjs kiem A7 A7-HK1 k4` ⇒ ✔ 10 câu, đề y nguyên.

KẾT LUẬN: ĐẠT
