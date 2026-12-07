KẾT LUẬN: ĐẠT

# Biên bản GIẢI MÙ — TM-CKI-2026 phần 3 (Bài 1.1, 1.2, 2a–2h)

- Trạm kiểm: Opus, luật `6bbed6fa1f75` (đã đọc hết brief-soat.md).
- Giải từ ảnh trang `anh/t-4.png` (trang in 15) + phóng `z/p4-bai2.png`, đối chiếu `de.json`, TRƯỚC khi mở `TM-CKI-2026.p3.soan.md`.
- Pha 0: `de.json` khớp ảnh từng số, dấu, số mũ ($3^{11}:3^9$, $9^{2022}:9^{2021}$, $1^{2021}$, $(13-7)^2$); đủ 10 câu, không sót ý. Bài 1 in "1)" "2)" ⇒ nhãn Bài 1.1, Bài 1.2 đúng luật tách "vỏ gom 2 bài toán".
- Thử máy: `C:\Users\WBPC\bk-kho-lam-viec\de-cuong\K6\TM-CKI-2026\tam\kiem-p3\kiem-p3.mjs` — 20 phép thử, 0 FAIL (vét cạn tập hợp, tính trực tiếp, BigInt cho $9^{2022}:9^{2021}$).

| nhãn | đáp số mù | cách / dạng nghĩ tới | ghi chú |
|---|---|---|---|
| Bài 1.1 | a) $B=\{-2;-1;0;1;2;3;4\}$, tổng $=7$; b) $-1;2;4$ | liệt kê số nguyên trong khoảng, ghép cặp số đối $(-2+2)+(-1+1)+0+3+4$; NDB01294 / NDB01296 | ý b là "thuộc cả hai tập" — đối chiếu từng phần tử của $A$ với $B$; $5\notin B$ |
| Bài 1.2 | a) $M=\{x\in\mathbb{N}\mid x\vdots 3,\ x\le 99\}$ (hoặc $x<100$); b) 34 phần tử, tổng 1683 | đếm $(99-0):3+1$; tổng ghép cặp $(0+99).34:2$; NDB00337 (ý a) + NDB00336 (ý b) | công thức số số hạng phải tự suy ra bằng ghép cặp (Khối 6 (a)); 34 chẵn ⇒ 17 cặp, mỗi cặp 99 |
| Bài 2a | $-100$ | gom $(-278-22)+(109+91)$; NDB01306 | |
| Bài 2b | 17200 | rút $32$ rồi rút $172$: $32.172+172.68=172.100$; NDB00346 | |
| Bài 2c | 3600 | đổi $6^2=36$, $12.3=36$, $18.2=36$ ⇒ $36.(37+38+25)$; NDB00356 / NDB00345 | thừa số chung ẩn |
| Bài 2d | $-298$ | bỏ ngoặc, cặp số đối $-164+164$, $135-135$; NDB01302 / NDB01306 | |
| Bài 2e | 3 | $3^{11}:3^9=3^2=9$; $-1+9=8$; $45-8=37$; $23+37=60$; $180:60=3$; NDB01310 | ngoặc 3 cấp, có số âm |
| Bài 2f | $-3$ | $256:64=4$; $140:70=2$; $9^{2022}:9^{2021}=9$; $4+2-9$; NDB01310 / NDB00354 | kết quả âm ⇒ cần số nguyên |
| Bài 2g | 100 | $(13-7)^2=36$; $120-36=84$; $185-84-1$; NDB00360 | toàn số tự nhiên |
| Bài 2h | 17 | bỏ ngoặc $1324-827-139-324-17$, gom $(1324-324)$; NDB01302 / NDB01306 | |
