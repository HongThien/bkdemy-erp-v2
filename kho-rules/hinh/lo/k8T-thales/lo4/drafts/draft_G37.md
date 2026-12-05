### TCHH-5.1 → HH00163
**nguon:** Tuyển chọn CĐ BD HSG Toán 8 – Hình học · CĐ5 Bài 1@p194 (giải p194–195)
**sach:** Sách dựng điểm $F$ sao cho $ACFD$ là hình bình hành, có hai tam giác vuông cân $DBF$, $DEF$ và $E$ là trung điểm $AF$, rồi hai tam giác vuông $BFA$, $ACD$ có hai cạnh góc vuông tỉ lệ nên đồng dạng, cho $\widehat{BAF}=\widehat{ADC}$; cộng góc ra $90^\circ$. Kho đi đúng hướng sách, viết đủ các bước sách bỏ qua (vì sao $E$ là trung điểm $AF$, vì sao $\widehat{BFA}=90^\circ$, thứ tự các tia).
**cong_cu:** đồng dạng hai tam giác vuông (hai cạnh góc vuông tỉ lệ) · hình bình hành · tam giác vuông cân · Pythagore
**loai:** don
**loai_cau:** tu_luan
**noi_dung:**
Cho tam giác $ABC$ vuông tại $C$. Trên cạnh góc vuông $BC$ lấy các điểm $D$ và $E$ sao cho $BD=DE=EC$.
Chứng minh rằng nếu $BC=3AC$ thì $\widehat{AEC}+\widehat{ADC}+\widehat{ABC}=90^\circ$.
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** $BD=DE=EC=AC$ gợi ý dựng thêm điểm $F$ để $ACFD$ là hình bình hành: khi đó $DF=AC$ vuông góc với $BC$, tạo hai tam giác vuông cân $DBF$, $DEF$ nên $\widehat{BFA}=90^\circ$, và $E$ là trung điểm $AF$. Hai tam giác vuông $AFB$, $DCA$ có hai cạnh góc vuông tỉ lệ ($2:1$) nên đồng dạng, đổi $\widehat{ADC}$ thành $\widehat{BAE}$; cộng với $\widehat{AEC}=\widehat{EAC}$ ta được đúng $\widehat{BAC}$.

- n1 | - | $\widehat{AEC}=\widehat{EAC}=45^\circ$ | gt | $EC=\dfrac13BC=AC$ nên $\triangle ACE$ vuông cân tại $C$
- n2 | - | $DF\perp BC$ và $DF=DB=DE=AC$ | gt | $F$ dựng thêm sao cho $ACFD$ là hình bình hành
- n3 | - | $\widehat{BFE}=90^\circ$ | n2 | $\triangle DBF$, $\triangle DEF$ vuông cân tại $D$
- n4 | - | $E$ là trung điểm của $AF$ | n2, gt | $E$ là trung điểm của đường chéo $CD$ của hình bình hành $ACFD$
- n5 | - | $\dfrac{FA}{FB}=\dfrac{CD}{CA}=2$ | n2, n4, gt | định lí Pythagore: $FA=2AE=2a\sqrt2$, $FB=a\sqrt2$
- n6 | - | $\triangle AFB\backsim\triangle DCA$ | n3, n4, n5, gt | hai tam giác vuông có hai cạnh góc vuông tương ứng tỉ lệ
- n7 | - | $\widehat{BAE}=\widehat{ADC}$ | n4, n6 | hai góc tương ứng, $E$ thuộc đoạn $AF$
- n8 | - | $\widehat{AEC}+\widehat{ADC}+\widehat{ABC}=90^\circ$ | n1, n7 | $\widehat{BAE}+\widehat{EAC}=\widehat{BAC}$ và $\widehat{BAC}+\widehat{ABC}=90^\circ$

**Phần 2. Trình bày**

[[so-do:n1]]
Đặt $AC=a$ thì $BC=3a$ (gt).
Vì $BD=DE=EC$ (gt) và $D$, $E$ nằm trên cạnh $BC$ theo thứ tự $B$, $D$, $E$, $C$
nên $BD=DE=EC=\dfrac13BC=a$.
Xét $\triangle ACE$ có $\widehat{ACE}=90^\circ$ (gt) và $CE=CA=a$
nên $\triangle ACE$ vuông cân tại $C$.
Suy ra $\widehat{AEC}=\widehat{EAC}=45^\circ$.
[[so-do:n2]]
Lấy điểm $F$ sao cho $ACFD$ là hình bình hành.
Khi đó $DF\parallel AC$ và $DF=AC=a$ (tính chất hình bình hành).
Mà $AC\perp BC$ (gt) nên $DF\perp BC$.
Vậy $DF=DB=DE=a$ và $\widehat{FDB}=\widehat{FDE}=90^\circ$.
[[so-do:n3]]
$\triangle DBF$ vuông tại $D$ có $DB=DF$ nên vuông cân tại $D$,
suy ra $\widehat{DFB}=45^\circ$.
$\triangle DEF$ vuông tại $D$ có $DE=DF$ nên vuông cân tại $D$,
suy ra $\widehat{DFE}=45^\circ$.
$D$ nằm giữa $B$ và $E$ nên tia $FD$ nằm giữa hai tia $FB$, $FE$.
Do đó $\widehat{BFE}=\widehat{DFB}+\widehat{DFE}=90^\circ$.
[[so-do:n4]]
$E$ là trung điểm của $CD$ ($DE=EC$, gt) mà $CD$ là một đường chéo của hình bình hành $ACFD$
nên $E$ là giao điểm hai đường chéo $CD$, $AF$ (tính chất hai đường chéo hình bình hành).
Suy ra $E$ là trung điểm của $AF$: $A$, $E$, $F$ thẳng hàng, $E$ nằm giữa $A$ và $F$, $AE=EF$.
[[so-do:n5]]
$\triangle ACE$ vuông tại $C$ nên $AE^2=AC^2+CE^2=2a^2$ (định lí Pythagore),
suy ra $AE=a\sqrt2$ và $FA=2AE=2a\sqrt2$.
$\triangle DBF$ vuông tại $D$ nên $FB^2=DB^2+DF^2=2a^2$ (định lí Pythagore),
suy ra $FB=a\sqrt2$.
Do đó $\dfrac{FA}{FB}=\dfrac{2a\sqrt2}{a\sqrt2}=2$.
Mặt khác $CD=CE+ED=2a$ nên $\dfrac{CD}{CA}=\dfrac{2a}{a}=2$.
Vậy $\dfrac{FA}{FB}=\dfrac{CD}{CA}$.
[[so-do:n6]]
Từ $\dfrac{FA}{FB}=\dfrac{CD}{CA}$ suy ra $\dfrac{FA}{CD}=\dfrac{FB}{CA}$.
Vì $E$ thuộc đoạn $FA$ nên $\widehat{AFB}=\widehat{EFB}=90^\circ$ (cmt).
Vì $D$ thuộc đoạn $CB$ nên $\widehat{DCA}=\widehat{BCA}=90^\circ$ (gt).
Xét $\triangle AFB$ và $\triangle DCA$ có
$\widehat{AFB}=\widehat{DCA}=90^\circ$ (cmt)
và $\dfrac{FA}{CD}=\dfrac{FB}{CA}$ (cmt)
nên $\triangle AFB\backsim\triangle DCA$ (hai tam giác vuông có hai cạnh góc vuông tương ứng tỉ lệ).
[[so-do:n7]]
Suy ra $\widehat{FAB}=\widehat{CDA}$ (hai góc tương ứng).
Mà $E$ thuộc đoạn $AF$ nên $\widehat{FAB}=\widehat{EAB}$.
Vậy $\widehat{BAE}=\widehat{ADC}$.
[[so-do:n8]]
$E$ nằm giữa $B$ và $C$ nên tia $AE$ nằm giữa hai tia $AB$, $AC$,
do đó $\widehat{BAE}+\widehat{EAC}=\widehat{BAC}$.
Ta có $\widehat{AEC}=\widehat{EAC}$ và $\widehat{ADC}=\widehat{BAE}$ (cmt)
nên $\widehat{AEC}+\widehat{ADC}+\widehat{ABC}=\widehat{EAC}+\widehat{BAE}+\widehat{ABC}=\widehat{BAC}+\widehat{ABC}$.
Mà $\triangle ABC$ vuông tại $C$ nên $\widehat{BAC}+\widehat{ABC}=90^\circ$ (tổng ba góc của tam giác).
Vậy $\widehat{AEC}+\widehat{ADC}+\widehat{ABC}=90^\circ$.
**hinh:** TCHH-5-1.png
**hinh_lg:** TCHH-5-1_lg.png
**nghi_van:** Soát C: bản trạm đi cách khác sách ($\triangle EAD\backsim\triangle EBA$ c.g.c) trong khi lời giải sách đúng — trái [8T-7]; viết lại theo hướng sách (điểm $F$, hai tam giác vuông đồng dạng), cặp đồng dạng chủ chốt là hai tam giác vuông có hai cạnh góc vuông tỉ lệ nên đích đổi HH00129 → HH00163. Đã kiểm số 60 bộ ($a$ và hướng bất kì): mọi dòng của sơ đồ đúng.

### TCHH-5.8 → HH00163
**nguon:** Tuyển chọn CĐ BD HSG Toán 8 – Hình học · CĐ5 Bài 8@p198 (giải p198–199)
**sach:** Sách dùng $H$ là tâm đường tròn nội tiếp để viết các tỉ số trên $CF$, nhưng dòng $\dfrac{HI}{CD}=\dfrac{FH}{FC}$ ngầm coi $H$ nằm trên $CF$ (đúng điều cần chứng minh) nên không chép theo được. Kho chứng minh trực tiếp rằng $FC$, $EB$ là tia phân giác của $\widehat{DFE}$, $\widehat{DEF}$ (các cặp tam giác đồng dạng $AEF\backsim ABC$, $BDF\backsim BAC$, $CDE\backsim CAB$ từ tam giác vuông đồng dạng), không dùng $H$ ở bước nào cho tới dòng cuối.
**cong_cu:** đồng dạng tam giác vuông (g.g) · đồng dạng c.g.c · tâm đường tròn nội tiếp là giao ba đường phân giác (lớp 9)
**loai:** don
**loai_cau:** tu_luan
**noi_dung:**
Cho tam giác nhọn $ABC$ có ba đường cao $AD$, $BE$, $CF$.
Chứng minh rằng nếu $H$ là tâm đường tròn nội tiếp của $\triangle DEF$ thì $H$ là trực tâm của $\triangle ABC$.
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Chứng minh $CF$ và $BE$ chính là hai tia phân giác của $\triangle DEF$ nhờ ba cặp tam giác đồng dạng ($\triangle AEF$, $\triangle BDF$, $\triangle CDE$ đồng dạng với $\triangle ABC$); khi đó tâm nội tiếp $H$ là giao của $CF$ và $BE$, tức là trực tâm.

- n1 | - | $\widehat{AFE}=\widehat{ACB}$ và $\widehat{AEF}=\widehat{ABC}$ | gt | $\triangle ABE\backsim\triangle ACF$ (g.g) rồi $\triangle AEF\backsim\triangle ABC$ (c.g.c)
- n2 | - | $\widehat{BFD}=\widehat{BCA}$ | gt | $\triangle BAD\backsim\triangle BCF$ (g.g) rồi $\triangle BDF\backsim\triangle BAC$ (c.g.c)
- n3 | - | $\widehat{CED}=\widehat{CBA}$ | gt | $\triangle CBE\backsim\triangle CAD$ (g.g) rồi $\triangle CDE\backsim\triangle CAB$ (c.g.c)
- n4 | - | $FC$ là tia phân giác của $\widehat{DFE}$ | n1, n2 | $\widehat{AFE}=\widehat{BFD}$ và $CF\perp AB$ cho $\widehat{EFC}=\widehat{CFD}$
- n5 | - | $EB$ là tia phân giác của $\widehat{DEF}$ | n1, n3 | $\widehat{AEF}=\widehat{CED}$ và $BE\perp AC$ cho $\widehat{FEB}=\widehat{BED}$
- n6 | - | $H$ là trực tâm của $\triangle ABC$ | n4, n5 | $H$ là giao của hai phân giác $FC$, $EB$ và cũng là giao của hai đường cao $CF$, $BE$

**Phần 2. Trình bày**

[[so-do:n1]]
Vì $\triangle ABC$ nhọn nên các chân đường cao $D$, $E$, $F$ nằm trong các cạnh $BC$, $CA$, $AB$.
Xét $\triangle ABE$ và $\triangle ACF$ có
$\widehat{AEB}=\widehat{AFC}=90^\circ$ (gt) và $\widehat{BAE}$ chung
nên $\triangle ABE\backsim\triangle ACF$ (g.g).
Suy ra $\dfrac{AE}{AF}=\dfrac{AB}{AC}$, hay $\dfrac{AE}{AB}=\dfrac{AF}{AC}$.
Xét $\triangle AEF$ và $\triangle ABC$ có
$\widehat{EAF}$ chung và $\dfrac{AE}{AB}=\dfrac{AF}{AC}$ (cmt)
nên $\triangle AEF\backsim\triangle ABC$ (c.g.c).
Suy ra $\widehat{AFE}=\widehat{ACB}$ và $\widehat{AEF}=\widehat{ABC}$ (hai góc tương ứng).
[[so-do:n2]]
Xét $\triangle BAD$ và $\triangle BCF$ có
$\widehat{BDA}=\widehat{BFC}=90^\circ$ (gt) và $\widehat{ABD}$ chung
nên $\triangle BAD\backsim\triangle BCF$ (g.g).
Suy ra $\dfrac{BD}{BF}=\dfrac{BA}{BC}$.
Xét $\triangle BDF$ và $\triangle BAC$ có
$\widehat{DBF}$ chung và $\dfrac{BD}{BA}=\dfrac{BF}{BC}$ (cmt)
nên $\triangle BDF\backsim\triangle BAC$ (c.g.c).
Suy ra $\widehat{BFD}=\widehat{BCA}$ (hai góc tương ứng).
[[so-do:n3]]
Xét $\triangle CBE$ và $\triangle CAD$ có
$\widehat{CEB}=\widehat{CDA}=90^\circ$ (gt) và $\widehat{BCE}$ chung
nên $\triangle CBE\backsim\triangle CAD$ (g.g).
Suy ra $\dfrac{CE}{CD}=\dfrac{CB}{CA}$, hay $\dfrac{CD}{CA}=\dfrac{CE}{CB}$.
Xét $\triangle CDE$ và $\triangle CAB$ có
$\widehat{DCE}$ chung và $\dfrac{CD}{CA}=\dfrac{CE}{CB}$ (cmt)
nên $\triangle CDE\backsim\triangle CAB$ (c.g.c).
Suy ra $\widehat{CED}=\widehat{CBA}$ (hai góc tương ứng).
[[so-do:n4]]
Ta có $\widehat{AFE}=\widehat{ACB}$ và $\widehat{BFD}=\widehat{BCA}$ (cmt) nên $\widehat{AFE}=\widehat{BFD}$.
Vì $CF\perp AB$ (gt) nên $\widehat{AFC}=\widehat{BFC}=90^\circ$.
$E$ thuộc cạnh $AC$ nên tia $FE$ nằm giữa hai tia $FA$, $FC$, do đó $\widehat{EFC}=90^\circ-\widehat{AFE}$.
$D$ thuộc cạnh $BC$ nên tia $FD$ nằm giữa hai tia $FB$, $FC$, do đó $\widehat{DFC}=90^\circ-\widehat{BFD}$.
Suy ra $\widehat{EFC}=\widehat{DFC}$.
Mặt khác $E$ cùng phía với $A$, $D$ cùng phía với $B$ đối với đường thẳng $CF$, mà $A$, $B$ nằm khác phía đối với $CF$ ($F$ nằm giữa $A$ và $B$)
nên $E$ và $D$ nằm khác phía đối với $CF$.
Vậy $FC$ là tia phân giác của $\widehat{DFE}$.
[[so-do:n5]]
Ta có $\widehat{AEF}=\widehat{ABC}$ và $\widehat{CED}=\widehat{CBA}$ (cmt) nên $\widehat{AEF}=\widehat{CED}$.
Vì $BE\perp AC$ (gt) nên $\widehat{AEB}=\widehat{CEB}=90^\circ$.
$F$ thuộc cạnh $AB$ nên $\widehat{FEB}=90^\circ-\widehat{AEF}$; $D$ thuộc cạnh $BC$ nên $\widehat{BED}=90^\circ-\widehat{CED}$.
Suy ra $\widehat{FEB}=\widehat{BED}$.
Lại có $F$, $D$ nằm khác phía đối với $BE$ (lí luận như trên: $F$ cùng phía với $A$, $D$ cùng phía với $C$, còn $A$, $C$ khác phía đối với $BE$).
Vậy $EB$ là tia phân giác của $\widehat{DEF}$.
[[so-do:n6]]
$H$ là tâm đường tròn nội tiếp $\triangle DEF$ (gt) nên $H$ là giao điểm các tia phân giác của $\triangle DEF$, do đó $H$ nằm trên $FC$ và $EB$ (cmt).
Hai đường thẳng $CF$, $BE$ cắt nhau tại đúng một điểm, đó là trực tâm của $\triangle ABC$ (giao của hai đường cao).
Vậy $H$ là trực tâm của $\triangle ABC$.
**hinh:** TCHH-5-8.png
**hinh_lg:** TCHH-5-8_lg.png
**nghi_van:** (1) Lời giải sách có chỗ vòng tròn (coi $H$ nằm trên $CF$ ngay từ đầu), kho viết lại hẳn: chỉ dùng $H$ ở dòng cuối. (2) Đề dùng "tâm đường tròn nội tiếp" (kiến thức lớp 9, sách tự ghi) nên ghi nhãn `lớp 9` ở `cong_cu`. (3) Mệnh đề đúng cho tam giác nhọn (trực tâm trùng tâm nội tiếp tam giác chân đường cao); đã kiểm số 60 tam giác nhọn.

### TCHH-5.15 → HH00129
**nguon:** Tuyển chọn CĐ BD HSG Toán 8 – Hình học · CĐ5 Bài 15@p201-202 (giải p202–203)
**sach:** Sách dùng đồng dạng để có tỉ lệ, rồi tính chất phân giác và Thalès đảo. Kho đi: ba cặp g.g cho $\dfrac{AB}{AC}=\dfrac{AC}{AD}=\dfrac{AD}{AE}$; $\triangle ABD\backsim\triangle ACE$ (c.g.c) cho $\widehat{ABD}=\widehat{ACE}$; $\triangle ABP\backsim\triangle ACQ$ (g.g) cho $PQ\parallel CD$ (Thalès đảo); cuối cùng bổ đề hình thang cho hình thang $PQDC$ để $AM$ qua trung điểm $CD$.
**cong_cu:** đồng dạng g.g và c.g.c · Thalès đảo · bổ đề hình thang
**loai:** don
**loai_cau:** tu_luan
**noi_dung:**
Cho ngũ giác lồi $ABCDE$ thỏa mãn $\widehat{BAC}=\widehat{CAD}=\widehat{DAE}$ và $\widehat{ABC}=\widehat{ACD}=\widehat{ADE}$.
Đường thẳng $BD$ cắt $CE$ tại $M$.
Chứng minh rằng $AM$ đi qua trung điểm của $CD$.
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Ba tam giác $ABC$, $ACD$, $ADE$ đồng dạng với nhau nên các cạnh từ $A$ lập thành cấp số nhân; suy ra $\triangle ABD\backsim\triangle ACE$ và hai điểm $P=BD\cap AC$, $Q=CE\cap AD$ thoả $PQ\parallel CD$. Hình thang $PQDC$ có hai cạnh bên cắt nhau tại $A$ và hai đường chéo cắt nhau tại $M$, nên $AM$ đi qua trung điểm hai đáy.

- n1 | - | $\dfrac{AB}{AC}=\dfrac{AC}{AD}=\dfrac{AD}{AE}$ | gt | $\triangle ABC\backsim\triangle ACD\backsim\triangle ADE$ (g.g)
- n2 | - | $\widehat{BAD}=\widehat{CAE}$ | gt | cùng bằng $2\widehat{BAC}$ (cộng hai góc bằng nhau)
- n3 | - | $\triangle ABD\backsim\triangle ACE$ và $\widehat{ABD}=\widehat{ACE}$ | n1, n2 | c.g.c ($\dfrac{AB}{AC}=\dfrac{AD}{AE}$, $\widehat{BAD}=\widehat{CAE}$)
- n4 | - | $\dfrac{AP}{AQ}=\dfrac{AB}{AC}$ ($P=BD\cap AC$, $Q=CE\cap AD$) | n3 | $\triangle ABP\backsim\triangle ACQ$ (g.g)
- n5 | - | $PQ\parallel CD$ | n1, n4 | Thalès đảo ($\dfrac{AP}{AC}=\dfrac{AQ}{AD}$)
- n6 | - | $A$, $M$, trung điểm $CD$ thẳng hàng | n5 | bổ đề hình thang $PQDC$ (cạnh bên $PC$, $QD$ cắt nhau tại $A$; đường chéo $PD$, $QC$ cắt nhau tại $M$)

**Phần 2. Trình bày**

[[so-do:n1]]
Xét $\triangle ABC$ và $\triangle ACD$ có
$\widehat{BAC}=\widehat{CAD}$ và $\widehat{ABC}=\widehat{ACD}$ (gt)
nên $\triangle ABC\backsim\triangle ACD$ (g.g).
Suy ra $\dfrac{AB}{AC}=\dfrac{AC}{AD}$. (1)
Xét $\triangle ACD$ và $\triangle ADE$ có
$\widehat{CAD}=\widehat{DAE}$ và $\widehat{ACD}=\widehat{ADE}$ (gt)
nên $\triangle ACD\backsim\triangle ADE$ (g.g).
Suy ra $\dfrac{AC}{AD}=\dfrac{AD}{AE}$. (2)
Từ (1) và (2): $\dfrac{AB}{AC}=\dfrac{AC}{AD}=\dfrac{AD}{AE}$.
[[so-do:n2]]
Ngũ giác $ABCDE$ lồi nên tia $AC$ nằm giữa hai tia $AB$, $AD$ và tia $AD$ nằm giữa hai tia $AC$, $AE$.
Do đó $\widehat{BAD}=\widehat{BAC}+\widehat{CAD}$ và $\widehat{CAE}=\widehat{CAD}+\widehat{DAE}$.
Mà $\widehat{BAC}=\widehat{CAD}=\widehat{DAE}$ (gt)
nên $\widehat{BAD}=\widehat{CAE}$.
[[so-do:n3]]
Từ $\dfrac{AB}{AC}=\dfrac{AC}{AD}=\dfrac{AD}{AE}$ (cmt) có $\dfrac{AB}{AC}=\dfrac{AD}{AE}$.
Xét $\triangle ABD$ và $\triangle ACE$ có
$\dfrac{AB}{AC}=\dfrac{AD}{AE}$ và $\widehat{BAD}=\widehat{CAE}$ (cmt)
nên $\triangle ABD\backsim\triangle ACE$ (c.g.c).
Suy ra $\widehat{ABD}=\widehat{ACE}$ (hai góc tương ứng).
[[so-do:n4]]
Gọi $P$ là giao điểm của $BD$ và $AC$, $Q$ là giao điểm của $CE$ và $AD$.
Vì $ABCDE$ là ngũ giác lồi nên các đường chéo cắt nhau tại điểm nằm trong, $P$ thuộc đoạn $AC$, $Q$ thuộc đoạn $AD$.
Xét $\triangle ABP$ và $\triangle ACQ$ có
$\widehat{BAP}=\widehat{BAC}=\widehat{CAD}=\widehat{CAQ}$ (gt)
và $\widehat{ABP}=\widehat{ABD}=\widehat{ACE}=\widehat{ACQ}$ (cmt)
nên $\triangle ABP\backsim\triangle ACQ$ (g.g).
Suy ra $\dfrac{AP}{AQ}=\dfrac{AB}{AC}$.
[[so-do:n5]]
Mà $\dfrac{AB}{AC}=\dfrac{AC}{AD}$ (cmt) nên $\dfrac{AP}{AQ}=\dfrac{AC}{AD}$, hay $\dfrac{AP}{AC}=\dfrac{AQ}{AD}$.
Xét $\triangle ACD$ có $P$ thuộc $AC$, $Q$ thuộc $AD$ và $\dfrac{AP}{AC}=\dfrac{AQ}{AD}$
nên $PQ\parallel CD$ (định lí Thalès đảo).
[[so-do:n6]]
Gọi $I$ là trung điểm của $CD$.
$M$ là giao điểm của $BD$ và $CE$ mà $P\in BD$, $Q\in CE$ nên $M$ là giao điểm của $PD$ và $QC$.
Tứ giác $PQDC$ có $PQ\parallel CD$ nên là hình thang; hai cạnh bên $PC$, $QD$ cắt nhau tại $A$ và hai đường chéo $PD$, $QC$ cắt nhau tại $M$.
Theo bổ đề hình thang, giao điểm hai cạnh bên, giao điểm hai đường chéo và trung điểm hai đáy thẳng hàng.
Do đó $A$, $M$, $I$ thẳng hàng.
Vậy $AM$ đi qua trung điểm $I$ của $CD$.
**hinh:** TCHH-5-15.png
**hinh_lg:** TCHH-5-15_lg.png
**nghi_van:** (1) Sách ghi "đa giác $ABCDE$"; kho ghi "ngũ giác lồi" theo hình sách (cần lồi để $P$, $Q$ nằm trong các đoạn $AC$, $AD$ và các tia nằm giữa nhau). (2) Đã dựng xoắn ốc đồng dạng, lọc 60 bộ ngũ giác lồi và kiểm từng dòng sơ đồ: đều đúng.

### TCHH-3.II.8 → HH00129
**nguon:** Tuyển chọn CĐ BD HSG Toán 8 – Hình học · CĐ3 II Bài 8@p148 (giải p148–149) · Đề thi HSG huyện Thạch Hà, năm 2003–2004
**sach:** Ý a: hai lần Thalès ($BC\parallel AN$, $CD\parallel AM$) cho $MB\cdot DN=a^2$. Ý b: $\triangle MBD\backsim\triangle BDN$ (c.g.c) rồi $\triangle MBD\backsim\triangle BKD$ (g.g) cho $\widehat{BKD}=\widehat{MBD}=120^\circ$. Kho giữ nguyên hướng sách, viết đủ các bước (sách tắt ở phần so sánh tỉ số và vị trí điểm).
**cong_cu:** Thalès · đồng dạng c.g.c và g.g · tam giác đều
**loai:** nhieu_y
**loi_dan:**
(Đề thi HSG huyện Thạch Hà, năm 2003–2004) Cho hình thoi $ABCD$ cạnh $a$ có $\widehat{A}=60^\circ$. Một đường thẳng bất kì qua $C$ cắt các tia đối của các tia $BA$, $DA$ lần lượt tại $M$, $N$.
**hinh:** TCHH-3-II-8.png
#### y a
**loai_cau:** tu_luan
**cau_hoi:** Chứng minh rằng tích $BM\cdot DN$ có giá trị không đổi (không phụ thuộc vị trí của đường thẳng qua $C$).
**da_biet:**
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** $BC\parallel AN$ và $CD\parallel AM$ cho hai tỉ số cùng bằng $\dfrac{CM}{CN}$; ghép lại được $\dfrac{MB}{BA}=\dfrac{AD}{DN}$, tức $BM\cdot DN=BA\cdot AD=a^2$.

- n1 | - | $\dfrac{MB}{BA}=\dfrac{CM}{CN}$ | gt | hệ quả định lí Thalès cho $BC\parallel AN$ ($B\in MA$, $C\in MN$)
- n2 | - | $\dfrac{CM}{CN}=\dfrac{AD}{DN}$ | gt | hệ quả định lí Thalès cho $CD\parallel AM$ ($D\in NA$, $C\in NM$)
- n3 | - | $BM\cdot DN=a^2$ | n1, n2 | $\dfrac{MB}{BA}=\dfrac{AD}{DN}$ và $BA=AD=a$

**Phần 2. Trình bày**

[[so-do:n1]]
Vì $ABCD$ là hình thoi nên $BC\parallel AD$ (tức $BC\parallel AN$) và $CD\parallel AB$ (tức $CD\parallel AM$).
Xét $\triangle MAN$ có $B\in MA$, $C\in MN$ và $BC\parallel AN$
nên $\dfrac{MB}{BA}=\dfrac{MC}{CN}$ (hệ quả của định lí Thalès). (1)
[[so-do:n2]]
Xét $\triangle NAM$ có $D\in NA$, $C\in NM$ và $CD\parallel AM$
nên $\dfrac{CM}{CN}=\dfrac{AD}{DN}$ (hệ quả của định lí Thalès). (2)
[[so-do:n3]]
Từ (1) và (2) suy ra $\dfrac{MB}{BA}=\dfrac{AD}{DN}$.
Do đó $MB\cdot DN=BA\cdot AD$.
Mà $BA=AD=a$ (hình thoi cạnh $a$)
nên $BM\cdot DN=a^2$.
Vậy tích $BM\cdot DN$ luôn bằng $a^2$, không đổi.
#### y b
**loai_cau:** tra_loi_ngan
**cau_hoi:** Gọi $K$ là giao điểm của $BN$ và $DM$. Tính số đo (đơn vị độ) của góc $\widehat{BKD}$.
**da_biet:** $BM\cdot DN=a^2$ ($a$ là cạnh hình thoi).
**dap_an:** 120
**loi_giai:**
**Phần 1. Hướng dẫn**
**Mấu chốt:** $\triangle ABD$ là tam giác đều nên $BD=a$; từ $BM\cdot DN=a^2=BD^2$ có hai tam giác $MBD$ và $BDN$ đồng dạng, rồi $\triangle MBD$ lại đồng dạng với $\triangle BKD$, nên $\widehat{BKD}$ bằng góc $\widehat{MBD}$ đã biết.
**Bước 1.** Chứng minh $\triangle ABD$ đều để có $BD=a$, $\widehat{ABD}=\widehat{ADB}=60^\circ$, rồi suy ra $\widehat{MBD}=\widehat{BDN}=120^\circ$ (góc kề bù).
**Bước 2.** Từ $MB\cdot DN=BD^2$ viết $\dfrac{MB}{BD}=\dfrac{BD}{DN}$ rồi chứng minh $\triangle MBD\backsim\triangle BDN$ (c.g.c).
**Bước 3.** Suy ra $\widehat{BMD}=\widehat{DBN}$.
**Bước 4.** Chứng minh $\triangle MBD\backsim\triangle BKD$ (g.g) với góc $\widehat{MDB}$ chung và $\widehat{BMD}=\widehat{KBD}$, rồi lấy $\widehat{BKD}=\widehat{MBD}$.
**Chú ý:** Viết đúng thứ tự đỉnh tương ứng: $M\leftrightarrow B$, $B\leftrightarrow K$, $D\leftrightarrow D$; nhầm thứ tự sẽ lấy sai góc tương ứng.

**Phần 2. Trình bày**
Vì $ABCD$ là hình thoi có $\widehat{A}=60^\circ$ (gt) nên $AB=AD$.
Xét $\triangle ABD$ cân tại $A$ có $\widehat{A}=60^\circ$ nên $\triangle ABD$ là tam giác đều.
Suy ra $BD=AB=a$ và $\widehat{ABD}=\widehat{ADB}=60^\circ$.
$B$ nằm giữa $A$ và $M$ nên $\widehat{MBD}=180^\circ-\widehat{ABD}=120^\circ$ (hai góc kề bù).
$D$ nằm giữa $A$ và $N$ nên $\widehat{BDN}=180^\circ-\widehat{ADB}=120^\circ$ (hai góc kề bù).
Vì $BM\cdot DN=a^2=BD^2$ (cmt)
nên $\dfrac{MB}{BD}=\dfrac{BD}{DN}$.
Xét $\triangle MBD$ và $\triangle BDN$ có
$\widehat{MBD}=\widehat{BDN}=120^\circ$ (cmt)
và $\dfrac{MB}{BD}=\dfrac{BD}{DN}$ (cmt)
nên $\triangle MBD\backsim\triangle BDN$ (c.g.c).
Suy ra $\widehat{BMD}=\widehat{DBN}$ (hai góc tương ứng).
Xét $\triangle MBD$ và $\triangle BKD$ có
$\widehat{MDB}=\widehat{BDK}$ (cùng là góc $\widehat{MDB}$, vì $K$ thuộc đoạn $DM$)
và $\widehat{BMD}=\widehat{DBN}=\widehat{KBD}$ (cmt, $K$ thuộc đoạn $BN$)
nên $\triangle MBD\backsim\triangle BKD$ (g.g).
Suy ra $\widehat{BKD}=\widehat{MBD}=120^\circ$.
Vậy $\widehat{BKD}=120^\circ$.
**hinh_lg:** TCHH-3-II-8_b_lg.png
**nghi_van:** Hình đề chỉ vẽ giả thiết (hình thoi, $\widehat{A}=60^\circ$, $M$, $N$ thẳng hàng với $C$); đường $BD$, $BN$, $DM$ và điểm $K$ chỉ vẽ ở hình lời giải ý b. Đã kiểm số 60 bộ (cạnh $a$, vị trí $M$ bất kì): $BM\cdot DN=a^2$, $\widehat{BKD}=120^\circ$.

### TCHH-3.II.VD10 → HH00163
**nguon:** Tuyển chọn CĐ BD HSG Toán 8 – Hình học · CĐ3 II VD10@p142 (giải p143–144) · Toán học tuổi trẻ số 438
**sach:** Sách dùng hệ thức lượng $BE^2=BK\cdot BC$, $CF^2=CH\cdot CB$ và $\triangle ABE\backsim\triangle ACF$. Kho giữ hướng đó: Thalès cho $\dfrac{AM}{AB}=\dfrac{CH}{CB}$, $\dfrac{AN}{AC}=\dfrac{BK}{BC}$; hệ thức lượng đổi $\dfrac{CH}{BK}=\dfrac{CF^2}{BE^2}$; đồng dạng g.g cho $\dfrac{AB}{AC}=\dfrac{BE}{CF}$ và $\dfrac{AE}{AF}=\dfrac{BE}{CF}$; cuối cùng Thalès đảo.
**cong_cu:** hệ thức lượng trong tam giác vuông · đồng dạng tam giác vuông (g.g) · Thalès và Thalès đảo
**loai:** don
**loai_cau:** tu_luan
**noi_dung:**
(Tạp chí Toán học tuổi trẻ số 438) Cho tam giác $ABC$ nhọn có hai đường cao $BE$ và $CF$.
Kẻ $FH$ và $EK$ cùng vuông góc với $BC$ ($H$, $K$ thuộc $BC$).
Kẻ $HM$ song song với $AC$, $KN$ song song với $AB$ ($M$ thuộc $AB$, $N$ thuộc $AC$).
Chứng minh rằng $EF\parallel MN$.
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Dùng Thalès đưa $\dfrac{AM}{AN}$ về $\dfrac{AB}{AC}\cdot\dfrac{CH}{BK}$, hệ thức lượng đưa $\dfrac{CH}{BK}$ về $\dfrac{CF^2}{BE^2}$, đồng dạng đưa $\dfrac{AB}{AC}$ về $\dfrac{BE}{CF}$ để rút gọn thành $\dfrac{AM}{AN}=\dfrac{AF}{AE}$, rồi Thalès đảo.

- n1 | - | $\dfrac{AM}{AB}=\dfrac{CH}{CB}$ và $\dfrac{AN}{AC}=\dfrac{BK}{BC}$, nên $\dfrac{AM}{AN}=\dfrac{AB}{AC}\cdot\dfrac{CH}{BK}$ | gt | hệ quả định lí Thalès cho $HM\parallel AC$ và $KN\parallel AB$
- n2 | - | $BE^2=BK\cdot BC$ và $CF^2=CH\cdot CB$ | gt | hệ thức lượng trong $\triangle BEC$ (vuông tại $E$, đường cao $EK$) và $\triangle CFB$ (vuông tại $F$, đường cao $FH$)
- n3 | - | $\dfrac{CH}{BK}=\dfrac{CF^2}{BE^2}$ | n2 | chia vế theo vế hai hệ thức lượng
- n4 | - | $\dfrac{AM}{AN}=\dfrac{AB}{AC}\cdot\dfrac{CF^2}{BE^2}$ | n1, n3 | thay $\dfrac{CH}{BK}=\dfrac{CF^2}{BE^2}$ vào tỉ số $\dfrac{AM}{AN}$
- n5 | - | $\dfrac{AB}{AC}=\dfrac{BE}{CF}=\dfrac{AE}{AF}$ | gt | $\triangle ABE\backsim\triangle ACF$ (g.g)
- n6 | - | $\dfrac{AM}{AN}=\dfrac{CF}{BE}=\dfrac{AF}{AE}$ | n4, n5 | thay $\dfrac{AB}{AC}=\dfrac{BE}{CF}$ rồi dùng $\dfrac{AE}{AF}=\dfrac{BE}{CF}$
- n7 | - | $MN\parallel EF$ | n6 | $\dfrac{AM}{AF}=\dfrac{AN}{AE}$, định lí Thalès đảo

**Phần 2. Trình bày**

[[so-do:n1]]
Vì $\triangle ABC$ nhọn nên $H$, $K$ nằm trong cạnh $BC$ và $E$, $F$ nằm trong các cạnh $AC$, $AB$.
Xét $\triangle ABC$ có $M\in AB$, $H\in BC$ và $HM\parallel AC$ (gt)
nên $\dfrac{BM}{BA}=\dfrac{BH}{BC}$ (hệ quả của định lí Thalès).
Suy ra $\dfrac{AM}{AB}=\dfrac{AB-BM}{AB}=1-\dfrac{BH}{BC}=\dfrac{CH}{CB}$.
Xét $\triangle ABC$ có $N\in AC$, $K\in BC$ và $KN\parallel AB$ (gt)
nên $\dfrac{CN}{CA}=\dfrac{CK}{CB}$ (hệ quả của định lí Thalès).
Suy ra $\dfrac{AN}{AC}=1-\dfrac{CK}{CB}=\dfrac{BK}{BC}$.
Chia hai đẳng thức vế theo vế: $\dfrac{AM}{AN}=\dfrac{AB}{AC}\cdot\dfrac{CH}{BK}$. (1)
[[so-do:n2]]
Xét $\triangle BEC$ vuông tại $E$ ($BE\perp AC$) có đường cao $EK$
nên $BE^2=BK\cdot BC$ (hệ thức lượng trong tam giác vuông).
Xét $\triangle CFB$ vuông tại $F$ ($CF\perp AB$) có đường cao $FH$
nên $CF^2=CH\cdot CB$ (hệ thức lượng trong tam giác vuông).
[[so-do:n3]]
Chia hai đẳng thức trên vế theo vế:
$\dfrac{CF^2}{BE^2}=\dfrac{CH\cdot CB}{BK\cdot BC}=\dfrac{CH}{BK}$. (2)
[[so-do:n4]]
Thay (2) vào (1): $\dfrac{AM}{AN}=\dfrac{AB}{AC}\cdot\dfrac{CF^2}{BE^2}$. (3)
[[so-do:n5]]
Xét $\triangle ABE$ và $\triangle ACF$ có
$\widehat{AEB}=\widehat{AFC}=90^\circ$ (gt) và $\widehat{BAE}$ chung
nên $\triangle ABE\backsim\triangle ACF$ (g.g).
Suy ra $\dfrac{AB}{AC}=\dfrac{BE}{CF}=\dfrac{AE}{AF}$. (4)
[[so-do:n6]]
Thay $\dfrac{AB}{AC}=\dfrac{BE}{CF}$ (4) vào (3): $\dfrac{AM}{AN}=\dfrac{BE}{CF}\cdot\dfrac{CF^2}{BE^2}=\dfrac{CF}{BE}$.
Từ (4) có $\dfrac{AF}{AE}=\dfrac{CF}{BE}$.
Vậy $\dfrac{AM}{AN}=\dfrac{AF}{AE}$.
[[so-do:n7]]
Từ $\dfrac{AM}{AN}=\dfrac{AF}{AE}$ suy ra $\dfrac{AM}{AF}=\dfrac{AN}{AE}$.
Xét $\triangle AFE$ có $M$ thuộc tia $AF$, $N$ thuộc tia $AE$ ($M$, $F$ cùng thuộc cạnh $AB$; $N$, $E$ cùng thuộc cạnh $AC$) và $\dfrac{AM}{AF}=\dfrac{AN}{AE}$
nên $MN\parallel FE$ (định lí Thalès đảo).
Vậy $EF\parallel MN$.
**hinh:** TCHH-3-II-VD10.png
**hinh_lg:** TCHH-3-II-VD10_lg.png
**nghi_van:** Hình đề chỉ vẽ giả thiết; đoạn $EF$ và $MN$ (nét đứt đỏ) chỉ vẽ ở hình lời giải. Đã kiểm số 60 tam giác nhọn: mọi dòng sơ đồ đúng; $M$, $N$ nằm trong các cạnh $AB$, $AC$.

### TCHH-3.II.16 → HH00163
**nguon:** Tuyển chọn CĐ BD HSG Toán 8 – Hình học · CĐ3 II Bài 16@p155 (giải p155) · Đề thi học sinh giỏi tỉnh Quảng Ngãi, 2012–2013
**sach:** Sách dùng hệ thức lượng $HD^2=HM\cdot HC=HB\cdot HN$ ($M$, $N$ là giao của $DE$, $DF$ với $BC$). Kho giữ hướng đó, viết đủ phần vị trí điểm ($M$, $B$, $H$, $C$, $N$ theo thứ tự) và hai lần Thalès với đường qua $D$ song song $BC$ để có $\dfrac{DE}{DM}=\dfrac{DF}{DN}$, rồi Thalès đảo.
**cong_cu:** hệ thức lượng trong tam giác vuông · Thalès và Thalès đảo
**loai:** don
**loai_cau:** tu_luan
**noi_dung:**
(Đề thi học sinh giỏi tỉnh Quảng Ngãi, 2012–2013) Cho tam giác nhọn $ABC$ có đường cao $AH$.
Trên các đoạn $AH$, $AB$, $AC$ lần lượt lấy các điểm $D$, $E$, $F$ sao cho $\widehat{EDC}=\widehat{FDB}=90^\circ$ ($E$ khác $B$).
Chứng minh rằng $EF\parallel BC$.
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Gọi $M$, $N$ là giao của $DE$, $DF$ với $BC$. Hệ thức lượng trong hai tam giác vuông $MDC$, $NDB$ cho $HD^2=HM\cdot HC=HB\cdot HN$; từ đó $\dfrac{HB}{BM}=\dfrac{HC}{CN}$, và qua đường song song $BC$ kẻ từ $D$ đổi thành $\dfrac{ED}{EM}=\dfrac{FD}{FN}$, rồi Thalès đảo cho $EF\parallel MN$.

- n1 | - | $HD^2=HM\cdot HC$ | gt | hệ thức lượng trong $\triangle MDC$ vuông tại $D$ (đường cao $DH$)
- n2 | - | $HD^2=HB\cdot HN$ | gt | hệ thức lượng trong $\triangle NDB$ vuông tại $D$ (đường cao $DH$)
- n3 | - | $\dfrac{HB}{BM}=\dfrac{HC}{CN}$ | n1, n2 | $HM\cdot HC=HB\cdot HN$, các điểm $M$, $B$, $H$, $C$, $N$ theo thứ tự
- n4 | - | $\dfrac{BH}{BM}=\dfrac{ED}{EM}\cdot\dfrac{AH}{AD}$ | gt | Thalès hai lần với đường qua $D$ song song $BC$ cắt $AB$ tại $P$
- n5 | - | $\dfrac{CH}{CN}=\dfrac{FD}{FN}\cdot\dfrac{AH}{AD}$ | gt | Thalès hai lần với đường qua $D$ song song $BC$ cắt $AC$ tại $Q$
- n6 | - | $\dfrac{ED}{EM}=\dfrac{FD}{FN}$ | n3, n4, n5 | so sánh vế phải, rút gọn $\dfrac{AH}{AD}$
- n7 | - | $EF\parallel BC$ | n6 | $\dfrac{DE}{DM}=\dfrac{DF}{DN}$, định lí Thalès đảo cho $\triangle DMN$

**Phần 2. Trình bày**

[[so-do:n1]]
Gọi $M$, $N$ lần lượt là giao điểm của đường thẳng $DE$, $DF$ với đường thẳng $BC$.
Vì $\triangle ABC$ nhọn nên $H$ nằm giữa $B$ và $C$; $D$ thuộc $AH$ nên $D$ nằm trong tam giác $ABC$.
Tia $DE$ cắt cạnh $AB$ tại $E$ rồi mới cắt đường thẳng $BC$ tại $M$ nên $E$ nằm giữa $D$ và $M$.
$M$ và $D$ nằm khác phía đối với $AB$, mà $D$ và $C$ nằm cùng phía đối với $AB$ nên $M$ và $C$ nằm khác phía đối với $AB$, do đó $B$ nằm giữa $M$ và $C$.
Tương tự $F$ nằm giữa $D$ và $N$, và $C$ nằm giữa $B$ và $N$.
Vậy các điểm $M$, $B$, $H$, $C$, $N$ nằm trên $BC$ theo thứ tự đó.
Xét $\triangle MDC$ có $\widehat{MDC}=\widehat{EDC}=90^\circ$ (gt) và $DH\perp MC$
nên $HD^2=HM\cdot HC$ (hệ thức lượng trong tam giác vuông). (1)
[[so-do:n2]]
Xét $\triangle NDB$ có $\widehat{NDB}=\widehat{FDB}=90^\circ$ (gt) và $DH\perp NB$
nên $HD^2=HB\cdot HN$ (hệ thức lượng trong tam giác vuông). (2)
[[so-do:n3]]
Từ (1) và (2): $HM\cdot HC=HB\cdot HN$, suy ra $\dfrac{HM}{HB}=\dfrac{HN}{HC}$.
Vì $HM=HB+BM$ và $HN=HC+CN$ (thứ tự các điểm đã nêu)
nên $1+\dfrac{BM}{HB}=1+\dfrac{CN}{HC}$.
Suy ra $\dfrac{BM}{HB}=\dfrac{CN}{HC}$, hay $\dfrac{HB}{BM}=\dfrac{HC}{CN}$. (3)
[[so-do:n4]]
Qua $D$ kẻ đường thẳng song song với $BC$, cắt $AB$ tại $P$, cắt $AC$ tại $Q$.
Xét $\triangle EBM$ có $P$ thuộc đường thẳng $EB$, $D$ thuộc đường thẳng $EM$ và $PD\parallel BM$
nên $\dfrac{PD}{BM}=\dfrac{ED}{EM}$ (hệ quả của định lí Thalès).
Xét $\triangle ABH$ có $P\in AB$, $D\in AH$ và $PD\parallel BH$
nên $\dfrac{PD}{BH}=\dfrac{AD}{AH}$ (hệ quả của định lí Thalès).
Chia hai đẳng thức: $\dfrac{BH}{BM}=\dfrac{ED}{EM}\cdot\dfrac{AH}{AD}$. (4)
[[so-do:n5]]
Xét $\triangle FCN$ có $Q$ thuộc đường thẳng $FC$, $D$ thuộc đường thẳng $FN$ và $QD\parallel CN$
nên $\dfrac{QD}{CN}=\dfrac{FD}{FN}$ (hệ quả của định lí Thalès).
Xét $\triangle ACH$ có $Q\in AC$, $D\in AH$ và $QD\parallel CH$
nên $\dfrac{QD}{CH}=\dfrac{AD}{AH}$ (hệ quả của định lí Thalès).
Chia hai đẳng thức: $\dfrac{CH}{CN}=\dfrac{FD}{FN}\cdot\dfrac{AH}{AD}$. (5)
[[so-do:n6]]
Từ (3), (4), (5): $\dfrac{ED}{EM}\cdot\dfrac{AH}{AD}=\dfrac{FD}{FN}\cdot\dfrac{AH}{AD}$.
Suy ra $\dfrac{ED}{EM}=\dfrac{FD}{FN}$.
[[so-do:n7]]
Từ $\dfrac{ED}{EM}=\dfrac{FD}{FN}$ suy ra $\dfrac{EM}{ED}=\dfrac{FN}{FD}$.
Vì $E$ nằm giữa $D$ và $M$, $F$ nằm giữa $D$ và $N$ nên $\dfrac{DM}{DE}=\dfrac{DE+EM}{DE}=\dfrac{DF+FN}{DF}=\dfrac{DN}{DF}$.
Xét $\triangle DMN$ có $E\in DM$, $F\in DN$ và $\dfrac{DE}{DM}=\dfrac{DF}{DN}$
nên $EF\parallel MN$ (định lí Thalès đảo).
Vậy $EF\parallel BC$.
**hinh:** TCHH-3-II-16.png
**hinh_lg:** TCHH-3-II-16_lg.png
**nghi_van:** (1) Vị trí $E$ trên cạnh $AB$, $F$ trên cạnh $AC$ lấy theo hình sách ($D$ không thấp quá, nếu không $E$ rơi ra ngoài cạnh $AB$ vì $\widehat{BDC}>90^\circ$); lời giải đã dùng đúng điều "$E$ thuộc đoạn $AB$, $F$ thuộc đoạn $AC$" của đề. (2) Đã kiểm số 60 bộ hợp lệ: mọi dòng sơ đồ đúng.

### TCHH-4.7 → HH00127
**nguon:** Tuyển chọn CĐ BD HSG Toán 8 – Hình học · CĐ4 Bài 7@p183 (giải p183–184)
**sach:** Sách chứng minh một bổ đề về ba điểm thẳng hàng $A$, $B$, $C$ và ba điểm $A_1$, $B_1$, $C_1$ bằng các cặp tam giác đồng dạng, rồi áp bổ đề cho ba trực tâm và lặp lại cho bốn trực tâm. Kho chứng minh bổ đề chỉ bằng định lí Thalès (hệ quả và thứ tự các điểm) nên xếp HH00127; cách áp dụng (ba đường cao song song đôi một, rồi bốn đường thẳng lần lượt làm "cát tuyến") giữ như sách.
**cong_cu:** Thalès (thuận, đảo, hệ quả) · tính chất ba đường cao đồng quy tại trực tâm
**loai:** don
**loai_cau:** tu_luan
**noi_dung:**
Cho bốn đường thẳng đôi một cắt nhau, trong đó không có ba đường thẳng nào đồng quy, tạo thành bốn tam giác.
Chứng minh rằng trực tâm của bốn tam giác này thẳng hàng.
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Chọn một đường thẳng $d$ làm "cát tuyến", ba đường còn lại cắt $d$ tại $X$, $Y$, $Z$. Ba trực tâm $X_1$, $Y_1$, $Z_1$ của ba tam giác chứa $d$ thoả $XY_1\parallel YX_1$, $YZ_1\parallel ZY_1$, $ZX_1\parallel XZ_1$; chỉ bằng Thalès suy ra $X_1$, $Y_1$, $Z_1$ thẳng hàng. Làm với từng đường trong bốn đường thì mỗi bộ ba trong bốn trực tâm đều thẳng hàng, nên cả bốn thẳng hàng.

- n1 | - | $XY_1\parallel YX_1$, $YZ_1\parallel ZY_1$, $ZX_1\parallel XZ_1$ | gt | các cặp đường thẳng cùng vuông góc với một cạnh (tính chất trực tâm)
- n2 | - | $\dfrac{ZX_1}{ZU}=\dfrac{ZY}{ZX}$ và $\dfrac{XZ_1}{XV}=\dfrac{XY}{XZ}$ ($U=XY_1\cap ZX_1$, $V=ZY_1\cap XZ_1$, $XV\parallel ZU$) | n1 | hệ quả định lí Thalès cho $\triangle ZXU$ và $\triangle XZV$
- n3 | - | $\dfrac{XZ_1}{UX_1}=\dfrac{XV}{UZ}$ | n2 | $X_1$ nằm giữa $Z$, $U$ và $Z_1$ nằm giữa $X$, $V$ nên $\dfrac{UX_1}{UZ}=\dfrac{XY}{XZ}=\dfrac{XZ_1}{XV}$
- n4 | - | $X_1$, $Y_1$, $Z_1$ thẳng hàng | n3 | hệ quả Thalès với $XV\parallel UZ$ cắt bởi $XU$, $VZ$ tại $Y_1$ và bởi $XU$, $Z_1X_1$ tại $T$, rồi so sánh $T$ với $Y_1$
- n5 | - | mỗi bộ ba trong bốn trực tâm đều thẳng hàng | n4 | lặp lại lập luận trên, lần lượt lấy từng đường trong bốn đường làm cát tuyến
- n6 | - | bốn trực tâm thẳng hàng | n5 | mọi bộ ba thẳng hàng thì cả bốn thẳng hàng

**Phần 2. Trình bày**

[[so-do:n1]]
Gọi $d$ là một trong bốn đường thẳng và $a$, $b$, $c$ là ba đường còn lại, đặt tên sao cho $a$, $b$, $c$ cắt $d$ lần lượt tại $X$, $Y$, $Z$ và $Y$ nằm giữa $X$ và $Z$.
Ba giao điểm $X$, $Y$, $Z$ phân biệt vì không có ba đường nào đồng quy.
Gọi $X_1$, $Y_1$, $Z_1$ lần lượt là trực tâm của tam giác tạo bởi $\{b,c,d\}$, $\{a,c,d\}$, $\{a,b,d\}$; gọi $H$ là trực tâm của tam giác tạo bởi $\{a,b,c\}$.
Tam giác tạo bởi $b$, $c$, $d$ có các đỉnh $Y$, $Z$ và $b\cap c$; trực tâm $X_1$ nằm trên đường cao kẻ từ $Y$ (vuông góc với $c$) và trên đường cao kẻ từ $Z$ (vuông góc với $b$).
Do đó $YX_1\perp c$ và $ZX_1\perp b$.
Tương tự, trong tam giác tạo bởi $a$, $c$, $d$: $XY_1\perp c$ và $ZY_1\perp a$.
Trong tam giác tạo bởi $a$, $b$, $d$: $XZ_1\perp b$ và $YZ_1\perp a$.
Hai đường thẳng $XY_1$, $YX_1$ cùng vuông góc với $c$ nên $XY_1\parallel YX_1$.
Hai đường thẳng $YZ_1$, $ZY_1$ cùng vuông góc với $a$ nên $YZ_1\parallel ZY_1$.
Hai đường thẳng $ZX_1$, $XZ_1$ cùng vuông góc với $b$ nên $ZX_1\parallel XZ_1$.
[[so-do:n2]]
Gọi $U$ là giao điểm của $XY_1$ và $ZX_1$, $V$ là giao điểm của $ZY_1$ và $XZ_1$ (các cặp này không song song vì $b$, $c$ không song song và $a$, $b$ không song song).
Vì $ZX_1\parallel XZ_1$ (cmt) nên $ZU\parallel XV$; hai đường thẳng $XU$ và $ZV$ cắt nhau tại $Y_1$.
Xét $\triangle ZXU$ có $Y\in ZX$, $X_1\in ZU$ và $YX_1\parallel XU$ (vì $XU$ chính là $XY_1$ và $XY_1\parallel YX_1$)
nên $\dfrac{ZX_1}{ZU}=\dfrac{ZY}{ZX}$ (hệ quả của định lí Thalès).
Xét $\triangle XZV$ có $Y\in XZ$, $Z_1\in XV$ và $YZ_1\parallel ZV$ (vì $ZV$ chính là $ZY_1$ và $YZ_1\parallel ZY_1$)
nên $\dfrac{XZ_1}{XV}=\dfrac{XY}{XZ}$ (hệ quả của định lí Thalès).
[[so-do:n3]]
$Y$ nằm giữa $X$ và $Z$ nên $\dfrac{ZY}{ZX}<1$ và $\dfrac{XY}{XZ}<1$.
Suy ra $X_1$ nằm giữa $Z$ và $U$, $Z_1$ nằm giữa $X$ và $V$.
Do đó $\dfrac{UX_1}{UZ}=1-\dfrac{ZX_1}{ZU}=1-\dfrac{ZY}{ZX}=\dfrac{XY}{XZ}=\dfrac{XZ_1}{XV}$.
Suy ra $\dfrac{XZ_1}{UX_1}=\dfrac{XV}{UZ}$.
[[so-do:n4]]
Xét hai đường thẳng song song $XV$ và $UZ$ bị cắt bởi hai đường thẳng $XU$, $VZ$ cắt nhau tại $Y_1$
nên $\dfrac{Y_1X}{Y_1U}=\dfrac{XV}{UZ}$ (hệ quả của định lí Thalès).
Giả sử $Z_1X_1\parallel XU$.
Khi đó $XZ_1X_1U$ là hình bình hành (hai cặp cạnh đối song song), nên $XZ_1=UX_1$ và $Z_1$, $X_1$ nằm cùng phía đối với đường thẳng $XU$.
Từ $\dfrac{XZ_1}{XV}=\dfrac{UX_1}{UZ}$ (cmt) suy ra $XV=UZ$.
$V$ nằm trên tia $XZ_1$, $Z$ nằm trên tia $UX_1$ nên $V$, $Z$ cũng nằm cùng phía đối với $XU$.
Tứ giác $XVZU$ có $XV\parallel UZ$, $XV=UZ$ và $V$, $Z$ cùng phía đối với $XU$ nên là hình bình hành, do đó $XU\parallel VZ$, trái với việc $XU$ cắt $VZ$ tại $Y_1$.
Vậy $Z_1X_1$ cắt $XU$ tại một điểm $T$.
Vì $XZ_1\parallel UX_1$ (do $XV\parallel UZ$) nên $\dfrac{TX}{TU}=\dfrac{XZ_1}{UX_1}=\dfrac{XV}{UZ}=\dfrac{Y_1X}{Y_1U}$ (hệ quả của định lí Thalès).
$Z_1$ thuộc tia $XV$ và $X_1$ thuộc tia $UZ$ nên: $T$ nằm giữa $X$, $U$ khi và chỉ khi hai tia $XV$, $UZ$ ngược hướng, khi và chỉ khi $Y_1$ nằm giữa $X$, $U$.
Hai điểm $T$, $Y_1$ của đường thẳng $XU$ cùng nằm trong hoặc cùng nằm ngoài đoạn $XU$ và chia $XU$ theo cùng một tỉ số nên $T\equiv Y_1$.
Vậy $Y_1\in Z_1X_1$, tức $X_1$, $Y_1$, $Z_1$ thẳng hàng.
[[so-do:n5]]
Lập luận trên đúng với mỗi đường thẳng trong bốn đường làm "cát tuyến" (đặt lại tên $X$, $Y$, $Z$ phù hợp).
Lấy $d$ làm cát tuyến: $X_1$, $Y_1$, $Z_1$ thẳng hàng.
Lấy $a$ làm cát tuyến: ba tam giác chứa $a$ có trực tâm $Y_1$, $Z_1$, $H$ nên $H$, $Y_1$, $Z_1$ thẳng hàng.
Lấy $b$ làm cát tuyến: ba tam giác chứa $b$ có trực tâm $X_1$, $Z_1$, $H$ nên $H$, $X_1$, $Z_1$ thẳng hàng.
Lấy $c$ làm cát tuyến: ba tam giác chứa $c$ có trực tâm $X_1$, $Y_1$, $H$ nên $H$, $X_1$, $Y_1$ thẳng hàng.
[[so-do:n6]]
Trong bốn điểm $H$, $X_1$, $Y_1$, $Z_1$, mọi bộ ba điểm đều thẳng hàng (cmt).
Lấy hai điểm phân biệt bất kì trong bốn điểm; mỗi điểm còn lại thẳng hàng với hai điểm đó nên nằm trên đường thẳng đi qua chúng (nếu cả bốn điểm trùng nhau thì hiển nhiên).
Vậy trực tâm của bốn tam giác thẳng hàng.
**hinh:** TCHH-4-7.png
**hinh_lg:** TCHH-4-7_lg.png
**nghi_van:** (1) Đề sách không ghi "không có ba đường thẳng nào đồng quy" nhưng cần có để có đủ bốn tam giác; kho thêm vào đề. (2) Kho dùng cách mô tả "đường cao" nên vẫn đúng khi một tam giác vuông (trực tâm trùng đỉnh). (3) Đã kiểm số 80 bộ bốn đường thẳng ngẫu nhiên, với cả bốn cách chọn cát tuyến: mọi dòng sơ đồ đúng; trường hợp "đồng hồ cát" xảy ra khoảng 1/3 số bộ, phần còn lại $Y_1$ nằm ngoài đoạn $XU$, nên lời giải xét cả hai trường hợp bằng cách so $T$ với $Y_1$.

### TCHH-4.12 → HH00163
**nguon:** Tuyển chọn CĐ BD HSG Toán 8 – Hình học · CĐ4 Bài 12@p187 (giải p187–188)
**sach:** Sách đi qua hai cặp tam giác đồng dạng ($\triangle MQC\backsim\triangle MCP$ và $\triangle DPC\backsim\triangle BQC$) rồi Mê-nê-la-uýt đảo; các bước góc ở phần đảo viết lộn xộn. Kho giữ ý đồng dạng tam giác vuông + Mê-nê-la-uýt nhưng chặt hơn: $\triangle CPB\backsim\triangle CQD$ cho $\dfrac{PB}{QD}=\dfrac{CB}{CD}$; Mê-nê-la-uýt cho $\dfrac{MB}{MD}$; chiếu $B$, $D$, $M$ xuống $AC$ để so với $C$ (vì $\dfrac{CB'}{CD'}=\dfrac{MB}{MD}$ và $C$, $M'$ cùng nằm ngoài $B'D'$).
**cong_cu:** đồng dạng tam giác vuông (g.g) · Mê-nê-la-uýt · Thalès (ba đường song song)
**loai:** don
**loai_cau:** tu_luan
**noi_dung:**
Cho hình bình hành $ABCD$ có $\widehat{A}$ tù và $AB\ne AD$.
Gọi $P$, $Q$ lần lượt là hình chiếu vuông góc của $C$ trên $AB$, $AD$ ($P$ nằm giữa $A$ và $B$, $Q$ nằm giữa $A$ và $D$).
Gọi $M$ là giao điểm của $PQ$ và $BD$.
Chứng minh rằng $CM\perp CA$.
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Đưa $M$ về chân đường vuông góc $M'$ của nó trên $AC$: tính $\dfrac{MB}{MD}$ theo hai cách (Mê-nê-la-uýt cho $\triangle ABD$ và hai tam giác vuông đồng dạng với chân đường cao $B'$, $D'$ hạ từ $B$, $D$ xuống $AC$), rồi dùng ba đường song song $BB'$, $MM'$, $DD'$ để thấy $M'$ chia $B'D'$ giống $C$ chia $B'D'$; hai điểm cùng nằm ngoài đoạn và chia cùng tỉ số thì trùng nhau.

- n1 | - | $\dfrac{PB}{QD}=\dfrac{CB}{CD}$ | gt | $\triangle CPB\backsim\triangle CQD$ (g.g)
- n2 | - | $\dfrac{MB}{MD}=\dfrac{CB\cdot QA}{CD\cdot PA}$ và $M$ nằm ngoài đoạn $BD$ | n1 | Mê-nê-la-uýt cho $\triangle ABD$ với cát tuyến $P$, $Q$, $M$
- n3 | - | $\dfrac{CB'}{CD'}=\dfrac{MB}{MD}$ ($B'$, $D'$ là chân đường vuông góc hạ từ $B$, $D$ xuống $AC$) | n2 | $\triangle CB'B\backsim\triangle AQC$ và $\triangle CD'D\backsim\triangle APC$ (g.g)
- n4 | - | $\dfrac{M'B'}{M'D'}=\dfrac{MB}{MD}$ ($M'$ là chân đường vuông góc hạ từ $M$ xuống $AC$) | n2 | Thalès với ba đường song song $BB'$, $MM'$, $DD'$
- n5 | - | $M'\equiv C$, tức $CM\perp CA$ | n3, n4 | $C$, $M'$ cùng nằm ngoài đoạn $B'D'$ và chia $B'D'$ theo cùng tỉ số khác $1$

**Phần 2. Trình bày**

[[so-do:n1]]
Vì $ABCD$ là hình bình hành nên $\widehat{ABC}=\widehat{ADC}$, $AB\parallel CD$, $AD\parallel BC$.
Vì $P$ thuộc cạnh $AB$ nên $\widehat{CBP}=\widehat{ABC}$ ($P$ thuộc tia $BA$); vì $Q$ thuộc cạnh $AD$ nên $\widehat{CDQ}=\widehat{ADC}$ ($Q$ thuộc tia $DA$).
Suy ra $\widehat{CBP}=\widehat{CDQ}$.
Xét $\triangle CPB$ và $\triangle CQD$ có
$\widehat{CPB}=\widehat{CQD}=90^\circ$ (gt)
và $\widehat{CBP}=\widehat{CDQ}$ (cmt)
nên $\triangle CPB\backsim\triangle CQD$ (g.g).
Suy ra $\dfrac{PB}{QD}=\dfrac{CB}{CD}$. (1)
[[so-do:n2]]
Xét $\triangle ABD$ có $P\in AB$, $Q\in AD$, $M\in BD$ và $P$, $Q$, $M$ thẳng hàng.
Theo định lí Mê-nê-la-uýt: $\dfrac{PA}{PB}\cdot\dfrac{MB}{MD}\cdot\dfrac{QD}{QA}=1$.
Suy ra $\dfrac{MB}{MD}=\dfrac{PB}{PA}\cdot\dfrac{QA}{QD}=\dfrac{PB}{QD}\cdot\dfrac{QA}{PA}$.
Thay (1): $\dfrac{MB}{MD}=\dfrac{CB\cdot QA}{CD\cdot PA}$. (2)
Vì $P$, $Q$ nằm trong các cạnh $AB$, $AD$ nên $M$ nằm ngoài đoạn $BD$ (đường thẳng cắt hai cạnh của tam giác thì cắt đường thẳng chứa cạnh thứ ba ngoài cạnh đó); do đó $MB\ne MD$.
[[so-do:n3]]
Gọi $B'$, $D'$ là chân đường vuông góc hạ từ $B$, $D$ xuống $AC$.
$\triangle APC$ vuông tại $P$ ($P$ khác $A$) nên $\widehat{CAB}=\widehat{CAP}<90^\circ$; tương tự $\triangle AQC$ vuông tại $Q$ nên $\widehat{CAD}<90^\circ$.
Mà $\widehat{BCA}=\widehat{CAD}$ và $\widehat{DCA}=\widehat{CAB}$ (so le trong, $BC\parallel AD$, $CD\parallel AB$) nên hai góc này cũng nhọn.
$\triangle ABC$ có hai góc $\widehat{BAC}$, $\widehat{BCA}$ nhọn nên chân $B'$ của đường cao kẻ từ $B$ nằm giữa $A$ và $C$; tương tự $D'$ nằm giữa $A$ và $C$.
Vì $BC\parallel AD$ nên $\widehat{BCB'}=\widehat{BCA}=\widehat{CAD}$ (so le trong), mà $\widehat{CAD}=\widehat{CAQ}$ ($Q$ thuộc tia $AD$).
Xét $\triangle CB'B$ và $\triangle AQC$ có
$\widehat{CB'B}=\widehat{AQC}=90^\circ$ và $\widehat{BCB'}=\widehat{CAQ}$ (cmt)
nên $\triangle CB'B\backsim\triangle AQC$ (g.g).
Suy ra $\dfrac{CB'}{AQ}=\dfrac{CB}{AC}$, hay $CB'=\dfrac{CB\cdot AQ}{AC}$.
Vì $CD\parallel AB$ nên $\widehat{DCD'}=\widehat{DCA}=\widehat{CAB}=\widehat{CAP}$ (so le trong; $P$ thuộc tia $AB$).
Xét $\triangle CD'D$ và $\triangle APC$ có
$\widehat{CD'D}=\widehat{APC}=90^\circ$ và $\widehat{DCD'}=\widehat{CAP}$ (cmt)
nên $\triangle CD'D\backsim\triangle APC$ (g.g).
Suy ra $\dfrac{CD'}{AP}=\dfrac{CD}{AC}$, hay $CD'=\dfrac{CD\cdot AP}{AC}$.
Do đó $\dfrac{CB'}{CD'}=\dfrac{CB\cdot AQ}{CD\cdot AP}=\dfrac{MB}{MD}$ (theo (2)). (3)
[[so-do:n4]]
Gọi $M'$ là chân đường vuông góc hạ từ $M$ xuống đường thẳng $AC$.
Ba đường thẳng $BB'$, $MM'$, $DD'$ cùng vuông góc với $AC$ nên song song với nhau.
Chúng cắt hai đường thẳng $BD$ và $AC$ tại $B$, $M$, $D$ và $B'$, $M'$, $D'$
nên $\dfrac{M'B'}{M'D'}=\dfrac{MB}{MD}$ (định lí Thalès cho ba đường thẳng song song). (4)
[[so-do:n5]]
Từ (3) và (4): $\dfrac{CB'}{CD'}=\dfrac{M'B'}{M'D'}=\dfrac{MB}{MD}\ne1$.
$B'$, $D'$ thuộc đoạn $AC$ nên $C$ nằm ngoài đoạn $B'D'$.
$M$ nằm ngoài đoạn $BD$ (cmt) nên chiếu song song xuống $AC$ thì $M'$ nằm ngoài đoạn $B'D'$.
Hai điểm $C$, $M'$ cùng nằm trên đường thẳng $B'D'$, cùng nằm ngoài đoạn $B'D'$ và chia $B'D'$ theo cùng một tỉ số khác $1$ nên $C\equiv M'$.
Do đó chân đường vuông góc hạ từ $M$ xuống $AC$ là $C$, tức $MC\perp AC$.
Vậy $CM\perp CA$.
**hinh:** TCHH-4-12.png
**hinh_lg:** TCHH-4-12_lg.png
**nghi_van:** (1) Đề sách in "hình thang $ABCD$" nhưng lời giải và hình sách đều dùng hình bình hành (có tâm $O$); đã kiểm số: hình bình hành thì $CM\perp CA$ đúng, hình thang thường thì sai, nên kho sửa đề thành hình bình hành. (2) Đề thêm điều kiện lấy từ hình sách: $\widehat{A}$ tù, $P$ nằm giữa $A$ và $B$, $Q$ nằm giữa $A$ và $D$ (hai chân đường vuông góc rơi trong cạnh), và $AB\ne AD$ (nếu là hình thoi thì $PQ\parallel BD$, không có $M$). Các trường hợp vị trí khác của $P$, $Q$ không xét. (3) Soát C: vị trí $B'$, $D'$ trong đoạn $AC$ trước ghi "theo hình vẽ", nay chứng minh từ $P$, $Q$ nằm trong cạnh. Đã kiểm số 60 bộ hình bình hành thoả đề: mọi dòng sơ đồ đúng, $B'$, $D'$ luôn trong đoạn $AC$, $M'\equiv C$.
