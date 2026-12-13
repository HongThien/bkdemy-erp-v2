KẾT LUẬN: ĐẠT

# Biên bản kiểm — TM7-CK1 khúc h2 (Bài 11, 12, 13, MH Bài 4), trạm kiểm Opus, 13/12

- Mã luật: `d879b1c53981` = mã hiện hành ✔
- Số câu: 4 (đều tự luận Hình nhiều ý, `dap_an=—`)
- Pha 0: đối chiếu ảnh gốc (`goc.pdf` tr. 6, 7, 9 = trang sách 17, 18, 20) — đề bốn bài chép đúng, đủ ý; `khuc.mjs kiem` xác nhận phần đề y nguyên tệp chỉ-đề.
- Giải mù (`TM7-CK1.h2.mu.md`, ghi trước khi mở tệp giải). So với tệp giải:
  - Bài 11 a–c, Bài 12 a–c, Bài 13 a–b, MH Bài 4 a–c: cùng đường chứng minh.
  - Bài 11 d: KHÁC đường — tệp giải dùng $\triangle MNP=\triangle MBC$ rồi "hai tia $BA$, $BC$ cùng nửa mặt phẳng bờ $MP$, cùng tạo với $BM$ góc bằng nhau ⇒ trùng"; bản mù dùng $\triangle ANC=\triangle ABP$ + cộng góc (HH00171). Đã thay bằng đường của bản mù (xem Phạm vi).
  - Bài 12 d: cùng khung (tự chứng minh $MA=MC$ qua ý c → $ME\perp AC$, $BD\parallel AC$), lệch ở bước kết (xem Lập luận).
  - Bài 13 c: KHÁC đường nhưng cả hai đúng (giải: $AHD/EKD$ → $ABM/ECN$ → $AMO/ENI$ → $HO=KI$ → $DHO/DKI$; mù: $AHD/EKD$ → $BHO/CKI$ → $OHD/IKD$). Giữ đường của tệp giải, bổ sung lí do vị trí.
- Bản gốc: `TM7-CK1.h2.soan.goc.md`

## Lỗi theo loại (số câu sửa)
- Chép đề: 0
- Đáp số: 0 (cả 4 câu `dap_an=—`)
- Lập luận: 4
  - Bài 12 d Bước 5 (`sai`): "$ME\perp AC$, $MF\perp AC$ nên $ME\parallel MF$ … cùng đi qua $M$ và song song với nhau nên trùng nhau (tiên đề Ơ-clit)" — dùng sai tiên đề (hai đường cùng qua $M$ không thể "song song"). Sửa: $AB\perp AC$ ⇒ $ME\parallel AB$ và $MF\parallel AB$ (cùng vuông góc với $AC$) ⇒ qua $M$ ngoài $AB$ có hai đường cùng song song $AB$ ⇒ trùng (tiên đề Ơ-clit, HH00172).
  - Bài 13 c (`nen_sua`): Bước 1 tiêu đề thêm $DH=DK$ (đích dùng ở Bước 5); Bước 3 tách dòng căn cứ góc dài thành 3 dòng ($\widehat{MAO}=\widehat{DAH}$ vì $M$ thuộc đoạn $AD$, $O$ thuộc đoạn $AH$ (gt) …); Bước 4 "O nằm giữa A và H" ⇒ "O thuộc đoạn thẳng AH (gt)" (đề cho "đoạn thẳng AH cắt BM tại O"); Bước 6 bổ sung lí do: $D$ nằm giữa $H$, $K$ ($H$ thuộc đoạn $BD$, $K$ thuộc đoạn $DC$) cho cặp kề bù; $A$, $E$ khác phía $BC$ vì $D\in BC$ nằm giữa $A$, $E$; $O$ cùng phía $A$, $I$ cùng phía $E$; kết bằng "hai góc kề nhau có tổng $180^\circ$ ⇒ hai tia đối nhau" (khuôn cộng góc HH00171).
  - Bài 11 c (`nen_sua`): dòng căn cứ $\widehat{CMH}=\widehat{PMH}$ dài (4 vị trí điểm trong một ngoặc) ⇒ tách 4 dòng, viện $\widehat{NMO}=\widehat{BMO}$ (câu b).
  - MH Bài 4 c (`nen_sua`): "và $F$ thuộc $EF$, $N$ nằm giữa $E$, $F$" ⇒ "và $N$ nằm giữa $E$, $F$ ($N$ thuộc cạnh $EF$)".
- Phạm vi: 1
  - Bài 11 d (`sai`): "hai tia cùng nằm trên một nửa mặt phẳng, cùng tạo với một tia một góc bằng nhau ⇒ trùng nhau" không nằm trong whitelist Hình 7 HK1 (ba phương pháp thẳng hàng chỉ có: hai tia cùng là phân giác · cộng góc · tiên đề Ơ-clit). Viết lại 3 bước: $NC=BP$ ($N$ giữa $M$, $C$; $B$ giữa $M$, $P$; $MC=MP$ câu c) và $\widehat{ANC}=\widehat{ABP}$ (bù của $\widehat{MNA}=\widehat{MBA}$, câu b) → $\triangle ANC=\triangle ABP$ (c.g.c) ⇒ $\widehat{NAC}=\widehat{BAP}$ → cộng góc: $\widehat{BAN}+\widehat{NAC}=180^\circ$, $B$ và $C$ khác phía $NP$ ($B$ thuộc đoạn $MP$ cùng phía $M$; $N$ giữa $M$, $C$) ⇒ $AB$, $AC$ đối nhau.
  - phạm vi từng câu: Bài 11: phạm vi: đạt (sau sửa) · Bài 12: phạm vi: đạt (12 d không hình chữ nhật, không đường trung bình, không "trung tuyến ứng với cạnh huyền" — $MA=MC$ tự chứng minh từ $BC=DA$ của ý c; thẳng hàng bằng tiên đề Ơ-clit) · Bài 13: phạm vi: đạt (c.g.c, g.c.g, ch - gn, ch - cgv, đối đỉnh, kề bù, cộng góc) · MH Bài 4: phạm vi: đạt (c.g.c, cgv - cgv, kề bù, cộng góc; vuông góc qua tam giác bằng nhau + kề bù, không dùng chiều đảo trung trực).
- Vị trí điểm "theo hình" (trạm giải tự báo): đã soát từng chỗ — phần lớn ĐỀ đã cho ("cạnh $MP$", "$MO$ kéo dài", "$MN$ kéo dài", "đoạn thẳng $AH$ cắt $BM$", "vuông góc với $BD$ tại $H$", "cạnh $EF$", "tia đối của tia $DE$") ⇒ viện `(gt)`; chỉ còn "$C$ thuộc $MN$ kéo dài (về phía $N$), theo hình" ở 11 d. Mọi chỗ "khác phía" dùng cho cộng góc đều có lí do (một điểm thuộc đoạn có đầu mút trên bờ / điểm nằm giữa). Kiểm 300 bộ ngẫu nhiên mỗi bài: mọi vị trí dùng trong lời giải (M∈AD, H∈BD, O∈AH, I∈EK, N∈EF…) luôn đúng với giả thiết đề.
- Bước (§A6c): chia Bước đúng ý khó — 11 c (3), 11 d (3), 12 d (5), 13 c (6), MH4 c (3); ý ngắn viết liền. Không sửa phạm vi chia Bước.
- Định dạng: 0 thêm (dấu nhân không xuất hiện; căn cứ trong ngoặc; kết `Vậy …`).
- Thứ tự đỉnh: kiểm đủ các cặp ($MNO/MBO$, $MNA/MBA$, $MHC/MHP$, $ANC/ABP$, $MAB/MDC$, $ABC/CDA$, $MBD/MCA$, $MEA/MEC$, $ABD/ECD$, $BMD/CND$, $AHD/EKD$, $ABM/ECN$, $AMO/ENI$, $DHO/DKI$, $DEM/NEM$, $EDI/ENI$, $MDK/MNF$) — đúng.

## Hình giải
- 4 hình `g-h2-11`, `g-h2-12`, `g-h2-13`, `g-h2-mh4` đã mở xem: đủ điểm, đúng dữ kiện ($MN<MP$ nhọn; vuông tại $A$ với $AB$ đứng, $AC$ ngang; $AB<AC$ nhọn; phân giác hai cung, $EN=ED$, $DK=NF$), ký hiệu chỉ cái đề cho (gạch bằng nhau, góc vuông, cung phân giác), không chồng chữ. Hình 11 / 12 có đoạn đi qua ba điểm thẳng hàng ($B,A,C$ / $E,M,F$) — là hình LỜI GIẢI, lời giải dùng cả $AB$, $AC$ (và $ME$, $MF$) nên nét trùng nhau là tất yếu; chấp nhận.
- Đã sửa `ve/h2.mjs` MH Bài 4: hình cũ đặt $E$ DƯỚI $D$ (trái quy chuẩn tam giác vuông: đỉnh góc vuông dưới trái, cạnh đứng đi lên) ⇒ đổi $D=(50,160)$, $E=(50,30)$, $F=(300,160)$ ($K$ xuống dưới), chỉnh hướng nhãn. Xuất lại `xuat-hinh.mjs TM7 TM7-CK1 h2` ⇒ 4 hình ✔, đã mở lại hình MH4.
- Kiểm toạ độ: `LV/tam-h2/verify.mjs` của trạm giải 110 phép, 0 FAIL; script riêng `LV/tam-h2-kiem/kiem-opus-h2.mjs` (nhập `dung*` của `ve/h2.mjs` + 300 bộ ngẫu nhiên mỗi bài, kiểm các khẳng định của lời giải SAU sửa: $NC=BP$, $\widehat{ANC}=\widehat{ABP}$, $\widehat{NAC}=\widehat{BAP}$, $B$/$C$ khác phía $NP$, $ME\parallel AB$, $MF\parallel AB$, $AO=EI$, $HO=KI$, $O$/$I$ khác phía $BC$, $K$/$N$ khác phía $DF$, các điểm thuộc đoạn…) 14147 phép, 0 FAIL.

## Cổng
- `dung-de-tu-soan.mjs --khoi 7 --buoc-3 --chi-kiem` ⇒ ✔ đạt cổng
- `khuc.mjs kiem TM7 TM7-CK1 h2` ⇒ ✔ 4 câu, phần đề y nguyên

## Chưa chắc
- Không có câu `**Chưa chắc:**` (trước và sau soát).
