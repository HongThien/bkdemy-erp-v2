# PHẦN 1. ƯỚC CHUNG LỚN NHẤT. BỘI CHUNG NHỎ NHẤT

### 1.1. Chứng minh hai số nguyên tố cùng nhau, phân số tối giản

##TC
Hai số nguyên tố cùng nhau khi ƯCLN của chúng bằng $1$. Phân số tối giản khi tử và mẫu nguyên tố cùng nhau.
$a\ \vdots\ d$, $b\ \vdots\ d$ $\Rightarrow (m.a-n.b)\ \vdots\ d$.
Cách dùng: gọi $d$ là ƯCLN của hai số; nhân mỗi số với một hệ số rồi trừ cho mất chữ, còn lại một số cụ thể chia hết cho $d$.
Số còn lại lớn hơn $1$ thì $d$ là một ước của số đó; loại các ước khác $1$ bằng tính chẵn lẻ hoặc bằng giả thiết.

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

##VD
Chứng minh hai số sau nguyên tố cùng nhau: $2n+1$ và $6n+5$ ($n\in\mathbb{N}$).
Bài giải:
Bước 1: $2\ \vdots\ d$
- Gọi $d=\text{ƯCLN}(2n+1,6n+5)$ $\Rightarrow (2n+1)\ \vdots\ d$, $(6n+5)\ \vdots\ d$
- $(6n+5)-3.(2n+1)=2$ $\Rightarrow 2\ \vdots\ d$ $\Rightarrow d=1$ hoặc $d=2$
Bước 2: $d=1$
- $2n+1$ là số lẻ, $(2n+1)\ \vdots\ d$ $\Rightarrow d$ là số lẻ $\Rightarrow d=1$
Vậy $2n+1$ và $6n+5$ là hai số nguyên tố cùng nhau.

##VD
Cho $a$ và $b$ là hai số nguyên tố cùng nhau. Chứng minh hai số $11a+2b$ và $18a+5b$ hoặc là số nguyên tố cùng nhau hoặc có một ước chung là 19.
Bài giải:
Bước 1: $19a\ \vdots\ d$, $19b\ \vdots\ d$
- Gọi $d=\text{ƯCLN}(11a+2b,18a+5b)$
- $5.(11a+2b)-2.(18a+5b)=19a$ $\Rightarrow 19a\ \vdots\ d$
- $11.(18a+5b)-18.(11a+2b)=19b$ $\Rightarrow 19b\ \vdots\ d$
Bước 2: $d=1$ hoặc $d=19$
- $d$ là ước chung của $19a$ và $19b$; mà $\text{ƯCLN}(a,b)=1$ nên $\text{ƯCLN}(19a,19b)=19$ $\Rightarrow 19\ \vdots\ d$
- $19$ là số nguyên tố $\Rightarrow d=1$ hoặc $d=19$
Vậy hai số $11a+2b$ và $18a+5b$ hoặc nguyên tố cùng nhau, hoặc có một ước chung là $19$.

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

##VD
Tìm các số tự nhiên $a$ và $b$ biết $\text{BCNN}(a,b)+\text{ƯCLN}(a,b)=15$.
Bài giải:
Bước 1: Đặt $a=d.m$, $b=d.n$
- Gọi $d=\text{ƯCLN}(a,b)$ $\Rightarrow a=d.m$, $b=d.n$ với $m,n\in\mathbb{N}^*$, $\text{ƯCLN}(m,n)=1$
- $\text{BCNN}(a,b)=d.m.n$ $\Rightarrow d.m.n+d=15$ $\Rightarrow d.(m.n+1)=15$
Bước 2: Xét từng giá trị của $d$
- $m.n+1\ge2$ $\Rightarrow d\in\{1;3;5\}$
- $d=1$: $m.n=14$ $\Rightarrow (m;n)$ là $(1;14)$ hoặc $(2;7)$ $\Rightarrow (a;b)$ là $(1;14)$ hoặc $(2;7)$
- $d=3$: $m.n=4$, $\text{ƯCLN}(m,n)=1$ $\Rightarrow (m;n)=(1;4)$ $\Rightarrow (a;b)=(3;12)$
- $d=5$: $m.n=2$ $\Rightarrow (m;n)=(1;2)$ $\Rightarrow (a;b)=(5;10)$
Vậy $(a;b)\in\{(1;14);(2;7);(3;12);(5;10)\}$ và bốn cặp đổi chỗ $a$ cho $b$.

### 1.3. Phép chia có dư đưa về ước chung, bội chung

##TC
$a$ chia $b$ dư $r$ $\Rightarrow (a-r)\ \vdots\ b$ và $b>r$.
Cách dùng: bớt số dư để được các số chia hết. Tìm số chia thì đưa về ước chung; tìm số bị chia thì đưa về bội chung.
Các số dư khác nhau: tìm một số cộng thêm vào số bị chia (hoặc nhân lên rồi bớt đi) để được số chia hết cho mọi số chia.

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

##VD
Tìm số tự nhiên $a$ nhỏ nhất thỏa mãn: $a$ chia cho $4$ dư $3$; $a$ chia cho $17$ dư $9$; $a$ chia cho $19$ dư $13$.
Bài giải:
Bước 1: $a+25$ chia hết cho $4$, $17$, $19$
- $a=4q+3$ $\Rightarrow a+25=4q+28$ chia hết cho $4$
- $a=17s+9$ $\Rightarrow a+25=17s+34$ chia hết cho $17$
- $a=19r+13$ $\Rightarrow a+25=19r+38$ chia hết cho $19$
Bước 2: Tìm $a$ nhỏ nhất
- $a+25\in\text{BC}(4,17,19)$, $\text{BCNN}(4,17,19)=4.17.19=1292$
- $a$ nhỏ nhất, $a+25>0$ $\Rightarrow a+25=1292$ $\Rightarrow a=1267$
Vậy $a=1267$.

# PHẦN 2. CHIA HẾT. SỐ CHÍNH PHƯƠNG

### 2.1. Nhóm số hạng để có thừa số chung

##TC
Tổng các luỹ thừa liên tiếp: nhóm các số hạng sao cho mỗi nhóm bằng số chia nhân với một luỹ thừa.
Cách dùng: tính $1+3$, $1+3+3^2$… đến khi gặp số chia; đếm số số hạng để chia vừa đủ nhóm.
Số mũ cách đều ($1;3;5;\dots$) vẫn nhóm như vậy. Số số hạng không chia vừa đủ nhóm thì để riêng các số hạng đầu; phần để riêng cho biết số dư.

##VD
Chứng minh rằng: $A=1+3+3^2+3^3+\dots+3^{119}$ chia hết cho 13.
Bài giải:
Bước 1: Chia nhóm
- $A$ có $120$ số hạng; $1+3+3^2=13$ $\Rightarrow$ nhóm $3$ số hạng liên tiếp, được $40$ nhóm
Bước 2: Đặt thừa số chung
- $A=(1+3+3^2)+3^3.(1+3+3^2)+\dots+3^{117}.(1+3+3^2)$
- $A=13.(1+3^3+\dots+3^{117})$
Vậy $A\ \vdots\ 13$.

##VD
Cho $A=3+3^3+3^5+\ldots+3^{123}+3^{125}$. Chứng minh rằng: $A$ chia hết cho $91$; $A$ không chia hết cho $10$.
Bài giải:
Bước 1: $A\ \vdots\ 91$
- Số mũ $1;3;5;\dots;125$ cách đều $2$ đơn vị $\Rightarrow A$ có $(125-1):2+1=63$ số hạng
- $3+3^3+3^5=273=3.91$ $\Rightarrow$ nhóm $3$ số hạng liên tiếp, được $21$ nhóm
- $A=(3+3^3+3^5)+3^6.(3+3^3+3^5)+\dots+3^{120}.(3+3^3+3^5)$
- $A=273.(1+3^6+\dots+3^{120})$ $\Rightarrow A\ \vdots\ 91$
Bước 2: $A$ không chia hết cho $10$
- $A$ là tổng của $63$ số lẻ $\Rightarrow A$ là số lẻ
- Số chia hết cho $10$ là số chẵn $\Rightarrow A$ không chia hết cho $10$
Vậy $A$ chia hết cho $91$ và $A$ không chia hết cho $10$.

##VD
Cho $A=2+2^2+2^3+2^4+\ldots+2^{101}$. Tìm số dư của $A$ khi chia cho $7$.
Bài giải:
Bước 1: Chia nhóm
- $1+2+2^2=7$ $\Rightarrow$ nhóm $3$ số hạng liên tiếp
- $A$ có $101$ số hạng, $101=3.33+2$ $\Rightarrow$ để riêng $2$ số hạng đầu, còn lại $33$ nhóm
Bước 2: Tìm số dư
- $A=(2+2^2)+2^3.(1+2+2^2)+2^6.(1+2+2^2)+\dots+2^{99}.(1+2+2^2)$
- $A=6+7.(2^3+2^6+\dots+2^{99})$, mà $6<7$
Vậy $A$ chia cho $7$ dư $6$.

### 2.2. Ghép, tách để dùng tính chất chia hết của tổng

##TC
$a\ \vdots\ m$, $b\ \vdots\ m$ $\Rightarrow (a+b)\ \vdots\ m$, $(a-b)\ \vdots\ m$, $k.a\ \vdots\ m$.
Cách dùng: cộng (hoặc trừ) biểu thức đã cho với biểu thức cần chứng minh, có nhân thêm hệ số, sao cho mọi hệ số của kết quả đều là bội của số chia.
Cần chứng minh từng chữ chia hết: nhân hai biểu thức đã cho với hệ số thích hợp rồi trừ cho mất chữ kia.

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

##VD
Chứng minh rằng: với mọi số tự nhiên $a$, $b$ nếu $5a+3b$ và $13a+8b$ cùng chia hết cho $2021$ thì $a$ và $b$ cũng chia hết cho $2021$.
Bài giải:
Bước 1: $a\ \vdots\ 2021$
- $8.(5a+3b)-3.(13a+8b)=40a+24b-39a-24b=a$ $\Rightarrow a\ \vdots\ 2021$
Bước 2: $b\ \vdots\ 2021$
- $5.(13a+8b)-13.(5a+3b)=65a+40b-65a-39b=b$ $\Rightarrow b\ \vdots\ 2021$
Vậy $a$ và $b$ cùng chia hết cho $2021$.

### 2.3. Tích các số tự nhiên liên tiếp

##TC
Trong hai số tự nhiên liên tiếp có một số chia hết cho $2$; trong ba số tự nhiên liên tiếp có một số chia hết cho $3$.
$a\ \vdots\ m$, $a\ \vdots\ n$, $\text{ƯCLN}(m,n)=1$ $\Rightarrow a\ \vdots\ m.n$.
Cách dùng: tách số chia thành tích hai số nguyên tố cùng nhau rồi chứng minh chia hết cho từng số. Tổng các tích liên tiếp thì nhóm hai số hạng có thừa số chung.

##VD
Cho $p$ là số nguyên tố lớn hơn 3. Chứng minh: $(p-1).(p+1)$ chia hết cho 24.
Bài giải:
Bước 1: $(p-1).(p+1)\ \vdots\ 8$
- $p>3$ là số nguyên tố $\Rightarrow p$ lẻ $\Rightarrow p-1$, $p+1$ là hai số chẵn liên tiếp
- Trong hai số chẵn liên tiếp có một số chia hết cho $4$ $\Rightarrow (p-1).(p+1)\ \vdots\ 2.4$
Bước 2: $(p-1).(p+1)\ \vdots\ 3$
- $p-1$, $p$, $p+1$ là ba số tự nhiên liên tiếp nên có một số chia hết cho $3$
- $p$ không chia hết cho $3$ $\Rightarrow (p-1).(p+1)\ \vdots\ 3$
- $\text{ƯCLN}(8,3)=1$ $\Rightarrow (p-1).(p+1)\ \vdots\ 8.3$
Vậy $(p-1).(p+1)$ chia hết cho $24$.

##VD
Cho $S=1.2+2.3+3.4+\dots+2025.2026$. Chứng minh $S+2$ chia hết cho 4.
Bài giải:
Bước 1: Nhóm hai số hạng liên tiếp
- $S$ có $2025$ số hạng $\Rightarrow$ được $1012$ nhóm, còn lại số hạng $2025.2026$
- $1.2+2.3=2.(1+3)$; $3.4+4.5=4.(3+5)$; $\dots$; $2023.2024+2024.2025=2024.(2023+2025)$
- Mỗi nhóm là tích của một số chẵn với tổng hai số lẻ (cũng là số chẵn) nên chia hết cho $4$
Bước 2: Phần còn lại
- $2025.2026+2=2024.2026+2026+2=2024.2026+2028$
- $2024=4.506$, $2028=4.507$ $\Rightarrow (2025.2026+2)\ \vdots\ 4$
Vậy $S+2$ chia hết cho $4$.

### 2.4. Tìm số để biểu thức này chia hết cho biểu thức kia

##TC
$A\ \vdots\ B$, $k.B\ \vdots\ B$ $\Rightarrow (A-k.B)\ \vdots\ B$.
Trong tập số nguyên, ước của một số gồm cả ước âm: $\text{Ư}(5)=\{-5;-1;1;5\}$.
Phân số có giá trị là số nguyên khi tử chia hết cho mẫu.
Cách dùng: tách biểu thức bị chia thành bội của biểu thức chia cộng một số; biểu thức chia là ước của số đó. Hệ số không chia hết thì nhân biểu thức bị chia với một số trước, tìm xong phải thử lại.

##VD
Tìm số tự nhiên $x$ sao cho: $(3x+2)\ \vdots\ (x-3)$
Bài giải:
Bước 1: $11\ \vdots\ (x-3)$
- $3x+2=3.(x-3)+11$, mà $3.(x-3)\ \vdots\ (x-3)$ $\Rightarrow 11\ \vdots\ (x-3)$
Bước 2: Tìm $x$
- $x-3\in\text{Ư}(11)=\{-11;-1;1;11\}$ $\Rightarrow x\in\{-8;2;4;14\}$
- $x$ là số tự nhiên nên loại $x=-8$
Vậy $x\in\{2;4;14\}$.

##VD
Tìm số nguyên $x$, biết: $(3x+4)\ \vdots\ (2x+1)$
Bài giải:
Bước 1: $5\ \vdots\ (2x+1)$
- $(3x+4)\ \vdots\ (2x+1)$ $\Rightarrow 2.(3x+4)\ \vdots\ (2x+1)$
- $2.(3x+4)=6x+8=3.(2x+1)+5$ $\Rightarrow 5\ \vdots\ (2x+1)$
Bước 2: Tìm $x$ và thử lại
- $2x+1\in\text{Ư}(5)=\{-5;-1;1;5\}$ $\Rightarrow x\in\{-3;-1;0;2\}$
- Thử lại: $(-5)\ \vdots\ (-5)$; $1\ \vdots\ (-1)$; $4\ \vdots\ 1$; $10\ \vdots\ 5$ (đều nhận)
Vậy $x\in\{-3;-1;0;2\}$.

##VD
Tìm số nguyên $n$ để phân số $\dfrac{4n+5}{2n-1}$ có giá trị là một số nguyên.
Bài giải:
Bước 1: $7\ \vdots\ (2n-1)$
- Phân số có giá trị là số nguyên khi $(4n+5)\ \vdots\ (2n-1)$
- $4n+5=2.(2n-1)+7$ $\Rightarrow 7\ \vdots\ (2n-1)$
Bước 2: Tìm $n$
- $2n-1\in\text{Ư}(7)=\{-7;-1;1;7\}$ $\Rightarrow 2n\in\{-6;0;2;8\}$
Vậy $n\in\{-3;0;1;4\}$.

##VD
Tìm số nguyên $n$ sao cho: $(n^2+3)\ \vdots\ (n-1)$
Bài giải:
Bước 1: $4\ \vdots\ (n-1)$
- $n^2+3=n.(n-1)+n+3=n.(n-1)+(n-1)+4$
- $n.(n-1)\ \vdots\ (n-1)$, $(n-1)\ \vdots\ (n-1)$ $\Rightarrow 4\ \vdots\ (n-1)$
Bước 2: Tìm $n$
- $n-1\in\text{Ư}(4)=\{-4;-2;-1;1;2;4\}$
Vậy $n\in\{-3;-1;0;2;3;5\}$.

### 2.5. Số chính phương và số dư

##TC
Số chính phương chia cho $4$ chỉ dư $0$ hoặc $1$: $(2k)^2=4k^2$, $(2k+1)^2=4k.(k+1)+1$.
Số chính phương chia cho $3$ chỉ dư $0$ hoặc $1$.
Số chính phương chia hết cho số nguyên tố $p$ thì chia hết cho $p^2$.
Cách dùng: chỉ ra số đã cho chia $4$ dư $2$ hoặc $3$ (hoặc chia $3$ dư $2$) thì số đó không là số chính phương.
Hoặc chỉ ra số đã cho chia hết cho số nguyên tố $p$ mà không chia hết cho $p^2$.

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

##VD
Cho $M=5+5^2+5^3+\dots+5^{80}$.
a) Chứng minh $M$ chia hết cho 6.
b) Chứng minh $M$ không là số chính phương.
Bài giải:
Bước 1: $M\ \vdots\ 6$
- $M$ có $80$ số hạng; $5+5^2=30=6.5$ $\Rightarrow$ nhóm $2$ số hạng liên tiếp, được $40$ nhóm
- $M=5.(1+5)+5^3.(1+5)+\dots+5^{79}.(1+5)=6.(5+5^3+\dots+5^{79})$
Bước 2: $M$ không là số chính phương
- Mọi số hạng của $M$ chia hết cho $5$ $\Rightarrow M\ \vdots\ 5$
- $M=5+5^2.(1+5+\dots+5^{78})$ $\Rightarrow M$ chia cho $25$ dư $5$
- Số chính phương chia hết cho $5$ thì chia hết cho $25$; mà $M$ không chia hết cho $25$
Vậy $M$ chia hết cho $6$ và $M$ không là số chính phương.

### 2.6. Tìm số để biểu thức là số chính phương

##TC
Số chính phương là bình phương của một số tự nhiên: $0;1;4;9;16;25;\dots$
Cách dùng: giới hạn biểu thức trong một khoảng rồi liệt kê các số chính phương trong khoảng đó. Hoặc đặt biểu thức bằng $k^2$ rồi đưa về tích hai số bằng một số.

##VD
Tìm số tự nhiên $n$ có hai chữ số biết rằng $2n+1$ và $3n+1$ đều là các số chính phương.
Bài giải:
Bước 1: Các giá trị của $2n+1$
- $10\le n\le99$ $\Rightarrow 21\le2n+1\le199$
- $2n+1$ là số chính phương lẻ $\Rightarrow 2n+1\in\{25;49;81;121;169\}$ $\Rightarrow n\in\{12;24;40;60;84\}$
Bước 2: Chọn $n$ để $3n+1$ là số chính phương
- $3n+1$ lần lượt bằng $37$; $73$; $121$; $181$; $253$
- Chỉ có $121=11^2$ là số chính phương $\Rightarrow n=40$
Vậy $n=40$.

##VD
Tìm số nguyên $n$ sao cho $n^2+7$ là số chính phương.
Bài giải:
Bước 1: Đưa về tích
- $n^2+7=k^2$ với $k\in\mathbb{N}$ $\Rightarrow k^2-n^2=7$
- $(k-n).(k+n)=k^2+k.n-n.k-n^2=k^2-n^2$ $\Rightarrow (k-n).(k+n)=7$
Bước 2: Xét các trường hợp
- Tích hai số bằng $7>0$, tổng hai số bằng $2k\ge0$ $\Rightarrow$ hai số cùng dương
- $k-n=1$, $k+n=7$ $\Rightarrow k=4$, $n=3$
- $k-n=7$, $k+n=1$ $\Rightarrow k=4$, $n=-3$
Vậy $n=3$ hoặc $n=-3$.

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

### 3.2. Xét số dư khi chia cho 5

##TC
Số nguyên tố lớn hơn $5$ không chia hết cho $5$ nên có dạng $5k+1$, $5k+2$, $5k+3$ hoặc $5k+4$.
Số lớn hơn $5$ mà chia hết cho $5$ là hợp số.
Cách dùng: đề có từ bốn biểu thức trở lên thì xét số dư khi chia cho $5$. Thử các số nhỏ trước; với các số còn lại, ở mỗi dạng chỉ ra một biểu thức chia hết cho $5$.

##VD
Tìm số nguyên tố $p$ sao cho: $p+2$, $p+6$, $p+14$, $p+18$ đều là số nguyên tố.
Bài giải:
Bước 1: Thử $p=2$, $p=3$, $p=5$
- $p=2$: $p+2=4$ là hợp số (loại)
- $p=3$: $p+6=9$ là hợp số (loại)
- $p=5$: $7$, $11$, $19$, $23$ là các số nguyên tố (nhận)
Bước 2: $p>5$
- $p=5k+1$ $\Rightarrow p+14=5k+15$ chia hết cho $5$ và lớn hơn $5$, là hợp số (loại)
- $p=5k+2$ $\Rightarrow p+18=5k+20$ chia hết cho $5$ và lớn hơn $5$, là hợp số (loại)
- $p=5k+3$ $\Rightarrow p+2=5k+5$ chia hết cho $5$ và lớn hơn $5$, là hợp số (loại)
- $p=5k+4$ $\Rightarrow p+6=5k+10$ chia hết cho $5$ và lớn hơn $5$, là hợp số (loại)
Vậy $p=5$.

##VD
Tìm tất cả các số tự nhiên $n$ sao cho $n+1$; $n+3$; $n+7$; $n+9$; $n+13$; $n+15$ đều là các số nguyên tố.
Bài giải:
Bước 1: Thử $n\le4$
- $n=0$: $n+1=1$ không là số nguyên tố (loại)
- $n=1$: $n+3=4$ là hợp số (loại)
- $n=2$: $n+7=9$ là hợp số (loại)
- $n=3$: $n+1=4$ là hợp số (loại)
- $n=4$: $5$, $7$, $11$, $13$, $17$, $19$ là các số nguyên tố (nhận)
Bước 2: $n\ge5$
- $n=5k$ $\Rightarrow n+15=5k+15$ chia hết cho $5$
- $n=5k+1$ $\Rightarrow n+9=5k+10$ chia hết cho $5$
- $n=5k+2$ $\Rightarrow n+3=5k+5$ chia hết cho $5$
- $n=5k+3$ $\Rightarrow n+7=5k+10$ chia hết cho $5$
- $n=5k+4$ $\Rightarrow n+1=5k+5$ chia hết cho $5$
- Các số trên đều lớn hơn $5$ (vì $n\ge5$) nên là hợp số (loại)
Vậy $n=4$.

### 3.3. Xét tính chẵn lẻ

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

### 3.4. Xét tính chia hết cho một số nguyên tố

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

### 3.5. Số nguyên tố viết thành tích

##TC
Số nguyên tố chỉ có hai ước là $1$ và chính nó.
Cách dùng: $p=a.b$ với $a$, $b$ là hai số tự nhiên, $a<b$ $\Rightarrow a=1$ và $b=p$.
Tích của hai số lớn hơn $1$ là hợp số. Thừa số có thể âm (tích hai số âm là số dương) thì thử từng giá trị nhỏ của $n$.

##VD
Tìm các số tự nhiên $n$ và số nguyên tố $p$ sao cho: $p=(n-1).(n+5)$.
Bài giải:
Bước 1: $n-1=1$
- $n\le1$: $(n-1).(n+5)\le0$ (loại)
- $n\ge2$: $n-1$ và $n+5$ là hai số tự nhiên khác $0$, $n-1<n+5$; tích của chúng là số nguyên tố $\Rightarrow n-1=1$
Bước 2: Tìm $p$
- $n=2$ $\Rightarrow p=1.7=7$ (là số nguyên tố)
Vậy $n=2$, $p=7$.

##VD
Tìm số tự nhiên $n$, biết $p=(n-2).(n^2+n-5)$ là số nguyên tố.
Bài giải:
Bước 1: $n\ge4$
- $n-2\ge2$, $n^2+n-5\ge15$ $\Rightarrow p$ là tích của hai số lớn hơn $1$, là hợp số (loại)
Bước 2: Thử $n\in\{0;1;2;3\}$
- $n=0$: $p=(-2).(-5)=10$ là hợp số (loại)
- $n=1$: $p=(-1).(-3)=3$ là số nguyên tố (nhận)
- $n=2$: $p=0$ không là số nguyên tố (loại)
- $n=3$: $p=1.7=7$ là số nguyên tố (nhận)
Vậy $n=1$ hoặc $n=3$.

# PHẦN 4. TÌM SỐ THOẢ MÃN ĐẲNG THỨC. TỔNG, GIÁ TRỊ LỚN NHẤT, NHỎ NHẤT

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
Tổng xen dấu: nhóm hai (hoặc bốn) số hạng liên tiếp để mọi nhóm có cùng giá trị; số hạng thừa để riêng.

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

##VD
Thực hiện phép tính hợp lý (nếu có thể): $2+(-7)+12+(-17)+\ldots+52+(-57)+62$
Bài giải:
Bước 1: Chia nhóm
- Tổng có $(62-2):5+1=13$ số hạng $\Rightarrow$ nhóm hai số hạng liên tiếp được $6$ nhóm, còn lại số hạng $62$
- Mỗi nhóm bằng $2+(-7)=-5$
Bước 2: Tính tổng
- Tổng bằng $6.(-5)+62=-30+62=32$
Vậy tổng đã cho bằng $32$.

##VD
Tính: $B=1-2-3+4+5-6-7+\ldots+97-98-99+100$
Bài giải:
Bước 1: Chia nhóm
- $B$ có $100$ số hạng $\Rightarrow$ nhóm bốn số hạng liên tiếp được $25$ nhóm
- $B=(1-2-3+4)+(5-6-7+8)+\dots+(97-98-99+100)$
Bước 2: Tính tổng
- $1-2-3+4=0$, $5-6-7+8=0$; mỗi nhóm đều bằng $0$
Vậy $B=0$.

### 4.5. Giá trị lớn nhất, giá trị nhỏ nhất

##TC
Bình phương của một số nguyên luôn lớn hơn hoặc bằng $0$; bằng $0$ khi số đó bằng $0$.
Cách dùng: biểu thức bằng một bình phương cộng với một số thì giá trị nhỏ nhất bằng số đó.
Hiệu của hai tổng lớn nhất khi tổng bị trừ lớn nhất và tổng trừ nhỏ nhất; nhỏ nhất thì ngược lại.

##VD
Tìm giá trị nhỏ nhất của biểu thức: $C=(x-5)^2+10$.
Bài giải:
Bước 1: $C\ge10$
- $(x-5)^2\ge0$ với mọi $x$ $\Rightarrow (x-5)^2+10\ge10$
Bước 2: Dấu bằng
- $C=10$ khi $(x-5)^2=0$ $\Rightarrow x-5=0$ $\Rightarrow x=5$
Vậy giá trị nhỏ nhất của $C$ là $10$, đạt khi $x=5$.

##VD
Cho 5 số nguyên $a$, $b$, $c$, $d$, $e$ là các số nguyên khác nhau từ 1 đến 2021 và $A=(a+b)-(c+d+e)$. Tìm giá trị lớn nhất và giá trị nhỏ nhất của $A$.
Bài giải:
Bước 1: Giá trị lớn nhất
- $a+b\le2021+2020=4041$, $c+d+e\ge1+2+3=6$ $\Rightarrow A\le4041-6=4035$
- $A=4035$ khi $a$, $b$ là $2021$, $2020$ và $c$, $d$, $e$ là $1$, $2$, $3$
Bước 2: Giá trị nhỏ nhất
- $a+b\ge1+2=3$, $c+d+e\le2021+2020+2019=6060$ $\Rightarrow A\ge3-6060=-6057$
- $A=-6057$ khi $a$, $b$ là $1$, $2$ và $c$, $d$, $e$ là $2021$, $2020$, $2019$
Vậy giá trị lớn nhất của $A$ là $4035$, giá trị nhỏ nhất của $A$ là $-6057$.
