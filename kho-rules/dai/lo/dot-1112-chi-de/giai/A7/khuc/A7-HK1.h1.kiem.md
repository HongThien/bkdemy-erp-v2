KẾT LUẬN: ĐẠT

# Biên bản kiểm — A7-HK1 khúc h1 (Câu 42–45), trạm kiểm Opus, 11/12

- Mã luật: `d879b1c53981` = mã hiện hành ✔
- Số câu: 4 (đều tự luận Hình nhiều ý, `dap_an=—`)
- Giải mù (`A7-HK1.h1.mu.md`, ghi trước khi mở tệp giải): 4/4 câu khớp tệp giải — cùng đường chứng minh từng ý, không lệch đáp án.
- Bản gốc: `A7-HK1.h1.soan.goc.md`

## Lỗi theo loại (số câu sửa)
- Chép đề: 0 (khuc.mjs kiem ✔ phần đề y nguyên)
- Đáp số: 0
- Lập luận: 2
  - Câu 42 a: căn cứ $\widehat{BAD}=\widehat{EAD}$ ghi "(tia $AE$ trùng tia $AC$)" ⇒ thêm "$E$ thuộc cạnh $AC$ (gt)" và căn cứ "(định nghĩa tia phân giác)".
  - Câu 45 d: thêm dòng $\widehat{ABE}=\widehat{ABC}$ (tia $BE$ trùng tia $BC$) trước khi suy $2.\widehat{BAE}=180^\circ-\widehat{ABC}$; thêm căn cứ "(định nghĩa tam giác cân)" cho $\triangle BFC$.
- Phạm vi: 0 — phạm vi: đạt cả 4 câu (c.c.c · c.g.c · g.c.g · ch - gn · tam giác cân · kề bù · đối đỉnh · tổng ba góc · đồng vị; vuông góc chứng minh qua cặp tam giác bằng nhau + kề bù, KHÔNG dùng chiều đảo trung trực, không "phân giác = đường cao").
  - Câu 42: phạm vi: đạt · Câu 43: phạm vi: đạt · Câu 44: phạm vi: đạt · Câu 45: phạm vi: đạt
- Bước (§A6c): 3
  - Câu 42 c: 3 bước, Bước 1 chỉ chép lại phân giác ⇒ gộp thành 2 bước ($\triangle ABH=\triangle AEH$ → $AD\perp BE$), dòng góc viện "(ý a)".
  - Câu 44 b: ý dài (~18 dòng, 3 mốc) viết liền ⇒ chia 3 bước ($\widehat{EAC}=\widehat{EBD}$ · $\widehat{ECA}=\widehat{EDB}$ · $\triangle EAC=\triangle EBD$); thêm "(theo hình)" cho $E$ thuộc đoạn $AD$, $BC$.
  - Câu 45 b: cần điểm phụ $H$ (cùng kiểu Câu 42 c) mà viết liền ⇒ chia 2 bước.
- Định dạng: Câu 44 a "…$D$.↵Nên …" ⇒ "…↵nên …".
- Ghi chú đề: Câu 44 thêm `**Ghi chú:**` — đề không nói thứ tự điểm trên hai tia; lời giải hiểu $A$ giữa $O$, $C$ và $B$ giữa $O$, $D$ (cách xếp lệch kiểu thì $OC\ne OD$, các ý sai).
- "Theo hình" chỉ dùng cho vị trí điểm nằm giữa / giao điểm thuộc đoạn (42c, 44a–c, 45b–d) — chấp nhận.
- Thứ tự đỉnh: kiểm đủ các cặp ($ABD/AED$, $ABH/AEH$, $ABK/AEK$, $OAD/OBC$, $EAC/EBD$, $OAE/OBE$, $OHC/OHD$, $ABD/EBD$, $ABH/EBH$, $ADF/EDC$) — đúng.

## Hình giải
- 4 hình `g-h1-42…45.png` đã mở xem: đủ điểm (kể cả $H$ phụ ở 42, 44, 45), đúng dữ kiện ($AB<AC$; phân giác hai cung; $AE=AB$; trung điểm $K$; $OA=OB$, $AC=BD$, góc $50^\circ$; vuông tại $A$ với $AB$ đứng, $AC$ ngang, $DE\perp BC$), không đánh dấu điều phải chứng minh, tên điểm không đè nét. Câu 45 khung gần vuông (do $BF=BC>AC$ là bắt buộc) — chấp nhận. Không sửa tệp vẽ.
- Kiểm toạ độ (script riêng `LV/tam-h1/kiem-opus-h1.mjs`, nhập `TOADO` của `ve/h1.mjs`): 50 phép, 0 FAIL (mọi điều phải chứng minh + thứ tự đỉnh mọi cặp tam giác + vị trí nằm giữa đã dùng "theo hình").

## Cổng
- `dung-de-tu-soan.mjs --khoi 7 --buoc-3 --chi-kiem` ⇒ ✔ đạt cổng
- `khuc.mjs kiem A7 A7-HK1 h1` ⇒ ✔

## Chưa chắc
- Không còn câu `**Chưa chắc:**`.
