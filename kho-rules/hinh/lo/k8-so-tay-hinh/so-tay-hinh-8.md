# PHẦN 1. CHỨNG MINH VUÔNG GÓC

[ĐẾM CÂU LẠI]

##CY Cách đọc
Mỗi bài chỉ giải ý cuối — ý nâng cao (nhãn ý in đỏ). Kết quả của các ý trước được dùng lại, ghi "(ý a)", "(ý b)".
Trên hình: điều phải chứng minh tô đỏ; đường kẻ thêm là nét đứt đỏ.

### 1.1. Dùng trung tuyến ứng với cạnh huyền

##TC
Thuận: $\triangle ABC$ vuông tại $A$, $M$ là trung điểm của $BC$ $\Rightarrow AM=MB=MC=\dfrac{BC}{2}$.
Đảo: $\triangle ABC$ có trung tuyến $AM=\dfrac{BC}{2}$ $\Rightarrow\triangle ABC$ vuông tại $A$.
Cách dùng: dùng thuận trong một tam giác vuông đã có để tính trung tuyến, rồi dùng đảo trong tam giác cần chứng minh vuông (hai tam giác chung trung tuyến, hai cạnh đối diện bằng nhau).

[HÌNH: h8-941]

##VD
Cho tam giác $ABC$ cân tại $B$. Gọi $H$, $M$ lần lượt là trung điểm của $AC$ và $BC$.
a) Chứng minh $HM\parallel AB$ và $CH\cdot CB=CM\cdot CA$.
b) Lấy điểm $K$ sao cho $M$ là trung điểm của $HK$. Chứng minh tứ giác $BKCH$ là hình chữ nhật.
(*) c) Kẻ $CE\perp AK$ ($E\in AK$). Gọi $N$ là trung điểm của $EA$. Chứng minh $BN\perp CN$.
Bài giải:
Bước 1: $\triangle HNK$ vuông tại $N$
- $H$, $N$ là trung điểm của $AC$, $AE$ $\Rightarrow HN\parallel CE$ (đường trung bình)
- $CE\perp AK$ $\Rightarrow HN\perp AK$
Bước 2: $NM=\dfrac{BC}{2}$
- $M$ là trung điểm của $HK$ $\Rightarrow NM=\dfrac{HK}{2}$ (trung tuyến ứng với cạnh huyền)
- $HK=BC$ (hình chữ nhật $BKCH$, ý b) $\Rightarrow NM=\dfrac{BC}{2}$
Vậy $\triangle BNC$ có trung tuyến $NM=\dfrac{BC}{2}$ $\Rightarrow BN\perp CN$.

[HÌNH: h8-023]

##VD
Cho hình vuông $ABCD$. Lấy điểm $M$ trên đường chéo $BD$ sao cho $MB<MD$. Vẽ $MN$ vuông góc với $AB$ tại $N$, $MP$ vuông góc với $AD$ tại $P$. Gọi $Q$ là giao của $PM$ và $BC$.
a) Chứng minh các tứ giác $ANMP$, $ABQP$ là các hình chữ nhật.
b) Tứ giác $BQMN$ là hình gì? Vì sao?
(*) c) Vẽ $AE$ vuông góc với $QN$ tại $E$. Chứng minh rằng $\widehat{BEP}=90^\circ$.
Bài giải:
Gọi $I$ là giao điểm của $AQ$ và $BP$.
Bước 1: $I$ là trung điểm của $AQ$, $BP$
- $ABQP$ là hình chữ nhật (ý a) $\Rightarrow IA=IQ$, $IB=IP$, $AQ=BP$
Bước 2: $EI=\dfrac{BP}{2}$
- $\triangle AEQ$ vuông tại $E$ $\Rightarrow EI=\dfrac{AQ}{2}$ (trung tuyến ứng với cạnh huyền)
- $AQ=BP$ $\Rightarrow EI=\dfrac{BP}{2}$
Vậy $\triangle BEP$ có trung tuyến $EI=\dfrac{BP}{2}$ $\Rightarrow\widehat{BEP}=90^\circ$.

[HÌNH: h8-055]

##VD
Cho $\triangle ABC$ vuông tại $A$ ($AB<AC$), $E$ là trung điểm của $BC$. Kẻ $EF$ vuông góc với $AB$ tại $F$, $ED$ vuông góc với $AC$ tại $D$.
a) Chứng minh rằng tứ giác $ADEF$ là hình chữ nhật.
b) Lấy điểm $K$ sao cho $D$ là trung điểm của $EK$. Chứng minh tứ giác $AECK$ là hình thoi.
c) Gọi $O$ là giao điểm của $AE$ và $DF$. Chứng minh rằng ba điểm $B$, $O$, $K$ thẳng hàng.
(*) d) Kẻ $EM$ vuông góc với $AK$ tại $M$. Chứng minh $\widehat{DMF}=90^\circ$.
Bài giải:
Bước 1: $O$ là trung điểm của $AE$, $DF$
- $ADEF$ là hình chữ nhật (ý a) $\Rightarrow OA=OE$, $OD=OF$, $AE=DF$
Bước 2: $MO=\dfrac{DF}{2}$
- $\triangle AME$ vuông tại $M$ $\Rightarrow MO=\dfrac{AE}{2}$ (trung tuyến ứng với cạnh huyền)
- $AE=DF$ $\Rightarrow MO=\dfrac{DF}{2}$
Vậy $\triangle DMF$ có trung tuyến $MO=\dfrac{DF}{2}$ $\Rightarrow\widehat{DMF}=90^\circ$.

[HÌNH: h8-018]

##VD
Cho $\triangle ABC$ vuông ở $A$ ($AB<AC$), đường cao $AH$. Gọi $D$ là điểm đối xứng của $A$ qua $H$. Đường thẳng kẻ qua $D$ song song với $AB$ cắt $BC$ và $AC$ lần lượt tại $M$ và $N$.
a) Tứ giác $ABDM$ là hình gì? Vì sao?
b) Chứng minh $M$ là trực tâm của $\triangle ACD$.
(*) c) Gọi $I$ là trung điểm của $MC$, chứng minh $\widehat{HNI}=90^\circ$.
Bài giải:
Bước 1: $\widehat{HNA}=\widehat{HAN}$
- $DN\parallel AB$, $AB\perp AC$ $\Rightarrow DN\perp AC$
- $\triangle AND$ vuông tại $N$, $H$ là trung điểm của $AD$ $\Rightarrow HN=HA$ (trung tuyến ứng với cạnh huyền)
- $\triangle HAN$ cân tại $H$ $\Rightarrow\widehat{HNA}=\widehat{HAN}$
Bước 2: $\widehat{INC}=\widehat{ICN}$
- $\triangle MNC$ vuông tại $N$, $I$ là trung điểm của $MC$ $\Rightarrow IN=IC$ (trung tuyến ứng với cạnh huyền)
- $\triangle INC$ cân tại $I$ $\Rightarrow\widehat{INC}=\widehat{ICN}$
Bước 3: $\widehat{HNA}+\widehat{INC}=90^\circ$
- $\triangle AHC$ vuông tại $H$ $\Rightarrow\widehat{HAN}+\widehat{ICN}=90^\circ$ $\Rightarrow \widehat{HNA}+\widehat{INC}=90^\circ$
Vậy $\widehat{HNI}=180^\circ-90^\circ=90^\circ$.

### 1.2. Dùng trực tâm

##TC
Ba đường cao của một tam giác cùng đi qua một điểm (trực tâm).
Cách dùng: chọn tam giác nhận đường cần chứng minh làm đường cao thứ ba; chỉ ra hai đường cao kia cắt nhau tại một điểm thuộc đường đó.

[HÌNH: h8-946]

##VD
Cho tam giác $ABC$ vuông tại $A$ ($AB<AC$), trung tuyến $AM$. Kẻ $MD\perp AB$ ($D\in AB$); $ME\perp AC$ ($E\in AC$).
a) Chứng minh tứ giác $ADME$ là hình chữ nhật.
b) Kẻ đường cao $AH$ của tam giác $ABC$. Trên tia đối của tia $HA$ lấy điểm $I$ sao cho $HI=HA$; trên tia đối của tia $HB$ lấy điểm $K$ sao cho $HK=HB$. Chứng minh tứ giác $ABIK$ là hình thoi và từ đó suy ra $\widehat{MAB}=\widehat{IKB}$.
(*) c) Chứng minh $AK\perp IC$.
Bài giải:
Bước 1: $IK\perp AC$
- $ABIK$ là hình thoi (ý b) $\Rightarrow IK\parallel AB$
- $AB\perp AC$ $\Rightarrow IK\perp AC$
Bước 2: $K$ là trực tâm của $\triangle AIC$
- $AH\perp BC$ $\Rightarrow CK\perp AI$
- $IK\perp AC$, $CK\perp AI$ $\Rightarrow K$ là trực tâm của $\triangle AIC$
Vậy $AK\perp IC$.

[HÌNH: h8-950]

##VD
Cho $\triangle ABC$ vuông tại $A$, đường cao $AH$. Từ $H$ kẻ $HM$ vuông góc với $AB$ tại $M$, $HN$ vuông góc với $AC$ tại $N$. Gọi $O$ là giao điểm của $AH$ và $MN$.
1) Chứng minh $\dfrac{AN}{NC}=\dfrac{BH}{HC}$.
2) Đường thẳng qua $O$ song song với $AC$ cắt $BC$ tại $E$, đường thẳng qua $O$ song song với $AB$ cắt $BC$ tại $I$. Chứng minh $E$ là trung điểm của $HC$ và tính độ dài đoạn thẳng $IE$, biết $BC=15$ cm.
(*) 3) Vẽ điểm $D$ sao cho $A$ là trung điểm của $BD$. Chứng minh $HD\perp OC$.
Bài giải:
Bước 1: $AI\parallel DH$
- $O$ là trung điểm của $AH$, $OI\parallel AB$ $\Rightarrow I$ là trung điểm của $BH$ (như $E$ ở ý 2)
- $A$, $I$ là trung điểm của $BD$, $BH$ $\Rightarrow AI\parallel DH$ (đường trung bình)
Bước 2: $CO\perp AI$
- $OI\parallel AB$, $AB\perp AC$ $\Rightarrow IO\perp AC$
- $IO\perp AC$, $AH\perp IC$ $\Rightarrow O$ là trực tâm của $\triangle AIC$ $\Rightarrow CO\perp AI$
Vậy $CO\perp AI$, $AI\parallel DH$ $\Rightarrow HD\perp OC$.

[HÌNH: h8-952]

##VD
Cho tam giác $ABC$ vuông tại $A$ ($AB<AC$) có đường cao $AH$ ($H\in BC$). Kẻ $HE\perp AB$ tại $E$ và $HF\perp AC$ tại $F$. Gọi $O$ là giao điểm của $AH$ và $EF$.
a) Chứng minh tứ giác $AEHF$ là hình chữ nhật và $OH=OF$.
b) Kẻ $FD\perp BC$ tại $D$. Chứng minh $CF\cdot CH=CA\cdot CD$ và $FH$ là tia phân giác của $\widehat{EFD}$.
(*) c) Kẻ $DK\perp AB$ tại $K$. Chứng minh $BF\perp KH$.
Bài giải:
Gọi $P$ là giao điểm của $FD$ và $AB$.
Bước 1: $CP\perp BF$
- $FD\perp BC$, $BA\perp FC$ $\Rightarrow P$ là trực tâm của $\triangle BFC$ $\Rightarrow CP\perp BF$
Bước 2: $KH\parallel PC$
- $DK\parallel AC$ (cùng vuông góc với $AB$) $\Rightarrow\dfrac{BK}{BA}=\dfrac{BD}{BC}$ (Thalès)
- $AH\parallel PD$ (cùng vuông góc với $BC$) $\Rightarrow\dfrac{BA}{BP}=\dfrac{BH}{BD}$ (Thalès)
- Nhân theo vế: $\dfrac{BK}{BP}=\dfrac{BH}{BC}$ $\Rightarrow KH\parallel PC$ (Thalès đảo)
Vậy $KH\parallel PC$, $PC\perp BF$ $\Rightarrow BF\perp KH$.

### 1.3. Dùng quan hệ song song

##TC
$a\parallel c$ và $c\perp b$ $\Rightarrow a\perp b$.
Cách dùng: tìm một đường thẳng song song với đường cần chứng minh (cạnh đối của hình bình hành, đường trung bình) mà đã vuông góc sẵn với đường kia.

[HÌNH: h8-042]

##VD
Cho hình chữ nhật $ABCD$. Kẻ $BK\perp AC$. Lấy $M$, $N$ lần lượt là trung điểm của $AK$, $DC$. Kẻ $CI\perp BM$ ($I\in BM$) và $CI$ cắt $BK$ tại $E$.
a) Chứng minh $EB=EK$.
b) Chứng minh $MNCE$ là hình bình hành.
(*) c) Chứng minh $MN\perp BM$.
Bài giải:
Bước 1: $MN\parallel EC$
- $MNCE$ là hình bình hành (ý b) $\Rightarrow MN\parallel EC$
Bước 2: $EC\perp BM$
- $CI\perp BM$, $E\in CI$ $\Rightarrow EC\perp BM$
Vậy $MN\parallel EC$, $EC\perp BM$ $\Rightarrow MN\perp BM$.

# PHẦN 2. CHỨNG MINH SONG SONG

### 2.1. Dùng định lí Thalès đảo

##TC
$\triangle ABC$ có $E\in AB$, $F\in AC$ và $\dfrac{AE}{AB}=\dfrac{AF}{AC}$ (hoặc $\dfrac{AE}{EB}=\dfrac{AF}{FC}$) $\Rightarrow EF\parallel BC$.
Cách dùng: đổi đẳng thức tích thành tỉ lệ thức ($AB\cdot AG=AC\cdot AF$ $\Rightarrow\dfrac{AF}{AB}=\dfrac{AG}{AC}$); biết tổng và tích của hai tỉ số thì tìm được từng tỉ số.

[HÌNH: h8-038]

##VD
Cho tam giác nhọn $ABC$, hai đường cao $BD$ và $CE$. Qua $D$ kẻ $DF$ vuông góc với $AB$ ($F$ thuộc $AB$), qua $E$ kẻ $EG$ vuông góc với $AC$. Chứng minh:
a) $AD\cdot AE=AB\cdot AG=AC\cdot AF$.
(*) b) $FG\parallel BC$.
Bài giải:
Bước 1: $\dfrac{AF}{AB}=\dfrac{AG}{AC}$
- $AB\cdot AG=AC\cdot AF$ (ý a) $\Rightarrow\dfrac{AF}{AB}=\dfrac{AG}{AC}$
Bước 2: $FG\parallel BC$
- $F\in AB$, $G\in AC$, $\dfrac{AF}{AB}=\dfrac{AG}{AC}$ $\Rightarrow FG\parallel BC$ (Thalès đảo)

[HÌNH: h8-989]

##VD
Cho tam giác $ABC$ có $M$ là trung điểm của cạnh $BC$. Trên đoạn thẳng $AM$ lấy điểm $G$ sao cho $GA=2GM$. Kẻ đường thẳng $d$ bất kì đi qua điểm $G$, cắt các đoạn thẳng $AB$, $AC$ lần lượt tại các điểm $E$ và $F$ ($E\neq A,B$). Qua các điểm $B$, $C$ vẽ các đường thẳng song song với đường thẳng $EF$ cắt đường thẳng $AM$ lần lượt tại các điểm $H$, $K$.
a) Chứng minh $BH=CK$.
b) Chứng minh $GH+GK=2GM$ và $\dfrac{BE}{AE}+\dfrac{CF}{AF}=1$.
(*) c) Nếu cho biết $\dfrac{BE}{AE}\cdot\dfrac{CF}{AF}=\dfrac{1}{4}$, chứng minh khi đó đường thẳng $d$ song song với đường thẳng $BC$.
Bài giải:
Đặt $x=\dfrac{BE}{AE}$, $y=\dfrac{CF}{AF}$.
Bước 1: $x=y$
- $x+y=1$ (ý b), $xy=\dfrac{1}{4}$ (giả thiết)
- $(x-y)^2=(x+y)^2-4xy=1-1=0$ $\Rightarrow x=y$
Bước 2: $EF\parallel BC$
- $E\in AB$, $F\in AC$, $\dfrac{BE}{AE}=\dfrac{CF}{AF}$ $\Rightarrow EF\parallel BC$ (Thalès đảo)
Vậy $d\parallel BC$ (trên hình: nét đứt đỏ là vị trí của $d$ khi đó).

# PHẦN 3. THẲNG HÀNG. TRUNG ĐIỂM. TỈ SỐ

### 3.1. Chứng minh ba điểm thẳng hàng

##TC
Qua một điểm ở ngoài một đường thẳng chỉ có một đường thẳng song song với đường thẳng đó (tiên đề Ơ-clít).
Cách dùng: $IM\parallel a$ và $IF\parallel a$ $\Rightarrow I$, $M$, $F$ thẳng hàng.

[HÌNH: h8-982]

##VD
Cho hình chữ nhật $ABCD$ có $O$ là giao điểm của hai đường chéo $AC$ và $BD$. Điểm $M$ nằm giữa $O$ và $B$. Trên tia đối tia $MA$ lấy điểm $E$ sao cho $ME=MA$.
a) Chứng minh tứ giác $OMEC$ là hình thang.
b) Gọi $H$ và $F$ theo thứ tự là hình chiếu của $E$ trên $CB$ và $DC$. Chứng minh $HF=2OM$.
c) Gọi $I$ là giao điểm của $CE$ và $HF$. Chứng minh $IF\parallel AC$.
(*) d) Chứng minh $3$ điểm $M$, $H$, $F$ thẳng hàng.
Bài giải:
Bước 1: $MI\parallel AC$
- $CHEF$ là hình chữ nhật $\Rightarrow I$ là trung điểm của $CE$
- $M$, $I$ là trung điểm của $AE$, $CE$ $\Rightarrow MI\parallel AC$ (đường trung bình)
Bước 2: $M$, $I$, $F$ thẳng hàng
- $MI\parallel AC$, $IF\parallel AC$ (ý c) $\Rightarrow M$, $I$, $F$ thẳng hàng (tiên đề Ơ-clít)
Vậy $H$ thuộc đường thẳng $IF$ $\Rightarrow M$, $H$, $F$ thẳng hàng.

### 3.2. Chứng minh trung điểm

##TC
Đường trung bình (đảo): đường thẳng đi qua trung điểm một cạnh của tam giác và song song với cạnh thứ hai thì đi qua trung điểm của cạnh thứ ba.
Điểm $M$ thuộc cạnh huyền $BC$ của $\triangle ABC$ vuông tại $A$ mà $MA=MB$ thì $MA=MC$ (hai góc cùng phụ với hai góc bằng nhau) $\Rightarrow M$ là trung điểm của $BC$.

[HÌNH: h8-796]

##VD
Cho tam giác $ABC$ có $I$ là trung điểm của $BC$. Trên $AC$ lấy $D$, $E$ sao cho $AD=DE=EC$. Gọi $F$ là giao của $BD$ và $AI$.
a) Chứng minh $IE\parallel FD$.
(*) b) Chứng minh $F$ là trung điểm của $AI$.
Bài giải:
Bước 1: $D$ là trung điểm của $AE$
- $AD=DE$, $D$ nằm giữa $A$ và $E$ $\Rightarrow D$ là trung điểm của $AE$
Bước 2: $F$ là trung điểm của $AI$
- $\triangle AIE$ có $D$ là trung điểm của $AE$, $DF\parallel IE$ (ý a) $\Rightarrow F$ là trung điểm của $AI$ (đường trung bình đảo)

[HÌNH: h8-925]

##VD
Vẽ hình chữ nhật $ABCD$ ($AB>BC$). Vẽ đường thẳng $xy$ đi qua $B$ và song song với $AC$, đường thẳng $xy$ cắt đường thẳng $AD$ tại $E$.
a) Chứng minh rằng tứ giác $ACBE$ là hình bình hành.
b) Chứng minh rằng $\triangle EBD$ cân tại $B$.
c) Kẻ $AP$ vuông góc với $EB$ tại $P$ và kẻ $BQ$ vuông góc với $AC$ tại $Q$. Gọi $O$ là trung điểm của $AB$. Chứng minh rằng ba điểm $P$, $O$, $Q$ thẳng hàng.
(*) d) Vẽ đường thẳng $DH$ vuông góc với $AC$ tại $H$; đường thẳng $DH$ cắt $AB$ và $EB$ lần lượt tại $F$ và $K$. Đường thẳng $CK$ cắt $AB$ tại $M$. Chứng minh rằng $M$ là trung điểm của $FB$.
Bài giải:
Bước 1: $\widehat{ACK}=\widehat{ACD}$
- $AE=BC=AD$ (hình bình hành $ACBE$, ý a) $\Rightarrow A$ là trung điểm của $DE$
- $AH\parallel EK$ $\Rightarrow H$ là trung điểm của $DK$ (đường trung bình đảo)
- $AC\perp DK$ tại $H$ $\Rightarrow AC$ là đường trung trực của $DK$
- $\triangle ACD=\triangle ACK$ (c.c.c) $\Rightarrow\widehat{ACK}=\widehat{ACD}$
Bước 2: $MK=MB$
- $EB\parallel AC$ $\Rightarrow\widehat{MKB}=\widehat{ACK}$, $\widehat{MBK}=\widehat{BAC}$ (so le trong)
- $AB\parallel CD$ $\Rightarrow\widehat{ACD}=\widehat{BAC}$ (so le trong)
- $\widehat{MKB}=\widehat{MBK}$ $\Rightarrow MK=MB$
Bước 3: $MK=MF$
- $DK\perp AC$, $EB\parallel AC$ $\Rightarrow\triangle FKB$ vuông tại $K$
- $\widehat{MKF}=90^\circ-\widehat{MKB}$, $\widehat{MFK}=90^\circ-\widehat{MBK}$ $\Rightarrow\widehat{MKF}=\widehat{MFK}$ $\Rightarrow MK=MF$
Vậy $MF=MB$ $\Rightarrow M$ là trung điểm của $FB$.

### 3.3. Tính tỉ số độ dài

##TC
Quy mọi đoạn về cùng một đoạn rồi lập tỉ số.
Trọng tâm $G$ của tam giác chia trung tuyến $AM$ theo $AG=\dfrac{2}{3}AM$; hai đường chéo của hình bình hành cắt nhau tại trung điểm của mỗi đường.

[HÌNH: h8-955]

##VD
Cho $\triangle ABC$ vuông tại $B$ $(BC>BA)$, với $M$ là trung điểm của $AC$. Từ $M$ kẻ $ME$ vuông góc với $BC$ $(E\in BC)$, $MD$ vuông góc với $AB$ $(D\in AB)$.
a) Chứng minh tứ giác $BDME$ là hình chữ nhật.
b) Chứng minh: $MA=MB=MC$. Lấy điểm $F$ thuộc tia đối tia $ME$ sao cho $MF=ME$. Chứng minh: tứ giác $AFCE$ là hình bình hành.
(*) c) Gọi $I$, $K$ lần lượt là giao điểm của $BM$, $BF$ với $AE$. Tính $\dfrac{IK}{FC}$?
Bài giải:
Bước 1: $AI=\dfrac{2}{3}AE$
- $MB=MC$ (ý b), $ME\perp BC$ $\Rightarrow E$ là trung điểm của $BC$
- $AE$, $BM$ là hai trung tuyến của $\triangle ABC$ $\Rightarrow I$ là trọng tâm $\Rightarrow AI=\dfrac{2}{3}AE$
Bước 2: $AK=\dfrac{1}{2}AE$
- $AF\parallel EC$, $AF=EC$ (hình bình hành $AFCE$, ý b), $EC=BE$ $\Rightarrow ABEF$ là hình bình hành $\Rightarrow K$ là trung điểm của $AE$
Bước 3: Tính $\dfrac{IK}{FC}$
- $IK=AI-AK=\dfrac{2}{3}AE-\dfrac{1}{2}AE=\dfrac{1}{6}AE$
- $FC=AE$ (hình bình hành $AFCE$) $\Rightarrow\dfrac{IK}{FC}=\dfrac{1}{6}$
Vậy $\dfrac{IK}{FC}=\dfrac{1}{6}$.
