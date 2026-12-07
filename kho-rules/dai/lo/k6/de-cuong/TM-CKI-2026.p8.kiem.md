KẾT LUẬN: ĐẠT

# Biên bản GIẢI MÙ — TM-CKI-2026 phần 8 (Bài 17a, 17b, 18a, 18b)

- Trạm kiểm (Opus), luật `6bbed6fa1f75`. Giải TRƯỚC khi mở `TM-CKI-2026.p8.soan.md`.
- Pha 0: đã mở ảnh trang `anh/t-6.png` (trang in 17) + ảnh phóng `z/p6-bai18.png`; đối chiếu `de.json`: Bài 17 "cặp số nguyên $(x,y)$", a) $(2x+1).(y-2)=12$, b) $2xy-y+6x=18$; Bài 18 a) $2.2^n-9$ $(n\in N)$ — số mũ $n$ đọc chắc trên ảnh phóng, b) 23 478 981 (in có dấu cách hàng nghìn). Khớp.
- Máy: `C:\Users\WBPC\bk-kho-lam-viec\de-cuong\K6\TM-CKI-2026\tam\kiem-p8\kiem-p8.mjs` (BigInt, vét cạn, viết từ đề) — 106008 phép kiểm, 0 FAIL.

| nhãn | đáp số mù | cách / dạng nghĩ tới | ghi chú |
|---|---|---|---|
| Bài 17a | $(x;y)\in\{(0;14);(-1;-10);(1;6);(-2;-2)\}$ | $2x+1$ lẻ ⇒ ước lẻ của 12: $\pm1;\pm3$ · NDB01332 (đẳng thức tích) | vét cạn $\lvert x\rvert,\lvert y\rvert\le2000$: đúng 4 cặp |
| Bài 17b | $(x;y)\in\{(1;12);(0;-18);(2;2);(-1;-8);(3;0);(-2;-6);(8;-2);(-7;-4)\}$ | $y.(2x-1)+3.(2x-1)=18-3$ ⇒ $(2x-1).(y+3)=15$, $2x-1\in\text{Ư}(15)=\{\pm1;\pm3;\pm5;\pm15\}$ · NDB01334 (tổng đưa về tích) | vét cạn: đúng 8 cặp |
| Bài 18a | — (chứng minh) | $A=2.2^n-9$. $n=0;1;2$: $A=-7;-5;-1<0$ ⇒ không là SCP. $n\ge3$: $2.2^n=4.2^{n-1}\vdots4$ ⇒ $A$ chia 4 dư 3, mà SCP chia 4 dư 0 hoặc 1 (tự chứng minh bằng chẵn / lẻ + phân phối) · NDB02801 (biểu thức, không phải dãy) — dạng CHƯA có mô tả / lý thuyết ⇒ không thể `cao` | Cách 1 (chia hết $p$ không chia hết $p^2$): máy dò $p<1000$ — KHÔNG có $p$ chung ⇒ không dùng được. Cách 2 (tận cùng): $A$ tận cùng 3, 5, 7, 9 — có 5, 9 ⇒ không đủ. Dư khi chia 3: chỉ loại được $n$ chẵn. ⇒ cách 3 với số dư khi chia 4 là cách duy nhất gọn trong phạm vi. Máy: $A$ không là SCP với $n=0..3000$; $A\equiv3\pmod4$ với mọi $n\ge3$; $k^2\bmod4\le1$ với $k\le10^5$ |
| Bài 18b | — (chứng minh) | tổng chữ số $2+3+4+7+8+9+8+1=42$ ⇒ chia hết cho 3, không chia hết cho 9 ⇒ không là SCP (cách 1, $p=3$: SCP chia hết cho 3 thì chia hết cho 9) · NDB02801 (vua — số cụ thể, dạng chưa có mô tả) | máy: $4845^2=23474025<B<4846^2=23483716$; $B\bmod 9=6$ |

## Phạm vi dự kiến (mốc cuối kì I K6)
- 17a, 17b: ước nguyên, tích hai số nguyên, tính chất phân phối để đặt thừa số chung — Ch III. Không chuyển vế (dùng "trừ 3 vào hai vế" / tìm số hạng chưa biết: được phép ở phần số nguyên).
- 18a: số nguyên âm không là SCP; chia hết cho 4 của $4.k$; "SCP chia 4 dư 0 hoặc 1" KHÔNG có sẵn trong whitelist (whitelist chỉ ghi chia 3) ⇒ phải tự chứng minh trong lời giải bằng chẵn/lẻ và phân phối, KHÔNG khai triển hằng đẳng thức $(2k+1)^2$. Không dùng đồng dư. $2.2^n=2^{n+1}$ theo quy tắc nhân hai luỹ thừa cùng cơ số.
- 18b: dấu hiệu chia hết cho 3, 9 — Ch II; tính chất "SCP chia hết cho số nguyên tố $p$ thì chia hết cho $p^2$" phải nêu lí do (phân tích thừa số nguyên tố, số mũ chẵn) — K6 có phân tích TSNT.
