KẾT LUẬN: ĐẠT

# Biên bản GIẢI MÙ — TM-CKI-2026 phần 7 (Bài 13a, 13b, 14a, 14b, 15, 16)

- Trạm kiểm (Opus), luật `6bbed6fa1f75`. Giải TRƯỚC khi mở `TM-CKI-2026.p7.soan.md`.
- Pha 0: đã mở ảnh trang `anh/t-6.png` (trang in 17), đối chiếu `de.json`: đủ 6 câu, chữ số / dấu / biến khớp ảnh (Bài 13 "với mọi số tự nhiên $n$"; Bài 14 "số nguyên n"; Bài 15 "cặp số tự nhiên (a,b)", ƯCLN(a,b)=6, a+b=72; Bài 16 "$p+4$ và $p+8$"). Không có lỗi in.
- Máy: `C:\Users\WBPC\bk-kho-lam-viec\de-cuong\K6\TM-CKI-2026\tam\kiem-p7\kiem-p7.mjs` (BigInt, viết từ đề) — 400006 phép kiểm, 0 FAIL.

| nhãn | đáp số mù | cách / dạng nghĩ tới | ghi chú |
|---|---|---|---|
| Bài 13a | — (chứng minh: $\text{ƯCLN}(n+3,n+4)=1$) | gọi $d$, hiệu $(n+4)-(n+3)=1\vdots d$ ⇒ $d=1$ · NDB00388 (hệ số bằng nhau, không nhân) | máy: gcd = 1 với mọi $n=0..200000$ |
| Bài 13b | — (chứng minh: $\text{ƯCLN}(2n+5,3n+7)=1$) | nhân $3.(2n+5)=6n+15$, $2.(3n+7)=6n+14$, hiệu $=1$ · NDB00390 (hệ số 2 và 3 không là bội nhau, nhân cả hai theo BCNN 6) | máy: gcd = 1 với mọi $n=0..200000$ |
| Bài 14a | $n\in\{-10;-2;-1;7\}$ | $4n+23=2.(2n+3)+17$ ⇒ $2n+3\in\text{Ư}(17)=\{\pm1;\pm17\}$, mọi ước đều cho $n$ nguyên · NDB01327 (số nguyên, hệ số tử chia hết hệ số mẫu; dạng sau thắng so với NDB00381 vì đề hỏi số nguyên) | vét cạn $n\in[-10^5;10^5]$ khớp đúng 4 giá trị |
| Bài 14b | $n\in\{-17;-7;-2;-1;1;2;4;5;7;8;13;23\}$ (12 giá trị) | $3n+11=3.(n-3)+20$ ⇒ $n-3\in\text{Ư}(20)=\{\pm1;\pm2;\pm4;\pm5;\pm10;\pm20\}$ · NDB01327 | vét cạn khớp 12 giá trị; tập hợp nên `tu_luan` |
| Bài 15 | $(a;b)\in\{(6;66);(66;6);(30;42);(42;30)\}$ | $a=6m$, $b=6n$, $m+n=12$, $m,n$ nguyên tố cùng nhau ⇒ $(1;11),(5;7)$ và đổi chỗ · NDB00416 | vét cạn $a=0..72$ (kể cả $a=0$/$b=0$: ƯCLN$=72\ne6$, loại) ⇒ đúng 4 cặp có thứ tự |
| Bài 16 | $p=3$ | thử $p=3$: 7, 11 nguyên tố; $p\ne3$: $p=3k+1$ ⇒ $p+8=3.(k+3)$ hợp số; $p=3k+2$ ($k\in\mathbb{N}$, gồm $p=2$) ⇒ $p+4=3.(k+2)$ hợp số · NDB00394 | vét cạn $p\le 30000$: chỉ $p=3$ |

## Phạm vi dự kiến (mốc cuối kì I K6)
- 13a, 13b: ƯCLN, tính chất chia hết của hiệu, BCNN của hệ số — Ch II. Không dùng thuật toán Euclid.
- 14a, 14b: ước nguyên, tính chất chia hết trong $\mathbb{Z}$, tìm thành phần chưa biết — Ch III. Không chuyển vế.
- 15: ƯCLN, nguyên tố cùng nhau — Ch II.
- 16: số dư khi chia cho 3 (được phép: "số dư khi chia 2 / 3"), số nguyên tố / hợp số — Ch II.
