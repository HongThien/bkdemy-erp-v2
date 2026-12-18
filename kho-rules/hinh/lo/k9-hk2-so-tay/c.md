# PHẦN 4. MÔ HÌNH C — HAI TIẾP TUYẾN VÀ MỘT CÁT TUYẾN

### 4.1. Bài toán C1 — Chuỗi hệ thức gốc

##TC Đề bài
Từ điểm $M$ nằm ngoài đường tròn $(O;R)$ kẻ hai tiếp tuyến $MA$, $MB$ ($A$, $B$ là các tiếp điểm) và cát tuyến $MCD$ ($C$ nằm giữa $M$ và $D$, cát tuyến nằm giữa $MA$ và $MO$). $MO$ cắt $AB$ tại $H$.

[HÌNH: c1-c1]

##VD
Chứng minh tứ giác $MAOB$ nội tiếp.
Bài giải:
Bước 1: $\widehat{MAO}=\widehat{MBO}=90^\circ$
- $MA\perp OA$, $MB\perp OB$ (tiếp tuyến) $\Rightarrow\widehat{MAO}=\widehat{MBO}=90^\circ$
Bước 2: $M$, $A$, $O$, $B$ cùng thuộc một đường tròn
- $\widehat{MAO}=\widehat{MBO}=90^\circ$ $\Rightarrow A$, $B$ cùng thuộc đường tròn đường kính $MO$ (trung tuyến ứng với cạnh huyền)
Vậy $MAOB$ nội tiếp đường tròn đường kính $MO$.

[HÌNH: c1-c2]

##VD
Chứng minh $MA^2=MC\cdot MD$.
Bài giải:
Bước 1: $\triangle MAC\backsim\triangle MDA$
- $OA=OC$ $\Rightarrow\widehat{OAC}=90^\circ-\dfrac12\widehat{AOC}$
- $MA\perp OA$ (tiếp tuyến) $\Rightarrow\widehat{MAC}=90^\circ-\widehat{OAC}=\dfrac12\widehat{AOC}$
- $\widehat{ADC}=\dfrac12\widehat{AOC}$ (góc nội tiếp và góc ở tâm cùng chắn $\overset\frown{AC}$) $\Rightarrow\widehat{MAC}=\widehat{MDA}$
- $\widehat{MAC}=\widehat{MDA}$, chung $\widehat{M}$ $\Rightarrow\triangle MAC\backsim\triangle MDA$ (g.g)
Bước 2: Tỉ số đồng dạng
- $\dfrac{MA}{MD}=\dfrac{MC}{MA}$
Vậy $MA^2=MC\cdot MD$.

[HÌNH: c1-c3]

##VD
Chứng minh $MH\cdot MO=MC\cdot MD$, suy ra tứ giác $CHOD$ nội tiếp.
Bài giải:
Bước 1: $MH\cdot MO=MA^2$
- $MA=MB$ (hai tiếp tuyến cắt nhau), $OA=OB$ $\Rightarrow MO$ là trung trực của $AB$ $\Rightarrow AH\perp MO$
- $\widehat{MHA}=\widehat{MAO}=90^\circ$, $\widehat{AMO}$ chung $\Rightarrow\triangle MAH\backsim\triangle MOA$ (g.g)
- $\Rightarrow\dfrac{MA}{MO}=\dfrac{MH}{MA}$ $\Rightarrow MA^2=MH\cdot MO$
Bước 2: $MH\cdot MO=MC\cdot MD$
- $MA^2=MC\cdot MD$ (câu @C1.2) $\Rightarrow MH\cdot MO=MC\cdot MD$
Bước 3: $CHOD$ nội tiếp
- Đường tròn $(CDO)$ cắt tia $MO$ tại điểm thứ hai $H'$ $\Rightarrow\widehat{MH'C}=\widehat{MDO}$ (cùng bù với $\widehat{CH'O}$)
- Chung $\widehat{M}$ $\Rightarrow\triangle MH'C\backsim\triangle MDO$ (g.g) $\Rightarrow MH'\cdot MO=MC\cdot MD$
- $MH\cdot MO=MC\cdot MD$ (bước 2) $\Rightarrow MH'=MH$ $\Rightarrow H'$ trùng $H$
Vậy $CHOD$ nội tiếp.

[HÌNH: c1-c4]

##VD
Chứng minh $\widehat{MHC}=\widehat{ODC}$ và $HA$ là tia phân giác của $\widehat{CHD}$.
Bài giải:
Bước 1: $\widehat{MHC}=\widehat{ODC}$
- $CHOD$ nội tiếp (câu @C1.3) $\Rightarrow\widehat{MHC}=\widehat{ODC}$ (cùng bù với $\widehat{CHO}$)
Bước 2: $\widehat{MHC}=\widehat{OHD}$
- $OC=OD$ $\Rightarrow\widehat{ODC}=\widehat{OCD}$
- $\widehat{OCD}=\widehat{OHD}$ (góc nội tiếp cùng chắn $\overset\frown{OD}$ của $(CHOD)$)
- $\widehat{MHC}=\widehat{ODC}=\widehat{OHD}$
Bước 3: $HA$ là phân giác
- $AB\perp MO$ $\Rightarrow\widehat{CHA}=90^\circ-\widehat{MHC}$, $\widehat{DHA}=90^\circ-\widehat{OHD}$
- $\widehat{MHC}=\widehat{OHD}$ $\Rightarrow\widehat{CHA}=\widehat{DHA}$
Vậy $HA$ là tia phân giác của $\widehat{CHD}$.

[HÌNH: c1-c5]

##VD
Gọi $J$ là giao điểm của đoạn $MO$ với $(O)$. Chứng minh $J$ là tâm đường tròn nội tiếp tam giác $MAB$.
Bài giải:
Bước 1: $MJ$ là phân giác của $\widehat{AMB}$
- $MA$, $MB$ là hai tiếp tuyến cắt nhau $\Rightarrow MO$ là phân giác của $\widehat{AMB}$
Bước 2: $AJ$ là phân giác của $\widehat{MAB}$
- $MA\perp OA$ (tiếp tuyến) $\Rightarrow\widehat{MAJ}=90^\circ-\widehat{OAJ}$
- $MO\perp AB$ ($MO$ là trung trực của $AB$) $\Rightarrow\widehat{JAB}=90^\circ-\widehat{OJA}$
- $OA=OJ$ $\Rightarrow\widehat{OAJ}=\widehat{OJA}$ $\Rightarrow\widehat{MAJ}=\widehat{JAB}$
Vậy $J$ là giao của hai đường phân giác $MJ$, $AJ$ $\Rightarrow J$ là tâm đường tròn nội tiếp $\triangle MAB$.

[HÌNH: c1-c6]

##VD
(Nâng cao) Chứng minh $OH\cdot OM+MC\cdot MD=MO^2$.
Bài giải:
Bước 1: $OH\cdot OM=R^2$
- $\widehat{OHA}=\widehat{OAM}=90^\circ$, $\widehat{AOM}$ chung $\Rightarrow\triangle OAH\backsim\triangle OMA$ (g.g)
- $\Rightarrow\dfrac{OA}{OM}=\dfrac{OH}{OA}$ $\Rightarrow OH\cdot OM=OA^2=R^2$
Bước 2: $MC\cdot MD=MA^2$
- $MC\cdot MD=MA^2$ (câu @C1.2)
Bước 3: Cộng lại
- $\triangle OAM$ vuông tại $A$ $\Rightarrow OA^2+MA^2=MO^2$ (Pythagore)
- $OH\cdot OM+MC\cdot MD=OA^2+MA^2$
Vậy $OH\cdot OM+MC\cdot MD=MO^2$.

[HÌNH: c1-c7]

##VD
(Nâng cao) Gọi $I$ là trung điểm của $AH$. Đường thẳng qua $I$ vuông góc với $OI$ cắt các tia $MA$, $MB$ lần lượt tại $P$, $Q$. Chứng minh tam giác $OPQ$ cân và $Q$ là trung điểm của $MB$.
Bài giải:
Bước 1: $OIAP$ và $OIQB$ nội tiếp
- $\widehat{OIP}=\widehat{OAP}=90^\circ$ $\Rightarrow O$, $I$, $A$, $P$ cùng thuộc đường tròn đường kính $OP$ (trung tuyến ứng với cạnh huyền)
- $\widehat{OIQ}=\widehat{OBQ}=90^\circ$ $\Rightarrow O$, $I$, $B$, $Q$ cùng thuộc đường tròn đường kính $OQ$ (trung tuyến ứng với cạnh huyền)
Bước 2: $\triangle OPQ$ cân tại $O$
- $OIAP$ nội tiếp $\Rightarrow\widehat{OPI}=\widehat{OAI}$ (góc nội tiếp cùng chắn $\overset\frown{OI}$)
- $OIQB$ nội tiếp $\Rightarrow\widehat{OQI}=\widehat{OBI}$ (góc nội tiếp cùng chắn $\overset\frown{OI}$)
- $I\in AB$ $\Rightarrow\widehat{OAI}=\widehat{OAB}$, $\widehat{OBI}=\widehat{OBA}$
- $OA=OB$ $\Rightarrow\widehat{OAB}=\widehat{OBA}$ $\Rightarrow\widehat{OPQ}=\widehat{OQP}$
- $\triangle OPQ$ cân tại $O$
Bước 3: $OI\perp IK$ với $K$ là trung điểm của $MB$
- Gọi $K$, $X$ lần lượt là trung điểm của $MB$, $HB$
- $H$ là trung điểm của $AB$ $\Rightarrow HI=HX=\dfrac{AH}{2}$, $IX=AH$
- $XK\parallel MH$, $XK=\dfrac{MH}{2}$ (đường trung bình $\triangle BHM$) $\Rightarrow XK\perp AB$
- $\widehat{OHA}=\widehat{AHM}=90^\circ$, $\widehat{OAH}=\widehat{AMH}$ (cùng phụ với $\widehat{MAH}$) $\Rightarrow\triangle OHA\backsim\triangle AHM$ (g.g)
- $\Rightarrow OH\cdot MH=AH^2$ $\Rightarrow\dfrac{OH}{IX}=\dfrac{HI}{XK}$
- $\widehat{OHI}=\widehat{IXK}=90^\circ$ $\Rightarrow\triangle OHI\backsim\triangle IXK$ (c.g.c) $\Rightarrow\widehat{HOI}=\widehat{XIK}$
- $\widehat{OIH}+\widehat{HOI}=90^\circ$ ($\triangle OHI$ vuông tại $H$) $\Rightarrow\widehat{OIK}=\widehat{OIH}+\widehat{XIK}=90^\circ$
Bước 4: $K\equiv Q$
- $K\in MB$, $IK\perp OI$ $\Rightarrow K$ thuộc đường thẳng qua $I$ vuông góc với $OI$ $\Rightarrow K\equiv Q$
Vậy $\triangle OPQ$ cân tại $O$ và $Q$ là trung điểm của $MB$.

##NX Cách cho khác
Đề gốc gọi hai giao điểm là $D$, $F$; ở đây đổi thành $P$, $Q$ để không trùng điểm $D$ của cát tuyến.

### 4.2. Bài toán C2 — Trung điểm I của dây CD

##TC Đề bài
Từ điểm $M$ nằm ngoài đường tròn $(O;R)$ kẻ hai tiếp tuyến $MA$, $MB$ ($A$, $B$ là các tiếp điểm) và cát tuyến $MCD$ ($C$ nằm giữa $M$ và $D$, cát tuyến nằm giữa $MA$ và $MO$). $MO$ cắt $AB$ tại $H$. Gọi $I$ là trung điểm của $CD$; $AB$ cắt $CD$ tại $E$.

[HÌNH: c2-c1]

##VD
Chứng minh năm điểm $M$, $A$, $I$, $O$, $B$ cùng thuộc một đường tròn và $IM$ là tia phân giác của $\widehat{AIB}$.
Bài giải:
Bước 1: Năm điểm cùng thuộc một đường tròn
- $I$ là trung điểm của dây $CD$ $\Rightarrow OI\perp CD$ (đường kính vuông góc với dây) $\Rightarrow\widehat{MIO}=90^\circ$
- $\widehat{MAO}=\widehat{MBO}=90^\circ$ (tiếp tuyến)
- $I$, $A$, $B$ cùng nhìn $MO$ dưới góc vuông $\Rightarrow M$, $A$, $I$, $O$, $B$ cùng thuộc đường tròn đường kính $MO$ (trung tuyến ứng với cạnh huyền)
Bước 2: $IM$ là phân giác của $\widehat{AIB}$
- $MA=MB$ (hai tiếp tuyến cắt nhau) $\Rightarrow\overset\frown{MA}=\overset\frown{MB}$ (trong đường tròn đường kính $MO$)
- $\widehat{AIM}=\widehat{MIB}$ (góc nội tiếp chắn hai cung bằng nhau)
Vậy $IM$ là tia phân giác của $\widehat{AIB}$.

[HÌNH: c2-c2]

##VD
Cho $MO=2R$. Tính $MA$ theo $R$ và số đo $\widehat{MAB}$.
Bài giải:
Bước 1: Tính $MA$
- $\triangle MAO$ vuông tại $A$ $\Rightarrow MA^2=MO^2-OA^2=4R^2-R^2=3R^2$ (Pythagore)
- $MA=R\sqrt3$
Bước 2: Tính $\widehat{MAB}$
- $\sin\widehat{AMO}=\dfrac{OA}{MO}=\dfrac12$ $\Rightarrow\widehat{AMO}=30^\circ$
- $MO$ là phân giác của $\widehat{AMB}$ $\Rightarrow\widehat{AMB}=60^\circ$
- $MA=MB$, $\widehat{AMB}=60^\circ$ $\Rightarrow\triangle MAB$ đều
Vậy $MA=R\sqrt3$ và $\widehat{MAB}=60^\circ$.

[HÌNH: c2-c3]

##VD
Chứng minh $ME\cdot MI=MC\cdot MD=MH\cdot MO$.
Bài giải:
Bước 1: $ME\cdot MI=MH\cdot MO$
- $AB\perp MO$ $\Rightarrow\widehat{MHE}=90^\circ$
- $OI\perp CD$ (câu @C2.1) $\Rightarrow\widehat{MIO}=90^\circ$
- $\widehat{MHE}=\widehat{MIO}$, chung $\widehat{M}$ $\Rightarrow\triangle MHE\backsim\triangle MIO$ (g.g) $\Rightarrow\dfrac{MH}{MI}=\dfrac{ME}{MO}$
- $ME\cdot MI=MH\cdot MO$
Bước 2: $MH\cdot MO=MC\cdot MD$
- $MH\cdot MO=MC\cdot MD$ (câu @C1.3)
Vậy $ME\cdot MI=MC\cdot MD=MH\cdot MO$.

[HÌNH: c2-c4]

##VD
(Nâng cao) Chứng minh $\dfrac1{MC}+\dfrac1{MD}=\dfrac2{ME}$.
Bài giải:
Bước 1: $MC+MD=2MI$
- $I$ là trung điểm của $CD$ $\Rightarrow MI=MC+\dfrac{CD}{2}$, $MD=MC+CD$
- $MC+MD=2MC+CD=2MI$
Bước 2: $MC\cdot MD=ME\cdot MI$
- $MC\cdot MD=ME\cdot MI$ (câu @C2.3)
Bước 3: Tính tổng
- $\dfrac1{MC}+\dfrac1{MD}=\dfrac{MC+MD}{MC\cdot MD}=\dfrac{2MI}{ME\cdot MI}=\dfrac2{ME}$
Vậy $\dfrac1{MC}+\dfrac1{MD}=\dfrac2{ME}$.

[HÌNH: c2-c5]

##VD
(Nâng cao) Gọi $X$ là chân đường vuông góc hạ từ $A$ xuống $CD$. Chứng minh $\widehat{OAH}=\widehat{IAX}$.
Bài giải:
Bước 1: $\widehat{OAH}=90^\circ-\widehat{AOM}$
- $AH\perp OM$ $\Rightarrow\triangle OAH$ vuông tại $H$ $\Rightarrow\widehat{OAH}=90^\circ-\widehat{AOM}$
Bước 2: $\widehat{IAX}=90^\circ-\widehat{AOM}$
- $\widehat{AIM}=\widehat{AOM}$ (góc nội tiếp cùng chắn $\overset\frown{AM}$, câu @C2.1)
- $\widehat{AOM}<90^\circ$ ($\triangle OAM$ vuông tại $A$) $\Rightarrow$ chân $X$ nằm trên tia $IM$ $\Rightarrow\widehat{AIX}=\widehat{AIM}$
- $\triangle AXI$ vuông tại $X$ $\Rightarrow\widehat{IAX}=90^\circ-\widehat{AIX}=90^\circ-\widehat{AOM}$
Vậy $\widehat{OAH}=\widehat{IAX}$.

[HÌNH: c2-c6]

##VD
(Nâng cao) Đường tròn ngoại tiếp tam giác $AIC$ cắt $AB$ tại $N$ ($N\ne A$). Chứng minh $DN$ đi qua trung điểm của $MB$.
Bài giải:
Bước 1: $CN\parallel MB$
- $ACIN$ nội tiếp $\Rightarrow\widehat{ANC}=\widehat{AIC}$ (góc nội tiếp cùng chắn $\overset\frown{AC}$)
- $C$ thuộc tia $IM$ $\Rightarrow\widehat{AIC}=\widehat{AIM}$
- $\widehat{AIM}=\widehat{ABM}$ (góc nội tiếp cùng chắn $\overset\frown{AM}$, câu @C2.1)
- $\widehat{ANC}=\widehat{ABM}$ $\Rightarrow CN\parallel MB$ (đồng vị)
Bước 2: Kết luận
- $N$ là giao điểm của $AB$ với đường thẳng qua $C$ song song với $MB$
- Câu @C4.5 $\Rightarrow DN$ đi qua trung điểm của $MB$
Vậy $DN$ đi qua trung điểm của $MB$.

##NX Cách cho khác
Đề gốc gọi $K$ là chân đường vuông góc hạ từ $O$ xuống $CD$ rồi lấy đường tròn $(AKC)$; $K$ chính là $I$ vì $OI\perp CD$.

[HÌNH: c2-c7]

##VD
(Nâng cao) Cho ba điểm $M$, $C$, $D$ cố định thẳng hàng ($C$ nằm giữa $M$ và $D$). Đường tròn $(O)$ thay đổi nhưng luôn đi qua $C$, $D$. Từ $M$ kẻ hai tiếp tuyến $MA$, $MB$ tới $(O)$. Chứng minh đường thẳng $AB$ luôn đi qua một điểm cố định.
Bài giải:
Bước 1: Điểm $E$ nằm trên $CD$ và $ME\cdot MI=MC\cdot MD$
- Gọi $I$ là trung điểm của $CD$, $E$ là giao điểm của $AB$ và $CD$
- $ME\cdot MI=MC\cdot MD$ (câu @C2.3)
Bước 2: $E$ cố định
- $M$, $C$, $D$ cố định $\Rightarrow I$ cố định, $MC\cdot MD$ không đổi
- $E$ thuộc tia $MD$ và $ME=\dfrac{MC\cdot MD}{MI}$ không đổi $\Rightarrow E$ cố định
Vậy $AB$ luôn đi qua điểm cố định $E$.

### 4.3. Bài toán C3 — Dây song song với cát tuyến

##TC Đề bài
Từ điểm $M$ nằm ngoài đường tròn $(O;R)$ kẻ hai tiếp tuyến $MA$, $MB$ ($A$, $B$ là các tiếp điểm) và cát tuyến $MCD$ ($C$ nằm giữa $M$ và $D$, cát tuyến nằm giữa $MA$ và $MO$). $MO$ cắt $AB$ tại $H$. Kẻ dây $AN$ song song với cát tuyến $MCD$ ($N$ thuộc $(O)$). $AB$ cắt $CD$ tại $E$, $I$ là trung điểm của $CD$.

[HÌNH: c3-c1]

##VD
Chứng minh $\triangle EAC\backsim\triangle EDB$.
Bài giải:
Bước 1: Hai góc bằng nhau
- $\widehat{EAC}=\widehat{EDB}$ (góc nội tiếp cùng chắn $\overset\frown{BC}$)
- $\widehat{AEC}=\widehat{DEB}$ (đối đỉnh)
Vậy $\triangle EAC\backsim\triangle EDB$ (g.g).

[HÌNH: c3-c2]

##VD
Chứng minh $\widehat{MOB}=\widehat{MIB}$, suy ra $\widehat{ANB}=\widehat{MIB}$ và $N$, $I$, $B$ thẳng hàng.
Bài giải:
Bước 1: $\widehat{MOB}=\widehat{MIB}$
- $M$, $A$, $I$, $O$, $B$ cùng thuộc một đường tròn (câu @C2.1) $\Rightarrow\widehat{MOB}=\widehat{MIB}$ (góc nội tiếp cùng chắn $\overset\frown{MB}$)
Bước 2: $\widehat{ANB}=\widehat{MIB}$
- $OM$ là phân giác của $\widehat{AOB}$ (hai tiếp tuyến cắt nhau) $\Rightarrow\widehat{MOB}=\dfrac12\widehat{AOB}$
- $\widehat{ANB}=\dfrac12\widehat{AOB}$ (góc nội tiếp và góc ở tâm cùng chắn $\overset\frown{AB}$)
- $\widehat{ANB}=\widehat{MOB}=\widehat{MIB}$
Bước 3: $N$, $I$, $B$ thẳng hàng
- Gọi $I'$ là giao điểm của $BN$ và $CD$
- $AN\parallel MI'$ $\Rightarrow\widehat{MI'B}=\widehat{ANB}$ (đồng vị)
- $\widehat{MI'B}=\widehat{MIB}$; nếu $I'$ khác $I$ thì hai góc đồng vị bằng nhau $\Rightarrow I'B\parallel IB$, vô lí $\Rightarrow I'\equiv I$
Vậy $N$, $I$, $B$ thẳng hàng.

[HÌNH: c3-c3]

##VD
(Nâng cao) Chứng minh $\dfrac{EC}{EM}=\dfrac{EI}{ED}$.
Bài giải:
Bước 1: $EA\cdot EB=EM\cdot EI$
- $M$, $A$, $I$, $B$ cùng thuộc đường tròn đường kính $MO$ (câu @C2.1) $\Rightarrow\widehat{MAB}=\widehat{MIB}$ (góc nội tiếp cùng chắn $\overset\frown{MB}$)
- $\widehat{AEM}=\widehat{IEB}$ (đối đỉnh) $\Rightarrow\triangle EAM\backsim\triangle EIB$ (g.g)
- $\Rightarrow\dfrac{EA}{EI}=\dfrac{EM}{EB}$ $\Rightarrow EA\cdot EB=EM\cdot EI$
Bước 2: $EA\cdot EB=EC\cdot ED$
- $\triangle EAC\backsim\triangle EDB$ (câu @C3.1) $\Rightarrow\dfrac{EA}{ED}=\dfrac{EC}{EB}$ $\Rightarrow EA\cdot EB=EC\cdot ED$
Bước 3: Kết luận
- $EM\cdot EI=EC\cdot ED$ $\Rightarrow\dfrac{EC}{EM}=\dfrac{EI}{ED}$
Vậy $\dfrac{EC}{EM}=\dfrac{EI}{ED}$.

##NX Cách cho khác
Đề gốc gọi $K=CD\cap BN$ rồi chứng minh $\dfrac{EC}{EM}=\dfrac{EK}{ED}$; theo câu @C3.2, $K$ trùng $I$.

[HÌNH: c3-c4]

##VD
(Nâng cao) Tìm vị trí của cát tuyến $MCD$ để diện tích tam giác $ABD$ lớn nhất.
Bài giải:
Kẻ $DT\perp AB$ ($T\in AB$), $OL\perp DT$ ($L\in DT$).
Bước 1: Biểu thức diện tích
- $S_{ABD}=\dfrac12AB\cdot DT$, $AB$ không đổi
Bước 2: $DT\le R+OH$
- $OH\perp AB$, $DT\perp AB$, $OL\perp DT$ $\Rightarrow OHTL$ là hình chữ nhật $\Rightarrow LT=OH$
- $\triangle OLD$ vuông tại $L$ $\Rightarrow DL\le OD=R$
- $DT\le DL+LT\le R+OH$
Bước 3: Dấu "$=$"
- $DL=OD\Leftrightarrow L\equiv O\Leftrightarrow DT$ đi qua $O$
- $DT\perp AB$ tại $T$, $OH\perp AB$ $\Rightarrow DT$ trùng đường thẳng $OH$, tức là đường thẳng $MO$ $\Rightarrow D\in MO$
Vậy $S_{ABD}$ lớn nhất bằng $\dfrac12AB\,(R+OH)$ khi cát tuyến $MCD$ đi qua tâm $O$.

### 4.4. Bài toán C4 — Đường qua C song song với tiếp tuyến

##TC Đề bài
Từ điểm $M$ nằm ngoài đường tròn $(O;R)$ kẻ hai tiếp tuyến $MA$, $MB$ ($A$, $B$ là các tiếp điểm) và cát tuyến $MCD$ ($C$ nằm giữa $M$ và $D$, cát tuyến nằm giữa $MA$ và $MO$). $MO$ cắt $AB$ tại $H$. Qua $C$ kẻ đường thẳng song song với $MA$, cắt $AB$ tại $N$ và cắt $AD$ tại $P$. $I$ là trung điểm của $CD$.

[HÌNH: c4-c1]

##VD
Chứng minh $B$, $C$, $I$, $N$ cùng thuộc một đường tròn.
Bài giải:
Bước 1: $\widehat{CNB}=\widehat{MAB}$
- $CN\parallel MA$, $N\in AB$ $\Rightarrow\widehat{CNB}=\widehat{MAB}$ (đồng vị)
Bước 2: $\widehat{MAB}=\widehat{CIB}$
- $M$, $A$, $I$, $O$, $B$ cùng thuộc một đường tròn (câu @C2.1) $\Rightarrow\widehat{MAB}=\widehat{MIB}$ (góc nội tiếp cùng chắn $\overset\frown{MB}$)
- $C$ thuộc tia $IM$ $\Rightarrow\widehat{MIB}=\widehat{CIB}$
Bước 3: Kết luận
- Đường tròn $(BCI)$ cắt $AB$ tại điểm thứ hai $N'$ $\Rightarrow\widehat{CN'B}=\widehat{CIB}$ (góc nội tiếp cùng chắn $\overset\frown{BC}$)
- $\widehat{CNB}=\widehat{CIB}$ (bước 1, 2) $\Rightarrow\widehat{CN'B}=\widehat{CNB}$
- Nếu $N'$ khác $N$ thì hai góc đồng vị bằng nhau $\Rightarrow CN'\parallel CN$, vô lí $\Rightarrow N'$ trùng $N$
Vậy $B$, $C$, $I$, $N$ cùng thuộc một đường tròn.

[HÌNH: c4-c2]

##VD
Chứng minh $IN\parallel AD$.
Bài giải:
Bước 1: $\widehat{CIN}=\widehat{CBN}$
- $BCIN$ nội tiếp (câu @C4.1) $\Rightarrow\widehat{CIN}=\widehat{CBN}$ (góc nội tiếp cùng chắn $\overset\frown{CN}$)
Bước 2: $\widehat{CBN}=\widehat{CDA}$
- $N\in AB$ $\Rightarrow\widehat{CBN}=\widehat{CBA}$
- $\widehat{CBA}=\widehat{CDA}$ (góc nội tiếp cùng chắn $\overset\frown{CA}$ của $(O)$)
Bước 3: Kết luận
- $\widehat{CIN}=\widehat{CDA}$ $\Rightarrow IN\parallel AD$ (đồng vị)

[HÌNH: c4-c3]

##VD
Chứng minh $N$ là trung điểm của $CP$.
Bài giải:
Bước 1: Dùng đường trung bình
- $I$ là trung điểm của $CD$
- $IN\parallel DP$ (câu @C4.2)
- $N\in CP$ $\Rightarrow N$ là trung điểm của $CP$ (đường trung bình $\triangle CDP$)
Vậy $N$ là trung điểm của $CP$.

[HÌNH: c4-c4]

##VD
(Nâng cao) Chứng minh $DN$ đi qua trung điểm của $MA$.
Bài giải:
Gọi $S$ là giao điểm của $DN$ và $MA$.
Bước 1: $\dfrac{CN}{MS}=\dfrac{DC}{DM}$
- $CN\parallel MS$ $\Rightarrow\triangle DCN\backsim\triangle DMS$ $\Rightarrow\dfrac{CN}{MS}=\dfrac{DC}{DM}$ (Thales)
Bước 2: $\dfrac{CP}{MA}=\dfrac{DC}{DM}$
- $CP\parallel MA$ $\Rightarrow\triangle DCP\backsim\triangle DMA$ $\Rightarrow\dfrac{CP}{MA}=\dfrac{DC}{DM}$ (Thales)
Bước 3: $MS=\dfrac{MA}{2}$
- $\dfrac{CN}{MS}=\dfrac{CP}{MA}$
- $CN=\dfrac{CP}{2}$ (câu @C4.3) $\Rightarrow MS=\dfrac{MA}{2}$
Vậy $DN$ đi qua trung điểm $S$ của $MA$.

[HÌNH: c4-c5]

##VD
(Nâng cao) Qua $C$ kẻ đường thẳng song song với $MB$, cắt $AB$ tại $X$. $DX$ cắt $MB$ tại $Y$. Chứng minh $Y$ là trung điểm của $MB$.
Bài giải:
Gọi $Q$ là giao điểm của $CX$ và $BD$.
Bước 1: $A$, $C$, $I$, $X$ cùng thuộc một đường tròn
- $CX\parallel MB$, $X\in AB$ $\Rightarrow\widehat{CXA}=\widehat{MBA}$ (đồng vị)
- $\widehat{MBA}=\widehat{MIA}$ (góc nội tiếp cùng chắn $\overset\frown{MA}$, câu @C2.1)
- $C$ thuộc tia $IM$ $\Rightarrow\widehat{MIA}=\widehat{CIA}$
- $\widehat{CXA}=\widehat{CIA}$ $\Rightarrow A$, $C$, $I$, $X$ cùng thuộc một đường tròn (chứng minh như bước 3 câu @C4.1, với đường tròn $(ACI)$)
Bước 2: $IX\parallel BD$
- $ACIX$ nội tiếp $\Rightarrow\widehat{CIX}=\widehat{CAX}$ (góc nội tiếp cùng chắn $\overset\frown{CX}$)
- $\widehat{CAX}=\widehat{CAB}=\widehat{CDB}$ (góc nội tiếp cùng chắn $\overset\frown{CB}$ của $(O)$)
- $\widehat{CIX}=\widehat{CDB}$ $\Rightarrow IX\parallel DB$ (đồng vị)
Bước 3: $X$ là trung điểm của $CQ$
- $I$ là trung điểm của $CD$, $IX\parallel DQ$ $\Rightarrow X$ là trung điểm của $CQ$ (đường trung bình $\triangle CDQ$)
Bước 4: $Y$ là trung điểm của $MB$
- $CX\parallel MY$ $\Rightarrow\triangle DCX\backsim\triangle DMY$ $\Rightarrow\dfrac{CX}{MY}=\dfrac{DC}{DM}$ (Thales)
- $CQ\parallel MB$ $\Rightarrow\triangle DCQ\backsim\triangle DMB$ $\Rightarrow\dfrac{CQ}{MB}=\dfrac{DC}{DM}$ (Thales)
- $CX=\dfrac{CQ}{2}$ $\Rightarrow MY=\dfrac{MB}{2}$
Vậy $Y$ là trung điểm của $MB$.

### 4.5. Bài toán C5 — M chạy trên đường thẳng cố định

##TC Đề bài
Cho đường tròn $(O;R)$ và điểm $F$ cố định nằm ngoài $(O)$. Đường thẳng $d$ vuông góc với $OF$ tại $F$. Điểm $M$ chạy trên $d$; từ $M$ kẻ hai tiếp tuyến $MA$, $MB$ tới $(O)$ ($A$, $B$ là các tiếp điểm). $AB$ cắt $OM$ tại $H$, cắt $OF$ tại $K$.

[HÌNH: c5-c1]

##VD
Chứng minh năm điểm $F$, $A$, $B$, $O$, $M$ cùng thuộc một đường tròn.
Bài giải:
Bước 1: Ba góc vuông cùng nhìn $OM$
- $OF\perp d$ $\Rightarrow\widehat{OFM}=90^\circ$
- $MA\perp OA$, $MB\perp OB$ (tiếp tuyến) $\Rightarrow\widehat{OAM}=\widehat{OBM}=90^\circ$
Bước 2: Kết luận
- Gọi $T$ là trung điểm của $OM$ $\Rightarrow TF=TA=TB=\dfrac{OM}{2}$ (trung tuyến ứng với cạnh huyền)
Vậy $F$, $A$, $B$, $O$, $M$ cùng thuộc đường tròn $(T)$ đường kính $OM$.

##NX Cách cho khác
Đề gốc gọi điểm cố định là $A$ và hai tiếp điểm là $B$, $C$; ở đây đổi điểm cố định thành $F$ để tiếp điểm vẫn là $A$, $B$ như cả mô hình.

[HÌNH: c5-c2]

##VD
Chứng minh $OH\cdot OM=R^2$.
Bài giải:
Bước 1: $AH\perp OM$
- $OA=OB$, $MA=MB$ (hai tiếp tuyến cắt nhau) $\Rightarrow OM$ là trung trực của $AB$ $\Rightarrow AH\perp OM$
Bước 2: $\triangle OAH\backsim\triangle OMA$
- $\widehat{OHA}=\widehat{OAM}=90^\circ$, $\widehat{AOM}$ chung $\Rightarrow\triangle OAH\backsim\triangle OMA$ (g.g)
- $\Rightarrow\dfrac{OA}{OM}=\dfrac{OH}{OA}$ $\Rightarrow OH\cdot OM=OA^2$
Vậy $OH\cdot OM=R^2$.

[HÌNH: c5-c3]

##VD
Chứng minh $OK\cdot OF=OH\cdot OM=R^2$, suy ra $K$ cố định và $AB$ luôn đi qua $K$.
Bài giải:
Bước 1: $OH\cdot OM=R^2$
- $OH\cdot OM=R^2$ (câu @C5.2)
Bước 2: $OK\cdot OF=OH\cdot OM$
- $\widehat{OHK}=\widehat{OFM}=90^\circ$ ($AB\perp OM$; $OF\perp d$), chung $\widehat{O}$ $\Rightarrow\triangle OHK\backsim\triangle OFM$ (g.g)
- $\dfrac{OH}{OF}=\dfrac{OK}{OM}$ $\Rightarrow OK\cdot OF=OH\cdot OM$
Bước 3: $K$ cố định
- $OK=\dfrac{R^2}{OF}$ không đổi, $K$ thuộc tia $OF$ cố định $\Rightarrow K$ cố định
Vậy $OK\cdot OF=OH\cdot OM=R^2$; $K$ cố định và $AB$ luôn đi qua $K$.

[HÌNH: c5-c4]

##VD
(Nâng cao) Tìm vị trí của $M$ trên $d$ để diện tích tam giác $OHK$ lớn nhất.
Bài giải:
Bước 1: Quan hệ giữa các cạnh
- $\triangle OHK$ vuông tại $H$ ($AB\perp OM$) $\Rightarrow OH^2+HK^2=OK^2$
- $OK=\dfrac{R^2}{OF}$ không đổi (câu @C5.3)
Bước 2: Đánh giá diện tích
- $S_{OHK}=\dfrac12OH\cdot HK\le\dfrac{OH^2+HK^2}{4}=\dfrac{OK^2}{4}$
Bước 3: Dấu "$=$"
- $OH=HK\Leftrightarrow\triangle OHK$ vuông cân tại $H$ $\Leftrightarrow\widehat{HOK}=45^\circ$
- $\widehat{HOK}=\widehat{FOM}$ $\Rightarrow\triangle OFM$ vuông cân tại $F$ $\Rightarrow FM=OF$
Vậy $S_{OHK}$ lớn nhất bằng $\dfrac{R^4}{4\,OF^2}$ khi $M$ thuộc $d$ và $FM=OF$.
