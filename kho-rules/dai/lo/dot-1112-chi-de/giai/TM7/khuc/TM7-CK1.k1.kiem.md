# Biên bản kiểm — TM7-CK1 khúc k1 (trạm kiểm Opus, 13/12)

Mã luật tệp giải: `d879b1c53981` = mã hiện hành.
Số câu: 39 (18 trắc nghiệm Câu 1–18 · 21 tự luận Bài 1a–1i, 2a–2l). Giải mù: `TM7-CK1.k1.mu.md` (ghi trước khi mở tệp giải). Bản gốc: `TM7-CK1.k1.soan.goc.md`.
Pha 0: đối chiếu ảnh trang 1 của `goc.pdf` (Câu 1–7) và ảnh đề `c13.png`, `c14.png`, `c16.png` — chép đề đúng, không sót phương án. Vết khoanh của học sinh trên ảnh không dùng.
Thử máy (script riêng `LV\tam-k1\kiem_mu_opus.py`, phân số chính xác, viết từ đề): Câu 2–11, 13–15, 17, Bài 1a–1i, 2a–2l (Câu 6 quét nghiệm hữu tỉ: đúng hai nghiệm $\dfrac13$, $-1$) — khớp cả mù lẫn tệp giải, 0 FAIL.

## Đáp án mù ↔ tệp giải
Lệch: 0 / 39 câu (mọi `dap_an=` khớp; tự luận khớp từng giá trị).

## Chỗ sửa (4 câu, không đổi đáp án nào)
- Câu 18 (lập luận): tệp giải viết "Phương án C, D sai vì $AB\ne MP$, $BC\ne MP$" — khẳng định sai về mặt toán (hai đoạn không tương ứng vẫn có thể bằng nhau). Sửa thành: cạnh tương ứng với $AB$ là $MN$, với $BC$ là $NP$ nên không khẳng định được $AB=MP$, $BC=MP$; phương án B nêu rõ $B$ ứng với $N$.
- Câu 16 (trình bày Hình): hai dòng $MN=PQ$, $NP=QM$ trong khối "Xét … có:" thiếu căn cứ ⇒ thêm "(theo hình)".
- Câu 14 (trình bày): thêm dòng nêu $\widehat{B}=x$, $\widehat{C}=2x$ theo hình trước khi dùng góc ngoài.
- Câu 12 (định dạng): dòng kết "$A+B+C=180^\circ$" đổi thành $\widehat{A}+\widehat{B}+\widehat{C}=180^\circ$ (phương án in giữ nguyên).

| Loại lỗi | Số câu sửa |
|---|---|
| chép đề | 0 |
| đáp số | 0 |
| lập luận | 1 (Câu 18) |
| phạm vi kiến thức | 0 |
| định dạng / trình bày | 3 (Câu 12, 14, 16) |
| phân loại (loại câu, kho) | 0 |
| hình | 0 |

## Phạm vi (từng câu)
- Câu 1–11, Bài 1a–1i, 2a–2l: phạm vi: đạt (Ch I số hữu tỉ — tính, tính thuận tiện, luỹ thừa của một tích ở Bài 2k; Ch II — căn bậc hai số học, $|\ |$, làm tròn theo độ chính xác, so sánh căn; Câu 6 mũ chẵn hai trường hợp; không hằng đẳng thức, không tỉ lệ thức).
- Câu 12, 13, 15: phạm vi: đạt (tổng ba góc của tam giác).
- Câu 14: phạm vi: đạt (góc ngoài của tam giác — nền HH00001).
- Câu 16: phạm vi: đạt (c.c.c, HH00099).
- Câu 17, 18: phạm vi: đạt (định nghĩa hai tam giác bằng nhau, cạnh tương ứng).

## Bước (§A6c)
Không câu nào chia Bước — đúng (trắc nghiệm + bài tính, không có bài nâng cao trong khúc).

## Cờ `**Chưa chắc:**`
- Câu 1: giữ. A sai với mọi cách đọc ô vuông; nhưng nếu ô vuông ở B là $\mathbb{Z}$ / $\mathbb{N}$ thì B cũng sai (hai phương án) — không đọc được ký hiệu trên ảnh gốc nên chưa xoá cờ. Lời giải đã nêu cách hiểu ô vuông là $\mathbb{Q}$.
- Câu 18: không cờ — thiếu ký hiệu tam giác ở A, B là lỗi in hiển nhiên, đã có Ghi chú; Phần 2 nêu rõ cách đọc.
Cờ thêm: 0 · cờ xoá: 0.

## Hình đề
`c13.png`, `c14.png`, `c16.png` nhãn `nguon=goc` — đọc rõ số đo, tên điểm, ký hiệu gạch; không lộ đáp án (chỉ có `x`) ⇒ giữ gốc đúng §A8.

## Cổng
- `dung-de-tu-soan.mjs … --khoi 7 --buoc-3 --chi-kiem` ⇒ ✔ đạt cổng (39 câu, 18 TN · 21 tự luận, hình 3, chưa chắc 1).
- `khuc.mjs kiem TM7 TM7-CK1 k1` ⇒ ✔ 39 câu, phần đề y nguyên tệp chỉ-đề.

KẾT LUẬN: ĐẠT
