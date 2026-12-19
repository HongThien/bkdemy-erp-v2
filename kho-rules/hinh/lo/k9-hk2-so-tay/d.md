# PHẦN 5. MÔ HÌNH D — HAI TIẾP TUYẾN VÀ ĐƯỜNG KÍNH QUA MỘT TIẾP ĐIỂM

### 5.1. Bài toán D1 — Chuỗi gốc: đường kính $BD$ và cát tuyến $MED$

##TC Đề bài
Cho đường tròn $(O;R)$ và điểm $M$ nằm ngoài đường tròn. Từ $M$ kẻ hai tiếp tuyến $MA$, $MB$ ($A$, $B$ là các tiếp điểm). Kẻ đường kính $BD$ của $(O)$. Đường thẳng $MD$ cắt $(O)$ tại điểm thứ hai $E$. $MO$ cắt $AB$ tại $H$.

[HÌNH: d1-c1]

##VD
Chứng minh tứ giác $MAOB$ nội tiếp và $OM\parallel AD$.
Bài giải:
Gọi $S$ là trung điểm của $MO$.
Bước 1: $SA=SB=SM=SO$
- $\widehat{MAO}=90^\circ$ (tiếp tuyến $MA$) $\Rightarrow SA=\dfrac{MO}{2}$ (trung tuyến ứng với cạnh huyền)
- $\widehat{MBO}=90^\circ$ (tiếp tuyến $MB$) $\Rightarrow SB=\dfrac{MO}{2}$ (trung tuyến ứng với cạnh huyền)
Bước 2: $OM\perp AB$
- $MA=MB$ (hai tiếp tuyến cắt nhau), $OA=OB$ $\Rightarrow OM$ là trung trực của $AB$
Bước 3: $OM\parallel AD$
- $\widehat{BAD}=90^\circ$ (góc nội tiếp chắn nửa đường tròn) $\Rightarrow AD\perp AB$
- $OM\perp AB$, $AD\perp AB$ $\Rightarrow OM\parallel AD$
Vậy $M,A,O,B\in(S)$ nên $MAOB$ nội tiếp, và $OM\parallel AD$.

##NX Cách cho khác
Đề hay cho nửa đường tròn đường kính $BD$, điểm $A$ thuộc nửa đường tròn, hai tiếp tuyến tại $B$ và $A$ cắt nhau tại $M$ (cùng mô hình, $MD$ cắt nửa đường tròn tại $E$).

[HÌNH: d1-c2]

##VD
Chứng minh $MB^2=ME\cdot MD=MH\cdot MO$ và tứ giác $HEDO$ nội tiếp.
Bài giải:
Bước 1: $MB^2=ME\cdot MD$
- $\widehat{BED}=90^\circ$ (góc nội tiếp chắn nửa đường tròn) $\Rightarrow\widehat{MEB}=90^\circ$
- $\widehat{MEB}=\widehat{MBD}=90^\circ$, chung $\widehat{M}$ $\Rightarrow\triangle MBE\backsim\triangle MDB$ (g.g)
- $\Rightarrow\dfrac{MB}{MD}=\dfrac{ME}{MB}$ $\Rightarrow MB^2=ME\cdot MD$
Bước 2: $MB^2=MH\cdot MO$
- $OM\perp AB$ tại $H$ (câu @D1.1) $\Rightarrow BH\perp MO$
- $\widehat{MHB}=\widehat{MBO}=90^\circ$, $\widehat{BMO}$ chung $\Rightarrow\triangle MBH\backsim\triangle MOB$ (g.g)
- $\Rightarrow\dfrac{MB}{MO}=\dfrac{MH}{MB}$ $\Rightarrow MB^2=MH\cdot MO$
Bước 3: $HEDO$ nội tiếp
- Đường tròn $(EDO)$ cắt tia $MO$ tại điểm thứ hai $H'$ $\Rightarrow\widehat{MH'E}=\widehat{MDO}$ (cùng bù với $\widehat{EH'O}$)
- Chung $\widehat{M}$ $\Rightarrow\triangle MH'E\backsim\triangle MDO$ (g.g) $\Rightarrow MH'\cdot MO=ME\cdot MD$
- $MH\cdot MO=ME\cdot MD$ (bước 1, 2) $\Rightarrow MH'=MH$ $\Rightarrow H'$ trùng $H$
Vậy $MB^2=ME\cdot MD=MH\cdot MO$ và $HEDO$ nội tiếp.

[HÌNH: d1-c3]

##VD
Chứng minh $\widehat{MHE}=\widehat{ODE}$ và $\widehat{HDO}=\widehat{HBE}$.
Bài giải:
Bước 1: $\widehat{MHE}=\widehat{ODE}$
- $\widehat{MHE}+\widehat{EHO}=180^\circ$ (kề bù)
- $\widehat{EHO}+\widehat{EDO}=180^\circ$ ($HEDO$ nội tiếp, câu @D1.2) $\Rightarrow\widehat{MHE}=\widehat{ODE}$
Bước 2: $\widehat{HDO}=\widehat{OMD}$
- $\widehat{OHB}=\widehat{OBM}=90^\circ$, $\widehat{BOM}$ chung $\Rightarrow\triangle OBH\backsim\triangle OMB$ (g.g) $\Rightarrow OB^2=OH\cdot OM$
- $OD=OB$ $\Rightarrow OD^2=OH\cdot OM$ $\Rightarrow\dfrac{OH}{OD}=\dfrac{OD}{OM}$
- chung $\widehat{O}$ $\Rightarrow\triangle OHD\backsim\triangle ODM$ (c.g.c) $\Rightarrow\widehat{HDO}=\widehat{OMD}$
Bước 3: $\widehat{OMD}=\widehat{HBE}$
- $AD\parallel OM$ (câu @D1.1) $\Rightarrow\widehat{OMD}=\widehat{ADM}$ (so le trong)
- $\widehat{ADE}=\widehat{ABE}$ (góc nội tiếp cùng chắn $\overset\frown{AE}$) $\Rightarrow\widehat{OMD}=\widehat{HBE}$
Vậy $\widehat{MHE}=\widehat{ODE}$ và $\widehat{HDO}=\widehat{HBE}$.

[HÌNH: d1-c4]

##VD
(Nâng cao) Kẻ $AK\perp BD$ tại $K$. Chứng minh $AK\cdot OA=MA\cdot KD$.
Bài giải:
Bước 1: $\triangle AKD\backsim\triangle MBO$
- $\widehat{AKD}=\widehat{MBO}=90^\circ$
- $AD\parallel OM$ (câu @D1.1) $\Rightarrow\widehat{ADK}=\widehat{MOB}$ (đồng vị)
- $\Rightarrow\triangle AKD\backsim\triangle MBO$ (g.g)
Bước 2: Tỉ số đồng dạng
- $\dfrac{AK}{MB}=\dfrac{KD}{BO}$ $\Rightarrow AK\cdot BO=MB\cdot KD$
- $MB=MA$, $BO=OA$ $\Rightarrow AK\cdot OA=MA\cdot KD$
Vậy $AK\cdot OA=MA\cdot KD$.

[HÌNH: d1-c5]

##VD
(Nâng cao) Kẻ $AK\perp BD$ tại $K$; $I$ là giao điểm của $MD$ và $AK$. Chứng minh $I$ là trung điểm của $AK$.
Bài giải:
Bước 1: $\dfrac{IK}{MB}=\dfrac{DK}{DB}$
- $AK\perp BD$, $MB\perp BD$ $\Rightarrow IK\parallel MB$
- $\Rightarrow\triangle DIK\backsim\triangle DMB$ $\Rightarrow\dfrac{IK}{MB}=\dfrac{DK}{DB}$
Bước 2: $IK=\dfrac{AK}{2}$
- $DB=2\,OB$ $\Rightarrow IK=\dfrac{MB\cdot DK}{2\,OB}$
- $MB\cdot DK=AK\cdot OB$ (câu @D1.4) $\Rightarrow IK=\dfrac{AK}{2}$
Vậy $I\in AK$, $IK=\dfrac{AK}{2}$ $\Rightarrow I$ là trung điểm của $AK$.

[HÌNH: d1-c6]

##VD
(Nâng cao) Kẻ $AK\perp BD$ tại $K$; $I$ là giao điểm của $MD$ và $AK$. Chứng minh $HI\perp MB$.
Bài giải:
Bước 1: $HI\parallel BD$
- $OM$ là trung trực của $AB$ (câu @D1.1) $\Rightarrow H$ là trung điểm của $AB$
- $I$ là trung điểm của $AK$ (câu @D1.5) $\Rightarrow HI\parallel BK$ (đường trung bình $\triangle ABK$)
Bước 2: $HI\perp MB$
- $MB\perp BD$ (tiếp tuyến), $HI\parallel BD$ $\Rightarrow HI\perp MB$
Vậy $HI\perp MB$.

[HÌNH: d1-c7]

##VD
(Nâng cao) Qua $O$ kẻ đường thẳng vuông góc với $BD$, cắt đường thẳng $AD$ tại $N$. Chứng minh $MNDO$ là hình bình hành.
Bài giải:
Bước 1: $\triangle MBO=\triangle NOD$
- $\widehat{MBO}=\widehat{NOD}=90^\circ$, $OB=OD$
- $MO\parallel ND$ (câu @D1.1) $\Rightarrow\widehat{MOB}=\widehat{NDO}$ (đồng vị)
- $\Rightarrow\triangle MBO=\triangle NOD$ (g.c.g)
Bước 2: $MO=ND$
- $\triangle MBO=\triangle NOD$ $\Rightarrow MO=ND$
Bước 3: $MNDO$ là hình bình hành
- $MO\parallel ND$, $MO=ND$ $\Rightarrow MNDO$ là hình bình hành
Vậy $MNDO$ là hình bình hành.

[HÌNH: d1-c8]

##VD
(Nâng cao) Đường thẳng $EH$ cắt $(O)$ tại điểm thứ hai $X$. Chứng minh $A$, $O$, $X$ thẳng hàng.
Bài giải:
Bước 1: $\widehat{BXE}=\widehat{ODE}$
- $\widehat{BXE}=\widehat{BDE}$ (góc nội tiếp cùng chắn $\overset\frown{BE}$)
- $O\in BD$ $\Rightarrow\widehat{BXE}=\widehat{ODE}$
Bước 2: $XB\parallel OH$
- $\widehat{OHX}=\widehat{MHE}$ (đối đỉnh)
- $\widehat{MHE}=\widehat{ODE}$ (câu @D1.3) $\Rightarrow\widehat{OHX}=\widehat{BXH}$
- $\Rightarrow XB\parallel OH$ (so le trong)
Bước 3: $AX$ là đường kính
- $OH\perp AB$, $XB\parallel OH$ $\Rightarrow\widehat{ABX}=90^\circ$
- $\Rightarrow AX$ là đường kính (góc nội tiếp bằng $90^\circ$)
Vậy $A,O,X$ thẳng hàng.

[HÌNH: d1-c9]

##VD
(Nâng cao) Tia $OM$ cắt $(O)$ tại $P$. Chứng minh $PH\cdot PO=PM\cdot OH$.
Bài giải:
Bước 1: $OH\cdot OM=R^2$
- $\widehat{OHB}=\widehat{OBM}=90^\circ$, $\widehat{BOM}$ chung $\Rightarrow\triangle OBH\backsim\triangle OMB$ (g.g) $\Rightarrow OB^2=OH\cdot OM$
- $OB=R$ $\Rightarrow OH\cdot OM=R^2$
Bước 2: $PH=R-OH$ và $PM=OM-R$
- $OH=\dfrac{R^2}{OM}<R=OP$ $\Rightarrow H$ nằm giữa $O$ và $P$ $\Rightarrow PH=R-OH$
- $P$ nằm giữa $O$ và $M$ $\Rightarrow PM=OM-R$
Bước 3: $PH\cdot PO=PM\cdot OH$
- $PH\cdot PO=(R-OH)\cdot R=R^2-R\cdot OH$
- $R^2=OH\cdot OM$ $\Rightarrow PH\cdot PO=OH(OM-R)=OH\cdot PM$
Vậy $PH\cdot PO=PM\cdot OH$.

[HÌNH: d1-c10]

##VD
(Nâng cao) Lấy $S$ thuộc tia đối của tia $AB$; $L$ là chân đường vuông góc hạ từ $S$ xuống $MB$. Chứng minh $BE$ đi qua trung điểm của $SL$.
Bài giải:
Gọi $Y$ là trung điểm của $SL$.
Bước 1: $\triangle BLS\backsim\triangle OBM$
- $\widehat{BLS}=\widehat{OBM}=90^\circ$
- $\widehat{LBS}=\widehat{MBA}$ ($S\in$ tia $BA$) và $\widehat{MBA}=\widehat{BOM}$ (cùng phụ $\widehat{ABO}$)
- $\Rightarrow\triangle BLS\backsim\triangle OBM$ (g.g) $\Rightarrow\dfrac{LS}{BM}=\dfrac{BL}{OB}$
Bước 2: $\triangle YLB\backsim\triangle MBD$
- $LY=\dfrac{LS}{2}$, $BD=2\,OB$ $\Rightarrow\dfrac{LY}{BM}=\dfrac{BL}{BD}$
- $\widehat{YLB}=\widehat{MBD}=90^\circ$ $\Rightarrow\triangle YLB\backsim\triangle MBD$ (c.g.c) $\Rightarrow\widehat{LBY}=\widehat{BDM}$
Bước 3: $B$, $E$, $Y$ thẳng hàng
- $\widehat{MBD}=90^\circ$ $\Rightarrow\widehat{MBE}=90^\circ-\widehat{EBD}$; $\triangle BED$ vuông tại $E$ $\Rightarrow\widehat{BDE}=90^\circ-\widehat{EBD}$
- $\Rightarrow\widehat{MBE}=\widehat{BDE}=\widehat{BDM}$ $\Rightarrow\widehat{LBY}=\widehat{MBE}$
- $Y$ và $E$ cùng phía đối với $BM$ $\Rightarrow$ hai tia $BY$, $BE$ trùng nhau
Vậy $BE$ đi qua trung điểm $Y$ của $SL$.

##NX Cách cho khác
Đề tuyển sinh vào 10 Hà Nội 2024 cho cùng hình, điểm $S$ thuộc tia đối của tia $AB$ và $L$ là chân đường vuông góc hạ từ $S$ xuống $MB$; hỏi $BE$ đi qua trung điểm $SL$.

[HÌNH: d1-c11]

##VD
(Nâng cao) $BE$ cắt $MO$ tại $F$; $G$ là hình chiếu của $F$ trên $BD$. Chứng minh $\widehat{BHG}=\widehat{BFG}$ và $HG\perp HD$.
Bài giải:
Bước 1: $BGFH$ nội tiếp
- $\widehat{BGF}=90^\circ$ ($FG\perp BD$), $\widehat{BHF}=90^\circ$ ($BH\perp MO$)
- $\widehat{BGF}=\widehat{BHF}=90^\circ$ $\Rightarrow B$, $G$, $F$, $H$ cùng thuộc đường tròn đường kính $BF$ (trung tuyến ứng với cạnh huyền)
Bước 2: $\widehat{BHG}=\widehat{BFG}$
- $BGFH$ nội tiếp $\Rightarrow\widehat{BHG}=\widehat{BFG}$ (góc nội tiếp cùng chắn $\overset\frown{BG}$)
Bước 3: $HG\perp HD$
- $\widehat{HGF}=\widehat{HBF}$ (góc nội tiếp cùng chắn $\overset\frown{HF}$)
- $\widehat{HBE}=\widehat{HDO}$ (câu @D1.3), $G$ thuộc tia $DO$ $\Rightarrow\widehat{HDO}=\widehat{HDG}$
- $F\in BE$ $\Rightarrow\widehat{HGF}=\widehat{HBF}=\widehat{HBE}=\widehat{HDG}$
- $FG\perp BD$ $\Rightarrow\widehat{HGD}=90^\circ-\widehat{HGF}$ $\Rightarrow\widehat{HGD}+\widehat{HDG}=90^\circ$
- $\triangle HGD$ có $\widehat{HGD}+\widehat{HDG}=90^\circ$ $\Rightarrow\widehat{GHD}=90^\circ$
Vậy $\widehat{BHG}=\widehat{BFG}$ và $HG\perp HD$.

[HÌNH: d1-c12]

##VD
Gọi $J$ là giao điểm của $MD$ và $AB$; $T$ là trung điểm của $EB$; $OT$ cắt $AB$ tại $Q$. Chứng minh $OT\parallel ED$ và $Q$ là trung điểm của $JB$.
Bài giải:
Bước 1: $OT\parallel ED$
- $O$, $T$ là trung điểm của $BD$, $BE$ $\Rightarrow OT\parallel DE$ (đường trung bình $\triangle BDE$)
Bước 2: $Q$ là trung điểm của $JB$
- $J\in DE$, $Q\in OT$ $\Rightarrow OQ\parallel DJ$ (bước 1)
- $O$ là trung điểm của $BD$, $OQ\parallel DJ$ $\Rightarrow Q$ là trung điểm của $BJ$ (đường trung bình $\triangle BDJ$)
Vậy $OT\parallel ED$ và $Q$ là trung điểm của $JB$.

[HÌNH: d1-c13]

##VD
(Nâng cao) Gọi $J$ là giao điểm của $MD$ và $AB$; $T$ là trung điểm của $EB$; $OT$ cắt $AB$ tại $Q$. Qua $J$ kẻ đường thẳng vuông góc với $MD$ cắt $BD$ tại $U$; $F$ là giao điểm của $BE$ và $MO$. Chứng minh $F$, $Q$, $U$ thẳng hàng.
Bài giải:
Gọi $Z$ là trung điểm của $FJ$.
Bước 1: $F,E,H,J$ cùng thuộc một đường tròn
- $\widehat{FEJ}=90^\circ$ ($BE\perp MD$) $\Rightarrow ZE=\dfrac{FJ}{2}$ (trung tuyến ứng với cạnh huyền)
- $\widehat{FHJ}=90^\circ$ ($MO\perp AB$) $\Rightarrow ZH=\dfrac{FJ}{2}$ (trung tuyến ứng với cạnh huyền)
- $\Rightarrow ZE=ZH=ZF=ZJ$
Bước 2: $\widehat{EHJ}=\widehat{DBE}$
- $MH\perp HJ$ $\Rightarrow\widehat{EHJ}=90^\circ-\widehat{MHE}$
- $\widehat{MHE}=\widehat{BDE}$ (câu @D1.3), $\triangle BED$ vuông tại $E$ $\Rightarrow\widehat{EHJ}=\widehat{DBE}$
Bước 3: $FJ\parallel BD$
- $\widehat{EFJ}=\widehat{EHJ}$ (góc nội tiếp cùng chắn $\overset\frown{EJ}$) $\Rightarrow\widehat{EFJ}=\widehat{EBD}$
- $\Rightarrow FJ\parallel BD$ (đồng vị)
Bước 4: $BFJU$ là hình bình hành
- $BF\parallel JU$ (cùng $\perp MD$), $FJ\parallel BU$ $\Rightarrow BFJU$ là hình bình hành
Bước 5: $F$, $Q$, $U$ thẳng hàng
- $BFJU$ là hình bình hành $\Rightarrow BJ$, $FU$ cắt nhau tại trung điểm mỗi đường
- $Q$ là trung điểm của $BJ$ (câu @D1.12) $\Rightarrow Q$ là trung điểm của $FU$
Vậy $F$, $Q$, $U$ thẳng hàng.

[HÌNH: d1-c14]

##VD
(Nâng cao) Gọi $W$ là trung điểm của $MH$; $BW$ cắt $(O)$ tại $Z$ ($Z\ne B$). Chứng minh $DH\perp BZ$.
Bài giải:
Bước 1: $AD=2\,OH$
- $OM$ là trung trực của $AB$ (câu @D1.1) $\Rightarrow H$ là trung điểm của $AB$
- $H$, $O$ là trung điểm của $AB$, $BD$ $\Rightarrow AD=2\,OH$ (đường trung bình $\triangle ABD$)
Bước 2: $\dfrac{AD}{AH}=\dfrac{HB}{HW}$
- $\widehat{OHA}=\widehat{AHM}=90^\circ$, $\widehat{OAH}=\widehat{AMH}$ (cùng phụ với $\widehat{MAH}$) $\Rightarrow\triangle OHA\backsim\triangle AHM$ (g.g)
- $\Rightarrow\dfrac{OH}{AH}=\dfrac{AH}{MH}$
- $HB=AH$, $HW=\dfrac{MH}{2}$ $\Rightarrow\dfrac{HB}{HW}=\dfrac{2\,AH}{MH}=\dfrac{2\,OH}{AH}=\dfrac{AD}{AH}$
Bước 3: $\widehat{ADH}=\widehat{HBW}$
- $\widehat{DAH}=\widehat{BHW}=90^\circ$, $\dfrac{DA}{AH}=\dfrac{BH}{HW}$ $\Rightarrow\triangle DAH\backsim\triangle BHW$ (c.g.c)
- $\Rightarrow\widehat{ADH}=\widehat{HBW}$
Bước 4: $DH\perp BZ$
- Gọi $Y$ là giao điểm của $DH$ và $BZ$; $\widehat{BHY}=\widehat{AHD}$ (đối đỉnh)
- $\widehat{ADH}+\widehat{AHD}=90^\circ$ ($\triangle DAH$ vuông tại $A$) $\Rightarrow\widehat{HBY}+\widehat{BHY}=90^\circ$
- $\Rightarrow\widehat{BYH}=90^\circ$
Vậy $DH\perp BZ$.

[HÌNH: d1-c15]

##VD
(Nâng cao) Dây $AV$ vuông góc với $BD$ tại $K$. Kẻ $VI\perp DH$ tại $I$, $KC\perp DA$ tại $C$. Chứng minh $C$, $I$, $V$ thẳng hàng.
Bài giải:
Bước 1: $\widehat{DKI}=\widehat{ABD}-\widehat{BDH}$
- $\widehat{DKV}=\widehat{DIV}=90^\circ$ $\Rightarrow D,K,V,I$ cùng thuộc đường tròn đường kính $DV$ (trung tuyến ứng với cạnh huyền)
- $\Rightarrow\widehat{DKI}=\widehat{DVI}$ (góc nội tiếp cùng chắn $\overset\frown{DI}$)
- $BD\perp AV$ tại trung điểm $K$ (đường kính vuông góc với dây) $\Rightarrow\widehat{VDB}=\widehat{ADB}$
- $\Rightarrow\widehat{DVI}=90^\circ-\widehat{VDB}-\widehat{BDH}$ $=\widehat{ABD}-\widehat{BDH}$ ($\triangle ABD$ vuông tại $A$)
Bước 2: $\widehat{DHK}=\widehat{ABD}-\widehat{BDH}$
- $H$ là trung điểm của $AB$, $\widehat{AKB}=90^\circ$ $\Rightarrow HK=HB$ (trung tuyến ứng với cạnh huyền)
- $\Rightarrow\widehat{HKB}=\widehat{HBK}=\widehat{ABD}$ $\Rightarrow\widehat{DKH}=180^\circ-\widehat{ABD}$
- $\triangle DKH$: $\widehat{DHK}=180^\circ-\widehat{KDH}-\widehat{DKH}=\widehat{ABD}-\widehat{BDH}$
Bước 3: $DK^2=DI\cdot DH$
- $\widehat{DKI}=\widehat{DHK}$ (bước 1, bước 2), chung $\widehat{D}$ $\Rightarrow\triangle DKI\backsim\triangle DHK$ (g.g)
- $\Rightarrow\dfrac{DK}{DH}=\dfrac{DI}{DK}$ $\Rightarrow DK^2=DI\cdot DH$
Bước 4: $DC\cdot DA=DI\cdot DH$
- $\widehat{DCK}=\widehat{DKA}=90^\circ$, chung $\widehat{ADK}$ $\Rightarrow\triangle DKC\backsim\triangle DAK$ (g.g)
- $\Rightarrow\dfrac{DK}{DA}=\dfrac{DC}{DK}$ $\Rightarrow DK^2=DC\cdot DA$
- $DK^2=DI\cdot DH$ (bước 3) $\Rightarrow DC\cdot DA=DI\cdot DH$
Bước 5: $C$, $I$, $V$ thẳng hàng
- $\dfrac{DC}{DH}=\dfrac{DI}{DA}$, chung $\widehat{ADH}$ $\Rightarrow\triangle DCI\backsim\triangle DHA$ (c.g.c)
- $\widehat{DAB}=90^\circ$ (góc nội tiếp chắn nửa đường tròn) $\Rightarrow\widehat{DIC}=\widehat{DAH}=90^\circ$
- $CI\perp DH$, $VI\perp DH$ $\Rightarrow C,I,V$ thẳng hàng
Vậy $C$, $I$, $V$ thẳng hàng.

### 5.2. Bài toán D2 — Ba tiếp tuyến: hai đầu đường kính và điểm $M$

##TC Đề bài
Cho nửa đường tròn $(O)$ đường kính $AB=2R$. Vẽ các tiếp tuyến $Ax$, $By$ của nửa đường tròn (cùng nằm về một phía của $AB$ với nửa đường tròn). Điểm $M$ thuộc nửa đường tròn ($M\ne A,B$); tiếp tuyến tại $M$ cắt $Ax$, $By$ lần lượt tại $C$, $D$. Kẻ $MH\perp AB$ ($H\in AB$).

[HÌNH: d2-c1]

##VD
Chứng minh các tứ giác $ACMO$, $BDMO$ nội tiếp.
Bài giải:
Gọi $N$, $Q$ lần lượt là trung điểm của $OC$, $OD$.
Bước 1: $ACMO$ nội tiếp
- $\widehat{CAO}=90^\circ$ (tiếp tuyến $Ax$) $\Rightarrow NA=\dfrac{OC}{2}$ (trung tuyến ứng với cạnh huyền)
- $\widehat{CMO}=90^\circ$ (tiếp tuyến $CD$) $\Rightarrow NM=\dfrac{OC}{2}$ (trung tuyến ứng với cạnh huyền)
- $\Rightarrow NA=NM=NC=NO$ $\Rightarrow A,C,M,O\in(N)$
Bước 2: $BDMO$ nội tiếp
- $\widehat{DBO}=90^\circ$ (tiếp tuyến $By$) $\Rightarrow QB=\dfrac{OD}{2}$ (trung tuyến ứng với cạnh huyền)
- $\widehat{DMO}=90^\circ$ (tiếp tuyến $CD$) $\Rightarrow QM=\dfrac{OD}{2}$ (trung tuyến ứng với cạnh huyền)
- $\Rightarrow QB=QM=QD=QO$ $\Rightarrow B,D,M,O\in(Q)$
Vậy $ACMO$ và $BDMO$ là các tứ giác nội tiếp.

[HÌNH: d2-c2]

##VD
Chứng minh $\widehat{COD}=90^\circ$ và $AC\cdot BD=R^2$.
Bài giải:
Bước 1: $\widehat{COD}=90^\circ$
- $CA=CM$, $DM=DB$ (hai tiếp tuyến cắt nhau) $\Rightarrow OC$, $OD$ là các tia phân giác của $\widehat{AOM}$, $\widehat{MOB}$
- $\widehat{AOM}+\widehat{MOB}=180^\circ$ (kề bù) $\Rightarrow\widehat{COD}=\dfrac{180^\circ}{2}=90^\circ$
Bước 2: $AC\cdot BD=R^2$
- $AC=CM$, $BD=DM$ (hai tiếp tuyến cắt nhau) $\Rightarrow AC\cdot BD=CM\cdot DM$
- $\widehat{CMO}=\widehat{OMD}=90^\circ$, $\widehat{MCO}=\widehat{MOD}$ (cùng phụ với $\widehat{MOC}$) $\Rightarrow\triangle CMO\backsim\triangle OMD$ (g.g)
- $\Rightarrow\dfrac{CM}{OM}=\dfrac{MO}{MD}$ $\Rightarrow CM\cdot DM=OM^2=R^2$
Vậy $\widehat{COD}=90^\circ$ và $AC\cdot BD=R^2$.

[HÌNH: d2-c3]

##VD
Chứng minh $\widehat{CAM}=\widehat{ODM}$.
Bài giải:
Bước 1: $\widehat{CAM}=\widehat{COM}$
- $ACMO$ nội tiếp (câu @D2.1) $\Rightarrow\widehat{CAM}=\widehat{COM}$ (góc nội tiếp cùng chắn $\overset\frown{CM}$)
Bước 2: $\widehat{COM}=\widehat{ODM}$
- $\widehat{COM}+\widehat{MOD}=90^\circ$ ($\widehat{COD}=90^\circ$, câu @D2.2)
- $\widehat{ODM}+\widehat{MOD}=90^\circ$ ($\triangle OMD$ vuông tại $M$) $\Rightarrow\widehat{COM}=\widehat{ODM}$
Vậy $\widehat{CAM}=\widehat{ODM}$.

[HÌNH: d2-c4]

##VD
Gọi $P$ là giao điểm của $CD$ và $AB$. Chứng minh $PA\cdot PO=PC\cdot PM$.
Bài giải:
Bước 1: $\triangle PAC\backsim\triangle PMO$
- $CA\perp AB$, $OM\perp CD$ (tiếp tuyến) $\Rightarrow\widehat{PAC}=\widehat{PMO}=90^\circ$
- Chung $\widehat{P}$ $\Rightarrow\triangle PAC\backsim\triangle PMO$ (g.g)
Bước 2: Lập tỉ số
- $\dfrac{PA}{PM}=\dfrac{PC}{PO}$ $\Rightarrow PA\cdot PO=PC\cdot PM$
Vậy $PA\cdot PO=PC\cdot PM$.

[HÌNH: d2-c5]

##VD
(Nâng cao) Gọi $P$ là giao điểm của $CD$ và $AB$; $E=AM\cap By$, $F=BM\cap Ax$. Chứng minh $E$, $F$, $P$ thẳng hàng.
Bài giải:
Bước 1: $C$, $D$ là trung điểm của $AF$, $BE$
- $\widehat{AMF}=90^\circ$ (kề bù với $\widehat{AMB}=90^\circ$, góc nội tiếp chắn nửa đường tròn)
- $CA=CM$ (hai tiếp tuyến cắt nhau) $\Rightarrow\widehat{CAM}=\widehat{CMA}$
- $\triangle AMF$ vuông tại $M$ $\Rightarrow\widehat{CFM}=90^\circ-\widehat{CAM}$ $=90^\circ-\widehat{CMA}$ $=\widehat{CMF}$
- $\Rightarrow CF=CM=CA$ $\Rightarrow C$ là trung điểm của $AF$
- Tương tự: $DM=DB$, $\triangle BME$ vuông tại $M$ $\Rightarrow D$ là trung điểm của $BE$
Bước 2: $\dfrac{PB}{PA}=\dfrac{BD}{AC}$
- $BD\parallel AC$ (cùng $\perp AB$) $\Rightarrow\triangle PBD\backsim\triangle PAC$ $\Rightarrow\dfrac{PB}{PA}=\dfrac{BD}{AC}$
Bước 3: Gọi $P'$ là giao điểm của $EF$ và $AB$; $\dfrac{P'B}{P'A}=\dfrac{BD}{AC}$
- $BE\parallel AF$ $\Rightarrow\triangle P'BE\backsim\triangle P'AF$ $\Rightarrow\dfrac{P'B}{P'A}=\dfrac{BE}{AF}$
- $BE=2\,BD$, $AF=2\,AC$ (bước 1) $\Rightarrow\dfrac{P'B}{P'A}=\dfrac{BD}{AC}$
Bước 4: $P'\equiv P$
- $P$, $P'$ cùng nằm trên $AB$, ngoài đoạn $AB$, cùng chia $AB$ theo tỉ số $\dfrac{BD}{AC}$ $\Rightarrow P'\equiv P$
Vậy $E$, $F$, $P$ thẳng hàng.

[HÌNH: d2-c6]

##VD
(Nâng cao) $BC$ cắt $MH$ tại $I$. Chứng minh $I$ là trung điểm của $MH$.
Bài giải:
Bước 1: $\dfrac{CM}{CD}=\dfrac{AH}{AB}$ và $AC\cdot HB=BD\cdot AH$
- $AC\parallel MH\parallel BD$ (cùng $\perp AB$) $\Rightarrow\dfrac{CM}{MD}=\dfrac{AH}{HB}$ (Thales)
- $CM=AC$, $MD=BD$ $\Rightarrow\dfrac{AC}{BD}=\dfrac{AH}{HB}$ $\Rightarrow AC\cdot HB=BD\cdot AH$
- $\dfrac{CM}{MD}=\dfrac{AH}{HB}$ $\Rightarrow\dfrac{CM}{CD}=\dfrac{AH}{AB}$
Bước 2: $IM=\dfrac{BD\cdot AH}{AB}$
- $IM\parallel BD$ $\Rightarrow\triangle CMI\backsim\triangle CDB$ $\Rightarrow\dfrac{IM}{BD}=\dfrac{CM}{CD}$
- $\dfrac{CM}{CD}=\dfrac{AH}{AB}$ (bước 1) $\Rightarrow IM=\dfrac{BD\cdot AH}{AB}$
Bước 3: $IH=\dfrac{AC\cdot HB}{AB}$
- $IH\parallel AC$ $\Rightarrow\triangle BHI\backsim\triangle BAC$ $\Rightarrow\dfrac{IH}{AC}=\dfrac{BH}{BA}$
- $\Rightarrow IH=\dfrac{AC\cdot HB}{AB}$
Bước 4: $IM=IH$
- $AC\cdot HB=BD\cdot AH$ (bước 1) $\Rightarrow IM=IH$
Vậy $I$ nằm trên $MH$, $IM=IH$ $\Rightarrow I$ là trung điểm của $MH$.

##NX Cách cho khác
Đảo: cho $I$ là trung điểm của $MH$, tiếp tuyến $Ax$ cắt $BI$ tại $E$ thì $E$, $M$, $D$ thẳng hàng. Theo câu này, $BC$ đi qua trung điểm $I$ của $MH$ nên $BI$ trùng $BC$, $E\equiv C$, mà $C$, $M$, $D$ thẳng hàng.
