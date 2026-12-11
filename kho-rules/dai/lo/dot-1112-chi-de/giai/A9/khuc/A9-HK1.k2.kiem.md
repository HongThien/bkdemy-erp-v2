# Biên bản kiểm khúc k2 — A9-HK1 (trạm kiểm Opus, 11/12)

Phạm vi: Bài 8a → Nâng cao Bài 6 · 29 câu tự luận (28 `kho=dai`, 1 `kho=hgt`). Mã luật tệp giải `975b088c1fd8` = mã hiện hành.
Pha 1: giải mù ghi ở `A9-HK1.k2.mu.md` trước khi mở tệp giải; thử số bằng `LV\tam-k2-kiem\mu.py` (hệ, phương trình, giao điểm, diện tích, cực trị quét lưới / ngẫu nhiên). Bản gốc: `A9-HK1.k2.soan.goc.md`.
Đã mở `goc.pdf` (ảnh trang 5, 6, 7, 10): Bài 8d in đúng $5\dfrac23$ và $\dfrac23$ — nghiệm $\left(\dfrac{21316}{5929};\dfrac{4761}{1600}\right)$ đúng đề.

## Đáp án mù ↔ tệp giải
29/29 câu khớp, 0 câu lệch (kể cả 8d, 11, 18 a–d, 21 hai hình, Nâng cao 1a–1d, 2–6).
- Bài 11: một cách hiểu tự nhiên ("có thêm người thứ hai" = cả hai cùng làm 1 ngày cuối) ⇒ 12 ngày / 6 ngày; cách hiểu kia ra $\dfrac{32}3$ và $\dfrac{32}5$ ngày, gượng — không treo Chưa chắc, giữ Ghi chú của trạm giải.
- Bài 21: tự đọc `b21.png` độc lập — trái: 4 cánh hoa, mỗi cánh nằm trong một ô vuông cạnh 5 cm, giới hạn bởi hai cung phần tư bán kính 5 cm (= phần chung của hai nửa hình tròn dựng trên hai cạnh kề); phải: nửa hình tròn đường kính 10 cm phía trên + phần hai ô vuông 5×5 phía dưới nằm ngoài hai cung phần tư tâm hai đỉnh dưới. Trùng cách đọc của trạm giải ⇒ không treo Chưa chắc. S trái $50\pi-100$, C trái $20\pi$; S phải $50$, C phải $10\pi$.

## Chỗ đã sửa
- Hình: Bài 14 — dựng hình đồ thị bốn parabol trên cùng hệ trục `g-k2-14.png` (mô tả `LV\tam-k2\dt14.json`, máy kiểm 17 điểm nằm trên đường; đã mở PNG xem, nhãn a)–d) không đè nét); thay dòng Ghi chú "chưa dựng hình" bằng `**Hình giải:**` + một dòng dẫn ở đầu Phần 2.
- Lập luận: Bài 18d — thêm căn cứ $t^2<2t+3$ khi $-1<t<3$ (K nằm dưới AB, F nằm giữa D, C) để phép chia hình thang $ABCD$ đúng; nêu ca $t=0$ suy biến.
- Lập luận / độ khó: Nâng cao 1c — bỏ đoạn bình phương ra đa thức bậc 6 và phân tích $(u-1)(u^2+2)(u^3+u^2+3u+1)$ (đúng nhưng không có đường tìm ra cho HS lớp 9), viết lại Bước 3–4 bằng nhân liên hợp đưa về $(x-2)(x+1)\left(\dfrac1{\sqrt{x-1}+1}+\dfrac1{x+\sqrt{x+2}}\right)=0$.
- Bước (tiêu đề nói đích cụ thể): NC 1b Bước 2, 3, 4 ("Chứng minh vế trái không lớn hơn $2x$" · "Chứng minh vế phải không nhỏ hơn $2x$" · "Chỉ ra $x=1$ là nghiệm duy nhất", bỏ tiêu đề rỗng "Kết luận nghiệm"); NC 1d Bước 4; NC 5 Bước 4 (bỏ "Kết luận giá trị lớn nhất"); NC 6 Bước 3.
- Định dạng: NC 3, NC 4 bỏ kí hiệu đoạn $[0;20]$, $[0;25]$ (K9 cấm kí hiệu khoảng) ⇒ "thoả mãn $0\le x\le20$ / $25$".

## Phạm vi (từng câu)
- Bài 8a–8d, 9–13: phạm vi: đạt (thế / cộng đại số, đặt ẩn phụ có điều kiện).
- Bài 14, 15a–15f, 16, 17: phạm vi: đạt (Dạng 3 đề cương tự ghi ⇒ $\Delta$, $\Delta'$, nhẩm nghiệm $a\pm b+c=0$ được dùng).
- Bài 18: phạm vi: đạt (độ dài bằng Pythagore trên tam giác vuông dựng từ hình chiếu, không công thức khoảng cách lớp 10; diện tích chia hình thang).
- Bài 21: phạm vi: đạt (quạt tròn, độ dài cung — C5).
- Nâng cao 1a–1d: phạm vi: đạt (đặt ẩn, phân tích nhân tử, Cô-si chứng minh lại từ $(a-b)^2\ge0$, liên hợp, thử lại).
- Nâng cao 2: phạm vi: đạt (giải hệ theo tham số bằng cộng đại số, xét riêng $m=\pm2$, không định thức). Nâng cao 3, 4: phạm vi: đạt (hoàn thành bình phương, không Cô-si). Nâng cao 5: phạm vi: đạt (bất đẳng thức phụ tự chứng minh bằng hằng đẳng thức bình phương). Nâng cao 6: phạm vi: đạt (xét hiệu, $(x-y)^2\ge0$).
- Chia Bước: chỉ phần Nâng cao (10 câu), mỗi câu 4 bước, kết `Vậy …`; các câu thường không Bước — đúng §A6c.

## Còn Chưa chắc
Không.

## Cổng
- `dung-de-tu-soan.mjs … --khoi 9 --buoc-3 --chi-kiem` ⇒ ✔ đạt cổng (29 câu, hình 1, chưa chắc 0).
- `khuc.mjs kiem A9 A9-HK1 k2` ⇒ ✔ (29 câu, phần đề y nguyên).

KẾT LUẬN: ĐẠT
