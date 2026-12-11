# Biên bản kiểm — A9-HK1 khúc k1 (trạm kiểm Opus, 11/12)

- Số câu: 34 (17 trắc nghiệm: Câu 1–16, 18 · 17 tự luận: Bài 1a–1f, 2–6, 7a–7f). Mã luật `975b088c1fd8` khớp brief.
- Pha 1: giải mù toàn bộ 34 câu (tệp `A9-HK1.k1.mu.md`), ghi trước khi mở tệp giải; mở `goc.pdf` trang 4 (300 dpi) đối chiếu Bài 3e, Bài 5e; mở hình đề c13, c18.
- Thử máy: `LV\tam-k1-kiem\kiem.py` (sympy) — rút gọn 1a–1e, 3b, 4b, 5c, 6b; giá trị 4a; vét cạn số nguyên 4e, 5d; lưới GTNN 5e; 6c; thay ngược 7a, 7f; quét 7d; 7e.

## Lệch đáp án mù ↔ tệp giải
0 câu lệch. (Bài 1f: tệp giải ghi $(13\sqrt5+1)\sqrt a$ = mù $13\sqrt{5a}+\sqrt a$ — cùng giá trị.)

## Chỗ sửa
- Lập luận — Bài 4e: câu "$n+3>3$" thiếu căn cứ ⇒ thêm dòng "Vì $x>0$ nên $n\ge1$, suy ra $n+3\ge4$" (loại $x=0$ do $P$ cần $B\ne0$).
- Phạm vi / Bước / định dạng: không sửa. Không câu nào chia Bước (khúc toàn câu thường — đúng §A6c); không Phần 1; dấu nhân `\cdot`; không $\Leftrightarrow$, không "$S=\{…\}$".

## Đã soát, giữ nguyên
- Câu 13: chứng minh $\widehat{ADC}=\frac12\widehat{AOC}$ qua hai tam giác cân $OAD$, $OCD$ + tổng ba góc + tổng góc quanh $O$ (không dùng góc nội tiếp). Điều kiện duy nhất lấy từ hình là "$O$ nằm trong $\triangle ADC$" — đề nói "Quan sát hình vẽ" và hình đề rõ $O$ ở trong tam giác, nên chặt; có `**Ghi chú:**` nêu.
- Câu 18: $\dfrac{7\cdot3{,}14}{4}=5{,}495\approx5{,}5$ — đúng mức phần mười; D ($5{,}49$) không phải làm tròn đúng. (Vết khoanh C trên ảnh gốc là của học sinh, bỏ qua.)
- Bài 3e: ĐỀ SAI thật — ảnh gốc in rõ $P=\sqrt{x}.B$, mà $P=\dfrac{x}{\sqrt x+4}>\sqrt x-4$ không bị chặn trên ⇒ không có GTLN. Giữ `**Ghi chú:**` + `Lưu ý:`; phần giải theo đề in hợp lí (chứng minh không bị chặn, nêu GTNN $0$ tại $x=0$), `dap_an=—`.
- Bài 7c: tập nghiệm "mọi $x\le\dfrac52$", lời giải đủ hai chiều. Bài 7d: điều kiện $x\ge2$ bao luôn $x^2-4\ge0$, nghiệm duy nhất $x=2$.
- Bài 4e, 5d (nghiệm nguyên): đã xét $\sqrt x$ vô tỉ (qua "$\sqrt x$ hữu tỉ, $x$ nguyên ⇒ $\sqrt x$ nguyên"), đủ ước âm / dương, loại $x=25$ (4e), $n=-9$ (5d); vét cạn khớp $\{1\}$ và $\{1;9;169\}$.
- Câu 6, 7, 9 dùng thay số / nhẩm nghiệm $a+b+c=0$ — trong phạm vi (đề cương có Dạng 3).

## Câu còn `**Chưa chắc:**`
- Bài 5 ý e: ảnh gốc in đúng "$M=\dfrac{x+19}{P(\sqrt x+2)}$", $P$ không được định nghĩa trong Bài 5. Cách hiểu $P=A\cdot B$ cho bài đẹp ($M=\dfrac{x+19}{\sqrt x+9}\ge2$, dấu bằng $x=1$), nhưng không có căn cứ in ⇒ giữ cờ, `dap_an=—`.

## Hỏi người duyệt (không sửa)
- Câu 18 đang `kho=hgt` (bước 1); nội dung là diện tích vành khuyên (bài Hình HH00107) — người duyệt cân nhắc chuyển kho ở Kho đề thi.

Phạm vi: đạt (34/34 câu).
Cổng `dung-de-tu-soan.mjs --khoi 9 --buoc-3 --chi-kiem`: ✔ · `khuc.mjs kiem A9 A9-HK1 k1`: ✔.

KẾT LUẬN: ĐẠT
