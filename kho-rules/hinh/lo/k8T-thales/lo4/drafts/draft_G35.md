### VHB2-274 → HH00164
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §18 BT274@p99 (giải p218–219) · tầng nâng cao
**sach:** Sách tính $S_{AIE}$ và $S_{DHF}$ bằng hai cặp tam giác đồng dạng rồi lấy $S_{ADF}$ trừ đi hai phần; kho đi theo hướng sách, viết đủ phần chứng minh $AF\perp BE$ và vị trí các điểm trên $AF$.
**cong_cu:** tam giác bằng nhau c.g.c · đồng dạng g.g · tỉ số diện tích hai tam giác đồng dạng · tỉ số hai đường cao tương ứng · Pythagore
**loai:** don
**loai_cau:** tra_loi_ngan
**dap_an:** 7/15
**noi_dung:**
Cho hình vuông $ABCD$ có độ dài cạnh bằng $2$ cm. Gọi $E$, $F$ theo thứ tự là trung điểm của $AD$, $DC$. Gọi $I$, $H$ theo thứ tự là giao điểm của $AF$ với $BE$, $BD$.
Tính diện tích tứ giác $EIHD$.
**loi_giai:**
**Phần 1. Hướng dẫn**
**Mấu chốt:** Tứ giác $EIHD$ là phần còn lại của $\triangle ADF$ sau khi bỏ hai tam giác nhỏ $AIE$ và $DHF$; mỗi tam giác nhỏ đồng dạng với một tam giác có diện tích biết ngay, nên diện tích của nó suy ra từ tỉ số đồng dạng.
**Bước 1.** Chứng minh $AF\perp BE$ bằng hai tam giác vuông bằng nhau $ABE$ và $DAF$, để $\triangle AIE$ có góc vuông tại $I$ giống $\triangle ADF$ có góc vuông tại $D$.
**Bước 2.** So sánh $\triangle AIE$ với $\triangle ADF$ (chung góc $A$, cùng có một góc vuông): tỉ số đồng dạng là $\dfrac{AE}{AF}$ và tỉ số diện tích bằng bình phương tỉ số đó.
**Bước 3.** Vì $DF\parallel AB$ nên $\triangle DHF$ đồng dạng với $\triangle BHA$; tỉ số đồng dạng bằng tỉ số hai đường cao tương ứng, từ đó tính đường cao hạ từ $H$ của $\triangle DHF$.
**Bước 4.** Kiểm tra thứ tự các điểm $A$, $I$, $H$, $F$ trên $AF$ rồi lấy diện tích $\triangle ADF$ trừ hai phần vừa tính.
**Chú ý:** phép trừ diện tích chỉ đúng khi hai tam giác $AIE$ và $DHF$ không chồng lên nhau, tức là $I$ nằm giữa $A$ và $H$.

**Phần 2. Trình bày**
Xét $\triangle ABE$ và $\triangle DAF$ có:
$AB=DA$ (cạnh hình vuông)
$\widehat{BAE}=\widehat{ADF}=90^\circ$ (gt)
$AE=DF=1$ cm ($E$, $F$ là trung điểm của $AD$, $DC$ và $AD=DC=2$ cm)
Do đó $\triangle ABE=\triangle DAF$ (c.g.c).
Suy ra $\widehat{ABE}=\widehat{DAF}$ (hai góc tương ứng).
Xét $\triangle ABI$ có $\widehat{BAI}+\widehat{ABI}=\widehat{BAF}+\widehat{DAF}=\widehat{BAD}=90^\circ$.
Suy ra $\widehat{AIB}=90^\circ$ (tổng ba góc của tam giác).
Vậy $AF\perp BE$ tại $I$, nên $\widehat{AIE}=90^\circ$ (hai góc kề bù).
Xét $\triangle AIE$ và $\triangle ADF$ có:
$\widehat{AIE}=\widehat{ADF}=90^\circ$ (cmt)
$\widehat{EAI}=\widehat{DAF}$ ($E\in AD$, $I\in AF$, chung góc $A$)
Do đó $\triangle AIE\backsim\triangle ADF$ (g.g) với tỉ số đồng dạng $k_1=\dfrac{AE}{AF}$.
Xét $\triangle ADF$ vuông tại $D$ có $AF^2=AD^2+DF^2=4+1=5$ (định lí Pythagore).
Suy ra $AF=\sqrt5$ cm và $k_1=\dfrac{1}{\sqrt5}$.
Vậy $\dfrac{S_{AIE}}{S_{ADF}}=k_1^2=\dfrac15$ (tỉ số diện tích hai tam giác đồng dạng bằng bình phương tỉ số đồng dạng).
Mà $S_{ADF}=\dfrac12AD\cdot DF=\dfrac12\cdot2\cdot1=1$ ($\text{cm}^2$)
nên $S_{AIE}=\dfrac15$ ($\text{cm}^2$).
Vì $DF\parallel AB$ nên $\widehat{FDH}=\widehat{ABH}$ (hai góc so le trong).
Lại có $\widehat{DHF}=\widehat{BHA}$ (hai góc đối đỉnh).
Do đó $\triangle DHF\backsim\triangle BHA$ (g.g) với tỉ số đồng dạng $k_2=\dfrac{DF}{BA}=\dfrac12$.
Kẻ $HK\perp DC$ ($K\in DC$), tia $KH$ cắt $AB$ tại $L$.
Vì $DC\parallel AB$ nên $HL\perp AB$ và $HK+HL=KL=AD=2$ cm.
$HK$ và $HL$ là hai đường cao tương ứng của $\triangle DHF$ và $\triangle BHA$
nên $\dfrac{HK}{HL}=k_2=\dfrac12$ (tỉ số hai đường cao tương ứng bằng tỉ số đồng dạng).
Suy ra $HK=\dfrac13KL=\dfrac23$ cm.
Do đó $S_{DHF}=\dfrac12DF\cdot HK=\dfrac12\cdot1\cdot\dfrac23=\dfrac13$ ($\text{cm}^2$).
Từ $\triangle DHF\backsim\triangle BHA$ có $\dfrac{HF}{HA}=\dfrac12$, suy ra $AH=\dfrac23AF$.
Từ $\triangle AIE\backsim\triangle ADF$ có $AI=\dfrac{AD\cdot AE}{AF}$, nên $\dfrac{AI}{AF}=\dfrac{AD\cdot AE}{AF^2}=\dfrac25$.
Vì $\dfrac{AI}{AF}=\dfrac25<\dfrac23=\dfrac{AH}{AF}$ nên các điểm $A$, $I$, $H$, $F$ nằm trên $AF$ theo thứ tự đó.
Do đó $S_{EIHD}=S_{ADF}-S_{AIE}-S_{DHF}=1-\dfrac15-\dfrac13=\dfrac{7}{15}$ ($\text{cm}^2$).
Vậy diện tích tứ giác $EIHD$ bằng $\dfrac{7}{15}$ $\text{cm}^2$.
**hinh:** VHB2-274.png
**hinh_lg:** VHB2-274_lg.png
**nghi_van:**

### VHB2-275 → HH00164
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §18 BT275@p99 (giải p219) · tầng nâng cao
**sach:** Đặt diện tích tam giác nhỏ là $x$, tỉ số đồng dạng $k$ rồi dùng tỉ số diện tích $k^2$, ra $x(k^2-1)=18$ và xét ước của $18$; kho đi theo sách, thêm bước thử lại sự tồn tại tam giác có cạnh $3$ cm.
**cong_cu:** tỉ số diện tích hai tam giác đồng dạng · ước số
**loai:** don
**loai_cau:** tra_loi_ngan
**dap_an:** 6; 24
**noi_dung:**
Cho hai tam giác đồng dạng có tỉ số đồng dạng là một số tự nhiên. Một cạnh của tam giác nhỏ bằng $3$ cm, diện tích của tam giác nhỏ này cũng là một số tự nhiên (đơn vị $\text{cm}^2$).
Tính diện tích của mỗi tam giác, biết hiệu diện tích của chúng bằng $18\ \text{cm}^2$.
**loi_giai:**
**Phần 1. Hướng dẫn**
**Mấu chốt:** tỉ số diện tích hai tam giác đồng dạng bằng bình phương tỉ số đồng dạng nên hiệu hai diện tích là $(k^2-1)$ lần diện tích tam giác nhỏ; vì $k$ và diện tích đều là số tự nhiên nên $k^2-1$ phải là ước của $18$.
**Bước 1.** Đặt ẩn cho diện tích tam giác nhỏ và tỉ số đồng dạng, rồi biểu thị diện tích tam giác lớn qua hai ẩn đó.
**Bước 2.** Lập phương trình từ điều kiện hiệu hai diện tích bằng $18$ và đưa về dạng tích của hai số tự nhiên.
**Bước 3.** Liệt kê các ước dương của $18$, cộng thêm $1$ vào mỗi ước và chọn giá trị là bình phương của một số tự nhiên.
**Bước 4.** Tính diện tích hai tam giác, rồi kiểm tra có tồn tại tam giác có một cạnh $3$ cm và diện tích tìm được hay không.
**Chú ý:** nếu $k=1$ thì hai tam giác bằng nhau và hiệu diện tích bằng $0$, nên phải có $k\ge2$.

**Phần 2. Trình bày**
Gọi $x$ ($\text{cm}^2$) là diện tích của tam giác nhỏ và $k$ là tỉ số đồng dạng ($x$, $k$ là số tự nhiên khác $0$).
Vì hai tam giác đồng dạng với tỉ số $k$
nên tỉ số diện tích của tam giác lớn và tam giác nhỏ bằng $k^2$ (tỉ số diện tích hai tam giác đồng dạng bằng bình phương tỉ số đồng dạng).
Suy ra diện tích tam giác lớn bằng $k^2x$ ($\text{cm}^2$).
Theo đề: $k^2x-x=18$
nên $x(k^2-1)=18$.
Vì $x(k^2-1)=18>0$ nên $k^2-1>0$ và $k^2-1$ là ước dương của $18$.
Các ước dương của $18$ là $1$, $2$, $3$, $6$, $9$, $18$.
Suy ra $k^2$ nhận một trong các giá trị $2$, $3$, $4$, $7$, $10$, $19$.
Trong các số này chỉ có $4$ là bình phương của một số tự nhiên.
Do đó $k^2=4$, tức $k=2$.
Suy ra $x=\dfrac{18}{k^2-1}=\dfrac{18}{3}=6$
và diện tích tam giác lớn bằng $4\cdot6=24$ ($\text{cm}^2$).
Thử lại: tam giác vuông có hai cạnh góc vuông $3$ cm và $4$ cm có một cạnh $3$ cm và diện tích $6\ \text{cm}^2$.
Tam giác đồng dạng với nó theo tỉ số $2$ có diện tích $24\ \text{cm}^2$ và $24-6=18$.
Vậy diện tích của hai tam giác là $6\ \text{cm}^2$ và $24\ \text{cm}^2$.
**hinh:** VHB2-275.png
**nghi_van:**

### VHB2-276 → HH00164
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §18 BT276*@p99 (giải p219) · tầng nâng cao
**sach:** Dựng tam giác đều $BCF$ cùng phía với $A$, lấy $G$ trên $FB$ với $FG=AB$ để ghép $\triangle ABC$, $\triangle ACG$, $\triangle GFC$ thành $\triangle BCF$; $\triangle ECD\backsim\triangle ACG$ tỉ số $\dfrac12$. Kho đi theo sách, thêm chứng minh vị trí các điểm $B$, $A$, $G$, $F$ trên một đường thẳng.
**cong_cu:** dựng tam giác đều phụ · tam giác bằng nhau c.g.c · đồng dạng c.g.c · tỉ số diện tích hai tam giác đồng dạng · Pythagore
**loai:** don
**loai_cau:** tra_loi_ngan
**dap_an:** $\sqrt3$
**noi_dung:**
Tam giác $ABC$ có $\widehat B=60^\circ$, $\widehat C=20^\circ$, $BC=4$ cm. Gọi $D$ là trung điểm của $AC$. Trên cạnh $CB$ lấy điểm $E$ sao cho $CE=CD$.
Tính tổng diện tích các tam giác $ECD$ và $ABD$.
**loi_giai:**
**Phần 1. Hướng dẫn**
**Mấu chốt:** khi có góc $60^\circ$ ta nghĩ đến tam giác đều: dựng $\triangle BCF$ đều để ghép $\triangle ABC$, tam giác cân $ACG$ và $\triangle GFC$ thành $\triangle BCF$ có diện tích tính được; $\triangle ECD$ đồng dạng với tam giác cân $ACG$ theo tỉ số $\dfrac12$.
**Bước 1.** Dựng tam giác đều $BCF$ ($F$ cùng phía với $A$), thấy $A$ nằm trên cạnh $BF$ vì $\widehat{ABC}=60^\circ$ như góc của tam giác đều.
**Bước 2.** Lấy $G$ trên $BF$ sao cho $FG=AB$; hai tam giác $ABC$ và $GFC$ bằng nhau, từ đó tính được góc ở đỉnh của tam giác cân $ACG$.
**Bước 3.** So sánh $\triangle ECD$ với $\triangle ACG$ (cùng góc ở đỉnh, hai cạnh kề tỉ lệ) để suy ra diện tích $\triangle ECD$ bằng một phần tư diện tích $\triangle ACG$.
**Bước 4.** Biểu thị diện tích $\triangle ABD$ qua diện tích $\triangle ABC$, rồi gom cả hai diện tích về một phần tư diện tích tam giác đều $BCF$.
**Chú ý:** phải chứng minh $A$, $G$ nằm trong đoạn $BF$ đúng thứ tự $B$, $A$, $G$, $F$ thì ba tam giác mới ghép khít thành $\triangle BCF$.

**Phần 2. Trình bày**
Dựng tam giác đều $BCF$ sao cho $F$ và $A$ nằm cùng phía đối với $BC$.
Vì $\widehat{FBC}=60^\circ=\widehat{ABC}$ nên $A$ thuộc tia $BF$.
Gọi $P$ là trung điểm của $BF$.
Trong tam giác đều $BCF$, $CP$ là đường phân giác của $\widehat{BCF}$
nên $\widehat{BCP}=30^\circ$.
Vì $\widehat{BCA}=20^\circ<30^\circ=\widehat{BCP}$ nên $A$ nằm giữa $B$ và $P$.
Suy ra $AB<BP=\dfrac12BF$, do đó $AB<AF$.
Lấy $G$ trên đoạn $AF$ sao cho $FG=AB$.
Khi đó $B$, $A$, $G$, $F$ nằm trên $BF$ theo thứ tự đó.
Xét $\triangle ABC$ và $\triangle GFC$ có:
$AB=GF$ (cách lấy $G$)
$\widehat{ABC}=\widehat{GFC}=60^\circ$ ($G\in FB$ và $\triangle BCF$ đều)
$BC=FC$ ($\triangle BCF$ đều)
Do đó $\triangle ABC=\triangle GFC$ (c.g.c).
Suy ra $CA=CG$, $\widehat{GCF}=\widehat{ACB}=20^\circ$ và $S_{GFC}=S_{ABC}$.
Các tia $CB$, $CA$, $CG$, $CF$ nằm theo thứ tự đó nên $\widehat{ACG}=\widehat{BCF}-\widehat{BCA}-\widehat{GCF}=60^\circ-20^\circ-20^\circ=20^\circ$.
Xét $\triangle CED$ và $\triangle CAG$ có:
$\dfrac{CE}{CA}=\dfrac{CD}{CA}=\dfrac12$ ($CE=CD$, $D$ là trung điểm của $AC$)
$\dfrac{CD}{CG}=\dfrac{CD}{CA}=\dfrac12$ ($CG=CA$)
$\widehat{ECD}=\widehat{ACB}=20^\circ=\widehat{ACG}$
Do đó $\triangle CED\backsim\triangle CAG$ (c.g.c) với tỉ số đồng dạng $\dfrac12$.
Suy ra $S_{ECD}=\left(\dfrac12\right)^2S_{ACG}=\dfrac14S_{ACG}$ (tỉ số diện tích hai tam giác đồng dạng bằng bình phương tỉ số đồng dạng).
Kẻ $BQ\perp AC$ ($Q$ thuộc đường thẳng $AC$).
Vì $D$ là trung điểm của $AC$ nên $AD=\dfrac12AC$.
Do đó $S_{ABD}=\dfrac12AD\cdot BQ=\dfrac12\cdot\dfrac12AC\cdot BQ=\dfrac12S_{ABC}$.
Suy ra $S_{ABD}=\dfrac14\left(S_{ABC}+S_{GFC}\right)$ (vì $S_{GFC}=S_{ABC}$).
Cộng hai kết quả:
$S_{ECD}+S_{ABD}=\dfrac14\left(S_{ACG}+S_{ABC}+S_{GFC}\right)$.
Ba tam giác $ABC$, $ACG$, $GFC$ ghép thành $\triangle BCF$ (vì $B$, $A$, $G$, $F$ thẳng hàng theo thứ tự đó)
nên $S_{ACG}+S_{ABC}+S_{GFC}=S_{BCF}$.
Xét $\triangle BCF$ đều cạnh $4$ cm có $CP\perp BF$, $BP=2$ cm.
Suy ra $CP=\sqrt{4^2-2^2}=2\sqrt3$ cm (định lí Pythagore).
Do đó $S_{BCF}=\dfrac12\cdot BF\cdot CP=\dfrac12\cdot4\cdot2\sqrt3=4\sqrt3$ ($\text{cm}^2$).
Vậy $S_{ECD}+S_{ABD}=\dfrac14\cdot4\sqrt3=\sqrt3$ ($\text{cm}^2$).
**hinh:** VHB2-276.png
**hinh_lg:** VHB2-276_lg.png
**nghi_van:** Một bước ($S_{ABD}=\dfrac12S_{ABC}$ vì trung tuyến chia đôi diện tích) dùng chung đường cao; xếp HH00164 vì mấu chốt là dựng tam giác đều, tam giác bằng nhau và đồng dạng với tỉ số diện tích $k^2$. Nếu trưởng khối coi bước trung tuyến là "phương pháp diện tích" thì chuyển về HH00166. Đã kiểm số: 4 cỡ cạnh $BC$ cho tổng $=\dfrac{BC^2\sqrt3}{16}$.

### VHB2-277 → HH00163
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §18 BT277*@p99 (giải p219–220) · tầng nâng cao
**sach:** Tính chất phân giác $\dfrac{AI}{IE}=\dfrac{AB}{BE}$, rồi $\triangle AEB\backsim\triangle BEH$ và dùng tỉ số diện tích để ra $\left(\dfrac{AE}{BE}\right)^2=8$. Kho thay phần diện tích bằng tỉ lệ thức của hai tam giác vuông đồng dạng ($BE^2=AE\cdot HE$) nên bài thuộc đồng dạng tam giác vuông.
**cong_cu:** tam giác vuông đồng dạng g.g · tính chất đường phân giác · Pythagore
**loai:** don
**loai_cau:** tra_loi_ngan
**dap_an:** 3:1
**noi_dung:**
Cho tam giác $ABC$ cân tại $A$, trực tâm $H$ chia đường cao $AE$ theo tỉ số $7:1$.
Giao điểm $I$ các đường phân giác của tam giác chia $AE$ theo tỉ số nào?
**loi_giai:**
**Phần 1. Hướng dẫn**
**Mấu chốt:** $I$ nằm trên $AE$ và $BI$ là phân giác của $\triangle ABE$ nên $\dfrac{AI}{IE}=\dfrac{AB}{BE}$; tỉ số $\dfrac{AB}{BE}$ lấy từ điều kiện của trực tâm nhờ cặp tam giác vuông đồng dạng $\triangle AEB$ và $\triangle BEH$.
**Bước 1.** Nhận ra $AE$ là đường cao, đồng thời là phân giác của tam giác cân, nên $H$ và $I$ cùng nằm trên $AE$; tỉ số $7:1$ cho biết $AE$ gấp mấy lần $HE$.
**Bước 2.** Chứng minh $\triangle AEB\backsim\triangle BEH$ bằng hai góc nhọn bằng nhau (cùng phụ với góc ở đáy, nhờ $BH\perp AC$), rồi rút ra $BE^2=AE\cdot HE$.
**Bước 3.** Dùng định lí Pythagore trong $\triangle AEB$ để đưa tỉ số $\dfrac{AB}{BE}$ về tỉ số $\dfrac{AE}{HE}$.
**Bước 4.** Áp dụng tính chất đường phân giác $BI$ của $\triangle ABE$ để suy ra tỉ số $\dfrac{AI}{IE}$.
**Chú ý:** tỉ số $7:1$ được hiểu theo thứ tự từ $A$, tức $AH:HE=7:1$.

**Phần 2. Trình bày**
Vì $\triangle ABC$ cân tại $A$ có $AE$ là đường cao (gt)
nên $AE$ cũng là đường phân giác của $\widehat{BAC}$.
Do đó giao điểm $I$ của các đường phân giác nằm trên $AE$.
Trực tâm $H$ cũng nằm trên đường cao $AE$ (gt).
Theo đề, $AH:HE=7:1$ (tỉ số tính từ $A$)
nên $AE=AH+HE=8HE$, tức $\dfrac{AE}{HE}=8$.
Gọi $K$ là giao điểm của $BH$ và $AC$.
Vì $H$ là trực tâm nên $BK\perp AC$.
Xét $\triangle BKC$ vuông tại $K$ có $\widehat{EBH}=\widehat{KBC}=90^\circ-\widehat{ACB}$.
Xét $\triangle AEB$ vuông tại $E$ có $\widehat{EAB}=90^\circ-\widehat{ABC}$.
Mà $\widehat{ABC}=\widehat{ACB}$ ($\triangle ABC$ cân tại $A$)
nên $\widehat{EAB}=\widehat{EBH}$.
Xét $\triangle AEB$ và $\triangle BEH$ có:
$\widehat{AEB}=\widehat{BEH}=90^\circ$ ($AE\perp BC$)
$\widehat{EAB}=\widehat{EBH}$ (cmt)
Do đó $\triangle AEB\backsim\triangle BEH$ (g.g).
Suy ra $\dfrac{AE}{BE}=\dfrac{BE}{HE}$, tức $BE^2=AE\cdot HE$.
Vậy $\dfrac{AE^2}{BE^2}=\dfrac{AE^2}{AE\cdot HE}=\dfrac{AE}{HE}=8$.
Xét $\triangle AEB$ vuông tại $E$ có $AB^2=AE^2+BE^2$ (định lí Pythagore)
nên $\dfrac{AB^2}{BE^2}=\dfrac{AE^2}{BE^2}+1=8+1=9$.
Suy ra $\dfrac{AB}{BE}=3$.
Xét $\triangle ABE$ có $BI$ là đường phân giác của $\widehat{ABE}$ ($I\in AE$)
nên $\dfrac{AI}{IE}=\dfrac{AB}{BE}=3$ (tính chất đường phân giác).
Vậy $I$ chia $AE$ theo tỉ số $AI:IE=3:1$.
**hinh:** VHB2-277.png
**hinh_lg:** VHB2-277_lg.png
**nghi_van:** Đề không nói chiều của tỉ số $7:1$; kho theo sách ($AH:HE=7:1$ kể từ $A$, ứng với $AE=8HE$). Nếu đọc ngược ($HE:AH=7:1$) thì tam giác cũng tồn tại và đáp số khác. Đã kiểm số (60 bộ cỡ khác nhau): $\dfrac{AI}{IE}=3$ và $BE^2=AE\cdot HE$.

### VHB2-278 → HH00164
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §18 BT278*@p99–100 (giải p220) · tầng nâng cao
**sach:** Sách chứng minh $KG\parallel BC$, $CN=\dfrac35CK$, $CP=\dfrac35CI$ rồi $NP\parallel IK$, $NP=\dfrac15AB$ và "chứng minh tương tự" cho hai cạnh còn lại; kho viết đủ ba cặp tam giác đồng dạng và ba lần Thalès đảo, rồi ý b dùng tam giác đồng dạng c.c.c với tỉ số $\dfrac15$.
**cong_cu:** định lí Thalès đảo và hệ quả · đồng dạng g.g · đồng dạng c.c.c · tỉ số diện tích hai tam giác đồng dạng
**loai:** nhieu_y
**loi_dan:**
Cho tam giác $ABC$. Trên cạnh $AB$ lấy các điểm $I$ và $K$ sao cho $AI=IK=KB$, trên cạnh $BC$ lấy các điểm $D$ và $E$ sao cho $BD=DE=EC$, trên cạnh $AC$ lấy các điểm $F$ và $G$ sao cho $AF=FG=GC$. Gọi $M$ là giao điểm của $AD$ và $BF$, $N$ là giao điểm của $BG$ và $CK$, $P$ là giao điểm của $AE$ và $CI$.
**hinh:** VHB2-278.png
#### y a
**loai_cau:** tu_luan
**cau_hoi:** Chứng minh rằng các cạnh của tam giác $MNP$ song song với các cạnh của tam giác $ABC$.
**da_biet:**
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Mỗi đỉnh $M$, $N$, $P$ chia hai đường cắt nhau theo tỉ số $\dfrac35$; để thấy điều đó, kẻ ba đoạn song song $KG\parallel BC$, $EI\parallel CA$, $DF\parallel AB$ (mỗi đoạn cắt hai cạnh theo tỉ số $\dfrac23$) tạo các cặp tam giác đồng dạng, rồi dùng định lí Thalès đảo cho ba tam giác $CKI$, $AED$, $BFG$.

- n1 | - | $KG\parallel BC$ và $KG=\dfrac23BC$ | gt | $\dfrac{AK}{AB}=\dfrac{AG}{AC}=\dfrac23$, định lí Thalès đảo và hệ quả
- n2 | - | $EI\parallel CA$ và $EI=\dfrac23CA$ | gt | $\dfrac{BE}{BC}=\dfrac{BI}{BA}=\dfrac23$, định lí Thalès đảo và hệ quả
- n3 | - | $DF\parallel AB$ và $DF=\dfrac23AB$ | gt | $\dfrac{CD}{CB}=\dfrac{CF}{CA}=\dfrac23$, định lí Thalès đảo và hệ quả
- n4 | - | $CN=\dfrac35CK$ và $BN=\dfrac35BG$ | n1 | $\triangle NKG\backsim\triangle NCB$ (g.g) vì $KG\parallel BC$
- n5 | - | $CP=\dfrac35CI$ và $AP=\dfrac35AE$ | n2 | $\triangle PIE\backsim\triangle PCA$ (g.g) vì $EI\parallel CA$
- n6 | - | $AM=\dfrac35AD$ và $BM=\dfrac35BF$ | n3 | $\triangle MDF\backsim\triangle MAB$ (g.g) vì $DF\parallel AB$
- n7 | - | $NP\parallel AB$ và $NP=\dfrac15AB$ | n4, n5, gt | định lí Thalès đảo cho $\triangle CKI$ với $IK$ nằm trên $AB$
- n8 | - | $PM\parallel BC$ và $PM=\dfrac15BC$ | n5, n6, gt | định lí Thalès đảo cho $\triangle AED$ với $DE$ nằm trên $BC$
- n9 | - | $MN\parallel AC$ và $MN=\dfrac15AC$ | n4, n6, gt | định lí Thalès đảo cho $\triangle BFG$ với $FG$ nằm trên $AC$

**Phần 2. Trình bày**

[[so-do:n1]]
Xét $\triangle ABC$ có $K\in AB$, $G\in AC$
$AK=AI+IK=\dfrac23AB$ (gt)
$AG=AF+FG=\dfrac23AC$ (gt)
nên $\dfrac{AK}{AB}=\dfrac{AG}{AC}=\dfrac23$.
Do đó $KG\parallel BC$ (định lí Thalès đảo)
và $\dfrac{KG}{BC}=\dfrac{AK}{AB}=\dfrac23$ (hệ quả của định lí Thalès).
Vậy $KG=\dfrac23BC$.
[[so-do:n2]]
Xét $\triangle ABC$ có $E\in BC$, $I\in AB$
$BE=BD+DE=\dfrac23BC$ (gt)
$BI=BK+KI=\dfrac23BA$ (gt)
nên $\dfrac{BE}{BC}=\dfrac{BI}{BA}=\dfrac23$.
Do đó $EI\parallel CA$ (định lí Thalès đảo)
và $\dfrac{EI}{CA}=\dfrac{BE}{BC}=\dfrac23$ (hệ quả của định lí Thalès).
Vậy $EI=\dfrac23CA$.
[[so-do:n3]]
Xét $\triangle ABC$ có $D\in BC$, $F\in CA$
$CD=CE+ED=\dfrac23CB$ (gt)
$CF=CG+GF=\dfrac23CA$ (gt)
nên $\dfrac{CD}{CB}=\dfrac{CF}{CA}=\dfrac23$.
Do đó $DF\parallel AB$ (định lí Thalès đảo)
và $\dfrac{DF}{AB}=\dfrac{CD}{CB}=\dfrac23$ (hệ quả của định lí Thalès).
Vậy $DF=\dfrac23AB$.
[[so-do:n4]]
Hai đoạn $CK$ và $BG$ cắt nhau tại $N$ nên $N$ nằm giữa $C$ và $K$, giữa $B$ và $G$.
Xét $\triangle NKG$ và $\triangle NCB$ có:
$\widehat{NKG}=\widehat{NCB}$ (hai góc so le trong, $KG\parallel BC$)
$\widehat{KNG}=\widehat{CNB}$ (hai góc đối đỉnh)
Do đó $\triangle NKG\backsim\triangle NCB$ (g.g).
Suy ra $\dfrac{NK}{NC}=\dfrac{NG}{NB}=\dfrac{KG}{CB}=\dfrac23$.
Vì $N$ nằm giữa $C$ và $K$ nên $CK=CN+NK=\dfrac53CN$,
suy ra $CN=\dfrac35CK$.
Tương tự, $N$ nằm giữa $B$ và $G$ nên $BG=\dfrac53BN$,
suy ra $BN=\dfrac35BG$.
[[so-do:n5]]
Hai đoạn $CI$ và $AE$ cắt nhau tại $P$ nên $P$ nằm giữa $C$ và $I$, giữa $A$ và $E$.
Xét $\triangle PIE$ và $\triangle PCA$ có:
$\widehat{PIE}=\widehat{PCA}$ (hai góc so le trong, $EI\parallel CA$)
$\widehat{IPE}=\widehat{CPA}$ (hai góc đối đỉnh)
Do đó $\triangle PIE\backsim\triangle PCA$ (g.g).
Suy ra $\dfrac{PI}{PC}=\dfrac{PE}{PA}=\dfrac{IE}{CA}=\dfrac23$.
Vì $P$ nằm giữa $C$ và $I$ nên $CI=CP+PI=\dfrac53CP$,
suy ra $CP=\dfrac35CI$.
Tương tự, $P$ nằm giữa $A$ và $E$ nên $AE=\dfrac53AP$,
suy ra $AP=\dfrac35AE$.
[[so-do:n6]]
Hai đoạn $AD$ và $BF$ cắt nhau tại $M$ nên $M$ nằm giữa $A$ và $D$, giữa $B$ và $F$.
Xét $\triangle MDF$ và $\triangle MAB$ có:
$\widehat{MDF}=\widehat{MAB}$ (hai góc so le trong, $DF\parallel AB$)
$\widehat{DMF}=\widehat{AMB}$ (hai góc đối đỉnh)
Do đó $\triangle MDF\backsim\triangle MAB$ (g.g).
Suy ra $\dfrac{MD}{MA}=\dfrac{MF}{MB}=\dfrac{DF}{AB}=\dfrac23$.
Vì $M$ nằm giữa $A$ và $D$ nên $AD=AM+MD=\dfrac53AM$,
suy ra $AM=\dfrac35AD$.
Tương tự, $M$ nằm giữa $B$ và $F$ nên $BF=\dfrac53BM$,
suy ra $BM=\dfrac35BF$.
[[so-do:n7]]
Xét $\triangle CKI$ có $N\in CK$, $P\in CI$
$\dfrac{CN}{CK}=\dfrac{CP}{CI}=\dfrac35$ (cmt)
nên $NP\parallel KI$ (định lí Thalès đảo)
và $\dfrac{NP}{KI}=\dfrac{CN}{CK}=\dfrac35$ (hệ quả của định lí Thalès).
Mà $KI=\dfrac13AB$ (gt) và $K$, $I$ thuộc $AB$
nên $NP\parallel AB$ và $NP=\dfrac35\cdot\dfrac13AB=\dfrac15AB$.
[[so-do:n8]]
Xét $\triangle AED$ có $M\in AD$, $P\in AE$
$\dfrac{AM}{AD}=\dfrac{AP}{AE}=\dfrac35$ (cmt)
nên $MP\parallel DE$ (định lí Thalès đảo)
và $\dfrac{MP}{DE}=\dfrac{AM}{AD}=\dfrac35$ (hệ quả của định lí Thalès).
Mà $DE=\dfrac13BC$ (gt) và $D$, $E$ thuộc $BC$
nên $PM\parallel BC$ và $PM=\dfrac35\cdot\dfrac13BC=\dfrac15BC$.
[[so-do:n9]]
Xét $\triangle BFG$ có $M\in BF$, $N\in BG$
$\dfrac{BM}{BF}=\dfrac{BN}{BG}=\dfrac35$ (cmt)
nên $MN\parallel FG$ (định lí Thalès đảo)
và $\dfrac{MN}{FG}=\dfrac{BM}{BF}=\dfrac35$ (hệ quả của định lí Thalès).
Mà $FG=\dfrac13AC$ (gt) và $F$, $G$ thuộc $AC$
nên $MN\parallel AC$ và $MN=\dfrac35\cdot\dfrac13AC=\dfrac15AC$.
Vậy $NP\parallel AB$, $PM\parallel BC$, $MN\parallel AC$.
**hinh_lg:** VHB2-278_a_lg.png
#### y b
**loai_cau:** tu_luan
**cau_hoi:** Tính diện tích tam giác $MNP$ theo diện tích tam giác $ABC$.
**da_biet:** Biết $NP\parallel AB$ và $NP=\dfrac15AB$, $PM\parallel BC$ và $PM=\dfrac15BC$, $MN\parallel AC$ và $MN=\dfrac15AC$ (ý a).
**loi_giai:**
**Phần 1. Hướng dẫn**
**Mấu chốt:** ba cạnh của $\triangle MNP$ đều bằng $\dfrac15$ cạnh tương ứng của $\triangle ABC$ nên hai tam giác đồng dạng (c.c.c) với tỉ số $\dfrac15$; tỉ số diện tích bằng bình phương tỉ số đồng dạng.
**Bước 1.** Ghép các cạnh tương ứng của hai tam giác: $NP$ ứng với $AB$, $PM$ ứng với $BC$, $MN$ ứng với $CA$, rồi lập ba tỉ số.
**Bước 2.** Kết luận hai tam giác đồng dạng theo trường hợp ba cạnh tỉ lệ, viết đúng thứ tự đỉnh tương ứng.
**Bước 3.** Áp dụng tỉ số diện tích hai tam giác đồng dạng để biểu thị $S_{MNP}$ qua $S_{ABC}$.
**Chú ý:** hai tam giác có các cạnh song song từng đôi nhưng nằm ngược hướng nhau; vẫn đồng dạng, nhưng phải viết $\triangle NPM\backsim\triangle ABC$ đúng thứ tự đỉnh.

**Phần 2. Trình bày**
Xét $\triangle NPM$ và $\triangle ABC$ có:
$\dfrac{NP}{AB}=\dfrac15$ (đã biết)
$\dfrac{PM}{BC}=\dfrac15$ (đã biết)
$\dfrac{MN}{CA}=\dfrac15$ (đã biết)
Do đó $\triangle NPM\backsim\triangle ABC$ (c.c.c) với tỉ số đồng dạng $k=\dfrac15$.
Suy ra $\dfrac{S_{MNP}}{S_{ABC}}=k^2=\dfrac1{25}$ (tỉ số diện tích hai tam giác đồng dạng bằng bình phương tỉ số đồng dạng).
Vậy $S_{MNP}=\dfrac1{25}S_{ABC}$.
**hinh_lg:** VHB2-278_b_lg.png
**nghi_van:** Sách chỉ ghi "chứng minh tương tự" cho hai cạnh $PM$, $MN$; kho viết đủ ba cặp tam giác đồng dạng. Ý a của sách chỉ hỏi song song; kho chứng minh luôn $NP=\dfrac15AB$ (và hai cạnh kia) vì ý b cần đến. Đã kiểm số (80 tam giác khác nhau): các tỉ số $\dfrac23$, $\dfrac35$, $\dfrac15$ và $S_{MNP}=\dfrac1{25}S_{ABC}$.

### VHB2-279 → HH00163
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §18 BT279*@p100 (giải p220–221) · tầng nâng cao
**sach:** Kẻ $EN\parallel BC$, chứng minh $\triangle BDG$ cân nên $N$ là trung điểm $BD$, tính $\triangle ANE$ rồi dùng đồng dạng với $\triangle ABC$. Kho đi theo hướng đó nhưng tính $AN$ bằng hệ thức lượng trong tam giác vuông $ANE$ (sách dùng nhầm $EN=2EM$ chỉ đúng với tam giác vuông cân), ra đáp số khác sách.
**cong_cu:** tam giác bằng nhau g.c.g · đường qua trung điểm song song cạnh · hệ thức lượng trong tam giác vuông · đồng dạng g.g
**loai:** don
**loai_cau:** tra_loi_ngan
**dap_an:** $900\sqrt2$
**noi_dung:**
Cho tam giác $ABC$ vuông tại $A$, đường cao $AH$ và đường phân giác $BE$. Đường vuông góc với $BE$ tại $E$ cắt cạnh $BC$ ở $G$, cắt tia đối của tia $AB$ ở $D$. Kẻ $EF$ vuông góc với $BC$. Cho biết $AD=15$ cm, $HF=20$ cm, tính diện tích tam giác $ABC$.
**loi_giai:**
**Phần 1. Hướng dẫn**
**Mấu chốt:** kẻ qua $E$ đường thẳng song song với $BC$ để gom các dữ kiện vào tam giác vuông $ANE$ ($N$ thuộc $AB$): $AD$ thành $ND-AN$, $HF$ thành $EM$, rồi lập phương trình bằng hệ thức lượng trong $\triangle ANE$; cuối cùng dùng $\triangle ANE\backsim\triangle ABC$.
**Bước 1.** Chứng minh $\triangle BDG$ cân tại $B$ với $E$ là trung điểm $DG$, nhờ đó $N$ là trung điểm của $BD$ và $NE=ND$.
**Bước 2.** Gọi $M$ là giao điểm của $EN$ với $AH$; chứng minh $MEFH$ là hình bình hành để đổi $HF$ thành $EM$.
**Bước 3.** Đặt $AN=x$, biểu thị $ND$, $NE$, $NM$ qua $x$ rồi lập phương trình từ hệ thức $AN^2=NM\cdot NE$ trong tam giác vuông $ANE$.
**Bước 4.** Tính $AB$, $AE$; dùng $\triangle ANE\backsim\triangle ABC$ để tìm $AC$, rồi tính diện tích.
**Chú ý:** $M$ là trung điểm của $NE$ chỉ khi $AN=AE$; ở đây $AN\ne AE$ nên không được viết $EN=2EM$, phải dùng hệ thức lượng để tìm $AN$.

**Phần 2. Trình bày**
Xét $\triangle BDE$ và $\triangle BGE$ có:
$\widehat{DBE}=\widehat{GBE}$ ($BE$ là phân giác, $D$ thuộc tia $BA$, $G$ thuộc $BC$)
$BE$ chung
$\widehat{BED}=\widehat{BEG}=90^\circ$ (gt)
Do đó $\triangle BDE=\triangle BGE$ (g.c.g).
Suy ra $BD=BG$ và $ED=EG$ (hai cạnh tương ứng).
Vậy $E$ là trung điểm của $DG$.
Qua $E$ kẻ đường thẳng song song với $BC$, cắt $AB$ tại $N$ và cắt $AH$ tại $M$.
Vì $E$ nằm trên cạnh $AC$ nên $N$ nằm trên cạnh $AB$.
Xét $\triangle BDG$ có $E$ là trung điểm của $DG$ và $EN\parallel BG$
nên $N$ là trung điểm của $BD$ và $NE=\dfrac12BG$.
Suy ra $ND=NB$ và $NE=\dfrac12BG=\dfrac12BD=ND$.
Vì $D$ thuộc tia đối của tia $AB$ nên $D$, $A$, $N$, $B$ nằm trên một đường thẳng theo thứ tự đó.
Đặt $AN=x$ (cm, $x>0$).
Khi đó $ND=DA+AN=15+x$ và $NE=ND=15+x$.
Vì $AH\perp BC$ và $EN\parallel BC$ nên $AM\perp NE$ tại $M$.
Xét $\triangle ANE$ vuông tại $A$ có đường cao $AM$
nên $M$ nằm giữa $N$ và $E$, và $AN^2=NM\cdot NE$ (hệ thức lượng trong tam giác vuông).
Xét tứ giác $MEFH$ có:
$ME\parallel HF$ (cùng song song với $BC$)
$MH\parallel EF$ (cùng vuông góc với $BC$)
Do đó $MEFH$ là hình bình hành (dấu hiệu nhận biết).
Suy ra $ME=HF=20$ cm.
Vậy $NM=NE-ME=15+x-20=x-5$.
Thay vào hệ thức lượng: $x^2=(x-5)(x+15)$
$\Leftrightarrow x^2=x^2+10x-75$
$\Leftrightarrow x=7{,}5$.
Do đó $AN=7{,}5$ cm, $NE=ND=NB=22{,}5$ cm
và $AB=AN+NB=7{,}5+22{,}5=30$ cm.
Trong $\triangle ANE$ vuông tại $A$ có $AE^2=EM\cdot EN=20\cdot22{,}5=450$ (hệ thức lượng trong tam giác vuông)
nên $AE=15\sqrt2$ cm.
Vì $EN\parallel BC$ nên $\triangle ANE\backsim\triangle ABC$ (g.g)
nên $\dfrac{AC}{AE}=\dfrac{AB}{AN}=\dfrac{30}{7{,}5}=4$.
Suy ra $AC=4\cdot15\sqrt2=60\sqrt2$ cm.
Vậy $S_{ABC}=\dfrac12AB\cdot AC=\dfrac12\cdot30\cdot60\sqrt2=900\sqrt2$ ($\text{cm}^2$).
**hinh:** VHB2-279.png
**hinh_lg:** VHB2-279_lg.png
**nghi_van:** **Chưa chắc:** (1) Sách in "vuông cân tại $A$" nhưng $AD=15$, $HF=20$ không thể cùng xảy ra với tam giác vuông cân (tính được $AD:HF=2-\sqrt2$ với mọi cỡ); hình 169 của sách vẽ tam giác không cân. Kho giải bản "vuông tại $A$" và sửa chữ đề (không còn "cân"). (2) Đáp số sách $2028\ \text{cm}^2$ sai: sách dùng $EN=2EM$ (chỉ đúng khi $\triangle ANE$ vuông cân) rồi suy ra $AN=25$, $AB=65$, nhưng bộ $AB=65$, $AC=104$ cho $AD\approx20$, $HF\approx30{,}6$ chứ không phải $15$ và $20$. Đáp số đúng của bản "vuông tại $A$" là $AB=30$, $AC=60\sqrt2$, $S=900\sqrt2\approx1272{,}79$ ($\text{cm}^2$), đã kiểm bằng toạ độ và quét lưới (nghiệm duy nhất). Trưởng khối quyết giữ bản sửa hay bỏ câu.

### VHB2-VD43 → HH00164
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §19 VD43@p100 (giải tại chỗ p100) · tầng ví dụ
**sach:** Nối hai ngọn cọc cắt $AH$ tại $I$, hai tam giác $AB'C'$ và $ADE$ đồng dạng nên tỉ số hai đường cao bằng tỉ số hai đáy ($B'C'$ và $DE$); sách tổng quát hoá bằng chữ rồi thay số, kho tính thẳng bằng số.
**cong_cu:** đồng dạng g.g · tỉ số hai đường cao tương ứng · hình chữ nhật
**loai:** don
**loai_cau:** tra_loi_ngan
**dap_an:** 3,84
**noi_dung:**
Một ngọn đèn đặt trên cao ở vị trí $A$, hình chiếu vuông góc của nó trên mặt đất là $H$. Người ta đặt hai chiếc cọc thẳng đứng $BB'$ và $CC'$ cùng dài $1{,}6$ m trên mặt đất, $B$, $C$ thẳng hàng với $H$ và $H$ nằm giữa $B$ và $C$. Khi đó bóng của cọc $BB'$ là đoạn $BD=0{,}4$ m, bóng của cọc $CC'$ là đoạn $CE=0{,}6$ m (đều nằm trên đường thẳng $BC$). Biết $BC=1{,}4$ m, hãy tính độ cao $AH$.
**loi_giai:**
**Phần 1. Hướng dẫn**
**Mấu chốt:** ngọn cọc, ngọn đèn và đầu mút bóng thẳng hàng, nên đoạn nối hai ngọn cọc song song với đoạn nối hai đầu mút bóng và tạo ra hai tam giác đồng dạng chung đỉnh $A$; tỉ số hai đường cao tương ứng bằng tỉ số hai đáy.
**Bước 1.** Nối hai ngọn cọc $B'C'$ và tính hai đáy của hai tam giác: $B'C'$ bằng $BC$, còn $DE$ bằng tổng ba đoạn $DB$, $BC$, $CE$.
**Bước 2.** Chứng minh $\triangle AB'C'\backsim\triangle ADE$ nhờ góc chung và hai góc đồng vị bằng nhau.
**Bước 3.** Gọi $I$ là giao điểm của $AH$ với $B'C'$ và biểu thị $AI$ qua $AH$ (trừ đi chiều cao cọc), rồi dùng tỉ số hai đường cao tương ứng.
**Bước 4.** Lập phương trình ẩn $AH$ và giải.
**Chú ý:** vì $H$ nằm giữa $B$ và $C$ nên hai bóng nằm về hai phía của $H$, và đoạn $DE$ được cộng cả ba đoạn.

**Phần 2. Trình bày**
Vì ánh sáng truyền thẳng nên $A$, $B'$, $D$ thẳng hàng và $A$, $C'$, $E$ thẳng hàng.
Các điểm $D$, $B$, $C$, $E$ nằm trên mặt đất theo thứ tự đó ($H$ nằm giữa $B$ và $C$, hai bóng ngả ra hai phía).
Vì $BB'\perp BC$ và $CC'\perp BC$ nên $BB'\parallel CC'$.
Mà $BB'=CC'=1{,}6$ m
nên $BB'C'C$ là hình chữ nhật.
Suy ra $B'C'\parallel BC$ và $B'C'=BC=1{,}4$ m.
Ta có $DE=DB+BC+CE=0{,}4+1{,}4+0{,}6=2{,}4$ (m).
Gọi $I$ là giao điểm của $AH$ và $B'C'$.
Vì $AH\perp DE$ và $B'C'\parallel DE$ nên $AI\perp B'C'$.
Xét $\triangle AB'C'$ và $\triangle ADE$ có:
$\widehat{A}$ chung
$\widehat{AB'C'}=\widehat{ADE}$ (hai góc đồng vị, $B'C'\parallel DE$)
Do đó $\triangle AB'C'\backsim\triangle ADE$ (g.g) với tỉ số đồng dạng $k=\dfrac{B'C'}{DE}=\dfrac{1{,}4}{2{,}4}=\dfrac7{12}$.
$AI$ và $AH$ là hai đường cao tương ứng của hai tam giác đó
nên $\dfrac{AI}{AH}=k=\dfrac7{12}$ (tỉ số hai đường cao tương ứng bằng tỉ số đồng dạng).
Tứ giác $BB'IH$ có $BB'\parallel HI$ (cùng vuông góc với $DE$), $B'I\parallel BH$ và $\widehat{B}=90^\circ$
nên $BB'IH$ là hình chữ nhật.
Suy ra $IH=BB'=1{,}6$ m.
Đặt $AH=x$ (m, $x>1{,}6$), khi đó $AI=AH-IH=x-1{,}6$.
Ta có $\dfrac{x-1{,}6}{x}=\dfrac7{12}$
$\Leftrightarrow 12(x-1{,}6)=7x$
$\Leftrightarrow 5x=19{,}2$
$\Leftrightarrow x=3{,}84$.
Vậy độ cao $AH=3{,}84$ m.
**hinh:** VHB2-VD43.png
**hinh_lg:** VHB2-VD43_lg.png
**nghi_van:** Đề gốc không nói rõ $B$, $C$ nằm hai phía của $H$ và tên các điểm $B'$, $C'$, $D$, $E$ chỉ có trên hình 20; kho thêm "$H$ nằm giữa $B$ và $C$" và đặt tên cọc $BB'$, $CC'$, bóng $BD$, $CE$ theo hình sách (nếu $B$, $C$ cùng một phía của $H$ thì $AH=12{,}8$ m). Sách viết "$\triangle AB'C'$ và $\triangle ABC$ đồng dạng" là in nhầm của $\triangle ADE$. Đã kiểm số: $A$, $B'$, $D$ và $A$, $C'$, $E$ thẳng hàng với $AH=3{,}84$.

### VHB2-280 → HH00164
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §19 BT280@p101 (giải p221, chỉ đáp số 25 m) · tầng nâng cao
**sach:** Sách chỉ ghi đáp số $25$ m; kho tự giải: mắt, que và ngôi nhà tạo hai tam giác đồng dạng chung đỉnh là mắt, tỉ số hai đường cao tương ứng (khoảng cách từ mắt đến que và đến nhà) là $500$.
**cong_cu:** đồng dạng g.g · tỉ số hai đường cao tương ứng
**loai:** don
**loai_cau:** tra_loi_ngan
**dap_an:** 25
**noi_dung:**
Một người đứng cách một ngôi nhà $200$ m, đặt một que dài $5$ cm, cách mắt $40$ cm theo phương thẳng đứng thì vừa vặn che lấp chiều cao của ngôi nhà.
Tính chiều cao của ngôi nhà (đơn vị: mét).
**loi_giai:**
**Phần 1. Hướng dẫn**
**Mấu chốt:** que và ngôi nhà cùng thẳng đứng, đầu trên và đầu dưới của que che vừa khít đỉnh và chân nhà, nên mắt cùng que và nhà tạo ra hai tam giác đồng dạng chung đỉnh là mắt; hai đường cao tương ứng chính là khoảng cách từ mắt đến que và đến nhà.
**Bước 1.** Chuyển bài toán thực tế sang hình vẽ: mắt là một điểm, que và ngôi nhà là hai đoạn thẳng đứng song song, ba điểm mắt – đầu que – đầu nhà thẳng hàng.
**Bước 2.** Chứng minh hai tam giác (mắt với que, mắt với ngôi nhà) đồng dạng nhờ góc chung và hai góc đồng vị bằng nhau.
**Bước 3.** Hạ đường vuông góc từ mắt xuống que và xuống nhà, rồi dùng tỉ số hai đường cao tương ứng bằng tỉ số đồng dạng để tìm chiều cao nhà.
**Bước 4.** Đổi cùng đơn vị khi tính và đổi kết quả sang mét.
**Chú ý:** que dài $5$ cm còn khoảng cách đến nhà là $200$ m nên phải đổi về cùng một đơn vị trước khi lập tỉ số.

**Phần 2. Trình bày**
Gọi $O$ là mắt, $BC$ là que ($B$ là đầu dưới, $C$ là đầu trên), $PQ$ là chiều cao của ngôi nhà ($P$ là chân, $Q$ là đỉnh).
Que vừa che lấp ngôi nhà nên $O$, $B$, $P$ thẳng hàng và $O$, $C$, $Q$ thẳng hàng.
Que và ngôi nhà đều thẳng đứng nên $BC\parallel PQ$.
Xét $\triangle OBC$ và $\triangle OPQ$ có:
$\widehat{O}$ chung
$\widehat{OBC}=\widehat{OPQ}$ (hai góc đồng vị, $BC\parallel PQ$)
Do đó $\triangle OBC\backsim\triangle OPQ$ (g.g).
Hạ $OK\perp BC$ ($K\in BC$) và $OL\perp PQ$ ($L\in PQ$).
Vì $BC\parallel PQ$ nên $O$, $K$, $L$ thẳng hàng.
$OK$ và $OL$ là hai đường cao tương ứng của hai tam giác đồng dạng
nên $\dfrac{PQ}{BC}=\dfrac{OL}{OK}$ (tỉ số hai đường cao tương ứng bằng tỉ số đồng dạng).
Ta có $OK=40$ cm $=0{,}4$ m và $OL=200$ m
nên $\dfrac{PQ}{BC}=\dfrac{200}{0{,}4}=500$.
Suy ra $PQ=500\cdot BC=500\cdot5=2500$ (cm) $=25$ (m).
Vậy ngôi nhà cao $25$ m.
**hinh:** VHB2-280.png
**hinh_lg:** VHB2-280_lg.png
**nghi_van:** Đề không nêu hình: kho mô hình hoá mắt là một điểm, que và nhà là hai đoạn thẳng đứng, mắt nhìn theo phương nằm ngang. Hình đề là sơ đồ không theo tỉ lệ (hai tỉ lệ $40$ cm : $200$ m không vẽ được trên một hình). Khớp đáp số sách $25$ m.

### VHB2-281 → HH00164
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §19 BT281@p101 (giải p221, chỉ đáp số 2,7 m) · tầng nâng cao
**sach:** Sách chỉ ghi đáp số $2{,}7$ m; kho tự giải: $BC\parallel DE$ cho $\triangle ABC\backsim\triangle ADE$, tính $AD$ rồi trừ $AB$.
**cong_cu:** đồng dạng g.g · tỉ lệ thức
**loai:** don
**loai_cau:** tra_loi_ngan
**dap_an:** 2,7
**noi_dung:**
Một giếng nước có đường kính $DE=0{,}8$ m. Để xác định độ sâu $BD$ của giếng, người ta đặt một chiếc gậy ở vị trí $AC$, $A$ chạm miệng giếng, $AC$ nhìn thẳng tới vị trí $E$ ở góc của đáy giếng.
Biết $A$, $B$, $D$ thẳng hàng ($B$ nằm giữa $A$ và $D$), $BC\parallel DE$, $A$, $C$, $E$ thẳng hàng, $AB=0{,}9$ m, $BC=0{,}2$ m. Tính độ sâu $BD$ của giếng.
**loi_giai:**
**Phần 1. Hướng dẫn**
**Mấu chốt:** đường thẳng $BC$ song song với đáy $DE$ tạo ra hai tam giác $ABC$ và $ADE$ đồng dạng, nên từ ba số đo $AB$, $BC$, $DE$ tính được $AD$; độ sâu $BD$ là hiệu của $AD$ và $AB$.
**Bước 1.** Nhận ra hai tam giác $ABC$ và $ADE$ có chung góc $A$ và có hai góc đồng vị bằng nhau.
**Bước 2.** Viết tỉ lệ thức giữa các cạnh tương ứng $AB$, $AD$, $BC$, $DE$ rồi tính $AD$.
**Bước 3.** Tính $BD$ bằng hiệu $AD-AB$ vì $B$ nằm giữa $A$ và $D$.
**Chú ý:** đề hỏi độ sâu $BD$ chứ không phải $AD$.

**Phần 2. Trình bày**
Xét $\triangle ABC$ và $\triangle ADE$ có:
$\widehat{A}$ chung
$\widehat{ABC}=\widehat{ADE}$ (hai góc đồng vị, $BC\parallel DE$)
Do đó $\triangle ABC\backsim\triangle ADE$ (g.g).
Suy ra $\dfrac{AB}{AD}=\dfrac{BC}{DE}$ (hai cạnh tương ứng tỉ lệ),
hay $\dfrac{0{,}9}{AD}=\dfrac{0{,}2}{0{,}8}=\dfrac14$.
Do đó $AD=0{,}9\cdot4=3{,}6$ (m).
Vì $B$ nằm giữa $A$ và $D$ nên $BD=AD-AB=3{,}6-0{,}9=2{,}7$ (m).
Vậy độ sâu của giếng là $2{,}7$ m.
**hinh:** VHB2-281.png
**nghi_van:** Đề sách mô tả bằng lời chưa rõ vị trí $B$ và $C$; kho thêm dữ kiện hình học đọc từ hình 21 ("$A$, $B$, $D$ thẳng hàng, $BC\parallel DE$, $A$, $C$, $E$ thẳng hàng") — khớp đáp số sách $2{,}7$ m. Đọc hình: $BC$ nằm ngang, $DE$ là đáy giếng.
