# PHẦN 1. CÁC BỔ ĐỀ HAY DÙNG

### 1.0. Cách dùng phần này

##TC Cách dùng
Mỗi bổ đề gồm: phát biểu · dấu hiệu nhận ra · chứng minh.
Trong lời giải ở các Phần sau, bổ đề được trích bằng TÊN trong ngoặc, ví dụ "(phương tích)", "(mẹ con)", không chứng minh lại.
Khi làm bài thi, kết quả nào không có trong sách giáo khoa thì chép lại phần chứng minh ngắn của bổ đề trước khi dùng.

##CY
Ba việc gần như mọi bài hình học kì 2 đều đi qua: chứng minh tứ giác nội tiếp $\Rightarrow$ đổi góc $\Rightarrow$ tam giác đồng dạng $\Rightarrow$ hệ thức.
Bổ đề 1–3 là "máy chuyển góc", bổ đề 4–7 là "máy đồng dạng", bổ đề 8–11 là các kết quả gắn với từng mô hình.

### 1.1. Bổ đề 1 — Trung tuyến ứng với cạnh huyền

##TC Bổ đề 1
Trong tam giác vuông, trung điểm cạnh huyền cách đều ba đỉnh.
Hệ quả: hai tam giác vuông $ABC$ (vuông tại $B$) và $ADC$ (vuông tại $D$) chung cạnh huyền $AC$ thì bốn điểm $A$, $B$, $C$, $D$ cùng thuộc đường tròn đường kính $AC$.

##NX Nhận ra khi nào
Tứ giác có hai góc vuông cùng nhìn một cạnh (ở hai đỉnh kề) hoặc hai góc vuông đối nhau.
Dùng ở câu đầu của hầu hết các mô hình: tứ giác có hai đường cao, hai tiếp tuyến, hình chiếu.

[HÌNH: bd1]

##VD Chứng minh
Cho tứ giác $ABCD$ có $\widehat{ABC}=\widehat{ADC}=90^\circ$. Chứng minh bốn điểm $A$, $B$, $C$, $D$ cùng thuộc một đường tròn.
Bài giải:
Gọi $I$ là trung điểm của $AC$.
Bước 1: $IB=IA=IC$
- $\triangle ABC$ vuông tại $B$ $\Rightarrow IB=\dfrac{AC}{2}$ (trung tuyến ứng với cạnh huyền)
Bước 2: $ID=IA=IC$
- $\triangle ADC$ vuông tại $D$ $\Rightarrow ID=\dfrac{AC}{2}$ (trung tuyến ứng với cạnh huyền)
Vậy $IA=IB=IC=ID$ $\Rightarrow A, B, C, D$ cùng thuộc đường tròn tâm $I$ đường kính $AC$.

### 1.2. Bổ đề 2 — Dấu hiệu tứ giác nội tiếp

##TC Bổ đề 2
Tứ giác $ABCD$ nội tiếp đường tròn nếu có MỘT trong ba điều sau:
(1) Hai đỉnh kề $A$, $B$ cùng nhìn cạnh $CD$ dưới hai góc bằng nhau: $\widehat{CAD}=\widehat{CBD}$.
(2) Tổng hai góc đối bằng $180^\circ$: $\widehat{ABC}+\widehat{ADC}=180^\circ$.
(3) Góc ngoài tại một đỉnh bằng góc trong ở đỉnh đối diện.
Ngược lại, tứ giác nội tiếp thì: các góc nội tiếp cùng chắn một cung bằng nhau · hai góc đối bù nhau · góc ngoài bằng góc trong đối diện.

##NX Nhận ra khi nào
Cần đổi một góc thành góc bằng nó ở đỉnh khác $\Rightarrow$ tìm tứ giác nội tiếp chứa cả hai góc.
Dấu hiệu (1) dùng khi đã có hai góc bằng nhau (thường từ hai tam giác đồng dạng); dấu hiệu (2) dùng khi có hai góc vuông đối nhau.

[HÌNH: bd2]

##VD Chứng minh
Chứng minh dấu hiệu (1): tứ giác $ABCD$ có $\widehat{CAD}=\widehat{CBD}$ thì $ABCD$ nội tiếp.
Bài giải:
Gọi $M$ là giao điểm của $AC$ và $BD$.
Bước 1: $\triangle MAD\backsim\triangle MBC$
- $\widehat{MAD}=\widehat{MBC}$ (giả thiết), $\widehat{AMD}=\widehat{BMC}$ (đối đỉnh) $\Rightarrow\triangle MAD\backsim\triangle MBC$ (g.g)
- $\Rightarrow\dfrac{MA}{MD}=\dfrac{MB}{MC}$
Bước 2: $\triangle MAB\backsim\triangle MDC$
- $\dfrac{MA}{MD}=\dfrac{MB}{MC}$, $\widehat{AMB}=\widehat{DMC}$ (đối đỉnh) $\Rightarrow\triangle MAB\backsim\triangle MDC$ (c.g.c)
- $\Rightarrow\widehat{ABD}=\widehat{ACD}$
Bước 3: $\widehat{ABC}+\widehat{ADC}=180^\circ$
- $\widehat{ABC}=\widehat{ABD}+\widehat{DBC}=\widehat{ACD}+\widehat{CAD}$ (bước 2, giả thiết)
- $\Rightarrow\widehat{ABC}+\widehat{ADC}=\widehat{ACD}+\widehat{CAD}+\widehat{ADC}=180^\circ$ (tổng ba góc của $\triangle ACD$)
Vậy tứ giác $ABCD$ nội tiếp (tổng hai góc đối bằng $180^\circ$).

### 1.3. Bổ đề 3 — Góc nội tiếp và góc tạo bởi tiếp tuyến và dây

##TC Bổ đề 3
Góc nội tiếp bằng nửa số đo cung bị chắn $\Rightarrow$ các góc nội tiếp cùng chắn một cung (hoặc chắn hai cung bằng nhau) thì bằng nhau; góc nội tiếp chắn nửa đường tròn là góc vuông.
Góc tạo bởi tiếp tuyến $Ax$ và dây $AB$ bằng góc nội tiếp chắn cung $AB$ nằm trong góc đó: $\widehat{xAB}=\widehat{ACB}$.

##NX Nhận ra khi nào
Đề có tiếp tuyến và cần một góc ở tiếp điểm $\Rightarrow$ đổi sang góc nội tiếp.
Dùng ở mô hình C, D (hai tiếp tuyến), câu $OA\perp EF$ (mô hình A), câu chứng minh một đường thẳng là tiếp tuyến.

[HÌNH: bd3]

##VD Chứng minh
Cho $Ax$ là tiếp tuyến của $(O)$ tại $A$, $B$ và $C$ thuộc $(O)$ ($C$ không thuộc cung $AB$ nằm trong góc $xAB$). Chứng minh $\widehat{xAB}=\widehat{ACB}$.
Bài giải:
Kẻ đường kính $AD$ của $(O)$.
Bước 1: $\widehat{xAB}=\widehat{ADB}$
- $Ax\perp AD$ (tiếp tuyến) $\Rightarrow\widehat{xAB}+\widehat{BAD}=90^\circ$
- $\widehat{ABD}=90^\circ$ (góc nội tiếp chắn nửa đường tròn) $\Rightarrow\widehat{ADB}+\widehat{BAD}=90^\circ$
- $\Rightarrow\widehat{xAB}=\widehat{ADB}$
Bước 2: $\widehat{ADB}=\widehat{ACB}$
- $\widehat{ADB}=\widehat{ACB}$ (góc nội tiếp cùng chắn cung $\overset\frown{AB}$)
Vậy $\widehat{xAB}=\widehat{ACB}$.

### 1.4. Bổ đề 4 — Tam giác đồng dạng mẹ con

##TC Bổ đề 4
Cho $\triangle ABC$, điểm $D$ nằm trên cạnh $AC$. Nếu $\widehat{ABD}=\widehat{ACB}$ thì $\triangle ABD\backsim\triangle ACB$ (g.g) và $AB^2=AD\cdot AC$.
Tam giác "mẹ" $ACB$ chứa tam giác "con" $ABD$, hai tam giác chung góc $A$.
Đảo: nếu $AB^2=AD\cdot AC$ thì $\widehat{ABD}=\widehat{ACB}$ và $AB$ là tiếp tuyến của đường tròn ngoại tiếp $\triangle BCD$.

##NX Nhận ra khi nào
Cần chứng minh $XY^2=XZ\cdot XT$ với $X$, $Z$, $T$ thẳng hàng $\Rightarrow$ tìm cặp mẹ con chung góc $X$.
Hay gặp: tiếp tuyến $MA$ và cát tuyến $MCD$ $\Rightarrow$ $MA^2=MC\cdot MD$ · điểm chính giữa cung $\Rightarrow$ $AC^2=AK\cdot AE$ · tam giác vuông có đường cao (hệ thức lượng kì 1 là trường hợp riêng).
Bản đảo dùng để chứng minh một đường thẳng là tiếp tuyến của đường tròn ngoại tiếp một tam giác.

[HÌNH: bd4]

##VD Chứng minh
Chứng minh phần đảo: $AB^2=AD\cdot AC$ ($D$ nằm giữa $A$ và $C$) thì $AB$ là tiếp tuyến của đường tròn $(O)$ ngoại tiếp $\triangle BCD$.
Bài giải:
Bước 1: $\widehat{ABD}=\widehat{ACB}$
- $AB^2=AD\cdot AC\Rightarrow\dfrac{AB}{AD}=\dfrac{AC}{AB}$
- $\dfrac{AB}{AD}=\dfrac{AC}{AB}$, $\widehat{A}$ chung $\Rightarrow\triangle ABD\backsim\triangle ACB$ (c.g.c)
- $\Rightarrow\widehat{ABD}=\widehat{ACB}$
Bước 2: $AB\perp OB$
- Kẻ đường kính $BE$ của $(O)$ $\Rightarrow\widehat{BED}=\widehat{BCD}$ (góc nội tiếp cùng chắn cung $\overset\frown{BD}$)
- $\widehat{BDE}=90^\circ$ (góc nội tiếp chắn nửa đường tròn) $\Rightarrow\widehat{BED}+\widehat{DBE}=90^\circ$
- $\widehat{ABD}=\widehat{BCD}=\widehat{BED}$ (bước 1) $\Rightarrow\widehat{ABD}+\widehat{DBE}=90^\circ$
Vậy $AB\perp BE$ tại $B$ $\Rightarrow AB$ là tiếp tuyến của $(O)$.

### 1.5. Bổ đề 5 — Phương tích

##TC Bổ đề 5
Hai đường thẳng qua điểm $M$ cắt đường tròn tại $A$, $B$ và tại $C$, $D$ thì $MA\cdot MB=MC\cdot MD$ ($M$ nằm trong hay nằm ngoài đường tròn đều đúng).
Nếu $MT$ là tiếp tuyến ($T$ là tiếp điểm) thì $MT^2=MA\cdot MB$.
Đảo: hai đường thẳng $AB$, $CD$ cắt nhau tại $M$, $M$ cùng nằm trong (hoặc cùng nằm ngoài) hai đoạn $AB$, $CD$ và $MA\cdot MB=MC\cdot MD$ thì $A$, $B$, $C$, $D$ cùng thuộc một đường tròn.

##NX Nhận ra khi nào
Hệ thức dạng tích $MA\cdot MB=MC\cdot MD$ mà bốn điểm nằm trên một đường tròn (hoặc cần chứng minh nằm trên một đường tròn).
Hay gặp: trực tâm $HA\cdot HD=HB\cdot HE=HC\cdot HF$ (mô hình A) · $AK\cdot AE=AH\cdot AB$ (mô hình B) · $MH\cdot MO=MC\cdot MD$ $\Rightarrow$ $CHOD$ nội tiếp (mô hình C, D).
Bản đảo dùng khi chứng minh nội tiếp mà không tìm được góc.

[HÌNH: bd5]

##VD Chứng minh
Chứng minh phần thuận khi $M$ nằm ngoài đường tròn ($A$ nằm giữa $M$ và $B$, $C$ nằm giữa $M$ và $D$).
Bài giải:
Bước 1: $\triangle MAD\backsim\triangle MCB$
- $\widehat{MDA}=\widehat{CDA}=\widehat{CBA}=\widehat{MBC}$ (góc nội tiếp cùng chắn cung $\overset\frown{AC}$)
- $\widehat{M}$ chung $\Rightarrow\triangle MAD\backsim\triangle MCB$ (g.g)
Bước 2: Lập tỉ số
- $\triangle MAD\backsim\triangle MCB\Rightarrow\dfrac{MA}{MC}=\dfrac{MD}{MB}$
Vậy $MA\cdot MB=MC\cdot MD$.

[HÌNH: bd5-dao]

##VD Chứng minh (đảo)
Chứng minh phần đảo: $MA\cdot MB=MC\cdot MD$ ($A$ nằm giữa $M$ và $B$, $C$ nằm giữa $M$ và $D$) thì $A$, $B$, $C$, $D$ cùng thuộc một đường tròn.
Bài giải:
Bước 1: $\triangle MAD\backsim\triangle MCB$
- $MA\cdot MB=MC\cdot MD\Rightarrow\dfrac{MA}{MC}=\dfrac{MD}{MB}$
- $\widehat{M}$ chung $\Rightarrow\triangle MAD\backsim\triangle MCB$ (c.g.c)
Bước 2: $\widehat{CDA}=\widehat{CBA}$
- $\triangle MAD\backsim\triangle MCB\Rightarrow\widehat{MDA}=\widehat{MBC}$, tức $\widehat{CDA}=\widehat{CBA}$
Vậy $B$, $D$ cùng nhìn $AC$ dưới hai góc bằng nhau $\Rightarrow ABDC$ nội tiếp (dấu hiệu tứ giác nội tiếp).

### 1.6. Bổ đề 6 — Tam giác xoay

##TC Bổ đề 6
Nếu $\triangle ABC\backsim\triangle ADE$ (hai tam giác chung đỉnh $A$, cùng hướng) thì $\triangle ABD\backsim\triangle ACE$.
Hình dung: quay và co $\triangle ABC$ quanh $A$ thì được $\triangle ADE$; các đoạn nối đỉnh tương ứng $BD$, $CE$ tạo thành cặp tam giác đồng dạng thứ hai.

##NX Nhận ra khi nào
Đã có (hoặc dễ có) một cặp tam giác đồng dạng chung một đỉnh, và câu hỏi nói về các đoạn nối "chéo" giữa hai tam giác đó.
Thường đi một chuỗi: tứ giác nội tiếp $\Rightarrow$ cặp đồng dạng thứ nhất $\Rightarrow$ xoay ra cặp thứ hai $\Rightarrow$ góc bằng nhau $\Rightarrow$ nội tiếp / thẳng hàng / tiếp tuyến.

[HÌNH: bd6]

##VD Chứng minh
Cho $\triangle ABC\backsim\triangle ADE$ (cùng hướng). Chứng minh $\triangle ABD\backsim\triangle ACE$.
Bài giải:
Bước 1: Tỉ số
- $\triangle ABC\backsim\triangle ADE\Rightarrow\dfrac{AB}{AD}=\dfrac{AC}{AE}$
- $\Rightarrow\dfrac{AB}{AC}=\dfrac{AD}{AE}$
Bước 2: Góc xen giữa
- $\widehat{BAC}=\widehat{DAE}$ (hai tam giác đồng dạng) $\Rightarrow\widehat{BAD}=\widehat{CAE}$ (cùng thêm hoặc bớt $\widehat{DAC}$)
Vậy $\triangle ABD\backsim\triangle ACE$ (c.g.c).

### 1.7. Bổ đề 7 — Cặp trung điểm

##TC Bổ đề 7
Nếu $\triangle ABC\backsim\triangle A'B'C'$, $M$ là trung điểm của $BC$, $M'$ là trung điểm của $B'C'$ thì $\triangle ABM\backsim\triangle A'B'M'$.
Hệ quả: $\widehat{BAM}=\widehat{B'A'M'}$ và $\dfrac{AM}{A'M'}=\dfrac{AB}{A'B'}$ (tỉ số hai trung tuyến tương ứng bằng tỉ số đồng dạng).

##NX Nhận ra khi nào
Đề có trung điểm của hai cạnh tương ứng trong hai tam giác đồng dạng — hay gặp nhất: $\triangle AEF\backsim\triangle ABC$ ($E$, $F$ là chân đường cao) cùng trung điểm $I$ của $EF$ và $M$ của $BC$.
Dùng để chuyển góc giữa hai trung tuyến $\Rightarrow$ chứng minh song song, thẳng hàng, tứ giác nội tiếp.

[HÌNH: bd7]

##VD Chứng minh
Cho $\triangle ABC\backsim\triangle A'B'C'$, $M$, $M'$ lần lượt là trung điểm của $BC$, $B'C'$. Chứng minh $\triangle ABM\backsim\triangle A'B'M'$.
Bài giải:
Bước 1: Tỉ số hai cạnh kề góc $B$
- $\triangle ABC\backsim\triangle A'B'C'\Rightarrow\dfrac{AB}{A'B'}=\dfrac{BC}{B'C'}$
- $BM=\dfrac{BC}{2}$, $B'M'=\dfrac{B'C'}{2}\Rightarrow\dfrac{AB}{A'B'}=\dfrac{BM}{B'M'}$
Bước 2: Góc xen giữa
- $\widehat{B}=\widehat{B'}$ (hai tam giác đồng dạng)
Vậy $\triangle ABM\backsim\triangle A'B'M'$ (c.g.c).

### 1.8. Bổ đề 8 — Đường kính vuông góc với dây · điểm chính giữa cung

##TC Bổ đề 8
Đường kính vuông góc với một dây thì đi qua trung điểm của dây và đi qua điểm chính giữa của hai cung căng dây đó.
Đường kính đi qua trung điểm của một dây không đi qua tâm thì vuông góc với dây đó.
$A$ là điểm chính giữa cung $CD$ thì các góc nội tiếp chắn hai cung $AC$, $AD$ bằng nhau: $\widehat{ACD}=\widehat{AEC}$ với mọi điểm $E$ trên cung còn lại; tia $EA$ là phân giác của $\widehat{CED}$.

##NX Nhận ra khi nào
Đề có đường kính vuông góc với dây (mô hình B), trung điểm của dây (mô hình C: $OI\perp CD$), tia phân giác cắt đường tròn.
Đi kèm mẹ con: $\widehat{ACK}=\widehat{AEC}$ $\Rightarrow$ $\triangle ACK\backsim\triangle AEC$ $\Rightarrow$ $AC^2=AK\cdot AE$.

[HÌNH: bd8]

##VD Chứng minh
Cho đường tròn $(O)$, đường kính $AB$ vuông góc với dây $CD$ tại $H$, $E$ thuộc cung $BC$ không chứa $A$. Chứng minh $HC=HD$ và $\widehat{ACD}=\widehat{AEC}$.
Bài giải:
Bước 1: $HC=HD$
- $OC=OD$ $\Rightarrow\triangle OCD$ cân tại $O$
- $OH\perp CD$ $\Rightarrow OH$ vừa là đường cao vừa là trung tuyến $\Rightarrow HC=HD$
Bước 2: $\overset\frown{AC}=\overset\frown{AD}$
- $AB$ là trung trực của $CD$ (bước 1) $\Rightarrow AC=AD$ $\Rightarrow\overset\frown{AC}=\overset\frown{AD}$
Bước 3: $\widehat{ACD}=\widehat{AEC}$
- $\widehat{ACD}$, $\widehat{AEC}$ là hai góc nội tiếp chắn hai cung bằng nhau $\overset\frown{AD}$, $\overset\frown{AC}$ $\Rightarrow\widehat{ACD}=\widehat{AEC}$
Vậy $HC=HD$ và $\widehat{ACD}=\widehat{AEC}$.

### 1.9. Bổ đề 9 — Tiếp tuyến – cát tuyến

##TC Bổ đề 9
Từ điểm $M$ nằm ngoài $(O)$ kẻ hai tiếp tuyến $MA$, $MB$ và cát tuyến $MCD$ ($C$ nằm giữa $M$ và $D$); $MO$ cắt $AB$ tại $H$. Khi đó $MA^2=MC\cdot MD=MH\cdot MO$ và tứ giác $CHOD$ nội tiếp.

##NX Nhận ra khi nào
Có tiếp tuyến cùng cát tuyến từ một điểm, và có giao điểm $H$ của $MO$ với dây nối hai tiếp điểm (hoặc chân đường vuông góc từ tiếp điểm xuống $MO$).
Là nền của mô hình C và D; từ $CHOD$ nội tiếp suy tiếp $\widehat{MHC}=\widehat{ODC}$, $HA$ là phân giác của $\widehat{CHD}$.

[HÌNH: bd9]

##VD Chứng minh
Chứng minh $MA^2=MC\cdot MD=MH\cdot MO$ và tứ giác $CHOD$ nội tiếp.
Bài giải:
Bước 1: $MA^2=MC\cdot MD$
- $\widehat{MAC}=\widehat{MDA}$ (góc tạo bởi tiếp tuyến và dây) $\Rightarrow\triangle MAC\backsim\triangle MDA$ (mẹ con)
- $\Rightarrow MA^2=MC\cdot MD$
Bước 2: $MA^2=MH\cdot MO$
- $MA=MB$, $OA=OB$ $\Rightarrow MO$ là trung trực của $AB$ $\Rightarrow AH\perp MO$
- $\triangle MAO$ vuông tại $A$, đường cao $AH$ $\Rightarrow MA^2=MH\cdot MO$ (hệ thức lượng)
Bước 3: $CHOD$ nội tiếp
- $MC\cdot MD=MH\cdot MO$ (bước 1, 2) $\Rightarrow C$, $H$, $O$, $D$ cùng thuộc một đường tròn (phương tích đảo)
Vậy $MA^2=MC\cdot MD=MH\cdot MO$ và tứ giác $CHOD$ nội tiếp.

### 1.10. Bổ đề 10 — Bổ đề trực tâm

##TC Bổ đề 10
$\triangle ABC$ nhọn nội tiếp $(O)$, $H$ là trực tâm, $AK$ là đường kính, $M$ là trung điểm của $BC$. Khi đó:
(a) $BHCK$ là hình bình hành $\Rightarrow$ $M$ là trung điểm của $HK$ ($H$, $M$, $K$ thẳng hàng).
(b) $AH=2\,OM$.
(c) Điểm đối xứng của $H$ qua $BC$ (giao điểm thứ hai của $AH$ với $(O)$) và điểm đối xứng của $H$ qua $M$ (chính là $K$) đều nằm trên $(O)$.

##NX Nhận ra khi nào
Đề có trực tâm cùng đường kính qua một đỉnh, hoặc trung điểm cạnh đối diện, hoặc tia đường cao cắt lại đường tròn.
Dùng ở mô hình A (Bài toán A2, A6); câu "khi $BC$ cố định thì $AH$ không đổi" là hệ quả của (b).

[HÌNH: bd10]

##VD Chứng minh
Chứng minh (a) và (b).
Bài giải:
Bước 1: $BHCK$ là hình bình hành
- $\widehat{ACK}=90^\circ$ (góc nội tiếp chắn nửa đường tròn) $\Rightarrow KC\perp AC$
- $BH\perp AC$ $\Rightarrow BH\parallel KC$
- Tương tự $\widehat{ABK}=90^\circ$, $CH\perp AB$ $\Rightarrow CH\parallel KB$
- $\Rightarrow BHCK$ là hình bình hành
Bước 2: $M$ là trung điểm của $HK$
- $M$ là trung điểm đường chéo $BC$ $\Rightarrow M$ là trung điểm đường chéo $HK$
Bước 3: $AH=2\,OM$
- $O$, $M$ lần lượt là trung điểm của $AK$, $HK$ $\Rightarrow OM$ là đường trung bình của $\triangle AHK$
Vậy $AH=2\,OM$.

[HÌNH: bd10-dx]

##VD Chứng minh (c)
Gọi $D$ là chân đường cao từ $A$, $AD$ cắt $(O)$ tại $G$. Chứng minh $G$ đối xứng với $H$ qua $BC$.
Bài giải:
Bước 1: $\widehat{GBC}=\widehat{HBC}$
- $\widehat{GBC}=\widehat{GAC}$ (góc nội tiếp cùng chắn cung $\overset\frown{GC}$)
- $\widehat{GAC}=\widehat{HBC}$ (cùng phụ với $\widehat{ACB}$)
- $\Rightarrow\widehat{GBC}=\widehat{HBC}$
Bước 2: $D$ là trung điểm của $HG$
- $\triangle BHG$ có $BD$ vừa là đường cao vừa là phân giác $\Rightarrow\triangle BHG$ cân tại $B$
- $\Rightarrow BD$ cũng là trung tuyến $\Rightarrow DH=DG$
Vậy $G$ đối xứng với $H$ qua $BC$.

### 1.11. Bổ đề 11 — Bán kính qua đỉnh vuông góc với đường nối chân hai đường cao

##TC Bổ đề 11
$\triangle ABC$ nội tiếp $(O)$, hai đường cao $BE$, $CF$. Khi đó $OA\perp EF$ (tiếp tuyến tại $A$ song song với $EF$).
Kết quả vẫn đúng khi $E$, $F$ là hai điểm bất kì trên $AC$, $AB$ mà $BCEF$ nội tiếp — ví dụ $E$, $F$ là hình chiếu của chân đường cao $D$ lên $AC$, $AB$ (mô hình E).

##NX Nhận ra khi nào
Câu hỏi có $OA\perp EF$, $OA\perp MN$, "tiếp tuyến tại $A$ song song với …", hoặc diện tích tứ giác $AEOF$ $=\dfrac12\,OA\cdot EF$.

[HÌNH: bd11]

##VD Chứng minh
Chứng minh $OA\perp EF$.
Bài giải:
Kẻ tiếp tuyến $Ax$ của $(O)$ (tia $Ax$ và điểm $C$ nằm khác phía đối với $AB$).
Bước 1: $\widehat{xAB}=\widehat{AFE}$
- $\widehat{xAB}=\widehat{ACB}$ (góc tạo bởi tiếp tuyến và dây)
- $BCEF$ nội tiếp ($\widehat{BEC}=\widehat{BFC}=90^\circ$) $\Rightarrow\widehat{AFE}=\widehat{ACB}$ (góc ngoài bằng góc trong đối diện)
- $\Rightarrow\widehat{xAB}=\widehat{AFE}$
Bước 2: $Ax\parallel EF$
- $\widehat{xAB}=\widehat{AFE}$ ở vị trí so le trong $\Rightarrow Ax\parallel EF$
Vậy $OA\perp Ax$ $\Rightarrow OA\perp EF$.
