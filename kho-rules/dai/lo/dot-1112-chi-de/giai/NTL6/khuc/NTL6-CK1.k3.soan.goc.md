luat: 84f98d975c3b
# ĐỀ | Đề cương ôn tập cuối học kì I Toán 6 năm học 2026–2027 — THCS Nam Từ Liêm
nam: 2026
bo_sach: KNTT
kieu: de_cuong

## PHẦN 6 | Dạng 5: Bài tập nâng cao | tu_luan

### Dạng 5 Bài 1 | kho=dai | loai=tu_luan | dap_an=—
**Đề:** Chứng minh hai số sau nguyên tố cùng nhau:
a) $4n+1$ và $5n+1$ ($n\in N$)
b) $2n+1$ và $6n+5$ ($n\in N$)

**Phần 2. Trình bày**

a)

Gọi $d=\text{ƯCLN}(4n+1;\,5n+1)$.

Suy ra $(4n+1)\vdots d$ và $(5n+1)\vdots d$.

Do đó $5.(4n+1)=20n+5$ chia hết cho $d$.

Và $4.(5n+1)=20n+4$ chia hết cho $d$.

Suy ra $(20n+5)-(20n+4)=1$ chia hết cho $d$.

Nên $d=1$.

Vậy $4n+1$ và $5n+1$ nguyên tố cùng nhau.

b)

Gọi $d=\text{ƯCLN}(2n+1;\,6n+5)$.

Suy ra $(2n+1)\vdots d$ và $(6n+5)\vdots d$.

Do đó $3.(2n+1)=6n+3$ chia hết cho $d$.

Suy ra $(6n+5)-(6n+3)=2$ chia hết cho $d$.

Nên $d\in\{1;2\}$.

Mà $2n+1$ là số lẻ, $(2n+1)\vdots d$ nên $d$ là số lẻ.

Do đó $d=1$.

Vậy $2n+1$ và $6n+5$ nguyên tố cùng nhau.

### Dạng 5 Bài 2 | kho=dai | loai=tu_luan | dap_an=—
**Đề:** Tìm các số tự nhiên $a$, $b$ biết $a>b$ và:
1) $a+b=72$ và ƯCLN$(a,b)=9$.
2) $a-b=30$ và ƯCLN$(a,b)=5$ (với $a<60$).
3) $a.b=1944$ và BCNN$(a,b)=108$.

**Phần 2. Trình bày**

1)

Bước 1: Viết $a$, $b$ qua ƯCLN và đưa về tổng hai số nguyên tố cùng nhau

Vì $\text{ƯCLN}(a,b)=9$ nên $a=9m$, $b=9n$ với $m>n$ và $\text{ƯCLN}(m,n)=1$.

Từ $a+b=72$ ta có $9m+9n=72$.

Suy ra $9.(m+n)=72$.

Nên $m+n=72:9=8$.

Bước 2: Lọc các cặp $(m,n)$ nguyên tố cùng nhau

Các cặp $(m,n)$ có $m>n\ge 1$, $m+n=8$ là: $(7;1)$, $(6;2)$, $(5;3)$.

Cặp $(6;2)$ có ƯCLN bằng $2$ nên loại.

Còn lại $(7;1)$ và $(5;3)$.

Bước 3: Tính $a$, $b$

Với $(m,n)=(7;1)$ thì $a=9.7=63$, $b=9.1=9$.

Với $(m,n)=(5;3)$ thì $a=9.5=45$, $b=9.3=27$.

Vậy $(a;b)\in\{(63;9);(45;27)\}$.

2)

Bước 1: Viết $a$, $b$ qua ƯCLN và đưa về hiệu hai số nguyên tố cùng nhau

Vì $\text{ƯCLN}(a,b)=5$ nên $a=5m$, $b=5n$ với $m>n$ và $\text{ƯCLN}(m,n)=1$.

Từ $a-b=30$ ta có $5m-5n=30$.

Suy ra $5.(m-n)=30$.

Nên $m-n=6$.

Bước 2: Dùng điều kiện $a<60$ để giới hạn $m$

Vì $a<60$ nên $5m<60$.

Suy ra $m<12$.

Mà $m=n+6$ với $n\ge 1$ nên $m\in\{7;8;9;10;11\}$.

Bước 3: Lọc các cặp $(m,n)$ nguyên tố cùng nhau

Ta có các cặp $(m,n)$: $(7;1)$, $(8;2)$, $(9;3)$, $(10;4)$, $(11;5)$.

Các cặp $(8;2)$, $(9;3)$, $(10;4)$ có ƯCLN lần lượt là $2$, $3$, $2$ nên loại.

Còn lại $(7;1)$ và $(11;5)$.

Bước 4: Tính $a$, $b$

Với $(m,n)=(7;1)$ thì $a=5.7=35$, $b=5.1=5$.

Với $(m,n)=(11;5)$ thì $a=5.11=55$, $b=5.5=25$.

Vậy $(a;b)\in\{(35;5);(55;25)\}$.

3)

Bước 1: Chỉ ra $a$, $b$ là ước của $108$

Vì $\text{BCNN}(a,b)=108$ nên $108\vdots a$ và $108\vdots b$.

Do đó $a$, $b$ thuộc $\text{Ư}(108)=\{1;2;3;4;6;9;12;18;27;36;54;108\}$.

Bước 2: Giới hạn giá trị của $a$

Vì $a>b$ nên $a.a>a.b=1944$.

Mà $44.44=1936<1944$ nên $a>44$.

Trong các ước của $108$, các số lớn hơn $44$ là $54$ và $108$.

Bước 3: Tìm $b$ rồi thử lại BCNN

Với $a=54$ thì $b=1944:54=36$.

Ta có $54=2.3^3$ và $36=2^2.3^2$ nên $\text{BCNN}(54,36)=2^2.3^3=108$ (thoả mãn).

Với $a=108$ thì $b=1944:108=18$.

Ta có $108=2^2.3^3$ và $18=2.3^2$ nên $\text{BCNN}(108,18)=2^2.3^3=108$ (thoả mãn).

Vậy $(a;b)\in\{(54;36);(108;18)\}$.

### Dạng 5 Bài 3 | kho=dai | loai=tu_luan | dap_an=—
**Đề:** Một bạn học sinh đoán ngày sinh của tác giả một cuốn sách và được trả lời như sau: Đó là ngày $\overline{ab}$ tháng $c$ năm $\overline{acmn}$ trong đó $\overline{ab}=m^2$ và $c=n^2$ (biết $m$, $n$ là các số tự nhiên và tác giả sinh vào thế kỉ XX).
a) Hãy tìm ngày sinh đó?
b) Hãy kiểm tra các số $\overline{an},\overline{ac},\overline{mn}$ và rút ra nhận xét.

**Phần 2. Trình bày**

a)

Bước 1: Xác định $a=1$ và $c=9$

Tác giả sinh vào thế kỉ XX nên năm sinh từ $1901$ đến $2000$.

Nếu năm sinh là $2000$ thì $c=0$, tháng $0$ không tồn tại.

Nên năm sinh có dạng $\overline{19mn}$, tức là $a=1$, $c=9$.

Bước 2: Tìm $n$ và tháng sinh

Vì $c=n^2$ nên $n^2=9$.

Mà $3^2=9$ nên $n=3$.

Tháng sinh là tháng $9$.

Bước 3: Tìm $m$ và ngày sinh

Vì $a=1$ nên $\overline{ab}$ là số có hai chữ số, từ $10$ đến $19$.

Trong khoảng đó chỉ có $16=4^2$ là số chính phương.

Nên $\overline{ab}=16=m^2$, suy ra $m=4$.

Vậy ngày sinh là ngày $16$ tháng $9$ năm $1943$.

b)

Bước 1: Lập các số cần kiểm tra

Ta có $a=1$, $c=9$, $m=4$, $n=3$.

Nên $\overline{an}=13$, $\overline{ac}=19$, $\overline{mn}=43$.

Bước 2: Kiểm tra từng số

Số $13$ chỉ có hai ước là $1$ và $13$ nên là số nguyên tố.

Số $19$ chỉ có hai ước là $1$ và $19$ nên là số nguyên tố.

Số $43$ không chia hết cho $2;3;5$ và không chia hết cho $7$ ($43=7.6+1$) nên là số nguyên tố.

Vậy cả ba số $\overline{an}$, $\overline{ac}$, $\overline{mn}$ đều là số nguyên tố.

### Dạng 5 Bài 4 | kho=dai | loai=tu_luan | dap_an=—
**Đề:** Tìm số tự nhiên khi chia 3 dư 1, chia 4 dư 2, chia 5 dư 3, chia 6 dư 4 và chia hết cho 11.
a) Tìm số nhỏ nhất thỏa mãn tính chất trên.
b) Tìm dạng chung của tất cả các số có tính chất trên.

**Phần 2. Trình bày**

a)

Gọi số cần tìm là $n$.

Bước 1: Chỉ ra $n+2$ là bội chung của $3;4;5;6$

Vì $n$ chia $3$ dư $1$ nên $n+2$ chia hết cho $3$.

Vì $n$ chia $4$ dư $2$ nên $n+2$ chia hết cho $4$.

Vì $n$ chia $5$ dư $3$ nên $n+2$ chia hết cho $5$.

Vì $n$ chia $6$ dư $4$ nên $n+2$ chia hết cho $6$.

Suy ra $n+2\in\text{BC}(3,4,5,6)$.

Bước 2: Tìm $\text{BC}(3,4,5,6)$

Ta có $4=2^2$, $6=2.3$ nên $\text{BCNN}(3,4,5,6)=2^2.3.5=60$.

Suy ra $n+2\in\text{B}(60)$, tức $n+2=60k$.

Vì $n\ge 0$ nên $n+2\ge 2$, do đó $k\ge 1$ và $n=60k-2$.

Bước 3: Dùng điều kiện $n$ chia hết cho $11$

Ta có $n=60k-2=55k+(5k-2)$.

Mà $55k\vdots 11$ nên $n\vdots 11$ khi và chỉ khi $(5k-2)\vdots 11$.

Thử $k=1;2;3;4;5;6$ thì $5k-2$ lần lượt là $3;8;13;18;23;28$, đều không chia hết cho $11$.

Với $k=7$ thì $5k-2=33\vdots 11$.

Bước 4: Kết luận số nhỏ nhất

Số nhỏ nhất ứng với $k=7$ là $n=60.7-2=418$.

Kiểm tra: $418=3.139+1=4.104+2=5.83+3=6.69+4=11.38$.

Vậy số nhỏ nhất là $418$.

b)

Bước 1: Dùng số $418$ để so sánh

Gọi $n$ là một số có tính chất trên, khi đó $n\ge 418$.

Vì $n$ và $418$ có cùng số dư khi chia cho $3$ nên $(n-418)\vdots 3$.

Tương tự $(n-418)$ chia hết cho $4$, $5$, $6$.

Mà cả $n$ và $418$ đều chia hết cho $11$ nên $(n-418)\vdots 11$.

Bước 2: Tìm dạng của $n-418$

Suy ra $n-418\in\text{BC}(3,4,5,6,11)$.

Ta có $\text{BCNN}(60,11)=660$ (vì $60$ và $11$ nguyên tố cùng nhau).

Nên $n-418\in\text{B}(660)$, tức $n-418=660t$ với $t\in\mathbb{N}$.

Vậy các số cần tìm có dạng $n=418+660t$ với $t\in\mathbb{N}$.

### Dạng 5 Bài 5 | kho=dai | loai=tu_luan | dap_an=—
**Đề:** Cho 5 số nguyên $a$, $b$, $c$, $d$, $e$ là các số nguyên khác nhau từ 1 đến 2021 và $A=(a+b)-(c+d+e)$. Tìm giá trị lớn nhất và giá trị nhỏ nhất của $A$.

**Phần 2. Trình bày**

Bước 1: Tìm giá trị lớn nhất của $A$

$A$ lớn nhất khi $a+b$ lớn nhất và $c+d+e$ nhỏ nhất.

Hai số lớn nhất trong các số từ $1$ đến $2021$ là $2021$ và $2020$.

Nên $a+b\le 2021+2020=4041$.

Ba số nhỏ nhất, khác nhau, là $1$, $2$, $3$.

Nên $c+d+e\ge 1+2+3=6$.

Suy ra $A\le 4041-6=4035$.

Dấu bằng xảy ra khi $a=2021$, $b=2020$ và $c$, $d$, $e$ là $1$, $2$, $3$ (thứ tự tuỳ ý).

Bước 2: Tìm giá trị nhỏ nhất của $A$

$A$ nhỏ nhất khi $a+b$ nhỏ nhất và $c+d+e$ lớn nhất.

Hai số nhỏ nhất, khác nhau, là $1$ và $2$.

Nên $a+b\ge 1+2=3$.

Ba số lớn nhất, khác nhau, là $2021$, $2020$, $2019$.

Nên $c+d+e\le 2021+2020+2019=6060$.

Suy ra $A\ge 3-6060=-6057$.

Dấu bằng xảy ra khi $a$, $b$ là $1$, $2$ và $c$, $d$, $e$ là $2021$, $2020$, $2019$ (thứ tự tuỳ ý).

Vậy giá trị lớn nhất của $A$ là $4035$, giá trị nhỏ nhất của $A$ là $-6057$.

### Dạng 5 Bài 6a | kho=dai | loai=tu_luan | dap_an=$(x;y)\in\{(0;40);(40;0)\}$
**Đề:** Tìm các số tự nhiên $x;y$ biết: $(x+1)(y+1)=41$

**Phần 2. Trình bày**

Vì $x$, $y$ là số tự nhiên nên $x+1$ và $y+1$ là các số tự nhiên khác $0$.

Do $(x+1)(y+1)=41$ nên $x+1$ và $y+1$ là ước của $41$.

Mà $41$ là số nguyên tố nên $\text{Ư}(41)=\{1;41\}$.

Nếu $x+1=1$ thì $y+1=41$, suy ra $x=0$, $y=40$.

Nếu $x+1=41$ thì $y+1=1$, suy ra $x=40$, $y=0$.

Vậy $(x;y)\in\{(0;40);(40;0)\}$.

### Dạng 5 Bài 6b | kho=dai | loai=tu_luan | dap_an=$(x;y)\in\{(0;6);(2;4)\}$
**Đề:** Tìm các số tự nhiên $x;y$ biết: $xy-3x+y=6$.

**Phần 2. Trình bày**

Bước 1: Đưa vế trái về dạng tích

Ta có $xy-3x+y=x.(y-3)+y$.

Mà $y=(y-3)+3$ nên $xy-3x+y=x.(y-3)+(y-3)+3$.

Suy ra $xy-3x+y=(x+1).(y-3)+3$.

Do đó $(x+1).(y-3)+3=6$.

Nên $(x+1).(y-3)=6-3=3$.

Bước 2: Lập luận về dấu và tìm ước của $3$

Vì $x+1\ge 1$ và tích bằng $3$ (dương) nên $y-3>0$.

Do đó $x+1$ và $y-3$ đều là ước của $3$, $\text{Ư}(3)=\{1;3\}$.

Bước 3: Tìm $x$, $y$ và thử lại

Nếu $x+1=1$ thì $y-3=3$, suy ra $x=0$, $y=6$.

Nếu $x+1=3$ thì $y-3=1$, suy ra $x=2$, $y=4$.

Thử lại: $0.6-3.0+6=6$ và $2.4-3.2+4=6$ (thoả mãn).

Vậy $(x;y)\in\{(0;6);(2;4)\}$.

### Dạng 5 Bài 6c | kho=dai | loai=tu_luan | dap_an=$(x;y)\in\{(1;3);(3;1)\}$
**Đề:** Tìm các số tự nhiên $x;y$ biết: $x(y+2)+2y=11$

**Phần 2. Trình bày**

Ta có $2y=2.(y+2)-4$.

Nên $x.(y+2)+2.(y+2)-4=11$.

Suy ra $(x+2).(y+2)=11+4=15$.

Vì $x+2\ge 2$ và $y+2\ge 2$ nên $x+2$, $y+2$ là ước của $15$ và đều lớn hơn $1$.

Mà $\text{Ư}(15)=\{1;3;5;15\}$ nên $x+2$, $y+2$ thuộc $\{3;5;15\}$.

Nếu $x+2=3$ thì $y+2=5$, suy ra $x=1$, $y=3$.

Nếu $x+2=5$ thì $y+2=3$, suy ra $x=3$, $y=1$.

Nếu $x+2=15$ thì $y+2=1$, loại vì $y+2\ge 2$.

Vậy $(x;y)\in\{(1;3);(3;1)\}$.

### Dạng 5 Bài 6d | kho=dai | loai=tu_luan | dap_an=$(x;y)\in\{(1;10);(2;4);(3;2);(4;1);(6;0)\}$
**Đề:** Tìm các số tự nhiên $x;y$ biết: $(x+1)(y+2)-y=14$.

**Phần 2. Trình bày**

Ta có $y=(y+2)-2$.

Nên $(x+1).(y+2)-(y+2)+2=14$.

Suy ra $(x+1).(y+2)-(y+2)=12$.

Đặt $y+2$ làm thừa số chung: $(y+2).[(x+1)-1]=12$.

Hay $x.(y+2)=12$.

Vì $y+2\ge 2$ và là ước của $12$ nên $y+2\in\{2;3;4;6;12\}$.

Với $y+2=2$ thì $y=0$, $x=12:2=6$.

Với $y+2=3$ thì $y=1$, $x=12:3=4$.

Với $y+2=4$ thì $y=2$, $x=12:4=3$.

Với $y+2=6$ thì $y=4$, $x=12:6=2$.

Với $y+2=12$ thì $y=10$, $x=12:12=1$.

Vậy $(x;y)\in\{(6;0);(4;1);(3;2);(2;4);(1;10)\}$.

### Dạng 5 Bài 7a | kho=dai | loai=tu_luan | dap_an=$x\in\{0;2\}$
**Đề:** Tìm số tự nhiên $x$ sao cho: $(2x+5)\vdots(x+1)$

**Phần 2. Trình bày**

Ta có $2x+5=2.(x+1)+3$.

Vì $2.(x+1)\vdots(x+1)$ nên $(2x+5)\vdots(x+1)$ khi và chỉ khi $3\vdots(x+1)$.

Suy ra $x+1\in\text{Ư}(3)=\{1;3\}$.

Nếu $x+1=1$ thì $x=0$.

Nếu $x+1=3$ thì $x=2$.

Vậy $x\in\{0;2\}$.

### Dạng 5 Bài 7b | kho=dai | loai=tu_luan | dap_an=$x\in\{2;4;14\}$
**Đề:** Tìm số tự nhiên $x$ sao cho: $(3x+2)\vdots(x-3)$
**Ghi chú:** Xét chia hết trong tập số nguyên: số chia $x-3=-1$ (khi $x=2$) vẫn nhận.

**Phần 2. Trình bày**

Ta có $3x+2=3.(x-3)+11$.

Vì $3.(x-3)\vdots(x-3)$ nên $(3x+2)\vdots(x-3)$ khi và chỉ khi $11\vdots(x-3)$.

Suy ra $x-3\in\text{Ư}(11)=\{-11;-1;1;11\}$.

Nếu $x-3=-11$ thì $x=-8$, loại vì $x$ là số tự nhiên.

Nếu $x-3=-1$ thì $x=2$.

Nếu $x-3=1$ thì $x=4$.

Nếu $x-3=11$ thì $x=14$.

Vậy $x\in\{2;4;14\}$.

### Dạng 5 Bài 7c | kho=dai | loai=tu_luan | dap_an=$x\in\{0;1;2;7\}$
**Đề:** Tìm số tự nhiên $x$ sao cho: $(3x+9)\vdots(2x+1)$

**Phần 2. Trình bày**

Bước 1: Nhân để hệ số của $x$ chia hết cho $2x+1$

Vì $(3x+9)\vdots(2x+1)$ nên $2.(3x+9)=6x+18$ cũng chia hết cho $2x+1$.

Ta có $3.(2x+1)=6x+3$ chia hết cho $2x+1$.

Bước 2: Tìm ước của số dư

Suy ra $(6x+18)-(6x+3)=15$ chia hết cho $2x+1$.

Nên $2x+1\in\text{Ư}(15)=\{1;3;5;15\}$.

Bước 3: Tìm $x$

Nếu $2x+1=1$ thì $x=0$.

Nếu $2x+1=3$ thì $x=1$.

Nếu $2x+1=5$ thì $x=2$.

Nếu $2x+1=15$ thì $x=7$.

Bước 4: Thử lại

Với $x=0$ thì $3x+9=9$ chia hết cho $2x+1=1$.

Với $x=1$ thì $3x+9=12$ chia hết cho $2x+1=3$.

Với $x=2$ thì $3x+9=15$ chia hết cho $2x+1=5$.

Với $x=7$ thì $3x+9=30$ chia hết cho $2x+1=15$.

Vậy $x\in\{0;1;2;7\}$.

## PHẦN 7 | C. Một số đề tự luyện — Đề tự luyện số 01: I. Trắc nghiệm | trac_nghiem

### Đề 1 Câu 1 | kho=dai | loai=trac_nghiem | dap_an=C
**Đề:** Tập hợp $A=\{x\mid x\in\mathbb{Z},-2\le x<2\}$ được biểu diễn dưới dạng liệt kê các phần tử là :
A. $\{-2;-1;0;1;2\}$
B. $\{-1;0;1;2\}$
C. $\{-2;-1;0;1\}$
D. $\{-2;-1;1;2\}$

**Phần 2. Trình bày**

Các phần tử của $A$ là số nguyên $x$ thoả mãn $-2\le x<2$.

Số nguyên từ $-2$ (lấy cả $-2$) đến $2$ (không lấy $2$) là $-2;-1;0;1$.

Nên $A=\{-2;-1;0;1\}$.

Phương án A sai vì có số $2$ (không thoả $x<2$).

Phương án B sai vì thiếu $-2$ và có số $2$.

Phương án D sai vì thiếu số $0$.

Chọn C.

### Đề 1 Câu 2 | kho=dai | loai=trac_nghiem | dap_an=C
**Đề:** ƯCLN$(12;36;48)$ là:
A. 6
B. 3
C. 12
D. 2

**Phần 2. Trình bày**

Ta có $12=2^2.3$.

$36=2^2.3^2$.

$48=2^4.3$.

Các thừa số nguyên tố chung là $2$ và $3$, với số mũ nhỏ nhất lần lượt là $2$ và $1$.

Nên $\text{ƯCLN}(12;36;48)=2^2.3=12$.

Chọn C.

### Đề 1 Câu 3 | kho=hinh_hoc | loai=trac_nghiem | dap_an=B
**Đề:** Trong cụm từ “ NAM TU LIEM ” có bao nhiêu chữ cái có trục đối xứng? (mỗi chữ cái chỉ tính một lần).
A. 5
B. 6
C. 7
D. 8

**Phần 2. Trình bày**

Các chữ cái khác nhau trong cụm từ là $N;A;M;T;U;L;I;E$ (chữ $M$ xuất hiện hai lần nhưng chỉ tính một lần).

Chữ $A$, $M$, $T$, $U$ có một trục đối xứng thẳng đứng.

Chữ $I$ có trục đối xứng thẳng đứng và trục đối xứng nằm ngang.

Chữ $E$ có một trục đối xứng nằm ngang.

Chữ $N$ và chữ $L$ không có trục đối xứng.

Vậy có $6$ chữ cái có trục đối xứng là $A;M;T;U;I;E$.

Chọn B.

### Đề 1 Câu 4 | kho=dai | loai=trac_nghiem | dap_an=B
**Đề:** Giá trị của biểu thức $2025^0+5.4^2-2.3^3$ là:
A. $-13$
B. 27
C. $-29$
D. 23

**Phần 2. Trình bày**

$2025^0+5.4^2-2.3^3$

$=1+5.16-2.27$

$=1+80-54$

$=81-54$

$=27$

Chọn B.

### Đề 1 Câu 5 | kho=hinh_hoc | loai=trac_nghiem | dap_an=D
**Đề:** Hình chữ nhật có chiều dài là $16\ cm$ và có diện tích bằng diện tích hình vuông cạnh $12\ cm$. Chiều rộng của hình chữ nhật là:
A. $6\ cm$
B. $7\ cm$
C. $8\ cm$
D. $9\ cm$

**Phần 2. Trình bày**

Diện tích hình vuông cạnh $12\ cm$ là:

$12.12=144\ (cm^2)$

Diện tích hình chữ nhật bằng diện tích hình vuông nên bằng $144\ cm^2$.

Chiều rộng hình chữ nhật là:

$144:16=9\ (cm)$

Chọn D.

### Đề 1 Câu 6 | kho=dai | loai=trac_nghiem | dap_an=C
**Đề:** Số nào sau đây vừa là ước của 12, vừa là bội của 3 ?
A. 4.
B. 9.
C. 6.
D. 18.

**Phần 2. Trình bày**

Ta có $\text{Ư}(12)=\{1;2;3;4;6;12\}$.

Các số trong $\text{Ư}(12)$ chia hết cho $3$ là $3;6;12$.

Trong bốn phương án chỉ có $6$ thuộc tập này.

Phương án A sai vì $4$ không chia hết cho $3$.

Phương án B và D sai vì $9$ và $18$ không là ước của $12$.

Chọn C.

### Đề 1 Câu 7 | kho=dai | loai=trac_nghiem | dap_an=D
**Đề:** Mẹ bạn Linh có một số quả cam, số cam đó chia thành 4 túi, 14 túi hay 28 túi đều vừa đủ, biết số quả cam khoảng từ 30 đến 60 quả. Mẹ bạn Linh có:
A. 42 quả cam
B. 48 quả cam
C. 52 quả cam
D. 56 quả cam

**Phần 2. Trình bày**

Gọi số quả cam là $x$ (quả), $30\le x\le 60$.

Vì chia thành $4$ túi, $14$ túi hay $28$ túi đều vừa đủ nên $x\in\text{BC}(4,14,28)$.

Ta có $4=2^2$, $14=2.7$, $28=2^2.7$.

Nên $\text{BCNN}(4,14,28)=2^2.7=28$.

Suy ra $\text{BC}(4,14,28)=\text{B}(28)=\{0;28;56;84;\dots\}$.

Vì $30\le x\le 60$ nên $x=56$.

Vậy mẹ bạn Linh có $56$ quả cam.

Chọn D.

### Đề 1 Câu 8 | kho=hinh_hoc | loai=trac_nghiem | dap_an=A
**Đề:** Mỗi viên gạch hình vuông có cạnh $25\ cm$. Chu vi của hình chữ nhật được ghép bởi 4 viên gạch như thế là:
A. $250\ cm$
B. $200\ cm$
C. $125\ cm$
D. $100\ cm$
**Hình:** t1c8.png | nguon=goc
**Ghi chú:** Đọc hình: 4 viên gạch hình vuông cạnh $25\ cm$ xếp liền nhau thành một hàng ngang.

**Phần 2. Trình bày**

Theo hình, 4 viên gạch xếp thành một hàng ngang.

Chiều dài hình chữ nhật là:

$25.4=100\ (cm)$

Chiều rộng hình chữ nhật bằng cạnh một viên gạch, tức là $25\ cm$.

Chu vi hình chữ nhật là:

$(100+25).2=250\ (cm)$

Chọn A.

## PHẦN 8 | Đề tự luyện số 01: II. Tự luận | tu_luan

### Đề 1 Bài 1a | kho=dai | loai=tu_luan | dap_an=2021
**Đề:** Thực hiện phép tính hợp lí (nếu có thể): $2026-2000:[486-2.(7^2-6)]$.

**Phần 2. Trình bày**

$2026-2000:[486-2.(7^2-6)]$

$=2026-2000:[486-2.(49-6)]$

$=2026-2000:[486-2.43]$

$=2026-2000:[486-86]$

$=2026-2000:400$

$=2026-5$

$=2021$

Vậy giá trị của biểu thức là $2021$.

### Đề 1 Bài 1b | kho=dai | loai=tu_luan | dap_an=-26
**Đề:** Thực hiện phép tính hợp lí (nếu có thể): $(-7).8-5.(-6)$

**Phần 2. Trình bày**

$(-7).8-5.(-6)$

$=-56-(-30)$

$=-56+30$

$=-26$

Vậy giá trị của biểu thức là $-26$.

### Đề 1 Bài 1c | kho=dai | loai=tu_luan | dap_an=100
**Đề:** Thực hiện phép tính hợp lí (nếu có thể): $175-84+25-16$

**Phần 2. Trình bày**

$175-84+25-16$

$=(175+25)-(84+16)$

$=200-100$

$=100$

Vậy giá trị của biểu thức là $100$.

### Đề 1 Bài 1d | kho=dai | loai=tu_luan | dap_an=250
**Đề:** Thực hiện phép tính hợp lí (nếu có thể): $16-(-32)+[218+(-16)]$

**Phần 2. Trình bày**

$16-(-32)+[218+(-16)]$

$=16+32+218+(-16)$

$=[16+(-16)]+32+218$

$=0+32+218$

$=250$

Vậy giá trị của biểu thức là $250$.

### Đề 1 Bài 2a | kho=dai | loai=tu_luan | dap_an=$x=-105$
**Đề:** Tìm các số nguyên $x$, biết: $x+25=(-8).7+4.(-6)$

**Phần 2. Trình bày**

$x+25=(-8).7+4.(-6)$

$x+25=-56+(-24)$

$x+25=-80$

$x=-80-25$

$x=-105$

Vậy $x=-105$.

### Đề 1 Bài 2b | kho=dai | loai=tu_luan | dap_an=$x=6$
**Đề:** Tìm các số nguyên $x$, biết: $345-5^{x-3}=14^2+24$

**Phần 2. Trình bày**

$345-5^{x-3}=14^2+24$

$345-5^{x-3}=196+24$

$345-5^{x-3}=220$

$5^{x-3}=345-220$

$5^{x-3}=125$

$5^{x-3}=5^3$

$x-3=3$

$x=3+3$

$x=6$

Vậy $x=6$.

### Đề 1 Bài 2c | kho=dai | loai=tu_luan | dap_an=$x\in\{2;3\}$
**Đề:** Tìm các số nguyên $x$, biết: $x\in$ ƯC$(24;36)$ và $x$ là số nguyên tố.

**Phần 2. Trình bày**

Ta có $24=2^3.3$ và $36=2^2.3^2$.

Nên $\text{ƯCLN}(24;36)=2^2.3=12$.

Suy ra $\text{ƯC}(24;36)=\text{Ư}(12)=\{1;2;3;4;6;12\}$.

Trong các số trên, các số nguyên tố là $2$ và $3$.

Vậy $x\in\{2;3\}$.

### Đề 1 Bài 3 | kho=dai | loai=tu_luan | dap_an=—
**Đề:** Cô Lan mua 146 quyển vở và 98 chiếc bút bi để chia đều vào các phần quà tặng học sinh có thành tích tốt. Sau khi chia xong, cô thấy còn thừa 2 quyển vở và 2 chiếc bút bi. Hỏi cô Lan chia được nhiều nhất bao nhiêu phần quà? Khi đó mỗi phần quà có bao nhiêu quyển vở, bao nhiêu chiếc bút bi?

**Phần 2. Trình bày**

Gọi số phần quà là $x$ (phần), $x\in\mathbb{N}^*$.

Số quyển vở đem chia là $146-2=144$ (quyển).

Số chiếc bút bi đem chia là $98-2=96$ (chiếc).

Vì chia đều vào các phần quà nên $144\vdots x$ và $96\vdots x$.

Do đó $x\in\text{ƯC}(144;96)$.

Vì $x$ lớn nhất nên $x=\text{ƯCLN}(144;96)$.

Ta có $144=2^4.3^2$ và $96=2^5.3$.

Suy ra $\text{ƯCLN}(144;96)=2^4.3=48$ hay $x=48$.

Số dư là $2$ nên số chia phải lớn hơn $2$; $48>2$ (thoả mãn).

Số quyển vở trong mỗi phần quà là $144:48=3$ (quyển).

Số chiếc bút bi trong mỗi phần quà là $96:48=2$ (chiếc).

Vậy cô Lan chia được nhiều nhất $48$ phần quà, mỗi phần có $3$ quyển vở và $2$ chiếc bút bi.

### Đề 1 Bài 4 | kho=hinh_hoc | loai=tu_luan | dap_an=—
**Đề:** Một vườn hoa có dạng hình vuông $ABCD$ (hình bên) có chu vi bằng chu vi của hình chữ nhật có chiều dài là $22\ m$ và chiều rộng là $10\ m$.
a) Tính diện tích vườn hoa.
b) Ở bốn góc vườn hoa, người ta xây dựng các khu vực trồng hoa, phần còn lại là khu vui chơi $MNPQ$. Biết $MA=MB$, $NB=NC$, $PC=PD$, $QD=QA$. Tính diện tích khu vực vui chơi $MNPQ$.
c) Người ta lát gạch khu vực vui chơi với chi phí $150000$ đồng mỗi mét vuông. Tính chi phí lát gạch ở khu vực vui chơi $MNPQ$.
**Hình:** t1b4.png | nguon=goc
**Ghi chú:** Đọc hình: hình vuông $ABCD$, $M$, $N$, $P$, $Q$ lần lượt nằm trên $AB$, $BC$, $CD$, $DA$; bốn tam giác ở bốn góc là khu trồng hoa, hình $MNPQ$ ở giữa là khu vui chơi.

**Phần 2. Trình bày**

a)

Chu vi hình chữ nhật là:

$(22+10).2=64\ (m)$

Chu vi hình vuông $ABCD$ bằng $64\ m$ nên cạnh hình vuông là:

$64:4=16\ (m)$

Diện tích vườn hoa là:

$16.16=256\ (m^2)$

b)

Vì $MA=MB$ và $M$ nằm trên $AB$ nên $MA=MB=16:2=8\ (m)$.

Tương tự $NB=NC=PC=PD=QD=QA=8\ m$.

Mỗi khu vực trồng hoa ở góc là một tam giác vuông có hai cạnh góc vuông đều bằng $8\ m$.

Diện tích mỗi khu vực trồng hoa là:

$8.8:2=32\ (m^2)$

Diện tích bốn khu vực trồng hoa là:

$32.4=128\ (m^2)$

Diện tích khu vui chơi $MNPQ$ là:

$256-128=128\ (m^2)$

c)

Chi phí lát gạch khu vui chơi $MNPQ$ là:

$128.150000=19200000$ (đồng)

Vậy diện tích vườn hoa là $256\ m^2$, diện tích khu vui chơi là $128\ m^2$ và chi phí lát gạch là $19200000$ đồng.

### Đề 1 Bài 5 Câu 1 | kho=dai | loai=tu_luan | dap_an=53
**Đề:** Học sinh chọn một trong hai câu sau:
Câu 1. Tìm số tự nhiên nhỏ nhất chia cho $3;5;7$ có số dư lần lượt là $2;3;4$.

**Phần 2. Trình bày**

Gọi số cần tìm là $n$.

Bước 1: Đưa về cùng một dạng chia hết

Vì $n$ chia $3$ dư $2$ nên $n=3p+2$, suy ra $2n-1=6p+3=3.(2p+1)$ chia hết cho $3$.

Vì $n$ chia $5$ dư $3$ nên $n=5q+3$, suy ra $2n-1=10q+5=5.(2q+1)$ chia hết cho $5$.

Vì $n$ chia $7$ dư $4$ nên $n=7r+4$, suy ra $2n-1=14r+7=7.(2r+1)$ chia hết cho $7$.

Bước 2: Tìm bội chung của $3;5;7$

Suy ra $2n-1\in\text{BC}(3,5,7)$.

Vì $3$, $5$, $7$ là các số nguyên tố nên $\text{BCNN}(3,5,7)=3.5.7=105$.

Nên $2n-1\in\text{B}(105)=\{0;105;210;315;\dots\}$.

Bước 3: Chọn số nhỏ nhất

Vì $n$ là số tự nhiên nên $2n-1\ge 1$ và $2n-1$ là số lẻ.

Số lẻ nhỏ nhất trong $\text{B}(105)$ lớn hơn $0$ là $105$.

Do đó $2n-1=105$, suy ra $2n=106$ và $n=53$.

Bước 4: Thử lại

Ta có $53=3.17+2=5.10+3=7.7+4$.

Vậy số cần tìm là $53$.

### Đề 1 Bài 5 Câu 2 | kho=dai | loai=tu_luan | dap_an=$A=105,\ B=154$
**Đề:** Học sinh chọn một trong hai câu sau:
Câu 2. Two numbers A and B have the following properties:
- The greatest common factor (GCF) of A and B is $7$.
- The lowest common multiple (LCM) of A and B is $2310$.
- A is divisible by $3$.
- B is an even number.
- $100<A<B$.
Find the values of A and B.
**Ghi chú:** GCF là ƯCLN, LCM là BCNN, "divisible by" là chia hết.

**Phần 2. Trình bày**

Ta có $2310=2.3.5.7.11$.

Bước 1: Tìm các giá trị có thể của $A$

Vì $\text{BCNN}(A,B)=2310$ nên $2310\vdots A$, tức $A\in\text{Ư}(2310)$.

Vì $\text{ƯCLN}(A,B)=7$ nên $A\vdots 7$.

Mà $A\vdots 3$ và $\text{ƯCLN}(3,7)=1$ nên $A\vdots 21$.

Đặt $A=21k$ thì $2310:21=110$ chia hết cho $k$, tức $k\in\text{Ư}(110)=\{1;2;5;10;11;22;55;110\}$.

Suy ra $A\in\{21;42;105;210;231;462;1155;2310\}$.

Vì $A>100$ nên $A\in\{105;210;231;462;1155;2310\}$.

Bước 2: Tìm các giá trị có thể của $B$

Tương tự $B\in\text{Ư}(2310)$ và $B\vdots 7$.

Vì $B$ chẵn nên $B\vdots 2$, mà $\text{ƯCLN}(2,7)=1$ nên $B\vdots 14$.

Đặt $B=14j$ thì $2310:14=165$ chia hết cho $j$, tức $j\in\text{Ư}(165)=\{1;3;5;11;15;33;55;165\}$.

Suy ra $B\in\{14;42;70;154;210;462;770;2310\}$.

Bước 3: Loại các giá trị $A\ge 210$

Vì $B>A$ nên với $A\ge 210$ thì $B\in\{462;770;2310\}$ (các giá trị của $B$ lớn hơn $210$).

Với $A=210$: $\text{ƯCLN}(210,462)=42$, $\text{ƯCLN}(210,770)=70$, $\text{ƯCLN}(210,2310)=210$, đều khác $7$.

Với $A=231$: $\text{ƯCLN}(231,462)=231$, $\text{ƯCLN}(231,770)=77$, $\text{ƯCLN}(231,2310)=231$, đều khác $7$.

Với $A=462$: $B\in\{770;2310\}$ có $\text{ƯCLN}(462,770)=154$, $\text{ƯCLN}(462,2310)=462$, đều khác $7$.

Với $A=1155$: $B=2310$ có $\text{ƯCLN}(1155,2310)=1155\ne 7$.

Bước 4: Xét $A=105$ và chọn $B$

Với $A=105=3.5.7$, $B$ thuộc $\{154;210;462;770;2310\}$ (các giá trị lớn hơn $105$).

Vì $\text{BCNN}(A,B)=2310$ chứa thừa số $11$ mà $105$ không có nên $B$ phải chia hết cho $11$: $B\in\{154;462;770;2310\}$.

Với $B=462$, $770$, $2310$: $\text{ƯCLN}(105,B)$ lần lượt là $21$, $35$, $105$, đều khác $7$ nên loại.

Với $B=154=2.7.11$: $\text{ƯCLN}(105,154)=7$ và $\text{BCNN}(105,154)=2.3.5.7.11=2310$ (thoả mãn).

Vậy $A=105$ và $B=154$.

## GHI CHÚ CHO NGƯỜI DUYỆT
Khúc 3 từ Dạng 5 Bài 1 đến Đề 1 Bài 5 Câu 2. Bài 7b xét chia hết trong tập số nguyên (nhận $x=2$ ứng với số chia $-1$).