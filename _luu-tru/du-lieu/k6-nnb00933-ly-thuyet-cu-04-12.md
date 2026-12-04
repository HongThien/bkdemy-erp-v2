# Bản cũ trước khi chuyển ví dụ sang dạng 04/12

## NNB00933.ly_thuyet

##TC
**Số dư.** Số tự nhiên $x$ chia cho $a$ dư $m$ ($0<m<a$) nghĩa là $x=a.q+m$ với $q\in\mathbb{N}$. Khi đó $x+(a-m)=a.(q+1)$ chia hết cho $a$: cộng vào $x$ phần còn thiếu $a-m$ thì được số chia hết cho $a$.
**Ba phép chia có cùng phần còn thiếu.** Nếu $x$ chia $a$ dư $m$, chia $b$ dư $n$, chia $c$ dư $p$ và $a-m=b-n=c-p=s$ thì $x+s$ chia hết cho cả $a$, $b$, $c$, tức là $x+s\in\text{BC}(a,b,c)$.
Ngược lại, mọi bội chung $t$ khác 0 của $a$, $b$, $c$ đều cho $t-s$ chia $a$ dư $m$, chia $b$ dư $n$, chia $c$ dư $p$ (vì $t=a.u$ với $u\geq 1$ thì $t-s=a.(u-1)+m$).
**Số nhỏ nhất.** $x+s=\text{BCNN}(a,b,c)$ nên $x=\text{BCNN}(a,b,c)-s$.
**Có thêm điều kiện về số chữ số hoặc khoảng giá trị.** Liệt kê $\text{BC}(a,b,c)=\text{B}(\text{BCNN}(a,b,c))$ rồi chọn $x+s$ thoả điều kiện, từ đó tìm $x$.

##PP
**Bước 1.** Tính ba phần còn thiếu $a-m$, $b-n$, $c-p$ và kiểm tra chúng bằng nhau (cùng bằng $s$).
**Bước 2.** Suy ra $x+s$ chia hết cho $a$, $b$, $c$ nên $x+s\in\text{BC}(a,b,c)$.
**Bước 3.** Phân tích $a$, $b$, $c$ ra thừa số nguyên tố, tìm $\text{BCNN}(a,b,c)$ (thừa số chung và riêng, số mũ lớn nhất).
**Bước 4.** Số nhỏ nhất: $x=\text{BCNN}(a,b,c)-s$; nếu có điều kiện thêm thì liệt kê bội chung và chọn.
**Bước 5.** Thử lại bằng cách chia $x$ cho $a$, $b$, $c$.

##CY
Nếu ba phần còn thiếu không bằng nhau thì không dùng được ngay $x+s$; có thể liệt kê lần lượt các số chia cho số chia lớn nhất có đúng số dư đề cho rồi kiểm tra hai phép chia còn lại, hoặc dùng cách nhân $x$ lên để các phép chia có cùng phần còn thiếu (nhớ thử lại).
Cần $x\geq0$: vì $\text{BCNN}(a,b,c)\geq a>s$ nên $x=\text{BCNN}(a,b,c)-s$ luôn là số tự nhiên khi $s=a-m<a$.
Khi đề yêu cầu số có ba chữ số, nhớ $x\geq100$ nên $x+s\geq100+s$.

##VD
Tìm số tự nhiên nhỏ nhất, biết số đó chia cho 8 dư 6, chia cho 12 dư 10 và chia cho 15 dư 13.
**Hướng dẫn giải:**
Gọi số cần tìm là $x$.
Vì $x$ chia 8 dư 6 nên $x+(8-6)=x+2$ chia hết cho 8.
Vì $x$ chia 12 dư 10 nên $x+(12-10)=x+2$ chia hết cho 12.
Vì $x$ chia 15 dư 13 nên $x+(15-13)=x+2$ chia hết cho 15.
Suy ra $x+2\in\text{BC}(8,12,15)$.
Ta có $8=2^3$, $12=2^2.3$, $15=3.5$ nên $\text{BCNN}(8,12,15)=2^3.3.5=120$.
Vì $x$ nhỏ nhất nên $x+2=120$, suy ra $x=120-2=118$.
Thử lại: $118=8.14+6$, $118=12.9+10$, $118=15.7+13$.
Vậy số cần tìm là 118.

##VD
Tìm số tự nhiên có ba chữ số nhỏ nhất, biết số đó chia cho 6 dư 1, chia cho 8 dư 3 và chia cho 9 dư 4.
**Hướng dẫn giải:**
Gọi số cần tìm là $x$.
Vì $x$ chia 6 dư 1 nên $x+(6-1)=x+5$ chia hết cho 6; tương tự $x+(8-3)=x+5$ chia hết cho 8 và $x+(9-4)=x+5$ chia hết cho 9.
Suy ra $x+5\in\text{BC}(6,8,9)$.
Ta có $6=2.3$, $8=2^3$, $9=3^2$ nên $\text{BCNN}(6,8,9)=2^3.3^2=72$.
Do đó $x+5\in\text{B}(72)=\{0;72;144;216;\dots\}$.
Vì $x$ có ba chữ số nên $x\geq100$, suy ra $x+5\geq105$. Số nhỏ nhất thoả mãn là $x+5=144$, nên $x=144-5=139$.
Thử lại: $139=6.23+1$, $139=8.17+3$, $139=9.15+4$.
Vậy số cần tìm là 139.
