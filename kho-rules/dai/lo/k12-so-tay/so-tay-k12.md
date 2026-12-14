# PHẦN 1. KIẾN THỨC CẦN NHỚ

### 1.1. Ứng dụng đạo hàm

##TC
Tiếp tuyến của đồ thị $y=f(x)$ tại điểm có hoành độ $x_0$: $y=f'(x_0)(x-x_0)+f(x_0)$.
Đạo hàm của hàm phân thức bậc nhất: $\left(\dfrac{ax+b}{cx+d}\right)'=\dfrac{ad-bc}{(cx+d)^2}$.
Đồ thị $y=\dfrac{ax+b}{cx+d}$ có tiệm cận đứng $x=-\dfrac{d}{c}$ và tiệm cận ngang $y=\dfrac{a}{c}$.
Khoảng cách từ $M(x_0;y_0)$ đến đường thẳng $x=m$ là $|x_0-m|$, đến đường thẳng $y=n$ là $|y_0-n|$.
Khoảng cách từ $M(x_0;y_0)$ đến đường thẳng $\Delta:Ax+By+C=0$ là $d(M,\Delta)=\dfrac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}$.
Bất đẳng thức Cô-si: $u+v\ge2\sqrt{uv}$ với $u,v\ge0$; dấu "$=$" xảy ra khi $u=v$.
Hàm số $y=ax^2+bx+c$ với $a<0$ đạt giá trị lớn nhất tại $x=-\dfrac{b}{2a}$; với $a>0$ đạt giá trị nhỏ nhất tại $x=-\dfrac{b}{2a}$.

##CY
Nhớ so sánh với giá trị tại các đầu mút của đoạn. Thi trắc nghiệm có thể dò nhanh bằng chức năng bảng giá trị (TABLE) của máy tính.

### 1.2. Vectơ và hệ trục toạ độ trong không gian

##TC
$\overrightarrow{AB}=(x_B-x_A;\,y_B-y_A;\,z_B-z_A)$.
$A,B,N$ thẳng hàng $\Leftrightarrow\overrightarrow{AN}=t\overrightarrow{AB}\Leftrightarrow N=(x_A+ta;\,y_A+tb;\,z_A+tc)$ với $\overrightarrow{AB}=(a;b;c)$.
$N\in(Oxy)\Leftrightarrow z_N=0$; $N\in(Oyz)\Leftrightarrow x_N=0$; $N\in(Oxz)\Leftrightarrow y_N=0$.
Khoảng cách từ $M(x;y;z)$ đến $(Oyz)$, $(Oxz)$, $(Oxy)$ lần lượt là $|x|$, $|y|$, $|z|$.
Vật xuất phát từ $A$, đi theo hướng $\vec{u}$ với tốc độ $v$: sau thời gian $t$ vật đi được $s=vt$ và ở vị trí $M$ với $\overrightarrow{AM}=\dfrac{s}{|\vec{u}|}\,\vec{u}$.
Hợp lực: $\vec{F}=\vec{F}_1+\vec{F}_2+\vec{F}_3$; vật cân bằng khi tổng các lực tác dụng (kể cả trọng lực) bằng $\vec{0}$.
$|\vec{F}_1+\vec{F}_2|^2=F_1^2+F_2^2+2F_1F_2\cos(\vec{F}_1,\vec{F}_2)$.
Ba lực đôi một vuông góc: $|\vec{F}_1+\vec{F}_2+\vec{F}_3|=\sqrt{F_1^2+F_2^2+F_3^2}$.

### 1.3. Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm

##TC
Mẫu ghép nhóm $[a_1;a_2),\ldots,[a_k;a_{k+1})$: khoảng biến thiên $R=a_{k+1}-a_1$ (đầu mút phải nhóm cuối trừ đầu mút trái nhóm đầu).
Mẫu số liệu gốc: $R=$ giá trị lớn nhất $-$ giá trị nhỏ nhất.
Giá trị đại diện của nhóm $[a_i;a_{i+1})$: $x_i=\dfrac{a_i+a_{i+1}}{2}$.
Số trung bình: $\overline{x}=\dfrac{n_1x_1+n_2x_2+\ldots+n_kx_k}{n}$, với $n=n_1+n_2+\ldots+n_k$.
$Q_1,Q_2,Q_3$ ứng với vị trí $\dfrac{n}{4}$, $\dfrac{2n}{4}$, $\dfrac{3n}{4}$; nhóm chứa $Q_k$ là nhóm đầu tiên có tần số tích luỹ $\ge\dfrac{kn}{4}$.
$Q_k=u_m+\dfrac{\frac{kn}{4}-C_{m-1}}{n_m}\cdot(u_{m+1}-u_m)$, với $[u_m;u_{m+1})$ là nhóm chứa $Q_k$, $n_m$ là tần số của nhóm đó, $C_{m-1}$ là tần số tích luỹ của nhóm đứng trước.
Khoảng tứ phân vị: $\Delta_Q=Q_3-Q_1$.
Phương sai: $s^2=\dfrac{n_1x_1^2+n_2x_2^2+\ldots+n_kx_k^2}{n}-\overline{x}^2$, với $x_i$ là giá trị đại diện.
Độ lệch chuẩn: $s=\sqrt{s^2}$, cùng đơn vị với số liệu.
Phương sai, độ lệch chuẩn càng lớn thì số liệu càng phân tán (càng kém đồng đều).
Các số đặc trưng của mẫu ghép nhóm chỉ xấp xỉ các số đặc trưng của mẫu số liệu gốc.
So sánh độ phân tán bằng độ lệch chuẩn khi hai mẫu cùng đơn vị đo và có số trung bình bằng (hoặc xấp xỉ) nhau.

##CY
Nhóm đầu, nhóm cuối là các nhóm có tần số khác $0$.
Có thể bấm máy tính ở chế độ thống kê một biến (bật cột tần số): nhập giá trị đại diện và tần số, đọc $\overline{x}$ và $\sigma_x$ (chính là $s$).

### 1.4. Nguyên hàm, tích phân và ứng dụng

##TC
$\displaystyle\int_a^c f(x)\,dx=\int_a^b f(x)\,dx+\int_b^c f(x)\,dx$ — tách tại điểm hàm số đổi công thức.
Đồ thị nằm phía trên trục $Ox$ trên $[a;b]$: $\displaystyle\int_a^b f(x)\,dx$ bằng diện tích hình giới hạn bởi đồ thị, trục $Ox$ và hai đường $x=a$, $x=b$.
Đổi biến $u=1-x$: $\displaystyle\int_a^b f(1-x)\,dx=\int_{1-b}^{1-a}f(u)\,du$.
$v(t)=s'(t)$, $a(t)=v'(t)$.
Quãng đường từ thời điểm $t_1$ đến $t_2$ (khi $v\ge0$): $s=\displaystyle\int_{t_1}^{t_2}v(t)\,dt$.
Vận tốc trung bình $=\dfrac{\text{quãng đường}}{\text{thời gian}}$.
Biết tốc độ thay đổi $F'(x)$ thì $F(b)=F(a)+\displaystyle\int_a^b F'(x)\,dx$.
Thể tích chất lỏng có diện tích mặt thoáng $S(x)$ ở độ cao $x$: $V(x)=\displaystyle\int_0^x S(u)\,du$ và $\dfrac{dV}{dt}=S(x)\cdot\dfrac{dx}{dt}$.
Hình giới hạn bởi $y=f(x)$, $y=g(x)$, $x=a$, $x=b$: $S=\displaystyle\int_a^b|f(x)-g(x)|\,dx$.
Hình giới hạn bởi $x=f(y)$, $x=g(y)$, $y=c$, $y=d$: $S=\displaystyle\int_c^d|f(y)-g(y)|\,dy$.
Hình có tính đối xứng: tính một phần rồi nhân lên.

### 1.5. Thể tích vật thể theo thiết diện

##TC
Vật thể nằm giữa hai mặt phẳng vuông góc với $Ox$ tại $x=a$, $x=b$; thiết diện tại $x$ có diện tích $S(x)$: $V=\displaystyle\int_a^b S(x)\,dx$.
Cách làm: chọn trục $Ox$ vuông góc với các thiết diện đã biết hình dạng, viết kích thước thiết diện theo $x$, tính $S(x)$ rồi lấy tích phân.
Tam giác đều cạnh $a$: $S=\dfrac{\sqrt{3}}{4}a^2$. Lục giác đều cạnh $a$: $S=\dfrac{3\sqrt{3}}{2}a^2$. Hình vuông cạnh $a$: $S=a^2$.
Hình giới hạn bởi parabol và dây cung dài $d$, đỉnh parabol cách dây một khoảng $h$: $S=\dfrac{2}{3}dh$.
Đường tròn $x^2+y^2=R^2$: dây cung vuông góc với $Ox$ tại $x$ dài $2\sqrt{R^2-x^2}$.
Elip $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$: dây cung vuông góc với $Ox$ tại $x$ dài $\dfrac{2b}{a}\sqrt{a^2-x^2}$.
Hai dải song song có bề rộng $d_1$, $d_2$ cắt nhau theo góc $\alpha$: phần chung là hình bình hành, $S=\dfrac{d_1d_2}{\sin\alpha}$.
Hai hình tròn bán kính $r$, $R$, tâm cách nhau $d$: phần chung có diện tích
$S=r^2\arccos\alpha+R^2\arccos\beta-\dfrac{1}{2}\sqrt{(r+R-d)(d+r-R)(d-r+R)(d+r+R)}$,
với $\alpha=\dfrac{d^2+r^2-R^2}{2dr}$, $\beta=\dfrac{d^2+R^2-r^2}{2dR}$.
Vật thể có thiết diện không đổi (lăng trụ): $V=S_{\text{đáy}}\cdot h$.
Hồ có mặt nước là miền $0\le y\le f(x)$, $a\le x\le b$, độ sâu tại hoành độ $x$ là $h(x)$: $V=\displaystyle\int_a^b h(x)\,f(x)\,dx$.

##CY
Tích phân khó lấy nguyên hàm (chứa căn, arccos, …): bấm máy tính tích phân, chỉ làm tròn ở kết quả cuối.

### 1.6. Khối tròn xoay

##TC
Thiết diện vuông góc với trục là hình tròn bán kính $R(x)$: $V=\pi\displaystyle\int_a^b R^2(x)\,dx$.
Mực chất lỏng cao $h$ (tính từ đáy $x=0$): $V(h)=\pi\displaystyle\int_0^h R^2(x)\,dx$.
Quay hình giới hạn bởi $y=f(x)$, $y=0$, $x=a$, $x=b$ quanh $Ox$: $V=\pi\displaystyle\int_a^b f^2(x)\,dx$.
Quay hình giới hạn bởi $x=g(y)$, $x=0$, $y=c$, $y=d$ quanh $Oy$: $V=\pi\displaystyle\int_c^d g^2(y)\,dy$.
Phần nằm giữa $y=f(x)$ và $y=g(x)$ ($0\le g\le f$) quay quanh $Ox$: $V=\pi\displaystyle\int_a^b\left(f^2(x)-g^2(x)\right)dx$.
Khối cầu bán kính $R$: $V=\dfrac{4}{3}\pi R^3$.

### 1.7. Phương pháp toạ độ trong không gian

##TC
Hình chiếu $H$ của $A$ lên $(P):ax+by+cz+d=0$: $H=A+t\vec{n}$ với $\vec{n}=(a;b;c)$; thay toạ độ $H$ vào $(P)$ để tìm $t$.
Điểm đối xứng của $A$ qua $(P)$: $A'=2H-A$.
$d(d_1,d_2)=\dfrac{\left|[\vec{u}_1,\vec{u}_2]\cdot\overrightarrow{AB}\right|}{\left|[\vec{u}_1,\vec{u}_2]\right|}$, với $A\in d_1$, $B\in d_2$.
$[\vec{u}_1,\vec{u}_2]=(b_1c_2-c_1b_2;\,c_1a_2-a_1c_2;\,a_1b_2-b_1a_2)$ với $\vec{u}_1=(a_1;b_1;c_1)$, $\vec{u}_2=(a_2;b_2;c_2)$.
Với $I$ thoả mãn $\alpha\overrightarrow{IA}+\beta\overrightarrow{IB}+\gamma\overrightarrow{IC}=\vec{0}$, tức $I=\dfrac{\alpha A+\beta B+\gamma C}{\alpha+\beta+\gamma}$ ($\alpha+\beta+\gamma>0$):
$\alpha MA^2+\beta MB^2+\gamma MC^2=(\alpha+\beta+\gamma)MI^2+\alpha IA^2+\beta IB^2+\gamma IC^2$.
Thay toạ độ $A$, $B$ vào vế trái phương trình $(P)$: cùng dấu thì $A,B$ cùng phía, trái dấu thì khác phía.
$M$ thuộc $(P)$: nếu $A,B$ khác phía thì $MA+MB\ge AB$; nếu cùng phía thì $MA+MB=MA'+MB\ge A'B$ với $A'$ đối xứng với $A$ qua $(P)$; dấu "$=$" khi $M$ nằm trên đoạn thẳng đó.
$\vec{u}_\Delta=\vec{u}_d-\dfrac{\vec{u}_d\cdot\vec{n}_\alpha}{|\vec{n}_\alpha|^2}\,\vec{n}_\alpha$ (hình chiếu của $\vec{u}_d$ lên $(\alpha)$) là vectơ chỉ phương của đường thẳng $\Delta$ nằm trong $(\alpha)$ tạo với $d$ góc nhỏ nhất.
Mặt phẳng $(P)$ chứa $d$ tạo với $(Q)$ góc nhỏ nhất khi $\vec{n}_P=\vec{n}_Q-\dfrac{\vec{n}_Q\cdot\vec{u}_d}{|\vec{u}_d|^2}\,\vec{u}_d$.
Mặt phẳng cắt mặt cầu tâm $I$, bán kính $R$ theo đường tròn bán kính $r=\sqrt{R^2-d^2}$, với $d$ là khoảng cách từ $I$ đến mặt phẳng.

### 1.8. Xác suất có điều kiện

##TC
$P(A|B)=\dfrac{P(AB)}{P(B)}$; $P(\overline{A}|B)=1-P(A|B)$.
$P(A)=P(B)\cdot P(A|B)+P(\overline{B})\cdot P(A|\overline{B})$.
$P(A)=P(B_1)P(A|B_1)+\ldots+P(B_k)P(A|B_k)$ với $B_1,\ldots,B_k$ đôi một xung khắc, hợp lại là biến cố chắc chắn.
$P(B|A)=\dfrac{P(B)\cdot P(A|B)}{P(A)}$, với $P(A)$ tính bằng công thức xác suất toàn phần.

# PHẦN 2. BÀI TẬP ỨNG DỤNG

### 2.1. Ứng dụng đạo hàm

[HÌNH: c1-tiep-tuyen]

##VD
Cho hàm số $y=\dfrac{2x-1}{x-1}$. Tiếp tuyến của đồ thị hàm số tại điểm có hoành độ bằng $2$ có phương trình là:
A. $y=-x+5$.
B. $y=-x+1$.
C. $y=x-1$.
D. $y=-x-5$.
Bài giải:
Phương trình tiếp tuyến tại điểm có hoành độ $x_0=2$: $y=f'(2)(x-2)+f(2)$.
Ta có $f(2)=\dfrac{2\cdot2-1}{2-1}=3$.
$f'(x)=\dfrac{2\cdot(-1)-(-1)\cdot1}{(x-1)^2}=\dfrac{-1}{(x-1)^2}$, suy ra $f'(2)=\dfrac{-1}{(2-1)^2}=-1$.
Tiếp tuyến: $y=-1\cdot(x-2)+3=-x+5$.
Vậy chọn A.

[HÌNH: c2-tiem-can]

##VD
Cho hàm số $y=\dfrac{2x-1}{x+1}\left(C\right)$. Biết rằng $M_{1}\left(x_{1};y_{1}\right)$ và $M_{2}\left(x_{2};y_{2}\right)$ là hai điểm trên đồ thị $\left(C\right)$ có tổng khoảng cách đến hai đường tiệm cận của $\left(C\right)$ nhỏ nhất. Tính giá trị $P=x_{1}.x_{2}+y_{1}y_{2}$.
Bài giải:
Hàm số $y=\dfrac{2x-1}{x+1}$ có tiệm cận đứng $x=-1$ và tiệm cận ngang $y=2$.
Gọi $M(x_0;y_0)$ thuộc $(C)$, ta có $y_0-2=\dfrac{2x_0-1}{x_0+1}-2=\dfrac{-3}{x_0+1}$.
Khoảng cách từ $M$ đến tiệm cận đứng: $d_1=|x_0+1|$.
Khoảng cách từ $M$ đến tiệm cận ngang: $d_2=|y_0-2|=\dfrac{3}{|x_0+1|}$.
Theo bất đẳng thức Cô-si: $d_1+d_2=|x_0+1|+\dfrac{3}{|x_0+1|}$
$\ge2\sqrt{|x_0+1|\cdot\dfrac{3}{|x_0+1|}}=2\sqrt{3}$.
Dấu "$=$" xảy ra khi $|x_0+1|=\dfrac{3}{|x_0+1|}\Leftrightarrow(x_0+1)^2=3\Leftrightarrow x_0=-1\pm\sqrt{3}$.
Với $x_1=-1+\sqrt{3}$ thì $y_1=2-\dfrac{3}{\sqrt{3}}=2-\sqrt{3}$.
Với $x_2=-1-\sqrt{3}$ thì $y_2=2+\dfrac{3}{\sqrt{3}}=2+\sqrt{3}$.
$P=x_1x_2+y_1y_2=(-1+\sqrt{3})(-1-\sqrt{3})+(2-\sqrt{3})(2+\sqrt{3})=(1-3)+(4-3)=-1$.
Vậy $P=-1$.

[ẢNH: T112020401185]

##VD
Mảnh đất vườn của nhà anh Điệp có một phần ranh giới cũng là một phần đường cong $\left(C\right) :y=\dfrac{x+a}{x+b}$bao quanh nó là sông nước. Với hệ trục tọa độ $Oxy$ thích hợp, đơn vị trên mỗi trục là 10 mét thì đường cong $\left(C\right)$ đi qua điểm $\left(2;3\right)$ và có đường tiệm cận đứng $x=1$. Hàng ngày anh Điệp phải dùng thuyền máy để vận chuyển trái cây từ khu vườn của mình đến hai tuyến đường $\Delta _{1} :2x+y-4=0$ và $\Delta _{2} :x+2y-2=0$ cho những người lái buôn từ nơi khác đến. Anh Điệp cần xác định một vị trí $M\left(x_{0};y_{0}\right)$ thuộc khu vườn của mình để tổng các khoảng cách từ vị trí $M$ đó đến hai tuyến đường $\Delta _{1},\Delta _{2}$ là bé nhất. Hỏi khoảng cách từ vị trí được chọn làm gốc tọa độ đến điểm $M$ là bao nhiêu mét (làm tròn đến hàng phần chục)?
Bài giải:
Tiệm cận đứng của $(C)$ là $x=-b$, mà tiệm cận đứng là $x=1$ nên $b=-1$.
$(C)$ đi qua $(2;3)$ nên $\dfrac{2+a}{2-1}=3\Leftrightarrow a=1$.
Do đó $(C):y=\dfrac{x+1}{x-1}$; khu vườn ứng với nhánh $x>1$ (theo hình).
Gọi $M\left(x_0;\dfrac{x_0+1}{x_0-1}\right)$ với $x_0>1$.
Khoảng cách từ $M$ đến $\Delta_1$: $d_1=\dfrac{\left|2x_0+\frac{x_0+1}{x_0-1}-4\right|}{\sqrt{5}}$
$=\dfrac{2x_0^2-5x_0+5}{\sqrt{5}(x_0-1)}$.
Khoảng cách từ $M$ đến $\Delta_2$: $d_2=\dfrac{\left|x_0+\frac{2(x_0+1)}{x_0-1}-2\right|}{\sqrt{5}}=\dfrac{x_0^2-x_0+4}{\sqrt{5}(x_0-1)}$.
(Hai tử số luôn dương vì có biệt thức âm.)
$d_1+d_2=\dfrac{3x_0^2-6x_0+9}{\sqrt{5}(x_0-1)}=\dfrac{3\left[(x_0-1)^2+2\right]}{\sqrt{5}(x_0-1)}=\dfrac{3}{\sqrt{5}}\left(x_0-1+\dfrac{2}{x_0-1}\right)$.
Theo Cô-si: $x_0-1+\dfrac{2}{x_0-1}\ge2\sqrt{2}$, dấu "$=$" khi $(x_0-1)^2=2\Leftrightarrow x_0=1+\sqrt{2}$.
Khi đó $y_0=\dfrac{2+\sqrt{2}}{\sqrt{2}}=\sqrt{2}+1$, tức $M(1+\sqrt{2};1+\sqrt{2})$.
$OM=\sqrt{2(1+\sqrt{2})^2}=\sqrt{2}(1+\sqrt{2})=2+\sqrt{2}\approx3{,}414$ (đơn vị).
Mỗi đơn vị là $10$ m nên $OM\approx34{,}1$ m.
Vậy khoảng cách là $34{,}1$ m.

[HÌNH: c4-hop]

##VD
Từ một tấm bìa hình vuông cạnh $12$ cm, người ta cắt bỏ ở bốn góc bốn hình vuông bằng nhau cạnh $x$ (cm) rồi gấp lên thành một chiếc hộp không nắp (hình vẽ). Thể tích lớn nhất của chiếc hộp bằng bao nhiêu $\text{cm}^3$?
Bài giải:
Gọi cạnh hình vuông cắt bỏ là $x$ (cm), điều kiện $0<x<6$.
Hộp có đáy là hình vuông cạnh $12-2x$, chiều cao $x$.
Thể tích hộp: $V(x)=x(12-2x)^2$.
$V'(x)=(12-2x)^2+x\cdot2(12-2x)\cdot(-2)$
$=(12-2x)(12-2x-4x)=(12-2x)(12-6x)$.
$V'(x)=0\Leftrightarrow x=2$ (loại $x=6$ vì $0<x<6$).
$V'(x)>0$ khi $0<x<2$ và $V'(x)<0$ khi $2<x<6$, nên $V(x)$ lớn nhất tại $x=2$.
$V(2)=2\cdot(12-4)^2=128$.
Vậy thể tích lớn nhất của hộp là $128\ \text{cm}^3$.

[HÌNH: c5-bo-bien]

##VD
Một nhà máy điện đặt tại vị trí $A$ trên bờ biển (coi bờ biển là một đường thẳng). Cần kéo đường dây điện từ $A$ ra một hòn đảo tại vị trí $C$. Khoảng cách ngắn nhất từ $C$ đến bờ biển là $CB=1$ km, khoảng cách $AB=4$ km (hình vẽ). Người ta kéo dây trên bờ từ $A$ đến điểm $M$ thuộc đoạn $AB$, rồi kéo dây dưới nước từ $M$ thẳng đến $C$. Chi phí lắp đặt mỗi km dây trên bờ là $40$ triệu đồng, mỗi km dây dưới nước là $50$ triệu đồng. Chi phí lắp đặt nhỏ nhất bằng bao nhiêu triệu đồng?
Bài giải:
Đặt $BM=x$ (km), điều kiện $0\le x\le4$.
Dây trên bờ: $AM=4-x$; dây dưới nước: $MC=\sqrt{BM^2+BC^2}=\sqrt{x^2+1}$.
Chi phí: $f(x)=40(4-x)+50\sqrt{x^2+1}$ (triệu đồng).
$f'(x)=-40+\dfrac{50x}{\sqrt{x^2+1}}$.
$f'(x)=0\Leftrightarrow5x=4\sqrt{x^2+1}\Leftrightarrow25x^2=16x^2+16\Leftrightarrow x^2=\dfrac{16}{9}\Leftrightarrow x=\dfrac{4}{3}$ (vì $x\ge0$).
So sánh: $f(0)=210$; $f\left(\dfrac{4}{3}\right)=40\cdot\dfrac{8}{3}+50\cdot\dfrac{5}{3}=190$; $f(4)=50\sqrt{17}\approx206{,}2$.
Vậy chi phí nhỏ nhất là $190$ triệu đồng.

[ẢNH: T1120000003130]

##VD
Người ta muốn xây dựng đường đi giữa hai thành phố $A$ và $B$ cách nhau một con sông. Người ta xây dựng một cây cầu $EF$ bắc qua sông dài $2$ km biết rằng thành phố $A$ cách con sông một khoảng là $4$ km và thành phố $B$ cách con sông một khoảng là $22$ km (hình vẽ), biết $HE+KF=6$ km. Hỏi chi phí thấp nhất người ta xây được đoạn đường (đi theo đường $AEFB$) kể cả cầu bắc qua sông giữa hai thành phố là bao nhiêu biết rằng xây cầu tốn $50$ tỷ đồng cho mỗi km và $1$ tỷ đồng cho mỗi km trên đất liền? (kết quả làm tròn đến hàng đơn vị)
Bài giải:
Đặt $HE=x$ (km) thì $KF=6-x$, điều kiện $0\le x\le6$.
Đoạn trên đất liền: $AE=\sqrt{AH^2+HE^2}=\sqrt{16+x^2}$ và $FB=\sqrt{BK^2+KF^2}=\sqrt{484+(6-x)^2}$.
Chi phí cầu: $2\cdot50=100$ (tỷ đồng).
Tổng chi phí: $T(x)=\sqrt{16+x^2}+\sqrt{484+(6-x)^2}+100$ (tỷ đồng).
$T'(x)=\dfrac{x}{\sqrt{16+x^2}}-\dfrac{6-x}{\sqrt{484+(6-x)^2}}$.
$T'(x)=0\Leftrightarrow x\sqrt{484+(6-x)^2}=(6-x)\sqrt{16+x^2}$.
Bình phương hai vế: $484x^2=16(6-x)^2\Leftrightarrow22x=4(6-x)\Leftrightarrow x=\dfrac{12}{13}$.
Khi đó $AE=\dfrac{2\sqrt{712}}{13}$, $FB=\dfrac{11\sqrt{712}}{13}$ nên $T\left(\dfrac{12}{13}\right)=\sqrt{712}+100\approx126{,}68$.
So sánh: $T(0)\approx126{,}80$; $T(6)\approx129{,}21$.
Vậy chi phí thấp nhất khoảng $127$ tỷ đồng.

##VD
Một cơ sở sản xuất khăn mặt đang bán mỗi chiếc khăn với giá 40.000 đồng một chiếc và mỗi tháng cơ sở bán được trung bình 3.000 chiếc khăn. Cơ sở sản xuất đang có kế hoạch tăng giá bán để có lợi nhận tốt hơn. Sau khi tham khảo thị trường, người quản lý thấy rằng nếu từ mức giá 40.000 đồng mà cứ tăng giá thêm 1.000 đồng thì mỗi tháng sẽ bán ít hơn 100 chiếc. Biết vốn sản xuất một chiếc khăn không thay đổi là 22.000 đồng. Để đạt lợi nhuận lớn nhất thì mỗi chiếc khăn cần tăng thêm x đồng. Tính giá trị của x.
Bài giải:
Giá mỗi chiếc tăng thêm $x$ đồng ($x\ge0$).
Lãi mỗi chiếc: $40000+x-22000=18000+x$ (đồng).
Cứ tăng $1000$ đồng thì bán ít đi $100$ chiếc, nên số khăn bán được: $3000-\dfrac{x}{10}$.
Lợi nhuận: $L(x)=(18000+x)\left(3000-\dfrac{x}{10}\right)=-\dfrac{x^2}{10}+1200x+54000000$.
$L(x)$ là hàm bậc hai có hệ số $-\dfrac{1}{10}<0$ nên lớn nhất tại $x=-\dfrac{1200}{2\cdot\left(-\frac{1}{10}\right)}=6000$.
Vậy $x=6000$.

##VD
Anh An thành lập một công ty sản xuất in ấn Sách Giáo Khoa chương trình "Cánh diều". Nhằm tạo điều kiện cho các nhà sách tiêu thụ giá hợp lí, đơn giá mỗi bộ sách ban đầu được biểu diễn theo hàm $p\left( x \right)=240-3x$ (nghìn đồng) với $x$ là số lượng từng bộ sách bán ra và tổng chi phí sản xuất được biểu diễn theo hàm $C\left( x \right)=75+\left( 80+T \right)x-x^{2}$ (nghìn đồng) với mọi $x$ thỏa mãn $0\le x\le 40$, trong đó $T$ (nghìn đồng) là mức thuế giá trị gia tăng VAT phải đóng trên từng số lượng bộ sách sản xuất ra mà công ty anh An phải chi trả. Xem như công ty anh An sản xuất đều đặn trong điều kiện lí tưởng, khi lợi nhuận của công ty đạt giá trị cao nhất thì tổng mức thuế phải chi trả cũng đồng thời cao nhất. Khi đó mức thuế của mỗi bộ sách mà công ty phải trả là bao nhiêu (Đơn vị: nghìn đồng)?
Bài giải:
Doanh thu: $x\cdot p(x)=240x-3x^2$.
Lợi nhuận: $L(x)=240x-3x^2-\left[75+(80+T)x-x^2\right]=-2x^2+(160-T)x-75$.
$L(x)$ là hàm bậc hai có hệ số $-2<0$ nên lớn nhất tại $x=\dfrac{160-T}{4}$.
Khi đó tổng tiền thuế: $S=T\cdot x=\dfrac{T(160-T)}{4}=\dfrac{-T^2+160T}{4}$.
$S$ lớn nhất tại $T=\dfrac{160}{2}=80$; lúc này $x=\dfrac{160-80}{4}=20$, thoả mãn $0\le x\le40$.
Vậy mức thuế mỗi bộ sách là $80$ nghìn đồng.

### 2.2. Vectơ và hệ trục toạ độ trong không gian

[HÌNH: c9-thang-hang]

##VD
Trong không gian $Oxyz$, cho hai điểm $A(4;2;-1)$, $B(1;-1;2)$. Điểm $N(a;b;0)$ thuộc mặt phẳng $(Oxy)$ sao cho $A,B,N$ thẳng hàng. Khi đó giá trị $P=a+2b$ bằng bao nhiêu?
Bài giải:
$\overrightarrow{AB}=(1-4;\,-1-2;\,2+1)=(-3;-3;3)$.
$A,B,N$ thẳng hàng nên $\overrightarrow{AN}=t\overrightarrow{AB}$, suy ra $N(4-3t;\,2-3t;\,-1+3t)$.
$N\in(Oxy)$ nên $-1+3t=0\Leftrightarrow t=\dfrac{1}{3}$.
Suy ra $N(3;1;0)$, tức $a=3$, $b=1$.
Vậy $P=a+2b=3+2=5$.

[ẢNH: T1120000003370]

##VD
Với hệ trục tọa độ $Oxyz$ sao cho $O$ nằm trên mặt nước, mặt phẳng $(Oxy)$ là mặt nước, trục $Oz$ hướng lên trên (đơn vị đo: mét), một con chim bói cá đang ở vị trí cách mặt nước $2{,}5$ m, cách mặt phẳng $(Oxz),(Oyz)$ lần lượt là $5$ m và $3$ m phóng thẳng xuống vị trí con cá, biết con cá cách mặt nước $90$ cm và cách mặt phẳng $(Oxz),(Oyz)$ lần lượt là $4$ m và $3{,}5$ m. Biết tọa độ điểm $B(x;y;z)$ là lúc chim bói cá vừa tiếp xúc với mặt nước. Tính tổng $x-y+z$. (Kết quả lấy tròn đến hai chữ số thập phân)
Bài giải:
Chim ở trên mặt nước $2{,}5$ m, cách $(Oxz)$ là $5$ m, cách $(Oyz)$ là $3$ m nên chim ở $C(3;5;2{,}5)$.
Cá ở dưới mặt nước $0{,}9$ m nên cá ở $A(3{,}5;4;-0{,}9)$.
$\overrightarrow{CA}=(0{,}5;-1;-3{,}4)$.
$B$ thuộc đường thẳng $CA$ nên $B(3+0{,}5t;\,5-t;\,2{,}5-3{,}4t)$.
$B\in(Oxy)$ nên $2{,}5-3{,}4t=0\Leftrightarrow t=\dfrac{25}{34}$.
Suy ra $x=3+\dfrac{25}{68}$, $y=5-\dfrac{25}{34}$, $z=0$.
$x-y+z=-2+\dfrac{75}{68}=-\dfrac{61}{68}\approx-0{,}90$.
Vậy $x-y+z\approx-0{,}90$.

##VD
Trong không gian với hệ tọa độ $Oxyz$ (đơn vị trên mỗi trục là mét), một flycam đang ở vị trí $A(10;20;30)$ thì bay thẳng theo hướng của vectơ $\overrightarrow{u}=(2;1;2)$ với tốc độ không đổi $6$ m/s. Sau $10$ giây, flycam ở vị trí $B(a;b;c)$. Tính $a+b+c$.
Bài giải:
Quãng đường flycam bay được: $s=6\cdot10=60$ (m).
$|\vec{u}|=\sqrt{2^2+1^2+2^2}=3$.
$\overrightarrow{AB}$ cùng hướng $\vec{u}$ và $AB=60$ nên $\overrightarrow{AB}=\dfrac{60}{3}\vec{u}=20(2;1;2)=(40;20;40)$.
Suy ra $B(10+40;\,20+20;\,30+40)=(50;40;70)$.
Vậy $a+b+c=50+40+70=160$.

##VD
Trong một cuộc diễn tập phòng không, một bệ phóng tên lửa phòng không được đặt tại vị trí $O\left( 0;0;0 \right)$(trong không gian $Oxyz$ với đơn vị trên các trục tính theo ki-lô-mét) có tầm bắn tối đa là 40 km và tên lửa được phóng ra với vận tốc không đổi 500 m/s. Một máy bay không người lái bay theo một đường thẳng có vec tơ chỉ phương $\overrightarrow{u}=\left( 3;-4;0 \right)$ với vận tốc không đổi 900 km/h. Khi phát hiện máy bay không người lái tại vị trí $A\left( -33;12;18 \right)$ thì tên lửa rời bệ phóng, khai hỏa và đã bắn hạ được mục tiêu tại điểm $B$. Hỏi khoảng cách từ bệ phóng tên lửa đến vị trí máy bay không người lái bị bắn hạ bằng bao nhiêu ki-lô-mét? (Giả sử cả máy bay không người lái và tên lửa đều bay theo đường thẳng và không chịu tác động của trọng lực hay lực cản không khí).
Bài giải:
Tốc độ tên lửa $500$ m/s $=1800$ km/h, gấp đôi tốc độ máy bay ($900$ km/h).
Cùng thời gian bay nên quãng đường tên lửa gấp đôi: $OB=2AB$.
Đặt $AB=s$. Vectơ đơn vị theo hướng $\vec{u}$ là $\left(\dfrac{3}{5};-\dfrac{4}{5};0\right)$ nên $B\left(-33+\dfrac{3s}{5};\,12-\dfrac{4s}{5};\,18\right)$.
$OB^2=\left(-33+\dfrac{3s}{5}\right)^2+\left(12-\dfrac{4s}{5}\right)^2+18^2=s^2-58{,}8s+1557$.
$OB^2=4s^2\Leftrightarrow3s^2+58{,}8s-1557=0\Leftrightarrow s=15$ (loại nghiệm âm).
Suy ra $B(-24;0;18)$ và $OB=\sqrt{24^2+18^2}=30$ km (nhỏ hơn tầm bắn $40$ km).
Vậy khoảng cách là $30$ km.

[HÌNH: c13-lap-phuong]

##VD
Cho hình lập phương $ABCD.A'B'C'D'$ có cạnh bằng 20 cm. Hai chú kiến vàng và đen xuất phát cùng một lúc tại các vị trí $A$ và $D$, kiến vàng đi từ $A$ đến $D'$ với vận tốc 2 cm/s và kiến đen đi từ $D$ đến $B$ với vận tốc 3 cm/s. Hỏi khoảng cách ngắn giữa hai chú kiến là bao nhiêu cm. Viết kết quả làm tròn đến hàng phần chục.
Bài giải:
Chọn hệ trục gốc $A$: $B(20;0;0)$, $D(0;20;0)$, $D'(0;20;20)$.
Kiến vàng đi trên $AD'$ (hướng $(0;1;1)$, dài $\sqrt{2}$) với tốc độ $2$: sau $t$ giây ở $P(0;\sqrt{2}t;\sqrt{2}t)$.
Kiến đen đi trên $DB$ (hướng $(1;-1;0)$, dài $\sqrt{2}$) với tốc độ $3$: sau $t$ giây ở $Q\left(\dfrac{3t}{\sqrt{2}};\,20-\dfrac{3t}{\sqrt{2}};\,0\right)$.
$PQ^2=\dfrac{9t^2}{2}+\left(20-\dfrac{5t}{\sqrt{2}}\right)^2+2t^2$
$=19t^2-100\sqrt{2}t+400$.
$PQ^2$ nhỏ nhất tại $t=\dfrac{100\sqrt{2}}{2\cdot19}=\dfrac{50\sqrt{2}}{19}$ (lúc này cả hai kiến vẫn đang đi).
$PQ^2_{\min}=400-\dfrac{(100\sqrt{2})^2}{4\cdot19}=\dfrac{2600}{19}$, suy ra $PQ_{\min}\approx11{,}7$.
Vậy khoảng cách ngắn nhất là $11{,}7$ cm.

[ẢNH: T112070311024]

##VD
Trạm kiểm soát không lưu đang theo dõi hai máy bay. Giả sử trong không gian với hệ trục tọa độ $Oxyz$, đơn vị đo lấy theo kilomet, tại cùng một thời điểm theo dõi ban đầu; máy bay thứ nhất ở tọa độ $A(0; 35; 10)$, bay theo hướng vectơ $\vec{v_1} = (3; 4; 0)$ với tốc độ không đổi $900(\text{km/h})$ và máy bay thứ hai ở tọa độ $B(31; 10; 11)$, bay theo hướng vectơ $\vec{v_2} = (5; 12; 0)$ với tốc độ không đổi $910(\text{km/h})$. Biết rằng khoảng cách an toàn tối thiểu giữa hai máy bay là 5 hải lý (khoảng $9,3 \text{ km}$). Nếu hai máy bay tiếp tục duy trì hướng và tốc độ bay như trên thì sau ít nhất bao nhiêu phút (kể từ thời điểm theo dõi ban đầu), hai máy bay vi phạm khoảng cách an toàn (kết quả làm tròn đến hàng phần trăm)?
Bài giải:
Vận tốc máy bay 1: $900\cdot\dfrac{(3;4;0)}{5}=(540;720;0)$; máy bay 2: $910\cdot\dfrac{(5;12;0)}{13}=(350;840;0)$.
Sau $t$ giờ: $P_1(540t;\,35+720t;\,10)$, $P_2(31+350t;\,10+840t;\,11)$.
$\overrightarrow{P_1P_2}=(31-190t;\,120t-25;\,1)$.
$d^2=(31-190t)^2+(120t-25)^2+1$
$=50500t^2-17780t+1587$.
Vi phạm khoảng cách an toàn khi $d\le9{,}3$
$\Leftrightarrow50500t^2-17780t+1587\le86{,}49$.
$\Leftrightarrow50500t^2-17780t+1500{,}51\le0\Leftrightarrow t_1\le t\le t_2$ với $t_1\approx0{,}1403$.
Thời điểm sớm nhất: $t_1\approx0{,}1403$ giờ $\approx0{,}1403\cdot60\approx8{,}42$ phút.
Vậy sau ít nhất $8{,}42$ phút.

[HÌNH: c15-ba-luc]

##VD
Có ba lực cùng tác động vào một cái bàn như hình vẽ. Trong đó hai lực $\vec F_1,\vec F_2$ tạo với nhau một góc $100^\circ$ và có độ lớn lần lượt là $9N$ và $4N$, lực $\vec F_3$ vuông góc hai lực $\vec F_1,\vec F_2$ và có độ lớn $7N$. Độ lớn hợp lực của ba lực trên là $a\,(N)$, tìm giá trị của $a$ (làm tròn số đến hàng đơn vị).
Bài giải:
$|\vec{F}_1+\vec{F}_2|^2=9^2+4^2+2\cdot9\cdot4\cos100^\circ\approx84{,}50$.
$\vec{F}_3$ vuông góc với $\vec{F}_1$ và $\vec{F}_2$ nên vuông góc với $\vec{F}_1+\vec{F}_2$.
Suy ra $|\vec{F}|^2=|\vec{F}_1+\vec{F}_2|^2+F_3^2$
$\approx84{,}50+49=133{,}50$.
$a=|\vec{F}|\approx\sqrt{133{,}50}\approx11{,}55$.
Vậy $a\approx12$.

[HÌNH: c16-tam-go]

##VD
Một tấm gỗ tròn được treo song song với mặt phẳng nằm ngang bởi ba sợi dây không giãn xuất phát từ điểm $O$ trên trần nhà và lần lượt buộc vào ba điểm $A$, $B$, $C$ trên tấm gỗ tròn sao cho các lực căng $F_1$, $F_2$, $F_3$ lần lượt trên mỗi dây $OA$, $OB$, $OC$ đôi một vuông góc với nhau và có độ lớn $|F_1| = |F_2| = |F_3| = 10$ (N) (xem hình vẽ).
Tính trọng lượng $P$ của tấm gỗ tròn đó.
Bài giải:
Tấm gỗ cân bằng nên trọng lượng bằng độ lớn hợp lực căng: $P=|\vec{F}_1+\vec{F}_2+\vec{F}_3|$.
Ba lực đôi một vuông góc nên $P=\sqrt{10^2+10^2+10^2}=10\sqrt{3}$.
Vậy $P=10\sqrt{3}\approx17{,}32$ N.

[ẢNH: T1120000003023]

##VD
Một chiếc điện thoại iPhone được đặt trên một giá đỡ có ba chân với điểm đặt $S(0;0;20)$ và các điểm chạm mặt đất của ba chân lần lượt là $A(0;-6;0)$, $B(3\sqrt3;3;0)$, $C(-3\sqrt3;3;0)$ (đơn vị cm). Cho biết điện thoại có trọng lượng là $2$ N và ba lực tác dụng lên giá đỡ được phân bố như hình vẽ bên dưới là ba lực $\vec F_1,\vec F_2,\vec F_3$ có độ lớn bằng nhau. Biết tọa độ của lực $\vec F_1=(a;b;c)$. Khi đó giá trị $T=2a+5b+6c$ bằng bao nhiêu?
Bài giải:
$\overrightarrow{SA}=(0;-6;-20)$, $\overrightarrow{SB}=(3\sqrt{3};3;-20)$, $\overrightarrow{SC}=(-3\sqrt{3};3;-20)$; ba vectơ có cùng độ dài $\sqrt{436}$.
Ba lực cùng độ lớn, cùng hướng với $\overrightarrow{SA},\overrightarrow{SB},\overrightarrow{SC}$ nên $\vec{F}_1=k\overrightarrow{SA}$, $\vec{F}_2=k\overrightarrow{SB}$, $\vec{F}_3=k\overrightarrow{SC}$ ($k>0$).
Tổng ba lực bằng trọng lực của điện thoại: $k(0;0;-60)=(0;0;-2)\Rightarrow k=\dfrac{1}{30}$.
Suy ra $\vec{F}_1=\dfrac{1}{30}(0;-6;-20)=\left(0;-\dfrac{1}{5};-\dfrac{2}{3}\right)$.
$T=2\cdot0+5\cdot\left(-\dfrac{1}{5}\right)+6\cdot\left(-\dfrac{2}{3}\right)=-1-4=-5$.
Vậy $T=-5$.

[ẢNH: T112070109001]

##VD
Một chiếc ô tô được đặt trên mặt đáy dưới của một khung sắt có dạng hình hộp chữ nhật với đáy trên là hình chữ nhật $ABCD$, mặt phẳng $(ABCD)$ song song với mặt phẳng nằm ngang. Khung sắt đó được buộc vào móc $E$ của chiếc cần cẩu sao cho các đoạn dây cáp $EA, EB, EC, ED$ có độ dài bằng nhau và cùng tạo với mặt phẳng $(ABCD)$ một góc bằng $60^\circ$. Chiếc cần cẩu kéo khung sắt lên theo phương thẳng đứng. Tính trọng lượng của chiếc xe ô tô (làm tròn đến hàng đơn vị), biết rằng các lực căng $F_1, F_2, F_3, F_4$ đều có cường độ là $4700$ N và trọng lượng của khung sắt là $3000$ N.
Bài giải:
Mỗi dây tạo với mặt phẳng ngang góc $60^\circ$ nên thành phần thẳng đứng của mỗi lực căng là $4700\sin60^\circ=2350\sqrt{3}$ N.
Hệ cân bằng: tổng thành phần thẳng đứng của bốn lực căng bằng trọng lượng xe cộng trọng lượng khung.
$4\cdot2350\sqrt{3}=P_{xe}+3000$
$\Rightarrow P_{xe}=9400\sqrt{3}-3000\approx13281$.
Vậy trọng lượng ô tô khoảng $13281$ N.

### 2.3. Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm

##VD
Mỗi ngày bác Bình đều đi bộ để rèn luyện sức khoẻ. Quãng đường đi bộ mỗi ngày (đơn vị: $km$) của bác Bình trong $20$ ngày được thống kê lại ở bảng sau:
$\begin{array}{|c|c|c|c|c|c|} \hline \text{Quãng đường} & [2,7;3,0) & [3,0;3,3) & [3,3;3,6) & [3,6;3,9) & [3,9;4,2) \\ \hline \text{Số ngày} & 3 & 6 & 5 & 4 & 2 \\ \hline \end{array}$
Khoảng biến thiên của mẫu số liệu ghép nhóm trên bằng
A. $1,2$.
B. $0,362$.
C. $3,39$.
D. $1,5$.
Bài giải:
Nhóm đầu $[2{,}7;3{,}0)$, nhóm cuối $[3{,}9;4{,}2)$.
$R=4{,}2-2{,}7=1{,}5$.
Vậy chọn D.

##VD
Thống kê số thẻ vàng của mỗi câu lạc bộ bóng đá trong giải V-League 2023 (gồm $14$ đội bóng) cho kết quả sau:
$\begin{array}{|c|c|c|c|c|c|c|} \hline 49 & 79 & 59 & 52 & 68 & 73 & 45 \\ \hline 39 & 61 & 60 & 59 & 52 & 41 & 40 \\ \hline \end{array}$
Tìm khoảng biến thiên của mẫu số liệu ghép nhóm có độ dài bằng nhau với nhóm đầu tiên là $[30;40)$?
Bài giải:
Giá trị nhỏ nhất là $39$, lớn nhất là $79$.
Ghép nhóm độ dài $10$ bắt đầu từ $[30;40)$: $[30;40),[40;50),\ldots,[70;80)$; nhóm cuối là $[70;80)$ vì chứa $79$.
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
Mẫu gốc: giá trị lớn nhất $69$, nhỏ nhất $41$, nên $R=69-41=28$.
Mẫu ghép nhóm độ dài $5$: $[40;45),\ldots,[65;70)$ (nhóm cuối chứa $69$), nên $R=70-40=30$.
Hiệu: $30-28=2$.
Vậy chọn B.

##VD
Thành tích môn nhảy cao của các vận động viên tại một giải điền kinh dành cho học sinh trung học phổ thông được cho ở bảng phân bố ghép lớp sau.
$\begin{array}{|c|c|c|c|c|}\hline\text{Mức xà (cm)}&[170;172)&[172;174)&[174;176)&[176;178)\\\hline\text{Số vận động viên}&3&10&6&1\\\hline\end{array}$
Mức xà trung bình của các vận động viên bằng
A. $173{,}55$ cm.
B. $174$ cm.
C. $173{,}5$ cm.
D. $173{,}45$ cm.
Bài giải:
Giá trị đại diện các nhóm: $171;173;175;177$; tần số $3;10;6;1$; $n=20$.
$\overline{x}=\dfrac{171\cdot3+173\cdot10+175\cdot6+177\cdot1}{20}=\dfrac{3470}{20}=173{,}5$.
Vậy chọn C.

[ẢNH: T1120000003582]

##VD
Kết quả khảo sát thời gian sử dụng liên tục (đơn vị: giờ) từ lúc sạc đầy cho đến khi hết pin của một số máy vi tính cùng loại được mô tả bằng biểu đồ bên. Hãy xác định số trung bình của thời gian sử dụng pin.
A. $\frac{37}{5}$.
B. $\frac{25}{3}$.
C. $\frac{23}{3}$.
D. $\frac{73}{10}$.
Bài giải:
Đọc biểu đồ: các nhóm $[7{,}2;7{,}4)$, $[7{,}4;7{,}6)$, $[7{,}6;7{,}8)$, $[7{,}8;8{,}0)$ có tần số $2;4;7;5$; $n=18$.
Giá trị đại diện: $7{,}3;7{,}5;7{,}7;7{,}9$.
$\overline{x}=\dfrac{2\cdot7{,}3+4\cdot7{,}5+7\cdot7{,}7+5\cdot7{,}9}{18}=\dfrac{138}{18}=\dfrac{23}{3}$.
Vậy chọn C.

##VD
Thời gian hoàn thành một bài tập khó (đơn vị là phút) của học sinh nữ lớp 12E thu được kết quả thống kê sau:
$\begin{array}{|c|c|c|c|c|c|} \hline \text{Thời gian (phút)} & [0;4) & [4;8) & [8;12) & [12;16) & [16;20) \\ \hline \text{Số học sinh} & 2 & 4 & 7 & 4 & 3 \\ \hline \end{array}$
Nhóm chứa tứ phân vị $Q_{3}$ của bảng mẫu ghép nhóm trên có tần số là?
A. $15$.
B. $4$.
C. $17$.
D. $13$.
Bài giải:
$n=20$, $\dfrac{3n}{4}=15$.
Tần số tích luỹ: $2;\,6;\,13;\,17;\,20$.
$13<15\le17$ nên $Q_3$ thuộc nhóm $[12;16)$, nhóm này có tần số $4$.
Vậy chọn B.

##VD
Khảo sát thời gian xem điện thoại trong một ngày của một số học sinh khối 11 thu được mẫu số liệu ghép nhóm sau: (Thời gian (phút): $[0;20)$, $[20;40)$, $[40;60)$, $[60;80)$, $[80;100)$; Số học sinh: 5, 9, 12, 10, 6). Nhóm chứa tứ phân vị thứ nhất là
A. $[40;60)$.
B. $[60;80)$.
C. $[20;40)$.
D. $[0;20)$.
Bài giải:
$n=5+9+12+10+6=42$, $\dfrac{n}{4}=10{,}5$.
Tần số tích luỹ: $5;\,14;\ldots$
$5<10{,}5\le14$ nên $Q_1$ thuộc nhóm $[20;40)$.
Vậy chọn C.

[ẢNH: T1120000003623]

##VD
Hình dưới là biểu đồ biểu diễn Số lượng xuất khẩu gạo (đơn vị: triệu tấn) của Việt Nam giai đoạn 1989-2015. Tứ phân vị thứ nhất của mẫu số liệu cho bởi biểu đồ trên thuộc khoảng nào sau đây?
A. $[1;2)$.
B. $[4;5)$.
C. $[3;4)$.
D. $[2;3)$.
Bài giải:
Mẫu gồm $27$ số liệu (từ năm 1989 đến 2015).
$Q_1$ là trung vị của nửa dưới ($13$ số nhỏ nhất), tức là số thứ $7$ khi sắp xếp tăng dần.
Đọc biểu đồ và sắp xếp: $1{,}02;\ 1{,}37;\ 1{,}48;\ 1{,}62;\ 1{,}93;\ 1{,}96;\ 2{,}02;\ldots$
Suy ra $Q_1=2{,}02\in[2;3)$.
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
$n=40$, $\dfrac{2n}{4}=20$.
Tần số tích luỹ: $5;\,11;\,21;\ldots$ nên $Q_2$ thuộc nhóm $[160;165)$, với $C_{m-1}=11$, $n_m=10$.
$Q_2=160+\dfrac{20-11}{10}\cdot5=164{,}5$.
Vậy chọn D.

##VD
Mẫu số liệu ghép nhóm thống kê mức lương của một công ty (đơn vị: triệu đồng) được cho trong bảng dưới đây.
$\begin{array}{|c|c|c|c|c|c|}\hline \text{Nhóm (triệu đồng)} & [6;8) & [8;10) & [10;12) & [12;14) & [14;16)\\\hline \text{Tần số} & 6 & 14 & 18 & 10 & 2\\\hline\end{array}$ ($n=50$)
Tìm tứ phân vị thứ nhất của mẫu số liệu ghép nhóm (làm tròn đến hàng phần trăm).
Bài giải:
$n=50$, $\dfrac{n}{4}=12{,}5$.
Tần số tích luỹ: $6;\,20;\ldots$ nên $Q_1$ thuộc nhóm $[8;10)$, với $C_{m-1}=6$, $n_m=14$.
$Q_1=8+\dfrac{12{,}5-6}{14}\cdot2=8+\dfrac{13}{14}\approx8{,}93$.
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
$n=42$, $\dfrac{3n}{4}=31{,}5$.
Tần số tích luỹ: $5;\,14;\,26;\,36;\,42$ nên $Q_3$ thuộc nhóm $[60;80)$, với $C_{m-1}=26$, $n_m=10$.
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
$n=30$; tần số tích luỹ: $2;\,7;\,17;\,25;\,29;\,30$.
$\dfrac{n}{4}=7{,}5$ nên $Q_1$ thuộc nhóm $[40;50)$: $Q_1=40+\dfrac{7{,}5-7}{10}\cdot10=40{,}5$.
$\dfrac{3n}{4}=22{,}5$ nên $Q_3$ thuộc nhóm $[50;60)$: $Q_3=50+\dfrac{22{,}5-17}{8}\cdot10=56{,}875$.
$\Delta_Q=Q_3-Q_1=56{,}875-40{,}5=16{,}375$.
Vậy chọn C.

##VD
Khi thống kê điểm kiểm tra học kì 1 môn Toán khối 12 ở một trường phổ thông, người ta tổng hợp kết quả bằng một mẫu số liệu ghép nhóm. Mẫu số liệu ghép nhóm đó có tứ phân vị thứ nhất, tứ phân vị thứ hai, tứ phân vị thứ ba lần lượt là 4,0; 5,5 và 7,0 . Khoảng tứ phân vị của mẫu số liệu ghép nhóm đó bằng bao nhiêu?
A. 5,5
B. 7
C. 4
D. 3
Bài giải:
$\Delta_Q=Q_3-Q_1=7{,}0-4{,}0=3$.
Vậy chọn D.

##VD
Bạn An rất thích nhảy hiện đại. Thời gian tập nhảy mỗi ngày của bạn An được thống kê lại ở bảng sau:
$\begin{array}{|c|c|c|c|c|c|} \hline \text{Thời gian (phút)} & [20;25) & [25;30) & [30;35) & [35;40) & [40;45) \\ \hline \text{Số ngày} & 6 & 6 & 4 & 1 & 1 \\ \hline \end{array}$
Độ lệch chuẩn của mẫu số liệu ghép nhóm có giá trị gần nhất với giá trị nào dưới đây?
A. $31,25$.
B. $31,26$.
C. $5,4$.
D. $5,6$.
Bài giải:
Giá trị đại diện: $22{,}5;27{,}5;32{,}5;37{,}5;42{,}5$; tần số $6;6;4;1;1$; $n=18$.
$\overline{x}=\dfrac{6\cdot22{,}5+6\cdot27{,}5+4\cdot32{,}5+37{,}5+42{,}5}{18}=\dfrac{510}{18}=\dfrac{85}{3}$.
$s^2=\dfrac{6\cdot22{,}5^2+6\cdot27{,}5^2+4\cdot32{,}5^2+37{,}5^2+42{,}5^2}{18}-\left(\dfrac{85}{3}\right)^2=31{,}25$.
$s=\sqrt{31{,}25}\approx5{,}59$.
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
Giá trị đại diện: $6{,}75;7{,}25;7{,}75;8{,}25;8{,}75;9{,}25;9{,}75$; $n=82$.
$\overline{x}=\dfrac{8\cdot6{,}75+10\cdot7{,}25+16\cdot7{,}75+24\cdot8{,}25+13\cdot8{,}75+7\cdot9{,}25+4\cdot9{,}75}{82}=\dfrac{666}{82}\approx8{,}122$.
$s^2=\dfrac{8\cdot6{,}75^2+10\cdot7{,}25^2+\ldots+4\cdot9{,}75^2}{82}-\overline{x}^2=\dfrac{5459{,}125}{82}-\overline{x}^2\approx0{,}609$.
Vậy chọn D.

[ẢNH: T1120000003327]

##VD
Biểu đồ sau mô tả kết quả điều tra về mức tiêu thụ nước hàng tháng của hai khu dân cư A và B .
Gọi $S_{A};S_{B}$ lần lượt là độ lệch chuẩn của mẫu số liệu ghép nhóm của khu dân cư A và khu đân cư B. Để so sánh khu dân cư nào có mức tiêu thụ nước đồng đều hơn ta tính $\Delta_{S}=S_{A}-S_{B}$. Nếu $\Delta_{S}<0$ thì mức tiêu thụ nước của khu dân cư A đồng đều hơn, nếu $\Delta_{S}>0$ thì mức tiêu thụ nước của khu dân cư B đồng đều hơn. Tính $\Delta_{S}$ ( kết quả làm tròn tới hàng phần trăm)
Bài giải:
Đọc biểu đồ: giá trị đại diện $15;25;35;45;55$; khu A có tần số $4;5;3;4;2$ ($n=18$), khu B có $2;5;4;3;1$ ($n=15$).
Khu A: $\overline{x}_A=\dfrac{580}{18}$, $s_A^2=\dfrac{21850}{18}-\overline{x}_A^2\approx175{,}62$, suy ra $s_A\approx13{,}25$.
Khu B: $\overline{x}_B=\dfrac{485}{15}$, $s_B^2=\dfrac{17575}{15}-\overline{x}_B^2\approx126{,}22$, suy ra $s_B\approx11{,}23$.
$\Delta_S=s_A-s_B\approx2{,}02$.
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
Giá trị đại diện: $5{,}5;6{,}5;7{,}5;8{,}5;9{,}5$; mỗi lớp có $40$ học sinh.
$\overline{x}_A=\dfrac{293}{40}=7{,}325$; $\overline{x}_B=\dfrac{307}{40}=7{,}675$.
$s_A^2=\dfrac{2196}{40}-7{,}325^2=1{,}244375$; $s_B^2=\dfrac{2406}{40}-7{,}675^2=1{,}244375$.
Lớp 12B có điểm trung bình cao hơn, độ lệch chuẩn hai lớp bằng nhau.
Vậy chọn C.

##VD
Trong các mệnh đề sau mệnh đề nào sai ?
A. Độ lệch chuẩn có cùng đơn vị với đơn vị của mẫu số liệu.
B. Khi hai mẫu số liệu ghép nhóm có cùng đơn vị đo và có số trung bình cộng bằng nhau (hoặc xấp xỉ nhau), mẫu số liệu nào có độ lệch chuẩn nhỏ hơn thì mức độ phân tán của các số liệu trong mẫu đó sẽ thấp hơn.
C. Phương sai của mẫu số liệu ghép nhóm xấp xỉ phương sai của mẫu số liệu gốc và được dùng để đo mức độ phân tán của mẫu số liệu ghép nhóm đó
D. Độ lệch chuẩn của mẫu số liệu ghép nhóm luôn bằng độ lệch chuẩn của mẫu số liệu gốc và được dùng để đo mức độ phân tán của mẫu số liệu ghép nhóm đó.
Bài giải:
Độ lệch chuẩn của mẫu ghép nhóm chỉ xấp xỉ độ lệch chuẩn của mẫu gốc, không phải "luôn bằng".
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
Phương sai không phải luôn lớn hơn độ lệch chuẩn.
Chẳng hạn $s=0{,}5$ thì $s^2=0{,}25<s$.
Vậy chọn A.

##VD
Cho các mẫu số liệu ghép nhóm về doanh thu hàng tháng của một cửa hàng bán lẻ và doanh thu hành tháng một siêu thị có độ lệch chuẩn lần lượt là $s_{1}=10,9$ và $s_{2}=15,8$. Biết rằng lợi nhuận trung bình hàng tháng của cửa hàng bán lẻ và siêu thị khác nhau rất nhiều. Trong các khẳng định sau, khẳng định nào sai?
A. Độ lệch chuẩn cho doanh thu của cửa hàng bán lẻ thấp hơn của siêu thị.
B. Phương sai cho doanh thu của siêu thị cao hơn của cửa hàng bán lẻ.
C. Đầu tư vào siêu thị có độ rủi ro cao hơn đầu tư vào cửa hàng bán lẻ.
D. Không thể dựa vào độ lệch chuẩn để so sánh độ rủi ro khi đầu tư vào cửa hàng bán lẻ và siêu thị.
Bài giải:
$s_1<s_2$ nên A, B đúng.
Doanh thu trung bình hai nơi khác nhau rất nhiều nên không thể dựa vào độ lệch chuẩn để so sánh độ rủi ro: D đúng, C sai.
Vậy chọn C.

##VD
Hai mẫu số liệu ghép nhóm thống kê điểm kiểm tra học kì môn toán ở hai lớp 12A và 12B có điểm trung bình bằng nhau, và lần lượt có độ lệch chuẩn là $s_1=1{,}8$ và $s_2=2{,}16$. Hãy chọn phương án đúng trong các phương án sau:
A. Điểm của lớp 12A cao hơn lớp 12B.
B. Điểm của lớp 12A thấp hơn lớp 12B.
C. Điểm của lớp 12A xấp xỉ lớp 12B.
D. Điểm của lớp 12A đồng đều hơn lớp 12B.
Bài giải:
Hai lớp có điểm trung bình bằng nhau và $s_1<s_2$ nên điểm lớp 12A ít phân tán hơn, tức đồng đều hơn.
Vậy chọn D.

### 2.4. Nguyên hàm, tích phân và ứng dụng

[HÌNH: c41-dien-tich]

##VD
Cho hàm số $f(x)=\left\{ \begin{array}{cc} x^{2}, & x\le 1, \\ \dfrac{1}{x}, & x>1. \end{array} \right.$
a) Chứng tỏ rằng hàm số $f(x)$ liên tục trên $\mathbb{R}$.
b) Tính $\int\limits_{-1}^{2} f(x)dx$.
Bài giải:
a) Trên $(-\infty;1)$ và $(1;+\infty)$, $f(x)$ là hàm đa thức, phân thức nên liên tục.
Tại $x=1$: $\lim\limits_{x\to1^-}f(x)=\lim\limits_{x\to1^-}x^2=1$; $\lim\limits_{x\to1^+}f(x)=\lim\limits_{x\to1^+}\dfrac{1}{x}=1$; $f(1)=1$.
Suy ra $f$ liên tục tại $x=1$, do đó $f$ liên tục trên $\mathbb{R}$.
b) $\displaystyle\int_{-1}^{2}f(x)\,dx=\int_{-1}^{1}x^2\,dx+\int_{1}^{2}\dfrac{1}{x}\,dx$
$=\left.\dfrac{x^3}{3}\right|_{-1}^{1}+\left.\ln x\right|_{1}^{2}=\dfrac{2}{3}+\ln2$.
Vậy $\displaystyle\int_{-1}^{2}f(x)\,dx=\dfrac{2}{3}+\ln2$.

[HÌNH: c42-do-thi]

##VD
Cho hàm số $y=f(x)$ có đồ thị trên đoạn $[0;6]$ như hình vẽ (một phần là nửa đường tròn, một phần là đường gấp khúc). Tích phân $\int\limits_{0}^{7} f(x)dx$ bằng
A. $2\pi+4$.
B. $\pi+4$.
C. $2\pi^{2}+4$.
D. $\pi^{2}+4$.
Bài giải:
Đồ thị nằm trên trục $Ox$ nên tích phân bằng tổng diện tích các phần dưới đồ thị.
Trên $[0;4]$: nửa hình tròn bán kính $2$, diện tích $\dfrac{1}{2}\pi\cdot2^2=2\pi$.
Trên $[4;6]$: tam giác có đáy $2$, cao $2$, diện tích $2$.
Trên $[6;7]$: hình chữ nhật $1\times2$, diện tích $2$.
$\displaystyle\int_0^7f(x)\,dx=2\pi+2+2=2\pi+4$.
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
Theo hình, nửa đường tròn tâm $(1;2)$, bán kính $2$, nằm trên đoạn $[-1;3]$.
Phần dưới nửa đường tròn (tới trục $Ox$) gồm hình chữ nhật $4\times2$ và nửa hình tròn: diện tích $8+2\pi$.
Phần này gồm $(H)$ và phần dưới đồ thị $(C)$ nên $\displaystyle\int_{-1}^{3}f(x)\,dx=8+2\pi-\dfrac{31}{4}=2\pi+\dfrac{1}{4}$.
So sánh với $a\pi+\dfrac{b}{2}$: $a=2$, $b=\dfrac{1}{2}$, nên $a+b=\dfrac{5}{2}$.
Vậy chọn B.

[HÌNH: c44-van-toc]

##VD
Một ô tô đang chạy với vận tốc $10m/s$ thì gặp chướng ngại vật, người lái xe đạp phanh. Từ thời điểm đó, ô tô chuyển động chậm dần đều với vận tốc $v\left( t \right)=-2t+10\left( m/s \right)$, trong đó $t$ là khoảng thời gian tính bằng giây, kể từ lúc bắt đầu đạp phanh. Tính quãng đường ô tô di chuyển được trong $8$ giây cuối cùng.
A. $55m$.
B. $25m$.
C. $50m$.
D. $16m$.
Bài giải:
Xe dừng khi $v(t)=0\Leftrightarrow-2t+10=0\Leftrightarrow t=5$: xe phanh trong $5$ giây.
Vậy $8$ giây cuối gồm $3$ giây chạy đều $10$ m/s trước khi phanh và $5$ giây phanh.
Quãng đường chạy đều: $3\cdot10=30$ m.
Quãng đường phanh: $\displaystyle\int_0^5(-2t+10)\,dt$
$=\left.(-t^2+10t)\right|_0^5=25$ m.
$s=30+25=55$ m.
Vậy chọn A.

[HÌNH: c45-van-toc]

##VD
Khảo sát chuyển động của xe khách A trong $30$ phút trên một quãng đường ta thu được kết quả: vận tốc $v$ (m/phút) của xe khách theo thời gian $t$ (phút) được biểu diễn bởi hàm số
$v(t)=\begin{cases}100t,&0\le t\le10\\20t+800,&10<t\le20\\-10t+1400,&20<t\le30\end{cases}$
Tính vận tốc trung bình của xe khách trong $30$ phút đã khảo sát (kết quả làm tròn đến hàng đơn vị).
Bài giải:
Quãng đường trong $30$ phút: $s=\displaystyle\int_0^{30}v(t)\,dt$
$=\displaystyle\int_0^{10}100t\,dt+\int_{10}^{20}(20t+800)\,dt$
$+\displaystyle\int_{20}^{30}(-10t+1400)\,dt$.
$\displaystyle\int_0^{10}100t\,dt=\left.50t^2\right|_0^{10}=5000$.
$\displaystyle\int_{10}^{20}(20t+800)\,dt=\left.(10t^2+800t)\right|_{10}^{20}=11000$.
$\displaystyle\int_{20}^{30}(-10t+1400)\,dt=\left.(-5t^2+1400t)\right|_{20}^{30}=11500$.
$s=5000+11000+11500=27500$ m.
Vận tốc trung bình: $\dfrac{27500}{30}\approx917$ m/phút.
Vậy vận tốc trung bình khoảng $917$ m/phút.

[ẢNH: T112000000160]

##VD
Một vật chuyển động trong $4$giờ với vận tốc $v\left(km/h\right)$ phụ thuộc thời gian $t\left(h\right)$ có đồ thị của vận tốc như hình bên. Trong khoảng thời gian $2$ giờ kể từ khi bắt đầu chuyển động, đồ thị đó là một phần của đường parabol có đỉnh $I\left(2;7\right)$ và trục đối xứng của parabol song song với trục tung, khoảng thời gian còn lại đồ thị là đoạn thẳng $IA$. Tính quãng đường $s$ mà vật di chuyển được trong $4$ giờ đó. (kết quả làm tròn đến hàng phần chục)
Bài giải:
Trên $[0;2]$: parabol đỉnh $I(2;7)$ có dạng $v=a(t-2)^2+7$, đi qua $(0;3)$ nên $4a+7=3\Leftrightarrow a=-1$.
Suy ra $v=-(t-2)^2+7=-t^2+4t+3$.
Trên $[2;4]$: đoạn thẳng $IA$ với $A(4;3)$ có hệ số góc $\dfrac{3-7}{4-2}=-2$, nên $v=-2(t-2)+7=-2t+11$.
$s=\displaystyle\int_0^2(-t^2+4t+3)\,dt+\int_2^4(-2t+11)\,dt$
$=\dfrac{34}{3}+10=\dfrac{64}{3}\approx21{,}3$.
Vậy quãng đường khoảng $21{,}3$ km.

[ẢNH: T1120000002510]

##VD
Cho đồ thị biểu diễn vận tốc của hai xe A và B khởi hành cùng một lúc và cùng vạch xuất phát, đi cùng chiều trên một con đường. Biết đồ thị biểu diễn vận tốc của xe A là một đường parabol và đồ thị biểu diễn vận tốc của xe B là một đường thẳng như hình vẽ bên. Hỏi sau 5 giây kể từ lúc xuất phát thì khoảng cách giữa hai xe là bao nhiêu mét? (Làm tròn đến hàng phần chục và biết rằng xe $A$ sẽ dừng lại khi vận tốc bằng $0$).
Bài giải:
Xe A: parabol qua $(0;0)$, $(4;0)$ và $(3;60)$ nên $v_A=at(t-4)$ với $3a\cdot(-1)=60\Leftrightarrow a=-20$, tức $v_A=-20t^2+80t$.
Xe B: đường thẳng qua $O$ và $(3;60)$ nên $v_B=20t$.
Xe A dừng tại $t=4$ (khi $v_A=0$) nên trong $5$ giây xe A đi được $s_A=\displaystyle\int_0^4(-20t^2+80t)\,dt=\dfrac{640}{3}$ m.
Xe B đi được $s_B=\displaystyle\int_0^5 20t\,dt=\left.10t^2\right|_0^5=250$ m.
Khoảng cách: $250-\dfrac{640}{3}=\dfrac{110}{3}\approx36{,}7$ m.
Vậy sau $5$ giây hai xe cách nhau khoảng $36{,}7$ m.

##VD
Một chất điểm $A$ xuất phát từ $O$, chuyển động thẳng với vận tốc biến thiên theo thời gian bởi quy luật $v\left( t \right)=\dfrac{1}{120}t^{2}+\dfrac{58}{45}t\left( m/s \right)$, trong đó $t$ (giây) là khoảng thời gian tính từ lúc $A$ bắt đầu chuyển động. Từ trạng thái nghỉ, một chất điểm $B$ cũng xuất phát từ $O$, chuyển động thẳng cùng hướng với $A$ nhưng chậm hơn $3$ giây so với $A$ và có gia tốc bằng $a\left( m/s^{2} \right)$ ($a$ là hằng số). Sau khi $B$ xuất phát được $15$ giây thì đuổi kịp $A$. Vận tốc của $B$ tại thời điểm đuổi kịp $A$ bằng
A. $21\left( m/s \right)$
B. $25\left( m/s \right)$
C. $36\left( m/s \right)$
D. $30\left( m/s \right)$
Bài giải:
B xuất phát chậm hơn $3$ giây nên khi B đi được $15$ giây thì A đã đi được $18$ giây.
Quãng đường A đi: $\displaystyle\int_0^{18}\left(\dfrac{t^2}{120}+\dfrac{58t}{45}\right)dt=\left.\left(\dfrac{t^3}{360}+\dfrac{29t^2}{45}\right)\right|_0^{18}=16{,}2+208{,}8=225$ m.
B xuất phát từ trạng thái nghỉ với gia tốc $a$ nên $v_B=at$; quãng đường B đi: $\displaystyle\int_0^{15}at\,dt=\dfrac{225a}{2}$.
Hai chất điểm gặp nhau: $\dfrac{225a}{2}=225\Leftrightarrow a=2$.
Vận tốc của B lúc đó: $v_B(15)=2\cdot15=30$ m/s.
Vậy chọn D.

[ẢNH: T1120000002856]

##VD
Mặt cắt ngang của một ống dẫn khí nóng là hình vành khuyên như hình minh họa dưới đây:
Khí bên trong ống được duy trì ở $150\,{}^{\circ}$. Biết rằng nhiệt độ $T\,\,\left( {}^{\circ}C \right)$ tại điểm $A$ trên thành ống là hàm số của khoảng cách $x$(cm) từ $A$ đến tâm của mặt cắt và $T'\left( x \right)=\text{–}\frac{30}{x}\,\,\,\,\,\left( 6\le x\le 8 \right)$.
Tìm nhiệt độ mặt ngoài của ống.
Bài giải:
Mặt trong của ống ($x=6$) có nhiệt độ bằng khí bên trong: $T(6)=150$.
Mặt ngoài ứng với $x=8$: $T(8)=T(6)+\displaystyle\int_6^8T'(x)\,dx$
$=\displaystyle150+\int_6^8\left(-\dfrac{30}{x}\right)dx$.
$=150-30(\ln8-\ln6)=150-30\ln\dfrac{4}{3}\approx141{,}4$.
Vậy nhiệt độ mặt ngoài của ống khoảng $141{,}4^\circ$C.

[ẢNH: T1120000001327]

##VD
Một cái chậu đựng nước có dạng hình chóp cụt đều, đáy chậu là tam giác đều cạnh bằng $2dm$, miệng chậu là tam giác đều cạnh bằng $5dm$ và chiều cao chậu nước bằng $3dm$. Người ta bơm nước vào chậu với lưu lượng không đổi $\dfrac{\sqrt{3}}{3}$ lít/phút. Tại thời điểm $14$ phút sau khi bơm tốc độ dâng lên của nước trong chậu là $\dfrac{1}{a}$ dm/phút, giá trị của $a$ bằng bao nhiêu?
Bài giải:
Cạnh mặt nước tăng đều từ $2$ dm (đáy) đến $5$ dm (miệng, cao $3$ dm) nên ở độ cao $x$ cạnh mặt nước là $x+2$.
Diện tích mặt nước: $S(x)=\dfrac{\sqrt{3}}{4}(x+2)^2$.
Thể tích nước khi cao $x$: $V(x)=\displaystyle\int_0^x\dfrac{\sqrt{3}}{4}(u+2)^2\,du$
$=\dfrac{\sqrt{3}}{12}\left[(x+2)^3-8\right]$.
Sau $14$ phút: $V=14\cdot\dfrac{\sqrt{3}}{3}=\dfrac{14\sqrt{3}}{3}$ (lít $=$ dm$^3$).
$\dfrac{\sqrt{3}}{12}\left[(x+2)^3-8\right]=\dfrac{14\sqrt{3}}{3}\Leftrightarrow(x+2)^3=64\Leftrightarrow x=2$.
Ta có $\dfrac{dV}{dt}=S(x)\cdot\dfrac{dx}{dt}$, với $\dfrac{dV}{dt}=\dfrac{\sqrt{3}}{3}$ và $S(2)=4\sqrt{3}$.
Suy ra $\dfrac{dx}{dt}=\dfrac{\sqrt{3}}{3}:4\sqrt{3}=\dfrac{1}{12}$.
Vậy $a=12$.

[ẢNH: T112000000016]

##VD
Trong một mô hình kinh tế, hàm cung $y=S\left(x\right)$ là giá của một sản phẩm khi nhà sản xuất sẵn sàng bán ra $x$ sản phẩm, hàm cầu $y=D\left(x\right)$ là giá của một sản phẩm khi người tiêu dùng có nhu cầu mua $x$ sản phẩm. Điểm cắt nhau $\left(x_{0};y_{0}\right)$ của đồ thị hàm cầu và hàm cung được gọi là điểm cân bằng thị trường. Các nhà kinh tế gọi thặng dư tiêu dùng là diện tích của hình giới hạn bởi đồ thị hàm cầu, đường ngang $y=y_{0}$ và trục tung. Tương tự, thặng dư sản xuất là diện tích của hình giới hạn bởi đồ thị của hàm cung, đường ngang $y=y_{0}$ và trục tung (Hình vẽ). Xem xét thị trường tấm pin năng lượng mặt trời thế hệ mới được mô hình hóa theo mô hình kinh tế này. Hàm cầu là $p=D\left(x\right)=4-0,2x$ (triệu đồng/tấm). Hàm cung là $p=S\left(x\right)=0,4+0,1x+\dfrac{1}{m}x^{2}$ (triệu đồng/tấm). Trong đó $x$ là sản lượng (đơn vị: nghìn sản phẩm), $p$ là giá bán (đơn vị: triệu đồng/sản phẩm) và $m$ là chỉ số hiệu quả công nghệ ($m>0$). Biết rằng tại trạng thái cân bằng thị trường, thặng dư sản xuất đạt được là $4,2$ tỷ đồng. Tại thời điểm này, thặng dư tiêu dùng là bao nhiêu tỷ đồng?
Bài giải:
Tại điểm cân bằng $D(x_0)=S(x_0)$: $4-0{,}2x_0=0{,}4+0{,}1x_0+\dfrac{x_0^2}{m}$, suy ra $\dfrac{x_0^2}{m}=3{,}6-0{,}3x_0$.
Thặng dư sản xuất: $\displaystyle\int_0^{x_0}\left(y_0-S(x)\right)dx$
$=y_0x_0-\left(0{,}4x_0+0{,}05x_0^2+\dfrac{x_0^3}{3m}\right)$.
Thay $y_0=4-0{,}2x_0$ và $\dfrac{x_0^3}{3m}=\dfrac{x_0(3{,}6-0{,}3x_0)}{3}$
$=1{,}2x_0-0{,}1x_0^2$, được thặng dư sản xuất $=2{,}4x_0-0{,}15x_0^2$.
$2{,}4x_0-0{,}15x_0^2=4{,}2\Leftrightarrow x_0^2-16x_0+28=0\Leftrightarrow x_0=2$ hoặc $x_0=14$.
$x_0=14$ cho $\dfrac{x_0^2}{m}=3{,}6-4{,}2<0$, trái với $m>0$, nên $x_0=2$, $y_0=4-0{,}4=3{,}6$.
Thặng dư tiêu dùng: $\displaystyle\int_0^2\left(D(x)-y_0\right)dx=\int_0^2(0{,}4-0{,}2x)\,dx=\left.(0{,}4x-0{,}1x^2)\right|_0^2=0{,}4$.
Vậy thặng dư tiêu dùng là $0{,}4$ tỷ đồng.

[ẢNH: T1120000004922]

##VD
Mặt sàn của một thang máy có dạng hình vuông $ABCD$ cạnh bằng $2$ (m) được lát gạch màu trắng và được trang trí bởi một hình $4$ cánh giống nhau màu sẫm. Khi đặt trong hệ trục tọa độ $Oxy$ với $O$ là tâm hình vuông sao cho $A(1;1)$ thì hai đường cong nối từ $O$ đến $A$ của cánh hình màu sẫm là một phần của đồ thị hàm số $y=x^2$ và $y=ax^3+bx$ (tham khảo hình vẽ sau). Giá trị của tích $a.b$ bằng bao nhiêu, biết rằng diện tích hình màu sẫm chiếm $\dfrac13$ diện tích mặt sàn?
Bài giải:
Diện tích mặt sàn là $4$ nên hình sẫm có diện tích $\dfrac{4}{3}$, mỗi cánh có diện tích $\dfrac{1}{3}$.
Đường $y=ax^3+bx$ đi qua $A(1;1)$ nên $a+b=1$.
Diện tích một cánh: $\displaystyle\int_0^1\left|ax^3+bx-x^2\right|dx$
$=\left|\dfrac{a}{4}+\dfrac{b}{2}-\dfrac{1}{3}\right|=\left|\dfrac{1}{6}-\dfrac{a}{4}\right|$ (thay $b=1-a$).
$\left|\dfrac{1}{6}-\dfrac{a}{4}\right|=\dfrac{1}{3}\Leftrightarrow a=2$ hoặc $a=-\dfrac{2}{3}$.
Theo hình, đường $y=ax^3+bx$ đi xuống dưới trục hoành ở gần $O$ nên $b<0$, do đó $a=2$, $b=-1$.
Vậy $ab=-2$.

[ẢNH: T1120000001037]

##VD
Viên gạch men dùng để lát nền nhà là một hình vuông có cạnh bằng $80 \left(cm\right)$ (xem hình bên dưới). Mỗi viên gạch có $4$ bông hoa, mỗi bông hoa gồm $4$ cánh hoa. Mỗi cánh hoa (phần màu đậm) là phần giao nhau của hai hình tròn có cùng bán kính và khoảng cách giữa hai tâm là $20\sqrt{2} \left(cm\right)$. Tính diện tích hoa trên mỗi viên gạch (đơn vị ${cm}^{2}$, làm tròn kết quả đến hàng đơn vị).
Bài giải:
Theo hình, mỗi đường tròn có bán kính $R=20$ cm; hai tâm cách nhau $20\sqrt{2}=R\sqrt{2}$.
Hai bán kính tới giao điểm tạo với đoạn nối tâm tam giác vuông cân, nên dây chung chắn cung $90^\circ$ trên mỗi đường tròn.
Mỗi cánh hoa gồm hai hình viên phân chắn cung $90^\circ$: $2\left(\dfrac{\pi R^2}{4}-\dfrac{R^2}{2}\right)=2(100\pi-200)=200\pi-400$.
Mỗi viên gạch có $16$ cánh: $S=16(200\pi-400)$
$=3200\pi-6400\approx3653$.
Vậy diện tích hoa khoảng $3653\ \text{cm}^2$.

[ẢNH: T1120000001396]

##VD
Người ta lát gạch trang trí một mảnh sân hình chữ nhật có kích thước $28m\times 16m$như hình vẽ bên dưới, trong đó $\left(P_{1}\right),\left(P_{2}\right)$ là hai parabol đối xứng trục với nhau qua trục đối xứng vuông góc với chiều dài của mảnh sân, $\left(C\right)$ là đường tròn có tâm trùng với tâm của mảnh sân và lần lượt có duy nhất một điểm chung với các parabol đó (tham khảo hình vẽ). Chi phí cho phần lát gạch là $240$ nghìn đồng một mét vuông. Trong trường hợp hình tròn $\left(C\right)$ có diện tích lớn nhất thì chi phí lát gạch là bao nhiêu triệu đồng? (kết quả làm tròn tới hàng phần chục)
Bài giải:
Chọn gốc $O$ ở tâm sân, $Ox$ dọc chiều dài, $Oy$ dọc chiều rộng.
$(P_2)$ có đỉnh $(-x_0;0)$, mở sang phải và đi qua góc sân $(14;8)$: $x=ay^2-x_0$ với $64a-x_0=14$, tức $a=\dfrac{14+x_0}{64}$.
$(P_1)$ đối xứng với $(P_2)$: $x=x_0-ay^2$.
$(C)$ có tâm $O$, chỉ có một điểm chung với $(P_1)$ là đỉnh $(x_0;0)$ nên bán kính $r=x_0$.
Điều kiện: mọi điểm của $(P_1)$ cách $O$ ít nhất $x_0$, tức $x^2+\dfrac{x_0-x}{a}\ge x_0^2$ với mọi $x\le x_0$, điều này tương đương $2ax_0\le1$.
$\Leftrightarrow\dfrac{x_0(14+x_0)}{32}\le1\Leftrightarrow x_0^2+14x_0-32\le0\Leftrightarrow x_0\le2$.
Hình tròn lớn nhất khi $r=x_0=2$; khi đó $a=\dfrac{1}{4}$.
Phần lát gạch gồm hình tròn (diện tích $4\pi$) và phần giữa hai parabol với $|y|\ge2\sqrt{2}$ (độ rộng $\dfrac{y^2}{2}-4$).
$S=4\pi+2\displaystyle\int_{2\sqrt{2}}^{8}\left(\dfrac{y^2}{2}-4\right)dy=4\pi+\dfrac{320+32\sqrt{2}}{3}\approx134{,}32\ \text{m}^2$.
Chi phí: $134{,}32\cdot0{,}24\approx32{,}2$ (triệu đồng).
Vậy chi phí lát gạch khoảng $32{,}2$ triệu đồng.

### 2.5. Thể tích vật thể theo thiết diện

[HÌNH: c55-thiet-dien]

##VD
Một khối gỗ có chiều cao $2$ mét được đặt trên mặt đất. Nếu cắt khối gỗ bởi một mặt phẳng nằm ngang và cách mặt đất $x$ mét ($0\le x\le 2$) thì được mặt cắt là một hình chữ nhật có chiều dài $5$ mét và chiều rộng bằng $\left(0,5\right)^{x}$ mét (xem hình dưới). Thể tích của khối gỗ đó bằng bao nhiêu mét khối (Kết quả làm tròn đến hàng phần chục)?
Bài giải:
Mặt cắt cách mặt đất $x$ m (Hình 1) là hình chữ nhật dài $5$, rộng $(0{,}5)^x$ (Hình 2) nên $S(x)=5\cdot(0{,}5)^x$.
$V=\displaystyle\int_0^2 5\cdot(0{,}5)^x\,dx=\left.\dfrac{5\cdot(0{,}5)^x}{\ln0{,}5}\right|_0^2$
$=\dfrac{5\cdot(0{,}25-1)}{-\ln2}=\dfrac{3{,}75}{\ln2}\approx5{,}41$.
Vậy thể tích khối gỗ xấp xỉ $5{,}4\ \text{m}^3$.

[HÌNH: c56-thiet-dien]

##VD
Một chiếc lều mái vòm có hình dạng như hình dưới đây. Nếu cắt lều bằng mặt phẳng song song với mặt đáy một khoảng $x$ (mét) ($0\le x\le 3$) thì được hình chữ nhật có các kích thước lần lượt là $x$ và $\sqrt{9-x^{2}}$. Thể tích cái lều bằng bao nhiêu (đơn vị $m^{3}$)?
Bài giải:
Mặt cắt ở độ cao $x$ (Hình 1) là hình chữ nhật $x\times\sqrt{9-x^2}$ (Hình 2) nên $S(x)=x\sqrt{9-x^2}$.
$V=\displaystyle\int_0^3x\sqrt{9-x^2}\,dx$. Đặt $u=9-x^2$ thì $x\,dx=-\dfrac{1}{2}du$.
$V=\dfrac{1}{2}\displaystyle\int_0^9\sqrt{u}\,du=\dfrac{1}{2}\cdot\left.\dfrac{2}{3}u\sqrt{u}\right|_0^9=\dfrac{1}{3}\cdot27=9$.
Vậy thể tích cái lều là $9\ \text{m}^3$.

[HÌNH: c57-thiet-dien]

##VD
Một bình chứa nước có hình dạng như hình sau. Biết rằng khi nước trong bình có chiều cao $x$ (dm) ($0\le x\le 4$) thì mặt nước là hình vuông có cạnh $\sqrt{2+\dfrac{x^{2}}{4}}$ (dm). Tính dung tích của bình.
Bài giải:
Mặt nước ở độ cao $x$ (Hình 1) là hình vuông cạnh $\sqrt{2+\dfrac{x^2}{4}}$ (Hình 2) nên $S(x)=2+\dfrac{x^2}{4}$.
$V=\displaystyle\int_0^4\left(2+\dfrac{x^2}{4}\right)dx=\left.\left(2x+\dfrac{x^3}{12}\right)\right|_0^4$
$=8+\dfrac{16}{3}=\dfrac{40}{3}$.
Vậy dung tích của bình là $\dfrac{40}{3}\ \text{dm}^3\approx13{,}33$ lít.

[HÌNH: c58-thiet-dien]

##VD
Cho khối $V$ có đáy là miền phẳng bị giới hạn bởi: đồ thị hàm số $y=3x+\dfrac{2}{x}$, $x>0$; trục $Ox$; hai đường thẳng $x=1$ và $x=2$. Khi đó, mỗi tiết diện của khối $V$ cắt bởi mặt phẳng vuông góc với trục $Ox$ đều là một tam giác đều. Hỏi thể tích của khối $V$ bằng bao nhiêu? (làm tròn kết quả đến hàng đơn vị)
Bài giải:
Hình 2: tại hoành độ $x$, đoạn từ trục $Ox$ lên đồ thị dài $3x+\dfrac{2}{x}$; đó là cạnh của tam giác đều thiết diện (Hình 1).
Hình 3: tam giác đều cạnh $a=3x+\dfrac{2}{x}$ có diện tích $\dfrac{\sqrt{3}}{4}a^2$:
$S(x)=\dfrac{\sqrt{3}}{4}\left(3x+\dfrac{2}{x}\right)^2=\dfrac{\sqrt{3}}{4}\left(9x^2+12+\dfrac{4}{x^2}\right)$.
$V=\dfrac{\sqrt{3}}{4}\displaystyle\int_1^2\left(9x^2+12+\dfrac{4}{x^2}\right)dx$
$=\dfrac{\sqrt{3}}{4}\left.\left(3x^3+12x-\dfrac{4}{x}\right)\right|_1^2$
$=\dfrac{\sqrt{3}}{4}\cdot(46-11)=\dfrac{35\sqrt{3}}{4}\approx15{,}16$.
Vậy thể tích khối $V$ xấp xỉ $15$.

[HÌNH: c59-thiet-dien]

##VD
Một vật có kích thước và hình dáng như hình vẽ dưới đây. Đáy là hình tròn giới hạn bởi đường tròn $x^{2}+y^{2}=16$, cắt vật bởi các mặt phẳng vuông góc với trục $Ox$ ta được thiết diện là tam giác đều. Khi đó thể tích của vật thể có dạng $\dfrac{a\sqrt{3}}{b}$ với $\dfrac{a}{b}$ là phân số tối giản. Tính $S=a+b$.
Bài giải:
Đặt trục $Ox$ như Hình 1. Mặt phẳng vuông góc với $Ox$ tại điểm $H$ có hoành độ $x$ ($-4\le x\le4$) cắt đáy theo dây cung $MN$ và cắt vật theo tam giác đều $AMN$.
Hình 2: tam giác $OHM$ vuông tại $H$, $OH=|x|$, $OM=4$ nên $HM=\sqrt{16-x^2}$, suy ra $MN=2\sqrt{16-x^2}$.
Hình 3: tam giác đều cạnh $MN$ có $S(x)=\dfrac{\sqrt{3}}{4}MN^2=\dfrac{\sqrt{3}}{4}\cdot4(16-x^2)=\sqrt{3}(16-x^2)$.
$V=\displaystyle\int_{-4}^{4}S(x)\,dx=\sqrt{3}\int_{-4}^{4}(16-x^2)\,dx$
$=\sqrt{3}\left.\left(16x-\dfrac{x^3}{3}\right)\right|_{-4}^{4}=\dfrac{256\sqrt{3}}{3}$.
Suy ra $a=256$, $b=3$.
Vậy $S=a+b=259$.

[HÌNH: c60-thiet-dien]

##VD
Gọi $\left(H\right)$ là phần giao của hai khối $\dfrac{1}{4}$ hình trụ có bán kính $a$, hai trục hình trụ vuông góc với nhau như hình vẽ sau. Tính thể tích của khối $\left(H\right)$.
Bài giải:
Đặt hệ trục như Hình 1: $(H)$ gồm các điểm có $x,y,z\ge0$, $x^2+y^2\le a^2$ và $x^2+z^2\le a^2$.
Hình 2: tại $x$ ($0\le x\le a$), bề ngang theo $Oy$ là $\sqrt{a^2-x^2}$; tương tự chiều cao theo $Oz$ cũng là $\sqrt{a^2-x^2}$.
Nên thiết diện là hình vuông cạnh $\sqrt{a^2-x^2}$ (Hình 3).
$S(x)=a^2-x^2$.
$V=\displaystyle\int_0^a(a^2-x^2)\,dx=\left.\left(a^2x-\dfrac{x^3}{3}\right)\right|_0^a=\dfrac{2a^3}{3}$.
Vậy $V_{(H)}=\dfrac{2a^3}{3}$.

[HÌNH: c61-thiet-dien]

##VD
Có một cốc thủy tinh hình trụ, bán kính trong lòng đáy cốc là $6\ cm$, chiều cao trong lòng cốc là $10\ cm$ đang đựng một lượng nước. Tính thể tích (đơn vị ${cm}^{3}$) lượng nước trong cốc, biết khi nghiêng cốc nước vừa lúc khi nước chạm miệng cốc thì ở đáy mực nước trùng với đường kính đáy.
Bài giải:
Đặt $O$ là tâm đáy, $Oy$ dọc đường kính mà mặt nước đi qua; nước nằm ở phần đáy $0\le x\le6$.
Chiều cao cột nước tỉ lệ với $x$, bằng $10$ khi $x=6$: $z(x)=\dfrac{5}{3}x$.
Mặt cắt vuông góc với $Ox$ tại $x$ (Hình 1) là hình chữ nhật có đáy là dây cung $2\sqrt{36-x^2}$ (Hình 2), cao $\dfrac{5}{3}x$ (Hình 3):
$S(x)=\dfrac{10}{3}x\sqrt{36-x^2}$.
$V=\dfrac{10}{3}\displaystyle\int_0^6x\sqrt{36-x^2}\,dx=\dfrac{10}{3}\left.\left(-\dfrac{1}{3}(36-x^2)\sqrt{36-x^2}\right)\right|_0^6=\dfrac{10}{3}\cdot72=240$.
Vậy lượng nước trong cốc là $240\ \text{cm}^3$.

[HÌNH: c62-thiet-dien]

##VD
Một kiến trúc sư thiết kế một hồ bơi vô cực có mặt trên của bể bơi nằm trong mặt phẳng $Oxy$ (đơn vị trục là mét). Một cạnh của hồ bơi dài $12\ m$ nằm trên trục $Ox$; hai cạnh bên lần lượt nằm trên trục $Oy$ và đường thẳng $x=12$; cạnh còn lại (mặt vô cực) là một phần đồ thị của hàm số $y=-\dfrac{1}{18}x^{2}+\dfrac{2}{3}x+4$. Đáy hồ bơi không phẳng mà độ sâu tại điểm $\left(a;b\right)$ được tính theo công thức $h\left(a\right)=\dfrac{1}{4}a+1$ (mét). Thể tích nước tối đa mà hồ bơi có thể chứa là bao nhiêu $m^{3}$?
Bài giải:
Mặt hồ là miền $0\le y\le f(x)=-\dfrac{1}{18}x^2+\dfrac{2}{3}x+4$, $0\le x\le12$; độ sâu chỉ phụ thuộc $x$: $h(x)=\dfrac{1}{4}x+1$.
Mặt cắt vuông góc với $Ox$ tại $x$ (Hình 1) là hình chữ nhật: cạnh nằm trên mặt hồ dài $f(x)$ (Hình 2), cạnh đứng dài $h(x)$ (Hình 3).
Nên $S(x)=f(x)\,h(x)$ và $V=\displaystyle\int_0^{12}h(x)\,f(x)\,dx$.
$V=\displaystyle\int_0^{12}\left(-\dfrac{x^3}{72}+\dfrac{x^2}{9}+\dfrac{5x}{3}+4\right)dx=\left.\left(-\dfrac{x^4}{288}+\dfrac{x^3}{27}+\dfrac{5x^2}{6}+4x\right)\right|_0^{12}$
$=-72+64+120+48=160$.
Vậy hồ chứa tối đa $160\ \text{m}^3$ nước.

[HÌNH: c63-thiet-dien]

##VD
Mép dưới của một gầu xúc được mô tả theo từng đoạn bởi một hàm bậc hai chứa đường cong $AC$ và một hàm bậc nhất chứa đoạn thẳng $BC$ (tất cả kích thước tính bằng cm). Tính dung tích (thể tích chứa) của gầu xúc bằng bao nhiêu lít?
Bài giải:
Gầu xúc là lăng trụ: mọi thiết diện vuông góc với chiều dài là cùng một hình $ACB$ (Hình 1), chiều dài $120$ cm nên $V=S_{ACB}\cdot120$.
Đặt gốc toạ độ tại điểm thấp nhất của cung $AC$ (Hình 2): parabol $y=kx^2$ đi qua $A(-30;22{,}5)$ nên $k=\dfrac{1}{40}$.
$C$ có hoành độ $10$ nên $y_C=2{,}5$; $B(50;22{,}5)$ nên $AB$ nằm trên đường thẳng $y=22{,}5$.
$S_{ACB}=\displaystyle\int_{-30}^{10}\left(22{,}5-\dfrac{x^2}{40}\right)dx+\dfrac{1}{2}\cdot40\cdot20=\dfrac{2000}{3}+400=\dfrac{3200}{3}$ (cm$^2$).
$V=\dfrac{3200}{3}\cdot120=128\,000\ \text{cm}^3=128$ lít.
Vậy dung tích gầu xúc là $128$ lít.

[HÌNH: c64-thiet-dien]

##VD
Một mô hình $\left(H\right)$ cao $1\ m$ có dạng hình "chóp lục giác cong đều" như hình vẽ bên dưới. Hai đáy của $\left(H\right)$ là hai hình lục giác đều bằng nhau tâm $O$ và $O'$, cạnh bằng $3\ dm$. Các cạnh bên của $\left(H\right)$ là các sợi dây thép $C_{1},C_{2},C_{3},C_{4},C_{5},C_{6}$ nằm trên các đường hypebol có trục đối xứng $OO'$. Biết hình tạo bởi các đoạn giao tuyến của $\left(H\right)$ với mặt phẳng $\left(\alpha \right)$ vuông góc với $OO'$ là một lục giác đều. Khi mặt phẳng $\left(\alpha \right)$ đi qua trung điểm của $OO'$ thì lục giác đều có cạnh $l=2\ dm$. Thể tích mô hình là bao nhiêu ${dm}^{3}$? (Kết quả làm tròn đến hàng đơn vị).
Bài giải:
Đặt gốc tại trung điểm $OO'$, trục $Oy\equiv OO'$ ($-5\le y\le5$, đơn vị dm); thiết diện ở độ cao $y$ là lục giác đều cạnh $x$ (Hình 1).
Mặt cắt dọc qua $OO'$ (Hình 2): $x$ và $y$ thoả $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$.
$y=0$, $x=2$: $a^2=4$; $y=5$, $x=3$: $\dfrac{9}{4}-\dfrac{25}{b^2}=1\Rightarrow b^2=20$.
Suy ra $x^2=4+\dfrac{y^2}{5}$. Lục giác đều gồm $6$ tam giác đều cạnh $x$ (Hình 3):
$S(y)=\dfrac{3\sqrt{3}}{2}x^2=\dfrac{3\sqrt{3}}{2}\left(4+\dfrac{y^2}{5}\right)$.
$V=\dfrac{3\sqrt{3}}{2}\displaystyle\int_{-5}^{5}\left(4+\dfrac{y^2}{5}\right)dy=\dfrac{3\sqrt{3}}{2}\left.\left(4y+\dfrac{y^3}{15}\right)\right|_{-5}^{5}$
$=\dfrac{3\sqrt{3}}{2}\cdot\dfrac{170}{3}=85\sqrt{3}\approx147{,}2$.
Vậy thể tích mô hình xấp xỉ $147\ \text{dm}^3$.

[HÌNH: c65-thiet-dien]

##VD
Để làm một chân đế để trang trí, người ta thiết kế chân đế như sau. Lấy một khối khô dạng hình chóp cụt tứ giác đều với độ dài cạnh đáy nhỏ là $8\ cm$, cạnh đáy lớn là $16\ cm$, chiều cao $10\ cm$. Sau đó khoét các mặt bên sao cho hình thu được vật thể $H$ có dạng như sau. Lấy một mặt cắt bất kì song song với đáy ta được mặt cắt là một "tứ giác cong" $MNPQ$, trong đó các đỉnh $M,N,P,Q$ là các giao điểm của mặt cắt lần lượt với các cạnh bên của hình chóp cụt ban đầu, các cung $MN,NP,PQ,QM$ là các đường có dạng parabol tiếp xúc với các đường chéo của hình vuông $MNPQ$ tại các đỉnh của hình vuông đó (xem hình dưới). Thể tích của vật $H$ là bao nhiêu ${cm}^{3}$? (Làm tròn đến hàng đơn vị).
Bài giải:
Ở độ cao $h$ tính từ đáy lớn ($0\le h\le10$), hình vuông $MNPQ$ có cạnh $a=16-0{,}8h$ (Hình 1).
Hình 2: đặt gốc tại tâm hình vuông, cung $MN$ là parabol $y=px^2+r$ đi qua $N\left(\dfrac{a}{2};\dfrac{a}{2}\right)$ và tiếp xúc với đường chéo $y=x$ tại $N$.
$y'\left(\dfrac{a}{2}\right)=pa=1\Rightarrow p=\dfrac{1}{a}$; $\dfrac{a}{4}+r=\dfrac{a}{2}\Rightarrow r=\dfrac{a}{4}$.
Phần khoét ở một cạnh: $\displaystyle\int_{-a/2}^{a/2}\left(\dfrac{a}{4}-\dfrac{x^2}{a}\right)dx=\dfrac{a^2}{6}$.
Hình 3: $S(h)=a^2-4\cdot\dfrac{a^2}{6}=\dfrac{a^2}{3}=\dfrac{1}{3}(16-0{,}8h)^2$.
$V=\dfrac{1}{3}\displaystyle\int_0^{10}(16-0{,}8h)^2\,dh=\dfrac{1}{3}\left.\dfrac{(16-0{,}8h)^3}{-2{,}4}\right|_0^{10}=\dfrac{16^3-8^3}{7{,}2}=\dfrac{4480}{9}\approx497{,}8$.
Vậy thể tích vật $H$ xấp xỉ $498\ \text{cm}^3$.

[HÌNH: c66-thiet-dien]

##VD
Khi thi công tuyến cao tốc Nghi Sơn – Bãi Vọt, đơn vị thi công cần san một ngọn núi nhỏ. Biết đường viền chân núi là một elip có trục lớn $AB=400\ m$ và trục bé $CD=200\ m$; mặt cắt bởi mặt phẳng chứa $AB$ và vuông góc với mặt đất là nửa hình tròn đường kính $AB$; mặt cắt bởi các mặt phẳng vuông góc với $AB$ có dạng parabol với đỉnh thuộc nửa đường tròn đường kính $AB$ (tham khảo hình vẽ). Tính thể tích ngọn núi đó theo đơn vị triệu $m^{3}$ (làm tròn đến hàng phần trăm).
Bài giải:
Đặt $O$ là tâm elip, $Ox\equiv AB$: chân núi $\dfrac{x^2}{200^2}+\dfrac{y^2}{100^2}=1$, nửa đường tròn $x^2+z^2=200^2$ ($z\ge0$).
Mặt cắt vuông góc với $AB$ tại $H(x)$ là parabol $MEN$ (Hình 1).
Hình 2 (trên): đáy $MN=2y=\sqrt{200^2-x^2}$; Hình 2 (dưới): $E$ thuộc nửa đường tròn nên chiều cao $HE=\sqrt{200^2-x^2}$.
Hình 3: $S(x)=\dfrac{2}{3}\cdot MN\cdot HE=\dfrac{2}{3}\left(200^2-x^2\right)$.
$V=\dfrac{2}{3}\displaystyle\int_{-200}^{200}\left(200^2-x^2\right)dx=\dfrac{2}{3}\cdot\dfrac{4}{3}\cdot200^3$
$=\dfrac{64\,000\,000}{9}\approx7\,111\,111$.
Vậy thể tích ngọn núi xấp xỉ $7{,}11$ triệu $\text{m}^3$.

[HÌNH: c67-thiet-dien]

##VD
Một cái lavabo có vành mép là một đường tròn bán kính $20$ cm. Cắt dọc lavabo theo đường kính của vành mép bởi một mặt phẳng vuông góc với mặt phẳng chứa vành mép lavabo thì thiết diện là một nửa đường tròn bán kính $20$ cm. Nhưng nếu cắt lavabo bởi một mặt phẳng vuông góc với đường kính vành mép mà ta đã cắt dọc thì thiết diện là một parabol có đỉnh thuộc nửa đường tròn cắt dọc. Tính thể tích chứa nước của lavabo (thể tích tính theo lít, làm tròn đến hàng phần mười).
Bài giải:
Đặt $O$ là tâm vành mép, $Ox$ dọc đường kính đã cắt dọc ($-20\le x\le20$).
Mặt cắt tại $x$ là parabol $MEN$ (Hình 1). Hình 2 (trên): dây cung $MN=2\sqrt{400-x^2}$; Hình 2 (dưới): đỉnh $E$ thuộc nửa đường tròn cắt dọc nên $HE=\sqrt{400-x^2}$.
Hình 3: $S(x)=\dfrac{2}{3}\cdot MN\cdot HE$
$=\dfrac{2}{3}\cdot2\sqrt{400-x^2}\cdot\sqrt{400-x^2}=\dfrac{4}{3}\left(400-x^2\right)$.
$V=\dfrac{4}{3}\displaystyle\int_{-20}^{20}\left(400-x^2\right)dx=\dfrac{4}{3}\cdot\dfrac{4}{3}\cdot20^3=\dfrac{128\,000}{9}\approx14\,222\ \text{cm}^3$.
Vậy lavabo chứa được xấp xỉ $14{,}2$ lít nước.

[HÌNH: c68-thiet-dien]

##VD
Một quả khế được mô hình hóa cân đối, có chiều dài $18\ cm$. Mỗi thiết diện vuông góc với chiều dài quả khế là một hình sao $5$ cánh cân đối: gồm $5$ đỉnh nhọn cách đều quanh tâm và $5$ rãnh xen kẽ, cũng cách đều quanh tâm. Trên mỗi thiết diện, gọi $A_{n}$ là một đỉnh nhọn và $B_{n}$ là rãnh đối diện với đỉnh nhọn đó. Quan sát mặt cắt dọc (chứa trục quả khế) đi qua các điểm $A_{n}$ và $B_{n}$: parabol giới hạn cánh quả khế, tức tập hợp các điểm $A_{n}$, có bề rộng (chiều dài quả khế) gấp $5$ lần chiều cao (khoảng cách từ đỉnh parabol đến trục quả khế); parabol giới hạn rãnh quả khế, tức tập hợp các điểm $B_{n}$, có bề rộng gấp $8$ lần chiều cao. Hai parabol này cùng đi qua hai đầu quả khế. Tính thể tích quả khế theo mô hình trên. Làm tròn kết quả đến hàng đơn vị của ${cm}^{3}$.
Bài giải:
Đặt $Ox$ dọc trục quả khế, gốc ở chính giữa ($-9\le x\le9$). Hình 2: parabol cánh cao $\dfrac{18}{5}=3{,}6$, parabol rãnh cao $\dfrac{18}{8}=2{,}25$, cùng đi qua $(\pm9;0)$:
$R(x)=3{,}6\left(1-\dfrac{x^2}{81}\right)$, $r(x)=2{,}25\left(1-\dfrac{x^2}{81}\right)$.
Hình 3: hình sao gồm $10$ tam giác như $OAB$ (tâm, một đỉnh nhọn, một rãnh kề), góc ở tâm $36^\circ$:
$S(x)=10\cdot\dfrac{1}{2}R(x)\,r(x)\sin36^\circ=40{,}5\sin36^\circ\left(1-\dfrac{x^2}{81}\right)^2$.
$\displaystyle\int_{-9}^{9}\left(1-\dfrac{x^2}{81}\right)^2dx=2\left.\left(x-\dfrac{2x^3}{243}+\dfrac{x^5}{32805}\right)\right|_0^9=9{,}6$.
$V=40{,}5\cdot9{,}6\cdot\sin36^\circ=388{,}8\sin36^\circ\approx228{,}5$.
Vậy thể tích quả khế xấp xỉ $229\ \text{cm}^3$.

[HÌNH: c69-thiet-dien]

##VD
Cho một thanh gỗ hình trụ $A$ có đáy là hình tròn bán kính $1$ và một thanh gỗ hình lăng trụ đứng $B$ có đáy là hình vuông cạnh $\sqrt{2}$ như hình vẽ. Hai thanh gỗ có trục chính cắt nhau và tạo với nhau một góc $30^\circ$. Trong hai đường chéo của tiết diện vuông góc với trục của thanh gỗ $B$, có một đường chéo vuông góc với mặt phẳng chứa trục của cả hai thanh gỗ, còn đường chéo còn lại thì nằm trong mặt phẳng đó. Khi đó, phần thể tích chung của hai thanh gỗ là $a\pi+b$. Hãy tính giá trị của biểu thức $10a+3b$, biết rằng $a$ và $b$ là các số hữu tỉ.
Bài giải:
Cắt bằng mặt phẳng song song với mặt phẳng chứa hai trục, cách mặt phẳng đó một khoảng $x$ với $-1\le x\le1$ (Hình 1).
Hình 2: mặt cắt của $A$ là một dải rộng $2\sqrt{1-x^2}$; tiết diện của $B$ có nửa đường chéo bằng $1$ nên mặt cắt của $B$ là một dải rộng $2(1-|x|)$.
Hình 3: hai dải cắt nhau theo góc $30^\circ$ nên phần chung là hình bình hành, diện tích bằng tích hai bề rộng chia cho $\sin30^\circ$:
$S(x)=\dfrac{2\sqrt{1-x^2}\cdot2(1-|x|)}{\sin30^\circ}=8(1-|x|)\sqrt{1-x^2}$.
$V=2\displaystyle\int_0^1 8(1-x)\sqrt{1-x^2}\,dx=16\left(\int_0^1\sqrt{1-x^2}\,dx-\int_0^1x\sqrt{1-x^2}\,dx\right)$.
$\displaystyle\int_0^1\sqrt{1-x^2}\,dx=\dfrac{\pi}{4}$ (một phần tư hình tròn bán kính $1$) và $\displaystyle\int_0^1x\sqrt{1-x^2}\,dx=\dfrac{1}{3}$.
$V=16\left(\dfrac{\pi}{4}-\dfrac{1}{3}\right)=4\pi-\dfrac{16}{3}$, suy ra $a=4$, $b=-\dfrac{16}{3}$.
Vậy $10a+3b=40-16=24$.

[HÌNH: c70-thiet-dien]

##VD
Tìm thể tích phần giao nhau của khối nón $\left(N\right)$ và khối trụ $\left(T\right)$ biết rằng chúng có cùng chiều cao $4\ dm$, hai đường tròn đáy đồng phẳng và có bán kính cùng bằng $2\ dm$, đồng thời trục của hình nón là một đường sinh của hình trụ (tham khảo hình vẽ). Kết quả được làm tròn đến hàng phần trăm.
Bài giải:
Đặt hai đáy trên mặt phẳng $Oxy$, trục nón là $Oz$ (đơn vị dm); đáy trụ là hình tròn tâm $(2;0)$ bán kính $2$.
Ở độ cao $z$ (Hình 1), mặt cắt của nón là hình tròn tâm $O$ bán kính $\rho=2-\dfrac{z}{2}$, mặt cắt của trụ là hình tròn tâm $O'(2;0)$ bán kính $2$; hai tâm cách nhau $2$ (Hình 2).
Phần chung là hình hồng ở Hình 2. Đặt $\alpha=\arccos\dfrac{\rho}{4}$, $\beta=\arccos\left(1-\dfrac{\rho^2}{8}\right)$ (góc ở $O$ và $O'$):
$S(\rho)=\rho^2\alpha+4\beta-\dfrac{\rho}{2}\sqrt{16-\rho^2}$.
Đổi biến $z=4-2\rho$, $dz=-2\,d\rho$: $V=\displaystyle\int_0^4 S\,dz=2\int_0^2S(\rho)\,d\rho$.
Bấm máy tính: $V\approx7{,}02$.
Vậy thể tích phần giao xấp xỉ $7{,}02\ \text{dm}^3$.

### 2.6. Khối tròn xoay

[ẢNH: T1120000002881]

##VD
Sử dụng tích phân, tính thể tích khối cầu có bán kính $R$.
Bài giải:
Đặt tâm khối cầu tại $O$; thiết diện vuông góc với $Ox$ tại $x$ ($-R\le x\le R$) là hình tròn bán kính $\sqrt{R^2-x^2}$.
$V=\pi\displaystyle\int_{-R}^{R}(R^2-x^2)\,dx=\pi\left.\left(R^2x-\dfrac{x^3}{3}\right)\right|_{-R}^{R}$
$=\pi\left(2R^3-\dfrac{2R^3}{3}\right)=\dfrac{4}{3}\pi R^3$.
Vậy $V=\dfrac{4}{3}\pi R^3$.

[ẢNH: T1120000002669]

##VD
Nếu cắt chậu nước có hình dạng như hình bên bằng mặt phẳng song song và cách mặt đáy $x$ (cm) ($0\le x\le 16$) thì mặt cắt là hình tròn có bán kính $R=10+\sqrt{x}$ (cm). Tìm $x$ (đơn vị cm, làm tròn kết quả đến hàng phần trăm) để dung tích nước trong chậu bằng $\dfrac{1}{2}$ thể tích của chậu?
Bài giải:
Mặt cắt cách đáy $u$ cm là hình tròn bán kính $10+\sqrt{u}$: $S(u)=\pi\left(10+\sqrt{u}\right)^2=\pi\left(100+20\sqrt{u}+u\right)$.
Thể tích nước khi mực nước cao $x$: $V(x)=\pi\displaystyle\int_0^x\left(100+20\sqrt{u}+u\right)du=\pi\left(100x+\dfrac{40}{3}x\sqrt{x}+\dfrac{x^2}{2}\right)$.
Thể tích chậu: $V(16)=\pi\left(1600+\dfrac{2560}{3}+128\right)=\dfrac{7744\pi}{3}$.
$V(x)=\dfrac{1}{2}V(16)\Leftrightarrow100x+\dfrac{40}{3}x\sqrt{x}+\dfrac{x^2}{2}=\dfrac{3872}{3}$.
Bấm máy (SOLVE) với $0\le x\le16$: $x\approx8{,}94$.
Vậy $x\approx8{,}94$ cm.

[ẢNH: T1120000002697]

##VD
Một bình hoa có dạng khối tròn xoay với chiều cao là $25$ cm (tham khảo hình vẽ). Khi cắt bình hoa theo một mặt phẳng vuông góc với trục của nó thì ta luôn được thiết diện là một hình tròn có bán kính $R=\dfrac{4}{9}x^{3}-\dfrac{5}{3}x^{2}+\dfrac{4}{3}x+\dfrac{25}{36}$ (dm) với $x\in\left[ 0;\dfrac{5}{2} \right]$ là khoảng cách từ mặt cắt tới mặt đáy của bình hoa (tính theo đơn vị dm). Lượng nước cần đổ vào bình để mức nước trong bình cao bằng $\dfrac{2}{3}$ chiều cao của bình chiếm tỉ lệ bao nhiêu phần trăm so với thể tích của bình hoa? (Kết quả làm tròn đến hàng đơn vị).
Bài giải:
Thể tích phần bình cao $h$ (tính từ đáy): $V(h)=\pi\displaystyle\int_0^hR^2(x)\,dx$.
Bình cao $25$ cm $=\dfrac{5}{2}$ dm; mực nước cao $\dfrac{2}{3}\cdot\dfrac{5}{2}=\dfrac{5}{3}$ dm.
Bấm máy: $V\left(\dfrac{5}{2}\right)\approx3{,}658$; $V\left(\dfrac{5}{3}\right)\approx3{,}371$ (dm$^3$).
Tỉ lệ: $\dfrac{3{,}371}{3{,}658}\approx0{,}92$.
Vậy lượng nước chiếm xấp xỉ $92\%$ thể tích bình.

[ẢNH: T112000000524]

##VD
Một ly thủy tinh có hình dạng phần chứa nước là một hình parabol tròn xoay. Hình dạng này được tạo ra bằng cách quay một phần của đường parabol quanh trục đối xứng của nó. Biết phần chứa nước của ly có chiều cao tính từ đáy ly lên đến miệng ly là $10 cm$, đường kính miệng ly là $8 cm$ (chỉ tính phần chứa nước, không tính phần thủy tinh).
Ban đầu, người ta đổ vào ly một lượng nước có thể tích bằng $\dfrac{1}{4}$ thể tích của ly khi nó chứa đầy nước. Sau đó, người ta đổ thêm vào ly một lượng nước có thể tích bằng với lượng nước đã đổ ban đầu. Hỏi sau khi đổ thêm, chiều cao của mực nước trong ly đã tăng thêm bao nhiêu centimet so với lúc ban đầu (làm tròn đến hàng phần trăm)?
Bài giải:
Đặt đỉnh parabol (đáy ly) tại $O$, trục $Oy$ là trục của ly: $y=ax^2$ đi qua $(4;10)$ nên $a=\dfrac{5}{8}$, tức $x^2=\dfrac{8}{5}y$.
Thể tích nước khi mực nước cao $h$: $V(h)=\pi\displaystyle\int_0^h\dfrac{8}{5}y\,dy=\dfrac{4\pi}{5}h^2$.
Ly đầy: $V(10)=80\pi$.
Lần đầu đổ $\dfrac{1}{4}\cdot80\pi=20\pi$: $\dfrac{4\pi}{5}h_1^2=20\pi\Leftrightarrow h_1=5$.
Đổ thêm $20\pi$, tổng $40\pi$: $\dfrac{4\pi}{5}h_2^2=40\pi\Leftrightarrow h_2=5\sqrt{2}$.
Mực nước tăng thêm $5\sqrt{2}-5\approx2{,}07$ cm.
Vậy mực nước tăng thêm $2{,}07$ cm.

[ẢNH: T112000000631]

##VD
Một công ty sản xuất kẹo thạch muốn thiết kế một loại vỏ nhựa có dạng hình tròn xoay. Hình này được tạo thành khi quay hình phẳng $\left(H\right)$giới hạn bởi đường parabol $\left(P\right) :y=x^{2}$ và đường thẳng $y=h$ (với $h>0$) quanh trục tung $Oy$. Đơn vị đo trên các trục tọa độ là mm. Bên trong vỏ nhựa có đặt một viên kẹo thạch hình cầu bán kính $R$. Biết viên kẹo tiếp xúc với mặt xung quanh của vỏ nhựa đồng thời tiếp xúc với mặt đáy của vỏ (xem hình vẽ). Gọi $M$ là điểm tiếp xúc giữa viên kẹo và mặt bên của vỏ nhựa, $M$ thuộc mặt phẳng $\left(Oxy\right)$. Khoảng cách từ điểm $M$ đến trục hoành bằng $20 mm$. Phần không gian còn lại trong vỏ nhựa được đổ đầy nước trái cây. Tính thể tích $V$ của phần nước trái cây này (kết quả làm tròn đến hàng đơn vị của ${mm}^{3}$, không làm tròn các bước trung gian, chỉ làm tròn ở bước cuối cùng, bỏ qua độ dày của vỏ).
Bài giải:
$M$ thuộc $(P)$ và $y_M=20$ nên $M(\sqrt{20};20)$.
Tâm viên kẹo $I(0;y_I)$ nằm trên $Oy$; $IM$ vuông góc với tiếp tuyến của $(P)$ tại $M$ (hệ số góc $2\sqrt{20}$).
$\dfrac{20-y_I}{\sqrt{20}}\cdot2\sqrt{20}=-1\Leftrightarrow y_I=20{,}5$.
Bán kính kẹo: $R=IM=\sqrt{20+0{,}5^2}=4{,}5$; kẹo tiếp xúc mặt đáy $y=h$ nên $h=y_I+R=25$.
Thể tích vỏ: $\pi\displaystyle\int_0^{25}x^2\,dy=\pi\int_0^{25}y\,dy=312{,}5\pi$.
Thể tích kẹo: $\dfrac{4}{3}\pi\cdot4{,}5^3=121{,}5\pi$.
$V=312{,}5\pi-121{,}5\pi=191\pi\approx600$.
Vậy thể tích nước trái cây khoảng $600\ \text{mm}^3$.

[ẢNH: T112000000691]

##VD
Một nghệ nhân tại làng nghề đúc đồng, nhận chế tác các mẫu đôn trang trí cao cấp bằng đồng. Mỗi chiếc đôn có dạng khối tròn xoay đặc, cao $50 cm$, với thiết kế mềm mại và cân đối quanh một trục thẳng đứng (xem hình vẽ bên dưới). Khi cắt chiếc đôn bởi một mặt cắt bất kỳ đi qua trục đối xứng, ta thu được một thiết diện giới hạn bởi hai đường parabol đối xứng nhau qua trục này. Theo yêu cầu thiết kế: Mặt trên và mặt đáy của đôn đều là hình tròn có đường kính $40 cm$; phần thân được bo thon đều về phía trung tâm, tại đó đường kính nhỏ nhất là $30 cm$. Biết khối lượng riêng của đồng là $8960 {kg/m}^{3}$, giá đồng là $220$nghìn đồng cho mỗi kilôgam và chi phí gia công cho mỗi sản phẩm là $10$ triệu đồng (lượng đồng hao hụt trong quá trình gia công được xem là không đáng kể). Tổng chi phí để hoàn thiện một chiếc đôn theo thiết kế trên là bao nhiêu triệu đồng? (không làm tròn kết quả các phép tính trung gian, chỉ làm tròn kết quả cuối cùng đến hàng phần mười)
Bài giải:
Đặt gốc ở tâm đôn, trục đôn là $Oy$; đường sinh là parabol $x=ky^2+15$ ($y\in[-25;25]$).
Tại $y=25$ thì $x=20$: $625k+15=20\Leftrightarrow k=\dfrac{1}{125}$.
$V=\pi\displaystyle\int_{-25}^{25}\left(\dfrac{y^2}{125}+15\right)^2dy$
$=2\pi\displaystyle\int_0^{25}\left(\dfrac{y^4}{15625}+\dfrac{6y^2}{25}+225\right)dy$
$=2\pi(125+1250+5625)=14000\pi$ (cm$^3$).
Đổi: $14000\pi$ cm$^3=0{,}014\pi$ m$^3$; khối lượng đồng $0{,}014\pi\cdot8960\approx394{,}08$ kg.
Chi phí: $394{,}08\cdot0{,}22+10\approx96{,}7$ (triệu đồng).
Vậy tổng chi phí khoảng $96{,}7$ triệu đồng.

[HÌNH: c59-hypebol]

##VD
Lớp vỏ của một lò phản ứng hạt nhân bằng kim loại và được tạo bởi hình phẳng $(S)$giới hạn bởi nhánh bên phải trục tung của các đường hypebol $\left( H_{1} \right)$, $\left( H_{2} \right)$và hai đường thẳng $y=-12,y=6$ khi quay quanh trục$Oy$ (tham khảo hình vẽ).
Biết $\left( H_{1} \right)$đi qua điểm $\left( \sqrt{35};0 \right)$ có tiêu cự bằng $10\sqrt{7}$, $\left( H_{2} \right)$ đi qua điểm $\left( \sqrt{30};0 \right)$có tiêu cự bằng $10\sqrt{6}$ và đơn vị trên các trục toạ độ bằng mét. Thể tích khối kim loại cần sử dụng để làm vỏ lò phản ứng hạt nhân bằng bao nhiêu mét khối? (Kết quả làm tròn đến hàng đơn vị).
Bài giải:
Hypebol $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$ có đỉnh $(a;0)$, tiêu cự $2c$, $b^2=c^2-a^2$.
$(H_1)$: $a^2=35$, $c^2=175$, $b^2=140$, nên $x^2=35+\dfrac{y^2}{4}=\dfrac{y^2+140}{4}$.
$(H_2)$: $a^2=30$, $c^2=150$, $b^2=120$, nên $x^2=30+\dfrac{y^2}{4}=\dfrac{y^2+120}{4}$.
Lớp vỏ là phần giữa hai mặt tròn xoay: $V=\pi\displaystyle\int_{-12}^{6}\left(\dfrac{y^2+140}{4}-\dfrac{y^2+120}{4}\right)dy=\pi\int_{-12}^{6}5\,dy=90\pi\approx283$.
Vậy cần khoảng $283\ \text{m}^3$ kim loại.

[ẢNH: T1120000001140]

##VD
Một xưởng thủy tinh mỹ nghệ cần sản xuất những chiếc bình thủy tinh cỡ lớn để ngâm một loại sâm. Chiếc bình được tạo hình bằng cách quay hình phẳng $\left(H\right)$ (phần gạch chéo trong hình vẽ) quanh trục $AB$. Hình $\left(H\right)$ nằm trong hình chữ nhật $ABCD$, giới hạn bởi các đoạn thẳng $AM,BP$ (với $M,P$ lần lượt thuộc các cạnh $AD,BC$, $\text{MP}\parallel \text{ AB}$), cung tròn $MN$ (có tâm $I$ là trung điểm của đoạn thẳng $AE$ nằm trên trục $AB$) và cung parabol $NP$. Biết: $AB=5 dm$, $AM=1,5 dm$, $BP=1,5 dm$, $BE=1 dm$. Tiếp tuyến của cung tròn và cung parabol tại điểm tiếp giáp $N$ là trùng nhau để đảm bảo thành bình mượt mà, chịu lực tốt và đảm bảo tính thẩm mỹ. Giả sử bề dày của thành thủy tinh không đáng kể. Hỏi chiếc bình ngâm sâm này có sức chứa tối đa khoảng bao nhiêu lít nước? (Kết quả làm tròn đến hàng phần chục).
Bài giải:
Đặt $A\equiv O$, trục $AB$ là $Ox$: $M(0;1{,}5)$; $AE=5-1=4$ nên tâm $I(2;0)$.
Bán kính cung $MN$: $IM=\sqrt{2^2+1{,}5^2}=2{,}5$; cung $MN$: $y=\sqrt{6{,}25-(x-2)^2}$ với $x\in[0;4]$, $N(4;1{,}5)$.
Tiếp tuyến tại $N$ vuông góc với $IN=(2;1{,}5)$ nên có hệ số góc $-\dfrac{4}{3}$.
Cung parabol $NP$ đi qua $N(4;1{,}5)$, $P(5;1{,}5)$ nên có trục $x=4{,}5$: $y=k(x-4{,}5)^2+c$.
$y'(4)=-k=-\dfrac{4}{3}\Rightarrow k=\dfrac{4}{3}$; $y(4)=1{,}5\Rightarrow c=\dfrac{7}{6}$.
$V=\pi\displaystyle\int_0^4\left[6{,}25-(x-2)^2\right]dx$
$+\displaystyle\pi\int_4^5\left[\dfrac{4}{3}(x-4{,}5)^2+\dfrac{7}{6}\right]^2dx$
$\approx\pi(19{,}667+1{,}643)\approx66{,}9$.
Vậy bình chứa tối đa khoảng $66{,}9$ lít.

[ẢNH: T1120000001340]

##VD
Một vật thể dùng để trang trí nội thất có dạng như hình (H1) bên dưới. Đây là một khối tròn xoay được tạo thành khi quay hình phẳng $\left(R\right)$ (phần gạch chéo trong hình (H2) quanh trục $AB$. Hình phẳng $\left(R\right)$ được giới hạn bởi các cạnh $AB,AD$ của hình vuông $ABCD$ tâm $I$, độ dài cạnh $4$ cm và các cung phần tư $DI⌢,IB⌢$ của các đường tròn bán kính bằng $2$ cm với tâm lần lượt là trung điểm của các cạnh $AD,AB$. Thể tích của vật thể (H1) bằng bao nhiêu centimét khối (không làm tròn kết quả các phép tính trung gian, chỉ làm tròn kết quả cuối cùng đến hàng phần chục)?
Bài giải:
Đặt $A(0;0)$, trục quay $AB$ là $Oy$, $B(0;4)$, $D(4;0)$, $I(2;2)$.
Cung $DI$ (tâm $(2;0)$, bán kính $2$): $x=2+\sqrt{4-y^2}$ với $0\le y\le2$.
Cung $IB$ (tâm $(0;2)$, bán kính $2$): $x=\sqrt{4-(y-2)^2}$ với $2\le y\le4$.
$V=\pi\displaystyle\int_0^2\left(2+\sqrt{4-y^2}\right)^2dy+\pi\int_2^4\left[4-(y-2)^2\right]dy$.
Phần đầu: $\displaystyle\int_0^2(8-y^2)\,dy+4\int_0^2\sqrt{4-y^2}\,dy=\dfrac{40}{3}+4\pi$ (vì $\displaystyle\int_0^2\sqrt{4-y^2}\,dy$ là diện tích một phần tư hình tròn bán kính $2$, bằng $\pi$).
Phần sau: $\displaystyle\int_2^4\left[4-(y-2)^2\right]dy=\dfrac{16}{3}$.
$V=\pi\left(\dfrac{40}{3}+4\pi+\dfrac{16}{3}\right)=\dfrac{56\pi}{3}+4\pi^2\approx98{,}1$.
Vậy thể tích khoảng $98{,}1\ \text{cm}^3$.

[ẢNH: T112000000734]

##VD
Một vật trang trí có dạng một khối tròn xoay được tạo thành khi quay miền $\left(H\right)$ (phần màu xám trong hình vẽ) quanh trục $AB$.
Miền $\left(H\right)$ được giới hạn bởi đường tròn đường kính $AB$ và các cung tròn tâm $A$, $B$ có cùng bán kính. Biết $AB=10 cm$, $AH=BK=2 cm$. Thể tích vật trang trí đó bằng bao nhiêu ${cm}^{3}$ (không làm tròn kết quả các phép tính trung gian, chỉ làm tròn kết quả cuối cùng đến hàng đơn vị)?
Bài giải:
Đặt $O$ là trung điểm $AB$, $AB$ nằm trên $Ox$: đường tròn đường kính $AB$ là $x^2+y^2=25$, $B(5;0)$.
$BK=2$ nên $K(3;0)$; điểm của đường tròn nằm trên $K$ là $(3;4)$.
Cung tâm $B$ đi qua $(3;4)$ có bán kính $\sqrt{2^2+4^2}=\sqrt{20}$: $(x-5)^2+y^2=20$, cắt $Ox$ tại $x=5-2\sqrt{5}$.
Do đối xứng, $V=2V_{\text{phải}}$, với $V_{\text{phải}}$
$=\pi\displaystyle\int_0^3(25-x^2)\,dx-\pi\int_{5-2\sqrt{5}}^{3}\left[20-(x-5)^2\right]dx$.
$=\pi\left(66-\dfrac{80\sqrt{5}-112}{3}\right)=\dfrac{\pi(310-80\sqrt{5})}{3}$.
$V=\dfrac{2\pi(310-80\sqrt{5})}{3}\approx275$.
Vậy thể tích khoảng $275\ \text{cm}^3$.

[ẢNH: T1120000002559]

##VD
Cho các nửa đường tròn như hình vẽ sau, trong đó đường kính của nửa đường tròn lớn gấp đôi đường kính của nửa đường tròn nhỏ. Biết rằng nửa hình tròn đường kính $AB$ có diện tích là $32\pi$ và góc $\widehat{BAC}=30{}^{\circ}$. Tính thể tích vật thể tròn xoay được tạo thành khi quay hình phẳng $\left( H \right)$ (phần tô đậm) xung quanh đường thẳng $AB$.
Bài giải:
Nửa hình tròn đường kính $AB$: $\dfrac{1}{2}\pi r^2=32\pi\Rightarrow r=8\Rightarrow AB=16$.
Đặt $A\equiv O$, $AB$ nằm trên $Ox$: nửa đường tròn lớn $y=\sqrt{16x-x^2}$; nửa đường tròn nhỏ (đường kính $8$) $y=\sqrt{8x-x^2}$; $AC$: $y=x\tan30^\circ=\dfrac{x}{\sqrt{3}}$.
$AC$ cắt nửa đường tròn nhỏ tại $x=6$, cắt nửa đường tròn lớn tại $x=12$.
$V=\pi\displaystyle\int_6^8\left[\dfrac{x^2}{3}-(8x-x^2)\right]dx+\pi\int_8^{12}\dfrac{x^2}{3}\,dx+\pi\int_{12}^{16}(16x-x^2)\,dx$.
$=\pi\left(\dfrac{176}{9}+\dfrac{1216}{9}+\dfrac{960}{9}\right)=\dfrac{784\pi}{3}$.
Vậy $V=\dfrac{784\pi}{3}\approx821$.

[ẢNH: T112000000839]

##VD
Một cơ sở sản xuất làm những chiếc bể cá bằng thủy tinh có dạng một phần hình cầu (như hình vẽ). Biết mặt trong của bể là một phần mặt cầu có bán kính $2 dm$, khoảng cách từ tâm mặt cầu mặt trong đến mặt phẳng miệng bể là $1 dm$. Giả sử phần thành thủy tinh của bể có độ dày không đổi là $0,3 cm$ và mặt cắt ở miệng bể được mài bằng phẳng. Tính thể tích thủy tinh cần sử dụng để làm một chiếc bể cá như vậy (đơn vị: ${cm}^{3}$; không làm tròn các kết quả trung gian, chỉ làm tròn kết quả cuối cùng đến hàng đơn vị).
Bài giải:
Mặt trong là mặt cầu bán kính $r=20$ cm, mặt ngoài bán kính $R=20{,}3$ cm; miệng bể cách tâm $10$ cm.
Đặt tâm tại $O$, trục $Oz$ thẳng đứng; phần cầu bán kính $R_0$ từ đáy lên tới miệng ($z\le10$) có thể tích:
$V(R_0)=\pi\displaystyle\int_{-R_0}^{10}(R_0^2-z^2)\,dz$
$=\pi\left(\dfrac{2}{3}R_0^3+10R_0^2-\dfrac{1000}{3}\right)$.
Thể tích thuỷ tinh: $V(20{,}3)-V(20)=\pi\left[\dfrac{2}{3}(20{,}3^3-20^3)+10(20{,}3^2-20^2)\right]\approx1145$.
Vậy cần khoảng $1145\ \text{cm}^3$ thuỷ tinh.

[ẢNH: T112000000546]

##VD
Một cơ sở sản xuất thiết bị cứu hộ chế tạo một chiếc phao cứu sinh như hình minh họa. Khi đó, theo mặt cắt qua tâm, người ta thấy, bán kính ngoài của phao bằng $35 cm$, bán kính trong của phao bằng $25 cm$. Phao được làm từ một loại vật liệu đồng chất, có khối lượng riêng bằng $0,05 {g/cm}^{3}$(coi phao là khối đặc, không có khoang rỗng bên trong). Tính khối lượng của chiếc phao (đơn vị kg), biết kết quả làm tròn đến hàng phần trăm, số $\pi$ nhận giá trị bằng $3,1416$.
Bài giải:
Mặt cắt của phao là hình tròn có bán kính $\dfrac{35-25}{2}=5$ cm, tâm cách trục phao $\dfrac{35+25}{2}=30$ cm.
Phao là khối sinh ra khi quay hình tròn $(x-30)^2+y^2=25$ quanh $Oy$.
Đặt $u=\sqrt{25-y^2}$, ta có $(30+u)^2-(30-u)^2=120u$.
$V=\pi\displaystyle\int_{-5}^{5}\left[(30+u)^2-(30-u)^2\right]dy$
$=\displaystyle120\pi\int_{-5}^{5}\sqrt{25-y^2}\,dy$.
$\displaystyle\int_{-5}^{5}\sqrt{25-y^2}\,dy$ là diện tích nửa hình tròn bán kính $5$, bằng $\dfrac{25\pi}{2}$, nên $V=1500\pi^2$ (cm$^3$).
Khối lượng: $m=1500\pi^2\cdot0{,}05=75\pi^2\approx740$ g.
Vậy khối lượng phao khoảng $0{,}74$ kg.

### 2.7. Phương pháp toạ độ trong không gian

[HÌNH: c66-hinh-chieu]

##VD
Trong không gian với hệ tọa độ $Oxyz$, gọi $H\left( a;b;c \right)$ là hình chiếu của điểm $A\left( 1;0;0 \right)$ lên mặt phẳng $\left( P \right):x-2y-2z+8=0$. Tính $a+b+c$.
Bài giải:
$\vec{n}=(1;-2;-2)$; $H=A+t\vec{n}=(1+t;\,-2t;\,-2t)$.
$H\in(P)$: $(1+t)-2(-2t)-2(-2t)+8=0$
$\Leftrightarrow9t+9=0\Leftrightarrow t=-1$.
Suy ra $H(0;2;2)$.
Vậy $a+b+c=4$.

##VD
Trong hệ thống quản lý bay tại sân bay Cam Ranh (Nha Trang), người ta thiết lập hệ thống tọa độ $Oxyz$ với $O$ là trạm kiểm soát không lưu, mặt phẳng $(Oxy)$ trùng với mặt đất (coi như mặt phẳng). Đơn vị đo trên các trục là km.
Một chiếc máy bay thương mại $M_{1}$ đang bay theo lộ trình là đường thẳng $d_{1}$ đi qua điểm $A(2;4;10)$ và có vectơ chỉ phương $\overrightarrow{u_{1}}=(1;\,\,\,1;\,\,-0,5)$. Cùng lúc đó, một máy bay không người lái (drone) giám sát $M_{2}$ đang bay trên đường thẳng $d_{2}$ đi qua điểm $B(5;-1;12)$ và có vectơ chỉ phương $\overrightarrow{u_{2}}=(0;\,\,\,1;\,\,\,0,2)$.Tính khoảng cách ngắn nhất giữa hai máy bay trong quá trình di chuyển để đảm bảo an toàn hàng không. (Kết quả làm tròn đến hàng phần trăm)
Bài giải:
$[\vec{u}_1,\vec{u}_2]=(1\cdot0{,}2-(-0{,}5)\cdot1;\ (-0{,}5)\cdot0-1\cdot0{,}2;\ 1\cdot1-1\cdot0)=(0{,}7;-0{,}2;1)$.
$\overrightarrow{AB}=(3;-5;2)$; $[\vec{u}_1,\vec{u}_2]\cdot\overrightarrow{AB}=2{,}1+1+2=5{,}1$.
$d=\dfrac{5{,}1}{\sqrt{0{,}7^2+0{,}2^2+1^2}}=\dfrac{5{,}1}{\sqrt{1{,}53}}\approx4{,}12$.
Vậy khoảng cách ngắn nhất khoảng $4{,}12$ km.

##VD
Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(3;4;-1)$, $B(1;-1;2)$, $C(-3;1;4)$, biết tọa độ $M(a;b;c)$ để $P=MA^2+2MB^2+MC^2$ đạt giá trị nhỏ nhất. Tính giá trị $T=20a+2025b-3c$. (Kết quả làm tròn đến hàng đơn vị)
Bài giải:
Gọi $I$ thoả mãn $\overrightarrow{IA}+2\overrightarrow{IB}+\overrightarrow{IC}=\vec{0}$: $I=\dfrac{A+2B+C}{4}=\left(\dfrac{1}{2};\dfrac{3}{4};\dfrac{7}{4}\right)$.
$P=4MI^2+IA^2+2IB^2+IC^2$ nhỏ nhất khi $M\equiv I$.
Suy ra $a=\dfrac{1}{2}$, $b=\dfrac{3}{4}$, $c=\dfrac{7}{4}$.
$T=20\cdot\dfrac{1}{2}+2025\cdot\dfrac{3}{4}-3\cdot\dfrac{7}{4}=10+1518{,}75-5{,}25=1523{,}5$.
Vậy $T\approx1524$.

##VD
Trong không gian $Oxyz$, cho mặt cầu $\left(S\right) :\left(x-2\right)^{2}+\left(y-1\right)^{2}+\left(z-3\right)^{2}=9$ và hai điểm $A\left(1;1;3\right)$, $B\left(21;9;-13\right)$. Giả sử điểm $M\left(a;b;c\right)$ thuộc mặt cầu $\left(S\right)$ sao cho $3MA^{2}+MB^{2}$ đạt giá trị nhỏ nhất. Khi đó giá trị của biểu thức $T=a\cdot b\cdot c$ bằng bao nhiêu?
Bài giải:
Gọi $E$ thoả mãn $3\overrightarrow{EA}+\overrightarrow{EB}=\vec{0}$: $E=\dfrac{3A+B}{4}=(6;3;-1)$.
$3MA^2+MB^2=4ME^2+3EA^2+EB^2$ nhỏ nhất khi $ME$ nhỏ nhất.
Mặt cầu có tâm $I(2;1;3)$, bán kính $R=3$; $\overrightarrow{IE}=(4;2;-4)$, $IE=6>R$ nên $E$ ở ngoài mặt cầu.
$ME$ nhỏ nhất khi $M$ là giao điểm của đoạn $IE$ với mặt cầu: $\overrightarrow{IM}=\dfrac{3}{6}\overrightarrow{IE}=(2;1;-2)$.
Suy ra $M(4;2;1)$.
Vậy $T=4\cdot2\cdot1=8$.

[HÌNH: c70-flycam]

##VD
Hai chiếc flycam được điều khiển cùng bay lên tại một địa điểm. Sau một thời gian bay, chiếc flycam $A$ cách mặt đất $5m$, cách điểm xuất phát $3m$ về phía Nam và $2m$ về phía Đông. Chiếc flycam $B$ cách mặt đất $5m$, cách điểm xuất phát $6m$ về phía Bắc và $6m$ về phía Tây. Chọn hệ trục toạ độ $Oxyz$ với gốc $O$ đặt tại điểm xuất phát của hai chiếc flycam, mặt phẳng $(Oxy)$ trùng với mặt đất có trục $Ox$ hướng về phía Nam, trục $Oy$ hướng về phía Đông và trục $Oz$ hướng thẳng đứng lên trời, đơn vị đo lấy theo mét (xem hình vẽ).
Trên mặt đất người ta xác định một vị trí $M(a;b;c)$ sao cho tổng khoảng cách từ $M$ đến hai chiếc flycam ngắn nhất. Tính $a+b-c$.
Bài giải:
Trục $Ox$ hướng Nam, $Oy$ hướng Đông nên $A(3;2;5)$, $B(-6;-6;5)$.
$A,B$ cùng phía $(Oxy)$; điểm đối xứng của $A$ qua $(Oxy)$ là $A'(3;2;-5)$.
$MA+MB=MA'+MB\ge A'B$, dấu "$=$" khi $M$ là giao điểm của $A'B$ với $(Oxy)$.
$\overrightarrow{A'B}=(-9;-8;10)$; điểm trên $A'B$: $(3-9t;\,2-8t;\,-5+10t)$.
$z=0\Leftrightarrow t=\dfrac{1}{2}$, suy ra $M\left(-\dfrac{3}{2};-2;0\right)$.
Vậy $a+b-c=-\dfrac{3}{2}-2-0=-3{,}5$.

[HÌNH: c71-doi-xung]

##VD
Trong không gian $Oxyz$, cho mặt phẳng $x-y+z-2=0$ và hai điểm $A\left( 1;2;-1 \right),B\left( 2;3;0 \right)$. Xét điểm $M\in\left( P \right)$, tìm giá trị nhỏ nhất của $MA+MB$ (kết quả làm tròn đến chữ số thập phân thứ hai sau dấu phẩy)
Bài giải:
Thay vào $x-y+z-2$: tại $A$ được $-4$, tại $B$ được $-3$ nên $A,B$ cùng phía $(P)$.
Hình chiếu của $A$ lên $(P)$: $H=A+t(1;-1;1)$, $3t-4=0\Leftrightarrow t=\dfrac{4}{3}$, $H\left(\dfrac{7}{3};\dfrac{2}{3};\dfrac{1}{3}\right)$.
Điểm đối xứng: $A'=2H-A=\left(\dfrac{11}{3};-\dfrac{2}{3};\dfrac{5}{3}\right)$.
$MA+MB=MA'+MB\ge A'B=\sqrt{\left(\dfrac{5}{3}\right)^2+\left(\dfrac{11}{3}\right)^2+\left(\dfrac{5}{3}\right)^2}=\sqrt{19}\approx4{,}36$.
Vậy giá trị nhỏ nhất là $4{,}36$.

[HÌNH: c72-tram]

##VD
Trong không gian $Oxyz$, mặt đất là mặt phẳng $\left(Oxy\right)$, có hai trạm phát sóng trên không: trạm $A$đặt trên không tại vị trí $A\left(1;1;3\right)$, trạm $B$ đặt trên không tại vị trí $B\left(10;13;6\right)$. Trên mặt đất người ta cần đặt hai trạm thu tín hiệu $M$ và $N$ sao cho khoảng cách giữa hai trạm thu là cố định: $MN=5$ và tổng chiều dài dây nối từ trạm $A$ đến $M$ và từ trạm $B$ đến $N$ là ngắn nhất. Khi đó, tổng hoành độ hai điểm $M$ và $N$ bằng
Bài giải:
Đặt $\overrightarrow{MN}=\vec{v}=(v_1;v_2;0)$ với $|\vec{v}|=5$ ($M,N$ cùng thuộc $(Oxy)$).
Tịnh tiến $A$ theo $\vec{v}$ được $A_1(1+v_1;1+v_2;3)$ thì $AM=A_1N$.
Lấy $A_2(1+v_1;1+v_2;-3)$ đối xứng với $A_1$ qua $(Oxy)$: $AM+BN=A_2N+BN\ge A_2B$.
$A_2B^2=(9-v_1)^2+(12-v_2)^2+81$ nhỏ nhất khi $\vec{v}$ cùng hướng với $(9;12)$, tức $\vec{v}=\dfrac{5}{15}(9;12;0)=(3;4;0)$.
Khi đó $A_2(4;5;-3)$, $\overrightarrow{A_2B}=(6;8;9)$; $N$ là giao điểm của $A_2B$ với $(Oxy)$: $-3+9t=0\Leftrightarrow t=\dfrac{1}{3}$, $x_N=4+6\cdot\dfrac{1}{3}=6$.
$x_M=x_N-3=3$.
Vậy $x_M+x_N=9$.

##VD
Trong không gian với hệ tọa độ $Oxyz$, xét đường thẳng $\left(\Delta \right)$ đi qua điểm $M\left(3;1;1\right)$, nằm trong mặt phẳng $\left(\alpha \right) :x+y-z-3=0$. Khi $\left(\Delta \right)$ tạo với đường thẳng $\left(d\right) :\begin{cases} x=1 \\ y=4+3t \\ z=-3-2t \end{cases}$ một góc nhỏ nhất thì đường thẳng $\left(\Delta \right)$ có một vectơ chỉ phương là $\overrightarrow{u}_{\Delta }=\left(5;b;c\right)$. Giá trị của $b+c$ bằng bao nhiêu?
Bài giải:
$\vec{u}_d=(0;3;-2)$, $\vec{n}_\alpha=(1;1;-1)$; $\vec{u}_d\cdot\vec{n}_\alpha=0+3+2=5$, $|\vec{n}_\alpha|^2=3$.
$\vec{u}_\Delta=(0;3;-2)-\dfrac{5}{3}(1;1;-1)=\left(-\dfrac{5}{3};\dfrac{4}{3};-\dfrac{1}{3}\right)=-\dfrac{1}{3}(5;-4;1)$.
Chọn $\vec{u}_\Delta=(5;-4;1)$, tức $b=-4$, $c=1$.
Vậy $b+c=-3$.

##VD
Trong không gian với hệ tọa độ $Oxyz$, cho mặt phẳng $(Q):x+2y+2z-3=0$ và đường thẳng $d:\begin{cases}x=t\\y=-4+2t\\z=1-t\end{cases}$. Mặt phẳng $(P)$ chứa đường thẳng $d$ và tạo với mặt phẳng $(Q)$ một góc nhỏ nhất. Biết phương trình mặt phẳng $(P)$ có dạng $x+by+cz+d=0$. Tính $M=2b+3c+4d$.
Bài giải:
$\vec{n}_Q=(1;2;2)$, $\vec{u}_d=(1;2;-1)$; $\vec{n}_Q\cdot\vec{u}_d=1+4-2=3$, $|\vec{u}_d|^2=6$.
$\vec{n}_P=(1;2;2)-\dfrac{3}{6}(1;2;-1)=\left(\dfrac{1}{2};1;\dfrac{5}{2}\right)$, chọn $\vec{n}_P=(1;2;5)$.
$(P)$ đi qua điểm $(0;-4;1)\in d$: $x+2(y+4)+5(z-1)=0\Leftrightarrow x+2y+5z+3=0$.
Suy ra $b=2$, $c=5$, $d=3$.
Vậy $M=2\cdot2+3\cdot5+4\cdot3=31$.

##VD
Trong không gian $Oxyz$, cho mặt cầu $(S): (x-1)^2+(y-2)^2+(z-3)^2=25$ và hai điểm $A(3;-2;6)$, $B(0;1;0)$. Mặt phẳng $(P): ax+by+cz-2=0$ chứa đường thẳng $AB$ và cắt $(S)$ theo giao tuyến là đường tròn có bán kính nhỏ nhất. Giá trị của biểu thức $M=2a+b-c$ bằng bao nhiêu?
Bài giải:
Mặt cầu có tâm $I(1;2;3)$, bán kính $R=5$.
$r=\sqrt{R^2-d^2}$ nhỏ nhất khi khoảng cách $d$ từ $I$ đến $(P)$ lớn nhất.
Gọi $H$ là hình chiếu của $I$ lên $AB$ thì $d\le IH$; dấu "$=$" khi $(P)\perp IH$.
$\overrightarrow{BA}=(3;-3;6)$, đường thẳng $AB$: $(t;\,1-t;\,2t)$.
$\overrightarrow{IH}=(t-1;\,-1-t;\,2t-3)$ vuông góc với $(1;-1;2)$: $(t-1)+(1+t)+2(2t-3)=0\Leftrightarrow t=1$.
Suy ra $H(1;0;2)$, $\overrightarrow{IH}=(0;-2;-1)$.
$(P)$ đi qua $B(0;1;0)$, nhận $(0;2;1)$ làm pháp tuyến: $2(y-1)+z=0\Leftrightarrow2y+z-2=0$, tức $a=0$, $b=2$, $c=1$.
Vậy $M=2a+b-c=1$.

### 2.8. Xác suất có điều kiện

##VD
Cho hai biến cố $A,B$ thỏa mãn $P(A)=0{,}4$; $P(A|B)=0{,}5$; $P(A|\overline{B})=0{,}1$. Khi đó, $P(B)$ bằng
A. $0{,}9$.
B. $0{,}25$.
C. $0{,}2$.
D. $0{,}75$.
Bài giải:
Công thức xác suất toàn phần: $P(A)=P(B)\cdot P(A|B)+P(\overline{B})\cdot P(A|\overline{B})$.
Đặt $p=P(B)$: $0{,}4=0{,}5p+0{,}1(1-p)=0{,}1+0{,}4p\Rightarrow p=0{,}75$.
Vậy chọn D.

##VD
Số liệu thống kê tại một vùng cho thấy trong các vụ tai nạn ô tô có: $0{,}37\%$ người tử vong; $29\%$ người không thắt dây an toàn; $0{,}28\%$ người không thắt dây an toàn và tử vong. Chọn ngẫu nhiên một người đã bị tai nạn ô tô trong vùng này. Xác suất người đó không tử vong là bao nhiêu $\%$, biết rằng người đó có thắt dây an toàn? (Làm tròn kết quả đến hàng phần mười)
Bài giải:
Gọi $A$: người đó thắt dây an toàn; $B$: người đó tử vong.
$P(A)=1-29\%=71\%$; $P(AB)=P(B)-P(\overline{A}B)=0{,}37\%-0{,}28\%=0{,}09\%$.
$P(B|A)=\dfrac{P(AB)}{P(A)}=\dfrac{0{,}09}{71}\approx0{,}00127$.
$P(\overline{B}|A)=1-P(B|A)\approx0{,}99873$.
Vậy xác suất cần tìm xấp xỉ $99{,}9\%$.

##VD
Có hai hộp đựng các viên bi: Hộp thứ nhất có 9 viên bi trắng và 2 viên bi xanh, hộp thứ hai có 4 viên bi trắng và 5 viên bi xanh. Lấy ngẫu nhiên từ mỗi hộp ra một viên bi (không hoàn lại), sau đó đem số bi còn lại ở hai hộp này cho vào hộp thứ ba (hộp thứ ba trước đó không chứa viên bi nào). Lấy ngẫu nhiên một viên bi từ hộp thứ ba, xác suất để lấy được bi xanh là bao nhiêu (không làm tròn kết quả các phép tính trung gian, chỉ làm tròn kết quả cuối cùng đến hàng phần trăm)?
Bài giải:
Hộp ba nhận $10+8=18$ bi; ban đầu hai hộp có $2+5=7$ bi xanh.
Xét màu bi lấy ra (hộp một; hộp hai), số bi xanh còn lại trong hộp ba:
$\begin{array}{|c|c|c|c|c|}\hline\text{Lấy ra}&\text{T; T}&\text{T; X}&\text{X; T}&\text{X; X}\\\hline\text{Xác suất}&\frac{9}{11}\cdot\frac{4}{9}=\frac{36}{99}&\frac{9}{11}\cdot\frac{5}{9}=\frac{45}{99}&\frac{2}{11}\cdot\frac{4}{9}=\frac{8}{99}&\frac{2}{11}\cdot\frac{5}{9}=\frac{10}{99}\\\hline\text{Bi xanh còn}&7&6&6&5\\\hline\end{array}$
Theo công thức xác suất toàn phần: $P=\dfrac{36}{99}\cdot\dfrac{7}{18}+\dfrac{45}{99}\cdot\dfrac{6}{18}+\dfrac{8}{99}\cdot\dfrac{6}{18}+\dfrac{10}{99}\cdot\dfrac{5}{18}=\dfrac{620}{1782}=\dfrac{310}{891}\approx0{,}35$.
Vậy xác suất là $0{,}35$.

##VD
Trước thềm trận bóng đá giữa đội tuyển A và đội tuyển B, một đài truyền hình thực hiện phỏng vấn ngẫu nhiên một lượng người hâm mộ, với $20\%$ số người được phỏng vấn đang mặc áo thi đấu của một trong hai đội. Kết quả khảo sát cho thấy $60\%$ số người được phỏng vấn trả lời sẽ xem, số người còn lại trả lời sẽ không xem. Tuy nhiên, số liệu thực tế sau trận đấu cho thấy có sự sai lệch giữa câu trả lời và hành động thực: trong số những người trả lời " có xem", tỉ lệ người thực sự xem là $90\%$; trong số những người trả lời " không xem", tỉ lệ người thực sự không xem là $85\%$. Biết rằng trong số những người được phỏng vấn đang mặc áo thi đấu, tỉ lệ người thực sự xem trận đấu là $85\%$, gọi tỉ lệ người thực sự xem trận đấu trong số những người không mặc áo thi đấu là $a\%$. Tìm $a$ (kết quả $a$ làm tròn đến hàng đơn vị).
Bài giải:
Gọi $A$: người đó thực sự xem; $X$: trả lời sẽ xem; $M$: mặc áo thi đấu.
Theo câu trả lời: $P(A)=P(X)P(A|X)+P(\overline{X})P(A|\overline{X})=0{,}6\cdot0{,}9+0{,}4\cdot0{,}15=0{,}6$.
Theo áo thi đấu: $P(A)=P(M)P(A|M)+P(\overline{M})P(A|\overline{M})=0{,}2\cdot0{,}85+0{,}8\cdot\dfrac{a}{100}$.
$0{,}17+0{,}8\cdot\dfrac{a}{100}=0{,}6\Leftrightarrow\dfrac{a}{100}=0{,}5375\Leftrightarrow a=53{,}75$.
Vậy $a\approx54$.

[ẢNH: T112000000483]

##VD
Hai bạn Nam và Việt tham gia một trò chơi với một hộp chứa $6$ thẻ số từ $1$ đến $6$. Trò chơi diễn ra như sau:
• Bước 1: Nam lấy ngẫu nhiên $1$ tấm thẻ, xem số rồi bỏ lại vào hộp. Nếu Nam lấy được số nguyên tố, Nam cho thêm vào hộp $2$ tấm thẻ số $7$ và $8$. Nếu lấy được số không phải số nguyên tố, Nam cho thêm vào hộp $3$ tấm thẻ số $7,8$ và $9$.
• Bước 2: Việt lấy ngẫu nhiên đồng thời $3$ tấm thẻ từ hộp.
Việt thắng cuộc nếu $3$ tấm thẻ lấy ra lập thành một cấp số cộng. Tính xác suất để Việt thắng cuộc (làm tròn kết quả đến hàng phần mười).
Bài giải:
Ba số $x<y<z$ lập cấp số cộng $\Leftrightarrow x+z=2y$ $\Leftrightarrow$ $x,z$ cùng tính chẵn lẻ (khi đó $y=\dfrac{x+z}{2}$ xác định duy nhất).
Nam rút được số nguyên tố ($2;3;5$), xác suất $\dfrac{1}{2}$: hộp có thẻ $1\ldots8$ ($4$ lẻ, $4$ chẵn).
Số bộ thắng: $C_4^2+C_4^2=12$; xác suất thắng $\dfrac{12}{C_8^3}=\dfrac{12}{56}$.
Nam rút số không nguyên tố, xác suất $\dfrac{1}{2}$: hộp có thẻ $1\ldots9$ ($5$ lẻ, $4$ chẵn).
Số bộ thắng: $C_5^2+C_4^2=16$; xác suất thắng $\dfrac{16}{C_9^3}=\dfrac{16}{84}$.
$P=\dfrac{1}{2}\cdot\dfrac{12}{56}+\dfrac{1}{2}\cdot\dfrac{16}{84}=\dfrac{17}{84}\approx0{,}2$.
Vậy xác suất Việt thắng là $0{,}2$.

[ẢNH: T1120000005120]

##VD
Trong số $45$ hệ nhóm máu được ghi nhận, ABO vẫn là hệ thống quan trọng nhất trong truyền máu và ghép tạng vì hầu hết mọi người trên $6$ tháng tuổi đều có kháng thể kháng A và/hoặc kháng B có ý nghĩa lâm sàng trong huyết thanh. Nhóm máu A chứa kháng thể chống lại nhóm máu B trong huyết thanh và ngược lại, trong khi nhóm máu O không chứa kháng nguyên A và kháng nguyên B nhưng có cả kháng thể kháng A và kháng B trong huyết thanh. Hệ nhóm máu ABO gồm $4$ nhóm máu là A, B, O và AB với tỷ lệ phân bố trong cộng đồng khác nhau ở từng chủng tộc. Ở Việt Nam, tỷ lệ này là: nhóm O khoảng $45\%$, nhóm B khoảng $30\%$, nhóm A khoảng $20\%$ và nhóm AB khoảng $5\%$. (Sơ đồ truyền máu cho trong hình: O cho được mọi nhóm; A cho A và AB; B cho B và AB; AB chỉ cho AB.) Lấy ngẫu nhiên một người cần máu và một người hiến máu. Tính xác suất để người cần máu có nhóm máu O biết có thể thực hiện truyền máu (đơn vị: $\%$, làm tròn kết quả đến hàng phần chục).
Bài giải:
Gọi $T$: truyền được máu.
Người nhận O chỉ nhận từ O; A nhận từ O, A; B nhận từ O, B; AB nhận từ mọi nhóm.
$P(T)=0{,}45\cdot0{,}45+0{,}2\cdot(0{,}45+0{,}2)$
$+0{,}3\cdot(0{,}45+0{,}3)+0{,}05\cdot1$
$=0{,}6075$.
$P(\text{nhận O}|T)=\dfrac{0{,}45\cdot0{,}45}{0{,}6075}=\dfrac{1}{3}\approx33{,}3\%$.
Vậy kết quả là $33{,}3$.

##VD
Công ty X giao cho hai xí nghiệp I và II sản xuất $20000$ sản phẩm. Xí nghiệp I sản xuất $15000$ sản phẩm và có tỷ lệ phế phẩm là $4\%$, xí nghiệp II có tỉ lệ phế phẩm là $6\%$. Công ty có một hệ thống dùng để phát hiện phế phẩm cho các sản phẩm của hai xí nghiệp trên. Biết rằng nếu một phế phẩm đi qua hệ thống thì nó chỉ phát hiện được $95\%$ và hệ thống dự đoán đúng được $92\%$ nếu một sản phẩm không là phế phẩm. Chọn ngẫu nhiên một sản phẩm rồi cho đi qua hệ thống. Tính xác suất để sản phẩm được chọn của xí nghiệp I biết rằng sản phẩm đó bị hệ thống báo là phế phẩm (làm tròn kết quả đến hàng phần trăm).
Bài giải:
Gọi $I$: sản phẩm của xí nghiệp I; $B$: hệ thống báo phế phẩm. $P(I)=\dfrac{15000}{20000}=0{,}75$.
Hệ thống báo phế phẩm khi: là phế phẩm và phát hiện được, hoặc không là phế phẩm nhưng báo sai ($1-0{,}92=0{,}08$).
$P(B|I)=0{,}04\cdot0{,}95+0{,}96\cdot0{,}08=0{,}1148$; $P(B|\overline{I})=0{,}06\cdot0{,}95+0{,}94\cdot0{,}08=0{,}1322$.
$P(B)=0{,}75\cdot0{,}1148+0{,}25\cdot0{,}1322=0{,}11915$.
$P(I|B)=\dfrac{0{,}75\cdot0{,}1148}{0{,}11915}=\dfrac{0{,}0861}{0{,}11915}\approx0{,}72$.
Vậy xác suất là $0{,}72$.

##VD
Giải bóng đá Ngoại hạng Anh là một giải đấu lớn nhất hành tinh có $20$ đội tham gia. Hiện tại Manchester United xếp vị trí thứ $5$. Trong trận tới nếu gặp đội xếp trên thì Manchester United có xác suất thắng là $0{,}2$; xác suất thua là $0{,}5$. Nếu gặp đội xếp dưới thì Manchester United có xác suất thắng là $0{,}5$ và xác suất thua là $0{,}3$. Bốc thăm ngẫu nhiên một đội đấu với Manchester United trong trận tới. Tính xác suất để Manchester United hoà trong trận tới (Kết quả làm tròn đến hàng phần trăm)?
Bài giải:
Trong $19$ đối thủ có $4$ đội xếp trên và $15$ đội xếp dưới.
Xác suất hoà khi gặp đội xếp trên: $1-0{,}2-0{,}5=0{,}3$; khi gặp đội xếp dưới: $1-0{,}5-0{,}3=0{,}2$.
Công thức xác suất toàn phần: $P=\dfrac{4}{19}\cdot0{,}3+\dfrac{15}{19}\cdot0{,}2=\dfrac{4{,}2}{19}\approx0{,}221$.
Vậy xác suất hoà xấp xỉ $0{,}22$.

##VD
Trong quân sự, một máy bay chiến đấu của đối phương có thể xuất hiện ở vị trí $X$ với xác suất $0{,}55$. Nếu máy bay đó không xuất hiện ở vị trí $X$ thì nó xuất hiện ở vị trí $Y$. Để phòng thủ, các bệ phóng tên lửa được bố trí tại các vị trí $X$ và $Y$. Khi máy bay đối phương xuất hiện ở vị trí $X$ hoặc $Y$ thì tên lửa sẽ được phóng để hạ máy bay đó. Nếu máy bay xuất hiện tại $X$ thì bắn $2$ quả tên lửa và nếu máy bay xuất hiện tại $Y$ thì bắn $1$ quả tên lửa. Biết rằng, xác suất bắn trúng máy bay của mỗi quả tên lửa là $0{,}8$ và các bệ phóng tên lửa hoạt động độc lập. Máy bay bị bắn hạ nếu nó trúng ít nhất $1$ quả tên lửa. Biết rằng máy bay đối phương đã bị bắn hạ, tính xác suất để máy bay đối phương xuất hiện ở vị trí $Y$ (kết quả làm tròn đến hàng phần trăm).
A. $0{,}59$.
B. $0{,}41$.
C. $0{,}8$.
D. $0{,}89$.
Bài giải:
Gọi $H$: máy bay bị bắn hạ. $P(X)=0{,}55$, $P(Y)=0{,}45$.
$P(H|X)=1-0{,}2^2=0{,}96$; $P(H|Y)=0{,}8$.
$P(H)=0{,}55\cdot0{,}96+0{,}45\cdot0{,}8=0{,}888$.
Công thức Bayes: $P(Y|H)=\dfrac{P(Y)\cdot P(H|Y)}{P(H)}=\dfrac{0{,}45\cdot0{,}8}{0{,}888}\approx0{,}41$.
Vậy chọn B.

##VD
Một cặp sinh đôi có thể sinh đôi cùng trứng hoặc sinh đôi khác trứng. Các cặp sinh đôi cùng trứng luôn cùng giới tính. Đối với cặp sinh đôi khác trứng, thì giới tính của mỗi đứa trẻ là độc lập và có xác suất $0{,}5$ là con trai. Một thống kê cho thấy, có khoảng $34\%$ cặp sinh đôi đều là trai, $30\%$ cặp sinh đôi đều là gái, $36\%$ cặp sinh đôi là một trai và một gái. Chọn ngẫu nhiên một cặp sinh đôi. Tính xác suất để cặp sinh đôi đó là sinh đôi cùng trứng, biết cặp sinh đôi đó cùng giới tính (làm tròn kết quả đến hàng phần trăm).
Bài giải:
Gọi $p$ là xác suất cặp sinh đôi cùng trứng. Một trai một gái chỉ xảy ra khi khác trứng:
$(1-p)\cdot2\cdot0{,}5\cdot0{,}5=0{,}36\Rightarrow1-p=0{,}72\Rightarrow p=0{,}28$.
Cặp cùng trứng luôn cùng giới; $P(\text{cùng giới})=0{,}34+0{,}30=0{,}64$.
$P(\text{cùng trứng}\,|\,\text{cùng giới})=\dfrac{0{,}28}{0{,}64}=0{,}4375$.
Vậy xác suất cần tìm xấp xỉ $0{,}44$.

##VD
Có hai chiếc hộp, hộp I có 6 quả bóng màu đỏ và một số quả bóng màu xanh, hộp II có 7 quả bóng màu đỏ và 3 quả bóng màu xanh, các quả bóng có cùng kích thước và khối lượng. Lấy ngẫu nhiên một quả bóng từ hộp I bỏ vào hộp II. Sau đó, lấy ra ngẫu nhiên hai quả bóng từ hộp II. Xác suất lấy được ít nhất một quả bóng đỏ từ hộp II bằng $\frac{32}{35}$. Tính xác suất để quả bóng được lấy ra từ hộp I là quả bóng đỏ, biết rằng hai quả bóng lấy ra từ hộp II có ít nhất một quả bóng đỏ (làm tròn kết quả đến hàng phần trăm).
Bài giải:
Gọi $D$: quả chuyển sang là bóng đỏ; $X$: hai quả lấy từ hộp II đều xanh. Đặt $p=P(D)$.
Sau khi chuyển, hộp II có $11$ quả: nếu $D$ thì có $3$ xanh, nếu $\overline{D}$ thì có $4$ xanh.
$P(X|D)=\dfrac{C_3^2}{C_{11}^2}=\dfrac{3}{55}$; $P(X|\overline{D})=\dfrac{C_4^2}{C_{11}^2}=\dfrac{6}{55}$.
$P(X)=1-\dfrac{32}{35}=\dfrac{3}{35}$, mà $P(X)=p\cdot\dfrac{3}{55}+(1-p)\cdot\dfrac{6}{55}$, suy ra $p=\dfrac{3}{7}$.
$P(D|\overline{X})=\dfrac{P(D)\cdot P(\overline{X}|D)}{P(\overline{X})}=\dfrac{\frac{3}{7}\cdot\frac{52}{55}}{\frac{32}{35}}\approx0{,}44$.
Vậy xác suất là $0{,}44$.

[ẢNH: T112000000216]

##VD
Có $3$ hộp đựng bi: Hộp I có $3$ bi trắng và $2$ bi đen. Hộp II có $1$ bi trắng và $4$ bi đen. Hộp III có $4$ bi đen.
Người ta gieo một con xúc xắc cân đối, đồng chất.
• Nếu con xúc xắc xuất hiện mặt chẵn thì lấy ngẫu nhiên đồng thời $2$ viên bi từ hộp I bỏ vào hộp II; sau đó lắc đều hộp II và lấy ngẫu nhiên đồng thời ra $2$ viên bi.
• Nếu con xúc xắc xuất hiện mặt lẻ thì lấy ngẫu nhiên đồng thời $2$ viên bi từ hộp I bỏ vào hộp III; sau đó lắc đều hộp III và lấy ngẫu nhiên đồng thời ra $2$ viên bi.
Biết rằng $2$ viên bi lấy ra ở bước cuối cùng là $2$ viên bi màu đen. Tính xác suất để con xúc xắc xuất hiện mặt chẵn (kết quả làm tròn đến hàng phần trăm).
Bài giải:
Gọi $C$: xúc xắc ra mặt chẵn ($P(C)=\dfrac{1}{2}$); $D$: hai bi lấy ra cuối cùng đều đen.
Lấy $2$ bi từ hộp I: $2$ trắng (xác suất $\dfrac{3}{10}$), $1$ trắng $1$ đen ($\dfrac{6}{10}$), $2$ đen ($\dfrac{1}{10}$).
Bỏ vào hộp II ($7$ bi): $P(D|C)=\dfrac{3}{10}\cdot\dfrac{C_4^2}{C_7^2}+\dfrac{6}{10}\cdot\dfrac{C_5^2}{C_7^2}+\dfrac{1}{10}\cdot\dfrac{C_6^2}{C_7^2}=\dfrac{31}{70}$.
Bỏ vào hộp III ($6$ bi): $P(D|\overline{C})=\dfrac{3}{10}\cdot\dfrac{C_4^2}{C_6^2}+\dfrac{6}{10}\cdot\dfrac{C_5^2}{C_6^2}+\dfrac{1}{10}\cdot1=\dfrac{31}{50}$.
$P(C|D)=\dfrac{\frac{1}{2}\cdot\frac{31}{70}}{\frac{1}{2}\cdot\frac{31}{70}+\frac{1}{2}\cdot\frac{31}{50}}=\dfrac{5}{12}\approx0{,}42$.
Vậy xác suất là $0{,}42$.

##VD
Bốn tay vợt Tennis An, Bình, Công và Duy tham gia vào một giải đấu có tổng cộng ba trận đấu. Đầu tiên, hai người chơi được chọn ngẫu nhiên để chơi với nhau; hai người chơi còn lại cùng chơi với nhau. Những người chiến thắng trong hai trận đấu đó sẽ thi đấu với nhau để quyết định nhà vô địch giải đấu. An, Bình và Công ngang sức nhau (nghĩa là, khi một trận đấu được chơi giữa hai người trong ba người An, Bình, Công, xác suất mỗi người chơi thắng là $\dfrac{1}{2}$). Khi Duy đấu với An, Bình hoặc Công, xác suất Duy thắng là $0,7$. Xác định xác suất Bình vô địch giải đấu.
Bài giải:
Có $3$ cách ghép cặp, mỗi cách có xác suất $\dfrac{1}{3}$.
(An–Bình, Công–Duy): Bình thắng An ($0{,}5$), chung kết gặp Công ($0{,}3$) hoặc Duy ($0{,}7$): $0{,}5\cdot(0{,}3\cdot0{,}5+0{,}7\cdot0{,}3)=0{,}18$.
(An–Công, Bình–Duy): Bình thắng Duy ($0{,}3$), chung kết gặp An hoặc Công: $0{,}3\cdot0{,}5=0{,}15$.
(An–Duy, Bình–Công): Bình thắng Công ($0{,}5$), chung kết gặp An ($0{,}3$) hoặc Duy ($0{,}7$): $0{,}5\cdot(0{,}3\cdot0{,}5+0{,}7\cdot0{,}3)=0{,}18$.
$P=\dfrac{1}{3}(0{,}18+0{,}15+0{,}18)=0{,}17$.
Vậy xác suất Bình vô địch là $0{,}17$.

[ẢNH: T112000000445]

##VD
Hình bên dưới là một máy trò chơi được đơn giản hóa. Khi thả một quả bóng từ cửa vào, bóng sẽ đi qua đúng một trong bốn vị trí $A,B,C,D$. Mỗi khi bóng đi qua vị trí nào thì đèn ở vị trí đó sẽ đổi trạng thái: đang tắt thì bật, đang bật thì tắt. Ví dụ: Nếu ban đầu tất cả đèn đều tắt, thả bóng 2 lần mà cả 2 lần đều đi qua $A$thì đèn ở $A$ sẽ bật rồi lại tắt; còn nếu lần 1 bóng đi qua $A$ rồi lần 2 bóng đi qua $B$ thì đèn ở $A$ và $B$ đều bật. Cứ như vậy, mỗi lần bóng đi qua thì đèn đổi trạng thái. Trò chơi kết thúc khi cả bốn đèn $A,B,C,D$ đều bật. Gọi xác suất để trò chơi kết thúc đúng ở lần thả bóng thứ 6 là $\dfrac{a}{b}$ ($\dfrac{a}{b}$ là phân số tối giản). Giá trị của $a+b$ là bao nhiêu? (Biết rằng ban đầu tất cả đèn đều tắt, tại mỗi ngã rẽ, bóng đi sang hai hướng với xác suất bằng nhau).
Bài giải:
Qua hai ngã rẽ, mỗi lần bóng vào $A,B,C,D$ với xác suất $\dfrac{1}{4}$; có $4^6$ dãy $6$ lần thả đồng khả năng.
Đèn bật khi bóng qua số lần lẻ; kết thúc ở lần $6$ thì số lần qua bốn vị trí là $3;1;1;1$ (theo một thứ tự nào đó).
Số dãy như vậy: $4\cdot\dfrac{6!}{3!}=480$.
Loại các dãy đã đủ bốn đèn từ lần thứ $4$ ($4$ lần đầu là $A,B,C,D$ theo một thứ tự, hai lần sau cùng một vị trí): $4!\cdot4=96$.
$P=\dfrac{480-96}{4^6}=\dfrac{384}{4096}=\dfrac{3}{32}$, suy ra $a=3$, $b=32$.
Vậy $a+b=35$.

[ẢNH: T112000000311]

##VD
Trong một trò chơi thám hiểm, anh Sơn phải vượt qua một mê cung gồm các phòng thông nhau như sơ đồ dưới đây. Tại mỗi phòng, anh Sơn sẽ chọn ngẫu nhiên một trong các cửa thông với phòng hiện tại (với xác suất như nhau) để đi tiếp. Quá trình di chuyển diễn ra liên tục và trò chơi sẽ kết thúc ngay khi anh bước vào phòng chứa Kho báu hoặc phòng có Bẫy. Biết anh Sơn bắt đầu từ Phòng 1, tính xác suất để anh tìm được kho báu. (Kết quả làm tròn đến hàng phần trăm).
Bài giải:
Gọi $P_i$ là xác suất tìm được kho báu khi đang ở phòng $i$.
Phòng 1 có $3$ cửa (kho báu, phòng 2, phòng 3): $P_1=\dfrac{1}{3}+\dfrac{1}{3}P_2+\dfrac{1}{3}P_3$.
Phòng 2, phòng 3 có $2$ cửa (phòng 1, phòng 4): $P_2=P_3=\dfrac{1}{2}P_1+\dfrac{1}{2}P_4$.
Phòng 4 có $3$ cửa (phòng 2, phòng 3, bẫy): $P_4=\dfrac{1}{3}P_2+\dfrac{1}{3}P_3=\dfrac{2}{3}P_2$.
Suy ra $P_2=\dfrac{1}{2}P_1+\dfrac{1}{3}P_2\Rightarrow P_2=\dfrac{3}{4}P_1$.
$P_1=\dfrac{1}{3}+\dfrac{2}{3}\cdot\dfrac{3}{4}P_1=\dfrac{1}{3}+\dfrac{1}{2}P_1\Rightarrow P_1=\dfrac{2}{3}\approx0{,}67$.
Vậy xác suất tìm được kho báu là $0{,}67$.


