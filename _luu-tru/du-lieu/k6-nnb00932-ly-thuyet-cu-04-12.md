# Bản cũ trước khi viết lại 04/12

## NNB00932.ly_thuyet

##TC
**Số dư.** Số tự nhiên $x$ chia cho $a$ dư $m$ ($0<m<a$) nghĩa là $x=a.q+m$ với $q\in\mathbb{N}$. Khi đó $x+(a-m)=a.q+a=a.(q+1)$ chia hết cho $a$: cộng vào $x$ phần còn thiếu $a-m$ thì được số chia hết cho $a$.
**Hai phần còn thiếu bằng nhau.** Nếu $x$ chia $a$ dư $m$, chia $b$ dư $n$ và $a-m=b-n=s$ thì $x+s$ chia hết cho cả $a$ và $b$, tức là $x+s\in\text{BC}(a,b)$.
Ngược lại, mọi bội chung $c$ khác 0 của $a$ và $b$ đều cho $c-s$ chia $a$ dư $m$ và chia $b$ dư $n$ (vì $c=a.u$ với $u\geq 1$ thì $c-s=a.(u-1)+m$).
**Số nhỏ nhất.** $x$ nhỏ nhất khi $x+s$ là bội chung nhỏ nhất khác 0, tức là $x+s=\text{BCNN}(a,b)$ và $x=\text{BCNN}(a,b)-s$.
**Hai phần còn thiếu khác nhau.** Chọn số $t$ (thường là 2 hoặc 3) sao cho $t.m<a$, $t.n<b$ và $a-t.m=b-t.n=s$. Khi đó $t.x+s$ chia hết cho cả $a$ và $b$ (vì $t.x=a.(t.q)+t.m$), nên $t.x+s\in\text{BC}(a,b)$.

##PP
**Bước 1.** Tính phần còn thiếu của từng phép chia: $s_1=a-m$, $s_2=b-n$.
**Bước 2.** Nếu $s_1=s_2=s$ thì $x+s\in\text{BC}(a,b)$; tìm $\text{BCNN}(a,b)$ bằng cách phân tích ra thừa số nguyên tố.
**Bước 3.** Số nhỏ nhất: $x+s=\text{BCNN}(a,b)$, suy ra $x=\text{BCNN}(a,b)-s$.
**Bước 4.** Thử lại: chia $x$ cho $a$ và cho $b$ xem có đúng số dư đề cho không.
Nếu $s_1\neq s_2$: nhân $x$ lên $t$ lần để hai phần còn thiếu bằng nhau, rồi lấy lần lượt các bội chung, tính $x$ và thử lại; số đầu tiên thoả là số nhỏ nhất. Không tìm được $t$ thì liệt kê lần lượt các số chia cho số chia lớn hơn có đúng số dư đề cho, số đầu tiên có cả số dư còn lại là số cần tìm.

##CY
Bước thử lại rất quan trọng, nhất là khi phải nhân $x$ lên $t$ lần: có thể bội chung nhỏ nhất của $a$ và $b$ trừ đi $s$ chưa chia hết cho $t$ (không ra $x$ tự nhiên), hoặc $x$ tính ra chưa đúng số dư, khi đó phải lấy bội chung kế tiếp.
Số dư luôn nhỏ hơn số chia; đề cho số dư $m\geq a$ là sai.
Từ $x+s=\text{BCNN}(a,b)$, tìm $x$ bằng quy tắc tìm số hạng chưa biết (lấy tổng trừ đi số hạng đã biết).

##VD
Tìm số tự nhiên nhỏ nhất, biết số đó chia cho 6 dư 4 và chia cho 10 dư 8.
**Hướng dẫn giải:**
Gọi số cần tìm là $x$.
Vì $x$ chia cho 6 dư 4 nên $x+(6-4)=x+2$ chia hết cho 6.
Vì $x$ chia cho 10 dư 8 nên $x+(10-8)=x+2$ chia hết cho 10.
Suy ra $x+2\in\text{BC}(6,10)$.
Ta có $6=2.3$, $10=2.5$ nên $\text{BCNN}(6,10)=2.3.5=30$.
Vì $x$ nhỏ nhất nên $x+2$ là bội chung nhỏ nhất khác 0, tức là $x+2=30$, suy ra $x=30-2=28$.
Thử lại: $28=6.4+4$ và $28=10.2+8$.
Vậy số cần tìm là 28.

##VD
Tìm số tự nhiên nhỏ nhất, biết số đó chia cho 5 dư 2 và chia cho 7 dư 3.
**Hướng dẫn giải:**
Gọi số cần tìm là $x$. Hai phần còn thiếu là $5-2=3$ và $7-3=4$, khác nhau nên ta nhân $x$ với 2.
Vì $x=5.p+2$ nên $2x=10p+4$, suy ra $2x+1=10p+5=5.(2p+1)$ chia hết cho 5.
Vì $x=7.q+3$ nên $2x=14q+6$, suy ra $2x+1=14q+7=7.(2q+1)$ chia hết cho 7.
Do đó $2x+1\in\text{BC}(5,7)=\text{B}(35)=\{0;35;70;\dots\}$.
Vì $2x+1$ khác 0 và $x$ nhỏ nhất nên $2x+1=35$, suy ra $2x=35-1=34$ và $x=34:2=17$.
Thử lại: $17=5.3+2$ và $17=7.2+3$.
Vì 35 là bội chung nhỏ nhất khác 0 nên không có số nào nhỏ hơn 17 thoả mãn.
Vậy số cần tìm là 17.

## NDB04104.ly_thuyet



## NDB04104.vi_du


