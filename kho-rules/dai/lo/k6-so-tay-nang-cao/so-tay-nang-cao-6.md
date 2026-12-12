# PHẦN 1. ƯỚC CHUNG LỚN NHẤT. BỘI CHUNG NHỎ NHẤT

### 1.1. Chứng minh hai số nguyên tố cùng nhau, phân số tối giản

##TC
Hai số nguyên tố cùng nhau khi ƯCLN của chúng bằng $1$. Phân số tối giản khi tử và mẫu nguyên tố cùng nhau.
$a\ \vdots\ d$, $b\ \vdots\ d$ $\Rightarrow (m.a-n.b)\ \vdots\ d$.
Cách dùng: gọi $d$ là ƯCLN của hai số; nhân mỗi số với một hệ số rồi trừ cho mất chữ, còn lại một số cụ thể chia hết cho $d$.

##VD
Chứng tỏ rằng với mọi số tự nhiên $n$ thì phân số $\dfrac{4n+1}{5n+1}$ là phân số tối giản.
Bài giải:
Bước 1: Gọi ước chung lớn nhất
- Gọi $d=\text{ƯCLN}(4n+1,5n+1)$ $\Rightarrow (4n+1)\ \vdots\ d$, $(5n+1)\ \vdots\ d$
Bước 2: $d=1$
- $5.(4n+1)-4.(5n+1)=1$ $\Rightarrow 1\ \vdots\ d$ $\Rightarrow d=1$
Vậy phân số $\dfrac{4n+1}{5n+1}$ tối giản với mọi số tự nhiên $n$.

##VD
Cô giáo chủ nhiệm lớp 6A có đưa ra nội quy thi đua như sau: mỗi điểm kiểm tra đạt từ 8 điểm trở lên là một bông hoa điểm tốt. Cuối kỳ 1, cô nhận được bảng tổng hợp bông hoa điểm tốt của lớp. Cô thấy: Số bông hoa điểm tốt của Mai chia 7 dư 3 và số bông hoa điểm tốt của Đào chia 9 dư 4. Thương của hai phép chia đó bằng nhau. Cô khẳng định "Số bông hoa điểm tốt của Mai và Đào là hai số nguyên tố cùng nhau". Hãy giải thích vì sao: Số bông hoa điểm tốt của Mai và Đào là hai số nguyên tố cùng nhau.
Bài giải:
Bước 1: Viết hai số theo thương chung
- Gọi thương chung là $q$ ($q\in\mathbb{N}$): Mai có $7q+3$ bông hoa, Đào có $9q+4$ bông hoa
Bước 2: $d=1$
- Gọi $d=\text{ƯCLN}(7q+3,9q+4)$
- $7.(9q+4)-9.(7q+3)=28-27=1$ $\Rightarrow 1\ \vdots\ d$ $\Rightarrow d=1$
Vậy số bông hoa điểm tốt của Mai và Đào là hai số nguyên tố cùng nhau.

##VD
Cho $a$ và $b$ là hai số nguyên tố cùng nhau. Chứng tỏ rằng: $5a+2b$ và $7a+3b$ cũng là hai số nguyên tố cùng nhau.
Bài giải:
Bước 1: $a\ \vdots\ d$, $b\ \vdots\ d$
- Gọi $d=\text{ƯCLN}(5a+2b,7a+3b)$
- $3.(5a+2b)-2.(7a+3b)=a$ $\Rightarrow a\ \vdots\ d$
- $5.(7a+3b)-7.(5a+2b)=b$ $\Rightarrow b\ \vdots\ d$
Bước 2: $d=1$
- $d$ là ước chung của $a$, $b$; mà $\text{ƯCLN}(a,b)=1$ $\Rightarrow d=1$
Vậy $5a+2b$ và $7a+3b$ là hai số nguyên tố cùng nhau.

##VD
Tìm số tự nhiên $n$ trong khoảng $290$ đến $360$ để phân số $\dfrac{5n+2}{2n+7}$ rút gọn được.
Bài giải:
Bước 1: Tìm ước chung $d$ của tử và mẫu
- Phân số rút gọn được khi tử và mẫu có ước chung $d>1$
- $5.(2n+7)-2.(5n+2)=31$ $\Rightarrow 31\ \vdots\ d$ $\Rightarrow d=31$ (vì $31$ là số nguyên tố)
Bước 2: Tìm $n$
- $(2n+7)\ \vdots\ 31$ $\Rightarrow (2n+7-31)\ \vdots\ 31$ $\Rightarrow 2.(n-12)\ \vdots\ 31$ $\Rightarrow (n-12)\ \vdots\ 31$
- $n=31k+12$, $290<n<360$ $\Rightarrow k\in\{9;10;11\}$
- Thử lại: $2n+7=31.(2k+1)$, $5n+2=31.(5k+2)$ cùng chia hết cho $31$
Vậy $n\in\{291;322;353\}$.

### 1.2. Tìm các số khi biết ước chung lớn nhất

##TC
$\text{ƯCLN}(a,b)=d$ $\Rightarrow a=d.m$, $b=d.n$ với $\text{ƯCLN}(m,n)=1$. Khi đó $\text{BCNN}(a,b)=d.m.n$.
Cách dùng: thay $a=d.m$, $b=d.n$ vào điều kiện còn lại để tìm $m+n$ hoặc $m.n$; liệt kê các cặp $m$, $n$ nguyên tố cùng nhau.

##VD
Tìm hai số tự nhiên $a$, $b$ thoả mãn $a+b=128$ và $\text{ƯCLN}(a;b)=16$.
Bài giải:
Bước 1: Đặt $a=16m$, $b=16n$
- $\text{ƯCLN}(a,b)=16$ $\Rightarrow a=16m$, $b=16n$ với $m,n\in\mathbb{N}^*$, $\text{ƯCLN}(m,n)=1$
Bước 2: Tìm $m$, $n$
- $a+b=128$ $\Rightarrow 16.(m+n)=128$ $\Rightarrow m+n=8$
- $\text{ƯCLN}(m,n)=1$ $\Rightarrow (m;n)\in\{(1;7);(3;5);(5;3);(7;1)\}$
Vậy $(a;b)\in\{(16;112);(48;80);(80;48);(112;16)\}$.

##VD
Tìm các số tự nhiên $a$, $b$ khác 0 thỏa mãn: $a.b=540$ và $\text{ƯCLN}(a,b)=6$.
Bài giải:
Bước 1: Đặt $a=6m$, $b=6n$
- $\text{ƯCLN}(a,b)=6$ $\Rightarrow a=6m$, $b=6n$ với $m,n\in\mathbb{N}^*$, $\text{ƯCLN}(m,n)=1$
Bước 2: Tìm $m$, $n$
- $a.b=540$ $\Rightarrow 36.m.n=540$ $\Rightarrow m.n=15$
- $\text{ƯCLN}(m,n)=1$ $\Rightarrow (m;n)\in\{(1;15);(3;5);(5;3);(15;1)\}$
Vậy $(a;b)\in\{(6;90);(18;30);(30;18);(90;6)\}$.

##VD
Tìm $a,b\in\mathbb{N}^*$ sao cho: $\text{ƯCLN}(a,b)=15$ và $\text{BCNN}(a,b)=1260$
Bài giải:
Bước 1: Đặt $a=15m$, $b=15n$
- $\text{ƯCLN}(a,b)=15$ $\Rightarrow a=15m$, $b=15n$ với $m,n\in\mathbb{N}^*$, $\text{ƯCLN}(m,n)=1$
Bước 2: Tìm $m$, $n$
- $\text{BCNN}(a,b)=15.m.n=1260$ $\Rightarrow m.n=84=2^2.3.7$
- $\text{ƯCLN}(m,n)=1$ $\Rightarrow (m;n)\in\{(1;84);(3;28);(4;21);(7;12)\}$ và các cặp đổi chỗ
Vậy $(a;b)\in\{(15;1260);(45;420);(60;315);(105;180)\}$ và bốn cặp đổi chỗ $a$ cho $b$.

##VD
Tìm tất cả các bộ ba số tự nhiên $a,b,c$ thỏa mãn: $0<a\le b\le c$ và $a+b+c+\text{ƯCLN}(a,b,c)=8$.
Bài giải:
Bước 1: Tìm $d=\text{ƯCLN}(a,b,c)$
- $a=d.x$, $b=d.y$, $c=d.z$ với $x,y,z\in\mathbb{N}^*$ $\Rightarrow d.(x+y+z+1)=8$
- $x+y+z+1\ge4$ $\Rightarrow d\le2$ $\Rightarrow d=1$ hoặc $d=2$
Bước 2: Xét từng giá trị của $d$
- $d=2$: $x+y+z=3$ $\Rightarrow x=y=z=1$ $\Rightarrow (a;b;c)=(2;2;2)$
- $d=1$: $a+b+c=7$ $\Rightarrow (a;b;c)\in\{(1;1;5);(1;2;4);(1;3;3);(2;2;3)\}$, các bộ này đều có ƯCLN bằng $1$
Vậy $(a;b;c)\in\{(1;1;5);(1;2;4);(1;3;3);(2;2;3);(2;2;2)\}$.

### 1.3. Phép chia có dư đưa về ước chung, bội chung

##TC
$a$ chia $b$ dư $r$ $\Rightarrow (a-r)\ \vdots\ b$ và $b>r$.
Cách dùng: bớt số dư để được các số chia hết. Tìm số chia thì đưa về ước chung; tìm số bị chia thì đưa về bội chung.

##VD
Tìm số tự nhiên $a$, biết rằng khi chia $566$ cho $a$ thì dư $34$, khi chia $519$ cho $a$ thì dư $25$ còn khi chia $475$ cho $a$ thì được dư là $19$.
Bài giải:
Bước 1: $a$ là ước chung của $532$, $494$, $456$
- $566-34=532$, $519-25=494$, $475-19=456$ cùng chia hết cho $a$
- Số chia lớn hơn số dư $\Rightarrow a>34$
Bước 2: Tìm $a$
- $532=2^2.7.19$, $494=2.13.19$, $456=2^3.3.19$ $\Rightarrow \text{ƯCLN}(532,494,456)=2.19=38$
- $a\in\text{Ư}(38)=\{1;2;19;38\}$, $a>34$ $\Rightarrow a=38$
Vậy $a=38$.

##VD
Trong buổi lễ sơ kết học kì I của trường A, số phần thưởng của học sinh khối lớp 6 là số tự nhiên nhỏ nhất thỏa mãn khi chia cho 3 thì dư 2, khi chia cho 5 thì dư 3, khi chia cho 7 dư 4. Tính số phần thưởng của học sinh khối lớp 6?
Bài giải:
Gọi số phần thưởng là $n$.
Bước 1: $2n-1$ chia hết cho $3$, $5$, $7$
- $n=3k+2$ $\Rightarrow 2n-1=6k+3$ chia hết cho $3$
- $n=5m+3$ $\Rightarrow 2n-1=10m+5$ chia hết cho $5$
- $n=7t+4$ $\Rightarrow 2n-1=14t+7$ chia hết cho $7$
Bước 2: Tìm $n$ nhỏ nhất
- $2n-1\in\text{BC}(3,5,7)$, $\text{BCNN}(3,5,7)=105$
- $n$ nhỏ nhất, $2n-1>0$ $\Rightarrow 2n-1=105$ $\Rightarrow n=53$
Vậy khối lớp 6 có $53$ phần thưởng.

# PHẦN 2. CHIA HẾT. SỐ CHÍNH PHƯƠNG

### 2.1. Nhóm số hạng để có thừa số chung

##TC
Tổng các luỹ thừa liên tiếp: nhóm các số hạng sao cho mỗi nhóm bằng số chia nhân với một luỹ thừa.
Cách dùng: tính $1+3$, $1+3+3^2$… đến khi gặp số chia; đếm số số hạng để chia vừa đủ nhóm.

##VD
Chứng minh rằng: $A=1+3+3^2+3^3+\dots+3^{119}$ chia hết cho 13.
Bài giải:
Bước 1: Chia nhóm
- $A$ có $120$ số hạng; $1+3+3^2=13$ $\Rightarrow$ nhóm $3$ số hạng liên tiếp, được $40$ nhóm
Bước 2: Đặt thừa số chung
- $A=(1+3+3^2)+3^3.(1+3+3^2)+\dots+3^{117}.(1+3+3^2)$
- $A=13.(1+3^3+\dots+3^{117})$
Vậy $A\ \vdots\ 13$.

### 2.2. Ghép, tách để dùng tính chất chia hết của tổng

##TC
$a\ \vdots\ m$, $b\ \vdots\ m$ $\Rightarrow (a+b)\ \vdots\ m$, $(a-b)\ \vdots\ m$, $k.a\ \vdots\ m$.
Cách dùng: cộng (hoặc trừ) biểu thức đã cho với biểu thức cần chứng minh, có nhân thêm hệ số, sao cho mọi hệ số của kết quả đều là bội của số chia.

##VD
Cho $5m+3n$ chia hết cho 11 (với $m,n\in\mathbb{N}$). Chứng minh rằng $7m+2n$ chia hết cho 11.
Bài giải:
Bước 1: Ghép hai biểu thức
- $3.(5m+3n)+(7m+2n)=22m+11n=11.(2m+n)$
Bước 2: $(7m+2n)\ \vdots\ 11$
- $(5m+3n)\ \vdots\ 11$ $\Rightarrow 3.(5m+3n)\ \vdots\ 11$
- $7m+2n=11.(2m+n)-3.(5m+3n)$ $\Rightarrow (7m+2n)\ \vdots\ 11$
Vậy $7m+2n$ chia hết cho $11$.

##VD
Chứng minh rằng nếu $\overline{abc}\ \vdots\ 7$ thì $(9a+3b+c)\ \vdots\ 7$.
Bài giải:
Bước 1: Tách $\overline{abc}$
- $\overline{abc}=100a+10b+c=7.(13a+b)+(9a+3b+c)$
Bước 2: $(9a+3b+c)\ \vdots\ 7$
- $\overline{abc}\ \vdots\ 7$, $7.(13a+b)\ \vdots\ 7$ $\Rightarrow (9a+3b+c)\ \vdots\ 7$
Vậy nếu $\overline{abc}\ \vdots\ 7$ thì $(9a+3b+c)\ \vdots\ 7$.

### 2.3. Số chính phương và số dư

##TC
Số chính phương chia cho $4$ chỉ dư $0$ hoặc $1$: $(2k)^2=4k^2$, $(2k+1)^2=4k.(k+1)+1$.
Số chính phương chia cho $3$ chỉ dư $0$ hoặc $1$.
Cách dùng: chỉ ra số đã cho chia $4$ dư $2$ hoặc $3$ (hoặc chia $3$ dư $2$) thì số đó không là số chính phương.

##VD
Chứng minh rằng các số sau không thể là số chính phương:
$2.2^n-9$ $(n\in\mathbb{N})$
Bài giải:
Bước 1: $n\le2$
- $2.2^n-9=2^{n+1}-9\le8-9<0$, không là số chính phương
Bước 2: $n\ge3$
- $2^{n+1}-9=4.(2^{n-1}-3)+3$ chia $4$ dư $3$
- Số chính phương chia $4$ chỉ dư $0$ hoặc $1$
Vậy $2.2^n-9$ không thể là số chính phương.

# PHẦN 3. SỐ NGUYÊN TỐ

### 3.1. Xét số dư khi chia cho 3

##TC
Số nguyên tố lớn hơn $3$ không chia hết cho $3$ nên có dạng $3k+1$ hoặc $3k+2$.
Số lớn hơn $3$ mà chia hết cho $3$ là hợp số.
Cách dùng: thử $p=2$, $p=3$; với $p>3$ xét hai dạng, chỉ ra một số trong đề chia hết cho $3$.

##VD
Tìm số nguyên tố $p$ sao cho $p+4$ và $p+8$ là các số nguyên tố.
Bài giải:
Bước 1: Thử $p=2$, $p=3$
- $p=2$: $p+4=6$ là hợp số (loại)
- $p=3$: $p+4=7$, $p+8=11$ là các số nguyên tố (nhận)
Bước 2: $p>3$
- $p=3k+1$ $\Rightarrow p+8=3k+9$ chia hết cho $3$ và lớn hơn $3$, là hợp số (loại)
- $p=3k+2$ $\Rightarrow p+4=3k+6$ chia hết cho $3$ và lớn hơn $3$, là hợp số (loại)
Vậy $p=3$.

##VD
Cho $p$ là số nguyên tố lớn hơn 3. Chứng minh rằng nếu $2p+1$ là số nguyên tố thì $4p+1$ là hợp số.
Bài giải:
Bước 1: $p=3k+2$
- $p>3$ là số nguyên tố $\Rightarrow p=3k+1$ hoặc $p=3k+2$ ($k\in\mathbb{N}^*$)
- $p=3k+1$ $\Rightarrow 2p+1=6k+3$ chia hết cho $3$ và lớn hơn $3$, là hợp số (trái giả thiết)
Bước 2: $4p+1$ là hợp số
- $p=3k+2$ $\Rightarrow 4p+1=12k+9$ chia hết cho $3$ và lớn hơn $3$
Vậy $4p+1$ là hợp số.

### 3.2. Xét tính chẵn lẻ

##TC
$2$ là số nguyên tố chẵn duy nhất; mọi số nguyên tố khác đều lẻ.
Lẻ $\pm$ lẻ $=$ chẵn; chẵn $\pm$ lẻ $=$ lẻ; luỹ thừa của số lẻ là số lẻ.
Cách dùng: xét chẵn lẻ hai vế để chỉ ra một số nguyên tố phải chẵn, tức là bằng $2$.

##VD
Tìm các số nguyên tố $p$, $q$ sao cho: $p^2+705=q$.
Bài giải:
Bước 1: $p=2$
- $p$ lẻ $\Rightarrow p^2+705$ chẵn và lớn hơn $2$ $\Rightarrow q$ là hợp số (loại)
- $p$ chẵn $\Rightarrow p=2$
Bước 2: Tìm $q$
- $q=2^2+705=709$
- $709$ không chia hết cho $2$, $3$, $5$, $7$, $11$, $13$, $17$, $19$, $23$; mà $29^2>709$ $\Rightarrow 709$ là số nguyên tố
Vậy $p=2$, $q=709$.

##VD
Tìm các số nguyên tố $p$, $q$ sao cho: $11p^2+81=q^3$.
Bài giải:
Bước 1: $p=2$
- $p$ lẻ $\Rightarrow 11p^2+81$ chẵn $\Rightarrow q^3$ chẵn $\Rightarrow q=2$
- Khi đó $q^3=8<81$ (loại) $\Rightarrow p=2$
Bước 2: Tìm $q$
- $q^3=11.2^2+81=125=5^3$ $\Rightarrow q=5$
Vậy $p=2$, $q=5$.

##VD
Tìm các số nguyên tố $p$, $q$ sao cho: $8.(2p-1)+3q^3=2.(3p+q^3+25)$.
Bài giải:
Bước 1: Rút gọn đẳng thức
- $16p-8+3q^3=6p+2q^3+50$ $\Rightarrow 10p+q^3=58$
Bước 2: $q=2$
- $q^3=58-10p$ chẵn $\Rightarrow q$ chẵn $\Rightarrow q=2$
- $10p=58-8=50$ $\Rightarrow p=5$ (là số nguyên tố)
Vậy $p=5$, $q=2$.

##VD
Tìm các số tự nhiên $n$ và số nguyên tố $p$ sao cho: $2^n=p^8-254$.
Bài giải:
Bước 1: $p$ lẻ
- $p^8$ lẻ $\Rightarrow p^8-254$ lẻ $\Rightarrow 2^n$ lẻ $\Rightarrow n=0$
- Khi đó $p^8=255$; mà $p\ge3$ nên $p^8\ge3^8=6561$ (loại)
Bước 2: $p=2$
- $2^n=2^8-254=2$ $\Rightarrow n=1$
Vậy $n=1$, $p=2$.

### 3.3. Xét tính chia hết cho một số nguyên tố

##TC
Số nguyên tố $p$ chia hết cho số nguyên tố $q$ thì $p=q$.
$a.b\ \vdots\ p$ với $p$ nguyên tố, $a$ không chia hết cho $p$ $\Rightarrow b\ \vdots\ p$.
Cách dùng: tìm một số nguyên tố là ước của mọi số hạng không chứa ẩn; số nguyên tố cần tìm phải bằng chính số đó.

##VD
Tìm các số nguyên tố $p$, $q$, $r$ sao cho: $34p-51q=28r$.
Bài giải:
Bước 1: $r=17$
- $34p-51q=17.(2p-3q)$ $\Rightarrow 28r\ \vdots\ 17$ $\Rightarrow r\ \vdots\ 17$ $\Rightarrow r=17$
Bước 2: $q=2$
- $17.(2p-3q)=28.17$ $\Rightarrow 2p-3q=28$
- $3q=2p-28$ chẵn $\Rightarrow q$ chẵn $\Rightarrow q=2$
- $2p=28+6=34$ $\Rightarrow p=17$ (là số nguyên tố)
Vậy $p=17$, $q=2$, $r=17$.

##VD
Tìm các số tự nhiên $n$ và số nguyên tố $p$ sao cho: $5^n+35=4p^2$.
Bài giải:
Bước 1: $n=0$
- $1+35=4p^2$ $\Rightarrow p^2=9$ $\Rightarrow p=3$ (nhận)
Bước 2: $n\ge1$
- $5^n\ \vdots\ 5$, $35\ \vdots\ 5$ $\Rightarrow 4p^2\ \vdots\ 5$ $\Rightarrow p\ \vdots\ 5$ $\Rightarrow p=5$
- Khi đó $5^n=4.25-35=65$, không là luỹ thừa của $5$ (loại)
Vậy $n=0$, $p=3$.

##VD
Tìm các số tự nhiên $n$ và số nguyên tố $p$ sao cho: $5.3^n-p^4=-66$.
Bài giải:
Đẳng thức đã cho viết thành $p^4=5.3^n+66$.
Bước 1: $n=0$
- $p^4=71$ (loại, vì $2^4=16$, $3^4=81$)
Bước 2: $n\ge1$
- $5.3^n\ \vdots\ 3$, $66\ \vdots\ 3$ $\Rightarrow p^4\ \vdots\ 3$ $\Rightarrow p\ \vdots\ 3$ $\Rightarrow p=3$
- Khi đó $5.3^n=81-66=15$ $\Rightarrow 3^n=3$ $\Rightarrow n=1$
Vậy $n=1$, $p=3$.

### 3.4. Số nguyên tố viết thành tích

##TC
Số nguyên tố chỉ có hai ước là $1$ và chính nó.
Cách dùng: $p=a.b$ với $a$, $b$ là hai số tự nhiên, $a<b$ $\Rightarrow a=1$ và $b=p$.

##VD
Tìm các số tự nhiên $n$ và số nguyên tố $p$ sao cho: $p=(n-1).(n+5)$.
Bài giải:
Bước 1: $n-1=1$
- $n\le1$: $(n-1).(n+5)\le0$ (loại)
- $n\ge2$: $n-1$ và $n+5$ là hai số tự nhiên khác $0$, $n-1<n+5$; tích của chúng là số nguyên tố $\Rightarrow n-1=1$
Bước 2: Tìm $p$
- $n=2$ $\Rightarrow p=1.7=7$ (là số nguyên tố)
Vậy $n=2$, $p=7$.

# PHẦN 4. TÌM SỐ TỰ NHIÊN, SỐ NGUYÊN THOẢ MÃN ĐẲNG THỨC

### 4.1. Đẳng thức chứa luỹ thừa

##TC
$a^0=1$. Với $n\ge1$: $2^n$ là số chẵn, $3^n$ chia hết cho $3$.
Cách dùng: xét chẵn lẻ (hoặc chia hết cho $3$) của hai vế để chỉ ra một số mũ phải bằng $0$.

##VD
Tìm các số tự nhiên $x$, $y$ biết: $2^x+3^y=82$.
Bài giải:
Bước 1: $x=0$
- $3^y$ lẻ, $82$ chẵn $\Rightarrow 2^x=82-3^y$ lẻ $\Rightarrow x=0$
Bước 2: Tìm $y$
- $3^y=82-1=81=3^4$ $\Rightarrow y=4$
Vậy $x=0$, $y=4$.

##VD
Tìm các số tự nhiên $x$, $y$ biết rằng: $2^y.(2^y+1).(2^y+2)-3^x=719$
Bài giải:
Bước 1: $x=0$
- $2^y$, $2^y+1$, $2^y+2$ là ba số tự nhiên liên tiếp $\Rightarrow$ tích của chúng chia hết cho $3$
- $719$ không chia hết cho $3$ $\Rightarrow 3^x$ không chia hết cho $3$ $\Rightarrow x=0$
Bước 2: Tìm $y$
- $2^y.(2^y+1).(2^y+2)=719+1=720=8.9.10$ $\Rightarrow 2^y=8$ $\Rightarrow y=3$
Vậy $x=0$, $y=3$.

### 4.2. Đưa về tích hai số nguyên bằng một số

##TC
Cách dùng: nhóm các số hạng để viết đẳng thức thành $(\dots).(\dots)=k$ với $k$ là một số nguyên; mỗi thừa số là một ước của $k$, xét từng trường hợp.

##VD
Tìm các số nguyên $x$, $y$ biết: $3xy+2x-3y-1=0$.
Bài giải:
Bước 1: Đưa về tích
- $3xy+2x-3y-1=x.(3y+2)-(3y+2)+1=(x-1).(3y+2)+1$
- $(x-1).(3y+2)+1=0$ $\Rightarrow (x-1).(3y+2)=-1$
Bước 2: Xét các trường hợp
- $x-1=1$, $3y+2=-1$ $\Rightarrow x=2$, $y=-1$ (nhận)
- $x-1=-1$, $3y+2=1$ $\Rightarrow 3y=-1$ (loại, vì $y$ là số nguyên)
Vậy $x=2$, $y=-1$.

### 4.3. Tổng các số không âm

##TC
Luỹ thừa bậc chẵn của một số nguyên luôn lớn hơn hoặc bằng $0$.
Cách dùng: tổng các số không âm bằng một số nhỏ thì mỗi số hạng chỉ nhận được vài giá trị; xét từng trường hợp.

##VD
Tìm các số nguyên $x$, $y$ biết: $(x+1)^4+(y-1)^2=2$.
Bài giải:
Bước 1: Tìm $(x+1)^4$
- $(y-1)^2\ge0$ $\Rightarrow (x+1)^4\le2$ $\Rightarrow (x+1)^4=0$ hoặc $(x+1)^4=1$
- $(x+1)^4=0$ $\Rightarrow (y-1)^2=2$ (loại, vì $2$ không là số chính phương)
Bước 2: $(x+1)^4=1$, $(y-1)^2=1$
- $x+1=1$ hoặc $x+1=-1$ $\Rightarrow x=0$ hoặc $x=-2$
- $y-1=1$ hoặc $y-1=-1$ $\Rightarrow y=2$ hoặc $y=0$
Vậy $(x;y)\in\{(0;0);(0;2);(-2;0);(-2;2)\}$.

### 4.4. Tổng của nhiều số nguyên

##TC
Dãy số cách đều: số số hạng $=$ (số cuối $-$ số đầu) $:$ khoảng cách $+\,1$; tổng $=$ (số đầu $+$ số cuối) $.$ số số hạng $:2$.
Cách dùng: gom các số hạng giống nhau; hoặc chia các số hạng thành những nhóm đã biết dấu của tổng.

##VD
Tìm $x$ biết: $(x+1)+(x+3)+(x+5)+\dots+(x+99)=0$
Bài giải:
Bước 1: Gom các số hạng
- Vế trái có $(99-1):2+1=50$ số hạng $\Rightarrow$ vế trái bằng $50x+(1+3+\dots+99)$
- $1+3+\dots+99=(1+99).50:2=2500$
Bước 2: Tìm $x$
- $50x+2500=0$ $\Rightarrow 50x=-2500$ $\Rightarrow x=-50$
Vậy $x=-50$.

##VD
Cho 31 số nguyên trong đó tổng của 5 số bất kỳ là một số dương. Chứng minh rằng tổng của 31 số đó là số dương.
Bài giải:
Bước 1: Có một số dương
- Nếu cả $31$ số đều không dương thì tổng của $5$ số bất kì không dương (trái giả thiết) $\Rightarrow$ có một số $a>0$
Bước 2: Chia nhóm
- $30$ số còn lại chia thành $6$ nhóm, mỗi nhóm $5$ số; tổng mỗi nhóm là số dương
- Tổng của $31$ số bằng $a$ cộng tổng của $6$ nhóm, là số dương
Vậy tổng của $31$ số đó là số dương.
