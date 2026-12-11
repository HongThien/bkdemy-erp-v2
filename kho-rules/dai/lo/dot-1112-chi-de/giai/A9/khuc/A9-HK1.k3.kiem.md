# Biên bản kiểm — A9-HK1 khúc k3 (Opus, 11/12)

- Số câu: 13 (4 trắc nghiệm · 2 trả lời ngắn · 7 tự luận; Câu 6 `kho=hgt`). Mã luật `975b088c1fd8` đúng.
- Giải mù trước (`A9-HK1.k3.mu.md`); bản gốc `A9-HK1.k3.soan.goc.md`.
- Lệch đáp án mù: 0 / 13 (C · C · D · A · -1 · 60 · 6 · a) $P=\frac{\sqrt x+1}{\sqrt x-2}$, b) $x=1$ · 3 áo, 2 quần · $x=-\sqrt5\pm2$ · $x=6$ · $a=\frac94$ · 30000).
- Thử máy (`LV\tam-kiem-h4k3\kiem.mjs`): 7.1, 8, 9a, 9b, 12 (vét n = 0…20 và lưới liên tục), 7.2b (quét x = 0…10000: P nguyên chỉ tại x = 1, 9, 25 với P = −2, 4, 2) — FAIL 0.
- `dap_an` trả lời ngắn: `-1` (2 ô), `60` (2 ô) — vừa 4 ô.

## Sửa
- **Phạm vi / lập luận — Câu 3**: tệp giải đã tránh góc nội tiếp, nhưng dựa vào "tam giác nhọn nên $O$ nằm trong tam giác" (tính chất tâm đường tròn ngoại tiếp — HK2). Thay bằng lập luận HK1: $\triangle ABO=\triangle ACO$ (c.c.c) ⇒ $\widehat{BAO}=\widehat{CAO}$; $\triangle OAB$ cân nên $\widehat{OAB}<90^\circ$ ⇒ tia $AO$ nằm giữa $AB$, $AC$ (nếu không thì góc bằng $145^\circ$) ⇒ $35^\circ$ ⇒ $\widehat{AOB}=110^\circ$. Bỏ dòng Ghi chú (chỉ là chú thích phương pháp). Căn cứ "(tam giác ABC cân tại A)" → "(gt)".
- **Định dạng — Câu 7.2 b)**: tách câu "Trong các giá trị nguyên… nhỏ nhất…" thành hai dòng (§A18).
- Đã xét, giữ nguyên: Câu 9a ($\Delta'$, đề cương có Dạng 3 — đúng phạm vi ĐẦU RIÊNG), Câu 10 (hình `g-k3-10.png` mở xem: đúng parabol $y=-x^2$, 7 điểm bảng giá trị nằm trên đường, bề lõm quay xuống — giữ), Câu 12 (4 Bước đúng §A6c bài cuối đề ôn; hoàn thành bình phương, không Cô-si; $x$ nguyên $0\le x\le20$, dấu bằng tại $x=5$ thoả).
- Phạm vi: đạt cả 13 câu (Câu 3 sau sửa).
- Câu còn `**Chưa chắc:**`: không.
- Cổng `dung-de-tu-soan.mjs --khoi 9 --buoc-3 --chi-kiem` ✔ · `khuc.mjs kiem A9 A9-HK1 k3` ✔.

KẾT LUẬN: ĐẠT
