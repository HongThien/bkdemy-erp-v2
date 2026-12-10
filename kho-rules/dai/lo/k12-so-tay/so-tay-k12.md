# PHẦN 1. ỨNG DỤNG ĐẠO HÀM

### 1.1. Viết phương trình tiếp tuyến tại điểm có hoành độ $x_0$

##TC
Tiếp tuyến của đồ thị $y=f(x)$ tại điểm có hoành độ $x_0$: $y=f'(x_0)(x-x_0)+f(x_0)$.

##VD
Cho hàm số $y=\dfrac{2x-1}{x-1}$. Tiếp tuyến của đồ thị hàm số tại điểm có hoành độ bằng $2$ có phương trình là:
A. $y=-x+5$.
B. $y=-x+1$.
C. $y=x-1$.
D. $y=-x-5$.
Bài giải:
$y(2)=3$; $y'=\dfrac{-1}{(x-1)^2}\Rightarrow y'(2)=-1$.
Tiếp tuyến: $y=-(x-2)+3=-x+5$.
Vậy chọn A.

### 1.2. Điểm trên đồ thị có tổng khoảng cách đến hai đường thẳng nhỏ nhất

##PP
Gọi $M(x_0;y_0)$ thuộc đồ thị, viết $y_0$ theo $x_0$.
Viết tổng khoảng cách theo $x_0$ (đến tiệm cận đứng $x=a$ là $|x_0-a|$, đến tiệm cận ngang $y=b$ là $|y_0-b|$).
Dùng bất đẳng thức Cô-si $u+\dfrac{k}{u}\ge2\sqrt{k}$ ($u>0$, $k>0$), dấu "$=$" khi $u^2=k$.

##VD
Cho hàm số $y=\dfrac{2x-1}{x+1}\left(C\right)$. Biết rằng $M_{1}\left(x_{1};y_{1}\right)$ và $M_{2}\left(x_{2};y_{2}\right)$ là hai điểm trên đồ thị $\left(C\right)$ có tổng khoảng cách đến hai đường tiệm cận của $\left(C\right)$ nhỏ nhất. Tính giá trị $P=x_{1}.x_{2}+y_{1}y_{2}$.
Bài giải:
Tiệm cận đứng $x=-1$, tiệm cận ngang $y=2$; $y=2-\dfrac{3}{x+1}$.
Tổng khoảng cách: $d=|x_0+1|+\dfrac{3}{|x_0+1|}\ge2\sqrt{3}$, dấu "$=$" khi $(x_0+1)^2=3$.
Suy ra $M_1(-1+\sqrt{3};\,2-\sqrt{3})$, $M_2(-1-\sqrt{3};\,2+\sqrt{3})$.
$P=(1-3)+(4-3)=-1$.
Vậy $P=-1$.

[ẢNH: T112020401185]

##VD
Mảnh đất vườn của nhà anh Điệp có một phần ranh giới cũng là một phần đường cong $\left(C\right) :y=\dfrac{x+a}{x+b}$bao quanh nó là sông nước. Với hệ trục tọa độ $Oxy$ thích hợp, đơn vị trên mỗi trục là 10 mét thì đường cong $\left(C\right)$ đi qua điểm $\left(2;3\right)$ và có đường tiệm cận đứng $x=1$. Hàng ngày anh Điệp phải dùng thuyền máy để vận chuyển trái cây từ khu vườn của mình đến hai tuyến đường $\Delta _{1} :2x+y-4=0$ và $\Delta _{2} :x+2y-2=0$ cho những người lái buôn từ nơi khác đến. Anh Điệp cần xác định một vị trí $M\left(x_{0};y_{0}\right)$ thuộc khu vườn của mình để tổng các khoảng cách từ vị trí $M$ đó đến hai tuyến đường $\Delta _{1},\Delta _{2}$ là bé nhất. Hỏi khoảng cách từ vị trí được chọn làm gốc tọa độ đến điểm $M$ là bao nhiêu mét (làm tròn đến hàng phần chục)?
Bài giải:
Tiệm cận đứng $x=1\Rightarrow b=-1$; đồ thị qua $(2;3)\Rightarrow a=1$. Vậy $(C):y=\dfrac{x+1}{x-1}$ với $x>1$.
Với $M\left(x_0;\dfrac{x_0+1}{x_0-1}\right)$: $d_1+d_2=\dfrac{(2x_0^2-5x_0+5)+(x_0^2-x_0+4)}{\sqrt{5}(x_0-1)}=\dfrac{3}{\sqrt{5}}\left(x_0-1+\dfrac{2}{x_0-1}\right)$.
Cô-si: nhỏ nhất khi $(x_0-1)^2=2\Rightarrow x_0=1+\sqrt{2}$, $y_0=1+\sqrt{2}$.
$OM=\sqrt{2}\,(1+\sqrt{2})=2+\sqrt{2}\approx3{,}414$ (đơn vị), tức $\approx34{,}1$ m.
Vậy khoảng cách là $34{,}1$ m.

### 1.3. Bài toán tối ưu thực tế — cách làm chung

##PP
Bước 1: Gọi ẩn và đặt điều kiện.
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất (đạo hàm, bảng biến thiên hoặc đỉnh parabol) và kết luận.

##CY
Nhớ so sánh giá trị tại các đầu mút của đoạn. Thi trắc nghiệm có thể dò nhanh bằng chức năng bảng giá trị (TABLE) của máy tính.

### 1.4. Tối ưu hình học thực tế

[ẢNH: T11200000010625]

##VD
Từ một tấm bìa hình vuông cạnh $12$ cm, người ta cắt bỏ ở bốn góc bốn hình vuông bằng nhau cạnh $x$ (cm) rồi gấp lên thành một chiếc hộp không nắp (hình vẽ). Thể tích lớn nhất của chiếc hộp bằng bao nhiêu $\text{cm}^3$?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Cạnh hình vuông cắt bỏ là $x$ (cm), $0<x<6$.
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- Đáy hộp là hình vuông cạnh $12-2x$, cao $x$: $V(x)=x(12-2x)^2$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- $V'(x)=(12-2x)(12-6x)=0\Rightarrow x=2$, $V'$ đổi dấu từ $+$ sang $-$ tại $x=2$.
- $V(2)=2\cdot8^2=128$.
Vậy thể tích lớn nhất là $128\ \text{cm}^3$.

[ẢNH: T11200000010623]

##VD
Một nhà máy điện đặt tại vị trí $A$ trên bờ biển (coi bờ biển là một đường thẳng). Cần kéo đường dây điện từ $A$ ra một hòn đảo tại vị trí $C$. Khoảng cách ngắn nhất từ $C$ đến bờ biển là $CB=1$ km, khoảng cách $AB=4$ km (hình vẽ). Người ta kéo dây trên bờ từ $A$ đến điểm $M$ thuộc đoạn $AB$, rồi kéo dây dưới nước từ $M$ thẳng đến $C$. Chi phí lắp đặt mỗi km dây trên bờ là $40$ triệu đồng, mỗi km dây dưới nước là $50$ triệu đồng. Chi phí lắp đặt nhỏ nhất bằng bao nhiêu triệu đồng?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Đặt $BM=x$ (km), $0\le x\le4$.
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- $AM=4-x$, $MC=\sqrt{x^2+1}$: chi phí $f(x)=40(4-x)+50\sqrt{x^2+1}$ (triệu đồng).
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- $f'(x)=-40+\dfrac{50x}{\sqrt{x^2+1}}=0\Leftrightarrow x=\dfrac{4}{3}$.
- $f(0)=210$, $f\left(\dfrac{4}{3}\right)=190$, $f(4)\approx206{,}2$.
Vậy chi phí nhỏ nhất là $190$ triệu đồng.

[ẢNH: T1120000003130]

##VD
Người ta muốn xây dựng đường đi giữa hai thành phố $A$ và $B$ cách nhau một con sông. Người ta xây dựng một cây cầu $EF$ bắc qua sông dài $2$ km biết rằng thành phố $A$ cách con sông một khoảng là $4$ km và thành phố $B$ cách con sông một khoảng là $22$ km (hình vẽ), biết $HE+KF=6$ km. Hỏi chi phí thấp nhất người ta xây được đoạn đường (đi theo đường $AEFB$) kể cả cầu bắc qua sông giữa hai thành phố là bao nhiêu biết rằng xây cầu tốn $50$ tỷ đồng cho mỗi km và $1$ tỷ đồng cho mỗi km trên đất liền? (kết quả làm tròn đến hàng đơn vị)
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Đặt $HE=x$ (km) thì $KF=6-x$, $0\le x\le6$.
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- Chi phí (tỷ đồng): $T(x)=\sqrt{16+x^2}+\sqrt{484+(6-x)^2}+2\cdot50$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- $T'(x)=0\Leftrightarrow\dfrac{x}{\sqrt{16+x^2}}=\dfrac{6-x}{\sqrt{484+(6-x)^2}}\Leftrightarrow\dfrac{x}{4}=\dfrac{6-x}{22}\Leftrightarrow x=\dfrac{12}{13}$.
- $T\left(\dfrac{12}{13}\right)=\sqrt{712}+100\approx126{,}68$; $T(0)\approx126{,}80$; $T(6)\approx129{,}21$.
Vậy chi phí thấp nhất khoảng $127$ tỷ đồng.

### 1.5. Tối ưu kinh tế — lợi nhuận, doanh thu

##VD
Một cơ sở sản xuất khăn mặt đang bán mỗi chiếc khăn với giá 40.000 đồng một chiếc và mỗi tháng cơ sở bán được trung bình 3.000 chiếc khăn. Cơ sở sản xuất đang có kế hoạch tăng giá bán để có lợi nhận tốt hơn. Sau khi tham khảo thị trường, người quản lý thấy rằng nếu từ mức giá 40.000 đồng mà cứ tăng giá thêm 1.000 đồng thì mỗi tháng sẽ bán ít hơn 100 chiếc. Biết vốn sản xuất một chiếc khăn không thay đổi là 22.000 đồng. Để đạt lợi nhuận lớn nhất thì mỗi chiếc khăn cần tăng thêm x đồng. Tính giá trị của x.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi $t$ là số lần tăng giá, mỗi lần $1000$ đồng ($0\le t\le30$).
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- Lãi mỗi chiếc $18000+1000t$, số khăn bán được $3000-100t$.
- Lợi nhuận: $L(t)=(18000+1000t)(3000-100t)=-100000t^2+1200000t+54000000$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- $L$ lớn nhất tại đỉnh $t=\dfrac{1200000}{200000}=6$.
Vậy $x=6\cdot1000=6000$.

##VD
Anh An thành lập một công ty sản xuất in ấn Sách Giáo Khoa chương trình "Cánh diều". Nhằm tạo điều kiện cho các nhà sách tiêu thụ giá hợp lí, đơn giá mỗi bộ sách ban đầu được biểu diễn theo hàm $p\left( x \right)=240-3x$ (nghìn đồng) với $x$ là số lượng từng bộ sách bán ra và tổng chi phí sản xuất được biểu diễn theo hàm $C\left( x \right)=75+\left( 80+T \right)x-x^{2}$ (nghìn đồng) với mọi $x$ thỏa mãn $0\le x\le 40$, trong đó $T$ (nghìn đồng) là mức thuế giá trị gia tăng VAT phải đóng trên từng số lượng bộ sách sản xuất ra mà công ty anh An phải chi trả. Xem như công ty anh An sản xuất đều đặn trong điều kiện lí tưởng, khi lợi nhuận của công ty đạt giá trị cao nhất thì tổng mức thuế phải chi trả cũng đồng thời cao nhất. Khi đó mức thuế của mỗi bộ sách mà công ty phải trả là bao nhiêu (Đơn vị: nghìn đồng)?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- $x$ là số bộ sách ($0\le x\le40$), $T$ là thuế mỗi bộ.
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- Lợi nhuận: $L(x)=x(240-3x)-C(x)=-2x^2+(160-T)x-75$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- $L$ lớn nhất tại $x=\dfrac{160-T}{4}$.
- Tổng thuế khi đó: $S=T\cdot x=\dfrac{T(160-T)}{4}$, lớn nhất khi $T=80$ (lúc này $x=20$, thoả mãn).
Vậy mức thuế mỗi bộ sách là $80$ nghìn đồng.

# PHẦN 2. VECTƠ VÀ HỆ TRỤC TOẠ ĐỘ TRONG KHÔNG GIAN

### 2.1. Ba điểm thẳng hàng — giao điểm với mặt phẳng toạ độ

##PP
$A,B,N$ thẳng hàng $\Leftrightarrow N=A+t\overrightarrow{AB}$.
$N\in(Oxy)\Leftrightarrow z_N=0$ (tương tự $(Oyz)$: $x_N=0$; $(Oxz)$: $y_N=0$), từ đó tìm $t$.

##VD
Trong không gian $Oxyz$, cho hai điểm $A(4;2;-1)$, $B(1;-1;2)$. Điểm $N(a;b;0)$ thuộc mặt phẳng $(Oxy)$ sao cho $A,B,N$ thẳng hàng. Khi đó giá trị $P=a+2b$ bằng bao nhiêu?
Bài giải:
$\overrightarrow{AB}=(-3;-3;3)$, $N=A+t\overrightarrow{AB}=(4-3t;\,2-3t;\,-1+3t)$.
$z_N=0\Rightarrow t=\dfrac{1}{3}\Rightarrow N(3;1;0)$.
Vậy $P=3+2\cdot1=5$.

[ẢNH: T1120000003370]

##VD
Với hệ trục tọa độ $Oxyz$ sao cho $O$ nằm trên mặt nước, mặt phẳng $(Oxy)$ là mặt nước, trục $Oz$ hướng lên trên (đơn vị đo: mét), một con chim bói cá đang ở vị trí cách mặt nước $2{,}5$ m, cách mặt phẳng $(Oxz),(Oyz)$ lần lượt là $5$ m và $3$ m phóng thẳng xuống vị trí con cá, biết con cá cách mặt nước $90$ cm và cách mặt phẳng $(Oxz),(Oyz)$ lần lượt là $4$ m và $3{,}5$ m. Biết tọa độ điểm $B(x;y;z)$ là lúc chim bói cá vừa tiếp xúc với mặt nước. Tính tổng $x-y+z$. (Kết quả lấy tròn đến hai chữ số thập phân)
Bài giải:
Chim ở $C(3;5;2{,}5)$, cá ở $A(3{,}5;4;-0{,}9)$; $\overrightarrow{CA}=(0{,}5;-1;-3{,}4)$.
$B=C+t\overrightarrow{CA}$, $z_B=0\Rightarrow2{,}5-3{,}4t=0\Rightarrow t=\dfrac{25}{34}$.
$x-y+z=\left(3+\dfrac{25}{68}\right)-\left(5-\dfrac{25}{34}\right)+0=-\dfrac{61}{68}\approx-0{,}90$.
Vậy $x-y+z\approx-0{,}90$.

### 2.2. Vật chuyển động thẳng đều theo một vectơ

##TC
Vật xuất phát từ $A$, đi theo hướng $\vec{u}$ với tốc độ $v$: sau thời gian $t$ vật ở $M=A+\dfrac{vt}{|\vec{u}|}\,\vec{u}$.

##VD
Trong không gian với hệ tọa độ $Oxyz$ (đơn vị trên mỗi trục là mét), một flycam đang ở vị trí $A(10;20;30)$ thì bay thẳng theo hướng của vectơ $\overrightarrow{u}=(2;1;2)$ với tốc độ không đổi $6$ m/s. Sau $10$ giây, flycam ở vị trí $B(a;b;c)$. Tính $a+b+c$.
Bài giải:
Quãng đường bay được: $6\cdot10=60$ m; $|\vec{u}|=3$.
$\overrightarrow{AB}=\dfrac{60}{3}\vec{u}=(40;20;40)\Rightarrow B(50;40;70)$.
Vậy $a+b+c=160$.

##VD
Trong một cuộc diễn tập phòng không, một bệ phóng tên lửa phòng không được đặt tại vị trí $O\left( 0;0;0 \right)$(trong không gian $Oxyz$ với đơn vị trên các trục tính theo ki-lô-mét) có tầm bắn tối đa là 40 km và tên lửa được phóng ra với vận tốc không đổi 500 m/s. Một máy bay không người lái bay theo một đường thẳng có vec tơ chỉ phương $\overrightarrow{u}=\left( 3;-4;0 \right)$ với vận tốc không đổi 900 km/h. Khi phát hiện máy bay không người lái tại vị trí $A\left( -33;12;18 \right)$ thì tên lửa rời bệ phóng, khai hỏa và đã bắn hạ được mục tiêu tại điểm $B$. Hỏi khoảng cách từ bệ phóng tên lửa đến vị trí máy bay không người lái bị bắn hạ bằng bao nhiêu ki-lô-mét? (Giả sử cả máy bay không người lái và tên lửa đều bay theo đường thẳng và không chịu tác động của trọng lực hay lực cản không khí).
Bài giải:
$500$ m/s $=1800$ km/h $=2\cdot900$ km/h nên tên lửa đi được gấp đôi máy bay: $OB=2AB$.
Đặt $AB=s$: $B\left(-33+\dfrac{3s}{5};\,12-\dfrac{4s}{5};\,18\right)$.
$OB^2=4s^2\Leftrightarrow3s^2+58{,}8s-1557=0\Leftrightarrow s=15$ (vì $s>0$).
$B(-24;0;18)$, $OB=\sqrt{576+324}=30<40$ km (trong tầm bắn).
Vậy khoảng cách là $30$ km.

### 2.3. Khoảng cách giữa hai vật chuyển động

##PP
Viết toạ độ hai vật theo thời gian $t$.
Tính $d^2(t)$ — một tam thức bậc hai theo $t$ — rồi tìm giá trị nhỏ nhất (hoặc giải bất phương trình theo yêu cầu).

[ẢNH: T1120000003196]

##VD
Cho hình lập phương $ABCD.A'B'C'D'$ có cạnh bằng 20 cm. Hai chú kiến vàng và đen xuất phát cùng một lúc tại các vị trí $A$ và $D$, kiến vàng đi từ $A$ đến $D'$ với vận tốc 2 cm/s và kiến đen đi từ $D$ đến $B$ với vận tốc 3 cm/s. Hỏi khoảng cách ngắn giữa hai chú kiến là bao nhiêu cm. Viết kết quả làm tròn đến hàng phần chục.
Bài giải:
Gốc $A$: $B(20;0;0)$, $D(0;20;0)$, $D'(0;20;20)$.
Sau $t$ giây: kiến vàng $P(0;\sqrt{2}t;\sqrt{2}t)$, kiến đen $Q\left(\dfrac{3t}{\sqrt{2}};\,20-\dfrac{3t}{\sqrt{2}};\,0\right)$.
$PQ^2=19t^2-100\sqrt{2}t+400$, nhỏ nhất tại $t=\dfrac{50\sqrt{2}}{19}$.
$PQ_{\min}=\sqrt{400-\dfrac{5000}{19}}\approx11{,}7$.
Vậy khoảng cách ngắn nhất là $11{,}7$ cm.

[ẢNH: T112070311024]

##VD
Trạm kiểm soát không lưu đang theo dõi hai máy bay. Giả sử trong không gian với hệ trục tọa độ $Oxyz$, đơn vị đo lấy theo kilomet, tại cùng một thời điểm theo dõi ban đầu; máy bay thứ nhất ở tọa độ $A(0; 35; 10)$, bay theo hướng vectơ $\vec{v_1} = (3; 4; 0)$ với tốc độ không đổi $900(\text{km/h})$ và máy bay thứ hai ở tọa độ $B(31; 10; 11)$, bay theo hướng vectơ $\vec{v_2} = (5; 12; 0)$ với tốc độ không đổi $910(\text{km/h})$. Biết rằng khoảng cách an toàn tối thiểu giữa hai máy bay là 5 hải lý (khoảng $9,3 \text{ km}$). Nếu hai máy bay tiếp tục duy trì hướng và tốc độ bay như trên thì sau ít nhất bao nhiêu phút (kể từ thời điểm theo dõi ban đầu), hai máy bay vi phạm khoảng cách an toàn (kết quả làm tròn đến hàng phần trăm)?
Bài giải:
Vận tốc: $\vec{v}_1=900\cdot\dfrac{(3;4;0)}{5}=(540;720;0)$, $\vec{v}_2=910\cdot\dfrac{(5;12;0)}{13}=(350;840;0)$.
Sau $t$ giờ: $P_1(540t;\,35+720t;\,10)$, $P_2(31+350t;\,10+840t;\,11)$.
$d^2=(31-190t)^2+(120t-25)^2+1=50500t^2-17780t+1587$.
$d^2\le9{,}3^2\Leftrightarrow50500t^2-17780t+1500{,}51\le0\Rightarrow t\ge t_1\approx0{,}1403$ (giờ).
Vậy sau ít nhất $0{,}1403\cdot60\approx8{,}42$ phút.

### 2.4. Hợp lực — vật cân bằng

##TC
Hợp lực: $\vec{F}=\vec{F}_1+\vec{F}_2+\vec{F}_3$; vật cân bằng khi tổng các lực (kể cả trọng lực) bằng $\vec{0}$.
$|\vec{F}_1+\vec{F}_2|^2=F_1^2+F_2^2+2F_1F_2\cos(\vec{F}_1,\vec{F}_2)$.
Ba lực đôi một vuông góc: $|\vec{F}|=\sqrt{F_1^2+F_2^2+F_3^2}$.

[ẢNH: T1120000003568]

##VD
Có ba lực cùng tác động vào một cái bàn như hình vẽ. Trong đó hai lực $\vec F_1,\vec F_2$ tạo với nhau một góc $100^\circ$ và có độ lớn lần lượt là $9N$ và $4N$, lực $\vec F_3$ vuông góc hai lực $\vec F_1,\vec F_2$ và có độ lớn $7N$. Độ lớn hợp lực của ba lực trên là $a\,(N)$, tìm giá trị của $a$ (làm tròn số đến hàng đơn vị).
Bài giải:
$|\vec{F}_1+\vec{F}_2|^2=81+16+2\cdot9\cdot4\cos100^\circ\approx84{,}50$.
$\vec{F}_3$ vuông góc với $\vec{F}_1,\vec{F}_2$ nên $|\vec{F}|^2\approx84{,}50+49=133{,}50$.
Vậy $a\approx\sqrt{133{,}5}\approx12$.

[ẢNH: T112070109005]

##VD
Một tấm gỗ tròn được treo song song với mặt phẳng nằm ngang bởi ba sợi dây không giãn xuất phát từ điểm $O$ trên trần nhà và lần lượt buộc vào ba điểm $A$, $B$, $C$ trên tấm gỗ tròn sao cho các lực căng $F_1$, $F_2$, $F_3$ lần lượt trên mỗi dây $OA$, $OB$, $OC$ đôi một vuông góc với nhau và có độ lớn $|F_1| = |F_2| = |F_3| = 10$ (N) (xem hình vẽ).
Tính trọng lượng $P$ của tấm gỗ tròn đó.
Bài giải:
Tấm gỗ cân bằng nên $P=|\vec{F}_1+\vec{F}_2+\vec{F}_3|$.
Ba lực đôi một vuông góc: $P=\sqrt{10^2+10^2+10^2}=10\sqrt{3}$.
Vậy $P=10\sqrt{3}$ N.

[ẢNH: T1120000003023]

##VD
Một chiếc điện thoại iPhone được đặt trên một giá đỡ có ba chân với điểm đặt $S(0;0;20)$ và các điểm chạm mặt đất của ba chân lần lượt là $A(0;-6;0)$, $B(3\sqrt3;3;0)$, $C(-3\sqrt3;3;0)$ (đơn vị cm). Cho biết điện thoại có trọng lượng là $2$ N và ba lực tác dụng lên giá đỡ được phân bố như hình vẽ bên dưới là ba lực $\vec F_1,\vec F_2,\vec F_3$ có độ lớn bằng nhau. Biết tọa độ của lực $\vec F_1=(a;b;c)$. Khi đó giá trị $T=2a+5b+6c$ bằng bao nhiêu?
Bài giải:
$SA=SB=SC$ nên $\vec{F}_i=k\,\overrightarrow{SX}$ với cùng $k>0$; $\vec{F}_1=k(0;-6;-20)$.
Tổng thành phần thẳng đứng bằng trọng lực: $3\cdot(-20k)=-2\Rightarrow k=\dfrac{1}{30}$.
$\vec{F}_1=\left(0;-\dfrac{1}{5};-\dfrac{2}{3}\right)$.
Vậy $T=0-1-4=-5$.

[ẢNH: T112070109001]

##VD
Một chiếc ô tô được đặt trên mặt đáy dưới của một khung sắt có dạng hình hộp chữ nhật với đáy trên là hình chữ nhật $ABCD$, mặt phẳng $(ABCD)$ song song với mặt phẳng nằm ngang. Khung sắt đó được buộc vào móc $E$ của chiếc cần cẩu sao cho các đoạn dây cáp $EA, EB, EC, ED$ có độ dài bằng nhau và cùng tạo với mặt phẳng $(ABCD)$ một góc bằng $60^\circ$. Chiếc cần cẩu kéo khung sắt lên theo phương thẳng đứng. Tính trọng lượng của chiếc xe ô tô (làm tròn đến hàng đơn vị), biết rằng các lực căng $F_1, F_2, F_3, F_4$ đều có cường độ là $4700$ N và trọng lượng của khung sắt là $3000$ N.
Bài giải:
Mỗi dây tạo với mặt phẳng ngang góc $60^\circ$: thành phần thẳng đứng $4700\sin60^\circ=2350\sqrt{3}$ N.
Cân bằng: $4\cdot2350\sqrt{3}=P_{xe}+3000\Rightarrow P_{xe}=9400\sqrt{3}-3000\approx13281$.
Vậy trọng lượng ô tô khoảng $13281$ N.

# PHẦN 3. CÁC SỐ ĐẶC TRƯNG ĐO MỨC ĐỘ PHÂN TÁN CỦA MẪU SỐ LIỆU GHÉP NHÓM

### 3.1. Khoảng biến thiên

##TC
Mẫu ghép nhóm $[a_1;a_2),\ldots,[a_k;a_{k+1})$: khoảng biến thiên $R=a_{k+1}-a_1$ (đầu mút phải nhóm cuối trừ đầu mút trái nhóm đầu).

##CY
Nhóm đầu, nhóm cuối là các nhóm có tần số khác $0$. Khoảng biến thiên của mẫu gốc $=$ giá trị lớn nhất $-$ giá trị nhỏ nhất.

##VD
Mỗi ngày bác Bình đều đi bộ để rèn luyện sức khoẻ. Quãng đường đi bộ mỗi ngày (đơn vị: $km$) của bác Bình trong $20$ ngày được thống kê lại ở bảng sau:
$\begin{array}{|c|c|c|c|c|c|} \hline \text{Quãng đường} & [2,7;3,0) & [3,0;3,3) & [3,3;3,6) & [3,6;3,9) & [3,9;4,2) \\ \hline \text{Số ngày} & 3 & 6 & 5 & 4 & 2 \\ \hline \end{array}$
Khoảng biến thiên của mẫu số liệu ghép nhóm trên bằng
A. $1,2$.
B. $0,362$.
C. $3,39$.
D. $1,5$.
Bài giải:
$R=4{,}2-2{,}7=1{,}5$.
Vậy chọn D.

##VD
Thống kê số thẻ vàng của mỗi câu lạc bộ bóng đá trong giải V-League 2023 (gồm $14$ đội bóng) cho kết quả sau:
$\begin{array}{|c|c|c|c|c|c|c|} \hline 49 & 79 & 59 & 52 & 68 & 73 & 45 \\ \hline 39 & 61 & 60 & 59 & 52 & 41 & 40 \\ \hline \end{array}$
Tìm khoảng biến thiên của mẫu số liệu ghép nhóm có độ dài bằng nhau với nhóm đầu tiên là $[30;40)$?
Bài giải:
Nhóm dài $10$: $[30;40),[40;50),\ldots,[70;80)$ (vì giá trị lớn nhất là $79$).
$R=80-30=50$.
Vậy $R=50$.

##VD
Người ta tiến hành đo chiều cao ( đươn vị: cm) của mẫu cây ở vườn thì thu kết quả sau:
$67\ \ \ 41\ \ \ \ 42\ \ \ \ 43\ \ \ \ 42\ \ \ \ 54\ \ \ \ 45\ \ \ \ 46\ \ \ \ \ 47\ \ \ \ \ 50\ \ \ \ \ 46\ \ \ \ \ 48\ \ \ \ \ 68\ \ \ \ \ 69\ \ \ \ 50\ \ \ 48\ \ \ \ 55\ \ \ \ 60\ \ \ \ 65\ \ 68$
Người ta ghép nhóm mẫu số liệu trên thành các nhóm có độ dài bằng nhau với nhóm đầu tiên là $\left[ 40;45 \right)$ . Hãy tìm hiệu giữa khoảng biến thiên của mẫu số liệu ghép nhóm và mẫu số liệu gốc.
A. $28$
B. $2.$
C. $5$
D. $3$
Bài giải:
Mẫu gốc: $R=69-41=28$.
Mẫu ghép nhóm: $[40;45),\ldots,[65;70)$ nên $R=70-40=30$.
Hiệu: $30-28=2$.
Vậy chọn B.

### 3.2. Số trung bình

##TC
Giá trị đại diện của nhóm $[a_i;a_{i+1})$: $x_i=\dfrac{a_i+a_{i+1}}{2}$.
Số trung bình: $\overline{x}=\dfrac{n_1x_1+n_2x_2+\ldots+n_kx_k}{n}$.

##VD
Thành tích môn nhảy cao của các vận động viên tại một giải điền kinh dành cho học sinh trung học phổ thông được cho ở bảng phân bố ghép lớp sau.
$\begin{array}{|c|c|c|c|c|}\hline\text{Mức xà (cm)}&[170;172)&[172;174)&[174;176)&[176;178)\\\hline\text{Số vận động viên}&3&10&6&1\\\hline\end{array}$
Mức xà trung bình của các vận động viên bằng
A. $173{,}55$ cm.
B. $174$ cm.
C. $173{,}5$ cm.
D. $173{,}45$ cm.
Bài giải:
Giá trị đại diện $171;173;175;177$, tần số $3;10;6;1$, $n=20$.
$\overline{x}=\dfrac{171\cdot3+173\cdot10+175\cdot6+177\cdot1}{20}=173{,}5$.
Vậy chọn C.

[ẢNH: T1120000003582]

##VD
Kết quả khảo sát thời gian sử dụng liên tục (đơn vị: giờ) từ lúc sạc đầy cho đến khi hết pin của một số máy vi tính cùng loại được mô tả bằng biểu đồ bên. Hãy xác định số trung bình của thời gian sử dụng pin.
A. $\frac{37}{5}$.
B. $\frac{25}{3}$.
C. $\frac{23}{3}$.
D. $\frac{73}{10}$.
Bài giải:
Nhóm $[7{,}2;7{,}4),\ldots,[7{,}8;8{,}0)$ có tần số $2;4;7;5$, $n=18$.
$\overline{x}=\dfrac{2\cdot7{,}3+4\cdot7{,}5+7\cdot7{,}7+5\cdot7{,}9}{18}=\dfrac{23}{3}$.
Vậy chọn C.

### 3.3. Tứ phân vị, khoảng tứ phân vị

##TC
$Q_1,Q_2,Q_3$ ở vị trí $\dfrac{n}{4}$, $\dfrac{2n}{4}$, $\dfrac{3n}{4}$; nhóm chứa $Q_k$ là nhóm đầu tiên có tần số tích luỹ $\ge\dfrac{kn}{4}$.
$Q_k=u_m+\dfrac{\frac{kn}{4}-C_{m-1}}{n_m}\cdot(u_{m+1}-u_m)$, với $[u_m;u_{m+1})$ là nhóm chứa $Q_k$, $n_m$ là tần số của nhóm, $C_{m-1}$ là tần số tích luỹ của nhóm đứng trước.
Khoảng tứ phân vị: $\Delta_Q=Q_3-Q_1$.

##VD
Thời gian hoàn thành một bài tập khó (đơn vị là phút) của học sinh nữ lớp 12E thu được kết quả thống kê sau:
$\begin{array}{|c|c|c|c|c|c|} \hline \text{Thời gian (phút)} & [0;4) & [4;8) & [8;12) & [12;16) & [16;20) \\ \hline \text{Số học sinh} & 2 & 4 & 7 & 4 & 3 \\ \hline \end{array}$
Nhóm chứa tứ phân vị $Q_{3}$ của bảng mẫu ghép nhóm trên có tần số là?
A. $15$.
B. $4$.
C. $17$.
D. $13$.
Bài giải:
$n=20$, $\dfrac{3n}{4}=15$; tần số tích luỹ $2;6;13;17;20$.
$13<15\le17$ nên $Q_3\in[12;16)$, nhóm này có tần số $4$.
Vậy chọn B.

##VD
Khảo sát thời gian xem điện thoại trong một ngày của một số học sinh khối 11 thu được mẫu số liệu ghép nhóm sau: (Thời gian (phút): $[0;20)$, $[20;40)$, $[40;60)$, $[60;80)$, $[80;100)$; Số học sinh: 5, 9, 12, 10, 6). Nhóm chứa tứ phân vị thứ nhất là
A. $[40;60)$.
B. $[60;80)$.
C. $[20;40)$.
D. $[0;20)$.
Bài giải:
$n=42$, $\dfrac{n}{4}=10{,}5$; tần số tích luỹ $5;14;\ldots$ nên $Q_1\in[20;40)$.
Vậy chọn C.

[ẢNH: T1120000003623]

##VD
Hình dưới là biểu đồ biểu diễn Số lượng xuất khẩu gạo (đơn vị: triệu tấn) của Việt Nam giai đoạn 1989-2015. Tứ phân vị thứ nhất của mẫu số liệu cho bởi biểu đồ trên thuộc khoảng nào sau đây?
A. $[1;2)$.
B. $[4;5)$.
C. $[3;4)$.
D. $[2;3)$.
Bài giải:
Mẫu có $27$ giá trị (1989–2015); $Q_1$ là trung vị của $13$ giá trị nhỏ nhất, tức giá trị thứ $7$.
Sắp xếp tăng: $1{,}02;\ 1{,}37;\ 1{,}48;\ 1{,}62;\ 1{,}93;\ 1{,}96;\ 2{,}02;\ldots$ nên $Q_1=2{,}02\in[2;3)$.
Vậy chọn D.

##VD
Người ta thống kê chiều cao của 40 học sinh lớp 12A ta được bảng sau:
$\begin{array}{|c|c|c|c|c|c|c|}\hline \text{Chiều cao (cm)} & [150;155) & [155;160) & [160;165) & [165;170) & [170;175) & [175;180]\\\hline \text{Số học sinh} & 5 & 6 & 10 & 8 & 6 & 5\\\hline\end{array}$
Tứ phân vị thứ 2 của mẫu số liệu trên là:
A. 165.
B. 162,5.
C. 164.
D. 164,5.
Bài giải:
$n=40$, tần số tích luỹ $5;11;21;29;35;40$; $\dfrac{2n}{4}=20$ nên $Q_2\in[160;165)$.
$Q_2=160+\dfrac{20-11}{10}\cdot5=164{,}5$.
Vậy chọn D.

##VD
Mẫu số liệu ghép nhóm thống kê mức lương của một công ty (đơn vị: triệu đồng) được cho trong bảng dưới đây.
$\begin{array}{|c|c|c|c|c|c|}\hline \text{Nhóm (triệu đồng)} & [6;8) & [8;10) & [10;12) & [12;14) & [14;16)\\\hline \text{Tần số} & 6 & 14 & 18 & 10 & 2\\\hline\end{array}$ ($n=50$)
Tìm tứ phân vị thứ nhất của mẫu số liệu ghép nhóm (làm tròn đến hàng phần trăm).
Bài giải:
Tần số tích luỹ $6;20;38;48;50$; $\dfrac{n}{4}=12{,}5$ nên $Q_1\in[8;10)$.
$Q_1=8+\dfrac{12{,}5-6}{14}\cdot2\approx8{,}93$.
Vậy $Q_1\approx8{,}93$.

##VD
Khảo sát thời gian xem ti vi trong một ngày của một số học sinh khối 12 thu được mẫu số liệu ghép nhóm sau:
$\begin{array}{|c|c|c|c|c|c|} \hline \text{Thời gian (phút)} & [0;20) & [20;40) & [40;60) & [60;80) & [80;100) \\ \hline \text{Số học sinh} & 5 & 9 & 12 & 10 & 6 \\ \hline \end{array}$
Tứ phân vị thứ ba của mẫu số liệu ghép nhóm trên là
A. $81$.
B. $71$.
C. $61$.
D. $91$.
Bài giải:
Tần số tích luỹ $5;14;26;36;42$; $\dfrac{3n}{4}=31{,}5$ nên $Q_3\in[60;80)$.
$Q_3=60+\dfrac{31{,}5-26}{10}\cdot20=71$.
Vậy chọn B.

##VD
Cho bảng thống kê doanh số bán hàng của $30$ cửa hàng của một chuỗi siêu thị mini trong một ngày như sau:
$\begin{array}{|c|c|c|c|c|c|c|} \hline \text{Doanh số (triệu đồng)} & [20;30) & [30;40) & [40;50) & [50;60) & [60;70) & [70;80) \\ \hline \text{Số cửa hàng} & 2 & 5 & 10 & 8 & 4 & 1 \\ \hline \end{array}$
Khoảng tứ phân vị của mẫu số liệu trên là
A. $60$.
B. $10$.
C. $16,375$.
D. $26,375$.
Bài giải:
$n=30$, tần số tích luỹ $2;7;17;25;29;30$.
$Q_1=40+\dfrac{7{,}5-7}{10}\cdot10=40{,}5$; $Q_3=50+\dfrac{22{,}5-17}{8}\cdot10=56{,}875$.
$\Delta_Q=56{,}875-40{,}5=16{,}375$.
Vậy chọn C.

##VD
Khi thống kê điểm kiểm tra học kì 1 môn Toán khối 12 ở một trường phổ thông, người ta tổng hợp kết quả bằng một mẫu số liệu ghép nhóm. Mẫu số liệu ghép nhóm đó có tứ phân vị thứ nhất, tứ phân vị thứ hai, tứ phân vị thứ ba lần lượt là 4,0; 5,5 và 7,0 . Khoảng tứ phân vị của mẫu số liệu ghép nhóm đó bằng bao nhiêu?
A. 5,5
B. 7
C. 4
D. 3
Bài giải:
$\Delta_Q=Q_3-Q_1=7-4=3$.
Vậy chọn D.

### 3.4. Phương sai, độ lệch chuẩn

##TC
Phương sai: $s^2=\dfrac{n_1x_1^2+n_2x_2^2+\ldots+n_kx_k^2}{n}-\overline{x}^2$ ($x_i$ là giá trị đại diện).
Độ lệch chuẩn: $s=\sqrt{s^2}$, cùng đơn vị với số liệu.

##CY
Có thể bấm máy tính ở chế độ thống kê một biến (bật cột tần số): nhập giá trị đại diện và tần số, đọc $\overline{x}$ và $\sigma_x$ (chính là $s$).

##VD
Bạn An rất thích nhảy hiện đại. Thời gian tập nhảy mỗi ngày của bạn An được thống kê lại ở bảng sau:
$\begin{array}{|c|c|c|c|c|c|} \hline \text{Thời gian (phút)} & [20;25) & [25;30) & [30;35) & [35;40) & [40;45) \\ \hline \text{Số ngày} & 6 & 6 & 4 & 1 & 1 \\ \hline \end{array}$
Độ lệch chuẩn của mẫu số liệu ghép nhóm có giá trị gần nhất với giá trị nào dưới đây?
A. $31,25$.
B. $31,26$.
C. $5,4$.
D. $5,6$.
Bài giải:
Giá trị đại diện $22{,}5;27{,}5;32{,}5;37{,}5;42{,}5$, $n=18$.
$\overline{x}=\dfrac{85}{3}$, $s^2=31{,}25\Rightarrow s\approx5{,}59$.
Vậy chọn D.

##VD
Thống kê điểm trung bình môn Toán của một số học sinh lớp 12 được mẫu số liệu sau:
$\begin{array}{|c|c|c|c|c|c|c|c|} \hline \text{Khoảng điểm} & [6,5;7) & [7;7,5) & [7,5;8) & [8;8,5) & [8,5;9) & [9;9,5) & [9,5;10) \\ \hline \text{Tần số} & 8 & 10 & 16 & 24 & 13 & 7 & 4 \\ \hline \end{array}$
Phương sai của mẫu số liệu về điểm trung bình môn Toán của các học sinh đó là
A. $0,616$.
B. $0,785$.
C. $0,78$.
D. $0,609$.
Bài giải:
Giá trị đại diện $6{,}75;7{,}25;\ldots;9{,}75$, $n=82$.
$\overline{x}=\dfrac{333}{41}\approx8{,}12$, $s^2\approx0{,}609$.
Vậy chọn D.

[ẢNH: T1120000003327]

##VD
Biểu đồ sau mô tả kết quả điều tra về mức tiêu thụ nước hàng tháng của hai khu dân cư A và B .
Gọi $S_{A};S_{B}$ lần lượt là độ lệch chuẩn của mẫu số liệu ghép nhóm của khu dân cư A và khu đân cư B. Để so sánh khu dân cư nào có mức tiêu thụ nước đồng đều hơn ta tính $\Delta_{S}=S_{A}-S_{B}$. Nếu $\Delta_{S}<0$ thì mức tiêu thụ nước của khu dân cư A đồng đều hơn, nếu $\Delta_{S}>0$ thì mức tiêu thụ nước của khu dân cư B đồng đều hơn. Tính $\Delta_{S}$ ( kết quả làm tròn tới hàng phần trăm)
Bài giải:
Đọc biểu đồ: khu A có tần số $4;5;3;4;2$ ($n=18$), khu B có $2;5;4;3;1$ ($n=15$); giá trị đại diện $15;25;35;45;55$.
$s_A\approx13{,}25$, $s_B\approx11{,}23$.
Vậy $\Delta_S\approx2{,}02$.

##VD
Hướng tới kỳ thi tốt nghiệp THPT, học sinh hai lớp chất lượng cao 12A và 12B của trường NQH tham gia một kỳ thi thử môn Toán. Kết quả (số học sinh) theo các khoảng điểm như sau:
$\begin{array}{|c|c|c|c|c|c|} \hline \text{Điểm} & [5;6) & [6;7) & [7;8) & [8;9) & \left[9;10\right] \\ \hline \text{Lớp 12A} & 5 & 11 & 13 & 8 & 3 \\ \hline \text{Lớp 12B} & 3 & 5 & 22 & 2 & 8 \\ \hline \end{array}$
Khi so sánh, các giá trị điểm trung bình và độ phân tán điểm đo bằng độ lệch chuẩn (được ước lượng theo công thức cho mẫu số liệu ghép nhóm) của hai lớp. Nhận định nào sau đây đúng?
A. Lớp 12B có điểm trung bình cao hơn và độ phân tán điểm cao hơn lớp 12A.
B. Lớp 12B có điểm trung bình cao hơn và độ phân tán điểm thấp hơn lớp 12A.
C. Lớp 12B có điểm trung bình cao hơn lớp 12A, và độ phân tán điểm của hai lớp bằng nhau.
D. Lớp 12A có điểm trung bình cao hơn lớp 12B, và độ phân tán điểm của hai lớp bằng nhau.
Bài giải:
$\overline{x}_A=7{,}325$, $\overline{x}_B=7{,}675$; $s_A^2=s_B^2=1{,}244375$.
Lớp 12B có điểm trung bình cao hơn, độ phân tán hai lớp bằng nhau.
Vậy chọn C.

### 3.5. Ý nghĩa của phương sai, độ lệch chuẩn

##TC
Phương sai, độ lệch chuẩn càng lớn thì số liệu càng phân tán (càng kém đồng đều).
Các số đặc trưng của mẫu ghép nhóm chỉ xấp xỉ các số đặc trưng của mẫu số liệu gốc.
So sánh độ phân tán bằng độ lệch chuẩn khi hai mẫu cùng đơn vị đo và có số trung bình bằng (xấp xỉ) nhau.

##VD
Trong các mệnh đề sau mệnh đề nào sai ?
A. Độ lệch chuẩn có cùng đơn vị với đơn vị của mẫu số liệu.
B. Khi hai mẫu số liệu ghép nhóm có cùng đơn vị đo và có số trung bình cộng bằng nhau (hoặc xấp xỉ nhau), mẫu số liệu nào có độ lệch chuẩn nhỏ hơn thì mức độ phân tán của các số liệu trong mẫu đó sẽ thấp hơn.
C. Phương sai của mẫu số liệu ghép nhóm xấp xỉ phương sai của mẫu số liệu gốc và được dùng để đo mức độ phân tán của mẫu số liệu ghép nhóm đó
D. Độ lệch chuẩn của mẫu số liệu ghép nhóm luôn bằng độ lệch chuẩn của mẫu số liệu gốc và được dùng để đo mức độ phân tán của mẫu số liệu ghép nhóm đó.
Bài giải:
Độ lệch chuẩn của mẫu ghép nhóm chỉ xấp xỉ, không "luôn bằng" độ lệch chuẩn của mẫu gốc.
Vậy chọn D.

##VD
Khẳng định nào sau đây sai?
A. Độ lệch chuẩn của mẫu số liệu ghép nhóm là căn bậc hai số học của phương sai.
B. Phương sai của mẫu số liệu ghép nhóm là căn bậc hai số học của độ lệch chuẩn.
C. Phương sai càng lớn thì mẫu số liệu càng phân tán.
D. Độ lệch chuẩn càng lớn thì mẫu số liệu càng phân tán.
Bài giải:
Độ lệch chuẩn là căn bậc hai số học của phương sai, không phải ngược lại.
Vậy chọn B.

##VD
Trong các khẳng định sau, khẳng định nào sai?
A. Phương sai luôn luôn lớn hơn độ lệch chuẩn.
B. Phương sai luôn luôn là số không âm.
C. Phương sai là bình phương của độ lệch chuẩn.
D. Phương sai càng lớn thì độ phân tán của các giá trị quanh số trung bình càng lớn.
Bài giải:
Phương sai không phải luôn lớn hơn độ lệch chuẩn: chẳng hạn $s^2=0{,}25$ thì $s=0{,}5>s^2$.
Vậy chọn A.

##VD
Cho các mẫu số liệu ghép nhóm về doanh thu hàng tháng của một cửa hàng bán lẻ và doanh thu hành tháng một siêu thị có độ lệch chuẩn lần lượt là $s_{1}=10,9$ và $s_{2}=15,8$. Biết rằng lợi nhuận trung bình hàng tháng của cửa hàng bán lẻ và siêu thị khác nhau rất nhiều. Trong các khẳng định sau, khẳng định nào sai?
A. Độ lệch chuẩn cho doanh thu của cửa hàng bán lẻ thấp hơn của siêu thị.
B. Phương sai cho doanh thu của siêu thị cao hơn của cửa hàng bán lẻ.
C. Đầu tư vào siêu thị có độ rủi ro cao hơn đầu tư vào cửa hàng bán lẻ.
D. Không thể dựa vào độ lệch chuẩn để so sánh độ rủi ro khi đầu tư vào cửa hàng bán lẻ và siêu thị.
Bài giải:
Doanh thu trung bình hai nơi khác nhau rất nhiều nên không dùng độ lệch chuẩn để so sánh độ rủi ro; khẳng định C sai.
Vậy chọn C.

##VD
Hai mẫu số liệu ghép nhóm thống kê điểm kiểm tra học kì môn toán ở hai lớp 12A và 12B có điểm trung bình bằng nhau, và lần lượt có độ lệch chuẩn là $s_1=1{,}8$ và $s_2=2{,}16$. Hãy chọn phương án đúng trong các phương án sau:
A. Điểm của lớp 12A cao hơn lớp 12B.
B. Điểm của lớp 12A thấp hơn lớp 12B.
C. Điểm của lớp 12A xấp xỉ lớp 12B.
D. Điểm của lớp 12A đồng đều hơn lớp 12B.
Bài giải:
Điểm trung bình bằng nhau, $s_1<s_2$ nên điểm lớp 12A đồng đều hơn.
Vậy chọn D.

# PHẦN 4. NGUYÊN HÀM, TÍCH PHÂN VÀ ỨNG DỤNG

### 4.1. Tích phân hàm nhiều công thức — tích phân đọc từ đồ thị

##TC
$\displaystyle\int_a^c f(x)\,dx=\int_a^b f(x)\,dx+\int_b^c f(x)\,dx$ — tách tại điểm hàm số đổi công thức.
Đồ thị nằm trên trục $Ox$: tích phân bằng diện tích phần nằm dưới đồ thị (phần nằm dưới $Ox$ mang dấu trừ).

##VD
Cho hàm số $f(x)=\left\{ \begin{array}{cc} x^{2}, & x\le 1, \\ \dfrac{1}{x}, & x>1. \end{array} \right.$
a) Chứng tỏ rằng hàm số $f(x)$ liên tục trên $\mathbb{R}$.
b) Tính $\int\limits_{-1}^{2} f(x)dx$.
Bài giải:
a) $\lim\limits_{x\to1^-}f(x)=\lim\limits_{x\to1^+}f(x)=f(1)=1$ nên $f$ liên tục tại $x=1$, do đó liên tục trên $\mathbb{R}$.
b) $\displaystyle\int_{-1}^{2}f(x)\,dx=\int_{-1}^{1}x^2\,dx+\int_{1}^{2}\dfrac{1}{x}\,dx=\dfrac{2}{3}+\ln2$.
Vậy $\displaystyle\int_{-1}^{2}f(x)\,dx=\dfrac{2}{3}+\ln2$.

[ẢNH: T1120000002451]

##VD
Cho hàm số $y=f(x)$ có đồ thị trên đoạn $[0;6]$ như hình vẽ (một phần là nửa đường tròn, một phần là đường gấp khúc). Tích phân $\int\limits_{0}^{7} f(x)dx$ bằng
A. $2\pi+4$.
B. $\pi+4$.
C. $2\pi^{2}+4$.
D. $\pi^{2}+4$.
Bài giải:
Tích phân bằng diện tích: nửa hình tròn bán kính $2$, tam giác trên $[4;6]$, hình chữ nhật trên $[6;7]$.
$\displaystyle\int_0^7f(x)\,dx=\dfrac{1}{2}\pi\cdot2^2+\dfrac{1}{2}\cdot2\cdot2+1\cdot2=2\pi+4$.
Vậy chọn A.

[ẢNH: T1120000005161]

##VD
Cho hàm số $y=f(x)$ liên tục trên $\mathbb R$, gọi $(H)$ là hình phẳng giới hạn bởi nửa đường tròn có bán kính $r=2$ và đồ thị $(C)$ của hàm số $y=f(x)$ như hình vẽ. Biết $(H)$ có diện tích $S=\dfrac{31}{4}$. Ta có $\displaystyle\int_{-2}^{2}f(1-x)\,dx=a\pi+\dfrac b2$, tính $a+b$.
A. $a+b=\dfrac32$.
B. $a+b=\dfrac52$.
C. $a+b=3$.
D. $a+b=-\dfrac52$.
Bài giải:
Đặt $u=1-x$: $\displaystyle\int_{-2}^{2}f(1-x)\,dx=\int_{-1}^{3}f(u)\,du$.
Phần dưới nửa đường tròn (tới trục $Ox$) có diện tích $4\cdot2+2\pi=8+2\pi$.
$\displaystyle\int_{-1}^{3}f(x)\,dx=8+2\pi-\dfrac{31}{4}=2\pi+\dfrac{1}{4}\Rightarrow a=2,\ b=\dfrac{1}{2}$.
Vậy chọn B.

### 4.2. Bài toán chuyển động

##TC
$v(t)=s'(t)$, $a(t)=v'(t)$.
Quãng đường từ thời điểm $t_1$ đến $t_2$ ($v\ge0$): $s=\displaystyle\int_{t_1}^{t_2}v(t)\,dt$; vận tốc trung bình $=\dfrac{s}{t_2-t_1}$.

[ẢNH: T1120000002520]

##VD
Một ô tô đang chạy với vận tốc $10m/s$ thì gặp chướng ngại vật, người lái xe đạp phanh. Từ thời điểm đó, ô tô chuyển động chậm dần đều với vận tốc $v\left( t \right)=-2t+10\left( m/s \right)$, trong đó $t$ là khoảng thời gian tính bằng giây, kể từ lúc bắt đầu đạp phanh. Tính quãng đường ô tô di chuyển được trong $8$ giây cuối cùng.
A. $55m$.
B. $25m$.
C. $50m$.
D. $16m$.
Bài giải:
$v=0\Leftrightarrow t=5$: xe dừng sau $5$ giây phanh.
$8$ giây cuối gồm $3$ giây chạy đều $10$ m/s và $5$ giây phanh.
$s=3\cdot10+\displaystyle\int_0^5(-2t+10)\,dt=30+25=55$ m.
Vậy chọn A.

##VD
Khảo sát chuyển động của xe khách A trong $30$ phút trên một quãng đường ta thu được kết quả: vận tốc $v$ (m/phút) của xe khách theo thời gian $t$ (phút) được biểu diễn bởi hàm số $v(t)=\begin{cases}100t,&0\le t\le10\\20t+800,&10<t\le20\\-10t+1400,&20<t\le30\end{cases}$. Tính vận tốc trung bình của xe khách trong $30$ phút đã khảo sát (kết quả làm tròn đến hàng đơn vị).
Bài giải:
$s=\displaystyle\int_0^{10}100t\,dt+\int_{10}^{20}(20t+800)\,dt+\int_{20}^{30}(-10t+1400)\,dt=5000+11000+11500=27500$ m.
Vận tốc trung bình: $\dfrac{27500}{30}\approx917$ m/phút.
Vậy vận tốc trung bình khoảng $917$ m/phút.

[ẢNH: T112000000160]

##VD
Một vật chuyển động trong $4$giờ với vận tốc $v\left(km/h\right)$ phụ thuộc thời gian $t\left(h\right)$ có đồ thị của vận tốc như hình bên. Trong khoảng thời gian $2$ giờ kể từ khi bắt đầu chuyển động, đồ thị đó là một phần của đường parabol có đỉnh $I\left(2;7\right)$ và trục đối xứng của parabol song song với trục tung, khoảng thời gian còn lại đồ thị là đoạn thẳng $IA$. Tính quãng đường $s$ mà vật di chuyển được trong $4$ giờ đó. (kết quả làm tròn đến hàng phần chục)
Bài giải:
Trên $[0;2]$: $v=a(t-2)^2+7$ qua $(0;3)\Rightarrow v=-t^2+4t+3$.
Trên $[2;4]$: đoạn thẳng $IA$ với $A(4;3)$: $v=-2t+11$.
$s=\displaystyle\int_0^2(-t^2+4t+3)\,dt+\int_2^4(-2t+11)\,dt=\dfrac{34}{3}+10\approx21{,}3$.
Vậy quãng đường khoảng $21{,}3$ km.

[ẢNH: T1120000002510]

##VD
Cho đồ thị biểu diễn vận tốc của hai xe A và B khởi hành cùng một lúc và cùng vạch xuất phát, đi cùng chiều trên một con đường. Biết đồ thị biểu diễn vận tốc của xe A là một đường parabol và đồ thị biểu diễn vận tốc của xe B là một đường thẳng như hình vẽ bên. Hỏi sau 5 giây kể từ lúc xuất phát thì khoảng cách giữa hai xe là bao nhiêu mét? (Làm tròn đến hàng phần chục và biết rằng xe $A$ sẽ dừng lại khi vận tốc bằng $0$).
Bài giải:
Từ đồ thị: $v_A=-20t^2+80t$ (qua $(0;0),(3;60),(4;0)$), $v_B=20t$.
Xe A dừng tại $t=4$: $s_A=\displaystyle\int_0^4(-20t^2+80t)\,dt=\dfrac{640}{3}$; $s_B=\displaystyle\int_0^5 20t\,dt=250$.
Khoảng cách: $250-\dfrac{640}{3}=\dfrac{110}{3}\approx36{,}7$.
Vậy sau $5$ giây hai xe cách nhau khoảng $36{,}7$ m.

##VD
Một chất điểm $A$ xuất phát từ $O$, chuyển động thẳng với vận tốc biến thiên theo thời gian bởi quy luật $v\left( t \right)=\dfrac{1}{120}t^{2}+\dfrac{58}{45}t\left( m/s \right)$, trong đó $t$ (giây) là khoảng thời gian tính từ lúc $A$ bắt đầu chuyển động. Từ trạng thái nghỉ, một chất điểm $B$ cũng xuất phát từ $O$, chuyển động thẳng cùng hướng với $A$ nhưng chậm hơn $3$ giây so với $A$ và có gia tốc bằng $a\left( m/s^{2} \right)$ ($a$ là hằng số). Sau khi $B$ xuất phát được $15$ giây thì đuổi kịp $A$. Vận tốc của $B$ tại thời điểm đuổi kịp $A$ bằng
A. $21\left( m/s \right)$
B. $25\left( m/s \right)$
C. $36\left( m/s \right)$
D. $30\left( m/s \right)$
Bài giải:
Lúc gặp nhau, $A$ đã đi $18$ giây, $B$ đi $15$ giây; $v_B=at$.
$\displaystyle\int_0^{18}\left(\dfrac{t^2}{120}+\dfrac{58t}{45}\right)dt=\int_0^{15}at\,dt\Leftrightarrow225=\dfrac{225a}{2}\Rightarrow a=2$.
$v_B(15)=2\cdot15=30$ m/s.
Vậy chọn D.

### 4.3. Tìm đại lượng khi biết tốc độ thay đổi của nó

##TC
Biết $F'(x)$ thì $F(b)=F(a)+\displaystyle\int_a^b F'(x)\,dx$ (hoặc $F(x)=\int F'(x)\,dx$, hằng số $C$ tìm từ giá trị đã biết).

[ẢNH: T1120000002856]

##VD
Mặt cắt ngang của một ống dẫn khí nóng là hình vành khuyên như hình minh họa dưới đây:
Khí bên trong ống được duy trì ở $150\,{}^{\circ}$. Biết rằng nhiệt độ $T\,\,\left( {}^{\circ}C \right)$ tại điểm $A$ trên thành ống là hàm số của khoảng cách $x$(cm) từ $A$ đến tâm của mặt cắt và $T'\left( x \right)=\text{–}\frac{30}{x}\,\,\,\,\,\left( 6\le x\le 8 \right)$.
Tìm nhiệt độ mặt ngoài của ống.
Bài giải:
$T(8)=T(6)+\displaystyle\int_6^8\left(-\dfrac{30}{x}\right)dx=150-30\ln\dfrac{4}{3}\approx141{,}4$.
Vậy nhiệt độ mặt ngoài của ống khoảng $141{,}4^\circ$C.

[ẢNH: T1120000001327]

##VD
Một cái chậu đựng nước có dạng hình chóp cụt đều, đáy chậu là tam giác đều cạnh bằng $2dm$, miệng chậu là tam giác đều cạnh bằng $5dm$ và chiều cao chậu nước bằng $3dm$. Người ta bơm nước vào chậu với lưu lượng không đổi $\dfrac{\sqrt{3}}{3}$ lít/phút. Tại thời điểm $14$ phút sau khi bơm tốc độ dâng lên của nước trong chậu là $\dfrac{1}{a}$ dm/phút, giá trị của $a$ bằng bao nhiêu?
Bài giải:
Mực nước cao $x$ (dm): cạnh tam giác mặt nước là $x+2$, diện tích $S(x)=\dfrac{\sqrt{3}}{4}(x+2)^2$.
$V(x)=\displaystyle\int_0^x S(u)\,du=\dfrac{\sqrt{3}}{12}\left[(x+2)^3-8\right]$.
Sau $14$ phút: $V=\dfrac{14\sqrt{3}}{3}\Rightarrow(x+2)^3=64\Rightarrow x=2$.
$\dfrac{dV}{dt}=S(x)\cdot\dfrac{dx}{dt}\Rightarrow\dfrac{\sqrt{3}}{3}=4\sqrt{3}\cdot\dfrac{dx}{dt}\Rightarrow\dfrac{dx}{dt}=\dfrac{1}{12}$.
Vậy $a=12$.

### 4.4. Diện tích hình phẳng

##TC
Hình giới hạn bởi $y=f(x)$, $y=g(x)$, $x=a$, $x=b$: $S=\displaystyle\int_a^b|f(x)-g(x)|\,dx$.
Hình có tính đối xứng: tính một phần rồi nhân lên.

[ẢNH: T112000000016]

##VD
Trong một mô hình kinh tế, hàm cung $y=S\left(x\right)$ là giá của một sản phẩm khi nhà sản xuất sẵn sàng bán ra $x$ sản phẩm, hàm cầu $y=D\left(x\right)$ là giá của một sản phẩm khi người tiêu dùng có nhu cầu mua $x$ sản phẩm. Điểm cắt nhau $\left(x_{0};y_{0}\right)$ của đồ thị hàm cầu và hàm cung được gọi là điểm cân bằng thị trường. Các nhà kinh tế gọi thặng dư tiêu dùng là diện tích của hình giới hạn bởi đồ thị hàm cầu, đường ngang $y=y_{0}$ và trục tung. Tương tự, thặng dư sản xuất là diện tích của hình giới hạn bởi đồ thị của hàm cung, đường ngang $y=y_{0}$ và trục tung (Hình vẽ). Xem xét thị trường tấm pin năng lượng mặt trời thế hệ mới được mô hình hóa theo mô hình kinh tế này. Hàm cầu là $p=D\left(x\right)=4-0,2x$ (triệu đồng/tấm). Hàm cung là $p=S\left(x\right)=0,4+0,1x+\dfrac{1}{m}x^{2}$ (triệu đồng/tấm). Trong đó $x$ là sản lượng (đơn vị: nghìn sản phẩm), $p$ là giá bán (đơn vị: triệu đồng/sản phẩm) và $m$ là chỉ số hiệu quả công nghệ ($m>0$). Biết rằng tại trạng thái cân bằng thị trường, thặng dư sản xuất đạt được là $4,2$ tỷ đồng. Tại thời điểm này, thặng dư tiêu dùng là bao nhiêu tỷ đồng?
Bài giải:
Tại điểm cân bằng: $4-0{,}2x_0=0{,}4+0{,}1x_0+\dfrac{x_0^2}{m}\Rightarrow\dfrac{x_0^2}{m}=3{,}6-0{,}3x_0$.
Thặng dư sản xuất: $\displaystyle\int_0^{x_0}\left(y_0-S(x)\right)dx=2{,}4x_0-0{,}15x_0^2=4{,}2\Rightarrow x_0=2$ ($x_0=14$ loại vì khi đó $m<0$).
$y_0=D(2)=3{,}6$; thặng dư tiêu dùng $=\displaystyle\int_0^2(4-0{,}2x-3{,}6)\,dx=0{,}4$.
Vậy thặng dư tiêu dùng là $0{,}4$ tỷ đồng.

[ẢNH: T1120000004922]

##VD
Mặt sàn của một thang máy có dạng hình vuông $ABCD$ cạnh bằng $2$ (m) được lát gạch màu trắng và được trang trí bởi một hình $4$ cánh giống nhau màu sẫm. Khi đặt trong hệ trục tọa độ $Oxy$ với $O$ là tâm hình vuông sao cho $A(1;1)$ thì hai đường cong nối từ $O$ đến $A$ của cánh hình màu sẫm là một phần của đồ thị hàm số $y=x^2$ và $y=ax^3+bx$ (tham khảo hình vẽ sau). Giá trị của tích $a.b$ bằng bao nhiêu, biết rằng diện tích hình màu sẫm chiếm $\dfrac13$ diện tích mặt sàn?
Bài giải:
Hai đường cong qua $A(1;1)$ nên $a+b=1$; mỗi cánh có diện tích $\dfrac{1}{4}\cdot\dfrac{1}{3}\cdot4=\dfrac{1}{3}$.
$\displaystyle\int_0^1\left|ax^3+bx-x^2\right|dx=\left|\dfrac{a}{4}+\dfrac{b}{2}-\dfrac{1}{3}\right|=\left|\dfrac{1}{6}-\dfrac{a}{4}\right|=\dfrac{1}{3}\Rightarrow a=2$ hoặc $a=-\dfrac{2}{3}$.
Theo hình, đường $y=ax^3+bx$ đi xuống dưới trục hoành gần $O$ nên $b<0$: $a=2$, $b=-1$.
Vậy $ab=-2$.

[ẢNH: T1120000001037]

##VD
Viên gạch men dùng để lát nền nhà là một hình vuông có cạnh bằng $80 \left(cm\right)$ (xem hình bên dưới). Mỗi viên gạch có $4$ bông hoa, mỗi bông hoa gồm $4$ cánh hoa. Mỗi cánh hoa (phần màu đậm) là phần giao nhau của hai hình tròn có cùng bán kính và khoảng cách giữa hai tâm là $20\sqrt{2} \left(cm\right)$. Tính diện tích hoa trên mỗi viên gạch (đơn vị ${cm}^{2}$, làm tròn kết quả đến hàng đơn vị).
Bài giải:
Theo hình, mỗi đường tròn có bán kính $R=20$ cm, hai tâm cách nhau $20\sqrt{2}=R\sqrt{2}$ nên mỗi cánh gồm hai viên phân chắn cung $90^\circ$.
Một cánh: $2\left(\dfrac{\pi R^2}{4}-\dfrac{R^2}{2}\right)=200\pi-400$.
$16$ cánh: $S=3200\pi-6400\approx3653$.
Vậy diện tích hoa khoảng $3653\ \text{cm}^2$.

[ẢNH: T1120000001396]

##VD
Người ta lát gạch trang trí một mảnh sân hình chữ nhật có kích thước $28m\times 16m$như hình vẽ bên dưới, trong đó $\left(P_{1}\right),\left(P_{2}\right)$ là hai parabol đối xứng trục với nhau qua trục đối xứng vuông góc với chiều dài của mảnh sân, $\left(C\right)$ là đường tròn có tâm trùng với tâm của mảnh sân và lần lượt có duy nhất một điểm chung với các parabol đó (tham khảo hình vẽ). Chi phí cho phần lát gạch là $240$ nghìn đồng một mét vuông. Trong trường hợp hình tròn $\left(C\right)$ có diện tích lớn nhất thì chi phí lát gạch là bao nhiêu triệu đồng? (kết quả làm tròn tới hàng phần chục)
Bài giải:
Gốc $O$ ở tâm sân, $Ox$ dọc chiều dài: $(P_2):x=ay^2-x_0$ qua $(14;8)\Rightarrow a=\dfrac{14+x_0}{64}$; $(P_1):x=x_0-ay^2$.
$(C)$ chỉ chạm $(P_1)$ tại đỉnh $(x_0;0)$ $\Leftrightarrow$ $OM^2=x^2+\dfrac{x_0-x}{a}$ ($x\le x_0$) nhỏ nhất tại $x=x_0$ $\Leftrightarrow2ax_0\le1\Leftrightarrow x_0^2+14x_0-32\le0\Leftrightarrow x_0\le2$.
Hình tròn lớn nhất: $r=x_0=2$, $a=\dfrac{1}{4}$.
Diện tích lát gạch: $4\displaystyle\int_{2\sqrt{2}}^{8}\left(\dfrac{y^2}{4}-2\right)dy+4\pi=\dfrac{320+32\sqrt{2}}{3}+4\pi\approx134{,}32\ \text{m}^2$.
Chi phí: $134{,}32\cdot0{,}24\approx32{,}2$.
Vậy chi phí lát gạch khoảng $32{,}2$ triệu đồng.

### 4.5. Thể tích khối tròn xoay — một đường cong quay quanh trục

##TC
Quay quanh $Ox$: $V=\pi\displaystyle\int_a^b f^2(x)\,dx$. Quay quanh $Oy$ (với $x=g(y)$): $V=\pi\displaystyle\int_c^d g^2(y)\,dy$.
Vật thể có diện tích thiết diện $S(x)$: $V=\displaystyle\int_a^b S(x)\,dx$.

##PP
Chọn hệ trục: trục quay là $Ox$ (hoặc $Oy$), gốc ở điểm đặc biệt (đỉnh, tâm).
Viết phương trình đường cong theo dữ kiện (đi qua điểm, đỉnh, bán kính).
Lắp vào công thức thể tích.

[ẢNH: T1120000002881]

##VD
Sử dụng tích phân, tính thể tích khối cầu có bán kính $R$.
Bài giải:
Thiết diện vuông góc với $Ox$ tại $x$ là hình tròn bán kính $\sqrt{R^2-x^2}$.
$V=\pi\displaystyle\int_{-R}^{R}(R^2-x^2)\,dx=\dfrac{4}{3}\pi R^3$.
Vậy $V=\dfrac{4}{3}\pi R^3$.

[ẢNH: T112000000524]

##VD
Một ly thủy tinh có hình dạng phần chứa nước là một hình parabol tròn xoay. Hình dạng này được tạo ra bằng cách quay một phần của đường parabol quanh trục đối xứng của nó. Biết phần chứa nước của ly có chiều cao tính từ đáy ly lên đến miệng ly là $10 cm$, đường kính miệng ly là $8 cm$ (chỉ tính phần chứa nước, không tính phần thủy tinh).
Ban đầu, người ta đổ vào ly một lượng nước có thể tích bằng $\dfrac{1}{4}$ thể tích của ly khi nó chứa đầy nước. Sau đó, người ta đổ thêm vào ly một lượng nước có thể tích bằng với lượng nước đã đổ ban đầu. Hỏi sau khi đổ thêm, chiều cao của mực nước trong ly đã tăng thêm bao nhiêu centimet so với lúc ban đầu (làm tròn đến hàng phần trăm)?
Bài giải:
Đỉnh parabol tại $O$: $y=ax^2$ qua $(4;10)\Rightarrow x^2=\dfrac{8}{5}y$.
$V(h)=\pi\displaystyle\int_0^h\dfrac{8}{5}y\,dy=\dfrac{4\pi}{5}h^2$; ly đầy: $V(10)=80\pi$.
$V(h_1)=20\pi\Rightarrow h_1=5$; $V(h_2)=40\pi\Rightarrow h_2=5\sqrt{2}$.
Vậy mực nước tăng thêm $5\sqrt{2}-5\approx2{,}07$ cm.

[ẢNH: T112000000631]

##VD
Một công ty sản xuất kẹo thạch muốn thiết kế một loại vỏ nhựa có dạng hình tròn xoay. Hình này được tạo thành khi quay hình phẳng $\left(H\right)$giới hạn bởi đường parabol $\left(P\right) :y=x^{2}$ và đường thẳng $y=h$ (với $h>0$) quanh trục tung $Oy$. Đơn vị đo trên các trục tọa độ là mm. Bên trong vỏ nhựa có đặt một viên kẹo thạch hình cầu bán kính $R$. Biết viên kẹo tiếp xúc với mặt xung quanh của vỏ nhựa đồng thời tiếp xúc với mặt đáy của vỏ (xem hình vẽ). Gọi $M$ là điểm tiếp xúc giữa viên kẹo và mặt bên của vỏ nhựa, $M$ thuộc mặt phẳng $\left(Oxy\right)$. Khoảng cách từ điểm $M$ đến trục hoành bằng $20 mm$. Phần không gian còn lại trong vỏ nhựa được đổ đầy nước trái cây. Tính thể tích $V$ của phần nước trái cây này (kết quả làm tròn đến hàng đơn vị của ${mm}^{3}$, không làm tròn các bước trung gian, chỉ làm tròn ở bước cuối cùng, bỏ qua độ dày của vỏ).
Bài giải:
$M(\sqrt{20};20)\in(P)$; pháp tuyến tại $M$ đi qua tâm $I(0;y_I)$: $\dfrac{20-y_I}{\sqrt{20}}=-\dfrac{1}{2\sqrt{20}}\Rightarrow y_I=20{,}5$.
$R=IM=\sqrt{20+0{,}25}=4{,}5$; $h=y_I+R=25$.
$V=\pi\displaystyle\int_0^{25}y\,dy-\dfrac{4}{3}\pi\cdot4{,}5^3=312{,}5\pi-121{,}5\pi=191\pi\approx600$.
Vậy thể tích nước trái cây khoảng $600\ \text{mm}^3$.

[ẢNH: T112000000691]

##VD
Một nghệ nhân tại làng nghề đúc đồng, nhận chế tác các mẫu đôn trang trí cao cấp bằng đồng. Mỗi chiếc đôn có dạng khối tròn xoay đặc, cao $50 cm$, với thiết kế mềm mại và cân đối quanh một trục thẳng đứng (xem hình vẽ bên dưới). Khi cắt chiếc đôn bởi một mặt cắt bất kỳ đi qua trục đối xứng, ta thu được một thiết diện giới hạn bởi hai đường parabol đối xứng nhau qua trục này. Theo yêu cầu thiết kế: Mặt trên và mặt đáy của đôn đều là hình tròn có đường kính $40 cm$; phần thân được bo thon đều về phía trung tâm, tại đó đường kính nhỏ nhất là $30 cm$. Biết khối lượng riêng của đồng là $8960 {kg/m}^{3}$, giá đồng là $220$nghìn đồng cho mỗi kilôgam và chi phí gia công cho mỗi sản phẩm là $10$ triệu đồng (lượng đồng hao hụt trong quá trình gia công được xem là không đáng kể). Tổng chi phí để hoàn thiện một chiếc đôn theo thiết kế trên là bao nhiêu triệu đồng? (không làm tròn kết quả các phép tính trung gian, chỉ làm tròn kết quả cuối cùng đến hàng phần mười)
Bài giải:
Gốc ở tâm đôn, $Oy$ là trục: đường sinh $x=\dfrac{y^2}{125}+15$, $y\in[-25;25]$.
$V=2\pi\displaystyle\int_0^{25}\left(\dfrac{y^2}{125}+15\right)^2dy=14000\pi\ \text{cm}^3=0{,}014\pi\ \text{m}^3$.
Chi phí: $0{,}014\pi\cdot8960\cdot0{,}22+10\approx96{,}7$.
Vậy tổng chi phí khoảng $96{,}7$ triệu đồng.

[ẢNH: T1120000002668]

##VD
Lớp vỏ của một lò phản ứng hạt nhân bằng kim loại và được tạo bởi hình phẳng $(S)$giới hạn bởi nhánh bên phải trục tung của các đường hypebol $\left( H_{1} \right)$, $\left( H_{2} \right)$và hai đường thẳng $y=-12,y=6$ khi quay quanh trục$Oy$ (tham khảo hình vẽ).
Biết $\left( H_{1} \right)$đi qua điểm $\left( \sqrt{35};0 \right)$ có tiêu cự bằng $10\sqrt{7}$, $\left( H_{2} \right)$ đi qua điểm $\left( \sqrt{30};0 \right)$có tiêu cự bằng $10\sqrt{6}$ và đơn vị trên các trục toạ độ bằng mét. Thể tích khối kim loại cần sử dụng để làm vỏ lò phản ứng hạt nhân bằng bao nhiêu mét khối? (Kết quả làm tròn đến hàng đơn vị).
Bài giải:
$(H_1):\dfrac{x^2}{35}-\dfrac{y^2}{140}=1\Rightarrow x^2=\dfrac{y^2+140}{4}$; $(H_2):\dfrac{x^2}{30}-\dfrac{y^2}{120}=1\Rightarrow x^2=\dfrac{y^2+120}{4}$.
$V=\pi\displaystyle\int_{-12}^{6}\left(\dfrac{y^2+140}{4}-\dfrac{y^2+120}{4}\right)dy=5\pi\cdot18=90\pi\approx283$.
Vậy cần khoảng $283\ \text{m}^3$ kim loại.

### 4.6. Thể tích khối tròn xoay — hình ghép nhiều đường

##PP
Chọn hệ trục, viết phương trình từng đường (cung tròn, parabol, đoạn thẳng).
Chia đoạn tích phân tại các điểm đổi đường; phần rỗng thì lấy hiệu $\pi\displaystyle\int(f^2-g^2)$.

[ẢNH: T1120000001140]

##VD
Một xưởng thủy tinh mỹ nghệ cần sản xuất những chiếc bình thủy tinh cỡ lớn để ngâm một loại sâm. Chiếc bình được tạo hình bằng cách quay hình phẳng $\left(H\right)$ (phần gạch chéo trong hình vẽ) quanh trục $AB$. Hình $\left(H\right)$ nằm trong hình chữ nhật $ABCD$, giới hạn bởi các đoạn thẳng $AM,BP$ (với $M,P$ lần lượt thuộc các cạnh $AD,BC$, $\text{MP}\parallel \text{ AB}$), cung tròn $MN$ (có tâm $I$ là trung điểm của đoạn thẳng $AE$ nằm trên trục $AB$) và cung parabol $NP$. Biết: $AB=5 dm$, $AM=1,5 dm$, $BP=1,5 dm$, $BE=1 dm$. Tiếp tuyến của cung tròn và cung parabol tại điểm tiếp giáp $N$ là trùng nhau để đảm bảo thành bình mượt mà, chịu lực tốt và đảm bảo tính thẩm mỹ. Giả sử bề dày của thành thủy tinh không đáng kể. Hỏi chiếc bình ngâm sâm này có sức chứa tối đa khoảng bao nhiêu lít nước? (Kết quả làm tròn đến hàng phần chục).
Bài giải:
$A\equiv O$, $AB$ nằm trên $Ox$: $M(0;1{,}5)$, $I(2;0)$, $R=IM=2{,}5$; cung $MN$: $y=\sqrt{6{,}25-(x-2)^2}$, $x\in[0;4]$, $N(4;1{,}5)$.
Tiếp tuyến tại $N$ có hệ số góc $-\dfrac{4}{3}$; parabol qua $N$, $P(5;1{,}5)$: $y=\dfrac{4}{3}(x-4{,}5)^2+\dfrac{7}{6}$.
$V=\pi\displaystyle\int_0^4\left[6{,}25-(x-2)^2\right]dx+\pi\int_4^5\left[\dfrac{4}{3}(x-4{,}5)^2+\dfrac{7}{6}\right]^2dx\approx66{,}9$.
Vậy bình chứa tối đa khoảng $66{,}9$ lít.

[ẢNH: T1120000001340]

##VD
Một vật thể dùng để trang trí nội thất có dạng như hình (H1) bên dưới. Đây là một khối tròn xoay được tạo thành khi quay hình phẳng $\left(R\right)$ (phần gạch chéo trong hình (H2) quanh trục $AB$. Hình phẳng $\left(R\right)$ được giới hạn bởi các cạnh $AB,AD$ của hình vuông $ABCD$ tâm $I$, độ dài cạnh $4$ cm và các cung phần tư $DI⌢,IB⌢$ của các đường tròn bán kính bằng $2$ cm với tâm lần lượt là trung điểm của các cạnh $AD,AB$. Thể tích của vật thể (H1) bằng bao nhiêu centimét khối (không làm tròn kết quả các phép tính trung gian, chỉ làm tròn kết quả cuối cùng đến hàng phần chục)?
Bài giải:
$A(0;0)$, trục quay $AB\equiv Oy$; cung $DI$: $x=2+\sqrt{4-y^2}$ ($0\le y\le2$), cung $IB$: $x=\sqrt{4-(y-2)^2}$ ($2\le y\le4$).
$V=\pi\displaystyle\int_0^2\left(2+\sqrt{4-y^2}\right)^2dy+\pi\int_2^4\left[4-(y-2)^2\right]dy=\dfrac{56\pi}{3}+4\pi^2\approx98{,}1$.
Vậy thể tích khoảng $98{,}1\ \text{cm}^3$.

[ẢNH: T112000000734]

##VD
Một vật trang trí có dạng một khối tròn xoay được tạo thành khi quay miền $\left(H\right)$ (phần màu xám trong hình vẽ) quanh trục $AB$.
Miền $\left(H\right)$ được giới hạn bởi đường tròn đường kính $AB$ và các cung tròn tâm $A$, $B$ có cùng bán kính. Biết $AB=10 cm$, $AH=BK=2 cm$. Thể tích vật trang trí đó bằng bao nhiêu ${cm}^{3}$ (không làm tròn kết quả các phép tính trung gian, chỉ làm tròn kết quả cuối cùng đến hàng đơn vị)?
Bài giải:
$O$ là trung điểm $AB$, $AB$ nằm trên $Ox$: đường tròn $x^2+y^2=25$; cung tâm $B$ qua $(3;4)$: $(x-5)^2+y^2=20$.
$V=2\pi\left[\displaystyle\int_0^3(25-x^2)\,dx-\int_{5-2\sqrt{5}}^{3}\left(20-(x-5)^2\right)dx\right]=\dfrac{2\pi(310-80\sqrt{5})}{3}\approx275$.
Vậy thể tích khoảng $275\ \text{cm}^3$.

[ẢNH: T1120000002559]

##VD
Cho các nửa đường tròn như hình vẽ sau, trong đó đường kính của nửa đường tròn lớn gấp đôi đường kính của nửa đường tròn nhỏ. Biết rằng nửa hình tròn đường kính $AB$ có diện tích là $32\pi$ và góc $\widehat{BAC}=30{}^{\circ}$. Tính thể tích vật thể tròn xoay được tạo thành khi quay hình phẳng $\left( H \right)$ (phần tô đậm) xung quanh đường thẳng $AB$.
Bài giải:
$\dfrac{1}{2}\pi r^2=32\pi\Rightarrow AB=16$. $A\equiv O$, $AB$ nằm trên $Ox$: nửa đường tròn lớn $y=\sqrt{16x-x^2}$, nhỏ $y=\sqrt{8x-x^2}$, $AC:y=\dfrac{x}{\sqrt{3}}$.
$V=\pi\displaystyle\int_6^8\left[\dfrac{x^2}{3}-(8x-x^2)\right]dx+\pi\int_8^{12}\dfrac{x^2}{3}\,dx+\pi\int_{12}^{16}(16x-x^2)\,dx=\dfrac{784\pi}{3}$.
Vậy $V=\dfrac{784\pi}{3}\approx821$.

[ẢNH: T112000000839]

##VD
Một cơ sở sản xuất làm những chiếc bể cá bằng thủy tinh có dạng một phần hình cầu (như hình vẽ). Biết mặt trong của bể là một phần mặt cầu có bán kính $2 dm$, khoảng cách từ tâm mặt cầu mặt trong đến mặt phẳng miệng bể là $1 dm$. Giả sử phần thành thủy tinh của bể có độ dày không đổi là $0,3 cm$ và mặt cắt ở miệng bể được mài bằng phẳng. Tính thể tích thủy tinh cần sử dụng để làm một chiếc bể cá như vậy (đơn vị: ${cm}^{3}$; không làm tròn các kết quả trung gian, chỉ làm tròn kết quả cuối cùng đến hàng đơn vị).
Bài giải:
Mặt cầu trong $r=20$ cm, ngoài $R=20{,}3$ cm, miệng bể cách tâm $10$ cm.
Phần cầu bán kính $R_0$ từ đáy lên miệng: $V(R_0)=\pi\displaystyle\int_{-R_0}^{10}(R_0^2-z^2)\,dz=\pi\left(\dfrac{2}{3}R_0^3+10R_0^2-\dfrac{1000}{3}\right)$.
Thuỷ tinh: $V(20{,}3)-V(20)=\pi\left[\dfrac{2}{3}(20{,}3^3-20^3)+10(20{,}3^2-20^2)\right]\approx1145$.
Vậy cần khoảng $1145\ \text{cm}^3$ thuỷ tinh.

[ẢNH: T112000000546]

##VD
Một cơ sở sản xuất thiết bị cứu hộ chế tạo một chiếc phao cứu sinh như hình minh họa. Khi đó, theo mặt cắt qua tâm, người ta thấy, bán kính ngoài của phao bằng $35 cm$, bán kính trong của phao bằng $25 cm$. Phao được làm từ một loại vật liệu đồng chất, có khối lượng riêng bằng $0,05 {g/cm}^{3}$(coi phao là khối đặc, không có khoang rỗng bên trong). Tính khối lượng của chiếc phao (đơn vị kg), biết kết quả làm tròn đến hàng phần trăm, số $\pi$ nhận giá trị bằng $3,1416$.
Bài giải:
Mặt cắt là hình tròn bán kính $r=5$, tâm cách trục $30$ cm: quay hình tròn $(x-30)^2+y^2=25$ quanh $Oy$.
$V=\pi\displaystyle\int_{-5}^{5}\left[\left(30+\sqrt{25-y^2}\right)^2-\left(30-\sqrt{25-y^2}\right)^2\right]dy=120\pi\int_{-5}^{5}\sqrt{25-y^2}\,dy=120\pi\cdot\dfrac{25\pi}{2}=1500\pi^2$.
$m=1500\pi^2\cdot0{,}05=75\pi^2\approx740$ g.
Vậy khối lượng phao khoảng $0{,}74$ kg.

# PHẦN 5. PHƯƠNG PHÁP TOẠ ĐỘ TRONG KHÔNG GIAN

### 5.1. Hình chiếu của điểm lên mặt phẳng

##TC
Hình chiếu của $A$ lên $(P):ax+by+cz+d=0$: $H=A-\dfrac{ax_A+by_A+cz_A+d}{a^2+b^2+c^2}\,\vec{n}$, với $\vec{n}=(a;b;c)$.

##VD
Trong không gian với hệ tọa độ $Oxyz$, gọi $H\left( a;b;c \right)$ là hình chiếu của điểm $A\left( 1;0;0 \right)$ lên mặt phẳng $\left( P \right):x-2y-2z+8=0$. Tính $a+b+c$.
Bài giải:
$H=(1;0;0)-\dfrac{9}{9}(1;-2;-2)=(0;2;2)$.
Vậy $a+b+c=4$.

### 5.2. Khoảng cách giữa hai đường thẳng chéo nhau

##TC
$d(d_1,d_2)=\dfrac{\left|[\vec{u}_1,\vec{u}_2]\cdot\overrightarrow{AB}\right|}{\left|[\vec{u}_1,\vec{u}_2]\right|}$, với $A\in d_1$, $B\in d_2$.

##VD
Trong hệ thống quản lý bay tại sân bay Cam Ranh (Nha Trang), người ta thiết lập hệ thống tọa độ $Oxyz$ với $O$ là trạm kiểm soát không lưu, mặt phẳng $(Oxy)$ trùng với mặt đất (coi như mặt phẳng). Đơn vị đo trên các trục là km.
Một chiếc máy bay thương mại $M_{1}$ đang bay theo lộ trình là đường thẳng $d_{1}$ đi qua điểm $A(2;4;10)$ và có vectơ chỉ phương $\overrightarrow{u_{1}}=(1;\,\,\,1;\,\,-0,5)$. Cùng lúc đó, một máy bay không người lái (drone) giám sát $M_{2}$ đang bay trên đường thẳng $d_{2}$ đi qua điểm $B(5;-1;12)$ và có vectơ chỉ phương $\overrightarrow{u_{2}}=(0;\,\,\,1;\,\,\,0,2)$.Tính khoảng cách ngắn nhất giữa hai máy bay trong quá trình di chuyển để đảm bảo an toàn hàng không. (Kết quả làm tròn đến hàng phần trăm)
Bài giải:
$[\vec{u}_1,\vec{u}_2]=(0{,}7;-0{,}2;1)$, $\overrightarrow{AB}=(3;-5;2)$.
$d=\dfrac{|2{,}1+1+2|}{\sqrt{0{,}49+0{,}04+1}}=\dfrac{5{,}1}{\sqrt{1{,}53}}\approx4{,}12$.
Vậy khoảng cách ngắn nhất khoảng $4{,}12$ km.

### 5.3. Cực trị tổng bình phương khoảng cách

##PP
Tìm điểm $I$ thoả mãn $\alpha\overrightarrow{IA}+\beta\overrightarrow{IB}+\gamma\overrightarrow{IC}=\vec{0}$, tức $I=\dfrac{\alpha A+\beta B+\gamma C}{\alpha+\beta+\gamma}$.
Khi đó $\alpha MA^2+\beta MB^2+\gamma MC^2=(\alpha+\beta+\gamma)MI^2+$ hằng số, nhỏ nhất khi $MI$ nhỏ nhất.
$M$ tự do: $M\equiv I$. $M$ thuộc mặt cầu tâm $J$ ($I$ ở ngoài mặt cầu): $M$ là giao điểm của đoạn $JI$ với mặt cầu.

##VD
Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(3;4;-1)$, $B(1;-1;2)$, $C(-3;1;4)$, biết tọa độ $M(a;b;c)$ để $P=MA^2+2MB^2+MC^2$ đạt giá trị nhỏ nhất. Tính giá trị $T=20a+2025b-3c$. (Kết quả làm tròn đến hàng đơn vị)
Bài giải:
$M=\dfrac{A+2B+C}{4}=\left(\dfrac{1}{2};\dfrac{3}{4};\dfrac{7}{4}\right)$.
$T=10+1518{,}75-5{,}25=1523{,}5\approx1524$.
Vậy $T\approx1524$.

##VD
Trong không gian $Oxyz$, cho mặt cầu $\left(S\right) :\left(x-2\right)^{2}+\left(y-1\right)^{2}+\left(z-3\right)^{2}=9$ và hai điểm $A\left(1;1;3\right)$, $B\left(21;9;-13\right)$. Giả sử điểm $M\left(a;b;c\right)$ thuộc mặt cầu $\left(S\right)$ sao cho $3MA^{2}+MB^{2}$ đạt giá trị nhỏ nhất. Khi đó giá trị của biểu thức $T=a\cdot b\cdot c$ bằng bao nhiêu?
Bài giải:
$E=\dfrac{3A+B}{4}=(6;3;-1)$; mặt cầu tâm $I(2;1;3)$, $R=3$; $\overrightarrow{IE}=(4;2;-4)$, $IE=6>R$.
$M=I+\dfrac{R}{IE}\overrightarrow{IE}=(2;1;3)+(2;1;-2)=(4;2;1)$.
Vậy $T=4\cdot2\cdot1=8$.

### 5.4. Tổng khoảng cách $MA+MB$ nhỏ nhất — lấy đối xứng

##PP
$A,B$ khác phía $(P)$: $MA+MB\ge AB$, dấu "$=$" khi $M$ là giao điểm của $AB$ với $(P)$.
$A,B$ cùng phía $(P)$: lấy $A'$ đối xứng với $A$ qua $(P)$, khi đó $MA+MB=MA'+MB\ge A'B$.

[ẢNH: T1120000003287]

##VD
Hai chiếc flycam được điều khiển cùng bay lên tại một địa điểm. Sau một thời gian bay, chiếc flycam $A$ cách mặt đất $5m$, cách điểm xuất phát $3m$ về phía Nam và $2m$ về phía Đông. Chiếc flycam $B$ cách mặt đất $5m$, cách điểm xuất phát $6m$ về phía Bắc và $6m$ về phía Tây. Chọn hệ trục toạ độ $Oxyz$ với gốc $O$ đặt tại điểm xuất phát của hai chiếc flycam, mặt phẳng $(Oxy)$ trùng với mặt đất có trục $Ox$ hướng về phía Nam, trục $Oy$ hướng về phía Đông và trục $Oz$ hướng thẳng đứng lên trời, đơn vị đo lấy theo mét (xem hình vẽ).
Trên mặt đất người ta xác định một vị trí $M(a;b;c)$ sao cho tổng khoảng cách từ $M$ đến hai chiếc flycam ngắn nhất. Tính $a+b-c$.
Bài giải:
$A(3;2;5)$, $B(-6;-6;5)$ cùng phía $(Oxy)$; $A'(3;2;-5)$; $M\in(Oxy)$ nên $c=0$.
$M=A'B\cap(Oxy)$: $\overrightarrow{A'B}=(-9;-8;10)$, $-5+10t=0\Rightarrow t=\dfrac{1}{2}\Rightarrow M\left(-\dfrac{3}{2};-2;0\right)$.
Vậy $a+b-c=-3{,}5$.

##VD
Trong không gian $Oxyz$, cho mặt phẳng $x-y+z-2=0$ và hai điểm $A\left( 1;2;-1 \right),B\left( 2;3;0 \right)$. Xét điểm $M\in\left( P \right)$, tìm giá trị nhỏ nhất của $MA+MB$ (kết quả làm tròn đến chữ số thập phân thứ hai sau dấu phẩy)
Bài giải:
$A,B$ cùng phía $(P)$ (thay vào được $-4$ và $-3$); đối xứng của $A$ qua $(P)$ là $A'\left(\dfrac{11}{3};-\dfrac{2}{3};\dfrac{5}{3}\right)$.
$MA+MB=MA'+MB\ge A'B=\sqrt{19}\approx4{,}36$.
Vậy giá trị nhỏ nhất là $4{,}36$.

[ẢNH: T312000000209]

##VD
Trong không gian $Oxyz$, mặt đất là mặt phẳng $\left(Oxy\right)$, có hai trạm phát sóng trên không: trạm $A$đặt trên không tại vị trí $A\left(1;1;3\right)$, trạm $B$ đặt trên không tại vị trí $B\left(10;13;6\right)$. Trên mặt đất người ta cần đặt hai trạm thu tín hiệu $M$ và $N$ sao cho khoảng cách giữa hai trạm thu là cố định: $MN=5$ và tổng chiều dài dây nối từ trạm $A$ đến $M$ và từ trạm $B$ đến $N$ là ngắn nhất. Khi đó, tổng hoành độ hai điểm $M$ và $N$ bằng
Bài giải:
Đặt $\overrightarrow{MN}=\vec{v}=(v_1;v_2;0)$, $|\vec{v}|=5$; tịnh tiến $A$ theo $\vec{v}$ được $A'$ thì $AM=A'N$.
$A''(1+v_1;1+v_2;-3)$ đối xứng với $A'$ qua $(Oxy)$: $AM+BN=A''N+BN\ge A''B$.
$A''B^2=(9-v_1)^2+(12-v_2)^2+81$ nhỏ nhất khi $\vec{v}$ cùng hướng $(9;12)$: $\vec{v}=(3;4;0)$.
$A''(4;5;-3)$; $N=A''B\cap(Oxy)$: $x_N=4+6\cdot\dfrac{1}{3}=6$, $x_M=6-3=3$.
Vậy $x_M+x_N=9$.

### 5.5. Cực trị về góc và bán kính

##PP
Đường thẳng $\Delta\subset(\alpha)$ tạo với $d$ góc nhỏ nhất: $\vec{u}_\Delta=\vec{u}_d-\dfrac{\vec{u}_d\cdot\vec{n}_\alpha}{|\vec{n}_\alpha|^2}\,\vec{n}_\alpha$ (hình chiếu của $\vec{u}_d$ lên $(\alpha)$).
Mặt phẳng $(P)\supset d$ tạo với $(Q)$ góc nhỏ nhất: $\vec{n}_P=\vec{n}_Q-\dfrac{\vec{n}_Q\cdot\vec{u}_d}{|\vec{u}_d|^2}\,\vec{u}_d$.
Mặt phẳng $(P)$ chứa đường thẳng $AB$ cắt mặt cầu tâm $I$ theo đường tròn nhỏ nhất: $(P)\perp IH$, với $H$ là hình chiếu của $I$ lên $AB$.

##VD
Trong không gian với hệ tọa độ $Oxyz$, xét đường thẳng $\left(\Delta \right)$ đi qua điểm $M\left(3;1;1\right)$, nằm trong mặt phẳng $\left(\alpha \right) :x+y-z-3=0$. Khi $\left(\Delta \right)$ tạo với đường thẳng $\left(d\right) :\begin{cases} x=1 \\ y=4+3t \\ z=-3-2t \end{cases}$ một góc nhỏ nhất thì đường thẳng $\left(\Delta \right)$ có một vectơ chỉ phương là $\overrightarrow{u}_{\Delta }=\left(5;b;c\right)$. Giá trị của $b+c$ bằng bao nhiêu?
Bài giải:
$\vec{u}_d=(0;3;-2)$, $\vec{n}_\alpha=(1;1;-1)$: $\vec{u}_\Delta=(0;3;-2)-\dfrac{5}{3}(1;1;-1)=-\dfrac{1}{3}(5;-4;1)$.
Chọn $\vec{u}_\Delta=(5;-4;1)$.
Vậy $b+c=-3$.

##VD
Trong không gian với hệ tọa độ $Oxyz$, cho mặt phẳng $(Q):x+2y+2z-3=0$ và đường thẳng $d:\begin{cases}x=t\\y=-4+2t\\z=1-t\end{cases}$. Mặt phẳng $(P)$ chứa đường thẳng $d$ và tạo với mặt phẳng $(Q)$ một góc nhỏ nhất. Biết phương trình mặt phẳng $(P)$ có dạng $x+by+cz+d=0$. Tính $M=2b+3c+4d$.
Bài giải:
$\vec{n}_P=(1;2;2)-\dfrac{3}{6}(1;2;-1)=\left(\dfrac{1}{2};1;\dfrac{5}{2}\right)$, chọn $(1;2;5)$.
$(P)$ qua $(0;-4;1)\in d$: $x+2y+5z+3=0\Rightarrow b=2,\ c=5,\ d=3$.
Vậy $M=4+15+12=31$.

##VD
Trong không gian $Oxyz$, cho mặt cầu $(S): (x-1)^2+(y-2)^2+(z-3)^2=25$ và hai điểm $A(3;-2;6)$, $B(0;1;0)$. Mặt phẳng $(P): ax+by+cz-2=0$ chứa đường thẳng $AB$ và cắt $(S)$ theo giao tuyến là đường tròn có bán kính nhỏ nhất. Giá trị của biểu thức $M=2a+b-c$ bằng bao nhiêu?
Bài giải:
Tâm $I(1;2;3)$, $R=5$. $AB:(x;y;z)=(t;\,1-t;\,2t)$; $\overrightarrow{IH}\cdot(1;-1;2)=0\Rightarrow t=1$, $H(1;0;2)$, $\overrightarrow{IH}=(0;-2;-1)$.
$(P)$ qua $B(0;1;0)$, nhận $(0;2;1)$ làm pháp tuyến: $2y+z-2=0\Rightarrow a=0,\ b=2,\ c=1$.
Vậy $M=2a+b-c=1$.

# PHẦN 6. XÁC SUẤT CÓ ĐIỀU KIỆN

### 6.1. Công thức xác suất toàn phần

##TC
$P(A)=P(B)\cdot P(A|B)+P(\overline{B})\cdot P(A|\overline{B})$ (nhiều trường hợp $B_1,\ldots,B_k$ thì cộng tương tự).

##PP
Chia trường hợp theo bước đầu tiên (vẽ sơ đồ cây), nhân xác suất dọc mỗi nhánh rồi cộng các nhánh.

##VD
Có hai hộp đựng các viên bi: Hộp thứ nhất có 9 viên bi trắng và 2 viên bi xanh, hộp thứ hai có 4 viên bi trắng và 5 viên bi xanh. Lấy ngẫu nhiên từ mỗi hộp ra một viên bi (không hoàn lại), sau đó đem số bi còn lại ở hai hộp này cho vào hộp thứ ba (hộp thứ ba trước đó không chứa viên bi nào). Lấy ngẫu nhiên một viên bi từ hộp thứ ba, xác suất để lấy được bi xanh là bao nhiêu (không làm tròn kết quả các phép tính trung gian, chỉ làm tròn kết quả cuối cùng đến hàng phần trăm)?
Bài giải:
Hộp ba có $18$ bi; số bi xanh trong hộp ba theo màu bi lấy ra (hộp một; hộp hai):
$\begin{array}{|c|c|c|c|c|}\hline\text{Lấy ra}&\text{T; T}&\text{T; X}&\text{X; T}&\text{X; X}\\\hline\text{Xác suất}&\frac{36}{99}&\frac{45}{99}&\frac{8}{99}&\frac{10}{99}\\\hline\text{Bi xanh}&7&6&6&5\\\hline\end{array}$
$P=\dfrac{36\cdot7+45\cdot6+8\cdot6+10\cdot5}{99\cdot18}=\dfrac{310}{891}\approx0{,}35$.
Vậy xác suất là $0{,}35$.

##VD
Trước thềm trận bóng đá giữa đội tuyển A và đội tuyển B, một đài truyền hình thực hiện phỏng vấn ngẫu nhiên một lượng người hâm mộ, với $20\%$ số người được phỏng vấn đang mặc áo thi đấu của một trong hai đội. Kết quả khảo sát cho thấy $60\%$ số người được phỏng vấn trả lời sẽ xem, số người còn lại trả lời sẽ không xem. Tuy nhiên, số liệu thực tế sau trận đấu cho thấy có sự sai lệch giữa câu trả lời và hành động thực: trong số những người trả lời " có xem", tỉ lệ người thực sự xem là $90\%$; trong số những người trả lời " không xem", tỉ lệ người thực sự không xem là $85\%$. Biết rằng trong số những người được phỏng vấn đang mặc áo thi đấu, tỉ lệ người thực sự xem trận đấu là $85\%$, gọi tỉ lệ người thực sự xem trận đấu trong số những người không mặc áo thi đấu là $a\%$. Tìm $a$ (kết quả $a$ làm tròn đến hàng đơn vị).
Bài giải:
Gọi $A$: thực sự xem; $X$: trả lời sẽ xem; $M$: mặc áo thi đấu.
$P(A)=0{,}6\cdot0{,}9+0{,}4\cdot0{,}15=0{,}6$.
$P(A)=P(M)P(A|M)+P(\overline{M})P(A|\overline{M})\Rightarrow0{,}6=0{,}2\cdot0{,}85+0{,}8\cdot\dfrac{a}{100}\Rightarrow a=53{,}75$.
Vậy $a\approx54$.

[ẢNH: T112000000483]

##VD
Hai bạn Nam và Việt tham gia một trò chơi với một hộp chứa $6$ thẻ số từ $1$ đến $6$. Trò chơi diễn ra như sau:
• Bước 1: Nam lấy ngẫu nhiên $1$ tấm thẻ, xem số rồi bỏ lại vào hộp. Nếu Nam lấy được số nguyên tố, Nam cho thêm vào hộp $2$ tấm thẻ số $7$ và $8$. Nếu lấy được số không phải số nguyên tố, Nam cho thêm vào hộp $3$ tấm thẻ số $7,8$ và $9$.
• Bước 2: Việt lấy ngẫu nhiên đồng thời $3$ tấm thẻ từ hộp.
Việt thắng cuộc nếu $3$ tấm thẻ lấy ra lập thành một cấp số cộng. Tính xác suất để Việt thắng cuộc (làm tròn kết quả đến hàng phần mười).
Bài giải:
Nam rút số nguyên tố (xác suất $\dfrac{1}{2}$): hộp có thẻ $1\ldots8$; ba số lập cấp số cộng $\Leftrightarrow$ hai số ngoài cùng cùng tính chẵn lẻ: $C_4^2+C_4^2=12$ cách, xác suất $\dfrac{12}{56}$.
Không nguyên tố (xác suất $\dfrac{1}{2}$): thẻ $1\ldots9$: $C_4^2+C_5^2=16$ cách, xác suất $\dfrac{16}{84}$.
$P=\dfrac{1}{2}\cdot\dfrac{12}{56}+\dfrac{1}{2}\cdot\dfrac{16}{84}=\dfrac{17}{84}\approx0{,}2$.
Vậy xác suất Việt thắng là $0{,}2$.

### 6.2. Công thức Bayes

##TC
$P(B|A)=\dfrac{P(B)\cdot P(A|B)}{P(A)}$, với $P(A)$ tính bằng công thức xác suất toàn phần.

[ẢNH: T1120000005120]

##VD
Trong số $45$ hệ nhóm máu được ghi nhận, ABO vẫn là hệ thống quan trọng nhất trong truyền máu và ghép tạng vì hầu hết mọi người trên $6$ tháng tuổi đều có kháng thể kháng A và/hoặc kháng B có ý nghĩa lâm sàng trong huyết thanh. Nhóm máu A chứa kháng thể chống lại nhóm máu B trong huyết thanh và ngược lại, trong khi nhóm máu O không chứa kháng nguyên A và kháng nguyên B nhưng có cả kháng thể kháng A và kháng B trong huyết thanh. Hệ nhóm máu ABO gồm $4$ nhóm máu là A, B, O và AB với tỷ lệ phân bố trong cộng đồng khác nhau ở từng chủng tộc. Ở Việt Nam, tỷ lệ này là: nhóm O khoảng $45\%$, nhóm B khoảng $30\%$, nhóm A khoảng $20\%$ và nhóm AB khoảng $5\%$. (Sơ đồ truyền máu cho trong hình: O cho được mọi nhóm; A cho A và AB; B cho B và AB; AB chỉ cho AB.) Lấy ngẫu nhiên một người cần máu và một người hiến máu. Tính xác suất để người cần máu có nhóm máu O biết có thể thực hiện truyền máu (đơn vị: $\%$, làm tròn kết quả đến hàng phần chục).
Bài giải:
Gọi $T$: truyền được máu. Người nhận O chỉ nhận từ O; A nhận từ O, A; B nhận từ O, B; AB nhận từ mọi nhóm.
$P(T)=0{,}45\cdot0{,}45+0{,}2\cdot0{,}65+0{,}3\cdot0{,}75+0{,}05\cdot1=0{,}6075$.
Xác suất cần tìm: $\dfrac{0{,}45\cdot0{,}45}{0{,}6075}=\dfrac{1}{3}\approx33{,}3\%$.
Vậy kết quả là $33{,}3$.

##VD
Công ty X giao cho hai xí nghiệp I và II sản xuất $20000$ sản phẩm. Xí nghiệp I sản xuất $15000$ sản phẩm và có tỷ lệ phế phẩm là $4\%$, xí nghiệp II có tỉ lệ phế phẩm là $6\%$. Công ty có một hệ thống dùng để phát hiện phế phẩm cho các sản phẩm của hai xí nghiệp trên. Biết rằng nếu một phế phẩm đi qua hệ thống thì nó chỉ phát hiện được $95\%$ và hệ thống dự đoán đúng được $92\%$ nếu một sản phẩm không là phế phẩm. Chọn ngẫu nhiên một sản phẩm rồi cho đi qua hệ thống. Tính xác suất để sản phẩm được chọn của xí nghiệp I biết rằng sản phẩm đó bị hệ thống báo là phế phẩm (làm tròn kết quả đến hàng phần trăm).
Bài giải:
Gọi $I$: sản phẩm của xí nghiệp I; $B$: hệ thống báo phế phẩm.
$P(B|I)=0{,}04\cdot0{,}95+0{,}96\cdot0{,}08=0{,}1148$; $P(B|\overline{I})=0{,}06\cdot0{,}95+0{,}94\cdot0{,}08=0{,}1322$.
$P(I|B)=\dfrac{0{,}75\cdot0{,}1148}{0{,}75\cdot0{,}1148+0{,}25\cdot0{,}1322}=\dfrac{0{,}0861}{0{,}11915}\approx0{,}72$.
Vậy xác suất là $0{,}72$.

##VD
Có hai chiếc hộp, hộp I có 6 quả bóng màu đỏ và một số quả bóng màu xanh, hộp II có 7 quả bóng màu đỏ và 3 quả bóng màu xanh, các quả bóng có cùng kích thước và khối lượng. Lấy ngẫu nhiên một quả bóng từ hộp I bỏ vào hộp II. Sau đó, lấy ra ngẫu nhiên hai quả bóng từ hộp II. Xác suất lấy được ít nhất một quả bóng đỏ từ hộp II bằng $\frac{32}{35}$. Tính xác suất để quả bóng được lấy ra từ hộp I là quả bóng đỏ, biết rằng hai quả bóng lấy ra từ hộp II có ít nhất một quả bóng đỏ (làm tròn kết quả đến hàng phần trăm).
Bài giải:
Gọi $D$: quả chuyển sang là bóng đỏ; $X$: hai quả lấy từ hộp II đều xanh.
$P(X|D)=\dfrac{C_3^2}{C_{11}^2}=\dfrac{3}{55}$, $P(X|\overline{D})=\dfrac{C_4^2}{C_{11}^2}=\dfrac{6}{55}$; $P(X)=1-\dfrac{32}{35}=\dfrac{3}{35}\Rightarrow P(D)=\dfrac{3}{7}$.
$P(D|\overline{X})=\dfrac{P(D)\left(1-P(X|D)\right)}{P(\overline{X})}=\dfrac{\frac{3}{7}\cdot\frac{52}{55}}{\frac{32}{35}}\approx0{,}44$.
Vậy xác suất là $0{,}44$.

[ẢNH: T112000000216]

##VD
Có $3$ hộp đựng bi: Hộp I có $3$ bi trắng và $2$ bi đen. Hộp II có $1$ bi trắng và $4$ bi đen. Hộp III có $4$ bi đen.
Người ta gieo một con xúc xắc cân đối, đồng chất.
• Nếu con xúc xắc xuất hiện mặt chẵn thì lấy ngẫu nhiên đồng thời $2$ viên bi từ hộp I bỏ vào hộp II; sau đó lắc đều hộp II và lấy ngẫu nhiên đồng thời ra $2$ viên bi.
• Nếu con xúc xắc xuất hiện mặt lẻ thì lấy ngẫu nhiên đồng thời $2$ viên bi từ hộp I bỏ vào hộp III; sau đó lắc đều hộp III và lấy ngẫu nhiên đồng thời ra $2$ viên bi.
Biết rằng $2$ viên bi lấy ra ở bước cuối cùng là $2$ viên bi màu đen. Tính xác suất để con xúc xắc xuất hiện mặt chẵn (kết quả làm tròn đến hàng phần trăm).
Bài giải:
Gọi $C$: xúc xắc ra mặt chẵn; $D$: hai bi lấy ra cuối cùng đều đen.
$P(D|C)=\dfrac{3}{10}\cdot\dfrac{6}{21}+\dfrac{6}{10}\cdot\dfrac{10}{21}+\dfrac{1}{10}\cdot\dfrac{15}{21}=\dfrac{31}{70}$ (chuyển $2$ trắng / $1$ trắng $1$ đen / $2$ đen sang hộp II).
$P(D|\overline{C})=\dfrac{3}{10}\cdot\dfrac{6}{15}+\dfrac{6}{10}\cdot\dfrac{10}{15}+\dfrac{1}{10}\cdot1=\dfrac{31}{50}$ (sang hộp III).
$P(C|D)=\dfrac{\frac{1}{2}\cdot\frac{31}{70}}{\frac{1}{2}\cdot\frac{31}{70}+\frac{1}{2}\cdot\frac{31}{50}}=\dfrac{5}{12}\approx0{,}42$.
Vậy xác suất là $0{,}42$.

### 6.3. Trò chơi nhiều bước

##PP
Liệt kê các khả năng theo từng bước (ghép cặp, đường đi, …), nhân xác suất dọc nhánh, cộng các nhánh thoả mãn.
Bài có trạng thái lặp lại (đi qua lại giữa các phòng): đặt $P_i$ là xác suất thắng khi đang ở trạng thái $i$ rồi lập hệ phương trình.

##VD
Bốn tay vợt Tennis An, Bình, Công và Duy tham gia vào một giải đấu có tổng cộng ba trận đấu. Đầu tiên, hai người chơi được chọn ngẫu nhiên để chơi với nhau; hai người chơi còn lại cùng chơi với nhau. Những người chiến thắng trong hai trận đấu đó sẽ thi đấu với nhau để quyết định nhà vô địch giải đấu. An, Bình và Công ngang sức nhau (nghĩa là, khi một trận đấu được chơi giữa hai người trong ba người An, Bình, Công, xác suất mỗi người chơi thắng là $\dfrac{1}{2}$). Khi Duy đấu với An, Bình hoặc Công, xác suất Duy thắng là $0,7$. Xác định xác suất Bình vô địch giải đấu.
Bài giải:
Có $3$ cách ghép cặp, mỗi cách xác suất $\dfrac{1}{3}$.
(An–Bình, Công–Duy): $0{,}5\cdot(0{,}3\cdot0{,}5+0{,}7\cdot0{,}3)=0{,}18$.
(An–Công, Bình–Duy): $0{,}3\cdot0{,}5=0{,}15$.
(An–Duy, Bình–Công): $0{,}5\cdot(0{,}3\cdot0{,}5+0{,}7\cdot0{,}3)=0{,}18$.
$P=\dfrac{0{,}18+0{,}15+0{,}18}{3}=0{,}17$.
Vậy xác suất Bình vô địch là $0{,}17$.

[ẢNH: T112000000445]

##VD
Hình bên dưới là một máy trò chơi được đơn giản hóa. Khi thả một quả bóng từ cửa vào, bóng sẽ đi qua đúng một trong bốn vị trí $A,B,C,D$. Mỗi khi bóng đi qua vị trí nào thì đèn ở vị trí đó sẽ đổi trạng thái: đang tắt thì bật, đang bật thì tắt. Ví dụ: Nếu ban đầu tất cả đèn đều tắt, thả bóng 2 lần mà cả 2 lần đều đi qua $A$thì đèn ở $A$ sẽ bật rồi lại tắt; còn nếu lần 1 bóng đi qua $A$ rồi lần 2 bóng đi qua $B$ thì đèn ở $A$ và $B$ đều bật. Cứ như vậy, mỗi lần bóng đi qua thì đèn đổi trạng thái. Trò chơi kết thúc khi cả bốn đèn $A,B,C,D$ đều bật. Gọi xác suất để trò chơi kết thúc đúng ở lần thả bóng thứ 6 là $\dfrac{a}{b}$ ($\dfrac{a}{b}$ là phân số tối giản). Giá trị của $a+b$ là bao nhiêu? (Biết rằng ban đầu tất cả đèn đều tắt, tại mỗi ngã rẽ, bóng đi sang hai hướng với xác suất bằng nhau).
Bài giải:
Mỗi lần bóng vào $A,B,C,D$ với xác suất $\dfrac{1}{4}$; kết thúc ở lần $6$ thì số lần vào bốn ô là $\{3;1;1;1\}$: $4\cdot\dfrac{6!}{3!}=480$ dãy.
Bỏ các dãy đã đủ bốn đèn ở lần $4$: $4!\cdot4=96$ dãy.
$P=\dfrac{480-96}{4^6}=\dfrac{3}{32}\Rightarrow a+b=35$.
Vậy $a+b=35$.

[ẢNH: T112000000311]

##VD
Trong một trò chơi thám hiểm, anh Sơn phải vượt qua một mê cung gồm các phòng thông nhau như sơ đồ dưới đây. Tại mỗi phòng, anh Sơn sẽ chọn ngẫu nhiên một trong các cửa thông với phòng hiện tại (với xác suất như nhau) để đi tiếp. Quá trình di chuyển diễn ra liên tục và trò chơi sẽ kết thúc ngay khi anh bước vào phòng chứa Kho báu hoặc phòng có Bẫy. Biết anh Sơn bắt đầu từ Phòng 1, tính xác suất để anh tìm được kho báu. (Kết quả làm tròn đến hàng phần trăm).
Bài giải:
$P_1=\dfrac{1}{3}+\dfrac{1}{3}P_2+\dfrac{1}{3}P_3$; $P_2=P_3=\dfrac{1}{2}P_1+\dfrac{1}{2}P_4$; $P_4=\dfrac{1}{3}P_2+\dfrac{1}{3}P_3$.
$\Rightarrow P_4=\dfrac{2}{3}P_2$, $P_2=\dfrac{3}{4}P_1$, $P_1=\dfrac{1}{3}+\dfrac{1}{2}P_1\Rightarrow P_1=\dfrac{2}{3}\approx0{,}67$.
Vậy xác suất tìm được kho báu là $0{,}67$.

