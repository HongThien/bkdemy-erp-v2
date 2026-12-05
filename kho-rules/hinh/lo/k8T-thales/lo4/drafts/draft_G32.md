### VHB2-247 → DE_SAU (HH00134)
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §16 BT247@p93 (giải p209–210)
**noi_dung:** Tam giác $ABC$ có $AB<AC$, các đường phân giác $BD$ và $CE$ ($D$ thuộc cạnh $AC$, $E$ thuộc cạnh $AB$). Kẻ tia $Bx$ sao cho $\widehat{DBx}=\widehat{DCE}$ (tia $Bx$ và điểm $A$ nằm cùng phía đối với đường thẳng $BD$). Tia $Bx$ cắt $DA$ ở $F$, cắt $CE$ ở $G$. a) Chứng minh rằng $CG<CE$. b) Chứng minh rằng $BD<CE$.
**ly_do:** Cả hai ý đều kết luận một bất đẳng thức giữa các độ dài ($CG<CE$, $BD<CE$) nên xếp bài bất đẳng thức hình (HH00134), xử đều với VHB2-239 (soát B). Lời giải sách: ý a so vị trí $G$ giữa $I=BD\cap CE$ và $E$; ý b $\triangle FBD\backsim\triangle FCG$ (g.g) cho $\dfrac{BD}{CG}=\dfrac{BF}{CF}<1$ rồi dùng ý a. Bản lời giải trạm đã soát (đúng, có sửa vẽ dấu phân giác) lưu ở `tmp/soatC_247_cu.md` để dùng khi nhập HH00134.

### VHB2-248a → HH00129
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §16 BT248a@p93 (giải p210)
**sach:** $\triangle MAD\backsim\triangle DAC$ (c.g.c) rồi suy ra $MD=a$; kho giữ nguyên hướng này.
**cong_cu:** đồng dạng c.g.c
**loai:** don
**loai_cau:** tra_loi_ngan
**dap_an:** DM=a
**noi_dung:**
Cho đoạn thẳng $AB=a$. Gọi $C$ là điểm đối xứng với $A$ qua $B$. Vẽ điểm $D$ sao cho $DA=a$, $DC=2a$. Gọi $M$ là trung điểm của $AB$.
Tính độ dài $DM$.
**loi_giai:**
**Phần 1. Hướng dẫn**
**Mấu chốt:** $M$, $B$, $C$ cùng nằm trên tia $AC$ nên hai tam giác $AMD$ và $ADC$ có chung góc $A$; nếu hai cạnh kẹp góc đó tỉ lệ thì đồng dạng, và $MD$ khi ấy tỉ lệ với $DC$ đã biết.
**Bước 1.** Tính $AC$ và $AM$ từ giả thiết đối xứng và trung điểm.
**Bước 2.** So hai tỉ số $\dfrac{AM}{AD}$ và $\dfrac{AD}{AC}$; nếu bằng nhau thì $\triangle AMD\backsim\triangle ADC$ (c.g.c).
**Bước 3.** Viết tỉ lệ thức cho cạnh thứ ba $\dfrac{MD}{DC}$ rồi thay $DC=2a$.
**Chú ý:** viết đúng thứ tự đỉnh tương ứng $M\leftrightarrow D$, $D\leftrightarrow C$; hai cạnh $AM$, $AD$ kẹp góc $A$ ở tam giác thứ nhất và $AD$, $AC$ kẹp góc $A$ ở tam giác thứ hai.

**Phần 2. Trình bày**
Vì $C$ đối xứng với $A$ qua $B$ nên $B$ là trung điểm của $AC$, suy ra $AC=2AB=2a$.
$M$ là trung điểm của $AB$ nên $AM=\dfrac{a}{2}$ và $M$ thuộc đoạn $AC$.
Xét $\triangle AMD$ và $\triangle ADC$ có
$\widehat{MAD}=\widehat{DAC}$ (cùng là góc $\widehat{CAD}$ vì $M$ thuộc tia $AC$),
$\dfrac{AM}{AD}=\dfrac{a}{2}:a=\dfrac{1}{2}$ và $\dfrac{AD}{AC}=\dfrac{a}{2a}=\dfrac{1}{2}$ nên $\dfrac{AM}{AD}=\dfrac{AD}{AC}$.
Do đó $\triangle AMD\backsim\triangle ADC$ (c.g.c) với tỉ số đồng dạng $k=\dfrac{1}{2}$.
Suy ra $\dfrac{MD}{DC}=\dfrac{1}{2}$.
Mà $DC=2a$ nên $DM=\dfrac{1}{2}\cdot2a=a$.
Vậy $DM=a$.
**hinh:** VHB2-248a.png
**hinh_lg:** VHB2-248a_lg.png
**nghi_van:** Sách gộp hai ý trong cùng bài; ý b (dựng trung điểm chỉ bằng compa) là bài dựng hình nên tách thành khối $VHB2-248b$ không vào lô. Tam giác $ADC$ tồn tại vì $DA=a$, $DC=AC=2a$ (đã kiểm số: $DM=a$).

### VHB2-248b → DE_SAU (HH00136)
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §16 BT248b@p93 (giải p210)
**noi_dung:** Chỉ bằng compa, hãy dựng trung điểm $M$ của đoạn thẳng $AB$ cho trước, cho biết tia $Bx$ là tia đối của tia $BA$.
**ly_do:** Bài dựng hình (chỉ dùng compa), thuộc bài Dựng hình HH00136.

### VHB2-249 → HH00129
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §16 BT249@p93 (giải p210)
**sach:** Ý a: hai góc $\widehat{AGM}$, $\widehat{CFM}$ cùng bằng $\widehat{ABC}$ (đồng vị) nên $\triangle AGM\backsim\triangle CFM$ (g.g). Ý b: từ ý a suy ra $\dfrac{DH}{MH}=\dfrac{BF}{MF}$, cùng góc xen giữa nên $\triangle DHM\backsim\triangle BFM$ (c.g.c). Kho viết thêm các hình bình hành để có $AG=DH$, $CF=MH$, $MG=BF$ và $\widehat{DHM}=\widehat{BFM}$ mà sách chỉ nêu kết quả.
**cong_cu:** đồng dạng g.g · đồng dạng c.g.c · hình bình hành
**loai:** nhieu_y
**loi_dan:**
Cho điểm $M$ nằm trong hình bình hành $ABCD$ sao cho $\widehat{MAB}=\widehat{MCB}$. Qua $M$ vẽ đường thẳng song song với $BC$, cắt $AB$ và $CD$ theo thứ tự ở $G$ và $H$. Qua $M$ vẽ đường thẳng song song với $AB$, cắt $BC$ ở $F$.
**hinh:** VHB2-249.png
#### y a
**loai_cau:** tu_luan
**cau_hoi:** Chứng minh rằng $\triangle AGM\backsim\triangle CFM$.
**da_biet:**
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Cần hai cặp góc bằng nhau: $\widehat{AGM}=\widehat{CFM}$ (cùng bằng $\widehat{ABC}$ vì $GM\parallel BC$, $FM\parallel AB$) và $\widehat{GAM}=\widehat{FCM}$ (chính là giả thiết $\widehat{MAB}=\widehat{MCB}$).

- n1 | - | $\widehat{AGM}=\widehat{ABC}$ | gt | $GM\parallel BC$, hai góc đồng vị
- n2 | - | $\widehat{CFM}=\widehat{CBA}$ | gt | $FM\parallel AB$, hai góc đồng vị
- n3 | - | $\widehat{AGM}=\widehat{CFM}$ | n1, n2 | cùng bằng $\widehat{ABC}$
- n4 | - | $\widehat{GAM}=\widehat{FCM}$ | gt | $G$ thuộc tia $AB$, $F$ thuộc tia $CB$ và $\widehat{MAB}=\widehat{MCB}$
- n5 | - | $\triangle AGM\backsim\triangle CFM$ | n3, n4 | g.g

**Phần 2. Trình bày**

[[so-do:n1]]
$G$ thuộc cạnh $AB$ và $GM\parallel BC$ (gt)
nên $\widehat{AGM}=\widehat{ABC}$ (hai góc đồng vị).
[[so-do:n2]]
$F$ thuộc cạnh $BC$ và $FM\parallel AB$ (gt)
nên $\widehat{CFM}=\widehat{CBA}$ (hai góc đồng vị).
[[so-do:n3]]
Từ hai kết quả trên suy ra $\widehat{AGM}=\widehat{CFM}$ (cùng bằng $\widehat{ABC}$).
[[so-do:n4]]
$G$ thuộc tia $AB$ nên $\widehat{GAM}=\widehat{BAM}$.
$F$ thuộc tia $CB$ nên $\widehat{FCM}=\widehat{BCM}$.
Mà $\widehat{MAB}=\widehat{MCB}$ (gt)
nên $\widehat{GAM}=\widehat{FCM}$.
[[so-do:n5]]
Xét $\triangle AGM$ và $\triangle CFM$ có
$\widehat{AGM}=\widehat{CFM}$ (cmt) và $\widehat{GAM}=\widehat{FCM}$ (cmt).
Vậy $\triangle AGM\backsim\triangle CFM$ (g.g).
#### y b
**loai_cau:** tu_luan
**cau_hoi:** Chứng minh rằng $\widehat{MBC}=\widehat{MDC}$.
**da_biet:** $\triangle AGM\backsim\triangle CFM$.
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Từ $\triangle AGM\backsim\triangle CFM$ ta có $\dfrac{AG}{CF}=\dfrac{GM}{FM}$; các hình bình hành đổi bốn đoạn này thành $DH$, $MH$, $BF$, $MF$ nên hai tam giác $DHM$, $BFM$ có hai cạnh kề tỉ lệ, lại cùng bằng góc $\widehat{DAB}$ ở giữa, suy ra đồng dạng và hai góc cần chứng minh là hai góc tương ứng.

- n1 | - | $AG=DH$, $CF=MH$, $MG=BF$ | gt | các tứ giác $AGHD$, $MHCF$, $BGMF$ là hình bình hành
- n2 | - | $\dfrac{DH}{MH}=\dfrac{BF}{MF}$ | n1, gt | thay vào $\dfrac{AG}{CF}=\dfrac{GM}{FM}$ của hai tam giác đồng dạng
- n3 | - | $\widehat{DHM}=\widehat{BFM}$ | n1, gt | cùng bằng $\widehat{DAB}$ nhờ các hình bình hành $AGHD$, $BGMF$
- n4 | - | $\triangle DHM\backsim\triangle BFM$ | n2, n3 | c.g.c
- n5 | - | $\widehat{MDC}=\widehat{MBC}$ | n4 | hai góc tương ứng của hai tam giác đồng dạng

**Phần 2. Trình bày**

[[so-do:n1]]
Có $AG\parallel DH$ (vì $AB\parallel CD$) và $GH\parallel AD$ (vì $GH\parallel BC\parallel AD$)
nên $AGHD$ là hình bình hành, suy ra $AG=DH$.
Có $MH\parallel CF$ (vì $MH$ nằm trên $GH\parallel BC$) và $MF\parallel HC$ (vì $MF\parallel AB\parallel CD$)
nên $MHCF$ là hình bình hành, suy ra $CF=MH$.
Có $GM\parallel BF$ và $MF\parallel GB$
nên $BGMF$ là hình bình hành, suy ra $MG=BF$.
[[so-do:n2]]
Vì $\triangle AGM\backsim\triangle CFM$ (đã biết) nên $\dfrac{AG}{CF}=\dfrac{GM}{FM}$.
Thay $AG=DH$, $CF=MH$, $GM=BF$ (cmt) ta được $\dfrac{DH}{MH}=\dfrac{BF}{MF}$,
hay $\dfrac{DH}{BF}=\dfrac{MH}{MF}$.
[[so-do:n3]]
$M$ nằm giữa $G$ và $H$ nên $\widehat{DHM}=\widehat{DHG}$.
$AGHD$ là hình bình hành (cmt) nên $\widehat{DHG}=\widehat{DAG}=\widehat{DAB}$.
$BGMF$ là hình bình hành (cmt) nên $\widehat{BFM}=\widehat{BGM}$.
$GM\parallel AD$ nên $\widehat{BGM}=\widehat{BAD}$ (hai góc đồng vị).
Do đó $\widehat{DHM}=\widehat{DAB}=\widehat{BGM}=\widehat{BFM}$.
[[so-do:n4]]
Xét $\triangle DHM$ và $\triangle BFM$ có
$\dfrac{DH}{BF}=\dfrac{HM}{FM}$ (cmt) và $\widehat{DHM}=\widehat{BFM}$ (cmt).
Vậy $\triangle DHM\backsim\triangle BFM$ (c.g.c).
[[so-do:n5]]
Suy ra $\widehat{MDH}=\widehat{MBF}$ (hai góc tương ứng).
Mà $H$ thuộc tia $DC$ và $F$ thuộc tia $BC$ nên $\widehat{MDH}=\widehat{MDC}$ và $\widehat{MBF}=\widehat{MBC}$.
Vậy $\widehat{MBC}=\widehat{MDC}$.
**hinh_lg:** VHB2-249_b_lg.png
**nghi_van:** Sách viết "$MDH=MBF$, tức là $MDC=MBC$" ngay sau khi có hai tam giác đồng dạng; kho giữ và thêm bước $H\in$ tia $DC$, $F\in$ tia $BC$. $G$, $F$, $H$ nằm trong các cạnh vì $M$ nằm trong hình bình hành. Đã kiểm số (40 bộ): cả hai ý đúng.

### VHB2-250 → HH00129
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §16 BT250@p93 (giải p210–211)
**sach:** Ý a: $\widehat{CME}=\widehat{BDM}$ nên $\triangle BDM\backsim\triangle CME$ (g.g), suy ra $BD\cdot CE=BM\cdot CM=a^2$. Ý b: từ cặp đồng dạng đó có $\dfrac{DM}{ME}=\dfrac{BD}{BM}$ nên $\triangle DME\backsim\triangle DBM$ (c.g.c). Ý c: hai phân giác $DM$, $EM$ cho $DH=DI$, $EH=EK$, chu vi $=AI+AK=2AK=3a$. Kho đi đúng hướng sách.
**cong_cu:** đồng dạng g.g · đồng dạng c.g.c · tính chất tia phân giác
**loai:** nhieu_y
**loi_dan:**
Tam giác $ABC$ cân tại $A$ có $BC=2a$, $M$ là trung điểm của $BC$. Lấy các điểm $D$, $E$ theo thứ tự thuộc các cạnh $AB$, $AC$ (khác các đỉnh) sao cho $\widehat{DME}=\widehat{B}$.
**hinh:** VHB2-250.png
#### y a
**loai_cau:** tu_luan
**cau_hoi:** Chứng minh rằng tích $BD\cdot CE$ không đổi.
**da_biet:**
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** $\widehat{DMC}$ là góc ngoài của $\triangle BDM$ và cũng bằng $\widehat{DME}+\widehat{EMC}$; vì $\widehat{DME}=\widehat{B}$ nên $\widehat{EMC}=\widehat{BDM}$. Cùng với $\widehat{B}=\widehat{C}$ ta có $\triangle BDM\backsim\triangle CME$, từ đó $BD\cdot CE=BM\cdot CM=a^2$.

- n1 | - | $\widehat{DMC}=\widehat{DME}+\widehat{EMC}$ | gt | $D$ thuộc cạnh $AB$, $E$ thuộc cạnh $AC$ nên các tia $MB$, $MD$, $MA$, $ME$, $MC$ theo thứ tự đó
- n2 | - | $\widehat{DMC}=\widehat{B}+\widehat{BDM}$ | gt | góc ngoài của $\triangle BDM$
- n3 | - | $\widehat{EMC}=\widehat{BDM}$ | n1, n2, gt | $\widehat{DME}=\widehat{B}$
- n4 | - | $\triangle BDM\backsim\triangle CME$ | n3, gt | $\widehat{B}=\widehat{C}$ (tam giác cân), g.g
- n5 | - | $BD\cdot CE=a^2$, không đổi | n4, gt | $\dfrac{BD}{CM}=\dfrac{BM}{CE}$ và $BM=CM=a$

**Phần 2. Trình bày**

[[so-do:n1]]
$D$ thuộc cạnh $AB$ nên tia $MD$ nằm giữa hai tia $MB$, $MA$.
$E$ thuộc cạnh $AC$ nên tia $ME$ nằm giữa hai tia $MA$, $MC$.
Do đó các tia $MB$, $MD$, $MA$, $ME$, $MC$ theo thứ tự đó,
suy ra tia $ME$ nằm giữa hai tia $MD$, $MC$ và $\widehat{DMC}=\widehat{DME}+\widehat{EMC}$.
[[so-do:n2]]
$\widehat{DMC}$ là góc ngoài của $\triangle BDM$ tại đỉnh $M$
nên $\widehat{DMC}=\widehat{B}+\widehat{BDM}$.
[[so-do:n3]]
Từ hai kết quả trên: $\widehat{DME}+\widehat{EMC}=\widehat{B}+\widehat{BDM}$.
Mà $\widehat{DME}=\widehat{B}$ (gt)
nên $\widehat{EMC}=\widehat{BDM}$.
[[so-do:n4]]
Xét $\triangle BDM$ và $\triangle CME$ có
$\widehat{B}=\widehat{C}$ (vì $\triangle ABC$ cân tại $A$) và $\widehat{BDM}=\widehat{CME}$ (cmt).
Vậy $\triangle BDM\backsim\triangle CME$ (g.g).
[[so-do:n5]]
Suy ra $\dfrac{BD}{CM}=\dfrac{BM}{CE}$, tức $BD\cdot CE=BM\cdot CM$.
$M$ là trung điểm của $BC=2a$ nên $BM=CM=a$.
Vậy $BD\cdot CE=a^2$ không đổi.
#### y b
**loai_cau:** tu_luan
**cau_hoi:** Chứng minh rằng $DM$ là tia phân giác của góc $\widehat{BDE}$.
**da_biet:** $\triangle BDM\backsim\triangle CME$.
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Từ $\triangle BDM\backsim\triangle CME$ và $CM=BM$ ta có $\dfrac{DM}{ME}=\dfrac{BD}{BM}$; cùng với $\widehat{DME}=\widehat{DBM}$ suy ra $\triangle DME\backsim\triangle DBM$, nên $\widehat{MDE}=\widehat{BDM}$.

- n1 | - | $\dfrac{DM}{ME}=\dfrac{BD}{BM}$ | gt | $\triangle BDM\backsim\triangle CME$ cho $\dfrac{DM}{ME}=\dfrac{BD}{CM}$ và $CM=BM$
- n2 | - | $\triangle DME\backsim\triangle DBM$ | n1, gt | c.g.c: $\dfrac{DM}{DB}=\dfrac{ME}{BM}$ và $\widehat{DME}=\widehat{DBM}$
- n3 | - | $\widehat{MDE}=\widehat{BDM}$ | n2 | hai góc tương ứng
- n4 | - | $B$ và $E$ nằm khác phía đối với đường thẳng $DM$ | gt | $D$ nằm giữa $A$, $B$; $M$ nằm giữa $B$, $C$; $E$ thuộc đoạn $AC$
- n5 | - | $DM$ là tia phân giác của $\widehat{BDE}$ | n3, n4 | tia $DM$ nằm giữa $DB$, $DE$ và hai góc bằng nhau

**Phần 2. Trình bày**

[[so-do:n1]]
Vì $\triangle BDM\backsim\triangle CME$ (đã biết) nên $\dfrac{DM}{ME}=\dfrac{BD}{CM}$.
Mà $CM=BM$ ($M$ là trung điểm của $BC$) nên $\dfrac{DM}{ME}=\dfrac{BD}{BM}$,
suy ra $\dfrac{DM}{BD}=\dfrac{ME}{BM}$.
[[so-do:n2]]
Xét $\triangle DME$ và $\triangle DBM$ có
$\widehat{DME}=\widehat{DBM}$ (cùng bằng $\widehat{B}$, gt) và $\dfrac{DM}{DB}=\dfrac{ME}{BM}$ (cmt).
Vậy $\triangle DME\backsim\triangle DBM$ (c.g.c) (các đỉnh tương ứng $D\leftrightarrow D$, $M\leftrightarrow B$, $E\leftrightarrow M$).
[[so-do:n3]]
Suy ra $\widehat{MDE}=\widehat{BDM}$ (hai góc tương ứng).
[[so-do:n4]]
$D$ nằm giữa $A$ và $B$ nên $A$ và $B$ nằm khác phía đối với đường thẳng $DM$.
$M$ nằm giữa $B$ và $C$ nên $B$ và $C$ nằm khác phía đối với $DM$.
Do đó $A$ và $C$ nằm cùng phía đối với $DM$, nên mọi điểm của đoạn $AC$, trong đó có $E$, cũng cùng phía với $C$.
Vậy $B$ và $E$ nằm khác phía đối với $DM$.
[[so-do:n5]]
Vì $B$ và $E$ nằm khác phía đối với $DM$ nên tia $DM$ nằm giữa hai tia $DB$, $DE$.
Mà $\widehat{MDE}=\widehat{BDM}$ (cmt)
nên $DM$ là tia phân giác của $\widehat{BDE}$.
**hinh_lg:** VHB2-250_b_lg.png
#### y c
**loai_cau:** tra_loi_ngan
**cau_hoi:** Tính chu vi $\triangle AED$ nếu $\triangle ABC$ là tam giác đều.
**da_biet:** Tia $DM$ là tia phân giác của $\widehat{BDE}$ và tia $EM$ là tia phân giác của $\widehat{CED}$ (ý b, và chứng minh hoàn toàn tương tự khi đổi vai $D\leftrightarrow E$, $B\leftrightarrow C$).
**dap_an:** 3a
**loi_giai:**
**Phần 1. Hướng dẫn**
**Mấu chốt:** Kẻ từ $M$ các đường vuông góc xuống $AB$, $AC$, $DE$; các chân đường vuông góc ở hai cạnh của một góc có tia phân giác $DM$ (hoặc $EM$) cách đỉnh bằng nhau, nên chu vi $\triangle ADE$ gộp thành $AI+AK$ ($I$, $K$ là chân trên $AB$, $AC$), tính được từ $CK$.
**Bước 1.** Kẻ $MI\perp AB$, $MK\perp AC$, $MH\perp DE$; chứng tỏ $H$ nằm giữa $D$ và $E$, $I$ nằm giữa $D$ và $B$, $K$ nằm giữa $E$ và $C$.
**Bước 2.** Dùng hai tia phân giác để có $DH=DI$ và $EH=EK$.
**Bước 3.** Cộng các đoạn: chu vi $=AD+DI+EK+EA=AI+AK$.
**Bước 4.** Tính $AI$, $AK$ ở tam giác đều ($CK=\dfrac{a}{2}$ vì $\widehat{CMK}=30^\circ$).
**Chú ý:** phải kiểm tra vị trí các chân đường vuông góc thì mới cộng đoạn được; ở đây các góc $\widehat{BDM}$, $\widehat{CEM}$ nhọn nên các chân đều nằm đúng chỗ.

**Phần 2. Trình bày**
Vì $\triangle ABC$ đều có cạnh $BC=2a$ nên $AB=AC=2a$ và $\widehat{B}=\widehat{C}=60^\circ$.
Kẻ $MI\perp AB$, $MK\perp AC$, $MH\perp DE$ ($I\in AB$, $K\in AC$, $H\in DE$).
Có $\widehat{BMD}+\widehat{DME}+\widehat{EMC}=180^\circ$ mà $\widehat{DME}=60^\circ$ nên $\widehat{BMD}+\widehat{EMC}=120^\circ$.
$E$ thuộc cạnh $AC$ nên $\widehat{EMC}<\widehat{AMC}=90^\circ$, do đó $\widehat{BMD}>30^\circ$; tương tự $D$ thuộc cạnh $AB$ nên $\widehat{BMD}<90^\circ$, do đó $\widehat{EMC}>30^\circ$.
Trong $\triangle BDM$: $\widehat{BDM}=120^\circ-\widehat{BMD}<90^\circ$. Trong $\triangle CEM$: $\widehat{CEM}=120^\circ-\widehat{EMC}<90^\circ$.
Mà $DM$, $EM$ là các tia phân giác (đã biết) nên $\widehat{MDE}=\widehat{BDM}<90^\circ$ và $\widehat{MED}=\widehat{CEM}<90^\circ$.
Suy ra $H$ nằm giữa $D$ và $E$, $I$ nằm giữa $D$ và $B$, $K$ nằm giữa $E$ và $C$.
$M$ nằm trên tia phân giác $DM$ của $\widehat{BDE}$ nên $\widehat{IDM}=\widehat{HDM}$.
Xét hai tam giác vuông $DIM$ và $DHM$ có $DM$ chung và $\widehat{IDM}=\widehat{HDM}$,
nên $\triangle DIM=\triangle DHM$ (cạnh huyền – góc nhọn), suy ra $DI=DH$.
Tương tự $\triangle EKM=\triangle EHM$ nên $EK=EH$.
Vì $H$ nằm giữa $D$ và $E$ nên $DE=DH+HE=DI+EK$.
Vì $I$ nằm giữa $D$ và $B$ nên $I$ nằm trong đoạn $AB$ với thứ tự $A$, $D$, $I$, $B$; do đó $AI=AD+DI$; tương tự $AK=AE+EK$.
Chu vi $\triangle ADE$ là $AD+DE+EA=AD+DI+EK+EA=AI+AK$.
Trong tam giác vuông $MKC$ có $\widehat{C}=60^\circ$ nên $\widehat{CMK}=30^\circ$,
suy ra $CK=\dfrac{MC}{2}=\dfrac{a}{2}$ (trong tam giác vuông, cạnh góc vuông đối diện góc $30^\circ$ bằng nửa cạnh huyền).
Do đó $AK=AC-CK=2a-\dfrac{a}{2}=\dfrac{3a}{2}$.
Tương tự ở $\triangle MIB$: $BI=\dfrac{MB}{2}=\dfrac{a}{2}$ nên $AI=AB-BI=\dfrac{3a}{2}$.
Vậy chu vi $\triangle ADE$ bằng $AI+AK=\dfrac{3a}{2}+\dfrac{3a}{2}=3a$.
**hinh_lg:** VHB2-250_c_lg.png
**nghi_van:** (1) Đề cho "$D$, $E$ thuộc các cạnh $AB$, $AC$"; kho hiểu $D$, $E$ khác các đỉnh $A$, $B$, $C$ (nếu trùng đỉnh thì tam giác $BDM$ hoặc $CME$ suy biến). (2) Ý c dựa vào hai tia phân giác của ý b; tia $EM$ phân giác $\widehat{CED}$ chứng minh y hệt ý b khi đổi vai $D\leftrightarrow E$ (giả thiết đối xứng) nên ghi trong phần "đã biết". (3) Sách viết thẳng "$DH=DI$, $EH=EK$", kho thêm bước kiểm vị trí các chân đường vuông góc bằng các góc nhọn. Đã kiểm số: $AK=1{,}5a$, chu vi $=3a$; $\widehat{CME}$, $\widehat{BMD}$ nhọn.

### VHB2-251 → HH00163
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §16 BT251*@p93 (giải p211) · bài khó
**sach:** Ý a: $\widehat{HOD}=\widehat{OGB}$ (cùng bằng $135^\circ-\widehat{O_1}$) nên $\triangle HOD\backsim\triangle OGB$ (g.g). Ý b: từ ý a, $HD\cdot BG=OB\cdot OD=2a^2=AD\cdot BM$ nên hai tam giác vuông $AHD$ và $GMB$ đồng dạng (hai cạnh góc vuông tỉ lệ), suy ra $\widehat{AHD}=\widehat{GMB}$, rồi $MG\parallel AH$. Kho đi đúng hướng sách; cặp đồng dạng chủ chốt của ý b là hai tam giác vuông nên bài xếp ở HH00163.
**cong_cu:** đồng dạng g.g · đồng dạng hai tam giác vuông (hai cạnh góc vuông tỉ lệ) · hình vuông
**loai:** nhieu_y
**loi_dan:**
Cho hình vuông $ABCD$, $O$ là giao điểm của hai đường chéo. Lấy điểm $G$ thuộc cạnh $BC$, điểm $H$ thuộc cạnh $CD$ sao cho $\widehat{GOH}=45^\circ$. Gọi $M$ là trung điểm của $AB$.
**hinh:** VHB2-251.png
#### y a
**loai_cau:** tu_luan
**cau_hoi:** Chứng minh rằng $\triangle HOD\backsim\triangle OGB$.
**da_biet:**
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Hai tam giác có hai cặp góc bằng nhau: $\widehat{ODH}=\widehat{OBG}=45^\circ$ (đường chéo hình vuông) và $\widehat{HOD}=\widehat{OGB}$, vì cùng bằng $135^\circ$ trừ $\widehat{GOB}$ (do $\widehat{GOH}=45^\circ$ và $D$, $O$, $B$ thẳng hàng).

- n1 | - | $\widehat{ODH}=\widehat{OBG}=45^\circ$ | gt | $BD$ là tia phân giác của các góc $\widehat{ADC}$, $\widehat{ABC}$ của hình vuông
- n2 | - | $\widehat{HOD}+\widehat{GOB}=135^\circ$ | gt | các tia $OD$, $OH$, $OG$, $OB$ theo thứ tự đó, $D$, $O$, $B$ thẳng hàng và $\widehat{GOH}=45^\circ$
- n3 | - | $\widehat{OGB}+\widehat{GOB}=135^\circ$ | n1 | tổng ba góc của $\triangle OGB$ có $\widehat{OBG}=45^\circ$
- n4 | - | $\widehat{HOD}=\widehat{OGB}$ | n2, n3 | cùng bằng $135^\circ-\widehat{GOB}$
- n5 | - | $\triangle HOD\backsim\triangle OGB$ | n1, n4 | g.g

**Phần 2. Trình bày**

[[so-do:n1]]
$ABCD$ là hình vuông có hai đường chéo $AC$, $BD$ cắt nhau tại $O$
nên $BD$ là tia phân giác của các góc $\widehat{ADC}$ và $\widehat{ABC}$.
$H$ thuộc tia $DC$ và $G$ thuộc tia $BC$
nên $\widehat{ODH}=\widehat{ODC}=45^\circ$ và $\widehat{OBG}=\widehat{OBC}=45^\circ$.
Vậy $\widehat{ODH}=\widehat{OBG}=45^\circ$.
[[so-do:n2]]
$H$ thuộc cạnh $CD$ nên tia $OH$ nằm trong góc $\widehat{DOC}$.
$G$ thuộc cạnh $BC$ nên tia $OG$ nằm trong góc $\widehat{COB}$.
Do đó các tia $OD$, $OH$, $OG$, $OB$ theo thứ tự đó cùng nằm về một phía của đường thẳng $BD$.
Mà $D$, $O$, $B$ thẳng hàng nên $\widehat{HOD}+\widehat{GOH}+\widehat{GOB}=180^\circ$.
Vì $\widehat{GOH}=45^\circ$ (gt) nên $\widehat{HOD}+\widehat{GOB}=180^\circ-45^\circ=135^\circ$.
[[so-do:n3]]
Trong $\triangle OGB$ có $\widehat{OBG}=45^\circ$ (cmt)
nên $\widehat{OGB}+\widehat{GOB}=180^\circ-45^\circ=135^\circ$.
[[so-do:n4]]
Từ hai kết quả trên: $\widehat{HOD}=135^\circ-\widehat{GOB}=\widehat{OGB}$.
[[so-do:n5]]
Xét $\triangle HOD$ và $\triangle OGB$ có
$\widehat{HOD}=\widehat{OGB}$ (cmt) và $\widehat{ODH}=\widehat{OBG}$ (cmt).
Vậy $\triangle HOD\backsim\triangle OGB$ (g.g).
#### y b
**loai_cau:** tu_luan
**cau_hoi:** Chứng minh rằng $MG\parallel AH$.
**da_biet:** $\triangle HOD\backsim\triangle OGB$.
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Từ $\triangle HOD\backsim\triangle OGB$ có $HD\cdot BG=OB\cdot OD$; đặt $BM=a$ thì $OB\cdot OD=2a^2=AD\cdot BM$. Khi đó hai tam giác vuông $AHD$ và $GMB$ có hai cạnh góc vuông tỉ lệ nên đồng dạng, suy ra $\widehat{AHD}=\widehat{GMB}$; cộng với $\widehat{HAB}=\widehat{AHD}$ (so le trong) ta được $\widehat{HAB}=\widehat{GMB}$, tức hai đường thẳng song song.

- n1 | - | $HD\cdot BG=OB\cdot OD$ | gt | $\triangle HOD\backsim\triangle OGB$ cho $\dfrac{HD}{OB}=\dfrac{OD}{GB}$
- n2 | - | với $BM=a$ thì $AB=AD=2a$ và $OB=OD=a\sqrt{2}$ | gt | $M$ là trung điểm của $AB$; Pythagore cho $BD$; $O$ là trung điểm của $BD$
- n3 | - | $HD\cdot BG=2a^2=AD\cdot BM$ | n1, n2 | thay $OB\cdot OD=a\sqrt{2}\cdot a\sqrt{2}$
- n4 | - | $\triangle AHD\backsim\triangle GMB$ | n3, gt | hai tam giác vuông ($\widehat{ADH}=\widehat{GBM}=90^\circ$) có hai cạnh góc vuông tỉ lệ
- n5 | - | $\widehat{AHD}=\widehat{GMB}$ | n4 | hai góc tương ứng
- n6 | - | $\widehat{HAB}=\widehat{AHD}$ | gt | $AB\parallel CD$, hai góc so le trong
- n7 | - | $MG\parallel AH$ | n5, n6 | $\widehat{HAB}=\widehat{GMB}$ ở vị trí đồng vị

**Phần 2. Trình bày**

[[so-do:n1]]
Vì $\triangle HOD\backsim\triangle OGB$ (đã biết) nên $\dfrac{HD}{OB}=\dfrac{OD}{GB}$,
suy ra $HD\cdot BG=OB\cdot OD$.
[[so-do:n2]]
Đặt $BM=a$. $M$ là trung điểm của $AB$ nên $AB=2a$, và $AD=AB=2a$ (hình vuông).
$\triangle ABD$ vuông tại $A$ nên $BD^2=AB^2+AD^2=8a^2$, suy ra $BD=2a\sqrt{2}$.
$O$ là trung điểm của $BD$ nên $OB=OD=a\sqrt{2}$.
[[so-do:n3]]
$HD\cdot BG=OB\cdot OD=a\sqrt{2}\cdot a\sqrt{2}=2a^2=2a\cdot a=AD\cdot BM$.
[[so-do:n4]]
Từ $HD\cdot BG=AD\cdot BM$ suy ra $\dfrac{DH}{BM}=\dfrac{DA}{BG}$.
Xét $\triangle AHD$ và $\triangle GMB$ có
$\widehat{ADH}=\widehat{GBM}=90^\circ$ (các góc của hình vuông $ABCD$) và $\dfrac{DH}{BM}=\dfrac{DA}{BG}$.
Vậy $\triangle AHD\backsim\triangle GMB$ (hai tam giác vuông có hai cạnh góc vuông tương ứng tỉ lệ), các đỉnh tương ứng $A\leftrightarrow G$, $H\leftrightarrow M$, $D\leftrightarrow B$.
[[so-do:n5]]
Suy ra $\widehat{AHD}=\widehat{GMB}$ (hai góc tương ứng).
[[so-do:n6]]
$AB\parallel CD$ nên $\widehat{HAB}=\widehat{AHD}$ (hai góc so le trong).
[[so-do:n7]]
Do đó $\widehat{HAB}=\widehat{GMB}$.
$M$ thuộc đoạn $AB$ nên tia $MB$ trùng tia $AB$, và $H$, $G$ nằm cùng phía đối với $AB$.
Hai góc $\widehat{HAB}$ và $\widehat{GMB}$ ở vị trí đồng vị và bằng nhau
nên $MG\parallel AH$.
**hinh_lg:** VHB2-251_lg.png
**nghi_van:** (1) Đề không nói $G$, $H$ khác các đỉnh; nếu $G\equiv B$ thì $\triangle OGB$ suy biến, nhưng khi đó không có $H$ thuộc $CD$ để $\widehat{GOH}=45^\circ$, nên không cần loại trừ riêng. (2) Sách cộng "$\widehat{HOD}+\widehat{O_1}=135^\circ$" mà không nói thứ tự tia $OD$, $OH$, $OG$, $OB$; kho nêu thứ tự này (vì $H\in CD$, $G\in BC$). Đã kiểm số (50 bộ): thứ tự tia, $\triangle HOD\backsim\triangle OGB$ và $MG\parallel AH$ đều đúng.

### VHB2-252 → HH00129
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §16 BT252@p94 (giải p211–212)
**sach:** $\triangle ABC\backsim\triangle AKE$ (g.g) nên $\triangle BAK\backsim\triangle CAE$ (c.g.c); tương tự $\triangle DKE\backsim\triangle CAE$; suy ra hai tam giác $BAK$ và $DKE$ đồng dạng với tỉ số $\dfrac{AK}{KE}=1$ nên bằng nhau, cho $BC=DK$ và $CD=BK$. Kho đi đúng hướng sách, viết rõ các cặp tỉ số và chia hai trường hợp cho phép cộng/bớt góc.
**cong_cu:** đồng dạng g.g · đồng dạng c.g.c · đối xứng trục · hình bình hành
**loai:** don
**loai_cau:** tu_luan
**noi_dung:**
Lục giác $ABCDEF$ có $\widehat{B}=\widehat{D}=\widehat{F}$, $AB=BC$, $CD=DE$, $EF=FA$. Gọi $K$ là điểm đối xứng với $F$ qua $AE$.
Chứng minh rằng $BCDK$ là hình bình hành.
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Ba tam giác cân $ABC$ (đỉnh $B$), $CDE$ (đỉnh $D$), $AKE$ (đỉnh $K$, vì $K$ đối xứng với $F$ mà $FA=FE$) có cùng góc ở đỉnh nên đồng dạng; từ đó $\triangle BAK$ và $\triangle DKE$ cùng đồng dạng với $\triangle CAE$, và vì $AK=KE$ nên $BA=DK$, $BK=DE$. Thế $BA=BC$, $DE=DC$ ta được hai cặp cạnh đối bằng nhau.

- n1 | - | $KA=KE$ và $\widehat{AKE}=\widehat{B}=\widehat{D}=\widehat{F}$ | gt | $K$ đối xứng với $F$ qua $AE$ và $FA=FE$
- n2 | - | $\triangle ABC\backsim\triangle AKE$ | n1, gt | hai tam giác cân có góc ở đỉnh bằng nhau (g.g)
- n3 | - | $\triangle BAK\backsim\triangle CAE$ | n2 | c.g.c với $\widehat{BAK}=\widehat{CAE}$
- n4 | - | $\triangle DEK\backsim\triangle CEA$ | n1, gt | tương tự ở đỉnh $E$
- n5 | - | $BA=DK$ và $BK=DE$ | n1, n3, n4 | cùng đồng dạng với $\triangle CAE$, $AK=KE$
- n6 | - | $BCDK$ là hình bình hành | n5, gt | $BC=DK$ và $CD=BK$

**Phần 2. Trình bày**

[[so-do:n1]]
Đặt $\widehat{B}=\widehat{D}=\widehat{F}=\beta$.
Vì $K$ đối xứng với $F$ qua $AE$ nên $KA=FA$, $KE=FE$ và $\widehat{AKE}=\widehat{AFE}=\beta$.
Mà $FA=FE$ (gt) nên $KA=KE$.
[[so-do:n2]]
$\triangle ABC$ cân tại $B$ ($AB=BC$) có $\widehat{B}=\beta$ nên $\widehat{BAC}=\dfrac{180^\circ-\beta}{2}$.
$\triangle AKE$ cân tại $K$ ($KA=KE$) có $\widehat{K}=\beta$ nên $\widehat{KAE}=\dfrac{180^\circ-\beta}{2}$.
Xét $\triangle ABC$ và $\triangle AKE$ có $\widehat{ABC}=\widehat{AKE}$ và $\widehat{BAC}=\widehat{KAE}$.
Vậy $\triangle ABC\backsim\triangle AKE$ (g.g), suy ra $\dfrac{AB}{AK}=\dfrac{AC}{AE}$, hay $\dfrac{AB}{AC}=\dfrac{AK}{AE}$.
[[so-do:n3]]
Ta có $\widehat{BAC}=\widehat{KAE}$ (cmt).
Nếu tia $AC$ nằm giữa hai tia $AB$, $AK$ thì $\widehat{BAK}=\widehat{BAC}+\widehat{CAK}=\widehat{KAE}+\widehat{CAK}=\widehat{CAE}$.
Nếu tia $AK$ nằm giữa hai tia $AB$, $AC$ thì $\widehat{BAK}=\widehat{BAC}-\widehat{KAC}=\widehat{KAE}-\widehat{KAC}=\widehat{CAE}$.
Trong cả hai trường hợp $\widehat{BAK}=\widehat{CAE}$.
Xét $\triangle BAK$ và $\triangle CAE$ có $\dfrac{AB}{AC}=\dfrac{AK}{AE}$ (cmt) và $\widehat{BAK}=\widehat{CAE}$.
Vậy $\triangle BAK\backsim\triangle CAE$ (c.g.c), suy ra $\dfrac{BA}{CA}=\dfrac{AK}{AE}=\dfrac{BK}{CE}$. (1)
[[so-do:n4]]
$\triangle CDE$ cân tại $D$ ($DC=DE$) có $\widehat{D}=\beta$ nên $\widehat{DEC}=\dfrac{180^\circ-\beta}{2}=\widehat{KEA}$.
Xét $\triangle CDE$ và $\triangle AKE$ có $\widehat{CDE}=\widehat{AKE}$ và $\widehat{DEC}=\widehat{KEA}$
nên $\triangle CDE\backsim\triangle AKE$ (g.g), suy ra $\dfrac{ED}{EC}=\dfrac{EK}{EA}$.
Lập luận như ở trên (cộng hoặc bớt cùng $\widehat{CEK}$ vào hai góc bằng nhau $\widehat{DEC}=\widehat{KEA}$) ta có $\widehat{DEK}=\widehat{CEA}$.
Xét $\triangle DEK$ và $\triangle CEA$ có $\dfrac{ED}{EC}=\dfrac{EK}{EA}$ và $\widehat{DEK}=\widehat{CEA}$.
Vậy $\triangle DEK\backsim\triangle CEA$ (c.g.c), suy ra $\dfrac{DK}{CA}=\dfrac{EK}{EA}=\dfrac{DE}{CE}$. (2)
[[so-do:n5]]
Vì $AK=KE$ (cmt) nên $\dfrac{AK}{AE}=\dfrac{KE}{AE}$.
Từ (1) và (2): $\dfrac{BA}{CA}=\dfrac{AK}{AE}=\dfrac{EK}{EA}=\dfrac{DK}{CA}$, suy ra $BA=DK$.
Cũng từ (1) và (2): $\dfrac{BK}{CE}=\dfrac{AK}{AE}=\dfrac{EK}{EA}=\dfrac{DE}{CE}$, suy ra $BK=DE$.
[[so-do:n6]]
Mà $BA=BC$ và $DE=DC$ (gt) nên $BC=DK$ và $CD=BK$.
Tứ giác $BCDK$ có các cạnh đối bằng nhau từng đôi một
nên $BCDK$ là hình bình hành.
**hinh:** VHB2-252.png
**hinh_lg:** VHB2-252_lg.png
**nghi_van:** (1) Sách kết luận hình bình hành từ "hai cặp cạnh đối bằng nhau" mà ngầm coi $BCDK$ không tự cắt; kho giữ cách kết luận này như sách. Đã kiểm số (80 bộ, góc $\beta$ khác nhau): $BCDK$ luôn là hình bình hành (thực ra $K=B+D-C$ theo vectơ). (2) Bước "cùng cộng / cùng bớt một góc" chia hai trường hợp vì vị trí tia $AK$ so với tia $AC$ phụ thuộc hình; đo trên 80 bộ: tia $AC$ nằm giữa $AB$, $AK$ ở 75 bộ, tia $AK$ nằm giữa $AB$, $AC$ ở 5 bộ, không có trường hợp khác. (3) Đề không nói lục giác lồi; kho vẽ lục giác lồi.

### VHB2-253 → DE_SAU (HH00136)
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §16 BT253@p94 (giải p212–213)
**noi_dung:** Dựng tam giác $ABC$, biết độ dài ba đường cao của nó bằng $h_a$, $h_b$, $h_c$ cho trước.
**ly_do:** Bài dựng hình (dựng tam giác biết ba đường cao), thuộc bài Dựng hình HH00136.

### VHB2-254 → DE_SAU (HH00136)
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §16 BT254@p94 (giải p213)
**noi_dung:** Cho tam giác $ABC$. Dựng hình bình hành $AEMD$ có $D$, $M$, $E$ theo thứ tự thuộc các cạnh $AB$, $BC$, $CA$ sao cho các tam giác $MDE$ và $ABC$ đồng dạng.
**ly_do:** Bài dựng hình (dựng hình bình hành nội tiếp tam giác với hai tam giác đồng dạng), thuộc bài Dựng hình HH00136.

### VHB2-255 → DE_SAU (HH00136)
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §16 BT255@p94 (giải p213–214)
**noi_dung:** Cho tam giác $ABC$. Dựng điểm $M$ thuộc cạnh $AB$, điểm $N$ thuộc cạnh $AC$ sao cho $BM=CN=\dfrac{1}{2}MN$.
**ly_do:** Bài dựng hình (dựng hai điểm thoả điều kiện độ dài), thuộc bài Dựng hình HH00136.

### VHB2-256 → HH00129
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §16 BT256@p94 (giải p214)
**sach:** Gọi $O$ là giao của $AA'$ và $BB'$; từ $A'B'\parallel AB$ có $\dfrac{OB'}{OB}=\dfrac{OA'}{OA}=\dfrac{A'B'}{AB}=\dfrac{B'C'}{BC}$, rồi $\triangle OB'C'\backsim\triangle OBC$ (c.g.c) suy ra $C$, $O$, $C'$ thẳng hàng. Kho đổi bước cuối: thay vì "góc bằng nhau nên thẳng hàng" (cần xét vị trí hai điểm $C$, $C'$ đối với $BB'$), kho dùng hai hình thang $ABA'B'$ và $BCB'C'$, tìm giao điểm $O'$ của $BB'$ với $CC'$ rồi chứng tỏ $O'\equiv O$ vì cùng chia đoạn $BB'$ theo một tỉ số; cách này vẫn dựa trên đồng dạng của hai tam giác có đáy song song.
**cong_cu:** đồng dạng (hai đáy hình thang song song) · hình thang
**loai:** don
**loai_cau:** tu_luan
**noi_dung:**
Cho bốn điểm $A$, $C'$, $D'$, $B$ thẳng hàng theo thứ tự ấy. Vẽ về một phía của $AB$ các hình vuông $ABCD$ và $A'B'C'D'$.
Chứng minh rằng các đường thẳng $AA'$, $BB'$, $CC'$, $DD'$ đồng quy.
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Gọi $O$ là giao điểm của hai đường chéo $AA'$, $BB'$ của hình thang $ABA'B'$; $O$ chia đoạn $BB'$ theo tỉ số hai cạnh hai hình vuông. Hình thang $BCB'C'$ có hai đường chéo $BB'$, $CC'$ cắt nhau tại một điểm cũng chia $BB'$ theo đúng tỉ số đó, nên điểm ấy trùng $O$; hình thang $ADA'D'$ cho $DD'$ đi qua $O$ tương tự.

- n1 | - | $O=AA'\cap BB'$ nằm giữa $B$ và $B'$ và $\dfrac{OB'}{OB}=\dfrac{OA'}{OA}=\dfrac{n}{m}$ | gt | $ABA'B'$ là hình thang ($AB\parallel A'B'$), hai tam giác $OAB$, $OA'B'$ đồng dạng
- n2 | - | $O'=BB'\cap CC'$ nằm giữa $B$ và $B'$ và $\dfrac{O'B'}{O'B}=\dfrac{n}{m}$ | gt | $BCB'C'$ là hình thang ($BC\parallel B'C'$), hai tam giác $O'BC$, $O'B'C'$ đồng dạng
- n3 | - | $O'$ trùng $O$ | n1, n2 | hai điểm trong đoạn $BB'$ chia đoạn theo cùng một tỉ số
- n4 | - | đường thẳng $CC'$ đi qua $O$ | n2, n3 | $O'$ thuộc $CC'$
- n5 | - | $AA'$, $BB'$, $CC'$, $DD'$ đồng quy tại $O$ | n1, n4, gt | $DD'$ đi qua $O$ theo cách tương tự với hình thang $ADA'D'$

**Phần 2. Trình bày**

[[so-do:n1]]
Gọi $m$ là cạnh của hình vuông $ABCD$ và $n$ là cạnh của hình vuông $A'B'C'D'$.
$A'B'\parallel C'D'$ (hai cạnh đối của hình vuông $A'B'C'D'$) mà $C'D'$ nằm trên đường thẳng $AB$ nên $A'B'\parallel AB$.
Các điểm $A$, $C'$, $D'$, $B$ theo thứ tự đó trên $AB$, còn $B'C'\perp AB$, $A'D'\perp AB$ (các góc của hình vuông) và $A'$, $B'$ nằm cùng phía đối với $AB$,
nên $ABA'B'$ là hình thang có hai đáy $AB$, $A'B'$ và hai đường chéo $AA'$, $BB'$.
Gọi $O$ là giao điểm của $AA'$ và $BB'$; $O$ nằm trong hình thang nên $O$ nằm giữa $B$ và $B'$, giữa $A$ và $A'$.
Vì $A'B'\parallel AB$ nên $\widehat{OA'B'}=\widehat{OAB}$ và $\widehat{OB'A'}=\widehat{OBA}$ (so le trong),
do đó $\triangle OAB\backsim\triangle OA'B'$ (g.g), suy ra $\dfrac{OB'}{OB}=\dfrac{OA'}{OA}=\dfrac{A'B'}{AB}=\dfrac{n}{m}$.
[[so-do:n2]]
$BC\perp AB$ và $B'C'\perp AB$ nên $BC\parallel B'C'$.
$B$, $C'$ thuộc $AB$ còn $C$ và $B'$ nằm cùng phía đối với $AB$,
nên $BCB'C'$ là hình thang có hai đáy $BC$, $C'B'$ và hai đường chéo $BB'$, $CC'$.
Gọi $O'$ là giao điểm của $BB'$ và $CC'$; $O'$ nằm trong hình thang nên $O'$ nằm giữa $B$ và $B'$.
Vì $BC\parallel B'C'$ nên $\widehat{O'BC}=\widehat{O'B'C'}$ và $\widehat{O'CB}=\widehat{O'C'B'}$ (so le trong),
do đó $\triangle O'BC\backsim\triangle O'B'C'$ (g.g), suy ra $\dfrac{O'B'}{O'B}=\dfrac{B'C'}{BC}=\dfrac{n}{m}$.
[[so-do:n3]]
$O$ và $O'$ đều nằm giữa $B$ và $B'$ và $\dfrac{OB'}{OB}=\dfrac{O'B'}{O'B}=\dfrac{n}{m}$ (cmt).
Trên đoạn $BB'$ chỉ có một điểm chia đoạn theo tỉ số $\dfrac{n}{m}$ (tính từ $B'$ so với $B$),
nên $O'$ trùng $O$.
[[so-do:n4]]
$O'$ thuộc đường thẳng $CC'$ (định nghĩa) và $O'\equiv O$ (cmt)
nên đường thẳng $CC'$ đi qua $O$.
[[so-do:n5]]
Xét hình thang $ADA'D'$ có hai đáy $AD$, $D'A'$ (cùng vuông góc với $AB$, $D$ và $A'$ cùng phía đối với $AB$) và hai đường chéo $AA'$, $DD'$.
Gọi $O''$ là giao điểm của $AA'$ và $DD'$; $O''$ nằm giữa $A$ và $A'$.
Vì $AD\parallel A'D'$ nên $\triangle O''AD\backsim\triangle O''A'D'$ (g.g), suy ra $\dfrac{O''A'}{O''A}=\dfrac{A'D'}{AD}=\dfrac{n}{m}$.
Mà $O$ cũng nằm giữa $A$ và $A'$ với $\dfrac{OA'}{OA}=\dfrac{n}{m}$ (cmt),
nên $O''$ trùng $O$, tức $DD'$ đi qua $O$.
Vậy bốn đường thẳng $AA'$, $BB'$, $CC'$, $DD'$ đồng quy tại $O$.
**hinh:** VHB2-256.png
**hinh_lg:** VHB2-256_lg.png
**nghi_van:** (1) Sách kết luận "góc bằng nhau nên $C$, $O$, $C'$ thẳng hàng" mà không xét $C$, $C'$ khác phía $BB'$; kho dùng cách hình thang + tỉ số chia đoạn để tránh xét vị trí. (2) Hai hình thang $ABA'B'$, $BCB'C'$, $ADA'D'$ được coi là lồi (khẳng định từ thứ tự $A$, $C'$, $D'$, $B$ và hai hình vuông cùng phía $AB$). Đã kiểm số (50 bộ): $C$, $O$, $C'$ và $D$, $O$, $D'$ thẳng hàng.
