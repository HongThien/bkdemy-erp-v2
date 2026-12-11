# Biên bản kiểm — A9-HK1 khúc h1 (Câu 17, Bài 19, Bài 20, Bài 22) · trạm kiểm Opus · 11/12

- Mã luật tệp giải: `975b088c1fd8` = mã hiện hành của brief.
- Số câu: 4 (cả bài nhiều ý). Giải mù 100% (`A9-HK1.h1.mu.md`), bản gốc `A9-HK1.h1.soan.goc.md`.
- Lệch đáp án mù: 0 câu. Khớp cả 13 kết quả: 17) C, B · 19) 140°, 55π/9, 275π/18, ≈22,51, ≈31,17 · 20) 60°×3, ≈0,57, 25π/2 · 22) a, b, c đúng.
- Thử máy: `LV\tam-h1-kiem\so.mjs` (số) + `toado.mjs` (toạ độ trên chính hình dựng: 31 phép kiểm, 0 FAIL — gồm vị trí các tia dùng trong lời giải, Bài 22 hai bộ toạ độ C).

## Sửa
- **Phạm vi (2 chỗ):**
  - Câu 17 ý 1: bỏ "góc nội tiếp chắn cung" (HK2) — viết lại bằng ba tam giác cân $OGF$, $OEF$, $OGE$ + tổng ba góc $\triangle GEF$ ⇒ $\widehat{OGE}=25^\circ$ ⇒ $\widehat{GOE}=130^\circ$ ⇒ sđ cung $GE=130^\circ$ (vị trí tia theo hình vẽ — đề ghi "Quan sát hình vẽ"). Ý 2 dùng lại ý 1. Bỏ câu ghi chú "kiến thức học kì II".
  - Bài 19a: bỏ góc nội tiếp — viết lại bằng ba tam giác cân $OAB$, $OBC$, $OCA$ ($O$ trong tam giác theo hình đề) + tổng ba góc ⇒ $\widehat{OAC}=20^\circ$ ⇒ $\widehat{AOC}=140^\circ$; chia 2 Bước. Bỏ câu ghi chú HK2, thay bằng ghi chú vị trí $O$. Ý b thêm dòng "số đo cung nhỏ = góc ở tâm".
- **Lập luận:**
  - Bài 20a: bỏ "thứ tự các tia theo hình" — chứng minh tia $OD$ nằm giữa $OB$, $OE$ ($D$, $E$ cùng nửa mặt phẳng bờ $BC$, $\widehat{BOD}=60^\circ<\widehat{BOE}=120^\circ$); thêm dòng định nghĩa $O$ là trung điểm $BC$; chia 3 Bước. Ghi chú bỏ câu "lấy thứ tự tia theo hình vẽ".
  - Bài 22b: lời giải cũ dùng "$M$ thuộc tia $OH$" không có căn cứ — đổi Bước 1 thành $MA=MC$ ($OH$ là trung trực $AC$), Bước 2 thành $\triangle OAM=\triangle OCM$ (c.c.c).
- **Định dạng:** Bài 19b, c làm tròn 19,2 / 48,0 ⇒ 19,20 / 48,00 cho khớp ghi chú "hai chữ số thập phân".
- **Hình:** `ve/h1.mjs` thêm $OF$ (Câu 17) và $OB$ (Bài 19) nét đỏ đứt — lời giải mới dùng; xuất lại 4 hình ✔, đã mở cả 4: đủ điểm, đúng dữ kiện (góc 65°, 70°, 50°, tam giác đều, trung điểm, tiếp tuyến ⊥ bán kính), không đánh dấu điều phải chứng minh ($\widehat{ACB}$, $AM\perp OA$ không đánh dấu).
- Không sửa: thứ tự đỉnh / căn cứ Bài 22a, c, Bài 19d, e, Bài 20b, c đúng; `dap_an=—` cả 4 câu hợp luật (Câu 17 hai ý trắc nghiệm trong một câu tự luận, đáp án 1) C; 2) B ghi ở Ghi chú, mỗi ý kết `Chọn X.`).

## Phạm vi
- Câu 17: đạt (sau sửa). Bài 19: đạt (sau sửa; e dùng tỉ số lượng giác góc nhọn + đường cao, không sin góc tù). Bài 20: đạt. Bài 22: đạt (trung tuyến ứng với cạnh huyền chiều đảo, trung trực, c.c.c, tiếp tuyến, tỉ số lượng giác).

## Câu còn Chưa chắc
Không.

## Cổng
- `dung-de-tu-soan.mjs … --buoc-3 --chi-kiem` ⇒ ✔ đạt cổng.
- `khuc.mjs kiem A9 A9-HK1 h1` ⇒ ✔ 4 câu, đề y nguyên.

KẾT LUẬN: ĐẠT
