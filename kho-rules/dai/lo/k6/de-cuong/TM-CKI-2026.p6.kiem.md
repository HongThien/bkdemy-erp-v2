KẾT LUẬN: ĐẠT

# Biên bản GIẢI MÙ — TM-CKI-2026 phần 6 (Bài 9, 10, 11, 12a, 12b)

- Trạm kiểm: Opus · luật `6bbed6fa1f75` (đã đọc hết brief-soat.md) · giải TRƯỚC khi mở `TM-CKI-2026.p6.soan.md`.
- Pha 0: đối chiếu ảnh `anh/t-5.png` (trang in 16) + hình `img/de_bai9.png` với `de.json`: khớp từng chữ, số, đơn vị ("12 000" in có khoảng trắng hàng nghìn → gõ $12000$ đúng luật). Hình Bài 9: HCN, cạnh trên 60 m, cạnh phải 30 m; đường tô xám là HBH có hai cạnh đứng 4 m (một ở mép trái từ góc trên trái xuống, một ở mép phải từ góc dưới phải lên), hai cạnh xiên song song. Bài 12 có đủ a, b; ký hiệu chia hết ở 12b đọc chắc trên ảnh (⋮ cả hai chỗ).
- Script thử: `C:\Users\WBPC\bk-kho-lam-viec\de-cuong\K6\TM-CKI-2026\tam\kiem-p6\kiem.mjs` (viết từ đề; toạ độ + shoelace + đếm lưới cho Bài 9, BigInt cho 12a, vét cạn mọi $\overline{abc}$ cho 12b) → **17 PASS, 0 FAIL**.

| nhãn | đáp số mù | cách / dạng nghĩ tới | ghi chú |
|---|---|---|---|
| Bài 9 | S đường = 240 m²; S trồng rau = 1560 m² | HBH đáy 4 m (cạnh đứng), chiều cao ứng với đáy đó = 60 m ⇒ 4.60; vườn 60.30 = 1800; 1800 − 240 · NDB01219 (thực tế) | toạ độ HBH (0;30),(0;26),(60;0),(60;4): shoelace 240, đếm lưới 240,15 ✓. Hai đáp số ⇒ `tu_luan` |
| Bài 10 | 4800000 đồng (400 viên) | S nền 6.8 = 48 m² = 480000 cm²; S gạch 30.40 = 1200 cm²; 480000:1200 = 400; 400.12000 · NDB01219 | lát khít: 600:30 = 20, 800:40 = 20 ✓. 7 chữ số ⇒ `tu_luan` |
| Bài 11 | 73 m² | 4 bức tường: 2.(8+6).3 = 84; cửa 2.(1,5.2) = 6; ô 5.(1.1) = 5; 84 − 6 − 5 = 73 · NDB01219 | cách hiểu chỉ dán 4 bức tường (không dán trần — nếu dán trần thì 121). Một số vừa 4 ô ⇒ `tra_loi_ngan` 73 hợp lệ; nên ghi rõ cách hiểu trong lời giải |
| Bài 12a | chứng minh (dap_an=—) | A có 120 số hạng; ⋮3: ghép 2 (1+2 = 3) · ⋮7: ghép 3 (1+2+2² = 7) · ⋮31: ghép 5 (1+2+…+2⁴ = 31) · ⋮17: 1+2⁴ = 17 ⇒ ghép $2^k$ với $2^{k+4}$ trong khối 8 số hạng (hoặc ghép 8 liên tiếp: 255 = 15.17) · nhóm NNB00913; dạng ứng viên NDB00384 / NDB00385 / NDB00815 ("dạng sau thắng" ⇒ NDB00815) | máy: A = 2¹²⁰ − 1 chia hết 3, 7, 31, 17; 120 chia hết 2, 3, 5, 8 ✓. Các ý rải nhiều dạng trong cùng nhóm ⇒ mức `vua` là hợp lý |
| Bài 12b | chứng minh (dap_an=—) | $\overline{abc}=100a+10b+c$; $\overline{abc}-(9a+3b+c)=91a+7b=7.(13a+b)\vdots 7$ ⇒ hiệu hai số… ⇒ $(9a+3b+c)\vdots 7$ (viết dạng "$\overline{abc}=(9a+3b+c)+7.(13a+b)$" để tránh hiệu) · NDB00382 (cho biểu thức ⋮ m, chứng minh biểu thức khác ⋮ m; nhân hệ số k = 1) hoặc NDB00371 | máy: vét 128 số $\overline{abc}$ chia hết 7, không phản ví dụ. 3 chữ, không đúng khuôn $ax+by$ ⇒ `vua` |

Phạm vi dự kiến: Bài 9–11 chỉ công thức chu vi/diện tích + đổi đơn vị (Ch IV + tiểu học; số thập phân 1,5 là tiểu học); Bài 12 chỉ tính chất chia hết của tổng/tích, luỹ thừa cùng cơ số, cấu tạo số $\overline{abc}$ (Ch I–II). Cấm: dấu hiệu chia hết cho 7/11, đồng dư, $\dfrac{n(n+1)}{2}$, $2^{120}-1$ như hằng đẳng thức.
