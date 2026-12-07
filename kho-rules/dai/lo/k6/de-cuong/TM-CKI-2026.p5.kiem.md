KẾT LUẬN: ĐẠT

# Biên bản GIẢI MÙ — TM-CKI-2026 phần 5 (Bài 5, 6, 7, 8a–8e)

- Trạm kiểm: Opus · luật `6bbed6fa1f75` (đã đọc hết brief-soat.md) · giải TRƯỚC khi mở `TM-CKI-2026.p5.soan.md`.
- Pha 0: đối chiếu ảnh `anh/t-4.png` (cuối trang in 15: Bài 5 bắt đầu) và `anh/t-5.png` (trang in 16: Bài 5 tiếp, 6, 7, 8a–e) với `de.json`: khớp từng chữ, số, đơn vị; không sót ý (Bài 8 có đủ a–e). Bài 8c in "3cm" liền, "cạnh bên 6 cm" nghiêng — chỉ là phông.
- Script thử: `C:\Users\WBPC\bk-kho-lam-viec\de-cuong\K6\TM-CKI-2026\tam\kiem-p5\kiem.mjs` (viết từ đề; vét cạn + toạ độ số) → **15 PASS, 0 FAIL**.

| nhãn | đáp số mù | cách / dạng nghĩ tới | ghi chú |
|---|---|---|---|
| Bài 5 | 6 đội (mỗi đội 3 BS hồi sức, 4 BS đa khoa, 8 điều dưỡng) | ƯCLN(18, 24, 48) = 6 · NDB00404 (thực tế ƯCLN, "nhiều nhất") cao | máy: vét ước chung lớn nhất = 6. Đáp số một số ⇒ `tra_loi_ngan` 6 |
| Bài 6 | 600 học sinh | BCNN(15, 20, 25) = 300, BC = B(300), 500 ≤ x ≤ 700 ⇒ 600 · NDB00410 (BC vừa đủ, có khoảng) cao | máy: vét 500–700 chỉ có 600. Khoảng "từ … đến" gồm hai đầu. `tra_loi_ngan` 600 |
| Bài 7 | 119 học sinh | thiếu 1 ⇒ x+1 ∈ BC(3,4,5) = B(60); x ∈ {59;119;179;239;299}; x ⋮ 7 ⇒ 119 · NDB00411 (BC thừa thiếu) cao | máy: vét 1–349 chỉ có 119. `tra_loi_ngan` 119 |
| Bài 8a | C = 26 cm; S = 36 cm² | HCN: 2.(4+9), 4.9 · NDB01218 | hình K6 ⇒ kho hinh_hoc, `dang=—` |
| Bài 8b | C = 12 cm; S = 9 cm² | vuông: 4.3, 3.3 · NDB01218 | |
| Bài 8c | C = 23 cm; S = 22 cm² | C = 3+8+6+6 theo số in; S = (3+8).4:2 · NDB01218 | toạ độ: đáy 3, 8, cao 4 ⇒ cạnh bên dựng được ≈ 4,717 cm ≠ 6 ⇒ số liệu in mâu thuẫn; giải theo số in + `**Ghi chú:**` (không dùng Pythagore trong lời giải) |
| Bài 8d | C = 28 cm; S = 48 cm² | thoi: 4.7; 8.12:2 · NDB01218 | toạ độ: chéo 8, 12 ⇒ cạnh ≈ 7,211 cm ≠ 7 ⇒ lệch nhẹ; giải theo số in + `**Ghi chú:**` |
| Bài 8e | C = 16 cm; S = 12 cm² | C = 2.(3+5); AH là đường cao ứng với đáy CD (CD = AB = 3) ⇒ S = 3.4 · NDB01218 | toạ độ: nếu AH ⊥ BC thì AH ≤ AB = 3 < 4 ⇒ không dựng được (đọc "đáy BC, S = 20" vô lí); đọc AH ⊥ CD dựng được (D(0;0), C(3;0), A(3;4) hoặc A(−3;4), AD = 5) ⇒ S = 12. Đây cũng là cách vẽ thông thường (AH hạ từ A xuống đáy DC). Cần `**Ghi chú:**` nêu cách hiểu |

Phạm vi dự kiến: Bài 5–7 dùng ƯCLN/BCNN, BC = B(BCNN) — Ch II KNTT 6; Bài 8 chỉ công thức chu vi, diện tích Ch IV (không Pythagore, không số đo góc).
