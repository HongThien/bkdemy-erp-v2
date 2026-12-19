# PHẦN 6. MÔ HÌNH E — HÌNH CHIẾU CỦA CHÂN ĐƯỜNG CAO LÊN HAI CẠNH

### 6.1. Bài toán E1 — Chuỗi gốc

##TC Đề bài
Cho $\triangle ABC$ nhọn nội tiếp $(O;R)$, đường cao $AD$. Gọi $M$, $N$ lần lượt là hình chiếu của $D$ trên $AB$, $AC$.

[HÌNH: e1-c1]

##VD
Chứng minh tứ giác $AMDN$ nội tiếp.
Bài giải:
Gọi $J$ là trung điểm của $AD$.
Bước 1: $JM=JA=JD$
- $\widehat{AMD}=90^\circ$ ($DM\perp AB$) $\Rightarrow JM=\dfrac{AD}{2}$ (trung tuyến ứng với cạnh huyền)
Bước 2: $JN=JA=JD$
- $\widehat{AND}=90^\circ$ ($DN\perp AC$) $\Rightarrow JN=\dfrac{AD}{2}$ (trung tuyến ứng với cạnh huyền)
Vậy $JA=JM=JD=JN$ $\Rightarrow A, M, D, N\in(J)$.

[HÌNH: e1-c2]

##VD
Chứng minh $AM\cdot AB=AD^2=AN\cdot AC$.
Bài giải:
Bước 1: $AM\cdot AB=AD^2$
- $\widehat{AMD}=\widehat{ADB}=90^\circ$, $\widehat{BAD}$ chung $\Rightarrow\triangle AMD\backsim\triangle ADB$ (g.g)
- $\Rightarrow\dfrac{AM}{AD}=\dfrac{AD}{AB}$ $\Rightarrow AD^2=AM\cdot AB$
Bước 2: $AN\cdot AC=AD^2$
- $\widehat{AND}=\widehat{ADC}=90^\circ$, $\widehat{CAD}$ chung $\Rightarrow\triangle AND\backsim\triangle ADC$ (g.g)
- $\Rightarrow\dfrac{AN}{AD}=\dfrac{AD}{AC}$ $\Rightarrow AD^2=AN\cdot AC$
Vậy $AM\cdot AB=AD^2=AN\cdot AC$.

[HÌNH: e1-c3]

##VD
Chứng minh tứ giác $BMNC$ nội tiếp.
Bài giải:
Bước 1: $AM\cdot AB=AN\cdot AC$
- $AM\cdot AB=AD^2=AN\cdot AC$ (câu @E1.2)
Bước 2: $B, M, N, C$ cùng thuộc một đường tròn
- Đường tròn $(BMC)$ cắt $AC$ tại điểm thứ hai $N'$ $\Rightarrow\widehat{AN'M}=\widehat{ABC}$ (cùng bù với $\widehat{MN'C}$)
- Chung $\widehat{A}$ $\Rightarrow\triangle AN'M\backsim\triangle ABC$ (g.g) $\Rightarrow AN'\cdot AC=AM\cdot AB$
- $AM\cdot AB=AN\cdot AC$ (bước 1) $\Rightarrow AN'=AN$ $\Rightarrow N'$ trùng $N$
Vậy tứ giác $BMNC$ nội tiếp.

[HÌNH: e1-c4]

##VD
Chứng minh $\triangle AMN\backsim\triangle ACB$ và $\widehat{ANM}=\widehat{ABC}$.
Bài giải:
Bước 1: $\triangle AMN\backsim\triangle ACB$
- $AM\cdot AB=AN\cdot AC$ (câu @E1.2) $\Rightarrow\dfrac{AM}{AC}=\dfrac{AN}{AB}$
- chung $\widehat{A}$ $\Rightarrow\triangle AMN\backsim\triangle ACB$ (c.g.c)
Bước 2: $\widehat{ANM}=\widehat{ABC}$
- $\triangle AMN\backsim\triangle ACB$ $\Rightarrow\widehat{ANM}=\widehat{ABC}$

[HÌNH: e1-c5]

##VD
Chứng minh $OA\perp MN$.
Bài giải:
Kẻ đường kính $AL$ của $(O)$.
Bước 1: $\widehat{ANM}=\widehat{ALC}$
- $\widehat{ANM}=\widehat{ABC}$ (câu @E1.4)
- $\widehat{ABC}=\widehat{ALC}$ (góc nội tiếp cùng chắn cung $\overset\frown{AC}$) $\Rightarrow\widehat{ANM}=\widehat{ALC}$
Bước 2: $\widehat{ANM}+\widehat{LAC}=90^\circ$
- $\widehat{ACL}=90^\circ$ (góc nội tiếp chắn nửa đường tròn) $\Rightarrow\widehat{ALC}+\widehat{LAC}=90^\circ$
- $\Rightarrow\widehat{ANM}+\widehat{LAC}=90^\circ$ (bước 1)
Vậy $AL\perp MN$, tức $OA\perp MN$.

[HÌNH: e1-c6]

##VD
(Nâng cao) Cho $AD=R\sqrt2$. Chứng minh $M$, $O$, $N$ thẳng hàng.
Bài giải:
Kẻ đường kính $AL$ của $(O)$; gọi $P$ là giao điểm của $OA$ và $MN$.
Bước 1: $AP\cdot AL=AM\cdot AB$
- $\widehat{APM}=90^\circ$ (câu @E1.5), $\widehat{ABL}=90^\circ$ (góc nội tiếp chắn nửa đường tròn), chung $\widehat{A}$ $\Rightarrow\triangle APM\backsim\triangle ABL$ (g.g)
- $\dfrac{AP}{AB}=\dfrac{AM}{AL}$ $\Rightarrow AP\cdot AL=AM\cdot AB$
Bước 2: $AP=R$
- $AM\cdot AB=AD^2=2R^2$ (câu @E1.2), $AL=2R$ $\Rightarrow AP=\dfrac{2R^2}{2R}=R$
Vậy $AP=AO=R$ $\Rightarrow P\equiv O$ $\Rightarrow M, O, N$ thẳng hàng.

[HÌNH: e1-c7]

##VD
(Nâng cao) Kẻ thêm đường cao $CF$ ($F\in AB$); $I$ là trung điểm của $DF$. Chứng minh $M$, $I$, $N$ thẳng hàng.
Bài giải:
Bước 1: $\widehat{IMD}=\widehat{IDM}$
- $\triangle DMF$ vuông tại $M$, $I$ là trung điểm $DF$ $\Rightarrow IM=ID$ (trung tuyến ứng với cạnh huyền) $\Rightarrow\widehat{IMD}=\widehat{IDM}$
Bước 2: $\widehat{IDM}=\widehat{DAC}$
- $M$, $F$ là hình chiếu của $D$, $C$ trên $AB$, $D$ nằm giữa $B$ và $C$ $\Rightarrow M$ nằm giữa $B$ và $F$ $\Rightarrow M$, $B$ cùng phía đối với $DF$
- $D$ nằm giữa $B$ và $C$ $\Rightarrow C$, $B$ khác phía đối với $DF$ $\Rightarrow M$, $C$ khác phía đối với $DF$
- $DM\parallel CF$ (cùng $\perp AB$) $\Rightarrow\widehat{MDF}=\widehat{DFC}$ (so le trong)
- $\widehat{AFC}=\widehat{ADC}=90^\circ$ $\Rightarrow A, F, D, C$ cùng thuộc đường tròn đường kính $AC$ (trung tuyến ứng với cạnh huyền)
- $\widehat{DFC}=\widehat{DAC}$ (góc nội tiếp cùng chắn cung $\overset\frown{DC}$)
Bước 3: $\widehat{DMN}=\widehat{DAC}$
- $AMDN$ nội tiếp (câu @E1.1) $\Rightarrow\widehat{DMN}=\widehat{DAN}$ (góc nội tiếp cùng chắn cung $\overset\frown{DN}$)
Bước 4: Thẳng hàng
- $CF\parallel MD$ $\Rightarrow C$, $F$ cùng phía đối với $MD$; $M$ nằm giữa $B$ và $F$, giữa $B$ và $A$ $\Rightarrow A$, $F$ cùng phía đối với $MD$
- $I$ là trung điểm $DF$ ($D\in MD$), $N$ thuộc đoạn $AC$ $\Rightarrow I$ và $N$ cùng phía đối với $MD$
- $\widehat{IMD}=\widehat{DMN}$, $I$ và $N$ cùng phía đối với $MD$ $\Rightarrow$ tia $MI$ trùng tia $MN$
Vậy $M, I, N$ thẳng hàng.

[HÌNH: e1-c8]

##VD
(Nâng cao) Chứng minh $\widehat{DMN}=\widehat{DAN}$.
Bài giải:
Bước 1: Hai góc nội tiếp cùng chắn một cung
- $AMDN$ nội tiếp (câu @E1.1) $\Rightarrow\widehat{DMN}=\widehat{DAN}$ (góc nội tiếp cùng chắn cung $\overset\frown{DN}$)

[HÌNH: e1-c9]

##VD
(Nâng cao) Đường thẳng qua $D$ song song với $AB$ cắt $MN$ tại $X$. Chứng minh $DM\cdot DC=DX\cdot DA$.
Bài giải:
Bước 1: $\triangle DMX\backsim\triangle DAC$
- $DX\parallel AB$, $DM\perp AB$ $\Rightarrow\widehat{MDX}=90^\circ=\widehat{ADC}$
- $\widehat{DMX}=\widehat{DMN}=\widehat{DAN}=\widehat{DAC}$ (câu @E1.8)
- $\Rightarrow\triangle DMX\backsim\triangle DAC$ (g.g)
Bước 2: Hệ thức
- $\dfrac{DM}{DA}=\dfrac{DX}{DC}$ $\Rightarrow DM\cdot DC=DX\cdot DA$

[HÌNH: e1-c10]

##VD
(Nâng cao) Đường thẳng qua $D$ song song với $AB$ cắt $MN$ tại $X$. Chứng minh $CX\perp AB$.
Bài giải:
Bước 1: $\dfrac{DX}{BD}=\dfrac{DC}{AB}$
- $\dfrac{DX}{DC}=\dfrac{DM}{DA}$ (câu @E1.9)
- $\triangle BMD\backsim\triangle BDA$ (g.g: chung $\widehat{B}$, $\widehat{BMD}=\widehat{BDA}=90^\circ$) $\Rightarrow\dfrac{DM}{DA}=\dfrac{BD}{AB}$
- $\Rightarrow\dfrac{DX}{DC}=\dfrac{BD}{AB}$ $\Rightarrow\dfrac{DX}{BD}=\dfrac{DC}{AB}$
Bước 2: $\widehat{DXC}=90^\circ$
- $DX\parallel AB$ $\Rightarrow\widehat{XDC}=\widehat{DBA}$ (đồng vị)
- $\triangle XDC\backsim\triangle DBA$ (c.g.c) $\Rightarrow\widehat{DXC}=\widehat{BDA}=90^\circ$
Bước 3: $CX\perp AB$
- $CX\perp DX$, $DX\parallel AB$ $\Rightarrow CX\perp AB$

[HÌNH: e1-c11]

##VD
(Nâng cao) Tia $MN$ cắt $(O)$ tại $K$. Chứng minh $AK=AD$.
Bài giải:
Gọi $Q$ là giao điểm thứ hai của đường thẳng $MN$ với $(O)$.
Bước 1: $A$ là điểm chính giữa cung $\overset\frown{KQ}$
- $OA\perp MN$ (câu @E1.5), $KQ\subset MN$ $\Rightarrow OA\perp KQ$ $\Rightarrow\overset\frown{AK}=\overset\frown{AQ}$ (điểm chính giữa cung)
Bước 2: $\widehat{AKM}=\widehat{ABK}$
- $\overset\frown{AQ}=\overset\frown{AK}$ $\Rightarrow\widehat{AKQ}=\widehat{ABK}$ (hai góc nội tiếp chắn hai cung bằng nhau)
- $M\in KQ$ $\Rightarrow\widehat{AKM}=\widehat{AKQ}=\widehat{ABK}$
Bước 3: $AK^2=AM\cdot AB$
- chung $\widehat{A}$, $\widehat{AKM}=\widehat{ABK}$ $\Rightarrow\triangle AKM\backsim\triangle ABK$ (g.g)
- $\Rightarrow\dfrac{AK}{AB}=\dfrac{AM}{AK}$ $\Rightarrow AK^2=AM\cdot AB$
Bước 4: $AK=AD$
- $AM\cdot AB=AD^2$ (câu @E1.2) $\Rightarrow AK^2=AD^2$
Vậy $AK=AD$.

### 6.2. Bài toán E2 — Biến thể tam giác vuông (nửa đường tròn)

##TC Đề bài
Cho nửa đường tròn $(O)$ đường kính $AB=2R$. Lấy điểm $C$ thuộc nửa đường tròn ($C\ne A, B$). Kẻ $CH\perp AB$ ($H\in AB$), $HM\perp AC$ ($M\in AC$), $HN\perp BC$ ($N\in BC$). Gọi $I$, $K$ lần lượt là trung điểm của $AH$, $HB$.

[HÌNH: e2-c1]

##VD
Chứng minh $C$, $M$, $H$, $N$ cùng thuộc một đường tròn.
Bài giải:
Gọi $G$ là trung điểm của $CH$.
Bước 1: $GM=GN=GC=GH$
- $\widehat{CMH}=90^\circ$ ($HM\perp AC$) $\Rightarrow GM=\dfrac{CH}{2}$ (trung tuyến ứng với cạnh huyền)
- $\widehat{CNH}=90^\circ$ ($HN\perp BC$) $\Rightarrow GN=\dfrac{CH}{2}$ (trung tuyến ứng với cạnh huyền)
Bước 2: $CMHN$ là hình chữ nhật
- $\widehat{ACB}=90^\circ$ (góc nội tiếp chắn nửa đường tròn), $\widehat{CMH}=\widehat{CNH}=90^\circ$
- $\Rightarrow\widehat{MHN}=360^\circ-3\cdot90^\circ$ $=90^\circ$ (tổng bốn góc của tứ giác)
- $CMHN$ có bốn góc vuông $\Rightarrow CMHN$ là hình chữ nhật $\Rightarrow MN=CH$, $G$ là trung điểm của $MN$
Vậy $C, M, H, N\in(G)$, $MN$ là đường kính của $(G)$.

[HÌNH: e2-c2]

##VD
Chứng minh $\triangle NMC\backsim\triangle ABC$.
Bài giải:
Bước 1: $CM\cdot CA=CH^2$
- $\widehat{CMH}=\widehat{CHA}=90^\circ$, $\widehat{ACH}$ chung $\Rightarrow\triangle CMH\backsim\triangle CHA$ (g.g)
- $\Rightarrow\dfrac{CM}{CH}=\dfrac{CH}{CA}$ $\Rightarrow CH^2=CM\cdot CA$
Bước 2: $CN\cdot CB=CH^2$
- $\widehat{CNH}=\widehat{CHB}=90^\circ$, $\widehat{BCH}$ chung $\Rightarrow\triangle CNH\backsim\triangle CHB$ (g.g)
- $\Rightarrow\dfrac{CN}{CH}=\dfrac{CH}{CB}$ $\Rightarrow CH^2=CN\cdot CB$
Bước 3: $\triangle NMC\backsim\triangle ABC$
- $CM\cdot CA=CN\cdot CB$ $\Rightarrow\dfrac{CM}{CB}=\dfrac{CN}{CA}$
- chung $\widehat{C}$ $\Rightarrow\triangle CMN\backsim\triangle CBA$ (c.g.c) $\Rightarrow\triangle NMC\backsim\triangle ABC$

[HÌNH: e2-c3]

##VD
Khi $\widehat{CAB}=60^\circ$, tính diện tích tam giác $NMC$ theo $R$.
Bài giải:
Bước 1: Tính $AC$, $BC$, $CH$
- $\triangle ABC$ vuông tại $C$, $AB=2R$, $\widehat{CAB}=60^\circ$ $\Rightarrow AC=R$, $BC=R\sqrt3$
- $CH=AC\cdot\sin60^\circ=\dfrac{R\sqrt3}{2}$
Bước 2: Tính $CM$, $CN$
- $CM=\dfrac{CH^2}{CA}=\dfrac{3R}{4}$ (câu @E2.2)
- $CN=\dfrac{CH^2}{CB}=\dfrac{R\sqrt3}{4}$ (câu @E2.2)
Bước 3: Tính diện tích
- $\widehat{MCN}=90^\circ$ $\Rightarrow S_{NMC}=\dfrac{CM\cdot CN}{2}=\dfrac{3\sqrt3R^2}{32}$
Vậy $S_{NMC}=\dfrac{3\sqrt3R^2}{32}$.

[HÌNH: e2-c4]

##VD
(Nâng cao) Chứng minh $IM$, $KN$ là tiếp tuyến của đường tròn $(CMHN)$.
Bài giải:
Gọi $G$ là tâm của đường tròn $(CMHN)$.
Bước 1: $IM$ là tiếp tuyến
- $\triangle AMH$ vuông tại $M$, $I$ là trung điểm $AH$ $\Rightarrow IM=IH$ (trung tuyến ứng với cạnh huyền) $\Rightarrow\widehat{IMH}=\widehat{IHM}$
- $GM=GH$ (câu @E2.1) $\Rightarrow\widehat{GMH}=\widehat{GHM}$
- $\widehat{IHG}=\widehat{AHC}=90^\circ$
- $\widehat{IMG}=\widehat{IMH}+\widehat{HMG}=\widehat{IHM}+\widehat{MHG}=\widehat{IHG}=90^\circ$
- $IM\perp GM$ tại $M\in(G)$ $\Rightarrow IM$ là tiếp tuyến của $(G)$
Bước 2: $KN$ là tiếp tuyến
- $\triangle BNH$ vuông tại $N$, $K$ là trung điểm $HB$ $\Rightarrow KN=KH$ $\Rightarrow\widehat{KNH}=\widehat{KHN}$
- $GN=GH$ $\Rightarrow\widehat{GNH}=\widehat{GHN}$
- $\widehat{KNG}=\widehat{KNH}+\widehat{HNG}=\widehat{KHN}+\widehat{NHG}=\widehat{KHG}=90^\circ$
- $KN\perp GN$ tại $N\in(G)$ $\Rightarrow KN$ là tiếp tuyến của $(G)$

[HÌNH: e2-c5]

##VD
(Nâng cao) Gọi $P$ là giao điểm của $MK$ và $IN$. Chứng minh $HP\perp MN$.
Bài giải:
Bước 1: $IM\parallel KN$
- $IM\perp MN$, $KN\perp MN$ (câu @E2.4, $MN$ là đường kính của $(G)$ — câu @E2.1) $\Rightarrow IM\parallel KN$
Bước 2: $\dfrac{IP}{PN}=\dfrac{IH}{HK}$
- $IM\parallel KN$ $\Rightarrow\triangle PIM\backsim\triangle PNK$ $\Rightarrow\dfrac{IP}{PN}=\dfrac{IM}{NK}$
- $IM=IH$, $NK=KH$ (câu @E2.4) $\Rightarrow\dfrac{IP}{PN}=\dfrac{IH}{HK}$
Bước 3: $HP\parallel NK$
- $\dfrac{IP}{IN}=\dfrac{IH}{IK}$ ($P\in IN$, $H\in IK$) $\Rightarrow HP\parallel NK$ (Thales đảo)
Bước 4: $HP\perp MN$
- $HP\parallel NK$, $NK\perp MN$ $\Rightarrow HP\perp MN$

[HÌNH: e2-c6]

##VD
(Nâng cao) Tìm vị trí của $C$ để $MK^2+NI^2$ lớn nhất.
Bài giải:
Bước 1: Biểu diễn theo $CH$
- $\triangle MNK$ vuông tại $N$, $\triangle NMI$ vuông tại $M$ (câu @E2.4) $\Rightarrow MK^2=MN^2+NK^2$, $NI^2=MN^2+IM^2$ (Pythagore)
- $MN=CH$ (câu @E2.1), $IM=IH=\dfrac{AH}{2}$, $NK=KH=\dfrac{HB}{2}$
- $\Rightarrow MK^2+NI^2=2CH^2+\dfrac{AH^2+HB^2}{4}$
Bước 2: Rút gọn
- $\widehat{AHC}=\widehat{CHB}=90^\circ$, $\widehat{HAC}=\widehat{HCB}$ (cùng phụ với $\widehat{HCA}$) $\Rightarrow\triangle AHC\backsim\triangle CHB$ (g.g) $\Rightarrow AH\cdot HB=CH^2$
- $AH+HB=2R$, $AH\cdot HB=CH^2$ $\Rightarrow AH^2+HB^2=4R^2-2CH^2$
- $\Rightarrow MK^2+NI^2=2CH^2+R^2-\dfrac{CH^2}{2}=R^2+\dfrac{3}{2}CH^2$
Bước 3: Đánh giá
- $CH\le OC=R$ (đường vuông góc ngắn hơn đường xiên) $\Rightarrow MK^2+NI^2\le R^2+\dfrac{3R^2}{2}=\dfrac{5R^2}{2}$
- Dấu "$=$" $\Leftrightarrow CH=OC\Leftrightarrow H\equiv O$
Vậy $\max(MK^2+NI^2)=\dfrac{5R^2}{2}$ khi $C$ là điểm chính giữa của nửa đường tròn.

[HÌNH: e2-c7]

##VD
(Nâng cao) Chứng minh tứ giác $AMNB$ nội tiếp.
Bài giải:
Bước 1: $CM\cdot CA=CN\cdot CB$
- $CM\cdot CA=CH^2=CN\cdot CB$ (câu @E2.2)
Bước 2: $A, M, N, B$ cùng thuộc một đường tròn
- Đường tròn $(AMB)$ cắt $CB$ tại điểm thứ hai $N'$ $\Rightarrow\widehat{CN'M}=\widehat{CAB}$ (cùng bù với $\widehat{MN'B}$)
- Chung $\widehat{C}$ $\Rightarrow\triangle CN'M\backsim\triangle CAB$ (g.g) $\Rightarrow CN'\cdot CB=CM\cdot CA$
- $CM\cdot CA=CN\cdot CB$ (bước 1) $\Rightarrow CN'=CN$ $\Rightarrow N'$ trùng $N$
Vậy tứ giác $AMNB$ nội tiếp.

[HÌNH: e2-c8]

##VD
(Nâng cao) Chứng minh $CO\perp MN$.
Bài giải:
Gọi $Z$ là giao điểm của $CO$ và $MN$.
Bước 1: $\widehat{CMZ}=\widehat{ABC}$
- $\triangle NMC\backsim\triangle ABC$ (câu @E2.2) $\Rightarrow\widehat{CMN}=\widehat{ABC}$
Bước 2: $\widehat{MCZ}=\widehat{CAB}$
- $OA=OC$ $\Rightarrow\widehat{ACO}=\widehat{CAB}$
- $\widehat{MCZ}=\widehat{ACO}$ ($M\in CA$, $Z\in CO$)
Bước 3: $\widehat{CZM}=90^\circ$
- $\triangle ABC$ vuông tại $C$ $\Rightarrow\widehat{CAB}+\widehat{ABC}=90^\circ$
- $\triangle CMZ$: $\widehat{MCZ}+\widehat{CMZ}=\widehat{CAB}+\widehat{ABC}=90^\circ$ $\Rightarrow\widehat{CZM}=90^\circ$
Vậy $CO\perp MN$.

[HÌNH: e2-c9]

##VD
(Nâng cao) Cho $C$ không là điểm chính giữa của nửa đường tròn. Gọi $S$ là giao điểm thứ hai của $(O)$ với đường tròn $(CMHN)$, $Q$ là giao điểm của $MN$ và $AB$. Chứng minh $C$, $S$, $Q$ thẳng hàng.
Bài giải:
Xét $Q$ thuộc tia đối của tia $AB$ ($Q$ thuộc tia đối của tia $BA$ thì làm tương tự).
Bước 1: $Q$ nằm ngoài $(O)$ và ngoài đoạn $MN$
- $M$ nằm giữa $C$ và $A$ $\Rightarrow C$, $A$ khác phía đối với $MN$; tương tự $C$, $B$ khác phía đối với $MN$
- $\Rightarrow A$, $B$ cùng phía đối với $MN$ $\Rightarrow Q$ nằm ngoài đoạn $AB$ $\Rightarrow OQ>R$ $\Rightarrow Q$ nằm ngoài $(O)$
- $M$, $N$ cùng phía với $C$ đối với $AB$ $\Rightarrow Q$ nằm ngoài đoạn $MN$
Bước 2: $QC$ cắt $(O)$ tại điểm thứ hai $S'\ne C$
- $CO\perp MN$ (câu @E2.8); nếu $QC\perp OC$ thì $QC$ trùng $MN$ (cùng đi qua $Q$, cùng $\perp CO$) $\Rightarrow C\in MN$, vô lí ($\widehat{MCN}=90^\circ$)
- $\Rightarrow QC$ không là tiếp tuyến của $(O)$ $\Rightarrow QC$ cắt $(O)$ tại điểm thứ hai $S'\ne C$, $Q$ nằm ngoài đoạn $S'C$
Bước 3: $QS'\cdot QC=QM\cdot QN$
- $AMNB$ nội tiếp (câu @E2.7) $\Rightarrow\widehat{QMA}=\widehat{QBN}$ (cùng bù với $\widehat{AMN}$), chung $\widehat{Q}$ $\Rightarrow\triangle QMA\backsim\triangle QBN$ (g.g)
- $\Rightarrow QM\cdot QN=QA\cdot QB$
- $AS'CB$ nội tiếp $(O)$ $\Rightarrow\widehat{QS'A}=\widehat{QBC}$ (cùng bù với $\widehat{AS'C}$), chung $\widehat{Q}$ $\Rightarrow\triangle QS'A\backsim\triangle QBC$ (g.g)
- $\Rightarrow QS'\cdot QC=QA\cdot QB$ $\Rightarrow QS'\cdot QC=QM\cdot QN$
Bước 4: $S'\in(CMHN)$
- $QC$ cắt $(CMHN)$ tại điểm thứ hai $S''$ $\Rightarrow\widehat{QS''M}=\widehat{QNC}$ (cùng bù với $\widehat{CS''M}$)
- Chung $\widehat{Q}$ $\Rightarrow\triangle QS''M\backsim\triangle QNC$ (g.g) $\Rightarrow QS''\cdot QC=QM\cdot QN$
- $QS'\cdot QC=QM\cdot QN$ (bước 3) $\Rightarrow QS''=QS'$ $\Rightarrow S''$ trùng $S'$ $\Rightarrow S'\in(CMHN)$
Bước 5: $S'\equiv S$
- $S'$ thuộc cả $(O)$ và $(CMHN)$, $S'\ne C$ $\Rightarrow S'\equiv S$
Vậy $C, S, Q$ thẳng hàng.

[HÌNH: e2-c10]

##VD
Chứng minh $CM\cdot CA=CN\cdot CB=MN^2$.
Bài giải:
Bước 1: $CM\cdot CA=CN\cdot CB=CH^2$
- $CM\cdot CA=CH^2=CN\cdot CB$ (câu @E2.2)
Bước 2: $MN^2=CH^2$
- $MN=CH$ (câu @E2.1) $\Rightarrow MN^2=CH^2$
Vậy $CM\cdot CA=CN\cdot CB=MN^2$.

##NX Cách cho khác
Đề hay cho: các nửa đường tròn đường kính $AH$, $HB$ (cùng phía $C$) cắt $CA$, $CB$ tại $M$, $N$. Vì $\widehat{AMH}=\widehat{HNB}=90^\circ$ nên $M$, $N$ vẫn là hình chiếu của $H$ trên $CA$, $CB$.

[HÌNH: e2-c11]

##VD
Chứng minh $MN$ là tiếp tuyến chung của hai nửa đường tròn đường kính $AH$ và $HB$.
Bài giải:
Bước 1: $MN$ tiếp xúc nửa đường tròn đường kính $AH$
- $\widehat{AMH}=90^\circ$ $\Rightarrow M$ thuộc nửa đường tròn tâm $I$ đường kính $AH$
- $IM\perp MN$ (câu @E2.4) $\Rightarrow MN$ là tiếp tuyến tại $M$
Bước 2: $MN$ tiếp xúc nửa đường tròn đường kính $HB$
- $\widehat{HNB}=90^\circ$ $\Rightarrow N$ thuộc nửa đường tròn tâm $K$ đường kính $HB$
- $KN\perp MN$ (câu @E2.4) $\Rightarrow MN$ là tiếp tuyến tại $N$
Vậy $MN$ là tiếp tuyến chung của hai nửa đường tròn.

### 6.3. Bài toán E3 — Hình chiếu của một điểm khác

##TC Đề bài
Cho $\triangle ABC$ nhọn ($AB>AC$) nội tiếp đường tròn $(O)$. Gọi $M$ là trung điểm của $BC$; $E$, $F$ lần lượt là chân đường vuông góc kẻ từ $M$ đến $AB$, $AC$.

[HÌNH: e3-c1]

##VD
Chứng minh tứ giác $AEMF$ nội tiếp.
Bài giải:
Gọi $J$ là trung điểm của $AM$.
Bước 1: $JE=JA=JM$
- $\widehat{AEM}=90^\circ$ ($ME\perp AB$) $\Rightarrow JE=\dfrac{AM}{2}$ (trung tuyến ứng với cạnh huyền)
Bước 2: $JF=JA=JM$
- $\widehat{AFM}=90^\circ$ ($MF\perp AC$) $\Rightarrow JF=\dfrac{AM}{2}$ (trung tuyến ứng với cạnh huyền)
Vậy $JA=JE=JM=JF$ $\Rightarrow A, E, M, F\in(J)$.

[HÌNH: e3-c2]

##VD
Gọi $K$ là giao điểm thứ hai của $AM$ với $(O)$. Chứng minh $\widehat{KBC}=\widehat{MEF}$.
Bài giải:
Bước 1: $\widehat{MEF}=\widehat{MAF}$
- $AEMF$ nội tiếp (câu @E3.1) $\Rightarrow\widehat{MEF}=\widehat{MAF}$ (góc nội tiếp cùng chắn cung $\overset\frown{MF}$)
Bước 2: $\widehat{MAF}=\widehat{KBC}$
- $A, M, K$ thẳng hàng $\Rightarrow\widehat{MAF}=\widehat{KAC}$
- $\widehat{KAC}=\widehat{KBC}$ (góc nội tiếp cùng chắn cung $\overset\frown{KC}$)
Vậy $\widehat{KBC}=\widehat{MEF}$.

[HÌNH: e3-c3]

##VD
Gọi $K$ là giao điểm thứ hai của $AM$ với $(O)$. Chứng minh $BC\cdot ME=EF\cdot BK$.
Bài giải:
Bước 1: $\widehat{KCB}=\widehat{MFE}$
- $\widehat{KCB}=\widehat{KAB}$ (góc nội tiếp cùng chắn cung $\overset\frown{KB}$)
- $\widehat{KAB}=\widehat{MAE}=\widehat{MFE}$ ($AEMF$ nội tiếp, góc nội tiếp cùng chắn cung $\overset\frown{ME}$)
Bước 2: $\triangle KBC\backsim\triangle MEF$
- $\widehat{KBC}=\widehat{MEF}$ (câu @E3.2), $\widehat{KCB}=\widehat{MFE}$ $\Rightarrow\triangle KBC\backsim\triangle MEF$ (g.g)
Bước 3: Hệ thức
- $\dfrac{BC}{EF}=\dfrac{BK}{ME}$ $\Rightarrow BC\cdot ME=EF\cdot BK$

[HÌNH: e3-c4]

##VD
(Nâng cao) Gọi $K$ là giao điểm thứ hai của $AM$ với $(O)$; $AO$ cắt $BC$ tại $D$; $S$ là trung điểm của $EF$. Chứng minh $AD\parallel SM$.
Bài giải:
Bước 1: $\widehat{BKM}=\widehat{EMS}$
- $\triangle KBC\backsim\triangle MEF$ (câu @E3.3), $M$, $S$ là trung điểm $BC$, $EF$ $\Rightarrow\dfrac{KB}{ME}=\dfrac{BC}{EF}=\dfrac{BM}{ES}$
- $\widehat{KBM}=\widehat{MES}$ $\Rightarrow\triangle KBM\backsim\triangle MES$ (c.g.c)
- $\Rightarrow\widehat{BKM}=\widehat{EMS}$
Bước 2: $\widehat{EMS}=\widehat{ACB}$
- $\widehat{BKM}=\widehat{BKA}=\widehat{ACB}$ (góc nội tiếp cùng chắn cung $\overset\frown{AB}$)
Bước 3: $\widehat{OAB}=90^\circ-\widehat{ACB}$
- $\widehat{AOB}=2\widehat{ACB}$, $OA=OB$ $\Rightarrow\widehat{OAB}=90^\circ-\widehat{ACB}$
Bước 4: $SM\parallel AO$
- $SM$ cắt $AB$ tại $T$; $ME\perp AB$ $\Rightarrow\widehat{ETM}=90^\circ-\widehat{EMS}=90^\circ-\widehat{ACB}=\widehat{OAB}$
- $\widehat{ETM}=\widehat{OAB}$ (hai góc đồng vị) $\Rightarrow SM\parallel AO$
Vậy $AD\parallel SM$.

[HÌNH: e3-c5]

##VD
Lấy điểm $P$ trên cung nhỏ $BC$ của $(O)$. Gọi $X$, $Y$, $Z$ lần lượt là hình chiếu của $P$ trên $BC$, $AB$, $AC$. Chứng minh các tứ giác $PXBY$ và $PXCZ$ nội tiếp.
Bài giải:
Bước 1: $PXBY$ nội tiếp
- $\widehat{PXB}=\widehat{PYB}=90^\circ$ $\Rightarrow P$, $X$, $B$, $Y$ cùng thuộc đường tròn đường kính $PB$ (trung tuyến ứng với cạnh huyền)
Bước 2: $PXCZ$ nội tiếp
- $\widehat{PXC}=\widehat{PZC}=90^\circ$ $\Rightarrow P$, $X$, $C$, $Z$ cùng thuộc đường tròn đường kính $PC$ (trung tuyến ứng với cạnh huyền)
Vậy các tứ giác $PXBY$ và $PXCZ$ nội tiếp.

[HÌNH: e3-c6]

##VD
Lấy điểm $P$ trên cung nhỏ $BC$ của $(O)$. Gọi $X$, $Y$, $Z$ lần lượt là hình chiếu của $P$ trên $BC$, $AB$, $AC$. Chứng minh $PY\cdot PC=PZ\cdot PB$.
Bài giải:
Bước 1: $\widehat{PBY}=\widehat{PCZ}$
- $ABPC$ nội tiếp $\Rightarrow\widehat{PBY}=\widehat{PCA}$ (cùng bù với $\widehat{ABP}$)
- $Z\in CA$ $\Rightarrow\widehat{PCA}=\widehat{PCZ}$
Bước 2: $\triangle PYB\backsim\triangle PZC$
- $\widehat{PYB}=\widehat{PZC}=90^\circ$, $\widehat{PBY}=\widehat{PCZ}$ $\Rightarrow\triangle PYB\backsim\triangle PZC$ (g.g)
Bước 3: Hệ thức
- $\dfrac{PY}{PZ}=\dfrac{PB}{PC}$ $\Rightarrow PY\cdot PC=PZ\cdot PB$

[HÌNH: e3-c7]

##VD
Lấy điểm $P$ trên cung nhỏ $BC$ của $(O)$. Gọi $X$, $Y$, $Z$ lần lượt là hình chiếu của $P$ trên $BC$, $AB$, $AC$. Chứng minh $X$, $Y$, $Z$ thẳng hàng (đường thẳng Simson).
Bài giải:
Bước 1: $\widehat{PXY}=\widehat{PBY}$
- $PXBY$ nội tiếp (câu @E3.5) $\Rightarrow\widehat{PXY}=\widehat{PBY}$ (góc nội tiếp cùng chắn cung $\overset\frown{PY}$)
Bước 2: $\widehat{PXZ}=180^\circ-\widehat{PCZ}$
- $PXCZ$ nội tiếp (câu @E3.5), $X$ và $C$ ở hai phía của $PZ$ $\Rightarrow\widehat{PXZ}+\widehat{PCZ}=180^\circ$ (tứ giác nội tiếp)
Bước 3: Thẳng hàng
- $\widehat{PBY}=\widehat{PCZ}$ (câu @E3.6) $\Rightarrow\widehat{PXY}+\widehat{PXZ}=\widehat{PBY}+180^\circ-\widehat{PCZ}$ $=180^\circ$
- hai góc kề bù $\Rightarrow Y, X, Z$ thẳng hàng
Vậy $X, Y, Z$ thẳng hàng.

[HÌNH: e3-c8]

##VD
Gọi $U$, $V$, $W$ lần lượt là hình chiếu của $A$ trên $BC$ và trên hai tiếp tuyến của $(O)$ tại $B$, $C$. Chứng minh tứ giác $AUBV$ nội tiếp.
Bài giải:
Gọi $J$ là trung điểm của $AB$.
Bước 1: $JU=JA=JB$
- $\widehat{AUB}=90^\circ$ ($AU\perp BC$) $\Rightarrow JU=\dfrac{AB}{2}$ (trung tuyến ứng với cạnh huyền)
Bước 2: $JV=JA=JB$
- $\widehat{AVB}=90^\circ$ ($AV\perp BV$, $BV$ là tiếp tuyến) $\Rightarrow JV=\dfrac{AB}{2}$ (trung tuyến ứng với cạnh huyền)
Vậy $JA=JU=JB=JV$ $\Rightarrow A, U, B, V\in(J)$.

[HÌNH: e3-c9]

##VD
Gọi $U$, $V$, $W$ lần lượt là hình chiếu của $A$ trên $BC$ và trên hai tiếp tuyến của $(O)$ tại $B$, $C$. Chứng minh $\widehat{AUW}=\widehat{ABC}$.
Bài giải:
Bước 1: $AUCW$ nội tiếp
- $\widehat{AUC}=\widehat{AWC}=90^\circ$ $\Rightarrow A$, $U$, $C$, $W$ cùng thuộc đường tròn đường kính $AC$ (trung tuyến ứng với cạnh huyền)
Bước 2: $\widehat{AUW}=\widehat{ACW}$
- $AUCW$ nội tiếp $\Rightarrow\widehat{AUW}=\widehat{ACW}$ (góc nội tiếp cùng chắn cung $\overset\frown{AW}$)
Bước 3: $\widehat{ACW}=\widehat{ABC}$
- $OC\perp CW$ ($CW$ là tiếp tuyến) $\Rightarrow\widehat{ACW}=90^\circ-\widehat{OCA}$
- $OA=OC$ $\Rightarrow\widehat{OCA}=90^\circ-\dfrac12\widehat{AOC}$ $\Rightarrow\widehat{ACW}=\dfrac12\widehat{AOC}$
- $\widehat{ABC}=\dfrac12\widehat{AOC}$ (góc nội tiếp và góc ở tâm cùng chắn cung $\overset\frown{AC}$) $\Rightarrow\widehat{ACW}=\widehat{ABC}$
Vậy $\widehat{AUW}=\widehat{ABC}$.

[HÌNH: e3-c10]

##VD
Gọi $U$, $V$, $W$ lần lượt là hình chiếu của $A$ trên $BC$ và trên hai tiếp tuyến của $(O)$ tại $B$, $C$. Chứng minh $AU^2=AV\cdot AW$.
Bài giải:
Bước 1: $\widehat{AVU}=\widehat{AUW}$
- $AUBV$ nội tiếp (câu @E3.8) $\Rightarrow\widehat{AVU}=\widehat{ABU}=\widehat{ABC}$ (góc nội tiếp cùng chắn cung $\overset\frown{AU}$)
- $\widehat{AUW}=\widehat{ABC}$ (câu @E3.9)
Bước 2: $\widehat{AUV}=\widehat{AWU}$
- $AUBV$ nội tiếp $\Rightarrow\widehat{AUV}=\widehat{ABV}$ (góc nội tiếp cùng chắn cung $\overset\frown{AV}$)
- $OB\perp BV$, $OA=OB$ $\Rightarrow\widehat{ABV}=90^\circ-\widehat{OBA}=\dfrac12\widehat{AOB}=\widehat{ACB}$ (làm như bước 3 câu @E3.9)
- $AUCW$ nội tiếp (câu @E3.9) $\Rightarrow\widehat{AWU}=\widehat{ACU}=\widehat{ACB}$ (góc nội tiếp cùng chắn cung $\overset\frown{AU}$)
Bước 3: Hệ thức
- $\triangle AVU\backsim\triangle AUW$ (g.g) $\Rightarrow\dfrac{AV}{AU}=\dfrac{AU}{AW}$ $\Rightarrow AU^2=AV\cdot AW$

# PHẦN 7. MÔ HÌNH F — TAM GIÁC VUÔNG VÀ ĐƯỜNG TRÒN ĐƯỜNG KÍNH MỘT CẠNH

### 7.1. Bài toán F1 — Chuỗi gốc

##TC Đề bài
Cho $\triangle ABC$ vuông tại $A$. Lấy điểm $M$ trên cạnh $AC$ ($M$ khác $A$, $C$). Đường tròn $(O)$ đường kính $MC$ cắt $BC$ tại $E$, cắt đường thẳng $BM$ tại $D$ ($E\ne C$, $D\ne M$).

[HÌNH: f1-c1]

##VD
Chứng minh tứ giác $ABCD$ nội tiếp.
Bài giải:
Gọi $J$ là trung điểm của $BC$.
Bước 1: $JA=JB=JC$
- $\widehat{BAC}=90^\circ$ $\Rightarrow JA=\dfrac{BC}{2}$ (trung tuyến ứng với cạnh huyền)
Bước 2: $JD=\dfrac{BC}{2}$
- $\widehat{MDC}=90^\circ$ (góc nội tiếp chắn nửa đường tròn $(O)$) $\Rightarrow\widehat{BDC}=90^\circ$ ($M$ nằm giữa $B$ và $D$)
- $\Rightarrow JD=\dfrac{BC}{2}$ (trung tuyến ứng với cạnh huyền)
Vậy $JA=JB=JC=JD$ $\Rightarrow A, B, C, D\in(J)$.

[HÌNH: f1-c2]

##VD
Chứng minh $\triangle BDE\backsim\triangle BCM$.
Bài giải:
Bước 1: $\widehat{BDE}=\widehat{BCM}$
- $\widehat{MDE}=\widehat{MCE}$ (góc nội tiếp cùng chắn cung $\overset\frown{ME}$)
- $M\in BD$, $E\in BC$ $\Rightarrow\widehat{BDE}=\widehat{BCM}$
Bước 2: $\triangle BDE\backsim\triangle BCM$
- $\widehat{BDE}=\widehat{BCM}$, chung $\widehat{B}$ $\Rightarrow\triangle BDE\backsim\triangle BCM$ (g.g)
Vậy $\triangle BDE\backsim\triangle BCM$.

[HÌNH: f1-c3]

##VD
Chứng minh $\widehat{ABD}=\widehat{MED}$.
Bài giải:
Bước 1: $\widehat{ABD}=\widehat{ACD}$
- $ABCD$ nội tiếp (câu @F1.1) $\Rightarrow\widehat{ABD}=\widehat{ACD}$ (góc nội tiếp cùng chắn cung $\overset\frown{AD}$)
Bước 2: $\widehat{ACD}=\widehat{MED}$
- $M\in CA$ $\Rightarrow\widehat{ACD}=\widehat{MCD}$
- $\widehat{MCD}=\widehat{MED}$ (góc nội tiếp của $(O)$ cùng chắn cung $\overset\frown{MD}$)
Vậy $\widehat{ABD}=\widehat{MED}$.

[HÌNH: f1-c4]

##VD
Chứng minh ba đường thẳng $AB$, $EM$, $CD$ đồng quy.
Bài giải:
Gọi $Q$ là giao điểm của $AB$ và $CD$.
Bước 1: $M$ là trực tâm của $\triangle QBC$
- $CA\perp AB$ $\Rightarrow CM$ ($=CA$) là đường cao hạ từ $C$ của $\triangle QBC$
- $\widehat{BDC}=90^\circ$ (câu @F1.1) $\Rightarrow BM$ ($=BD$) là đường cao hạ từ $B$ của $\triangle QBC$
- $CM$ cắt $BM$ tại $M$ $\Rightarrow M$ là trực tâm của $\triangle QBC$
Bước 2: $Q$, $M$, $E$ thẳng hàng
- $QM\perp BC$ (đường cao thứ ba), $ME\perp BC$ ($\widehat{MEC}=90^\circ$) $\Rightarrow Q, M, E$ thẳng hàng
Vậy $AB$, $EM$, $CD$ cùng đi qua $Q$.

[HÌNH: f1-c5]

##VD
Đường thẳng $AD$ cắt $(O)$ tại $S$ ($S\ne D$). Chứng minh $AC$ là tia phân giác của $\widehat{SCB}$.
Bài giải:
Bước 1: $\widehat{ACS}=\widehat{ADM}$
- $MDSC$ nội tiếp $(O)$ $\Rightarrow\widehat{ADM}=\widehat{MCS}$ (cùng bù với $\widehat{MDS}$)
- $M\in AC$ $\Rightarrow\widehat{MCS}=\widehat{ACS}$ $\Rightarrow\widehat{ADM}=\widehat{ACS}$
Bước 2: $\widehat{ACS}=\widehat{ACB}$
- $M$ nằm giữa $B$ và $D$ $\Rightarrow\widehat{ADM}=\widehat{ADB}$
- $ABCD$ nội tiếp (câu @F1.1) $\Rightarrow\widehat{ADB}=\widehat{ACB}$ (góc nội tiếp cùng chắn cung $\overset\frown{AB}$)
Bước 3: $CA$ là tia phân giác của $\widehat{SCB}$
- $M\in AC$, $M$ nằm giữa $B$ và $D$ $\Rightarrow B$, $D$ khác phía đối với $AC$; $S$ thuộc tia $AD$ $\Rightarrow S$, $B$ khác phía đối với $AC$
- $\widehat{SCA}=\widehat{ACB}$ $\Rightarrow CA$ là tia phân giác của $\widehat{SCB}$
Vậy $AC$ là tia phân giác của $\widehat{SCB}$.

[HÌNH: f1-c6]

##VD
(Nâng cao) Chứng minh $DM$ là tia phân giác của $\widehat{ADE}$.
Bài giải:
Bước 1: $\widehat{MDE}=\widehat{ACB}$
- $\widehat{MDE}=\widehat{MCE}$ (góc nội tiếp cùng chắn cung $\overset\frown{ME}$)
- $E\in CB$, $M\in CA$ $\Rightarrow\widehat{MCE}=\widehat{ACB}$
Bước 2: $\widehat{ADM}=\widehat{ACB}$
- $M\in DB$ $\Rightarrow\widehat{ADM}=\widehat{ADB}$
- $ABCD$ nội tiếp (câu @F1.1) $\Rightarrow\widehat{ADB}=\widehat{ACB}$ (góc nội tiếp cùng chắn cung $\overset\frown{AB}$)
Vậy $\widehat{ADM}=\widehat{MDE}$ $\Rightarrow DM$ là tia phân giác của $\widehat{ADE}$.

[HÌNH: f1-c7]

##VD
(Nâng cao) Chứng minh $M$ là tâm đường tròn nội tiếp $\triangle ADE$.
Bài giải:
Bước 1: $DM$ là phân giác của $\widehat{ADE}$
- câu @F1.6
Bước 2: $AM$ là phân giác của $\widehat{DAE}$
- $\widehat{DAM}=\widehat{DAC}=\widehat{DBC}$ ($ABCD$ nội tiếp, góc nội tiếp cùng chắn cung $\overset\frown{DC}$)
- $\widehat{DBC}=\widehat{MBE}$ ($M\in BD$, $E\in BC$)
- $\widehat{BAM}=\widehat{BEM}=90^\circ$ $\Rightarrow A$, $B$, $E$, $M$ cùng thuộc đường tròn đường kính $BM$ (trung tuyến ứng với cạnh huyền)
- $\Rightarrow\widehat{MBE}=\widehat{MAE}$ (góc nội tiếp cùng chắn cung $\overset\frown{ME}$)
- $\Rightarrow\widehat{DAM}=\widehat{MAE}$
Vậy $M$ là giao điểm hai đường phân giác $DM$, $AM$ của $\triangle ADE$ $\Rightarrow M$ là tâm đường tròn nội tiếp $\triangle ADE$.

[HÌNH: f1-c8]

##VD
(Nâng cao) Đường thẳng $AD$ cắt $(O)$ tại $S$ ($S\ne D$). $MD$ cắt $CS$ tại $K$, $MS$ cắt $CD$ tại $H$. Chứng minh $KH\parallel SE$.
Bài giải:
Bước 1: $KH\perp MC$
- $\widehat{MSC}=90^\circ$ (góc nội tiếp chắn nửa đường tròn) $\Rightarrow MS\perp CK$
- $\widehat{MDC}=90^\circ$ $\Rightarrow CD\perp MK$
- $MS$ cắt $CD$ tại $H$ $\Rightarrow H$ là trực tâm của $\triangle KMC$ $\Rightarrow KH\perp MC$
Bước 2: $SE\perp MC$
- $\widehat{SCM}=\widehat{MCE}$ (câu @F1.5) $\Rightarrow M$ là điểm chính giữa cung $\overset\frown{SE}$
- $MC$ đi qua tâm $O$ $\Rightarrow MC\perp SE$ (điểm chính giữa cung)
Vậy $KH\parallel SE$ (cùng $\perp MC$).

[HÌNH: f1-c9]

##VD
(Nâng cao) Tiếp tuyến tại $C$ của $(O)$ cắt $AD$, $AE$ lần lượt tại $X$, $Y$. Chứng minh $C$ là trung điểm của $XY$.
Bài giải:
Bước 1: $XY\perp AC$
- $O\in AC$, $XY$ là tiếp tuyến tại $C$ $\Rightarrow XY\perp OC$ $\Rightarrow XY\perp AC$
Bước 2: $AC$ là phân giác của $\widehat{XAY}$
- $AM$ là phân giác của $\widehat{DAE}$ (câu @F1.7), $X\in AD$, $Y\in AE$ $\Rightarrow AC$ là phân giác của $\widehat{XAY}$
Bước 3: Kết luận
- $AC$ vừa là đường cao vừa là phân giác của $\triangle AXY$ $\Rightarrow\triangle AXY$ cân tại $A$ $\Rightarrow C$ là trung điểm của $XY$

### 7.2. Bài toán F2 — Đường tròn đường kính $AB$, $AH\perp OC$

##TC Đề bài
Cho $\triangle ABC$ vuông tại $A$. Đường tròn $(O)$ đường kính $AB$ cắt $BC$ tại $D$ ($D\ne B$). Kẻ $AH\perp OC$ tại $H$; $AH$ cắt $BC$ tại $M$.

[HÌNH: f2-c1]

##VD
Chứng minh tứ giác $ACDH$ nội tiếp và $\widehat{CHD}=\widehat{ABC}$.
Bài giải:
Gọi $J$ là trung điểm của $AC$.
Bước 1: $ACDH$ nội tiếp
- $\widehat{ADB}=90^\circ$ (góc nội tiếp chắn nửa đường tròn) $\Rightarrow\widehat{ADC}=90^\circ$ $\Rightarrow JD=\dfrac{AC}{2}$ (trung tuyến ứng với cạnh huyền)
- $\widehat{AHC}=90^\circ$ $\Rightarrow JH=\dfrac{AC}{2}$ (trung tuyến ứng với cạnh huyền)
- $JA=JC=\dfrac{AC}{2}$ $\Rightarrow A, C, D, H\in(J)$
Bước 2: $\widehat{CHD}=\widehat{ABC}$
- $\widehat{CHD}=\widehat{CAD}$ (góc nội tiếp cùng chắn cung $\overset\frown{CD}$)
- $\widehat{CAD}=90^\circ-\widehat{ACB}=\widehat{ABC}$ ($\triangle ABC$ vuông tại $A$, $AD\perp BC$)
Vậy $\widehat{CHD}=\widehat{ABC}$.

[HÌNH: f2-c2]

##VD
Chứng minh $OH\cdot OC=R^2$ và $\triangle OHB\backsim\triangle OBC$.
Bài giải:
Bước 1: $OH\cdot OC=R^2$
- $\widehat{OHA}=\widehat{OAC}=90^\circ$, $\widehat{AOC}$ chung $\Rightarrow\triangle OAH\backsim\triangle OCA$ (g.g)
- $\Rightarrow\dfrac{OA}{OC}=\dfrac{OH}{OA}$ $\Rightarrow OA^2=OH\cdot OC$
- $OA=R$ $\Rightarrow OH\cdot OC=R^2$
Bước 2: $\triangle OHB\backsim\triangle OBC$
- $OB=R$ $\Rightarrow OH\cdot OC=OB^2$ $\Rightarrow\dfrac{OH}{OB}=\dfrac{OB}{OC}$
- chung $\widehat{O}$ $\Rightarrow\triangle OHB\backsim\triangle OBC$ (c.g.c)

[HÌNH: f2-c3]

##VD
Chứng minh $CA^2=CH\cdot CO=CD\cdot CB$.
Bài giải:
Bước 1: $CA^2=CH\cdot CO$
- $\widehat{CHA}=\widehat{CAO}=90^\circ$, $\widehat{ACO}$ chung $\Rightarrow\triangle CAH\backsim\triangle COA$ (g.g)
- $\Rightarrow\dfrac{CA}{CO}=\dfrac{CH}{CA}$ $\Rightarrow CA^2=CH\cdot CO$
Bước 2: $CA^2=CD\cdot CB$
- $\widehat{ADB}=90^\circ$ (góc nội tiếp chắn nửa đường tròn) $\Rightarrow\widehat{CDA}=\widehat{CAB}=90^\circ$
- $\widehat{ACB}$ chung $\Rightarrow\triangle CAD\backsim\triangle CBA$ (g.g) $\Rightarrow\dfrac{CA}{CB}=\dfrac{CD}{CA}$ $\Rightarrow CA^2=CD\cdot CB$
Vậy $CA^2=CH\cdot CO=CD\cdot CB$.

[HÌNH: f2-c4]

##VD
(Nâng cao) Chứng minh $HM$ là tia phân giác của $\widehat{BHD}$.
Bài giải:
Bước 1: $\widehat{OHB}=\widehat{CHD}$
- $\triangle OHB\backsim\triangle OBC$ (câu @F2.2) $\Rightarrow\widehat{OHB}=\widehat{OBC}$
- $\widehat{OBC}=\widehat{ABC}$ ($O\in AB$), $\widehat{ABC}=\widehat{CHD}$ (câu @F2.1)
- $\Rightarrow\widehat{OHB}=\widehat{CHD}$
Bước 2: $\widehat{BHM}=\widehat{MHD}$
- $HM\perp OC$ ($AH\perp OC$) $\Rightarrow\widehat{BHM}=90^\circ-\widehat{OHB}$, $\widehat{MHD}=90^\circ-\widehat{CHD}$
- $\widehat{OHB}=\widehat{CHD}$ $\Rightarrow\widehat{BHM}=\widehat{MHD}$
Vậy $HM$ là tia phân giác của $\widehat{BHD}$.

[HÌNH: f2-c5]

##VD
(Nâng cao) Gọi $K$ là trung điểm của $BD$. Chứng minh $MB\cdot MD=MK\cdot MC$.
Bài giải:
Bước 1: $\dfrac{MB}{MD}=\dfrac{CB}{CD}$
- $HM$ là phân giác của $\widehat{BHD}$ (câu @F2.4) $\Rightarrow\dfrac{MB}{MD}=\dfrac{HB}{HD}$ (tính chất đường phân giác)
- $\triangle OHB\backsim\triangle OBC$ (câu @F2.2) $\Rightarrow\dfrac{HB}{BC}=\dfrac{OB}{OC}$ $\Rightarrow HB=\dfrac{CB\cdot OB}{CO}$
- $\widehat{CHD}=\widehat{CBO}$ (câu @F2.1), chung $\widehat{C}$ $\Rightarrow\triangle CHD\backsim\triangle CBO$ (g.g) $\Rightarrow HD=\dfrac{OB\cdot CH}{CB}$
- $\Rightarrow\dfrac{HB}{HD}=\dfrac{CB^2}{CH\cdot CO}=\dfrac{CB^2}{CD\cdot CB}=\dfrac{CB}{CD}$ (câu @F2.3) $\Rightarrow\dfrac{MB}{MD}=\dfrac{CB}{CD}$
Bước 2: $CM\cdot(MB-MD)=2\,MB\cdot MD$
- $CB=CM+MB$, $CD=CM-MD$ $\Rightarrow MB\,(CM-MD)=MD\,(CM+MB)$
- $\Rightarrow CM\cdot MB-MB\cdot MD=CM\cdot MD+MB\cdot MD$
- $\Rightarrow CM\,(MB-MD)=2\,MB\cdot MD$
Bước 3: $MB\cdot MD=MK\cdot MC$
- $K$ là trung điểm $BD$, $M$ nằm giữa $D$ và $K$ $\Rightarrow MK=\dfrac{MB-MD}{2}$
- $\Rightarrow MB\cdot MD=CM\cdot\dfrac{MB-MD}{2}=MK\cdot MC$

[HÌNH: f2-c6]

##VD
(Nâng cao) $AH$ cắt $(O)$ tại điểm thứ hai $E$. Chứng minh $CE$ là tiếp tuyến của $(O)$.
Bài giải:
Bước 1: $OC$ là trung trực của $AE$
- $OH\perp AE$ tại $H$ $\Rightarrow H$ là trung điểm $AE$ (đường kính vuông góc với dây)
- $\Rightarrow OC$ là trung trực của $AE$ $\Rightarrow CA=CE$
Bước 2: $CE\perp OE$
- $OA=OE$, $CA=CE$, chung $OC$ $\Rightarrow\triangle OAC=\triangle OEC$ (c.c.c)
- $\Rightarrow\widehat{OEC}=\widehat{OAC}=90^\circ$
Vậy $CE\perp OE$ tại $E\in(O)$ $\Rightarrow CE$ là tiếp tuyến của $(O)$.

[HÌNH: f2-c7]

##VD
(Nâng cao) $AH$ cắt $(O)$ tại điểm thứ hai $E$. Chứng minh $EH^2=DE^2+DH^2$.
Bài giải:
Bước 1: $\widehat{ADE}=180^\circ-\widehat{AOC}$
- $OA=OE$, $OH\perp AE$ $\Rightarrow OC$ là phân giác của $\widehat{AOE}$ $\Rightarrow\widehat{AOC}=\dfrac{\widehat{AOE}}{2}$
- $\widehat{ABE}=\dfrac{\widehat{AOE}}{2}=\widehat{AOC}$ (góc nội tiếp bằng nửa góc ở tâm)
- $ABED$ nội tiếp $\Rightarrow\widehat{ADE}=180^\circ-\widehat{ABE}=180^\circ-\widehat{AOC}$
Bước 2: $\widehat{ADH}=\widehat{ACO}$
- $ACDH$ nội tiếp (câu @F2.1) $\Rightarrow\widehat{ADH}=\widehat{ACH}$ (góc nội tiếp cùng chắn cung $\overset\frown{AH}$)
- $H\in OC$ $\Rightarrow\widehat{ACH}=\widehat{ACO}$
Bước 3: $\widehat{HDE}=90^\circ$
- $\widehat{HDE}=\widehat{ADE}-\widehat{ADH}=180^\circ-\widehat{AOC}-\widehat{ACO}$
- $\triangle OAC$ vuông tại $A$ $\Rightarrow\widehat{AOC}+\widehat{ACO}=90^\circ$ $\Rightarrow\widehat{HDE}=90^\circ$
Vậy $\triangle HDE$ vuông tại $D$ $\Rightarrow EH^2=DE^2+DH^2$ (Pythagore).
