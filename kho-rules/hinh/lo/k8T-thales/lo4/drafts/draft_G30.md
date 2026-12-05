### VHB2-VD37 → HH00129
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · Ví dụ 37@p89 (giải p89–90) · tầng nâng cao
**sach:** Sách dùng hai cặp tam giác đồng dạng g.g: $\triangle ABD\backsim\triangle CID$ cho ý a, rồi $\triangle ABD\backsim\triangle AIC$ cho ý b và trừ hai hệ thức. Kho đi đúng hướng sách, viết thêm lí do về vị trí điểm $D$ giữa $A$ và $I$.
**cong_cu:** đồng dạng g.g · tính chất đường phân giác (chỉ để dựng hình)
**loai:** nhieu_y
**loi_dan:**
Cho tam giác $ABC$ có đường phân giác $AD$. Đặt $AC=b$, $AB=c$, $DB=m$, $DC=n$. Kẻ tia $Cx$ sao cho $\widehat{DCx}=\widehat{BAD}$ (tia $Cx$ khác phía với $A$ đối với $BC$). Gọi $I$ là giao điểm của tia $Cx$ và đường thẳng $AD$.
**hinh:** VHB2-VD37.png
#### y a
**loai_cau:** tu_luan
**cau_hoi:** Chứng minh rằng $AD\cdot DI=mn$.
**da_biet:**
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Hai tam giác $ABD$ và $CID$ có một cặp góc bằng nhau theo giả thiết và một cặp góc đối đỉnh, nên đồng dạng (g.g); tỉ lệ thức giữa các cạnh tương ứng cho tích $AD\cdot DI$ bằng tích $DB\cdot DC$.

- n1 | - | $\widehat{BAD}=\widehat{ICD}$ | gt | $I$ thuộc tia $Cx$ nên $\widehat{ICD}=\widehat{DCx}$
- n2 | - | $\widehat{ADB}=\widehat{IDC}$ | gt | hai góc đối đỉnh ($D$ nằm giữa $A$ và $I$)
- n3 | - | $\triangle ABD\backsim\triangle CID$ | n1, n2 | g.g
- n4 | - | $AD\cdot DI=mn$ | n3 | cạnh tương ứng tỉ lệ, $DB=m$, $DC=n$

**Phần 2. Trình bày**

[[so-do:n1]]
Vì $I$ thuộc tia $Cx$ (gt)
nên $\widehat{ICD}=\widehat{DCx}$.
Mà $\widehat{DCx}=\widehat{BAD}$ (gt)
nên $\widehat{BAD}=\widehat{ICD}$.
[[so-do:n2]]
Vì tia $Cx$ và điểm $A$ nằm khác phía đối với $BC$ (gt)
nên $A$ và $I$ nằm khác phía đối với $BC$,
suy ra $D$ nằm giữa $A$ và $I$.
Do đó $\widehat{ADB}=\widehat{IDC}$ (hai góc đối đỉnh).
[[so-do:n3]]
Xét $\triangle ABD$ và $\triangle CID$ có:
$\widehat{BAD}=\widehat{ICD}$ (cmt)
$\widehat{ADB}=\widehat{IDC}$ (cmt)
Do đó $\triangle ABD\backsim\triangle CID$ (g.g).
[[so-do:n4]]
Suy ra $\dfrac{AD}{CD}=\dfrac{BD}{ID}$ (hai cạnh tương ứng tỉ lệ).
Do đó $AD\cdot DI=BD\cdot CD=mn$.
**hinh_lg:** VHB2-VD37.png
#### y b
**loai_cau:** tu_luan
**cau_hoi:** Chứng minh rằng $AD^2=bc-mn$.
**da_biet:** $AD\cdot DI=mn$ và $\widehat{ABD}=\widehat{CID}$ (hai góc tương ứng của $\triangle ABD\backsim\triangle CID$).
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Tam giác $ABD$ đồng dạng với tam giác $AIC$ (hai góc bằng nhau) cho tích $AD\cdot AI=bc$; trừ đi tích $AD\cdot DI=mn$ rồi đặt $AD$ làm thừa số chung, với $AI-DI=AD$.

- n1 | - | $\widehat{BAD}=\widehat{IAC}$ | gt | $AD$ là đường phân giác của góc $A$
- n2 | - | $\widehat{ABD}=\widehat{AIC}$ | gt | $\widehat{ABD}=\widehat{CID}$ và $\widehat{CID}=\widehat{AIC}$ ($D$ thuộc đoạn $AI$)
- n3 | - | $\triangle ABD\backsim\triangle AIC$ | n1, n2 | g.g
- n4 | - | $AD\cdot AI=bc$ | n3 | cạnh tương ứng tỉ lệ, $AB=c$, $AC=b$
- n5 | - | $AD^2=bc-mn$ | n4 | trừ $AD\cdot DI=mn$ rồi dùng $AI-DI=AD$

**Phần 2. Trình bày**

[[so-do:n1]]
Vì $AD$ là đường phân giác của $\widehat{BAC}$ (gt)
nên $\widehat{BAD}=\widehat{DAC}$.
Mà $I$ thuộc tia $AD$ nên $\widehat{DAC}=\widehat{IAC}$.
Do đó $\widehat{BAD}=\widehat{IAC}$.
[[so-do:n2]]
Vì $D$ nằm giữa $A$ và $I$
nên $\widehat{CID}=\widehat{CIA}$.
Mà $\widehat{ABD}=\widehat{CID}$ (đã biết)
nên $\widehat{ABD}=\widehat{AIC}$.
[[so-do:n3]]
Xét $\triangle ABD$ và $\triangle AIC$ có:
$\widehat{BAD}=\widehat{IAC}$ (cmt)
$\widehat{ABD}=\widehat{AIC}$ (cmt)
Do đó $\triangle ABD\backsim\triangle AIC$ (g.g).
[[so-do:n4]]
Suy ra $\dfrac{AB}{AI}=\dfrac{AD}{AC}$ (hai cạnh tương ứng tỉ lệ).
Do đó $AD\cdot AI=AB\cdot AC=bc$.
[[so-do:n5]]
Ta có $AD\cdot AI-AD\cdot DI=bc-mn$ (đã biết $AD\cdot DI=mn$).
Hay $AD\cdot(AI-DI)=bc-mn$.
Vì $D$ nằm giữa $A$ và $I$ nên $AI-DI=AD$.
Vậy $AD^2=bc-mn$.
**hinh_lg:** VHB2-VD37.png
**nghi_van:** **Ghi chú:** Đề sách không đặt tên giao điểm của tia $Cx$ với đường thẳng $AD$; kho gọi là $I$ theo hình và lời giải sách.

### VHB2-VD38 → HH00129
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · Ví dụ 38@p90 · tầng nâng cao
**sach:** Sách gọi $O$ là giao điểm hai đường chéo của hình thang, gọi $M$ là giao điểm của $AD$ và $GH$, rồi chứng minh $\triangle OEF\backsim\triangle OGH$, $\triangle AEF\backsim\triangle CGH$, $\triangle AOE\backsim\triangle COG$ (c.g.c) để có $\widehat{AOE}=\widehat{COG}$ và suy ra $A$, $O$, $C$ thẳng hàng. Kho đi đúng hướng sách.
**cong_cu:** đồng dạng g.g · đồng dạng c.g.c · hình bình hành
**loai:** don
**loai_cau:** tu_luan
**noi_dung:**
Cho hình bình hành $ABCD$. Hình thang $EFGH$ (đáy $EF\parallel GH$) có bốn đỉnh $E$, $F$, $G$, $H$ lần lượt thuộc các cạnh $AD$, $AB$, $BC$, $CD$ của hình bình hành. Gọi $O$ là giao điểm hai đường chéo $EG$ và $FH$ của hình thang.
Chứng minh rằng đường chéo $AC$ của hình bình hành đi qua $O$.
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Chứng minh $\widehat{AOE}=\widehat{COG}$ bằng cặp tam giác $AOE$, $COG$ đồng dạng (c.g.c); tỉ lệ $\dfrac{AE}{CG}=\dfrac{OE}{OG}$ có được nhờ hai cặp tam giác đồng dạng trung gian $OEF\backsim OGH$ và $AEF\backsim CGH$ cùng cho tỉ số $\dfrac{EF}{GH}$. Hai góc $\widehat{AOE}$, $\widehat{AOG}$ kề bù nên $\widehat{COG}+\widehat{AOG}=180^\circ$.

- n1 | - | $\dfrac{OE}{OG}=\dfrac{EF}{GH}$ | gt | $EF\parallel GH$ nên $\triangle OEF\backsim\triangle OGH$ (g.g)
- n2 | - | $\widehat{AEF}=\widehat{CGH}$ | gt | cùng bằng $\widehat{AMH}$ ($M$ là giao điểm của $AD$ và $GH$)
- n3 | - | $\dfrac{AE}{CG}=\dfrac{EF}{GH}$ | n2 | $\widehat{A}=\widehat{C}$ nên $\triangle AEF\backsim\triangle CGH$ (g.g)
- n4 | - | $\dfrac{AE}{CG}=\dfrac{OE}{OG}$ | n1, n3 | cùng bằng $\dfrac{EF}{GH}$
- n5 | - | $\widehat{AEO}=\widehat{CGO}$ | gt | $AD\parallel BC$, so le trong
- n6 | - | $\widehat{AOE}=\widehat{COG}$ | n4, n5 | $\triangle AOE\backsim\triangle COG$ (c.g.c)
- n7 | - | $A$, $O$, $C$ thẳng hàng | n6 | $\widehat{AOE}+\widehat{AOG}=180^\circ$

**Phần 2. Trình bày**

[[so-do:n1]]
Vì $EFGH$ là hình thang có đáy $EF\parallel GH$ (gt)
nên $\widehat{OEF}=\widehat{OGH}$ (so le trong).
Lại có $\widehat{EOF}=\widehat{GOH}$ (hai góc đối đỉnh).
Xét $\triangle OEF$ và $\triangle OGH$ có:
$\widehat{OEF}=\widehat{OGH}$ (cmt)
$\widehat{EOF}=\widehat{GOH}$ (cmt)
Do đó $\triangle OEF\backsim\triangle OGH$ (g.g).
Suy ra $\dfrac{OE}{OG}=\dfrac{EF}{GH}$ (1) (hai cạnh tương ứng tỉ lệ).
[[so-do:n2]]
Gọi $M$ là giao điểm của $AD$ và $GH$.
Vì $H$ thuộc cạnh $CD$ nên $D$ nằm giữa $A$ và $M$, $H$ nằm giữa $M$ và $G$.
Vì $EF\parallel GH$ (gt)
nên $\widehat{AEF}=\widehat{AMH}$ (đồng vị).
Vì $AD\parallel BC$ (gt)
nên $\widehat{AMH}=\widehat{CGH}$ (so le trong).
Vậy $\widehat{AEF}=\widehat{CGH}$.
[[so-do:n3]]
Vì $ABCD$ là hình bình hành (gt)
nên $\widehat{EAF}=\widehat{BAD}=\widehat{BCD}=\widehat{GCH}$.
Xét $\triangle AEF$ và $\triangle CGH$ có:
$\widehat{EAF}=\widehat{GCH}$ (cmt)
$\widehat{AEF}=\widehat{CGH}$ (cmt)
Do đó $\triangle AEF\backsim\triangle CGH$ (g.g).
Suy ra $\dfrac{AE}{CG}=\dfrac{EF}{GH}$ (2) (hai cạnh tương ứng tỉ lệ).
[[so-do:n4]]
Từ (1) và (2) suy ra $\dfrac{AE}{CG}=\dfrac{OE}{OG}$.
[[so-do:n5]]
Vì $E$ thuộc cạnh $AD$, $G$ thuộc cạnh $BC$ và $AD\parallel BC$ (gt)
nên $AE\parallel CG$,
suy ra $\widehat{AEG}=\widehat{CGE}$ (so le trong).
Vì $O$ nằm giữa $E$ và $G$
nên $\widehat{AEO}=\widehat{CGO}$.
[[so-do:n6]]
Xét $\triangle AOE$ và $\triangle COG$ có:
$\dfrac{AE}{CG}=\dfrac{OE}{OG}$ (cmt)
$\widehat{AEO}=\widehat{CGO}$ (cmt)
Do đó $\triangle AOE\backsim\triangle COG$ (c.g.c).
Suy ra $\widehat{AOE}=\widehat{COG}$.
[[so-do:n7]]
Vì $O$ nằm giữa $E$ và $G$
nên $\widehat{AOE}+\widehat{AOG}=180^\circ$ (hai góc kề bù).
Mà $\widehat{AOE}=\widehat{COG}$ (cmt)
nên $\widehat{COG}+\widehat{AOG}=180^\circ$.
Mà $A$ và $C$ nằm về hai phía của đường thẳng $EG$
nên $A$, $O$, $C$ thẳng hàng.
Vậy đường chéo $AC$ của hình bình hành đi qua giao điểm $O$ của hai đường chéo hình thang.
**hinh:** VHB2-VD38.png
**hinh_lg:** VHB2-VD38_lg.png
**nghi_van:** Đề sách không đặt tên các đỉnh; kho theo hình sách ($E$, $F$, $G$, $H$ lần lượt thuộc $AD$, $AB$, $BC$, $CD$, đáy $EF\parallel GH$) nên đường chéo cần chứng minh là $AC$. Vị trí $D$ giữa $A$ và $M$, $H$ giữa $M$ và $G$ cùng hệ thức $\dfrac{OE}{OG}=\dfrac{AE}{CG}$ đã kiểm trên toạ độ nhiều bộ số.

### VHB2-229 → HH00129
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · Bài 229@p91 (giải p205) · tầng cơ bản
**sach:** Sách chỉ gợi ý $\triangle ABD\backsim\triangle BDC$ (c.c.c) rồi kết luận hình thang. Kho đi đúng hướng sách, viết đủ ba tỉ số, hai góc so le trong bằng nhau và loại hình bình hành, hình thang cân.
**cong_cu:** đồng dạng c.c.c
**loai:** don
**loai_cau:** tu_luan
**noi_dung:**
Tứ giác $ABCD$ có $AB=4$ cm, $BC=20$ cm, $CD=25$ cm, $AD=8$ cm, $BD=10$ cm.
Hãy xác định dạng của tứ giác $ABCD$.
**loi_giai:**
**Phần 1. Hướng dẫn**
**Mấu chốt:** đường chéo $BD$ chia tứ giác thành hai tam giác $ABD$ và $BDC$ có độ dài ba cạnh đều cho sẵn; nếu ba cặp cạnh tương ứng tỉ lệ thì hai tam giác đồng dạng (c.c.c), và hai góc bằng nhau ở vị trí so le trong cho hai cạnh song song.
**Bước 1.** Ghép ba cạnh của hai tam giác theo thứ tự nhỏ, vừa, lớn: $AB$, $BD$, $AD$ của $\triangle ABD$ với $BD$, $DC$, $BC$ của $\triangle BDC$.
**Bước 2.** Tính ba tỉ số và so sánh, rồi kết luận hai tam giác đồng dạng (c.c.c).
**Bước 3.** Từ đồng dạng suy ra hai góc tương ứng bằng nhau, chọn cặp góc nằm ở vị trí so le trong của hai đường thẳng $AB$ và $CD$ cắt $BD$.
**Bước 4.** Kết luận $AB\parallel CD$, rồi so sánh các cặp cạnh để biết hình thang đó có là hình bình hành hay hình thang cân không.
**Chú ý:** phải ghép đúng đỉnh tương ứng theo cạnh ($A\leftrightarrow B$, $B\leftrightarrow D$, $D\leftrightarrow C$); đề coi $ABCD$ là tứ giác lồi nên $A$ và $C$ nằm khác phía đối với $BD$.

**Phần 2. Trình bày**
Xét $\triangle ABD$ và $\triangle BDC$ có:
$\dfrac{AB}{BD}=\dfrac{4}{10}=\dfrac{2}{5}$
$\dfrac{BD}{DC}=\dfrac{10}{25}=\dfrac{2}{5}$
$\dfrac{AD}{BC}=\dfrac{8}{20}=\dfrac{2}{5}$
Suy ra $\dfrac{AB}{BD}=\dfrac{BD}{DC}=\dfrac{AD}{BC}$.
Do đó $\triangle ABD\backsim\triangle BDC$ (c.c.c).
Suy ra $\widehat{ABD}=\widehat{BDC}$ (hai góc tương ứng).
Hai góc này ở vị trí so le trong ($A$ và $C$ nằm khác phía đối với $BD$)
nên $AB\parallel CD$.
Tứ giác $ABCD$ có $AB\parallel CD$ nên là hình thang (đáy $AB$ và $CD$).
Vì $AB=4$ cm khác $CD=25$ cm nên không phải hình bình hành;
vì $AD=8$ cm khác $BC=20$ cm nên không phải hình thang cân.
Vậy $ABCD$ là hình thang ($AB\parallel CD$).
**hinh:** VHB2-229.png
**nghi_van:** Đề sách không ghi tứ giác lồi; kho hiểu $ABCD$ là tứ giác lồi (như hình sách). Đã kiểm số: nếu $A$, $C$ nằm cùng phía đối với $BD$ thì có tứ giác cùng độ dài các cạnh mà $AB$ không song song $CD$, nên điều kiện lồi là cần.

### VHB2-230 → HH00129
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · Bài 230@p91 (giải p205) · tầng cơ bản
**sach:** Sách giải ngắn: ý a đồng dạng (c.c.c); ý b không thể khẳng định vì hai tam giác ở ý a có hai cặp cạnh bằng nhau và ba cặp góc bằng nhau mà không bằng nhau. Kho viết đủ ba tỉ số, nêu rõ đỉnh tương ứng; vì đáp án là một kết luận cần chứng minh nên cả hai ý là câu tự luận.
**cong_cu:** đồng dạng c.c.c
**loai:** nhieu_y
**loi_dan:**
Cho hai tam giác $ABC$ và $DEF$ có độ dài các cạnh (đơn vị cm) là $AB=8$, $BC=12$, $CA=18$ và $DE=27$, $EF=18$, $FD=12$.
**hinh:** VHB2-230.png
#### y a
**loai_cau:** tu_luan
**cau_hoi:** Hai tam giác $ABC$ và $DEF$ có đồng dạng với nhau hay không? Hãy giải thích.
**da_biet:**
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Hai tam giác đã biết độ dài cả ba cạnh nên dùng trường hợp cạnh – cạnh – cạnh: ghép ba cạnh theo thứ tự từ nhỏ đến lớn và kiểm ba tỉ số có bằng nhau không.

- n1 | - | $\dfrac{FD}{AB}=\dfrac{EF}{BC}=\dfrac{DE}{CA}=\dfrac{3}{2}$ | gt | ghép cạnh nhỏ nhất, vừa, lớn nhất của hai tam giác
- n2 | - | $\triangle ABC\backsim\triangle DFE$ | n1 | c.c.c

**Phần 2. Trình bày**

[[so-do:n1]]
Các cạnh của $\triangle ABC$ sắp từ nhỏ đến lớn: $AB=8$, $BC=12$, $CA=18$;
các cạnh của $\triangle DEF$ sắp từ nhỏ đến lớn: $FD=12$, $EF=18$, $DE=27$.
Ta có $\dfrac{FD}{AB}=\dfrac{12}{8}=\dfrac{3}{2}$
$\dfrac{EF}{BC}=\dfrac{18}{12}=\dfrac{3}{2}$
$\dfrac{DE}{CA}=\dfrac{27}{18}=\dfrac{3}{2}$
Suy ra $\dfrac{FD}{AB}=\dfrac{EF}{BC}=\dfrac{DE}{CA}=\dfrac{3}{2}$.
[[so-do:n2]]
Do đó $\triangle ABC\backsim\triangle DFE$ (c.c.c) với tỉ số đồng dạng $\dfrac{3}{2}$ (các đỉnh tương ứng: $A\leftrightarrow D$, $B\leftrightarrow F$, $C\leftrightarrow E$).
Vậy hai tam giác đồng dạng.
#### y b
**loai_cau:** tu_luan
**cau_hoi:** Có thể khẳng định rằng hai tam giác có hai cặp cạnh bằng nhau và ba cặp góc bằng nhau thì hai tam giác ấy bằng nhau hay không? Hãy giải thích.
**da_biet:** $\triangle ABC\backsim\triangle DFE$ với tỉ số đồng dạng $\dfrac{3}{2}$, nên các cặp góc tương ứng bằng nhau.
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Muốn bác bỏ một khẳng định tổng quát chỉ cần một phản ví dụ: hai tam giác ở trên đồng dạng nên có ba cặp góc bằng nhau, lại có hai cặp cạnh bằng nhau, nhưng tỉ số đồng dạng khác $1$ nên không bằng nhau.

- n1 | - | $BC=FD=12$ cm và $CA=EF=18$ cm | gt | hai cặp cạnh bằng nhau (không phải hai cặp cạnh tương ứng)
- n2 | - | $\widehat{A}=\widehat{D}$, $\widehat{B}=\widehat{F}$, $\widehat{C}=\widehat{E}$ | gt | hai tam giác đồng dạng
- n3 | - | $AB\ne DE$ nên hai tam giác không bằng nhau | gt | $AB=8$ cm, $DE=27$ cm
- n4 | - | không thể khẳng định như vậy | n1, n2, n3 | một phản ví dụ

**Phần 2. Trình bày**

[[so-do:n1]]
Hai tam giác $ABC$ và $DEF$ có $BC=FD=12$ cm và $CA=EF=18$ cm.
Vậy hai tam giác có hai cặp cạnh bằng nhau.
[[so-do:n2]]
Vì $\triangle ABC\backsim\triangle DFE$ (đã biết)
nên $\widehat{A}=\widehat{D}$, $\widehat{B}=\widehat{F}$, $\widehat{C}=\widehat{E}$.
Vậy hai tam giác có ba cặp góc bằng nhau.
[[so-do:n3]]
Nhưng $AB=8$ cm khác $DE=27$ cm (tỉ số đồng dạng $\dfrac{3}{2}$ khác $1$)
nên hai tam giác không bằng nhau.
[[so-do:n4]]
Vậy không thể khẳng định rằng hai tam giác có hai cặp cạnh bằng nhau và ba cặp góc bằng nhau thì bằng nhau.
**nghi_van:**

### VHB2-231 → DE_SAU (HH00166)
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · Bài 231@p91 (giải p205) · tầng nâng cao
**noi_dung:**
Tam giác $ABC$ có $BC=a$, $AC=b$, $AB=c$ và $a^2=bc$.
Chứng minh rằng tam giác $ABC$ đồng dạng với tam giác có độ dài các cạnh bằng độ dài ba đường cao của tam giác $ABC$.
**ly_do:** Lời giải (sách và kho) dựa trên $a\,h_a=b\,h_b=c\,h_c=2S$ — đường cao tỉ lệ nghịch với cạnh nhờ diện tích (phương pháp diện tích); cùng bài với NDT-H3.35 đã xếp DE_SAU (HH00166) ở lô này.

### VHB2-232 → HH00129
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · Bài 232@p91 (giải p205) · tầng cơ bản
**sach:** Sách chỉ ghi $\triangle ABD\backsim\triangle CBA$ (c.g.c) và đáp số $AD=3$ cm. Kho đi đúng hướng sách, viết đủ $BM$, $BD$ và hai tỉ số.
**cong_cu:** đồng dạng c.g.c
**loai:** don
**loai_cau:** tra_loi_ngan
**dap_an:** 3
**noi_dung:**
Tam giác $ABC$ có $AB=4$ cm, $AC=6$ cm, $BC=8$ cm, $M$ là trung điểm của $BC$, $D$ là trung điểm của $BM$.
Tính độ dài $AD$.
**loi_giai:**
**Phần 1. Hướng dẫn**
**Mấu chốt:** hai tam giác $DBA$ và $ABC$ có chung góc $B$ và hai cạnh kề góc đó tỉ lệ, nên đồng dạng theo trường hợp cạnh – góc – cạnh; cạnh $AD$ là cạnh tương ứng với $AC$.
**Bước 1.** Tính $BM$ rồi $BD$ từ giả thiết trung điểm.
**Bước 2.** Lập hai tỉ số $\dfrac{BD}{BA}$ và $\dfrac{BA}{BC}$ và so sánh.
**Bước 3.** Kết luận $\triangle DBA\backsim\triangle ABC$ (c.g.c) rồi viết tỉ lệ thức có $AD$.
**Bước 4.** Thay số để tính $AD$.
**Chú ý:** ghép đúng đỉnh $D\leftrightarrow A$, $B\leftrightarrow B$, $A\leftrightarrow C$ nên $AD$ tương ứng $CA$, không phải $CB$.

**Phần 2. Trình bày**
Vì $M$ là trung điểm của $BC$ (gt) nên $BM=\dfrac{1}{2}BC=4$ (cm).
Vì $D$ là trung điểm của $BM$ (gt) nên $BD=\dfrac{1}{2}BM=2$ (cm).
Xét $\triangle DBA$ và $\triangle ABC$ có:
$\widehat{DBA}=\widehat{ABC}$ (góc $B$ chung)
$\dfrac{BD}{BA}=\dfrac{2}{4}=\dfrac{1}{2}$ và $\dfrac{BA}{BC}=\dfrac{4}{8}=\dfrac{1}{2}$ nên $\dfrac{BD}{BA}=\dfrac{BA}{BC}$
Do đó $\triangle DBA\backsim\triangle ABC$ (c.g.c).
Suy ra $\dfrac{AD}{CA}=\dfrac{BD}{BA}=\dfrac{1}{2}$ (hai cạnh tương ứng tỉ lệ).
Do đó $AD=\dfrac{1}{2}\cdot6=3$ (cm).
Vậy $AD=3$ cm.
**hinh:** VHB2-232.png
**nghi_van:**

### VHB2-233 → HH00129
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · Bài 233@p91 (giải p205) · tầng cơ bản
**sach:** Sách ghi $\triangle DCA\backsim\triangle ACB$ (c.g.c) và đáp số $AD=8$ cm. Kho đi đúng hướng sách, viết đủ hai tỉ số và đỉnh tương ứng.
**cong_cu:** đồng dạng c.g.c
**loai:** don
**loai_cau:** tra_loi_ngan
**dap_an:** 8
**noi_dung:**
Tam giác $ABC$ có $AB=12$ cm, $AC=18$ cm, $BC=27$ cm, điểm $D$ thuộc cạnh $BC$ sao cho $CD=12$ cm.
Tính độ dài $AD$.
**loi_giai:**
**Phần 1. Hướng dẫn**
**Mấu chốt:** hai tam giác $DCA$ và $ACB$ có chung góc $C$; hai cạnh kề góc $C$ của chúng tỉ lệ nên đồng dạng (c.g.c), và $AD$ tương ứng với $AB$.
**Bước 1.** Nhận ra góc chung $C$ (vì $D$ thuộc cạnh $CB$).
**Bước 2.** Lập hai tỉ số $\dfrac{CD}{CA}$ và $\dfrac{CA}{CB}$ rồi so sánh.
**Bước 3.** Kết luận $\triangle DCA\backsim\triangle ACB$ (c.g.c) và viết tỉ lệ thức có $AD$.
**Bước 4.** Thay số để tính $AD$.
**Chú ý:** ghép đỉnh $D\leftrightarrow A$, $C\leftrightarrow C$, $A\leftrightarrow B$ nên $AD$ tương ứng $AB$.

**Phần 2. Trình bày**
Xét $\triangle DCA$ và $\triangle ACB$ có:
$\widehat{DCA}=\widehat{ACB}$ (góc $C$ chung, $D$ thuộc cạnh $BC$)
$\dfrac{CD}{CA}=\dfrac{12}{18}=\dfrac{2}{3}$ và $\dfrac{CA}{CB}=\dfrac{18}{27}=\dfrac{2}{3}$ nên $\dfrac{CD}{CA}=\dfrac{CA}{CB}$
Do đó $\triangle DCA\backsim\triangle ACB$ (c.g.c).
Suy ra $\dfrac{AD}{BA}=\dfrac{CD}{CA}=\dfrac{2}{3}$ (hai cạnh tương ứng tỉ lệ).
Do đó $AD=\dfrac{2}{3}\cdot12=8$ (cm).
Vậy $AD=8$ cm.
**hinh:** VHB2-233.png
**nghi_van:**

### VHB2-234 → HH00129
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · Bài 234@p91 (giải p206) · tầng nâng cao
**sach:** Sách lấy $E$ trên tia đối của tia $AB$ sao cho $AE=AC=5$ cm, chứng minh $\triangle ABC\backsim\triangle CBE$ (c.g.c) rồi dùng góc ngoài của tam giác cân $ACE$. Kho đi đúng hướng sách.
**cong_cu:** đồng dạng c.g.c · tam giác cân · góc ngoài của tam giác
**loai:** don
**loai_cau:** tu_luan
**noi_dung:**
Tam giác $ABC$ có $AB=4$ cm, $AC=5$ cm, $BC=6$ cm.
Chứng minh rằng $\widehat{BAC}=2\widehat{ACB}$.
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Lấy $E$ trên tia đối của tia $AB$ sao cho $AE=AC=5$ cm, khi đó $BE=9$ cm và hai tam giác $ABC$, $CBE$ có chung góc $B$ cùng hai cặp cạnh kề tỉ lệ nên đồng dạng, cho $\widehat{ACB}=\widehat{AEC}$; góc $\widehat{BAC}$ là góc ngoài của tam giác cân $ACE$ nên bằng $2\widehat{AEC}$.

- n1 | - | $BE=9$ cm | gt | $E$ thuộc tia đối của tia $AB$, $AE=AC=5$ cm
- n2 | - | $\triangle ABC\backsim\triangle CBE$ | n1 | góc $B$ chung, $\dfrac{BA}{BC}=\dfrac{BC}{BE}$ (c.g.c)
- n3 | - | $\widehat{ACB}=\widehat{AEC}$ | n2 | hai góc tương ứng
- n4 | - | $\widehat{BAC}=2\widehat{AEC}$ | n1 | góc ngoài của tam giác cân $ACE$
- n5 | - | $\widehat{BAC}=2\widehat{ACB}$ | n3, n4 | thay $\widehat{AEC}=\widehat{ACB}$

**Phần 2. Trình bày**

[[so-do:n1]]
Trên tia đối của tia $AB$ lấy điểm $E$ sao cho $AE=AC=5$ cm.
Khi đó $A$ nằm giữa $B$ và $E$ nên $BE=BA+AE=4+5=9$ (cm).
[[so-do:n2]]
Xét $\triangle ABC$ và $\triangle CBE$ có:
$\widehat{ABC}=\widehat{CBE}$ (góc $B$ chung)
$\dfrac{BA}{BC}=\dfrac{4}{6}=\dfrac{2}{3}$ và $\dfrac{BC}{BE}=\dfrac{6}{9}=\dfrac{2}{3}$ nên $\dfrac{BA}{BC}=\dfrac{BC}{BE}$
Do đó $\triangle ABC\backsim\triangle CBE$ (c.g.c).
[[so-do:n3]]
Suy ra $\widehat{ACB}=\widehat{CEB}$ (hai góc tương ứng).
Vì $A$ nằm giữa $B$ và $E$ nên $\widehat{CEB}=\widehat{CEA}$.
Do đó $\widehat{ACB}=\widehat{AEC}$.
[[so-do:n4]]
Vì $AE=AC$ (cmt)
nên $\triangle ACE$ cân tại $A$,
suy ra $\widehat{ACE}=\widehat{AEC}$.
Vì $A$ nằm giữa $B$ và $E$ nên $\widehat{BAC}$ là góc ngoài của $\triangle ACE$ tại đỉnh $A$.
Do đó $\widehat{BAC}=\widehat{ACE}+\widehat{AEC}=2\widehat{AEC}$.
[[so-do:n5]]
Mà $\widehat{AEC}=\widehat{ACB}$ (cmt)
nên $\widehat{BAC}=2\widehat{ACB}$.
**hinh:** VHB2-234.png
**hinh_lg:** VHB2-234_lg.png
**nghi_van:**

### VHB2-235 → TRUNG (TCHH-3.II.8)
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · Bài 235@p91 (giải p206) · tầng nâng cao
**noi_dung:**
Cho hình thoi $ABCD$ có cạnh $a$ và $\widehat{A}=60^\circ$. Một đường thẳng bất kì đi qua $C$ cắt các tia đối của các tia $BA$ và $DA$ theo thứ tự tại $M$ và $N$.
a) Chứng minh rằng tích $BM\cdot DN$ có giá trị không đổi.
b) Gọi $K$ là giao điểm của $BN$ và $DM$. Tính $\widehat{BKD}$.
**ly_do:** Cùng đề với TCHH-3.II.8 (trạm G37: hình thoi cạnh $a$, $\widehat A=60^\circ$, $BM\cdot DN$ không đổi, $\widehat{BKD}=120^\circ$); giữ bản TCHH (thứ tự ưu tiên sách Hình TCHH → NDT → VHB, có ghi nguồn đề thi HSG), bản này không nhập.

### VHB2-236 → HH00129
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · Bài 236@p91–92 (giải p206) · tầng nâng cao
**sach:** Sách chứng minh $\widehat{A_3}=\widehat{C}$ bằng góc ngoài rồi $\triangle KAB\backsim\triangle KCA$ (g.g). Kho đi đúng hướng sách, thêm lí do về vị trí $K$ (nằm trên tia $DB$, $B$ nằm giữa $K$ và $D$). Ý b của sách (tính $KD$ khi $BD=2$, $DC=4$) không nhập vì trùng câu kho HHC019201.
**cong_cu:** đồng dạng g.g · đường trung trực · góc ngoài của tam giác
**loai:** don
**loai_cau:** tu_luan
**noi_dung:**
Cho tam giác $ABC$ ($AB<AC$), đường phân giác $AD$. Đường trung trực của $AD$ cắt $BC$ ở $K$.
Chứng minh rằng $\triangle KAB\backsim\triangle KCA$.
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** $K$ thuộc đường trung trực của $AD$ nên $KA=KD$, hai góc ở đáy của tam giác cân $KAD$ bằng nhau; cộng trừ các góc cùng với góc ngoài của tam giác $ADC$ tại $D$ cho $\widehat{KAB}=\widehat{ACB}$. Cùng với góc $K$ chung ta được $\triangle KAB\backsim\triangle KCA$ (g.g).

- n1 | - | $B$ nằm giữa $K$ và $D$, $\widehat{KAD}=\widehat{KDA}$ | gt | $KA=KD$ và $AB<AC$
- n2 | - | $\widehat{KDA}=\widehat{DAC}+\widehat{ACB}$ | n1 | góc ngoài của $\triangle ADC$ tại $D$
- n3 | - | $\widehat{KAB}=\widehat{ACB}$ | gt, n1, n2 | $\widehat{KAD}=\widehat{KAB}+\widehat{BAD}$ và $\widehat{BAD}=\widehat{DAC}$
- n4 | - | $\triangle KAB\backsim\triangle KCA$ | n3 | g.g (góc $K$ chung)

**Phần 2. Trình bày**

[[so-do:n1]]
Vì $K$ thuộc đường trung trực của $AD$ (gt)
nên $KA=KD$,
suy ra $\triangle KAD$ cân tại $K$ và $\widehat{KAD}=\widehat{KDA}$.
Vì $AB<AC$ (gt)
nên $\widehat{ACB}<\widehat{ABC}$.
Ta có $\widehat{ADB}=\widehat{ACB}+\widehat{DAC}$ và $\widehat{ADC}=\widehat{ABC}+\widehat{BAD}$ (góc ngoài của tam giác), mà $\widehat{DAC}=\widehat{BAD}$ (gt)
nên $\widehat{ADB}<\widehat{ADC}$.
Hai góc $\widehat{ADB}$, $\widehat{ADC}$ kề bù nên $\widehat{ADB}$ là góc nhọn,
do đó $K$ nằm trên tia $DB$ và $\widehat{KDA}=\widehat{ADB}=\widehat{ACB}+\widehat{DAC}$.
Suy ra $\widehat{KAD}=\widehat{ADB}>\widehat{DAC}=\widehat{BAD}$,
nên $B$ nằm giữa $K$ và $D$.
[[so-do:n2]]
Vì $K$ thuộc tia $DB$ (cmt)
nên $\widehat{KDA}$ là góc ngoài của $\triangle ADC$ tại đỉnh $D$,
suy ra $\widehat{KDA}=\widehat{DAC}+\widehat{ACB}$.
[[so-do:n3]]
Vì $B$ nằm giữa $K$ và $D$ (cmt)
nên $\widehat{KAD}=\widehat{KAB}+\widehat{BAD}$.
Mà $\widehat{KAD}=\widehat{KDA}=\widehat{DAC}+\widehat{ACB}$ (cmt) và $\widehat{BAD}=\widehat{DAC}$ (gt)
nên $\widehat{KAB}=\widehat{ACB}$.
[[so-do:n4]]
Xét $\triangle KAB$ và $\triangle KCA$ có:
$\widehat{AKB}=\widehat{CKA}$ (góc $K$ chung)
$\widehat{KAB}=\widehat{KCA}$ (cmt)
Do đó $\triangle KAB\backsim\triangle KCA$ (g.g).
**hinh:** VHB2-236.png
**nghi_van:** **Ghi chú:** Sách có thêm ý b "Tính $KD$ biết $BD=2$ cm, $DC=4$ cm" — trùng câu kho HHC019201 (HH00128) nên bỏ, chỉ nhập ý a. Đã kiểm số trên toạ độ: $KA=KD$, $B$ nằm giữa $K$ và $D$ khi $AB<AC$.

### VHB2-237 → HH00129
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · Bài 237@p91–92 (giải p206–207) · tầng cơ bản
**sach:** Sách ghi $\triangle ABC\backsim\triangle DEC$ (g.g) cho ý a; ý b dùng ý a và tính chất đường phân giác để có $\dfrac{DB}{DC}=\dfrac{DE}{DC}$ (cùng bằng $\dfrac{AB}{AC}$). Kho đi đúng hướng sách, viết đủ tỉ lệ thức và đỉnh tương ứng.
**cong_cu:** đồng dạng g.g · tính chất đường phân giác
**loai:** nhieu_y
**loi_dan:**
Cho tam giác $ABC$ ($AB\le AC$), đường phân giác $AD$. Vẽ tia $Dx$ sao cho $\widehat{CDx}=\widehat{BAC}$ (tia $Dx$ và $A$ cùng phía đối với $BC$), tia $Dx$ cắt $AC$ ở $E$.
**hinh:** VHB2-237.png
#### y a
**loai_cau:** tu_luan
**cau_hoi:** Chứng minh rằng $\triangle ABC\backsim\triangle DEC$.
**da_biet:**
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Hai tam giác $ABC$ và $DEC$ có một cặp góc bằng nhau theo giả thiết và chung góc $C$, nên đồng dạng (g.g).

- n1 | - | $\widehat{BAC}=\widehat{EDC}$ | gt | $E$ thuộc tia $Dx$ nên $\widehat{EDC}=\widehat{CDx}$
- n2 | - | $\widehat{ACB}=\widehat{DCE}$ | gt | góc $C$ chung ($D$ thuộc tia $CB$, $E$ thuộc tia $CA$)
- n3 | - | $\triangle ABC\backsim\triangle DEC$ | n1, n2 | g.g

**Phần 2. Trình bày**

[[so-do:n1]]
Vì $E$ thuộc tia $Dx$ (gt)
nên $\widehat{EDC}=\widehat{CDx}$.
Mà $\widehat{CDx}=\widehat{BAC}$ (gt)
nên $\widehat{BAC}=\widehat{EDC}$.
[[so-do:n2]]
Vì $D$ thuộc cạnh $BC$ và $E$ thuộc cạnh $AC$ (gt)
nên $\widehat{DCE}$ và $\widehat{ACB}$ là cùng một góc.
Do đó $\widehat{ACB}=\widehat{DCE}$ (góc $C$ chung).
[[so-do:n3]]
Xét $\triangle ABC$ và $\triangle DEC$ có:
$\widehat{BAC}=\widehat{EDC}$ (cmt)
$\widehat{ACB}=\widehat{DCE}$ (cmt)
Do đó $\triangle ABC\backsim\triangle DEC$ (g.g).
**hinh_lg:** VHB2-237.png
#### y b
**loai_cau:** tu_luan
**cau_hoi:** Chứng minh rằng $DE=DB$.
**da_biet:** $\triangle ABC\backsim\triangle DEC$ (đỉnh tương ứng $A\leftrightarrow D$, $B\leftrightarrow E$, $C\leftrightarrow C$).
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Từ hai tam giác đồng dạng lập tỉ số $\dfrac{DE}{DC}$ bằng $\dfrac{AB}{AC}$; tính chất đường phân giác cho $\dfrac{DB}{DC}$ cũng bằng $\dfrac{AB}{AC}$, nên $DE=DB$.

- n1 | - | $\dfrac{DE}{DC}=\dfrac{AB}{AC}$ | gt | hai cạnh tương ứng của hai tam giác đồng dạng
- n2 | - | $\dfrac{DB}{DC}=\dfrac{AB}{AC}$ | gt | tính chất đường phân giác $AD$
- n3 | - | $\dfrac{DE}{DC}=\dfrac{DB}{DC}$ | n1, n2 | cùng bằng $\dfrac{AB}{AC}$
- n4 | - | $DE=DB$ | n3 | hai phân số cùng mẫu bằng nhau

**Phần 2. Trình bày**

[[so-do:n1]]
Vì $\triangle ABC\backsim\triangle DEC$ (đã biết)
nên $\dfrac{AB}{DE}=\dfrac{AC}{DC}$ (hai cạnh tương ứng tỉ lệ),
suy ra $\dfrac{DE}{DC}=\dfrac{AB}{AC}$.
[[so-do:n2]]
Vì $AD$ là đường phân giác của $\triangle ABC$ (gt)
nên $\dfrac{DB}{DC}=\dfrac{AB}{AC}$ (tính chất đường phân giác).
[[so-do:n3]]
Từ hai kết quả trên ta có $\dfrac{DE}{DC}=\dfrac{DB}{DC}$.
[[so-do:n4]]
Suy ra $DE=DB$.
**hinh_lg:** VHB2-237.png
**nghi_van:** Sách ghi tỉ số $\dfrac{DB}{DC}=\dfrac{DE}{DC}$ rồi bỏ bước đưa $\dfrac{DE}{DC}$ về $\dfrac{AB}{AC}$; kho viết đủ. Đã kiểm số $DE=DB$ trên nhiều bộ toạ độ.
