# Biên bản kiểm — A7-HK1 khúc h5 (trạm kiểm Opus)

- Số câu: 1 (Đề 2 Câu 14, `tu_luan`, `dap_an=—`). Mã luật `d879b1c53981` khớp brief.
- Giải mù: `A7-HK1.h5.mu.md` (ghi trước khi mở tệp giải); toạ độ `LV/tam-kiem-h5/mu.mjs` — $AB=CD$, $AB\parallel CD$, $BN\parallel AC$ OK, 0 FAIL.
- Lệch kết luận mù ↔ tệp giải: 0 (cùng đường: c.g.c ⇒ so le trong ⇒ $\triangle ABC=\triangle NCB$ ⇒ so le trong).

## Sửa
- Bước (§A6c): ý c gộp Bước 4 ("Suy ra $BN\parallel AC$" — bước kết luận hai dòng) vào Bước 3 ⇒ còn 3 bước, kết bằng `Vậy …` ngoài các bước. Ý a, b viết thẳng: đạt.
- Hình giải g-h5-d2-14: vẽ lại theo quy chuẩn hướng tam giác nhọn (A ở trên, $BC$ nằm ngang; bản cũ để $AC$ nằm ngang, $B$ ở trên). Toạ độ tính: $M$ trung điểm $AC$, $D=2M-B$, $N=2C-D$; đủ điểm, gạch $MA=MC$, $MB=MD$, $DC=CN$ (đề cho); $BN$ vẽ vì là cạnh $\triangle NCB$, không đánh dấu song song. Xuất lại ✔, đã mở xem.
- Lập luận: đạt; thứ tự đỉnh $\triangle AMB=\triangle CMD$, $\triangle ABC=\triangle NCB$ đúng. Vị trí lấy theo hình: $A$, $N$ khác phía đối với $BC$ (chấp nhận).
- phạm vi: đạt (c.g.c, hai góc đối đỉnh, so le trong ⇒ song song; không hình bình hành).

## Câu còn Chưa chắc
- Không.

## Cổng
- `dung-de-tu-soan.mjs … --khoi 7 --buoc-3 --chi-kiem`: ✔ đạt cổng. `khuc.mjs kiem A7 A7-HK1 h5`: ✔.

KẾT LUẬN: ĐẠT
