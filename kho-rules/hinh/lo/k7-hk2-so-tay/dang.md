# PHẦN 4. CÁC DẠNG CÂU HỎI CHÍNH

### 4.1. Đề hỏi ba điểm thẳng hàng

##TC Bốn phương pháp
1. Cùng đường :: cùng tia phân giác, cùng đường trung trực, hoặc cùng một đường trong tam giác (trung tuyến, phân giác, đường cao)
2. Cộng góc :: hai điểm khác phía, hai góc cộng lại bằng $180^\circ$
3. Tiên đề Euclid :: hai đường thẳng cùng đi qua một điểm, cùng song song với một đường thẳng
4. Hai góc trùng nhau :: hai điểm cùng phía, hai góc bằng nhau

##CY
Nhìn hình thấy thẳng hàng chưa phải là chứng minh.

### 4.2. Thẳng hàng: Phương pháp 1 — Cùng đường

[HÌNH: lt-th1]

##TC Loại 1 — Cùng tia phân giác
$AI$ là tia phân giác của $\widehat{BAC}$
$AD$ là tia phân giác của $\widehat{BAC}$
$\Rightarrow A$, $I$, $D$ thẳng hàng

[HÌNH: lt-vd1b]

##VD Ví dụ loại 1
Cho góc nhọn $xOy$. Lấy điểm $A$ thuộc tia $Ox$, điểm $B$ thuộc tia $Oy$ sao cho $OA=OB$. Đường thẳng vuông góc với $Ox$ tại $A$ cắt đường thẳng vuông góc với $Oy$ tại $B$ ở điểm $M$. Gọi $I$ là trung điểm của $AB$. Chứng minh ba điểm $O$, $I$, $M$ thẳng hàng.
Bài giải:
Xét $\triangle OAM$ và $\triangle OBM$ có:
$\widehat{OAM}=\widehat{OBM}=90^\circ$ (gt)
$OM$ là cạnh chung
$OA=OB$ (gt)
Do đó $\triangle OAM=\triangle OBM$ (cạnh huyền – cạnh góc vuông).
Suy ra $\widehat{AOM}=\widehat{BOM}$ (hai góc tương ứng).
Mà $M$ nằm trong $\widehat{xOy}$ nên $OM$ là tia phân giác của $\widehat{xOy}$. (1)
Xét $\triangle OAI$ và $\triangle OBI$ có:
$OA=OB$ (gt)
$IA=IB$ ($I$ là trung điểm của $AB$)
$OI$ là cạnh chung
Do đó $\triangle OAI=\triangle OBI$ (c.c.c).
Suy ra $\widehat{AOI}=\widehat{BOI}$ (hai góc tương ứng).
Mà $I$ nằm giữa $A$ và $B$ nên tia $OI$ nằm giữa hai tia $Ox$ và $Oy$.
Do đó $OI$ là tia phân giác của $\widehat{xOy}$. (2)
Từ (1) và (2) suy ra hai tia $OM$ và $OI$ trùng nhau (mỗi góc chỉ có một tia phân giác).
Vậy ba điểm $O$, $I$, $M$ thẳng hàng.

[HÌNH: lt-th2]

##TC Loại 2 — Cùng đường trung trực
$AB=AC$, $IB=IC$, $DB=DC$
$\Rightarrow A$, $I$, $D$ cùng thuộc đường trung trực của $BC$
$\Rightarrow A$, $I$, $D$ thẳng hàng

[HÌNH: lt-vd2b]

##VD Ví dụ loại 2
Cho $\triangle ABC$ nhọn, cân tại $A$. Kẻ $BE\perp AC$ tại $E$, $CF\perp AB$ tại $F$. Gọi $H$ là giao điểm của $BE$ và $CF$, $M$ là trung điểm của $BC$. Chứng minh ba điểm $A$, $H$, $M$ thẳng hàng.
Bài giải:
Vì $\triangle ABC$ cân tại $A$ (gt) nên $AB=AC$ và $\widehat{ABC}=\widehat{ACB}$.
Xét $\triangle BEC$ và $\triangle CFB$ có:
$\widehat{BEC}=\widehat{CFB}=90^\circ$ (gt)
$BC$ là cạnh chung
$\widehat{ECB}=\widehat{FBC}$ (vì $\widehat{ACB}=\widehat{ABC}$)
Do đó $\triangle BEC=\triangle CFB$ (cạnh huyền – góc nhọn).
Suy ra $\widehat{EBC}=\widehat{FCB}$ (hai góc tương ứng), tức là $\widehat{HBC}=\widehat{HCB}$.
Do đó $\triangle HBC$ cân tại $H$, suy ra $HB=HC$.
Vì $AB=AC$ nên $A$ thuộc đường trung trực của $BC$. (1)
Vì $HB=HC$ nên $H$ thuộc đường trung trực của $BC$. (2)
Vì $MB=MC$ ($M$ là trung điểm của $BC$) nên $M$ thuộc đường trung trực của $BC$. (3)
Từ (1), (2) và (3) suy ra ba điểm $A$, $H$, $M$ cùng thuộc đường trung trực của $BC$.
Vậy ba điểm $A$, $H$, $M$ thẳng hàng.

##TC Loại 3 — Ba đường trong tam giác
@@ Hình | Cách làm
@@ tg-1 | Ba đường trung tuyến
Khi đề có :: giao điểm hai đường trung tuyến và trung điểm cạnh thứ ba
Viết :: $BN$, $CP$ là hai đường trung tuyến, cắt nhau tại $G$ ⇒ $G$ là trọng tâm của $\triangle ABC$ ⇒ đường trung tuyến $AM$ đi qua $G$ ⇒ $A$, $G$, $M$ thẳng hàng
Câu :: @A2.4, @A5.4, @D1.6, @F6.4, @F3.3b
@@ tg-2 | Ba đường phân giác
Khi đề có :: giao điểm hai đường phân giác và tia phân giác của góc thứ ba
Viết :: $BI$, $CI$ là hai đường phân giác ⇒ $AI$ là tia phân giác của $\widehat{BAC}$ ⇒ tia phân giác $AD$ đi qua $I$ ⇒ $A$, $I$, $D$ thẳng hàng
@@ tg-3 | Ba đường cao
Khi đề có :: giao điểm hai đường cao và chân đường vuông góc trên cạnh thứ ba
Viết :: $BE$, $CF$ là hai đường cao, cắt nhau tại $H$ ⇒ $H$ là trực tâm của $\triangle ABC$ ⇒ đường cao $AD$ đi qua $H$ ⇒ $A$, $H$, $D$ thẳng hàng
@@ tg-4 | Ba đường trung trực
Khi đề có :: giao điểm hai đường trung trực và điểm cách đều hai đầu cạnh thứ ba
Viết :: $O$ là giao điểm hai đường trung trực của $AB$ và $AC$, $MB=MC$, $KB=KC$ ⇒ $O$, $M$, $K$ cùng thuộc đường trung trực của $BC$ ⇒ $O$, $M$, $K$ thẳng hàng
@@

[HÌNH: lt-vdtt2]

##VD Ví dụ loại 3: ba đường trung tuyến
Cho $\triangle ABC$ có hai đường trung tuyến $BN$ và $CP$ cắt nhau tại $G$. Gọi $M$ là trung điểm của $BC$. Chứng minh ba điểm $A$, $G$, $M$ thẳng hàng.
Bài giải:
Xét $\triangle ABC$ có $BN$ và $CP$ là hai đường trung tuyến (gt), $BN$ cắt $CP$ tại $G$ (gt).
Suy ra $G$ là trọng tâm của $\triangle ABC$.
Vì $M$ là trung điểm của $BC$ (gt) nên $AM$ là đường trung tuyến của $\triangle ABC$.
Do đó $AM$ đi qua trọng tâm $G$ (ba đường trung tuyến cùng đi qua trọng tâm).
Vậy ba điểm $A$, $G$, $M$ thẳng hàng.

[HÌNH: lt-vdtg2]

##VD Ví dụ loại 3: ba đường phân giác
Cho $\triangle ABC$ cân tại $A$. Các tia phân giác của $\widehat{ABC}$ và $\widehat{ACB}$ cắt nhau tại $I$. Gọi $M$ là trung điểm của $BC$. Chứng minh ba điểm $A$, $I$, $M$ thẳng hàng.
Bài giải:
Xét $\triangle ABC$ có $BI$ và $CI$ là hai đường phân giác (gt), cắt nhau tại $I$.
Suy ra $AI$ là tia phân giác của $\widehat{BAC}$ (ba đường phân giác cùng đi qua một điểm). (1)
Vì $\triangle ABC$ cân tại $A$ có $AM$ là đường trung tuyến ($M$ là trung điểm của $BC$) nên $AM$ là tia phân giác của $\widehat{BAC}$. (2)
Từ (1) và (2) suy ra hai tia $AI$ và $AM$ trùng nhau (mỗi góc chỉ có một tia phân giác).
Vậy ba điểm $A$, $I$, $M$ thẳng hàng.

[HÌNH: lt-vdtg3]

##VD Ví dụ loại 3: ba đường cao
Cho $\triangle ABC$ nhọn có hai đường cao $BE$ và $CF$ cắt nhau tại $H$. Kẻ $HD\perp BC$ tại $D$. Chứng minh ba điểm $A$, $H$, $D$ thẳng hàng.
Bài giải:
Xét $\triangle ABC$ có $BE$ và $CF$ là hai đường cao (gt), $BE$ cắt $CF$ tại $H$ (gt).
Suy ra $H$ là trực tâm của $\triangle ABC$.
Do đó $AH\perp BC$ (ba đường cao cùng đi qua trực tâm).
Mà $HD\perp BC$ (gt) và qua $H$ chỉ có một đường thẳng vuông góc với $BC$ nên hai đường thẳng $AH$ và $HD$ trùng nhau.
Vậy ba điểm $A$, $H$, $D$ thẳng hàng.

[HÌNH: lt-vdtg4]

##VD Ví dụ loại 3: ba đường trung trực
Cho $\triangle ABC$ nhọn, các đường trung trực của $AB$ và $AC$ cắt nhau tại $O$. Gọi $M$ là trung điểm của $BC$. Vẽ $\triangle KBC$ cân tại $K$ sao cho $A$ và $K$ nằm khác phía đối với đường thẳng $BC$. Chứng minh ba điểm $O$, $M$, $K$ thẳng hàng.
Bài giải:
Vì $O$ là giao điểm hai đường trung trực của $AB$ và $AC$ (gt) nên $O$ thuộc đường trung trực của $BC$ (ba đường trung trực cùng đi qua một điểm). (1)
Vì $MB=MC$ ($M$ là trung điểm của $BC$) nên $M$ thuộc đường trung trực của $BC$. (2)
Vì $KB=KC$ ($\triangle KBC$ cân tại $K$) nên $K$ thuộc đường trung trực của $BC$. (3)
Từ (1), (2) và (3) suy ra ba điểm $O$, $M$, $K$ cùng thuộc đường trung trực của $BC$.
Vậy ba điểm $O$, $M$, $K$ thẳng hàng.

##NX Bài tập áp dụng
Loại 1: câu @C3.3.
Loại 2: câu @A1.6, @A4.4, @A6.5, @A7.5, @A7.6, @B2.4, @B4.4, @B6.4, @C2.4.

### 4.3. Thẳng hàng: Phương pháp 2 — Cộng góc

[HÌNH: lt-th3]

##TC Bốn dòng chính
$\widehat{AMB}=\widehat{CMD}$ :: phải chứng minh
$\widehat{AMB}+\widehat{AMC}=180^\circ$ :: kề bù
$\Rightarrow\widehat{CMD}+\widehat{AMC}=180^\circ$ :: thay góc bằng nhau
$\Rightarrow A$, $M$, $D$ thẳng hàng :: $A$ và $D$ khác phía đối với $BC$

[HÌNH: lt-th3s]

##CY Dễ sai
Quên ghi "khác phía" :: cùng phía như hình bên thì không thẳng hàng
Ghi $\widehat{AMB}=\widehat{CMD}$ vì đối đỉnh :: chưa biết thẳng hàng thì chưa có đối đỉnh

[HÌNH: lt-vd3]

##VD Ví dụ
Cho $\triangle ABC$, $M$ là trung điểm của $BC$. Qua $C$ vẽ đường thẳng song song với $AB$. Trên đường thẳng đó lấy điểm $D$ sao cho $CD=AB$, $A$ và $D$ nằm khác phía đối với đường thẳng $BC$. Chứng minh ba điểm $A$, $M$, $D$ thẳng hàng.
Bài giải:
Vì $AB\parallel CD$ (gt) nên $\widehat{ABM}=\widehat{DCM}$ (hai góc so le trong).
Xét $\triangle ABM$ và $\triangle DCM$ có:
$AB=DC$ (gt)
$\widehat{ABM}=\widehat{DCM}$ (chứng minh trên)
$MB=MC$ ($M$ là trung điểm của $BC$)
Do đó $\triangle ABM=\triangle DCM$ (c.g.c).
Suy ra $\widehat{AMB}=\widehat{DMC}$ (hai góc tương ứng).
Vì $M$ nằm giữa $B$ và $C$ nên $\widehat{AMB}+\widehat{AMC}=180^\circ$ (hai góc kề bù).
Suy ra $\widehat{DMC}+\widehat{AMC}=180^\circ$.
Vì $A$ và $D$ nằm khác phía đối với đường thẳng $BC$ (gt) nên tia $MC$ nằm giữa hai tia $MA$ và $MD$.
Do đó $\widehat{AMD}=\widehat{AMC}+\widehat{DMC}=180^\circ$.
Vậy ba điểm $A$, $M$, $D$ thẳng hàng.

##NX Bài tập áp dụng
Câu @A5.2, @B2.5, @C1.6.

### 4.4. Thẳng hàng: Phương pháp 3 — Dùng tiên đề Euclid

[HÌNH: lt-th4]

##TC Tiên đề Euclid
Qua $A$ chỉ có một đường thẳng song song với $BC$.
$AD\parallel BC$, $AE\parallel BC$ :: $\Rightarrow D$, $A$, $E$ thẳng hàng
$AD$, $AE$ cùng vuông góc với một đường thẳng :: $\Rightarrow D$, $A$, $E$ thẳng hàng

[HÌNH: lt-vd4]

##VD Ví dụ
Cho $\triangle ABC$. Gọi $M$ là trung điểm của $AB$, $N$ là trung điểm của $AC$. Lấy điểm $D$ sao cho $M$ là trung điểm của $CD$, lấy điểm $E$ sao cho $N$ là trung điểm của $BE$. Chứng minh ba điểm $D$, $A$, $E$ thẳng hàng.
Bài giải:
Xét $\triangle AMD$ và $\triangle BMC$ có:
$MA=MB$ ($M$ là trung điểm của $AB$)
$\widehat{AMD}=\widehat{BMC}$ (hai góc đối đỉnh)
$MD=MC$ ($M$ là trung điểm của $CD$)
Do đó $\triangle AMD=\triangle BMC$ (c.g.c).
Suy ra $\widehat{ADM}=\widehat{BCM}$ (hai góc tương ứng).
Mà hai góc này ở vị trí so le trong nên $AD\parallel BC$. (1)
Xét $\triangle ANE$ và $\triangle CNB$ có:
$NA=NC$ ($N$ là trung điểm của $AC$)
$\widehat{ANE}=\widehat{CNB}$ (hai góc đối đỉnh)
$NE=NB$ ($N$ là trung điểm của $BE$)
Do đó $\triangle ANE=\triangle CNB$ (c.g.c).
Suy ra $\widehat{AEN}=\widehat{CBN}$ (hai góc tương ứng).
Mà hai góc này ở vị trí so le trong nên $AE\parallel BC$. (2)
Từ (1) và (2), qua $A$ có $AD\parallel BC$ và $AE\parallel BC$ nên theo tiên đề Euclid, hai đường thẳng $AD$ và $AE$ trùng nhau.
Vậy ba điểm $D$, $A$, $E$ thẳng hàng.

##NX Bài tập áp dụng
Câu @F2.2.

### 4.5. Thẳng hàng: Phương pháp 4 — Hai góc trùng nhau

[HÌNH: lt-th6]

##TC Ba dòng chính
$\widehat{ABM}=\widehat{ABN}$ :: phải chứng minh
$\Rightarrow$ tia $BM$ trùng tia $BN$ :: $M$ và $N$ cùng phía đối với $AB$
$\Rightarrow B$, $M$, $N$ thẳng hàng

[HÌNH: lt-th6s]

##CY Dễ sai
Quên ghi "cùng phía" :: khác phía như hình bên thì không thẳng hàng

[HÌNH: lt-vd6]

##VD Ví dụ
Cho $\triangle ABC$ vuông tại $A$ có $\widehat{ACB}=30^\circ$. Vẽ tam giác đều $ABE$ sao cho $E$ và $C$ nằm cùng phía đối với đường thẳng $AB$. Chứng minh ba điểm $B$, $E$, $C$ thẳng hàng.
Bài giải:
Vì $\triangle ABC$ vuông tại $A$ (gt) nên $\widehat{ABC}+\widehat{ACB}=90^\circ$.
Suy ra $\widehat{ABC}=90^\circ-30^\circ=60^\circ$. (1)
Vì $\triangle ABE$ đều (gt) nên $\widehat{ABE}=60^\circ$. (2)
Từ (1) và (2) suy ra $\widehat{ABC}=\widehat{ABE}$.
Mà $C$ và $E$ nằm cùng phía đối với đường thẳng $AB$ (gt) nên hai tia $BC$ và $BE$ trùng nhau.
Vậy ba điểm $B$, $E$, $C$ thẳng hàng.

### 4.6. Đề hỏi hai đường thẳng song song

##TC Ba cách chứng minh
@@ Hình | Cách làm
@@ so-1 | Cách 1. Hai góc so le trong hoặc đồng vị bằng nhau
Khi đề có :: hai tam giác bằng nhau
Viết :: $\widehat{ABC}=\widehat{BCD}$ (so le trong) ⇒ $AB\parallel CD$
Câu :: @A2.5, @A3.3, @A5.1, @A5.3, @B3.4, @F1.1, @F1.7, @F5.2, @F6.3, @F2.1, @F2.3a
@@ so-2 | Cách 2. Cùng vuông góc với một đường thẳng
Khi đề có :: nhiều đường vuông góc
Viết :: $AB\perp EF$, $CD\perp EF$ ⇒ $AB\parallel CD$
Câu :: @A1.4, @A1.5, @A1.7a, @A5.6, @B3.1, @B5.1, @C1.5, @E1.4, @E2.3a, @F4.1
@@ so-3 | Cách 3. Hai tam giác cân chung đỉnh (Bổ đề 1)
Khi đề có :: $AB=AC$ và $AD=AE$
Viết :: $\widehat{ADE}=\widehat{ABC}=\dfrac{180^\circ-\widehat{A}}{2}$ (đồng vị) ⇒ $DE\parallel BC$
Câu :: @A4.3, @A6.2, @A7.4, @B2.3, @D2.1, @D2.3, @G2.4
@@

### 4.7. Đề hỏi hai đường thẳng vuông góc

##TC Tám cách chứng minh
@@ Hình | Cách làm
@@ vg-1 | Cách 1. Hai góc kề bù bằng nhau
Khi đề có :: hai tam giác bằng nhau có chung cạnh $AM$
Viết :: $\widehat{AMB}=\widehat{AMC}$, $\widehat{AMB}+\widehat{AMC}=180^\circ$ ⇒ $\widehat{AMB}=90^\circ$ ⇒ $AM\perp BC$
Câu :: @A1.1, @A8.4
@@ vg-2 | Cách 2. Tam giác cân (Bổ đề 3)
Khi đề có :: tam giác cân và đường trung tuyến hoặc phân giác kẻ từ đỉnh
Viết :: $AB=AC$, $MB=MC$ ⇒ $AM\perp BC$
Câu :: @A6.4, @I2.1
@@ vg-3 | Cách 3. Đường trung trực (Bổ đề 2)
Khi đề có :: hai điểm cùng cách đều hai đầu một đoạn thẳng
Viết :: $MA=MB$, $NA=NB$ ⇒ $MN$ là đường trung trực của $AB$ ⇒ $MN\perp AB$
Câu :: @A4.4, @B2.4
@@ vg-4 | Cách 4. Song song với một đường vuông góc
Khi đề có :: hai đường thẳng song song
Viết :: $AB\parallel CD$, $AB\perp EF$ ⇒ $CD\perp EF$
Câu :: @A3.3, @F6.1
@@ vg-5 | Cách 5. Trực tâm
Khi đề có :: một tam giác có sẵn hai đường cao
Viết :: $BE\perp AC$, $CF\perp AB$, $BE$ cắt $CF$ tại $H$ ⇒ $H$ là trực tâm của $\triangle ABC$ ⇒ $AH\perp BC$
Câu :: @G2.1
@@ vg-6 | Cách 6. Tổng ba góc của một tam giác
Khi đề có :: các góc phụ nhau
Viết :: $\widehat{B}+\widehat{C}=90^\circ$ ⇒ $\widehat{A}=90^\circ$ ⇒ $AB\perp AC$
Câu :: @A1.7a, @B5.4, @I1.2, @I1.3
@@ vg-7 | Cách 7. Bằng một tam giác vuông
Khi đề có :: một góc vuông và hai tam giác bằng nhau
Viết :: $\triangle MAB=\triangle MCD$, $\widehat{MAB}=90^\circ$ ⇒ $\widehat{MCD}=90^\circ$ ⇒ $CD\perp AC$
Câu :: @E2.2, @F4.1
@@ vg-8 | Cách 8. Trung tuyến bằng nửa cạnh (Bổ đề 6)
Khi đề có :: $M$ cách đều cả ba đỉnh
Viết :: $MA=MB=MC$, $M$ thuộc $BC$ ⇒ $\widehat{BAC}=90^\circ$ ⇒ $AB\perp AC$
Câu :: @A5.6
@@

[HÌNH: lt-vdcao]

##VD Ví dụ cách 5: dùng trực tâm
Cho $\triangle ABC$ nhọn có hai đường cao $BE$ và $CF$ cắt nhau tại $H$. Chứng minh $AH\perp BC$.
Bài giải:
Xét $\triangle ABC$ có $BE$ và $CF$ là hai đường cao (gt), $BE$ cắt $CF$ tại $H$ (gt).
Suy ra $H$ là trực tâm của $\triangle ABC$.
Do đó đường thẳng $AH$ chứa đường cao kẻ từ $A$ của $\triangle ABC$ (ba đường cao cùng đi qua trực tâm).
Vậy $AH\perp BC$.

### 4.8. Đề hỏi tam giác cân, tam giác đều

##TC Ba cách chứng minh
@@ Hình | Cách làm
@@ ca-1 | Cách 1. Hai góc bằng nhau
Khi đề có :: tam giác cân khác, tia phân giác, góc phụ nhau
Viết :: $\widehat{B}=\widehat{C}$ ⇒ $\triangle ABC$ cân tại $A$
Câu :: @A1.7b, @A2.3, @A4.2, @A6.3, @B4.2
@@ ca-2 | Cách 2. Hai cạnh bằng nhau
Khi đề có :: hai tam giác bằng nhau
Viết :: $AB=AC$ ⇒ $\triangle ABC$ cân tại $A$
Câu :: @A6.1, @A6.6, @A7.1, @D1.1, @E2.1
@@ ca-3 | Cách 3. Tam giác đều: cân và có một góc 60°
Khi đề có :: góc $60^\circ$ hoặc góc $30^\circ$
Viết :: $AB=AC$, $\widehat{B}=60^\circ$ ⇒ $\triangle ABC$ đều
Câu :: @B4.1, @B4.4, @E1.6
@@

### 4.9. Đề hỏi đường trung trực, tia phân giác

##TC Đường trung trực
@@ Hình | Cách làm
@@ tt-1 | Cách 1. Hai điểm cách đều hai đầu (Bổ đề 2)
Khi đề có :: hai cặp đoạn bằng nhau
Viết :: $MA=MB$, $NA=NB$ ⇒ $MN$ là đường trung trực của $AB$
Câu :: @A1.3, @A1.5, @A1.9, @A6.4, @B1.2, @B6.1, @C1.2, @C1.5, @C2.2, @G2.3
@@ tt-2 | Cách 2. Vuông góc tại trung điểm
Khi đề có :: sẵn góc vuông
Viết :: $MI\perp AB$, $IA=IB$ ⇒ $MI$ là đường trung trực của $AB$
Câu :: @E2.1
@@

##TC Tia phân giác
@@ Hình | Cách làm
@@ pg-1 | Cách 1. Hai góc bằng nhau
Khi đề có :: hai tam giác bằng nhau
Viết :: $\widehat{xOM}=\widehat{yOM}$, $M$ nằm trong $\widehat{xOy}$ ⇒ $OM$ là tia phân giác của $\widehat{xOy}$
Câu :: @A1.1, @A6.4, @D1.1, @E1.3
@@ pg-2 | Cách 2. Tam giác cân (Bổ đề 3)
Khi đề có :: tam giác cân và đường trung tuyến hoặc đường cao kẻ từ đỉnh
Viết :: $AB=AC$, $MB=MC$ ⇒ $AM$ là tia phân giác của $\widehat{BAC}$
Câu :: @A4.4, @A7.2
@@ pg-3 | Cách 3. Cách đều hai cạnh (Bổ đề 4)
Khi đề có :: hai đường vuông góc với hai cạnh của góc
Viết :: $MA\perp Ox$, $MB\perp Oy$, $MA=MB$ ⇒ $OM$ là tia phân giác của $\widehat{xOy}$
Câu :: @C3.1
@@ pg-4 | Cách 4. Giao điểm hai đường phân giác
Khi đề có :: hai đường phân giác của một tam giác
Viết :: $BI$, $CI$ là hai đường phân giác của $\triangle ABC$ ⇒ $AI$ là tia phân giác của $\widehat{BAC}$
@@

### 4.10. Đề hỏi trung điểm của đoạn thẳng

##TC Bốn cách chứng minh
@@ Hình | Cách làm
@@ td-1 | Cách 1. Hai tam giác bằng nhau
Khi đề có :: hai đoạn cắt nhau tại $M$, hai đường song song
Viết :: $\triangle MAC=\triangle MBD$ ⇒ $MA=MB$, $M$ nằm giữa $A$ và $B$ ⇒ $M$ là trung điểm của $AB$
Câu :: @A5.5, @B5.2b, @F1.4, @F5.3, @F3.2, @A8.2, @C3.2, @I1.4
@@ td-2 | Cách 2. Cùng bằng đoạn thứ ba
Khi đề có :: hai tam giác cân chung cạnh $MC$
Viết :: $MA=MC$, $MB=MC$ ⇒ $MA=MB$, $M$ nằm giữa $A$ và $B$ ⇒ $M$ là trung điểm của $AB$
Câu :: @A2.3, @A2.5, @B5.2a, @E1.6, @F4.5, @F2.2, @I3.2
@@ td-3 | Cách 3. Tam giác cân (Bổ đề 3)
Khi đề có :: tam giác cân và đường cao hoặc phân giác kẻ từ đỉnh
Viết :: $AB=AC$, $AM\perp BC$ ⇒ $M$ là trung điểm của $BC$
Câu :: @A3.1, @B4.2, @F6.3
@@ td-4 | Cách 4. Đường thẳng đi qua trọng tâm
Khi đề có :: trọng tâm
Viết :: $G$ là trọng tâm của $\triangle ABC$, $AG$ cắt $BC$ tại $M$ ⇒ $M$ là trung điểm của $BC$
Câu :: @A3.4
@@

### 4.11. Đề hỏi trọng tâm, ba đường thẳng đồng quy

##TC Trọng tâm
@@ Hình | Cách làm
@@ gt-1 | Cách 1. Giao điểm của hai đường trung tuyến
Khi đề có :: hai trung điểm của hai cạnh
Viết :: $AM$, $BN$ là hai đường trung tuyến, cắt nhau tại $G$ ⇒ $G$ là trọng tâm của $\triangle ABC$
Câu :: @A2.4, @A3.1, @A3.4, @D1.3, @F6.4
@@ gt-2 | Cách 2. Chia đường trung tuyến theo tỉ số
Khi đề có :: $\dfrac{2}{3}$, $\dfrac{1}{3}$, gấp đôi, gấp ba
Viết :: $AM$ là đường trung tuyến, $G$ thuộc $AM$, $AG=\dfrac{2}{3}AM$ ⇒ $G$ là trọng tâm của $\triangle ABC$
Câu :: @A5.4, @C1.7a, @F3.3a
@@

##TC Ba đường thẳng đồng quy
@@ Hình | Cách làm
@@ dq-1 | Cách 1. Ba đường trung tuyến của một tam giác
Khi đề có :: nhiều trung điểm
Viết :: $AM$, $BN$, $CP$ là ba đường trung tuyến của $\triangle ABC$ ⇒ $AM$, $BN$, $CP$ đồng quy
Câu :: @B5.3, @F2.3b
@@ dq-2 | Cách 2. Ba đường cao của một tam giác
Khi đề có :: nhiều đường vuông góc
Viết :: $AD$, $BE$, $CF$ là ba đường cao của $\triangle ABC$ ⇒ $AD$, $BE$, $CF$ đồng quy
Câu :: @G1.4, @G2.5
@@ dq-3 | Cách 3. Ba đường phân giác của một tam giác
Khi đề có :: nhiều cặp góc bằng nhau
Viết :: $AD$, $BE$, $CF$ là ba đường phân giác của $\triangle ABC$ ⇒ $AD$, $BE$, $CF$ đồng quy
@@ dq-4 | Cách 4. Ba đường trung trực của một tam giác
Khi đề có :: đường vuông góc tại trung điểm của ba cạnh
Viết :: $a$, $b$, $c$ là ba đường trung trực của $BC$, $CA$, $AB$ ⇒ $a$, $b$, $c$ đồng quy
@@

### 4.12. Đề hỏi so sánh, chứng minh bất đẳng thức

##TC Sáu cách làm
@@ Hình | Cách làm
@@ sh-1 | Cách 1. Hai cạnh, hai góc của cùng một tam giác
Khi đề có :: góc tù, góc ngoài, hai góc đã so sánh được
Viết :: $\widehat{B}>\widehat{C}$ ⇒ $AC>AB$, và ngược lại
Câu :: @B1.4, @B5.1, @C1.3, @E1.5, @F1.3, @F4.3
@@ sh-2 | Cách 2. Cạnh huyền lớn nhất, đường vuông góc ngắn nhất
Khi đề có :: tam giác vuông, đường vuông góc
Viết :: $\widehat{A}=90^\circ$ ⇒ $BC>AB$, $BC>AC$
Câu :: @A1.8, @B1.4, @E2.4
@@ sh-3 | Cách 3. Thay một đoạn bằng đoạn khác bằng nó
Khi đề có :: hai đoạn không cùng một tam giác
Viết :: $AD=DE$, $DE<DC$ ⇒ $AD<DC$
Câu :: @B1.3, @B2.6, @B4.3, @B6.2, @D2.4
@@ sh-4 | Cách 4. So sánh hai hình chiếu
Khi đề có :: hai đường xiên kẻ từ một điểm
Viết :: $AH\perp BC$, $HB<HC$ ⇒ $AB<AC$
Câu :: @A1.10
@@ sh-5 | Cách 5. Bất đẳng thức tam giác
Khi đề có :: tổng hoặc hiệu hai đoạn
Viết :: $AB+AC>BC$, $AC-AB<BC$
Câu :: @B2.8, @C1.8, @D1.2
@@ sh-6 | Cách 6. Kéo dài đường trung tuyến (Bổ đề 5)
Khi đề có :: tổng hai cạnh so với $2AM$
Viết :: $MD=MA$ ⇒ $CD=AB$, $AD=2AM$ ⇒ $AB+AC=CD+AC>AD=2AM$
Câu :: @A2.6, @F1.2, @F4.2
@@

[HÌNH: lt-vdgc3]

##VD Ví dụ cách 3: hai đoạn thẳng không cùng một tam giác
Cho $\triangle ABC$ vuông tại $A$. Tia phân giác của $\widehat{ABC}$ cắt $AC$ tại $D$. Kẻ $DE\perp BC$ tại $E$. So sánh $AD$ và $DC$.
Bài giải:
Xét $\triangle ABD$ và $\triangle EBD$ có:
$\widehat{BAD}=\widehat{BED}=90^\circ$ (gt)
$BD$ là cạnh chung
$\widehat{ABD}=\widehat{EBD}$ ($BD$ là tia phân giác của $\widehat{ABC}$)
Do đó $\triangle ABD=\triangle EBD$ (cạnh huyền – góc nhọn).
Suy ra $AD=ED$ (hai cạnh tương ứng). (1)
Xét $\triangle DEC$ vuông tại $E$ có $DC$ là cạnh huyền nên $ED<DC$ (cạnh huyền là cạnh lớn nhất). (2)
Từ (1) và (2) suy ra $AD<DC$.
Vậy $AD<DC$.

[HÌNH: lt-vdba2]

##VD Ví dụ cách 5: tổng độ dài hai đoạn thẳng
Cho điểm $M$ nằm trong $\triangle ABC$. Chứng minh $MB+MC<AB+AC$.
Bài giải:
Gọi $I$ là giao điểm của đường thẳng $BM$ và cạnh $AC$. Vì $M$ nằm trong $\triangle ABC$ nên $M$ nằm giữa $B$ và $I$.
Xét $\triangle MIC$ có $MC<MI+IC$ (bất đẳng thức tam giác).
Cộng $MB$ vào hai vế: $MB+MC<MB+MI+IC$.
Mà $MB+MI=IB$ nên $MB+MC<IB+IC$. (1)
Xét $\triangle ABI$ có $IB<AB+AI$ (bất đẳng thức tam giác).
Cộng $IC$ vào hai vế: $IB+IC<AB+AI+IC$.
Mà $AI+IC=AC$ nên $IB+IC<AB+AC$. (2)
Từ (1) và (2) suy ra $MB+MC<AB+AC$.
Vậy $MB+MC<AB+AC$.
