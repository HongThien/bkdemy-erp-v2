# PHẦN 4. CÁC BÀI TOÁN BIẾN ĐỔI ĐẶC BIỆT VỀ HẰNG ĐẲNG THỨC

### 4.1. Biến đổi sử dụng hằng đẳng thức cơ bản

##TC
$(a+b)^2=a^2+b^2+2ab$; $(a-b)^2=a^2+b^2-2ab$.
$a^3+b^3=(a+b)^3-3ab(a+b)$; $a^3-b^3=(a-b)^3+3ab(a-b)$.
Biết hai trong ba đại lượng $a+b$, $ab$, $a^2+b^2$ thì tính được đại lượng còn lại.
Lấy căn của bình phương phải xét dấu: $(a+b)^2=25$ và $a+b>0$ thì $a+b=5$.

##VD
Cho hai số $a>b>0$ thoả mãn $a^2+b^2=13$ và $ab=6$. Tính giá trị của $a+b$ và $a-b$.
Bài giải:
Bước 1: Tính $a+b$
- $(a+b)^2=a^2+b^2+2ab=13+2.6=25$
- $a>0$, $b>0$ $\Rightarrow a+b>0$ $\Rightarrow a+b=5$
Bước 2: Tính $a-b$
- $(a-b)^2=a^2+b^2-2ab=13-2.6=1$
- $a>b$ $\Rightarrow a-b>0$ $\Rightarrow a-b=1$
Vậy $a+b=5$; $a-b=1$.

##VD
Cho $a+b=1$. Tính giá trị của biểu thức $M=a^3+b^3+3ab(a^2+b^2)+6a^2b^2(a+b)$.
Bài giải:
Bước 1: Tính $a^2+b^2$ và $a^3+b^3$ theo $ab$
- $a^2+b^2=(a+b)^2-2ab=1-2ab$
- $a^3+b^3=(a+b)^3-3ab(a+b)=1-3ab$
Bước 2: Thay vào $M$
- $M=1-3ab+3ab(1-2ab)+6a^2b^2.1$
- $M=1-3ab+3ab-6a^2b^2+6a^2b^2$
Vậy $M=1$.

##VD
Tìm giá trị nhỏ nhất của biểu thức $P=x^3+y^3+xy$ khi $x+y=1$.
Bài giải:
Bước 1: Rút gọn $P$ nhờ điều kiện
- $x^3+y^3=(x+y)^3-3xy(x+y)=1-3xy$
- $P=1-3xy+xy=1-2xy$
Bước 2: Đưa về một biến
- $y=1-x$ $\Rightarrow P=1-2x(1-x)=2x^2-2x+1$
- $P=2\left(x-\dfrac{1}{2}\right)^2+\dfrac{1}{2}\ge\dfrac{1}{2}$
- Dấu "$=$" xảy ra khi $x=\dfrac{1}{2}$, $y=\dfrac{1}{2}$.
Vậy giá trị nhỏ nhất của $P$ là $\dfrac{1}{2}$, đạt khi $x=y=\dfrac{1}{2}$.

### 4.2. Biến đổi đặc biệt của phân thức

##TC
Phân tích tử và mẫu thành nhân tử rồi xét dấu từng nhân tử.
$x^2+x+1=\left(x+\dfrac{1}{2}\right)^2+\dfrac{3}{4}>0$ với mọi $x$.

##VD
Chứng minh rằng giá trị của biểu thức $A=\dfrac{x^4-x^3-x+1}{x^4+2x^2+1}$ luôn không âm với mọi giá trị của $x$.
Bài giải:
Bước 1: Phân tích tử và mẫu thành nhân tử
- Tử: $x^4-x^3-x+1=x^3(x-1)-(x-1)=(x-1)(x^3-1)=(x-1)^2(x^2+x+1)$
- Mẫu: $x^4+2x^2+1=(x^2+1)^2>0$
Bước 2: Xét dấu
- $(x-1)^2\ge0$; $x^2+x+1=\left(x+\dfrac{1}{2}\right)^2+\dfrac{3}{4}>0$
- Tử không âm, mẫu dương.
Vậy $A\ge0$ với mọi giá trị của $x$.

### 4.3. Ứng dụng quan hệ của $a^2+b^2+c^2$ và $ab+bc+ca$

##TC
$(a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ca)$.
$a^2+b^2+c^2=ab+bc+ca$ thì $(a-b)^2+(b-c)^2+(c-a)^2=0$, tức $a=b=c$.
Tổng các bình phương bằng $0$ thì từng số bằng $0$.

##VD
Cho $a$, $b$, $c$ thoả mãn đồng thời $a+b+c=6$ và $a^2+b^2+c^2=12$. Tính giá trị của biểu thức $P=(a-3)^{2023}+(b-3)^{2024}+(c-3)^{2025}$.
Bài giải:
Bước 1: Xét tổng $(a-2)^2+(b-2)^2+(c-2)^2$
- $(a-2)^2+(b-2)^2+(c-2)^2=(a^2+b^2+c^2)-4(a+b+c)+12$
- $=12-4.6+12=0$
Bước 2: Tìm $a$, $b$, $c$
- Tổng ba số không âm bằng $0$ $\Rightarrow a-2=0$; $b-2=0$; $c-2=0$
- $a=b=c=2$
Bước 3: Tính $P$
- $P=(-1)^{2023}+(-1)^{2024}+(-1)^{2025}=-1+1-1$
Vậy $P=-1$.

##NX Vì sao chọn số 2
Trung bình cộng của ba số là $\dfrac{a+b+c}{3}=2$.
Nếu $a=b=c=2$ thì $a^2+b^2+c^2=12$, đúng bằng giả thiết. Vì vậy dự đoán $a=b=c=2$ và xét tổng các bình phương $(a-2)^2+(b-2)^2+(c-2)^2$.

##VD
Cho $a$, $b$, $c$ thoả mãn $a+b+c=0$ và $ab+bc+ca=0$. Tính giá trị của biểu thức $A=(a-1)^{2023}+b^{2024}+(c+1)^{2025}$.
Bài giải:
Bước 1: Tính $a^2+b^2+c^2$
- $(a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ca)$
- $0=a^2+b^2+c^2+2.0$ $\Rightarrow a^2+b^2+c^2=0$
Bước 2: Tìm $a$, $b$, $c$
- Tổng ba số không âm bằng $0$ $\Rightarrow a=b=c=0$
Bước 3: Tính $A$
- $A=(-1)^{2023}+0^{2024}+1^{2025}=-1+0+1$
Vậy $A=0$.

### 4.4. Biểu thức dạng phân thức 1/a+1/b+1/c kiểu đối xứng

##TC
Điều kiện là các phân số: đặt ẩn phụ ($p=\dfrac{x}{a}$…) để đưa về đa thức.
$\dfrac{1}{p}+\dfrac{1}{q}+\dfrac{1}{r}=0$ thì $pq+qr+rp=0$.
$p^2+q^2+r^2=(p+q+r)^2-2(pq+qr+rp)$.

##VD
Cho $\dfrac{x}{a}+\dfrac{y}{b}+\dfrac{z}{c}=1$ và $\dfrac{a}{x}+\dfrac{b}{y}+\dfrac{c}{z}=0$ (với $a$, $b$, $c$, $x$, $y$, $z\ne0$). Chứng minh rằng $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}+\dfrac{z^2}{c^2}=1$.
Bài giải:
Bước 1: Đặt $p=\dfrac{x}{a}$; $q=\dfrac{y}{b}$; $r=\dfrac{z}{c}$ ($p$, $q$, $r\ne0$)
- $p+q+r=1$
- $\dfrac{1}{p}+\dfrac{1}{q}+\dfrac{1}{r}=0$
Bước 2: $pq+qr+rp=0$
- $\dfrac{1}{p}+\dfrac{1}{q}+\dfrac{1}{r}=\dfrac{qr+rp+pq}{pqr}=0$ $\Rightarrow pq+qr+rp=0$
Bước 3: Tính $p^2+q^2+r^2$
- $p^2+q^2+r^2=(p+q+r)^2-2(pq+qr+rp)=1^2-2.0=1$
Vậy $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}+\dfrac{z^2}{c^2}=1$.

### 4.5. Biểu thức sử dụng phương pháp thế

##TC
Từ điều kiện thứ nhất rút tổng $a+b$ theo $c$, điều kiện thứ hai cho tích $ab$ theo $c$, rồi thế vào $(a-b)^2=(a+b)^2-4ab$.
Kết quả là số đối của một bình phương thì đưa được về tổng hai bình phương bằng $0$.

##VD
Cho ba số thực $x$, $y$, $z$ khác $0$ thoả mãn đồng thời hai điều kiện $\dfrac{1}{2x}+\dfrac{1}{2y}+\dfrac{1}{2z}=1$ và $\dfrac{1}{xy}=\dfrac{1}{2z^2}+2$. Tính giá trị của biểu thức $P=(x-2y+z)^{2024}$.
Bài giải:
Bước 1: Đặt $a=\dfrac{1}{x}$; $b=\dfrac{1}{y}$; $c=\dfrac{1}{z}$
- Điều kiện thứ nhất: $a+b+c=2$ $\Rightarrow a+b=2-c$
- Điều kiện thứ hai: $ab=\dfrac{c^2}{2}+2$
Bước 2: Tính $(a-b)^2$
- $(a-b)^2=(a+b)^2-4ab=(2-c)^2-2c^2-8$
- $(a-b)^2=-c^2-4c-4=-(c+2)^2$
- $(a-b)^2+(c+2)^2=0$ $\Rightarrow a=b$ và $c=-2$
- $a+b=2-c=4$ $\Rightarrow a=b=2$
Bước 3: Tính $P$
- $x=\dfrac{1}{2}$; $y=\dfrac{1}{2}$; $z=-\dfrac{1}{2}$
- $x-2y+z=\dfrac{1}{2}-1-\dfrac{1}{2}=-1$
Vậy $P=(-1)^{2024}=1$.

### 4.6. Đẳng thức $a^3+b^3+c^3$

##TC
$a+b+c=0$ thì $a+b=-c$. Lập phương hai vế: $a^3+b^3+3ab(a+b)=-c^3$, suy ra $a^3+b^3+c^3=3abc$.
$a+b+c=0$ thì $ab+bc+ca=-\dfrac{a^2+b^2+c^2}{2}$.

##VD
Cho $a$, $b$, $c$ thoả mãn điều kiện $a+b+c=0$. Chứng minh rằng $2(a^5+b^5+c^5)=5abc(a^2+b^2+c^2)$.
Bài giải:
Bước 1: $a^3+b^3+c^3=3abc$
- $a+b=-c$ $\Rightarrow(a+b)^3=-c^3$ $\Rightarrow a^3+b^3+3ab(a+b)=-c^3$
- $a^3+b^3+c^3=-3ab(a+b)=3abc$
Bước 2: Nhân hai vế với $a^2+b^2+c^2$
- $(a^3+b^3+c^3)(a^2+b^2+c^2)=a^5+b^5+c^5+a^2b^2(a+b)+b^2c^2(b+c)+c^2a^2(c+a)$
- $a+b=-c$; $b+c=-a$; $c+a=-b$ $\Rightarrow a^2b^2(a+b)+b^2c^2(b+c)+c^2a^2(c+a)=-abc(ab+bc+ca)$
- $a^5+b^5+c^5-abc(ab+bc+ca)=3abc(a^2+b^2+c^2)$
Bước 3: Thay $ab+bc+ca$
- $(a+b+c)^2=0$ $\Rightarrow ab+bc+ca=-\dfrac{a^2+b^2+c^2}{2}$
- $a^5+b^5+c^5+\dfrac{1}{2}abc(a^2+b^2+c^2)=3abc(a^2+b^2+c^2)$
- $a^5+b^5+c^5=\dfrac{5}{2}abc(a^2+b^2+c^2)$
Vậy $2(a^5+b^5+c^5)=5abc(a^2+b^2+c^2)$.

##VD
Cho $x$, $y$, $z$ là các số thực khác $0$ thoả mãn $x+y+z=0$ và $x^3+y^3+z^3=x^5+y^5+z^5$. Tính giá trị của biểu thức $T=x^2-yz$.
Bài giải:
Bước 1: Tính $x^2+y^2+z^2$
- $x+y+z=0$ $\Rightarrow x^3+y^3+z^3=3xyz$ và $x^5+y^5+z^5=\dfrac{5}{2}xyz(x^2+y^2+z^2)$ (câu 25)
- $3xyz=\dfrac{5}{2}xyz(x^2+y^2+z^2)$
- $xyz\ne0$ $\Rightarrow x^2+y^2+z^2=\dfrac{6}{5}$
Bước 2: Tính $T$
- $x=-(y+z)$ $\Rightarrow x^2=y^2+z^2+2yz$ $\Rightarrow yz=\dfrac{x^2-y^2-z^2}{2}$
- $T=x^2-\dfrac{x^2-y^2-z^2}{2}=\dfrac{x^2+y^2+z^2}{2}$
Vậy $T=\dfrac{3}{5}$.

### 4.7. Đẳng thức dạng bậc 2 : $a^2+b^2-c^2$

##TC
$a+b+c=0$ thì $a+b=-c$. Bình phương hai vế: $a^2+b^2-c^2=-2ab$.
Tương tự: $b^2+c^2-a^2=-2bc$; $c^2+a^2-b^2=-2ca$.

##VD
Cho $a+b+c=0$ và $a$, $b$, $c\ne0$. Tính giá trị của biểu thức
$A=\dfrac{ab}{a^2+b^2-c^2}+\dfrac{bc}{b^2+c^2-a^2}+\dfrac{ac}{a^2+c^2-b^2}$.
Bài giải:
Bước 1: Tính từng mẫu
- $a+b=-c$ $\Rightarrow(a+b)^2=c^2$ $\Rightarrow a^2+b^2-c^2=-2ab$
- Tương tự: $b^2+c^2-a^2=-2bc$; $a^2+c^2-b^2=-2ac$
- $a$, $b$, $c\ne0$ nên các mẫu đều khác $0$.
Bước 2: Thay vào $A$
- $A=\dfrac{ab}{-2ab}+\dfrac{bc}{-2bc}+\dfrac{ac}{-2ac}=-\dfrac{1}{2}-\dfrac{1}{2}-\dfrac{1}{2}$
Vậy $A=-\dfrac{3}{2}$.

# PHẦN 5. CÁC BÀI TOÁN NÂNG CAO VỀ PTĐTTNT

### 5.1. Tìm x, y nguyên thoả mãn điều kiện tích là 1 số

##TC
Đưa điều kiện về dạng: tích của hai biểu thức bằng một số nguyên. Khi đó mỗi biểu thức là một ước của số đó.
Lập bảng xét hết các cặp ước, kể cả ước âm.
$x$, $y$ là số tự nhiên: so sánh hai thừa số (thừa số nào lớn hơn, có cùng dương không) để bớt trường hợp.
Tổng các số không âm bằng một số: chặn từng số hạng rồi thử.

##VD
Tìm các cặp số nguyên $(x;y)$ thoả mãn đẳng thức $xy-x+2y-2=11$.
Bài giải:
Bước 1: Phân tích vế trái thành nhân tử
- $xy-x+2y-2=x(y-1)+2(y-1)=(x+2)(y-1)$
- $(x+2)(y-1)=11$
Bước 2: Xét các cặp ước của $11$
- $\begin{array}{|c|c|c|c|c|}\hline x+2&1&11&-1&-11\\\hline y-1&11&1&-11&-1\\\hline x&-1&9&-3&-13\\\hline y&12&2&-10&0\\\hline\end{array}$
Vậy $(x;y)$ là $(-1;12)$; $(9;2)$; $(-3;-10)$; $(-13;0)$.

##VD
Tìm cặp số tự nhiên $(x;y)$ sao cho $x^2+55=4y^2$.
Bài giải:
Bước 1: Đưa về tích bằng $55$
- $4y^2-x^2=55$ $\Rightarrow(2y-x)(2y+x)=55$
Bước 2: So sánh hai thừa số
- $x$, $y$ là số tự nhiên $\Rightarrow 2y+x\ge2y-x$ và $2y+x>0$ $\Rightarrow 2y-x>0$
- $55=55.1=11.5$
Bước 3: Xét hai trường hợp
- $2y+x=55$ và $2y-x=1$: cộng vế được $4y=56$ $\Rightarrow y=14$; $x=27$
- $2y+x=11$ và $2y-x=5$: cộng vế được $4y=16$ $\Rightarrow y=4$; $x=3$
Vậy $(x;y)=(27;14)$ hoặc $(x;y)=(3;4)$.

##VD
Tìm các cặp $x$, $y$ nguyên thoả mãn $x^2+xy-6y^2+x+13y=17$.
Bài giải:
Bước 1: Phân tích thành nhân tử
- $x^2+xy-6y^2=(x-2y)(x+3y)$
- $(x-2y+3)(x+3y-2)=x^2+xy-6y^2+x+13y-6$
- $(x-2y+3)(x+3y-2)=17-6=11$
Bước 2: Xét các cặp ước của $11$
- Hiệu hai thừa số: $(x+3y-2)-(x-2y+3)=5y-5$, từ đó tính $y$ rồi tính $x$.
- $\begin{array}{|c|c|c|c|c|}\hline x-2y+3&1&11&-1&-11\\\hline x+3y-2&11&1&-11&-1\\\hline y&3&-1&-1&3\\\hline x&4&6&-6&-8\\\hline\end{array}$
Vậy $(x;y)$ là $(4;3)$; $(6;-1)$; $(-6;-1)$; $(-8;3)$.

##NX Tìm hai số 3 và −2 thế nào
$(x-2y+m)(x+3y+n)=x^2+xy-6y^2+(m+n)x+(3m-2n)y+mn$.
So với đề: $m+n=1$ và $3m-2n=13$, suy ra $m=3$; $n=-2$.

##VD
Tìm tất cả các số nguyên dương $x$, $y$ thoả mãn $(2x^2+3y^2-11)(2x^2-3y^2-9)=0$.
Bài giải:
Bước 1: Tách hai trường hợp
- $2x^2+3y^2=11$ hoặc $2x^2-3y^2=9$
Bước 2: Trường hợp $2x^2+3y^2=11$
- $y\ge1$ $\Rightarrow 2x^2\le8$ $\Rightarrow x=1$ hoặc $x=2$
- $x=1$: $3y^2=9$, $y^2=3$ (loại).
- $x=2$: $3y^2=3$ $\Rightarrow y=1$.
Bước 3: Trường hợp $2x^2-3y^2=9$
- $2x^2=9+3y^2$ chia hết cho $3$ $\Rightarrow x$ chia hết cho $3$ $\Rightarrow 2x^2$ chia hết cho $9$
- $3y^2=2x^2-9$ chia hết cho $9$ $\Rightarrow y$ chia hết cho $3$
- Đặt $x=3t$; $y=3u$: $18t^2-27u^2=9$ $\Rightarrow 2t^2=3u^2+1$, tức $2t^2$ chia cho $3$ dư $1$.
- $t^2$ chia cho $3$ dư $0$ hoặc $1$ nên $2t^2$ chia cho $3$ dư $0$ hoặc $2$: mâu thuẫn, trường hợp này không có nghiệm.
Vậy $(x;y)=(2;1)$.

### 5.2. Tìm x,y nguyên để biểu thức là số nguyên tố

##TC
Số nguyên tố chỉ có hai ước dương là $1$ và chính nó.
$A.B$ là số nguyên tố ($A$, $B$ nguyên dương) thì một trong hai thừa số bằng $1$.
Thêm bớt để có hiệu hai bình phương: $n^4-16n^2+100=(n^2+10)^2-36n^2$.
Tìm được $n$ rồi phải thử lại: giá trị của biểu thức có đúng là số nguyên tố không.

##VD
Tìm số nguyên $n$ để biểu thức $A=n^4-16n^2+100$ có giá trị là một số nguyên tố.
Bài giải:
Bước 1: Phân tích $A$ thành nhân tử
- $A=(n^4+20n^2+100)-36n^2=(n^2+10)^2-(6n)^2$
- $A=(n^2-6n+10)(n^2+6n+10)$
Bước 2: Một thừa số phải bằng $1$
- $n^2-6n+10=(n-3)^2+1\ge1$; $n^2+6n+10=(n+3)^2+1\ge1$
- $(n-3)^2+1=1$ $\Rightarrow n=3$, khi đó $A=1.37=37$ là số nguyên tố.
- $(n+3)^2+1=1$ $\Rightarrow n=-3$, khi đó $A=37.1=37$ là số nguyên tố.
Vậy $n=3$ hoặc $n=-3$.

##VD
Tìm số tự nhiên $n$ để giá trị của biểu thức $P=n^4-n^3-6n^2+7n-21$ là số nguyên tố.
Bài giải:
Bước 1: Phân tích $P$ thành nhân tử
- $P=(n^4-3n^3)+(2n^3-6n^2)+(7n-21)$
- $P=(n-3)(n^3+2n^2+7)$
Bước 2: Xét các giá trị của $n$ ($n^3+2n^2+7\ge7$ với mọi số tự nhiên $n$)
- $n<3$: $n-3<0$ $\Rightarrow P<0$ (loại).
- $n=3$: $P=0$ (loại).
- $n\ge5$: $n-3\ge2$ nên $P$ là tích của hai số lớn hơn $1$, là hợp số (loại).
- $n=4$: $P=1.(64+32+7)=103$ là số nguyên tố.
Vậy $n=4$.

### 5.3. Bài toán về chia hết

##TC
Rút gọn biểu thức; kết quả viết được thành $k$ nhân với một số nguyên thì chia hết cho $k$.
Số lẻ viết là $2k+1$; hai số lẻ liên tiếp là $2k+1$ và $2k+3$; số chẵn viết là $2k$ ($k$ nguyên).
Tích hai số nguyên liên tiếp chia hết cho $2$; tích ba số nguyên liên tiếp chia hết cho $6$.

##VD
Chứng minh rằng $B=(2n+1)(n^2-3n-1)-2n^3+1$ chia hết cho $5$ với mọi số nguyên $n$.
Bài giải:
Bước 1: Rút gọn $B$
- $(2n+1)(n^2-3n-1)=2n^3-6n^2-2n+n^2-3n-1=2n^3-5n^2-5n-1$
- $B=-5n^2-5n=-5n(n+1)$
Bước 2: Kết luận
- $n$ nguyên nên $n(n+1)$ là số nguyên.
Vậy $B$ chia hết cho $5$ với mọi số nguyên $n$.

##NX
$n(n+1)$ là tích hai số nguyên liên tiếp nên chia hết cho $2$. Do đó $B$ còn chia hết cho $10$.

##VD
Chứng minh rằng $E=(5a-3)(3b-5)-(3a-5)(5b-3)$ chia hết cho $16$ với mọi số nguyên $a$, $b$.
Bài giải:
Bước 1: Rút gọn $E$
- $(5a-3)(3b-5)=15ab-25a-9b+15$
- $(3a-5)(5b-3)=15ab-9a-25b+15$
- $E=-16a+16b=16(b-a)$
Bước 2: Kết luận
- $a$, $b$ nguyên nên $b-a$ là số nguyên.
Vậy $E$ chia hết cho $16$.

##VD
Chứng minh rằng nếu $x$, $y$ là các số nguyên thì biểu thức sau chia hết cho $2$:
$M=(xy-1)(x^{2023}+y^{2023})-(xy+1)(x^{2023}-y^{2023})$.
Bài giải:
Bước 1: Rút gọn $M$
- $(xy-1)(x^{2023}+y^{2023})=x^{2024}y+xy^{2024}-x^{2023}-y^{2023}$
- $(xy+1)(x^{2023}-y^{2023})=x^{2024}y-xy^{2024}+x^{2023}-y^{2023}$
- $M=2xy^{2024}-2x^{2023}=2(xy^{2024}-x^{2023})$
Bước 2: Kết luận
- $x$, $y$ nguyên nên $xy^{2024}-x^{2023}$ là số nguyên.
Vậy $M$ chia hết cho $2$.

##VD
Chứng minh rằng hiệu các bình phương của hai số lẻ liên tiếp luôn chia hết cho $8$.
Bài giải:
Bước 1: Gọi hai số lẻ liên tiếp là $2k+1$ và $2k+3$ ($k$ nguyên)
- $(2k+3)^2-(2k+1)^2=(2k+3-2k-1)(2k+3+2k+1)$
- $=2(4k+4)=8(k+1)$
Bước 2: Kết luận
- $k$ nguyên nên $k+1$ là số nguyên.
Vậy hiệu các bình phương của hai số lẻ liên tiếp luôn chia hết cho $8$.

### 5.4. Bài toán về số chính phương

##TC
Số chính phương là bình phương của một số nguyên.
Tích bốn số nguyên liên tiếp: ghép số đầu với số cuối, hai số ở giữa với nhau.
Số nằm giữa hai số chính phương liên tiếp, $k^2<A<(k+1)^2$, thì không là số chính phương.
Hai số nguyên dương nguyên tố cùng nhau có tích là số chính phương thì mỗi số là một số chính phương.

##VD
Cho $M$ là tích của bốn số nguyên liên tiếp. Chứng minh rằng $M+1$ là một số chính phương.
Bài giải:
Bước 1: Gọi bốn số là $n$; $n+1$; $n+2$; $n+3$ ($n$ nguyên)
- $M=\left[n(n+3)\right]\left[(n+1)(n+2)\right]=(n^2+3n)(n^2+3n+2)$
Bước 2: Tính $M+1$
- $M+1=(n^2+3n)^2+2(n^2+3n)+1=(n^2+3n+1)^2$
- $n$ nguyên nên $n^2+3n+1$ là số nguyên.
Vậy $M+1$ là một số chính phương.

##VD
Chứng minh rằng $A=n^6-n^4+2n^3+2n^2$ không là số chính phương với $n$ là số tự nhiên lớn hơn $1$.
Bài giải:
Bước 1: Phân tích $A$ thành nhân tử
- $A=n^2(n^4-n^2+2n+2)=n^2\left[n^2(n-1)(n+1)+2(n+1)\right]=n^2(n+1)(n^3-n^2+2)$
- $n^3-n^2+2=(n^3+1)-(n^2-1)=(n+1)(n^2-n+1)-(n+1)(n-1)=(n+1)(n^2-2n+2)$
- $A=\left[n(n+1)\right]^2(n^2-2n+2)$
Bước 2: $n^2-2n+2$ không là số chính phương
- $n^2-2n+2=(n-1)^2+1>(n-1)^2$
- $n^2-(n^2-2n+2)=2n-2>0$ (vì $n>1$) $\Rightarrow n^2-2n+2<n^2$
- $(n-1)^2<n^2-2n+2<n^2$: nằm giữa hai số chính phương liên tiếp.
Bước 3: Kết luận
- $A$ bằng số chính phương $\left[n(n+1)\right]^2$ nhân với $n^2-2n+2$.
- Nếu $A$ là số chính phương thì $n^2-2n+2$ cũng là số chính phương, trái với Bước 2.
Vậy $A$ không là số chính phương.

##VD
Chứng minh rằng nếu $m$, $n$ là các số nguyên thoả mãn $3m^2+m=4n^2+n$ và $m\ge n$ thì $m-n$ và $4m+4n+1$ đều là số chính phương.
Bài giải:
Bước 1: $(m-n)(4m+4n+1)=m^2$
- $3m^2+m=4n^2+n$ $\Rightarrow 4m^2-4n^2+m-n=m^2$
- $4(m-n)(m+n)+(m-n)=m^2$
- $(m-n)(4m+4n+1)=m^2$
Bước 2: Trường hợp $m=n$
- $m^2=0$ $\Rightarrow m=n=0$
- $m-n=0=0^2$ và $4m+4n+1=1=1^2$ đều là số chính phương.
Bước 3: Trường hợp $m>n$
- $m-n>0$, tích bằng $m^2\ge0$, mà $4m+4n+1$ là số lẻ nên khác $0$ $\Rightarrow 4m+4n+1>0$.
- Gọi $d$ là ước chung lớn nhất của $m-n$ và $4m+4n+1$.
- $m^2=(m-n)(4m+4n+1)$ chia hết cho $d^2$ $\Rightarrow m$ chia hết cho $d$
- $m-n$ chia hết cho $d$ $\Rightarrow n$ chia hết cho $d$ $\Rightarrow 4m+4n$ chia hết cho $d$
- $4m+4n+1$ chia hết cho $d$ $\Rightarrow 1$ chia hết cho $d$ $\Rightarrow d=1$
- Hai số nguyên dương $m-n$ và $4m+4n+1$ nguyên tố cùng nhau, có tích là số chính phương $m^2$ nên mỗi số là một số chính phương.
Vậy $m-n$ và $4m+4n+1$ đều là số chính phương.


### 5.5. Tính giá trị của biểu thức theo điều kiện đã cho

##TC
Hai điều kiện bậc ba khác nhau: tách lập phương $(a-m)^3$ ở mỗi điều kiện để đưa cả hai về cùng một dạng (ví dụ $u^3+3u$), rồi cộng lại.
$u^2-uv+v^2=\left(u-\dfrac{v}{2}\right)^2+\dfrac{3v^2}{4}\ge0$.

##VD
Cho $a$, $b$ là các số thực thoả mãn $a^3-3a^2+6a=5$ và $b^3-6b^2+15b=13$. Tính giá trị của biểu thức $M=a^2+b^2+2ab+14a+14b+49$.
Bài giải:
Bước 1: Rút gọn $M$
- $M=(a+b)^2+14(a+b)+49=(a+b+7)^2$
Bước 2: Tách lập phương ở hai điều kiện
- $(a-1)^3+3(a-1)=a^3-3a^2+6a-4=5-4=1$
- $(b-2)^3+3(b-2)=b^3-6b^2+15b-14=13-14=-1$
Bước 3: Đặt $u=a-1$; $v=b-2$ rồi cộng hai đẳng thức
- $u^3+v^3+3(u+v)=0$
- $(u+v)(u^2-uv+v^2+3)=0$
- $u^2-uv+v^2+3=\left(u-\dfrac{v}{2}\right)^2+\dfrac{3v^2}{4}+3>0$ $\Rightarrow u+v=0$
- $a-1+b-2=0$ $\Rightarrow a+b=3$
Vậy $M=(3+7)^2=100$.

### 5.6. Các bài toán khác về biểu thức ba biến đối xứng

##TC
Giả thiết về tổng ($a+b+c=2p$; $a+b+c+d=0$): thay một tổng bằng phần còn lại rồi dùng hằng đẳng thức.
Biến bị chặn $0\le x\le2$: dùng tích không âm $(2-x)(2-y)(2-z)\ge0$.

##VD
Cho $a+b+c=2p$. Chứng minh $2bc+b^2+c^2-a^2=4p(p-a)$.
Bài giải:
Bước 1: Phân tích vế trái thành nhân tử
- $2bc+b^2+c^2-a^2=(b+c)^2-a^2=(b+c-a)(b+c+a)$
Bước 2: Dùng điều kiện
- $a+b+c=2p$ $\Rightarrow b+c-a=2p-2a=2(p-a)$
- Vế trái $=2(p-a).2p=4p(p-a)$
Vậy $2bc+b^2+c^2-a^2=4p(p-a)$.

##VD
Cho $a+b+c+d=0$. Chứng minh rằng $a^3+b^3+c^3+d^3=3(ab-cd)(c+d)$.
Bài giải:
Bước 1: Viết tổng các lập phương theo $a+b$ và $c+d$
- $a^3+b^3=(a+b)^3-3ab(a+b)$
- $c^3+d^3=(c+d)^3-3cd(c+d)$
Bước 2: Dùng điều kiện $a+b=-(c+d)$
- $(a+b)^3+(c+d)^3=0$
- $-3ab(a+b)=3ab(c+d)$
- $a^3+b^3+c^3+d^3=3ab(c+d)-3cd(c+d)$
Vậy $a^3+b^3+c^3+d^3=3(ab-cd)(c+d)$.

##VD
Với các số thực $x$, $y$, $z$ thoả mãn $0\le x,y,z\le2$ và $x+y+z=3$, tìm giá trị lớn nhất của biểu thức $Q=x^2+y^2+z^2$.
Bài giải:
Bước 1: Viết $Q$ theo $xy+yz+zx$
- $(x+y+z)^2=x^2+y^2+z^2+2(xy+yz+zx)$ $\Rightarrow Q=9-2(xy+yz+zx)$
Bước 2: Đánh giá $xy+yz+zx$
- $2-x\ge0$; $2-y\ge0$; $2-z\ge0$ $\Rightarrow(2-x)(2-y)(2-z)\ge0$
- $8-4(x+y+z)+2(xy+yz+zx)-xyz\ge0$
- $2(xy+yz+zx)\ge4+xyz\ge4$ (vì $xyz\ge0$)
Bước 3: Kết luận
- $Q\le9-4=5$
- Dấu "$=$" xảy ra chẳng hạn khi $x=2$; $y=1$; $z=0$.
Vậy giá trị lớn nhất của $Q$ là $5$.

### 5.7. Biến đổi $a^3+b^3+c^3-3abc$

##TC
$a^3+b^3+c^3-3abc=(a+b+c)(a^2+b^2+c^2-ab-bc-ca)$.
$a^2+b^2+c^2-ab-bc-ca=\dfrac{1}{2}\left[(a-b)^2+(b-c)^2+(c-a)^2\right]$.
Hệ quả: $a^3+b^3+c^3=3abc$ thì $a+b+c=0$ hoặc $a=b=c$.

##VD
Cho $x$, $y$, $z\ne0$ và $x^3+y^3+z^3=3xyz$. Tính $A=\left(1+\dfrac{x}{y}\right)\left(1+\dfrac{y}{z}\right)\left(1+\dfrac{z}{x}\right)$.
Bài giải:
Bước 1: Phân tích điều kiện
- $x^3+y^3+z^3-3xyz=0$
- $\dfrac{1}{2}(x+y+z)\left[(x-y)^2+(y-z)^2+(z-x)^2\right]=0$
- $x+y+z=0$ hoặc $x=y=z$
Bước 2: Tính $A=\dfrac{(x+y)(y+z)(z+x)}{xyz}$ trong từng trường hợp
- $x+y+z=0$: $x+y=-z$; $y+z=-x$; $z+x=-y$ $\Rightarrow A=\dfrac{(-z)(-x)(-y)}{xyz}=-1$
- $x=y=z$: $A=(1+1)(1+1)(1+1)=8$
Vậy $A=-1$ hoặc $A=8$.

##VD
Cho $x$, $y$ dương thoả mãn $x^3+8y^3-6xy+1=0$. Tính giá trị của biểu thức $A=x^{2024}+\left(y-\dfrac{1}{2}\right)^{2025}$.
Bài giải:
Bước 1: Viết điều kiện theo ba số $x$; $2y$; $1$
- $x^3+(2y)^3+1^3-3.x.2y.1=0$
- $\dfrac{1}{2}(x+2y+1)\left[(x-2y)^2+(2y-1)^2+(1-x)^2\right]=0$
Bước 2: Tìm $x$, $y$
- $x>0$, $y>0$ $\Rightarrow x+2y+1>0$ $\Rightarrow(x-2y)^2+(2y-1)^2+(1-x)^2=0$
- $x=1$; $y=\dfrac{1}{2}$ (thoả mãn $x=2y$)
Bước 3: Tính $A$
- $A=1^{2024}+0^{2025}$
Vậy $A=1$.

### 5.8. Biến đổi $(1+a)(1+b)(1+c)$ hoặc $(1-a)(1-b)(1-c)$

##TC
$(1+a)(1+b)(1+c)=1+(a+b+c)+(ab+bc+ca)+abc$.
$(1-a)(1-b)(1-c)=1-(a+b+c)+(ab+bc+ca)-abc$.
Muốn chứng minh "có một số bằng $m$": chứng minh tích $(a-m)(b-m)(c-m)=0$.

##VD
Cho $a$, $b$, $c$ khác $0$ thoả mãn $abc=\dfrac{2}{3}$ và $2a+6b+c=\dfrac{2}{a}+\dfrac{2}{3b}+\dfrac{4}{c}$. Chứng minh rằng $(a-1)(3b-1)(c-2)=0$.
Bài giải:
Bước 1: Viết lại vế phải nhờ $3abc=2$
- $\dfrac{2}{a}=\dfrac{3abc}{a}=3bc$; $\dfrac{2}{3b}=\dfrac{3abc}{3b}=ac$; $\dfrac{4}{c}=\dfrac{6abc}{c}=6ab$
- $2a+6b+c=3bc+ac+6ab$
Bước 2: Khai triển tích
- $(a-1)(3b-1)(c-2)=(3ab-a-3b+1)(c-2)$
- $=3abc-6ab-ac+2a-3bc+6b+c-2$
- $=(3abc-2)+(2a+6b+c)-(6ab+ac+3bc)$
- $=0+0=0$
Vậy $(a-1)(3b-1)(c-2)=0$.

### 5.9. Biến đổi liên quan đến $(a+b)(b+c)(c+a)$ và $(a+b+c)(ab+bc+ca)$

##TC
$(a+b)(b+c)(c+a)=(a+b+c)(ab+bc+ca)-abc$.
Tích bằng $0$ thì một trong các thừa số bằng $0$: xét từng trường hợp.

##VD
Cho $x$, $y$, $z\ne0$; $x+y+z\ne0$ thoả mãn $\dfrac{1}{x}+\dfrac{1}{y}+\dfrac{1}{z}=\dfrac{1}{x+y+z}$. Tính $A=(x+y)(y^3+z^3)(z^5+x^5)$.
Bài giải:
Bước 1: Đưa điều kiện về tích bằng $0$
- $\dfrac{xy+yz+zx}{xyz}=\dfrac{1}{x+y+z}$ $\Rightarrow(x+y+z)(xy+yz+zx)-xyz=0$
- $(x+y)(y+z)(z+x)=0$
Bước 2: Xét từng trường hợp
- $x+y=0$: $A=0$.
- $y+z=0$: $z=-y$ $\Rightarrow y^3+z^3=0$ $\Rightarrow A=0$.
- $z+x=0$: $z=-x$ $\Rightarrow z^5+x^5=0$ $\Rightarrow A=0$.
Vậy $A=0$.

### 5.10. Biến đổi liên quan đến $\dfrac{1}{a^2+1}$ và $\dfrac{1}{b^2+1}$

##TC
Hai phân thức cùng trừ đi một phân thức: chuyển vế, ghép cặp rồi quy đồng từng cặp.
$\dfrac{1}{a^2+1}-\dfrac{1}{1+ab}=\dfrac{a(b-a)}{(a^2+1)(1+ab)}$.

##VD
Cho hai số thực khác nhau $a$, $b$ thoả mãn $\dfrac{1}{a^2+1}+\dfrac{1}{b^2+1}=\dfrac{2}{1+ab}$. Tính giá trị của biểu thức $M=\dfrac{1}{a^{2023}+1}+\dfrac{1}{b^{2023}+1}$.
Bài giải:
Bước 1: Chuyển vế và ghép cặp
- $\left(\dfrac{1}{a^2+1}-\dfrac{1}{1+ab}\right)+\left(\dfrac{1}{b^2+1}-\dfrac{1}{1+ab}\right)=0$
- $\dfrac{a(b-a)}{(a^2+1)(1+ab)}+\dfrac{b(a-b)}{(b^2+1)(1+ab)}=0$
- $\dfrac{(b-a)\left[a(b^2+1)-b(a^2+1)\right]}{(a^2+1)(b^2+1)(1+ab)}=0$
- $a(b^2+1)-b(a^2+1)=ab(b-a)-(b-a)=(b-a)(ab-1)$
- $(b-a)^2(ab-1)=0$
Bước 2: Tìm quan hệ của $a$ và $b$
- $a\ne b$ $\Rightarrow ab=1$
Bước 3: Tính $M$
- $ab=1$ $\Rightarrow b^{2023}=\dfrac{1}{a^{2023}}$
- $\dfrac{1}{b^{2023}+1}=\dfrac{a^{2023}}{1+a^{2023}}$
- $M=\dfrac{1}{a^{2023}+1}+\dfrac{a^{2023}}{a^{2023}+1}$
Vậy $M=1$.

### 5.11. Biến đổi xoay vòng dạng phân thức

##TC
Hai tổng "xoay vòng" chỉ khác nhau ở tử: xét hiệu của chúng, mỗi phân thức của hiệu rút gọn được nhờ $x^2-y^2=(x-y)(x+y)$.

##VD
Biết $\dfrac{x^2}{x+y}+\dfrac{y^2}{y+z}+\dfrac{z^2}{z+x}=2023$. Tính $A=\dfrac{y^2}{x+y}+\dfrac{z^2}{y+z}+\dfrac{x^2}{z+x}$.
Bài giải:
Bước 1: Xét hiệu của biểu thức đã cho và $A$
- $2023-A=\dfrac{x^2-y^2}{x+y}+\dfrac{y^2-z^2}{y+z}+\dfrac{z^2-x^2}{z+x}$
- $2023-A=(x-y)+(y-z)+(z-x)=0$
Vậy $A=2023$.

### 5.12. Biến đổi biểu thức đẳng cấp

##TC
Điều kiện mà mọi hạng tử cùng bậc (ví dụ $3(a^2+b^2)=10ab$): tính bình phương của biểu thức cần tìm, rồi xét dấu để lấy giá trị.

##VD
Cho $0<a<b$ và $3(a^2+b^2)=10ab$. Tính giá trị của biểu thức $M=\dfrac{a+b}{a-b}$.
Bài giải:
Bước 1: Tính $M^2$
- $a^2+b^2=\dfrac{10ab}{3}$
- $(a+b)^2=a^2+b^2+2ab=\dfrac{16ab}{3}$
- $(a-b)^2=a^2+b^2-2ab=\dfrac{4ab}{3}$
- $M^2=\dfrac{(a+b)^2}{(a-b)^2}=4$ (vì $ab\ne0$)
Bước 2: Xét dấu của $M$
- $0<a<b$ $\Rightarrow a+b>0$ và $a-b<0$ $\Rightarrow M<0$
Vậy $M=-2$.

### 5.13. Biến đổi bất quy tắc theo đề bài

##TC
Điều kiện tích $abc=k$: thay số $k$ bởi $abc$, hoặc nhân cả tử và mẫu với một biến để các phân thức có cùng mẫu.
Phân tích thành nhân tử rồi xét dấu từng nhân tử; ba cạnh của tam giác thì tổng hai cạnh lớn hơn cạnh thứ ba.
$(a-b)^2\ge0$ nên $a^2+b^2\ge2ab$ và $2(a^2+b^2)\ge(a+b)^2$.

##VD
Cho các số $a$, $b$, $c$ thoả mãn $abc=2$. Tính giá trị của biểu thức
$A=\dfrac{2a}{ab+2a+2}+\dfrac{b}{bc+b+2}+\dfrac{c}{ac+c+1}$.
Bài giải:
Bước 1: Đưa ba phân thức về cùng mẫu $ab+2a+2$
- Nhân tử và mẫu của phân thức thứ hai với $a$: $\dfrac{b}{bc+b+2}=\dfrac{ab}{abc+ab+2a}=\dfrac{ab}{ab+2a+2}$
- Nhân tử và mẫu của phân thức thứ ba với $ab$: $\dfrac{c}{ac+c+1}=\dfrac{abc}{a.abc+abc+ab}=\dfrac{2}{ab+2a+2}$
Bước 2: Cộng lại
- $A=\dfrac{2a+ab+2}{ab+2a+2}$
Vậy $A=1$.

##VD
Cho $mnp\ne0$, $am+bn+cp\ne0$ thoả mãn $m=bn+cp$; $n=am+cp$; $p=am+bn$. Tính giá trị biểu thức $A=\dfrac{1}{1+a}+\dfrac{1}{1+b}+\dfrac{1}{1+c}$.
Bài giải:
Bước 1: Đặt $S=am+bn+cp$ ($S\ne0$), tính $1+a$; $1+b$; $1+c$
- $m=bn+cp$ $\Rightarrow m+am=S$ $\Rightarrow m(1+a)=S$ $\Rightarrow\dfrac{1}{1+a}=\dfrac{m}{S}$
- Tương tự: $\dfrac{1}{1+b}=\dfrac{n}{S}$; $\dfrac{1}{1+c}=\dfrac{p}{S}$
Bước 2: Tính $m+n+p$
- Cộng ba đẳng thức của đề: $m+n+p=2(am+bn+cp)=2S$
Bước 3: Tính $A$
- $A=\dfrac{m+n+p}{S}=\dfrac{2S}{S}$
Vậy $A=2$.

##VD
Cho hai số không âm $a$ và $b$ thoả mãn $a^2+b^2=a+b$. Chứng minh $\dfrac{a}{a+1}+\dfrac{b}{b+1}\le1$.
Bài giải:
Bước 1: Đưa điều phải chứng minh về $ab\le1$
- $\dfrac{a}{a+1}+\dfrac{b}{b+1}=\dfrac{2ab+a+b}{ab+a+b+1}$, mẫu $(a+1)(b+1)>0$
- Điều phải chứng minh tương đương với $2ab+a+b\le ab+a+b+1$, tức $ab\le1$.
Bước 2: Chứng minh $a+b\le2$
- $(a+b)^2\le2(a^2+b^2)=2(a+b)$ $\Rightarrow(a+b)(a+b-2)\le0$
- $a+b\ge0$ $\Rightarrow a+b\le2$
Bước 3: Chứng minh $ab\le1$
- $2ab\le a^2+b^2=a+b\le2$ $\Rightarrow ab\le1$
Vậy $\dfrac{a}{a+1}+\dfrac{b}{b+1}\le1$; dấu "$=$" xảy ra khi $a=b=1$.

##VD
Cho $x$, $y$, $z$ là độ dài ba cạnh của một tam giác và $M=4x^2y^2-(x^2+y^2-z^2)^2$. Chứng minh $M$ luôn nhận giá trị dương.
Bài giải:
Bước 1: Phân tích $M$ thành nhân tử
- $M=(2xy)^2-(x^2+y^2-z^2)^2$
- $M=(2xy-x^2-y^2+z^2)(2xy+x^2+y^2-z^2)$
- $M=\left[z^2-(x-y)^2\right]\left[(x+y)^2-z^2\right]$
- $M=(z-x+y)(z+x-y)(x+y-z)(x+y+z)$
Bước 2: Xét dấu từng nhân tử
- Tổng hai cạnh lớn hơn cạnh thứ ba: $y+z-x>0$; $z+x-y>0$; $x+y-z>0$
- $x+y+z>0$
- Tích của bốn số dương là số dương.
Vậy $M>0$.
