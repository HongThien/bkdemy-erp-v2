# PHẦN 1. TỔNG CỦA DÃY SỐ CÓ QUY LUẬT

### 1.1. Tách một phân số thành hiệu hai phân số

##TC
$\dfrac{1}{n.(n+1)}=\dfrac{1}{n}-\dfrac{1}{n+1}$; tổng quát $\dfrac{k}{n.(n+k)}=\dfrac{1}{n}-\dfrac{1}{n+k}$.
Khi cộng các hiệu này, các số hạng ở giữa triệt tiêu, chỉ còn số đầu và số cuối.
Cách dùng: mẫu chưa là tích của hai số liên tiếp thì so sánh với phân số có mẫu là tích (làm trội), ví dụ $\dfrac{1}{n^2}<\dfrac{1}{(n-1).n}$.

##VD
So sánh: $A=\dfrac{1}{1^2+2}+\dfrac{1}{2^2+3}+\ldots+\dfrac{1}{2024^2+2025}+\dfrac{1}{2025^2+2026}$ và $1$.
Bài giải:
Bước 1: Làm trội từng số hạng
- Số hạng thứ $n$ của $A$ là $\dfrac{1}{n^2+n+1}$ ($n=1;2;\ldots;2025$)
- $n^2+n+1>n.(n+1)$ $\Rightarrow\dfrac{1}{n^2+n+1}<\dfrac{1}{n.(n+1)}=\dfrac{1}{n}-\dfrac{1}{n+1}$
Bước 2: Cộng lại
- $A<\left(1-\dfrac{1}{2}\right)+\left(\dfrac{1}{2}-\dfrac{1}{3}\right)+\ldots+\left(\dfrac{1}{2025}-\dfrac{1}{2026}\right)=1-\dfrac{1}{2026}$
Vậy $A<1$.

##VD
Cho $B=\dfrac{3}{4}+\dfrac{8}{9}+\dfrac{15}{16}+\ldots+\dfrac{2499}{2500}$, chứng tỏ $B$ không phải là số nguyên.
Bài giải:
Bước 1: Viết $B=49-S$
- $\dfrac{3}{4}=1-\dfrac{1}{2^2}$; $\dfrac{8}{9}=1-\dfrac{1}{3^2}$; …; $\dfrac{2499}{2500}=1-\dfrac{1}{50^2}$ (có $49$ số hạng)
- $B=49-S$ với $S=\dfrac{1}{2^2}+\dfrac{1}{3^2}+\ldots+\dfrac{1}{50^2}$
Bước 2: $0<S<1$
- $\dfrac{1}{k^2}<\dfrac{1}{(k-1).k}=\dfrac{1}{k-1}-\dfrac{1}{k}$ $\Rightarrow S<1-\dfrac{1}{50}<1$
Vậy $48<B<49$ nên $B$ không phải là số nguyên.

##VD
Cho $A=\dfrac{1}{1.2}+\dfrac{1}{3.4}+\dfrac{1}{5.6}+\ldots+\dfrac{1}{99.100}$. Chứng minh rằng $\dfrac{7}{12}<A<\dfrac{5}{6}$.
Bài giải:
Bước 1: $A=\dfrac{1}{51}+\dfrac{1}{52}+\ldots+\dfrac{1}{100}$
- $A=\left(1-\dfrac{1}{2}\right)+\left(\dfrac{1}{3}-\dfrac{1}{4}\right)+\ldots+\left(\dfrac{1}{99}-\dfrac{1}{100}\right)$
- $A=\left(1+\dfrac{1}{2}+\dfrac{1}{3}+\ldots+\dfrac{1}{100}\right)-2.\left(\dfrac{1}{2}+\dfrac{1}{4}+\ldots+\dfrac{1}{100}\right)$
- $A=\left(1+\dfrac{1}{2}+\ldots+\dfrac{1}{100}\right)-\left(1+\dfrac{1}{2}+\ldots+\dfrac{1}{50}\right)$
Bước 2: Chia thành hai nhóm, mỗi nhóm $25$ số hạng
- $A_1=\dfrac{1}{51}+\ldots+\dfrac{1}{75}$: $\dfrac{25}{75}<A_1<\dfrac{25}{50}$, tức $\dfrac{1}{3}<A_1<\dfrac{1}{2}$
- $A_2=\dfrac{1}{76}+\ldots+\dfrac{1}{100}$: $\dfrac{25}{100}<A_2<\dfrac{25}{75}$, tức $\dfrac{1}{4}<A_2<\dfrac{1}{3}$
Vậy $\dfrac{1}{3}+\dfrac{1}{4}<A<\dfrac{1}{2}+\dfrac{1}{3}$, tức $\dfrac{7}{12}<A<\dfrac{5}{6}$.

### 1.2. Tổng các luỹ thừa: nhân với cơ số rồi trừ

##TC
$S=1+a+a^2+\ldots+a^n$ $\Rightarrow a.S-S=a^{n+1}-1$. Tổng các phân số $\dfrac{1}{a^k}$ cũng nhân với $a$ rồi trừ.
Cách dùng: nhân tổng với cơ số rồi trừ đi tổng ban đầu, các số hạng giống nhau triệt tiêu. Tử số tăng dần $1;2;3;\ldots$ thì làm hai lần.

##VD
Cho $C=\dfrac{1}{3}+\dfrac{1}{3^2}+\dfrac{1}{3^3}+\ldots+\dfrac{1}{3^{99}}$. Chứng minh rằng: $C<\dfrac{1}{2}$.
Bài giải:
Bước 1: Tính $2C$
- $3C=1+\dfrac{1}{3}+\dfrac{1}{3^2}+\ldots+\dfrac{1}{3^{98}}$
- $3C-C=1-\dfrac{1}{3^{99}}$ $\Rightarrow 2C=1-\dfrac{1}{3^{99}}$
Bước 2: So sánh
- $2C<1$ $\Rightarrow C<\dfrac{1}{2}$
Vậy $C<\dfrac{1}{2}$.

##VD
Cho $A=\dfrac{1}{7}+\dfrac{2}{7^2}+\dfrac{3}{7^3}+\ldots+\dfrac{99}{7^{99}}+\dfrac{100}{7^{100}}$. Chứng minh rằng $A<\dfrac{7}{36}$.
Bài giải:
Bước 1: Tính $6A$
- $7A=1+\dfrac{2}{7}+\dfrac{3}{7^2}+\ldots+\dfrac{100}{7^{99}}$
- $6A=7A-A=1+\dfrac{1}{7}+\dfrac{1}{7^2}+\ldots+\dfrac{1}{7^{99}}-\dfrac{100}{7^{100}}$
Bước 2: Đánh giá $S=1+\dfrac{1}{7}+\dfrac{1}{7^2}+\ldots+\dfrac{1}{7^{99}}$
- $7S-S=7-\dfrac{1}{7^{99}}$ $\Rightarrow 6S<7$ $\Rightarrow S<\dfrac{7}{6}$
Bước 3: Kết luận
- $6A<S<\dfrac{7}{6}$ $\Rightarrow A<\dfrac{7}{36}$
Vậy $A<\dfrac{7}{36}$.

# PHẦN 2. GIÁ TRỊ TUYỆT ĐỐI. BÌNH PHƯƠNG. CĂN BẬC HAI

### 2.1. Giá trị lớn nhất, nhỏ nhất nhờ biểu thức không âm

##TC
$|A|\ge0$; $A^2\ge0$; $\sqrt{A}\ge0$. Dấu "$=$" xảy ra khi $A=0$.
$m-|A|\le m$: giá trị lớn nhất là $m$. $m+|A|\ge m$: giá trị nhỏ nhất là $m$.
$|A|\ge A$. Dấu "$=$" xảy ra khi $A\ge0$.
Tử và mẫu cùng chứa biến: tách phần nguyên trước, rồi đánh giá mẫu.
Cách dùng: đánh giá từng phần không âm, rồi chỉ ra giá trị của biến để dấu "$=$" xảy ra.

##VD
a) Tìm giá trị lớn nhất của: $A=0{,}5-|x-3{,}5|$; $B=-|1{,}4-x|-2$.
b) Tìm giá trị nhỏ nhất của: $C=1{,}7+|3{,}4-x|$; $D=|x+2{,}8|-3$.
Bài giải:
Bước 1: Giá trị lớn nhất của $A$, $B$
- $|x-3{,}5|\ge0$ $\Rightarrow A\le0{,}5$; dấu "$=$" khi $x=3{,}5$
- $|1{,}4-x|\ge0$ $\Rightarrow B\le-2$; dấu "$=$" khi $x=1{,}4$
Bước 2: Giá trị nhỏ nhất của $C$, $D$
- $|3{,}4-x|\ge0$ $\Rightarrow C\ge1{,}7$; dấu "$=$" khi $x=3{,}4$
- $|x+2{,}8|\ge0$ $\Rightarrow D\ge-3$; dấu "$=$" khi $x=-2{,}8$
Vậy giá trị lớn nhất của $A$ là $0{,}5$, của $B$ là $-2$; giá trị nhỏ nhất của $C$ là $1{,}7$, của $D$ là $-3$.

##VD
Tìm giá trị lớn nhất của các biểu thức sau:
a) $C=19-\sqrt{2x+1}$
b) $A=4-|5x-2|-|3y+12|$
Bài giải:
Bước 1: Ý a
- $\sqrt{2x+1}\ge0$ $\Rightarrow C\le19$; dấu "$=$" khi $2x+1=0$, tức $x=-\dfrac{1}{2}$
Bước 2: Ý b
- $|5x-2|\ge0$, $|3y+12|\ge0$ $\Rightarrow A\le4$; dấu "$=$" khi $x=\dfrac{2}{5}$ và $y=-4$
Vậy giá trị lớn nhất của $C$ là $19$ khi $x=-\dfrac{1}{2}$; giá trị lớn nhất của $A$ là $4$ khi $x=\dfrac{2}{5}$, $y=-4$.

##VD
Cho biểu thức $A=(2x-5)^2-(15-6x)^2-|x-y-1|+2025$
a) Chứng tỏ $A\le2025$ với mọi giá trị của $x$, $y$.
b) Tìm $x$, $y$ để $A=2025$.
Bài giải:
Bước 1: Rút gọn $A$
- $15-6x=-3.(2x-5)$ $\Rightarrow(15-6x)^2=9.(2x-5)^2$
- $A=-8.(2x-5)^2-|x-y-1|+2025$
Bước 2: $A\le2025$
- $(2x-5)^2\ge0$, $|x-y-1|\ge0$ $\Rightarrow A\le2025$ với mọi $x$, $y$
Bước 3: Tìm $x$, $y$ để $A=2025$
- $A=2025$ khi $2x-5=0$ và $x-y-1=0$
- $x=\dfrac{5}{2}$ $\Rightarrow y=x-1=\dfrac{3}{2}$
Vậy $A\le2025$ với mọi $x$, $y$; $A=2025$ khi $x=\dfrac{5}{2}$, $y=\dfrac{3}{2}$.

##VD
Tìm giá trị lớn nhất của biểu thức $M=\dfrac{7-3|x+1|}{2|x+1|+5}$.
Bài giải:
Bước 1: Đánh giá tử và mẫu
- $|x+1|\ge0$ $\Rightarrow7-3|x+1|\le7$
- $|x+1|\ge0$ $\Rightarrow2|x+1|+5\ge5>0$
Bước 2: Đánh giá $M$
- $M\le\dfrac{7}{2|x+1|+5}$ (cùng mẫu dương, tử nhỏ hơn)
- $\dfrac{7}{2|x+1|+5}\le\dfrac{7}{5}$ (cùng tử dương, mẫu lớn hơn)
- Dấu "$=$" xảy ra khi $|x+1|=0$, tức $x=-1$
Vậy giá trị lớn nhất của $M$ là $\dfrac{7}{5}$ khi $x=-1$.

##VD
Tìm giá trị nhỏ nhất của các biểu thức sau:
a) $C=\left|x+\dfrac{1}{2}\right|-x+3$
b) $E=\dfrac{x^2+5}{x^2+7}$
c) $F=\dfrac{\sqrt{x}+2022}{\sqrt{x}+2023}$
Bài giải:
Bước 1: Ý a
- $\left|x+\dfrac{1}{2}\right|\ge x+\dfrac{1}{2}$ $\Rightarrow C\ge x+\dfrac{1}{2}-x+3=\dfrac{7}{2}$
- Dấu "$=$" xảy ra khi $x+\dfrac{1}{2}\ge0$, tức $x\ge-\dfrac{1}{2}$
Bước 2: Ý b
- $E=\dfrac{(x^2+7)-2}{x^2+7}=1-\dfrac{2}{x^2+7}$
- $x^2+7\ge7$ $\Rightarrow\dfrac{2}{x^2+7}\le\dfrac{2}{7}$ $\Rightarrow E\ge1-\dfrac{2}{7}=\dfrac{5}{7}$
- Dấu "$=$" xảy ra khi $x=0$
Bước 3: Ý c
- Điều kiện: $x\ge0$
- $F=\dfrac{(\sqrt{x}+2023)-1}{\sqrt{x}+2023}=1-\dfrac{1}{\sqrt{x}+2023}$
- $\sqrt{x}+2023\ge2023$ $\Rightarrow\dfrac{1}{\sqrt{x}+2023}\le\dfrac{1}{2023}$ $\Rightarrow F\ge1-\dfrac{1}{2023}=\dfrac{2022}{2023}$
- Dấu "$=$" xảy ra khi $x=0$
Vậy giá trị nhỏ nhất của $C$ là $\dfrac{7}{2}$ khi $x\ge-\dfrac{1}{2}$; của $E$ là $\dfrac{5}{7}$ khi $x=0$; của $F$ là $\dfrac{2022}{2023}$ khi $x=0$.

### 2.2. Bất đẳng thức $|a|+|b|\ge|a+b|$

##TC
$|a|+|b|\ge|a+b|$. Dấu "$=$" xảy ra khi $a.b\ge0$ ($a$, $b$ cùng dấu hoặc có số bằng $0$).
$|a|=|-a|$, ví dụ $|x-1|=|1-x|$.
Cách dùng: đổi dấu bên trong một giá trị tuyệt đối để khi cộng hai biểu thức thì mất $x$.

##VD
Tìm GTNN hoặc GTLN của biểu thức sau: $E=|x+5|+|1-x|+4$
Bài giải:
Bước 1: Đánh giá
- $|x+5|+|1-x|\ge|x+5+1-x|=6$ $\Rightarrow E\ge10$
Bước 2: Dấu "$=$"
- Dấu "$=$" xảy ra khi $(x+5).(1-x)\ge0$, tức $-5\le x\le1$
Vậy giá trị nhỏ nhất của $E$ là $10$ khi $-5\le x\le1$ ($E$ không có giá trị lớn nhất).

##VD
Tìm giá trị lớn nhất của biểu thức $P=\dfrac{|x+2|+|x-1|+15}{|x+2|+|x-1|+3}$.
Bài giải:
Bước 1: Tách phần nguyên
- $P=1+\dfrac{12}{|x+2|+|x-1|+3}$
Bước 2: Đánh giá mẫu
- $|x+2|+|x-1|=|x+2|+|1-x|\ge|x+2+1-x|=3$
- $|x+2|+|x-1|+3\ge6$
- Dấu "$=$" xảy ra khi $(x+2).(1-x)\ge0$, tức $-2\le x\le1$
Bước 3: Đánh giá $P$
- $\dfrac{12}{|x+2|+|x-1|+3}\le\dfrac{12}{6}=2$ $\Rightarrow P\le3$
Vậy giá trị lớn nhất của $P$ là $3$ khi $-2\le x\le1$.

### 2.3. Tổng các số không âm bằng 0. Hai vế cùng bằng một số

##TC
Tổng các số không âm bằng $0$ thì từng số bằng $0$: $|A|+B^2+\sqrt{C}=0$ $\Rightarrow A=0$, $B=0$, $C=0$.
Vế trái $\ge m$, vế phải $\le m$ mà hai vế bằng nhau thì cả hai vế cùng bằng $m$.
Cách dùng: đánh giá riêng từng vế, rồi cho các dấu "$=$" xảy ra cùng lúc.

##VD
Tìm $x$, $y$, $z$ biết: $|2x-y|+(x+2z)^2=-\sqrt{x-1}$
Bài giải:
Bước 1: Đánh giá hai vế
- Vế trái: $|2x-y|+(x+2z)^2\ge0$
- Vế phải: $-\sqrt{x-1}\le0$
Bước 2: Hai vế cùng bằng $0$
- $\sqrt{x-1}=0$ $\Rightarrow x=1$
- $|2x-y|=0$ $\Rightarrow y=2x=2$
- $(x+2z)^2=0$ $\Rightarrow z=-\dfrac{x}{2}=-\dfrac{1}{2}$
Vậy $x=1$; $y=2$; $z=-\dfrac{1}{2}$.

##VD
Tìm các số $x$, $y$ biết $|y-3|+5=\dfrac{10}{(2x+6)^2+2}$
Bài giải:
Bước 1: Đánh giá hai vế
- Vế trái: $|y-3|+5\ge5$
- Vế phải: $(2x+6)^2+2\ge2$ $\Rightarrow\dfrac{10}{(2x+6)^2+2}\le5$
Bước 2: Hai vế cùng bằng $5$
- $|y-3|=0$ $\Rightarrow y=3$
- $(2x+6)^2=0$ $\Rightarrow x=-3$
Vậy $x=-3$; $y=3$.

##VD
Tìm các cặp số nguyên $x$, $y$ thoả mãn: $|x-5|+|1-x|=\dfrac{12}{|y+1|+3}$
Bài giải:
Bước 1: Đánh giá hai vế
- Vế trái: $|x-5|+|1-x|\ge|x-5+1-x|=4$; dấu "$=$" khi $(x-5).(1-x)\ge0$, tức $1\le x\le5$
- Vế phải: $|y+1|+3\ge3$ $\Rightarrow\dfrac{12}{|y+1|+3}\le4$; dấu "$=$" khi $y=-1$
Bước 2: Hai vế cùng bằng $4$
- $y=-1$
- $1\le x\le5$, $x$ là số nguyên $\Rightarrow x\in\{1;2;3;4;5\}$
Vậy $y=-1$ và $x\in\{1;2;3;4;5\}$.

### 2.4. Xét dấu của $x$ để bỏ dấu giá trị tuyệt đối

##TC
$|A|=A$ khi $A\ge0$; $|A|=-A$ khi $A<0$.
Cách dùng: một vế là tổng các giá trị tuyệt đối nên không âm, suy ra vế kia không âm. Từ đó biết dấu của $x$ và bỏ được mọi dấu giá trị tuyệt đối cùng lúc.

##VD
Tìm $x$, biết: $\left|x-\dfrac{1}{3}\right|+\left|x-\dfrac{1}{15}\right|+\left|x-\dfrac{1}{35}\right|+\left|x-\dfrac{1}{63}\right|+\ldots+\left|x-\dfrac{1}{399}\right|=-11x$
Bài giải:
Bước 1: Dấu của $x$
- Vế trái $\ge0$ $\Rightarrow-11x\ge0$ $\Rightarrow x\le0$
- Khi đó các hiệu $x-\dfrac{1}{3}$, $x-\dfrac{1}{15}$, …, $x-\dfrac{1}{399}$ đều âm
Bước 2: Bỏ dấu giá trị tuyệt đối
- $3=1.3$; $15=3.5$; $35=5.7$; …; $399=19.21$ nên vế trái có $10$ số hạng
- $\left(\dfrac{1}{3}+\dfrac{1}{15}+\ldots+\dfrac{1}{399}\right)-10x=-11x$
- $x=-\left(\dfrac{1}{1.3}+\dfrac{1}{3.5}+\ldots+\dfrac{1}{19.21}\right)$
Bước 3: Tính tổng
- $\dfrac{2}{n.(n+2)}=\dfrac{1}{n}-\dfrac{1}{n+2}$
- $\dfrac{1}{1.3}+\dfrac{1}{3.5}+\ldots+\dfrac{1}{19.21}=\dfrac{1}{2}.\left(1-\dfrac{1}{21}\right)=\dfrac{10}{21}$
Vậy $x=-\dfrac{10}{21}$.

# PHẦN 3. TÌM $x$. SỐ NGUYÊN. CHIA HẾT

### 3.1. Luỹ thừa: đặt thừa số chung, đưa về cùng cơ số

##TC
$a^{m+n}=a^m.a^n$. Với $a\ne0$, $a\ne\pm1$: $a^m=a^n$ $\Rightarrow m=n$.
Cách dùng: viết các luỹ thừa theo luỹ thừa có số mũ nhỏ nhất rồi đặt nó làm thừa số chung.

##VD
Tìm $x$, biết: $3^{x-1}+5.3^x=432$
Bài giải:
Bước 1: Đặt thừa số chung $3^{x-1}$
- $3^{x-1}+5.3.3^{x-1}=432$ $\Rightarrow16.3^{x-1}=432$ $\Rightarrow3^{x-1}=27$
Bước 2: Đưa về cùng cơ số
- $3^{x-1}=3^3$ $\Rightarrow x-1=3$
Vậy $x=4$.

### 3.2. Thêm bớt để xuất hiện thừa số chung

##TC
Các phân số có "tử + mẫu" (hoặc "tử − mẫu") bằng nhau: cộng hoặc trừ $1$ ở mỗi phân số để các tử giống nhau.
$A.B=0$ mà $B\ne0$ $\Rightarrow A=0$.
Cách dùng: chuyển hết về một vế; thêm bớt sao cho tổng các số thêm vào bằng $0$; đặt thừa số chung.

##VD
Tìm $x$, biết: $\dfrac{x-1}{2024}+\dfrac{x-2}{2023}-\dfrac{x-3}{2022}=\dfrac{x-4}{2021}$
Bài giải:
Bước 1: Trừ $1$ ở mỗi phân số
- $\left(\dfrac{x-1}{2024}-1\right)+\left(\dfrac{x-2}{2023}-1\right)-\left(\dfrac{x-3}{2022}-1\right)-\left(\dfrac{x-4}{2021}-1\right)=0$
- $(x-2025).\left(\dfrac{1}{2024}+\dfrac{1}{2023}-\dfrac{1}{2022}-\dfrac{1}{2021}\right)=0$
Bước 2: Thừa số thứ hai khác $0$
- $\dfrac{1}{2024}<\dfrac{1}{2022}$, $\dfrac{1}{2023}<\dfrac{1}{2021}$ $\Rightarrow\dfrac{1}{2024}+\dfrac{1}{2023}-\dfrac{1}{2022}-\dfrac{1}{2021}<0$
- Do đó $x-2025=0$
Vậy $x=2025$.

### 3.3. Đưa về tích bằng một số nguyên

##TC
$x$, $y$ nguyên và $A.B=k$ ($k$ là số nguyên) thì $A$, $B$ là các ước của $k$.
Cách dùng: nhóm các số hạng để đặt thừa số chung, đưa về dạng "tích = số"; lập bảng các ước.

##VD
Tìm tất cả các cặp số nguyên $(x;y)$ thỏa mãn:
a) $2xy+6x^2-y-3x=7$.
b) $4x-xy+y=7$.
Bài giải:
Bước 1: Ý a
- $y.(2x-1)+3x.(2x-1)=7$ $\Rightarrow(2x-1).(3x+y)=7$
- $\begin{array}{|c|c|c|c|c|}\hline 2x-1&1&-1&7&-7\\\hline 3x+y&7&-7&1&-1\\\hline x&1&0&4&-3\\\hline y&4&-7&-11&8\\\hline\end{array}$
Bước 2: Ý b
- $x.(4-y)-(4-y)=7-4$ $\Rightarrow(x-1).(4-y)=3$
- $\begin{array}{|c|c|c|c|c|}\hline x-1&1&-1&3&-3\\\hline 4-y&3&-3&1&-1\\\hline x&2&0&4&-2\\\hline y&1&7&3&5\\\hline\end{array}$
Vậy a) $(x;y)\in\{(1;4);(0;-7);(4;-11);(-3;8)\}$; b) $(x;y)\in\{(2;1);(0;7);(4;3);(-2;5)\}$.

### 3.4. Phân thức nhận giá trị nguyên

##TC
$\dfrac{x+a}{x+b}=1+\dfrac{a-b}{x+b}$. Với $x$ nguyên: phân thức có giá trị nguyên khi $x+b$ là ước của $a-b$.
Cách dùng: tách phần nguyên; liệt kê các ước của tử; chọn ước cho giá trị nhỏ nhất (lớn nhất).
Hệ số của biến ở tử khác ở mẫu: viết tử thành bội của mẫu cộng một số, ví dụ $10n+7=2.(5n-1)+9$.

##VD
a) Cho $P=\dfrac{x+2}{x-3}$. Tìm $x$ nguyên để $P$ có giá trị nguyên nhỏ nhất.
b) Cho $P=\dfrac{x+1}{x-2}$. Tìm $x$ nguyên để $P$ có giá trị nguyên lớn nhất.
Bài giải:
Bước 1: Ý a
- $P=1+\dfrac{5}{x-3}$; $P$ nguyên khi $x-3\in\{1;-1;5;-5\}$
- $\dfrac{5}{x-3}$ nhỏ nhất bằng $-5$ khi $x-3=-1$ $\Rightarrow x=2$, $P=-4$
Bước 2: Ý b
- $P=1+\dfrac{3}{x-2}$; $P$ nguyên khi $x-2\in\{1;-1;3;-3\}$
- $\dfrac{3}{x-2}$ lớn nhất bằng $3$ khi $x-2=1$ $\Rightarrow x=3$, $P=4$
Vậy a) $x=2$ (khi đó $P=-4$); b) $x=3$ (khi đó $P=4$).

##VD
Tìm các số tự nhiên $n$ để các biểu thức sau nhận giá trị nguyên:
a) $A=\dfrac{10n+7}{5n-1}$
b) $B=\dfrac{1-6n}{2n-3}$
Bài giải:
Bước 1: Ý a
- $A=\dfrac{2.(5n-1)+9}{5n-1}=2+\dfrac{9}{5n-1}$
- $A$ nguyên khi $5n-1\in\{1;-1;3;-3;9;-9\}$
- $5n\in\{2;0;4;-2;10;-8\}$, $n$ là số tự nhiên $\Rightarrow n\in\{0;2\}$
Bước 2: Ý b
- $B=\dfrac{-3.(2n-3)-8}{2n-3}=-3-\dfrac{8}{2n-3}$
- $B$ nguyên khi $2n-3$ là ước của $8$; $2n-3$ là số lẻ $\Rightarrow2n-3\in\{1;-1\}$
- $2n\in\{4;2\}$ $\Rightarrow n\in\{2;1\}$
Vậy a) $n\in\{0;2\}$; b) $n\in\{1;2\}$.

### 3.5. Chia hết: ghép nhóm các số hạng

##TC
Tổng các luỹ thừa liên tiếp: ghép $k$ số hạng liên tiếp thành một nhóm, mỗi nhóm có chung một thừa số.
$A\ \vdots\ m$, $A\ \vdots\ n$ mà $m$, $n$ nguyên tố cùng nhau $\Rightarrow A\ \vdots\ (m.n)$.
Cách dùng: phân tích số chia thành tích các số nguyên tố cùng nhau; với mỗi số tìm cách ghép nhóm phù hợp (số số hạng phải chia hết cho số số hạng của một nhóm).

##VD
Cho $A=5+5^2+5^3+\ldots+5^{2028}$. Chứng tỏ rằng $A$ chia hết cho $806$.
Bài giải:
Bước 1: $A\ \vdots\ 31$
- $2028=3.676$: ghép $3$ số hạng một nhóm, $5+5^2+5^3=155=5.31$
- $A=155.(1+5^3+5^6+\ldots+5^{2025})$ $\Rightarrow A\ \vdots\ 31$
Bước 2: $A\ \vdots\ 26$
- $2028=4.507$: ghép $4$ số hạng một nhóm, $5+5^2+5^3+5^4=780=26.30$
- $A=780.(1+5^4+5^8+\ldots+5^{2024})$ $\Rightarrow A\ \vdots\ 26$
Vậy $A\ \vdots\ 806$ (vì $806=26.31$, mà $26$ và $31$ nguyên tố cùng nhau).

### 3.6. Số chính phương

##TC
Số chính phương là bình phương của một số tự nhiên.
Số nằm giữa hai số chính phương liên tiếp $k^2$ và $(k+1)^2$ thì không là số chính phương.
Cách dùng: tính phần cố định; thử lần lượt từ giá trị nhỏ nhất, dừng ở giá trị đầu tiên thoả mãn.

##VD
Tìm số tự nhiên $n$ nhỏ nhất và $n>6$ để $2^6+2^9+2^n$ là số chính phương.
Bài giải:
Bước 1: Tính phần cố định
- $2^6+2^9=64+512=576$
Bước 2: Thử $n=7;8;9;10$
- $n=7$: $576+128=704$, mà $26^2<704<27^2$ (loại)
- $n=8$: $576+256=832$, mà $28^2<832<29^2$ (loại)
- $n=9$: $576+512=1088$, mà $32^2<1088<33^2$ (loại)
- $n=10$: $576+1024=1600=40^2$ (thoả mãn)
Vậy $n=10$.

### 3.7. Chặn giá trị của ẩn nguyên

##TC
Tổng các số không âm bằng $k$ thì mỗi số không vượt quá $k$.
Cách dùng: chặn số hạng lớn nhanh nhất (luỹ thừa bậc cao) trước, chỉ còn vài giá trị để thử.

##VD
Tìm $x,y$ nguyên thỏa mãn $|x-5|^{2024}+2y^2=3$.
Bài giải:
Bước 1: Chặn $|x-5|$
- $2y^2\ge0$ $\Rightarrow|x-5|^{2024}\le3$ $\Rightarrow|x-5|\in\{0;1\}$ (vì $2^{2024}>3$)
Bước 2: Xét từng trường hợp
- $|x-5|=0$: $2y^2=3$ (loại vì $y$ nguyên)
- $|x-5|=1$: $2y^2=2$ $\Rightarrow y=1$ hoặc $y=-1$; $x=6$ hoặc $x=4$
Vậy $(x;y)\in\{(6;1);(6;-1);(4;1);(4;-1)\}$.

# PHẦN 4. PHÂN SỐ: ĐÁNH GIÁ VÀ BIẾN ĐỔI CÓ ĐIỀU KIỆN

### 4.1. Chứng minh giá trị của biểu thức không phải là số nguyên

##TC
Muốn chứng minh $A$ không là số nguyên: chỉ ra $n<A<n+1$ với $n$ là số nguyên.
Cùng tử dương: mẫu nhỏ hơn thì phân số lớn hơn. Với $a,b,c>0$: $\dfrac{a}{a+b}>\dfrac{a}{a+b+c}$.
Cách dùng: chặn dưới bằng cách tăng mẫu lên $a+b+c$; chặn trên bằng cách viết $\dfrac{a}{a+b}=1-\dfrac{b}{a+b}$ rồi lại tăng mẫu.

##VD
Cho ba số thực $a,b,c>0$. Chứng minh rằng $M=\dfrac{a}{a+b}+\dfrac{b}{b+c}+\dfrac{c}{c+a}$ có giá trị không nguyên.
Bài giải:
Bước 1: $M>1$
- $\dfrac{a}{a+b}>\dfrac{a}{a+b+c}$; $\dfrac{b}{b+c}>\dfrac{b}{a+b+c}$; $\dfrac{c}{c+a}>\dfrac{c}{a+b+c}$
- Cộng lại: $M>\dfrac{a+b+c}{a+b+c}=1$
Bước 2: $M<2$
- $\dfrac{a}{a+b}=1-\dfrac{b}{a+b}<1-\dfrac{b}{a+b+c}$
- Tương tự: $\dfrac{b}{b+c}<1-\dfrac{c}{a+b+c}$; $\dfrac{c}{c+a}<1-\dfrac{a}{a+b+c}$
- Cộng lại: $M<3-\dfrac{a+b+c}{a+b+c}=2$
Vậy $1<M<2$ nên $M$ không là số nguyên.

##VD
Cho các số nguyên dương $a$, $b$, $c$ thỏa mãn $a+b+c=2025$. Chứng minh rằng giá trị của biểu thức sau không phải là một số nguyên: $A=\dfrac{a}{2025-c}+\dfrac{b}{2025-a}+\dfrac{c}{2025-b}$
Bài giải:
Bước 1: Đưa về câu 25
- $2025-c=a+b$; $2025-a=b+c$; $2025-b=c+a$
- $A=\dfrac{a}{a+b}+\dfrac{b}{b+c}+\dfrac{c}{c+a}$
Bước 2: Kẹp $A$ giữa hai số nguyên liên tiếp
- $a,b,c>0$ $\Rightarrow1<A<2$ (câu 25)
Vậy $A$ không phải là số nguyên.

### 4.2. Sắp thứ tự các số để chặn giá trị

##TC
Vai trò của $a$, $b$, $c$ như nhau thì được giả sử $a\le b\le c$. Khi đó $\dfrac{1}{a}\ge\dfrac{1}{b}\ge\dfrac{1}{c}$ nên $\dfrac{1}{a}+\dfrac{1}{b}+\dfrac{1}{c}\le\dfrac{3}{a}$.
Cách dùng: chặn số nhỏ nhất trước, rồi lần lượt chặn các số còn lại.

##VD
Cho các số tự nhiên $a;b;c\ne0$ thỏa mãn $\dfrac{28}{29}<\dfrac{1}{a}+\dfrac{1}{b}+\dfrac{1}{c}<1$. Tính tổng $T=a+b+c$.
Bài giải:
Giả sử $a\le b\le c$.
Bước 1: Chặn $a$
- $\dfrac{1}{a}<1$ $\Rightarrow a\ge2$
- $\dfrac{28}{29}<\dfrac{3}{a}$ $\Rightarrow a<\dfrac{87}{28}$ $\Rightarrow a\in\{2;3\}$
Bước 2: $a=3$ (loại)
- $b=c=3$: tổng bằng $1$ (loại)
- $c\ge4$: tổng không quá $\dfrac{1}{3}+\dfrac{1}{3}+\dfrac{1}{4}=\dfrac{11}{12}<\dfrac{28}{29}$ (loại)
Bước 3: $a=2$
- $\dfrac{27}{58}<\dfrac{1}{b}+\dfrac{1}{c}<\dfrac{1}{2}$
- $\dfrac{1}{b}<\dfrac{1}{2}$ và $\dfrac{27}{58}<\dfrac{2}{b}$ $\Rightarrow2<b<\dfrac{116}{27}$ $\Rightarrow b\in\{3;4\}$
- $b=3$: $\dfrac{23}{174}<\dfrac{1}{c}<\dfrac{1}{6}$ $\Rightarrow6<c<\dfrac{174}{23}$ $\Rightarrow c=7$
- $b=4$: $\dfrac{25}{116}<\dfrac{1}{c}<\dfrac{1}{4}$ $\Rightarrow4<c<\dfrac{116}{25}$ (không có $c$)
Vậy ba số là $2;3;7$ và $T=2+3+7=12$.

### 4.3. Dùng điều kiện $abc=1$

##TC
Có $abc=1$: nhân cả tử và mẫu của một phân số với $a$ (hoặc $ab$) rồi thay $abc=1$ để các mẫu giống nhau.

##VD
Cho các số thực $a,b,c$ thỏa mãn $abc=1$.
Tính giá trị biểu thức $\dfrac{1}{ab+a+1}+\dfrac{1}{bc+b+1}+\dfrac{1}{ca+c+1}$.
Bài giải:
Bước 1: Đưa về cùng mẫu $ab+a+1$
- $\dfrac{1}{bc+b+1}=\dfrac{a}{abc+ab+a}=\dfrac{a}{ab+a+1}$
- $\dfrac{1}{ca+c+1}=\dfrac{ab}{a.abc+abc+ab}=\dfrac{ab}{ab+a+1}$
Bước 2: Cộng ba phân số
- $\dfrac{1}{ab+a+1}+\dfrac{a}{ab+a+1}+\dfrac{ab}{ab+a+1}=\dfrac{1+a+ab}{ab+a+1}=1$
Vậy giá trị của biểu thức bằng $1$.
