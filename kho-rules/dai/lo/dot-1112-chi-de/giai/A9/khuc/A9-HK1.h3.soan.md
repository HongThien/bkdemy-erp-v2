luat: 975b088c1fd8
# ĐỀ | Đề cương ôn tập học kì I Toán 9 năm học 2026–2027 — ALPHA School (bản phát cho học sinh)
nam: 2026
bo_sach: KNTT
kieu: de_cuong

## PHẦN 5 | II. Tự luận — HÌNH HỌC | tu_luan

### Bài 26 | kho=hinh_hoc | loai=tu_luan | dap_an=—
**Đề:** Cho nửa đường tròn $(O)$ đường kính $AB$; Vẽ dây cung $AC$. Kẻ tiếp tuyến $Ax$. Phân giác $\widehat{CAx}$ cắt đường tròn tại $E$ và cắt $BC$ kéo dài tại $D$. Gọi $I$ là giao điểm của $AC$ và $BE$
a) Chứng minh bốn điểm $D$, $E$, $I$, $C$ cùng thuộc một đường tròn
b) Chứng minh $\triangle ABD$ cân và $OE\parallel BD$
c) Chứng minh $DI\perp AB$
d) Khi $C$ di chuyển trên $(O)$ thì $D$ chạy trên đường nào?
**Hình giải:** g-h3-b26.png
**Ghi chú:** Hiểu tia tiếp tuyến $Ax$ nằm cùng phía với nửa đường tròn đối với $AB$, $C$ khác $A$, $B$. Ý d: $D$ chạy trên cung $AF$ của đường tròn $(B;BA)$ ($BF\perp AB$, $F$ cùng phía nửa đường tròn), không kể $A$, $F$ — lời giải làm phần thuận + giới hạn, không làm phần đảo; đã kiểm bằng toạ độ.
**Phần 2. Trình bày**
a)
Xét $\triangle ABC$ có $CO$ là đường trung tuyến
và $CO=\dfrac{AB}{2}$ (bán kính)
nên $\triangle ABC$ vuông tại $C$ (đảo của định lí trung tuyến ứng với cạnh huyền).
Suy ra $AC\perp BC$.
Mà $I\in AC$, $D\in BC$ nên $\widehat{ICD}=90^\circ$.
Xét $\triangle ABE$ có $EO$ là đường trung tuyến
và $EO=\dfrac{AB}{2}$ (bán kính)
nên $\triangle ABE$ vuông tại $E$, suy ra $BE\perp AE$.
Mà $I\in BE$, $D\in AE$ nên $\widehat{IED}=90^\circ$.
Gọi $M$ là trung điểm của $ID$.
Xét $\triangle ICD$ vuông tại $C$ có $CM$ là đường trung tuyến ứng với cạnh huyền $ID$
nên $MC=\dfrac{ID}{2}=MI=MD$. (1)
Xét $\triangle IED$ vuông tại $E$ có $EM$ là đường trung tuyến ứng với cạnh huyền $ID$
nên $ME=\dfrac{ID}{2}=MI=MD$. (2)
Từ (1) và (2) suy ra $MD=MI=MC=ME=\dfrac{ID}{2}$.
Vậy $D$, $E$, $I$, $C$ cùng thuộc đường tròn tâm $M$, bán kính $\dfrac{ID}{2}$.
b)
Bước 1: $\widehat{BAD}=45^\circ+\dfrac12\widehat{BAC}$
Vì $Ax$ là tiếp tuyến của $(O)$ tại $A$ nên $Ax\perp AB$, suy ra $\widehat{BAx}=90^\circ$.
Tia $AC$ nằm giữa hai tia $AB$, $Ax$ nên $\widehat{CAx}=90^\circ-\widehat{BAC}$.
Vì $AD$ là tia phân giác của $\widehat{CAx}$
nên $\widehat{CAD}=\dfrac12\widehat{CAx}=45^\circ-\dfrac12\widehat{BAC}$.
Tia $AC$ nằm giữa hai tia $AB$, $AD$
nên $\widehat{BAD}=\widehat{BAC}+\widehat{CAD}=45^\circ+\dfrac12\widehat{BAC}$.
Bước 2: $\triangle ABD$ cân tại $B$
Có $\triangle ABC$ vuông tại $C$ (câu a)
nên $\widehat{ABC}=90^\circ-\widehat{BAC}$.
Mà $D$ thuộc tia $BC$ nên $\widehat{ABD}=\widehat{ABC}=90^\circ-\widehat{BAC}$.
Xét $\triangle ABD$ có $\widehat{ADB}=180^\circ-\widehat{BAD}-\widehat{ABD}$ (tổng ba góc của tam giác)
$=180^\circ-\left(45^\circ+\dfrac12\widehat{BAC}\right)-\left(90^\circ-\widehat{BAC}\right)$
$=45^\circ+\dfrac12\widehat{BAC}$.
Suy ra $\widehat{ADB}=\widehat{BAD}$
nên $\triangle ABD$ cân tại $B$.
Bước 3: $OE\parallel BD$
Xét $\triangle OAE$ có $OA=OE$ (bán kính) nên cân tại $O$
suy ra $\widehat{OEA}=\widehat{OAE}$.
Mà $\widehat{OAE}=\widehat{BAD}$ ($O\in AB$, $E\in AD$)
và $\widehat{BAD}=\widehat{BDA}$ (Bước 2)
nên $\widehat{OEA}=\widehat{BDA}$.
Hai góc này ở vị trí đồng vị
(cát tuyến $AD$; $O$, $B$ nằm cùng phía đối với $AD$)
nên $OE\parallel BD$.
Vậy $\triangle ABD$ cân tại $B$ và $OE\parallel BD$.
c)
Xét $\triangle ABD$ có:
$AC\perp BC$ (câu a) và $C\in BD$ nên $AC\perp BD$,
suy ra $AC$ là đường cao ứng với cạnh $BD$.
$BE\perp AE$ (câu a) và $E\in AD$ nên $BE\perp AD$,
suy ra $BE$ là đường cao ứng với cạnh $AD$.
Hai đường cao $AC$ và $BE$ cắt nhau tại $I$
nên $I$ là trực tâm của $\triangle ABD$ (ba đường cao đồng quy).
Suy ra $DI$ là đường cao thứ ba, tức là $DI\perp AB$.
Vậy $DI\perp AB$.
d)
Bước 1: $D$ thuộc đường tròn $(B;BA)$
Có $BD=BA$ (câu b).
Mà $B$, $A$ cố định nên $BA$ không đổi.
Do đó $D$ luôn cách điểm cố định $B$ một khoảng không đổi bằng $BA$,
tức là $D$ thuộc đường tròn tâm $B$, bán kính $BA$.
Bước 2: $D$ chạy trên cung $AF$ của đường tròn $(B;BA)$
Gọi $F$ là điểm thuộc đường tròn $(B;BA)$ sao cho $BF\perp AB$
và $F$ nằm cùng phía với nửa đường tròn $(O)$ đối với $AB$.
Vì tia $AD$ nằm giữa hai tia $AB$, $Ax$ (câu b)
nên $D$ nằm cùng phía với nửa đường tròn $(O)$ đối với $AB$.
Có $\widehat{ABD}=\widehat{ABC}$ ($D$ thuộc tia $BC$)
và $0^\circ<\widehat{ABC}<90^\circ$ ($\triangle ABC$ vuông tại $C$)
nên $0^\circ<\widehat{ABD}<90^\circ$.
Do đó $D$ thuộc cung $AF$ của đường tròn $(B;BA)$, khác $A$ và $F$.
Khi $C$ dần tới $B$ thì $\widehat{ABD}$ dần tới $0^\circ$, $D$ dần tới $A$.
Khi $C$ dần tới $A$ thì $\widehat{ABD}$ dần tới $90^\circ$, $D$ dần tới $F$.
Vậy khi $C$ di chuyển trên nửa đường tròn $(O)$ thì $D$ chạy trên cung $AF$ của đường tròn tâm $B$, bán kính $BA$ (không kể hai điểm $A$, $F$).

### Bài 27 | kho=hinh_hoc | loai=tu_luan | dap_an=—
**Đề:** Cho $\triangle ABC$ đều nội tiếp đường tròn $(O)$. Trên cung $BC$ không chứa điểm $A$ lấy điểm $P$ ($P$ khác $B$, $P$ khác $C$). Các đoạn $PA$ và $BC$ cắt nhau tại $Q$
a) Tính số đo góc $\widehat{APB}$ ?
b) Lấy điểm $D$ trên đoạn $PA$ sao cho $PD=PB$. Chứng minh $\triangle PDB$ đều.
c) Chứng minh $\triangle BPC=\triangle BDA$. Từ đó chứng minh $PA=PB+PC$.
d) Chứng minh $\dfrac{1}{PQ}=\dfrac{1}{PB}+\dfrac{1}{PC}$.
**Hình giải:** g-h3-b27.png
**Ghi chú:** Không dùng góc nội tiếp, tứ giác nội tiếp (kiến thức học kì II): ý a chứng minh $QA\cdot QP=QB\cdot QC$ bằng định lí Pythagore rồi dùng tam giác đồng dạng; ý c, d dùng lại các cặp tam giác đồng dạng đó. Theo đề, $D$ thuộc đoạn $PA$ và $D\ne A$ (vì $\triangle BDA$ tồn tại).
**Phần 2. Trình bày**
a)
Bước 1: $QB\cdot QC=R^2-OQ^2$
Gọi $R$ là bán kính của $(O)$, $H$ là trung điểm của $BC$.
Xét $\triangle OBC$ có $OB=OC$ (bán kính) nên cân tại $O$,
có $OH$ là đường trung tuyến nên cũng là đường cao,
suy ra $OH\perp BC$.
Vì $Q$ thuộc đoạn $BC$ nên $Q$ thuộc đoạn $HB$ hoặc đoạn $HC$;
giả sử $Q$ thuộc đoạn $HC$ (trường hợp còn lại làm tương tự).
Khi đó $QB=HB+HQ$ và $QC=HC-HQ=HB-HQ$.
Suy ra $QB\cdot QC=(HB+HQ)(HB-HQ)=HB^2-HQ^2$.
Xét $\triangle OHB$ vuông tại $H$ có $HB^2=OB^2-OH^2$ (định lí Pythagore).
Xét $\triangle OHQ$ vuông tại $H$ có $HQ^2=OQ^2-OH^2$ (định lí Pythagore).
Do đó $QB\cdot QC=OB^2-OQ^2=R^2-OQ^2$.
Bước 2: $QA\cdot QP=R^2-OQ^2$
Gọi $K$ là trung điểm của $AP$.
Xét $\triangle OAP$ có $OA=OP$ (bán kính) nên cân tại $O$,
có $OK$ là đường trung tuyến nên cũng là đường cao,
suy ra $OK\perp AP$.
Vì $Q$ thuộc đoạn $AP$ nên làm như Bước 1 ta có
$QA\cdot QP=KA^2-KQ^2$
$=(OA^2-OK^2)-(OQ^2-OK^2)$ (định lí Pythagore)
$=R^2-OQ^2$.
Bước 3: $\triangle AQC\backsim\triangle BQP$
Từ Bước 1 và Bước 2 suy ra $QA\cdot QP=QB\cdot QC$
nên $\dfrac{QA}{QB}=\dfrac{QC}{QP}$.
Xét $\triangle AQC$ và $\triangle BQP$ có:
$\dfrac{QA}{QB}=\dfrac{QC}{QP}$ (cmt);
$\widehat{AQC}=\widehat{BQP}$ (hai góc đối đỉnh).
Do đó $\triangle AQC\backsim\triangle BQP$ (c.g.c).
Bước 4: $\widehat{APB}=60^\circ$
Từ $\triangle AQC\backsim\triangle BQP$ suy ra $\widehat{QPB}=\widehat{QCA}$ (hai góc tương ứng).
Vì $Q$ thuộc đoạn $CB$ nên $\widehat{QCA}=\widehat{BCA}=60^\circ$ ($\triangle ABC$ đều).
Vì $Q$ thuộc đoạn $PA$ nên $\widehat{APB}=\widehat{QPB}$.
Vậy $\widehat{APB}=60^\circ$.
b)
Vì $D$ thuộc đoạn $PA$ nên $\widehat{BPD}=\widehat{BPA}=60^\circ$ (câu a).
Xét $\triangle PDB$ có $PD=PB$ (gt)
nên $\triangle PDB$ cân tại $P$.
Mà $\widehat{BPD}=60^\circ$
nên $\triangle PDB$ đều (tam giác cân có một góc bằng $60^\circ$).
Vậy $\triangle PDB$ đều.
c)
Bước 1: $\triangle BPC=\triangle BDA$
Vì $\triangle PDB$ đều (câu b)
nên $BD=BP$ và $\widehat{BDP}=60^\circ$.
Vì $D$ nằm giữa $P$ và $A$ nên $\widehat{BDA}=180^\circ-\widehat{BDP}=120^\circ$ (hai góc kề bù).
Có $QA\cdot QP=QB\cdot QC$ (câu a)
nên $\dfrac{QA}{QC}=\dfrac{QB}{QP}$.
Xét $\triangle AQB$ và $\triangle CQP$ có:
$\dfrac{QA}{QC}=\dfrac{QB}{QP}$ (cmt);
$\widehat{AQB}=\widehat{CQP}$ (hai góc đối đỉnh).
Do đó $\triangle AQB\backsim\triangle CQP$ (c.g.c).
Suy ra $\widehat{QPC}=\widehat{QBA}$ và $\widehat{QCP}=\widehat{QAB}$ (hai góc tương ứng).
Mà $\widehat{QBA}=\widehat{CBA}=60^\circ$ ($Q$ thuộc đoạn $BC$, $\triangle ABC$ đều)
nên $\widehat{QPC}=60^\circ$.
Vì $Q$ thuộc đoạn $BC$ nên tia $PQ$ nằm giữa hai tia $PB$, $PC$.
Do đó $\widehat{BPC}=\widehat{BPQ}+\widehat{QPC}=60^\circ+60^\circ=120^\circ$ (câu a).
Suy ra $\widehat{BPC}=\widehat{BDA}=120^\circ$. (1)
Vì $Q$ thuộc đoạn $CB$ nên $\widehat{BCP}=\widehat{QCP}$.
Vì $Q$, $D$ thuộc tia $AP$ nên $\widehat{QAB}=\widehat{DAB}$.
Do đó $\widehat{BCP}=\widehat{BAD}$. (2)
Từ (1) và tổng ba góc của $\triangle BPC$, $\triangle BDA$ ta có:
$\widehat{PBC}=180^\circ-120^\circ-\widehat{BCP}=60^\circ-\widehat{BCP}$
$\widehat{DBA}=180^\circ-120^\circ-\widehat{BAD}=60^\circ-\widehat{BAD}$
Kết hợp (2) suy ra $\widehat{PBC}=\widehat{DBA}$.
Xét $\triangle BPC$ và $\triangle BDA$ có:
$\widehat{PBC}=\widehat{DBA}$ (cmt);
$BC=BA$ ($\triangle ABC$ đều);
$\widehat{BCP}=\widehat{BAD}$ (2).
Do đó $\triangle BPC=\triangle BDA$ (g.c.g).
Bước 2: $PA=PB+PC$
Từ $\triangle BPC=\triangle BDA$ suy ra $PC=DA$ (hai cạnh tương ứng).
Vì $D$ nằm giữa $P$ và $A$ nên $PA=PD+DA$.
Mà $PD=PB$ (gt) và $DA=PC$ (cmt)
nên $PA=PB+PC$.
Vậy $\triangle BPC=\triangle BDA$ và $PA=PB+PC$.
d)
Bước 1: $\triangle PBQ\backsim\triangle PAC$
Vì $Q$ thuộc tia $PA$ nên $\widehat{BPQ}=\widehat{BPA}=60^\circ$ (câu a).
Vì $Q$ thuộc tia $PA$ nên $\widehat{APC}=\widehat{QPC}=60^\circ$ (câu c).
Suy ra $\widehat{BPQ}=\widehat{APC}$.
Có $\triangle AQC\backsim\triangle BQP$ (câu a)
nên $\widehat{QBP}=\widehat{QAC}$ (hai góc tương ứng).
Vì $Q$ thuộc tia $AP$ nên $\widehat{QAC}=\widehat{PAC}$,
do đó $\widehat{PBQ}=\widehat{PAC}$.
Xét $\triangle PBQ$ và $\triangle PAC$ có:
$\widehat{BPQ}=\widehat{APC}$ (cmt);
$\widehat{PBQ}=\widehat{PAC}$ (cmt).
Do đó $\triangle PBQ\backsim\triangle PAC$ (g.g).
Bước 2: $PQ=\dfrac{PB\cdot PC}{PB+PC}$
Từ $\triangle PBQ\backsim\triangle PAC$ suy ra $\dfrac{PB}{PA}=\dfrac{PQ}{PC}$ (hai cạnh tương ứng tỉ lệ)
nên $PQ=\dfrac{PB\cdot PC}{PA}$.
Mà $PA=PB+PC$ (câu c)
nên $PQ=\dfrac{PB\cdot PC}{PB+PC}$.
Bước 3: $\dfrac{1}{PQ}=\dfrac{1}{PB}+\dfrac{1}{PC}$
Từ Bước 2 suy ra $\dfrac{1}{PQ}=\dfrac{PB+PC}{PB\cdot PC}$
$=\dfrac{PB}{PB\cdot PC}+\dfrac{PC}{PB\cdot PC}$
$=\dfrac{1}{PC}+\dfrac{1}{PB}$.
Vậy $\dfrac{1}{PQ}=\dfrac{1}{PB}+\dfrac{1}{PC}$.

### Bài 28 | kho=hinh_hoc | loai=tu_luan | dap_an=—
**Đề:** Cho đường tròn $(O)$, đường kính $AB$. Lấy $M$ thuộc $(O)$ sao cho $MA<MB$. Vẽ dây $MN$ vuông góc $AB$ tại $H$. Đường thẳng $AN$ cắt $BM$ tại $C$. Đường thẳng qua $C$ vuông góc $AB$ tại $K$ và cắt đường thẳng $BN$ tại $D$
a) Chứng minh $A$, $M$, $C$, $K$ cùng thuộc một đường tròn
b) Chứng minh $BK$ là phân giác $\widehat{MBN}$
c) Chứng minh $\triangle KMC$ cân và $KM$ là tiếp tuyến của $(O)$
d) Tìm vị trí của $M$ trên $(O)$ để tứ giác $MNKC$ là hình thoi.
**Hình giải:** g-h3-b28.png
**Ghi chú:** Vị trí điểm lấy theo hình (đã kiểm bằng toạ độ với mọi vị trí $M$ thoả $MA<MB$): $M$ nằm giữa $B$ và $C$; $K$ nằm trên tia $BA$, ngoài đoạn $AB$ về phía $A$ (nên $H$, $O$ nằm trên tia $KB$). Ý d: $MNKC$ là hình thoi khi và chỉ khi $MA=R$ (hai vị trí của $M$, đối xứng nhau qua $AB$).
**Phần 2. Trình bày**
a)
Xét $\triangle ABM$ có $MO$ là đường trung tuyến
và $MO=\dfrac{AB}{2}$ (bán kính)
nên $\triangle ABM$ vuông tại $M$ (đảo của định lí trung tuyến ứng với cạnh huyền).
Suy ra $AM\perp BM$, mà $C\in BM$ nên $\widehat{AMC}=90^\circ$.
Có $CK\perp AB$ (gt) nên $\widehat{AKC}=90^\circ$.
Gọi $I$ là trung điểm của $AC$.
Xét $\triangle AMC$ vuông tại $M$ có $MI$ là đường trung tuyến ứng với cạnh huyền $AC$
nên $IM=\dfrac{AC}{2}=IA=IC$. (1)
Xét $\triangle AKC$ vuông tại $K$ có $KI$ là đường trung tuyến ứng với cạnh huyền $AC$
nên $IK=\dfrac{AC}{2}=IA=IC$. (2)
Từ (1) và (2) suy ra $IA=IM=IC=IK=\dfrac{AC}{2}$.
Vậy $A$, $M$, $C$, $K$ cùng thuộc đường tròn tâm $I$, bán kính $\dfrac{AC}{2}$.
b)
Vì $MA<MB$ nên $M$ không là điểm chính giữa của nửa đường tròn, do đó $H\ne O$.
Xét $\triangle OMN$ có $OM=ON$ (bán kính) nên cân tại $O$.
Có $OH\perp MN$ nên $OH$ là đường cao,
suy ra $OH$ cũng là đường trung tuyến, tức là $H$ là trung điểm của $MN$.
Do đó $HM=HN$.
Xét $\triangle BHM$ và $\triangle BHN$ có:
$BH$ là cạnh chung;
$\widehat{BHM}=\widehat{BHN}=90^\circ$ (gt);
$HM=HN$ (cmt).
Do đó $\triangle BHM=\triangle BHN$ (c.g.c).
Suy ra $\widehat{MBH}=\widehat{NBH}$ (hai góc tương ứng).
Vì $H$ nằm giữa $A$ và $B$ nên tia $BH$ trùng tia $BA$.
Vì $\widehat{ABC}=\widehat{ABM}$ là góc nhọn của $\triangle ABM$ vuông tại $M$
nên chân đường vuông góc $K$ của $C$ nằm trên tia $BA$.
Do đó tia $BK$ trùng tia $BH$, suy ra $\widehat{MBK}=\widehat{NBK}$.
Vậy $BK$ là tia phân giác của $\widehat{MBN}$.
c)
Bước 1: $K$ là trung điểm của $CD$
Vì $H$ là trung điểm của $MN$ và $MN\perp AB$ (câu b)
nên $AB$ là đường trung trực của $MN$, suy ra $M$ và $N$ đối xứng nhau qua $AB$.
Mà $B\in AB$ nên đường thẳng $BM$ và đường thẳng $BN$ đối xứng nhau qua $AB$.
Gọi $D'$ là điểm đối xứng với $C$ qua $AB$.
Vì $CK\perp AB$ tại $K$ nên $D'\in CK$ và $K$ là trung điểm của $CD'$.
Vì $C\in BM$ nên $D'\in BN$.
Do đó $D'$ là giao điểm của $CK$ và $BN$, tức là $D'\equiv D$.
Suy ra $K$ là trung điểm của $CD$, hay $KC=KD$.
Bước 2: $KM=KC$ nên $\triangle KMC$ cân tại $K$
Vì $K\in AB$ mà $AB$ là đường trung trực của $MN$
nên $KM=KN$. (1)
Xét $\triangle ANB$ có $NO$ là đường trung tuyến và $NO=\dfrac{AB}{2}$ (bán kính)
nên $\triangle ANB$ vuông tại $N$, suy ra $AN\perp BN$.
Mà $C\in AN$, $D\in BN$ nên $CN\perp DN$,
do đó $\triangle CND$ vuông tại $N$.
Xét $\triangle CND$ vuông tại $N$ có $NK$ là đường trung tuyến ứng với cạnh huyền $CD$
nên $KN=\dfrac{CD}{2}=KC$. (2)
Từ (1) và (2) suy ra $KM=KN=KC$.
Do đó $\triangle KMC$ cân tại $K$.
Bước 3: $KM\perp OM$
Vì $\triangle KMC$ cân tại $K$ nên $\widehat{KMC}=\widehat{KCM}$.
Xét $\triangle KBC$ vuông tại $K$ có $\widehat{KCB}=90^\circ-\widehat{KBC}$.
Mà $M\in BC$ nên $\widehat{KCM}=\widehat{KCB}$,
suy ra $\widehat{KMC}=90^\circ-\widehat{KBC}$. (3)
Vì $OM=OB$ (bán kính) nên $\widehat{OMB}=\widehat{OBM}$.
Mà $\widehat{OBM}=\widehat{KBC}$ (tia $BO$ trùng tia $BK$, tia $BM$ trùng tia $BC$)
nên $\widehat{OMB}=\widehat{KBC}$. (4)
Vì $M$ nằm giữa $B$ và $C$ nên $\widehat{KMB}=180^\circ-\widehat{KMC}=90^\circ+\widehat{KBC}$ (hai góc kề bù, (3)).
Vì $O$, $K$ cùng thuộc tia $BA$ nên $O$, $K$ nằm cùng phía đối với đường thẳng $BC$.
Mà $\widehat{BMO}=\widehat{KBC}<\widehat{BMK}$ (do (4))
nên tia $MO$ nằm giữa hai tia $MB$, $MK$.
Suy ra $\widehat{OMK}=\widehat{BMK}-\widehat{BMO}=90^\circ+\widehat{KBC}-\widehat{KBC}=90^\circ$.
Do đó $KM\perp OM$ tại $M$ mà $M\in(O)$
nên $KM$ là tiếp tuyến của $(O)$.
Vậy $\triangle KMC$ cân tại $K$ và $KM$ là tiếp tuyến của $(O)$.
d)
Bước 1: $MNKC$ là hình thoi khi và chỉ khi $MN=KC$
Có $MN\parallel CK$ (cùng vuông góc với $AB$).
Nếu $MNKC$ là hình thoi thì $MN=KC$.
Ngược lại, nếu $MN=KC$ thì $MNKC$ có hai cạnh đối $MN$, $KC$ song song và bằng nhau
nên là hình bình hành.
Lại có $KN=KC$ (câu c) nên hình bình hành $MNKC$ là hình thoi.
Bước 2: $MN=KC$ khi và chỉ khi $\triangle KMN$ đều
Vì $KM=KN=KC$ (câu c)
nên $MN=KC$ khi và chỉ khi $MN=KM=KN$,
tức là $\triangle KMN$ đều.
Bước 3: $\triangle KMN$ đều khi và chỉ khi $\widehat{MOA}=60^\circ$
Vì $KM=KN$ nên $\triangle KMN$ cân tại $K$,
do đó $\triangle KMN$ đều khi và chỉ khi $\widehat{MKN}=60^\circ$.
Có $KH\perp MN$ ($H$ là trung điểm $MN$) nên $KH$ là tia phân giác của $\widehat{MKN}$.
Mà tia $KH$ trùng tia $KO$ nên $\widehat{MKO}=\dfrac12\widehat{MKN}$.
Do đó $\widehat{MKN}=60^\circ$ khi và chỉ khi $\widehat{MKO}=30^\circ$.
Xét $\triangle KMO$ vuông tại $M$ (câu c) có $\widehat{MKO}+\widehat{MOK}=90^\circ$
nên $\widehat{MKO}=30^\circ$ khi và chỉ khi $\widehat{MOK}=60^\circ$.
Mà tia $OK$ trùng tia $OA$ nên $\widehat{MOK}=\widehat{MOA}$.
Do đó $\triangle KMN$ đều khi và chỉ khi $\widehat{MOA}=60^\circ$.
Bước 4: $\widehat{MOA}=60^\circ$ khi và chỉ khi $MA=R$
Có $OA=OM=R$ (bán kính) nên $\triangle OAM$ cân tại $O$.
Nếu $\widehat{MOA}=60^\circ$ thì $\triangle OAM$ đều (tam giác cân có một góc bằng $60^\circ$),
suy ra $MA=OA=R$.
Ngược lại, nếu $MA=R$ thì $\triangle OAM$ đều nên $\widehat{MOA}=60^\circ$.
Từ Bước 1 đến Bước 4 suy ra $MNKC$ là hình thoi khi và chỉ khi $MA=R$.
Khi đó $MB=\sqrt{AB^2-MA^2}=R\sqrt3>MA$ ($\triangle AMB$ vuông tại $M$, định lí Pythagore), thoả điều kiện đề bài.
Vậy $MNKC$ là hình thoi khi và chỉ khi $M$ thuộc $(O)$ sao cho $MA=R$, tức là $\widehat{AOM}=60^\circ$.

## GHI CHÚ CHO NGƯỜI DUYỆT
Không
