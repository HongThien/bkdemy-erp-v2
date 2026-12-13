KẾT LUẬN: ĐẠT

# Biên bản kiểm — TM7-CK1 khúc h1 (Câu 19, 20 · Bài 9, 10), trạm kiểm Opus, 13/12

- Mã luật: `d879b1c53981` = mã hiện hành ✔
- Số câu: 4 (đều `kho=hinh_hoc`, `loai=tu_luan`, nhiều ý ⇒ `dap_an=—`)
- Pha 0: đối chiếu ảnh gốc (goc.pdf tr. 3 = trang in 14; tr. 6 = trang in 17) — đề khúc khớp ảnh, không sót ý, không sót số.
- Giải mù (`TM7-CK1.h1.mu.md`, ghi trước khi mở tệp giải): 4/4 câu khớp tệp giải — Câu 19 Đ Đ S Đ, Câu 20 Đ Đ Đ S, Bài 9 và Bài 10 cùng đường chứng minh từng ý (cùng cách hiểu ý 9c là $\widehat{ABC}=\widehat{NMC}$). Không lệch đáp số.
- Bản gốc: `TM7-CK1.h1.soan.goc.md`

## Lỗi theo loại (số câu sửa)
- Chép đề: 0 (khuc.mjs kiem ✔ phần đề y nguyên)
- Đáp số: 0
- Lập luận: 3
  - Câu 19 c (`nen_sua`): lời cũ "không suy ra được $\widehat B=\widehat F$" chưa đủ để kết luận SAI ⇒ viết lại: phản ví dụ cụ thể (4 – 5 – 6 cm) + nếu $\widehat B=\widehat C$ thì tam giác cân tại $A$ (dấu hiệu), vô lí ⇒ $\widehat B\ne\widehat F$.
  - Câu 20 d (`nen_sua`): "hai tam giác có hình dạng khác nhau" không phải lí do ⇒ phản ví dụ số ($MP=4$, $XZ=5$) + nếu bằng nhau thì $MP=XZ$ (hai cạnh tương ứng), vô lí.
  - Bài 9 a (`sai` nhẹ): $\widehat{ABM}=\widehat{NBM}$ suy thẳng từ phân giác mà thiếu "$N$ thuộc cạnh $BC$" ⇒ thêm $\widehat{ABM}=\widehat{CBM}$ (định nghĩa tia phân giác) rồi $\widehat{NBM}=\widehat{CBM}$ ($N$ thuộc cạnh $BC$).
- Phạm vi: 0 — phạm vi: đạt cả 4 câu (c.c.c · c.g.c · dấu hiệu tam giác cân · hai góc nhọn của tam giác vuông phụ nhau · kề bù · đối đỉnh · so le trong · cộng góc HH00171 · tiên đề Ơ-clit HH00172; không Pytago, không quan hệ góc – cạnh, không hình bình hành, không đường trung bình).
  - Câu 19: phạm vi: đạt · Câu 20: phạm vi: đạt · Bài 9: phạm vi: đạt · Bài 10: phạm vi: đạt
- Bước (§A6c): 1
  - Bài 9 c: Bước 3 cũ chỉ một dòng "suy ra hai góc tương ứng" ⇒ gộp vào Bước 2 (nay 3 bước: $\widehat{ABC}=\widehat{NMC}$ · $\triangle KAM=\triangle CNM$ ⇒ $\widehat{KMA}=\widehat{CMN}$ · $K, M, N$ thẳng hàng). Bước thẳng hàng viết lại cho đúng khuôn cộng góc: nêu $K$, $N$ khác phía đối với $AC$ ⇒ tia $MA$ nằm giữa ⇒ hai góc kề nhau tổng $180^\circ$.
  - Bài 10 c: 4 bước, giữ. Câu 19, 20, Bài 9 a–b, Bài 10 a–b: ý ngắn, không chia Bước — đúng §A6c.
- Định dạng: Câu 20 a dòng "góc xen giữa" nằm sau kết luận ⇒ đưa lên trước "Xét …", tách hai dòng; Bài 9 c thêm "(gt)" cho $N$ nằm giữa $B$, $C$; căn cứ $AM=NM$ ghi "(hai cạnh tương ứng, ý a)".
- Ghi chú đề: Bài 9 — nối vào dòng `**Ghi chú:**` có sẵn: lời giải hiểu "ABC = NMC" là $\widehat{ABC}=\widehat{NMC}$ (hiểu là hai tam giác bằng nhau thì sai — đã kiểm toạ độ). Dòng `Lưu ý:` đầu ý c giữ.
- Thứ tự đỉnh: kiểm đủ các cặp ($ABC/DEF$, $MNP/XYZ$, $BAM/BNM$, $BAI/BNI$, $KAM/CNM$, $MIN/DIP$, $HMP/HNE$, $IMP/IDN$) — đúng.

## Hình giải
- 4 hình `g-h1-19`, `g-h1-20`, `g-h1-b9`, `g-h1-b10` đã mở xem.
- Sửa `ve/h1.mjs` rồi xuất lại (`xuat-hinh.mjs TM7 TM7-CK1 h1` ⇒ 4 ✔):
  - Bài 9: hình cũ có $B$ DƯỚI $A$ (trái luật vuông tại $A$: $A$ góc dưới trái, $AB$ đứng, $B$ trên $A$, $AC$ ngang) ⇒ lật dọc: $B$ trên, $K$ (tia đối của tia $AB$) dưới $A$; mở lại xem: đủ điểm $A, B, C, M, N, I, K$, ký hiệu góc vuông $A$, hai cung phân giác tại $B$, $BA=BN$ (1 gạch), $AK=NC$ (2 gạch), tên điểm không đè nét.
  - Bài 10: nhóm $HP=HE$ dùng 4 gạch (luật: tối đa 3 gạch) ⇒ đổi sang dấu ×; mở lại xem: rõ, không chồng.
  - Câu 19, 20: đúng đề, ký hiệu đúng dữ kiện (ba cặp cạnh · hai cặp cạnh + góc $60^\circ$ xen giữa), không sửa.
- Không hình nào đánh dấu điều phải chứng minh. Đoạn $KM$, $MN$ (Bài 9) và $ED$ (Bài 10) vẽ vì lời giải dùng các tam giác chứa chúng / đề nêu đoạn $ED$.
- Kiểm toạ độ (script riêng `LV/tam-h1-kiem/kiem-opus-h1.mjs`, nhập `TOA` của `ve/h1.mjs`): 43 phép, 0 FAIL (đủ 3 cạnh + 3 góc theo thứ tự đỉnh mọi cặp tam giác, song song, thẳng hàng, nằm giữa, cùng / khác phía, trung điểm $ED$, phản ví dụ 19c, hai tam giác lệch); thử đảo một khẳng định ⇒ bộ kiểm cắn.

## Cổng
- `dung-de-tu-soan.mjs --khoi 7 --buoc-3 --chi-kiem` ⇒ ✔ đạt cổng
- `khuc.mjs kiem TM7 TM7-CK1 h1` ⇒ ✔

## Chưa chắc
- Không có câu `**Chưa chắc:**` (trạm soạn không treo, trạm kiểm không thêm).
