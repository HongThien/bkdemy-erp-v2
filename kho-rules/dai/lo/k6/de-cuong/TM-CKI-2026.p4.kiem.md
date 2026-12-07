KẾT LUẬN: ĐẠT

# Biên bản GIẢI MÙ — TM-CKI-2026 phần 4 (Bài 3a–3f, 4a–4d)

- Trạm kiểm: Opus, luật `6bbed6fa1f75` (đã đọc hết brief-soat.md).
- Giải từ ảnh trang `anh/t-4.png` (trang in 15) + phóng `z/p4-bai3.png`, `z/p4-bai4.png`, đối chiếu `de.json`, TRƯỚC khi mở `TM-CKI-2026.p4.soan.md`.
- Pha 0: `de.json` khớp ảnh (Bài 3f in $(x-1)^3=15^2-4.5^2$; Bài 4 in ký hiệu chia hết ⋮ thật, không phải ":" ⇒ `\vdots` đúng). Đủ 10 câu.
- Thử máy: `C:\Users\WBPC\bk-kho-lam-viec\de-cuong\K6\TM-CKI-2026\tam\kiem-p4\kiem-p4.mjs` — 16 phép thử, 0 FAIL (quét nghiệm nguyên trên $[-10000;10000]$ để bắt sót nghiệm; 3e quét BigInt $x=0..200$ và kiểm $x$ âm).

| nhãn | đáp số mù | cách / dạng nghĩ tới | ghi chú |
|---|---|---|---|
| Bài 3a | $x=-5$ | $x-35=-40$, $x$ là số bị trừ; NDB01315 | |
| Bài 3b | $x=224$ | $x-124=57-(-43)=100$ (số trừ); NDB01318 | |
| Bài 3c | $x=2$ hoặc $x=3$ | tích bằng 0; NDB01321 | quét: đúng 2 nghiệm |
| Bài 3d | $x=15$ | $(8x-12):4=3^9:3^6=27$ ⇒ $8x-12=108$ ⇒ $8x=120$; NDB01319 / NDB00364 | |
| Bài 3e | $x=2$ | $3^x.(3^2-1)=72$ ⇒ $3^x=9$; x ở số mũ; NDB02809 / NDB00359 | luỹ thừa chỉ có nghĩa với mũ tự nhiên; tách $3^{x+2}=3^x.3^2$ (công thức nhân luỹ thừa cùng cơ số, đọc ngược) |
| Bài 3f | $x=6$ | vế phải $225-100=125=5^3$ ⇒ $x-1=5$; NDB01320 | |
| Bài 4a | $x\in\{6;9;18;27\}$ | $x\in\text{Ư}(54)$ nguyên rồi lọc khoảng; NDB04119 / NDB00369 | ước âm bị loại vì $x>4$ |
| Bài 4b | $x\in\{-18;-12;-6;0;6\}$ | $x\in\text{B}(6)$ nguyên rồi lọc; NDB04119 | có $0$ và $-18$ (dấu $\le$) |
| Bài 4c | $x\in\{48;60\}$ | $x\in\text{BC}(4,6)=\text{B}(12)$, lọc $40<x<70$; NDB01325 / NDB00413 | |
| Bài 4d | $x=6$ | $x\in\text{ƯC}(150,96)$, lớn nhất ⇒ $x=\text{ƯCLN}(150,96)$; $150=2.3.5^2$, $96=2^5.3$; NDB00406 / NDB01325 | |
