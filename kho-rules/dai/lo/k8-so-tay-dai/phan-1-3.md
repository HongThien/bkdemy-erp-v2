# PHẦN 1. RÚT GỌN BIỂU THỨC

### 1.1. Rút gọn biểu thức một biến

##TC
Nhân đa thức với đa thức và thu gọn các hạng tử đồng dạng trước, sau đó mới dùng điều kiện của đề.
Điều kiện có phân số thì nhân lên cho gọn: $x=\dfrac{1}{2}a+\dfrac{1}{2}b+\dfrac{1}{2}c$ viết thành $2x=a+b+c$.

##VD
Cho biểu thức $M=(x-a)(x-b)+(x-b)(x-c)+(x-c)(x-a)+x^2$. Tính $M$ theo $a$, $b$, $c$ biết rằng $x=\dfrac{1}{2}a+\dfrac{1}{2}b+\dfrac{1}{2}c$.
Bài giải:
Bước 1: Khai triển và thu gọn
- $(x-a)(x-b)=x^2-(a+b)x+ab$
- $(x-b)(x-c)=x^2-(b+c)x+bc$
- $(x-c)(x-a)=x^2-(c+a)x+ca$
- $M=4x^2-2(a+b+c)x+ab+bc+ca$
Bước 2: Dùng điều kiện $2x=a+b+c$
- $2(a+b+c)x=2.2x.x=4x^2$
- $M=4x^2-4x^2+ab+bc+ca$
Vậy $M=ab+bc+ca$.

### 1.2. Tính giá trị biểu thức một biến

##TC
Hệ số lặp lại nhiều lần và hơn (kém) giá trị của biến đúng $1$ đơn vị thì viết hệ số theo biến: $x=2025$ thì $2026=x+1$.
Sau khi thay, các hạng tử triệt tiêu từng cặp.

##VD
Tính giá trị của biểu thức sau với $x=2025$:
$M=x^{10}-2026x^9+2026x^8-2026x^7+\ldots-2026x^3+2026x^2-2026x+2026$.
Bài giải:
Bước 1: Viết $2026$ theo $x$
- $x=2025$ $\Rightarrow 2026=x+1$
Bước 2: Thay vào $M$
- $M=x^{10}-(x+1)x^9+(x+1)x^8-\ldots+(x+1)x^2-(x+1)x+(x+1)$
- $M=x^{10}-x^{10}-x^9+x^9+x^8-\ldots+x^3+x^2-x^2-x+x+1$
- Các hạng tử triệt tiêu từng cặp, chỉ còn lại số $1$.
Vậy $M=1$.

# PHẦN 2. CÁC BÀI TOÁN NÂNG CAO VỀ ĐA THỨC

### 2.1. Tìm số dư trong phép chia Đa thức

##TC
Đa thức bị chia $=$ đa thức chia $.$ thương $+$ dư.
Chia $f(x)$ cho $x-a$ thì số dư bằng $f(a)$.
Dư có bậc nhỏ hơn bậc của đa thức chia: chia cho đa thức bậc hai thì dư có dạng $ax+b$.

##VD
Tìm đa thức $f(x)$ biết $f(x)$ chia cho $x-2$ thì dư $5$, $f(x)$ chia cho $x-1$ thì dư $3$, $f(x)$ chia cho $(x-1)(x-2)$ thì được thương là $2x-1$ và còn dư.
Bài giải:
Bước 1: Viết $f(x)$ theo phép chia cho $(x-1)(x-2)$
- Đa thức chia có bậc hai nên dư có dạng $ax+b$.
- $f(x)=(x-1)(x-2)(2x-1)+ax+b$
Bước 2: Dùng hai số dư để tìm $a$, $b$
- $f(x)$ chia cho $x-1$ dư $3$ $\Rightarrow f(1)=3$ $\Rightarrow a+b=3$
- $f(x)$ chia cho $x-2$ dư $5$ $\Rightarrow f(2)=5$ $\Rightarrow 2a+b=5$
- Trừ vế với vế: $a=2$ $\Rightarrow b=1$
Bước 3: Viết $f(x)$
- $f(x)=(x^2-3x+2)(2x-1)+2x+1$
- $f(x)=2x^3-7x^2+7x-2+2x+1$
Vậy $f(x)=2x^3-7x^2+9x-1$.

# PHẦN 3. GTLN - GTNN CỦA BIỂU THỨC

### 3.1. GTLN - GTNN của biểu thức bậc hai và ứng dụng

##TC
$A^2\ge0$ với mọi $A$; dấu "$=$" xảy ra khi $A=0$.
$m+A^2\ge m$: giá trị nhỏ nhất là $m$. $m-A^2\le m$: giá trị lớn nhất là $m$.
Tách bình phương: $x^2+bx+c=\left(x+\dfrac{b}{2}\right)^2+c-\dfrac{b^2}{4}$.
Tích bốn nhân tử bậc nhất: ghép hai cặp có tổng hai số tự do bằng nhau để xuất hiện cùng một biểu thức.
Biến bị chặn (ví dụ $0\le a\le2$): giá trị lớn nhất, nhỏ nhất có thể đạt ở đầu mút. Khi đó xét hiệu với giá trị dự đoán rồi phân tích thành nhân tử.

##VD
Tìm giá trị nhỏ nhất của biểu thức $A=(x-1)(x+2)(x+3)(x+6)+2045$.
Bài giải:
Bước 1: Ghép cặp $(x-1)(x+6)$ và $(x+2)(x+3)$ (vì $-1+6=2+3$)
- $A=(x^2+5x-6)(x^2+5x+6)+2045$
- $A=(x^2+5x)^2-36+2045$
- $A=(x^2+5x)^2+2009$
Bước 2: Đánh giá
- $(x^2+5x)^2\ge0$ $\Rightarrow A\ge2009$
- Dấu "$=$" xảy ra khi $x^2+5x=0$, tức $x(x+5)=0$, tức $x=0$ hoặc $x=-5$.
Vậy giá trị nhỏ nhất của $A$ là $2009$, đạt khi $x=0$ hoặc $x=-5$.

##VD
Với các số thực không âm $a$, $b$ thoả mãn $a+b=2$, tìm giá trị lớn nhất và giá trị nhỏ nhất của biểu thức $P=(a+1)(2b+1)$.
Bài giải:
Bước 1: Đưa về một biến
- $a+b=2$ $\Rightarrow b=2-a$
- $b\ge0$ $\Rightarrow 0\le a\le2$
- $P=(a+1)(5-2a)=-2a^2+3a+5$
Bước 2: Giá trị lớn nhất
- $P=\dfrac{49}{8}-2\left(a-\dfrac{3}{4}\right)^2\le\dfrac{49}{8}$
- Dấu "$=$" xảy ra khi $a=\dfrac{3}{4}$, $b=\dfrac{5}{4}$ (thoả mãn điều kiện).
Bước 3: Giá trị nhỏ nhất
- $P-3=-2a^2+3a+2=(2a+1)(2-a)$
- $0\le a\le2$ $\Rightarrow 2a+1>0$ và $2-a\ge0$ $\Rightarrow P-3\ge0$
- Dấu "$=$" xảy ra khi $a=2$, $b=0$.
Vậy giá trị lớn nhất của $P$ là $\dfrac{49}{8}$ khi $a=\dfrac{3}{4}$, $b=\dfrac{5}{4}$; giá trị nhỏ nhất của $P$ là $3$ khi $a=2$, $b=0$.

##NX Vì sao giá trị nhỏ nhất đạt ở đầu mút
$P=\dfrac{49}{8}-2\left(a-\dfrac{3}{4}\right)^2$: $a$ càng xa $\dfrac{3}{4}$ thì $P$ càng nhỏ.
Trong đoạn $0\le a\le2$, điểm xa $\dfrac{3}{4}$ nhất là $a=2$, khi đó $P=3$. Vì vậy xét hiệu $P-3$.

### 3.2. GTLN - GTNN của biểu thức hai biến dạng tổng hai bình phương và ứng dụng

##TC
$A^2\ge0$; $|A|\ge0$. Tổng các số không âm bằng $0$ thì từng số bằng $0$.
$m+A^2+B^2\ge m$; dấu "$=$" xảy ra khi $A=0$ và $B=0$.

##VD
Cho $x$, $y$ thoả mãn $x^2+25y^2-7xy=3xy-|x-2|$. Tính giá trị của $M=x^2-6xy+10y^2$.
Bài giải:
Bước 1: Đưa về tổng hai số không âm bằng $0$
- $x^2-10xy+25y^2+|x-2|=0$
- $(x-5y)^2+|x-2|=0$
Bước 2: Tìm $x$, $y$
- $(x-5y)^2\ge0$ và $|x-2|\ge0$ $\Rightarrow x-5y=0$ và $x-2=0$
- $x=2$; $y=\dfrac{2}{5}$
Bước 3: Tính $M$
- $M=2^2-6.2.\dfrac{2}{5}+10.\left(\dfrac{2}{5}\right)^2=4-\dfrac{24}{5}+\dfrac{8}{5}$
Vậy $M=\dfrac{4}{5}$.

### 3.3. GTLN - GTNN của biểu thức hai biến dạng tổng ba bình phương và ứng dụng

##TC
Hệ số của $x^2$, $y^2$ lớn hơn $1$: tách thành ba bình phương, ví dụ $5x^2+5y^2+8xy=4(x+y)^2+x^2+y^2$.
Hạng tử $xy$ có hệ số lẻ: nhân hai vế với $2$ rồi tách, vì $2x^2+2y^2+2xy=(x+y)^2+x^2+y^2$.
Có ba biến: bình phương của tổng ba số $(a+b+c)^2=a^2+b^2+c^2+2ab+2bc+2ca$.
Tìm được $x$, $y$ từ hai bình phương thì phải thử lại bình phương thứ ba.

##VD
Cho các số $x$, $y$ thoả mãn $5x^2+5y^2+8xy-2x+2y+2=0$. Tính giá trị của biểu thức
$M=(x+y)^{2023}+(x-2)^{2024}+(y+1)^{2025}$.
Bài giải:
Bước 1: Tách thành tổng ba bình phương
- $4(x^2+2xy+y^2)+(x^2-2x+1)+(y^2+2y+1)=0$
- $4(x+y)^2+(x-1)^2+(y+1)^2=0$
Bước 2: Tìm $x$, $y$
- $x-1=0$ và $y+1=0$ $\Rightarrow x=1$; $y=-1$ (thoả mãn $x+y=0$)
Bước 3: Tính $M$
- $M=0^{2023}+(-1)^{2024}+0^{2025}$
Vậy $M=1$.

##VD
Cho các số $x$, $y$ thoả mãn $x^2+y^2-3x-3y+xy+3=0$. Tính giá trị của biểu thức $Q=(x-y)^{2023}+(x-2)^{2024}+y^{2025}$.
Bài giải:
Bước 1: Nhân hai vế với $2$ rồi tách thành tổng ba bình phương
- $2x^2+2y^2+2xy-6x-6y+6=0$
- $(x^2+y^2+2xy-4x-4y+4)+(x^2-2x+1)+(y^2-2y+1)=0$
- $(x+y-2)^2+(x-1)^2+(y-1)^2=0$
Bước 2: Tìm $x$, $y$
- $x-1=0$ và $y-1=0$ $\Rightarrow x=1$; $y=1$ (thoả mãn $x+y-2=0$)
Bước 3: Tính $Q$
- $Q=0^{2023}+(-1)^{2024}+1^{2025}$
Vậy $Q=2$.

##VD
Tìm $x$, $y$, $z$ thoả mãn $2x^2+2y^2+z^2+25-6y-2xy-8x+2z(y-x)=0$.
Bài giải:
Bước 1: Tách thành tổng ba bình phương
- $(x^2+y^2+z^2-2xy+2yz-2zx)+(x^2-8x+16)+(y^2-6y+9)=0$
- $(x-y-z)^2+(x-4)^2+(y-3)^2=0$
Bước 2: Tìm $x$, $y$, $z$
- $x-4=0$; $y-3=0$; $x-y-z=0$
- $x=4$; $y=3$; $z=x-y=1$
Vậy $x=4$; $y=3$; $z=1$.

### 3.4. GTLN - GTNN của biểu thức hai biến sử dụng bình phương 3 số - Dạng 2 bình phương và ứng dụng

##TC
$(a+b+c)^2=a^2+b^2+c^2+2ab+2bc+2ca$.
Cách tách: gom mọi hạng tử chứa $x$ vào một bình phương của ba số trước (coi $y$ là số đã biết), phần còn lại chỉ chứa $y$ thì tách tiếp thành bình phương thứ hai.
Ví dụ $x^2-4xy-4x=x^2-2x(2y+2)$ nên bình phương cần lấy là $(x-2y-2)^2$.

##VD
Cho $x$, $y$ thoả mãn $x^2+5y^2-4xy-4x+6y+5=0$. Tính $M=(x-6)^{2025}+(y-3)^{2026}$.
Bài giải:
Bước 1: Tách thành tổng hai bình phương
- $(x-2y-2)^2=x^2+4y^2+4-4xy-4x+8y$
- Vế trái $=(x-2y-2)^2+(y^2-2y+1)$
- $(x-2y-2)^2+(y-1)^2=0$
Bước 2: Tìm $x$, $y$
- $y-1=0$ và $x-2y-2=0$ $\Rightarrow y=1$; $x=4$
Bước 3: Tính $M$
- $M=(-2)^{2025}+(-2)^{2026}=-2^{2025}+2.2^{2025}$
Vậy $M=2^{2025}$.

##VD
Cho các số thực $x$, $y$ sao cho $P=x^2+5y^2-4xy-4x+2y+15$ đạt giá trị nhỏ nhất. Tính giá trị biểu thức $M=(x-9)^{2024}+(y-2)^{2025}$.
Bài giải:
Bước 1: Tách thành tổng hai bình phương
- $(x-2y-2)^2=x^2+4y^2+4-4xy-4x+8y$
- $P=(x-2y-2)^2+(y^2-6y+9)+2$
- $P=(x-2y-2)^2+(y-3)^2+2$
Bước 2: Tìm $x$, $y$ để $P$ nhỏ nhất
- $P\ge2$; dấu "$=$" xảy ra khi $y-3=0$ và $x-2y-2=0$
- $y=3$; $x=8$
Bước 3: Tính $M$
- $M=(8-9)^{2024}+(3-2)^{2025}=1+1$
Vậy $M=2$.

### 3.5. GTLN - GTNN của biểu thức 2 biến dùng đặt ẩn phụ

##TC
Biểu thức lặp lại (ví dụ $x^2-2x$ và $y^2+6y$) thì đặt ẩn phụ để nhìn ra cách nhóm.
$a\ge m>0$ và $b\ge n>0$ thì $ab\ge mn$ (chỉ nhân được khi cả hai thừa số đều dương).

##VD
Tìm giá trị nhỏ nhất của biểu thức $M=xy(x-2)(y+6)+12x^2-24x+3y^2+18y+2023$.
Bài giải:
Bước 1: Đặt ẩn phụ $a=x^2-2x$, $b=y^2+6y$
- $M=(x^2-2x)(y^2+6y)+12(x^2-2x)+3(y^2+6y)+2023$
- $M=ab+12a+3b+2023$
- $M=(a+3)(b+12)+1987$
Bước 2: Đánh giá từng thừa số
- $a+3=x^2-2x+3=(x-1)^2+2\ge2$
- $b+12=y^2+6y+12=(y+3)^2+3\ge3$
- Hai thừa số đều dương $\Rightarrow(a+3)(b+12)\ge2.3=6$ $\Rightarrow M\ge1993$
- Dấu "$=$" xảy ra khi $x=1$ và $y=-3$.
Vậy giá trị nhỏ nhất của $M$ là $1993$, đạt khi $x=1$; $y=-3$.

### 3.6. Biểu thức dạng $mx^2+ny^2=k$ với x,y nguyên

##TC
Tổng các số không âm bằng một số nhỏ thì mỗi số hạng không vượt quá số đó.
Biến là số nguyên nên chỉ còn vài giá trị để thử.

##VD
Cho $x$, $y$ là hai số nguyên dương thoả mãn $3x^2-4xy+2y^2=3$. Tính giá trị của biểu thức $A=(x-2)^{2025}+(y-3)^{2026}$.
Bài giải:
Bước 1: Tách bình phương
- $3x^2-4xy+2y^2=x^2+2(x^2-2xy+y^2)$
- $x^2+2(x-y)^2=3$
Bước 2: Tìm $x$, $y$
- $2(x-y)^2\ge0$ $\Rightarrow x^2\le3$; mà $x$ nguyên dương nên $x=1$
- $1+2(1-y)^2=3$ $\Rightarrow(1-y)^2=1$ $\Rightarrow y=0$ (loại) hoặc $y=2$
Bước 3: Tính $A$
- $A=(1-2)^{2025}+(2-3)^{2026}=-1+1$
Vậy $A=0$.

### 3.7. GTLN - GTNN của biểu thức có tử và mẫu bậc 2

##TC
Mẫu là bình phương $(x-a)^2$: viết tử theo $(x-a)$, đặt $t=\dfrac{1}{x-a}$ để đưa về biểu thức bậc hai của $t$.
Mẫu luôn dương, tử và mẫu cùng bậc hai: tách phần nguyên, còn lại phân thức có tử là hằng số; mẫu nhỏ nhất thì phân thức (tử dương) lớn nhất.
Tìm cả giá trị lớn nhất và nhỏ nhất của $G$: xét hiệu $m-G$, chọn số $m$ để tử của hiệu là một bình phương.

##VD
Tìm giá trị nhỏ nhất của biểu thức $B=\dfrac{3x^2-14x+17}{x^2-4x+4}$.
Bài giải:
Bước 1: Viết tử theo $x-2$ (điều kiện $x\ne2$)
- $3x^2-14x+17=3(x-2)^2-2(x-2)+1$
- $B=3-\dfrac{2}{x-2}+\dfrac{1}{(x-2)^2}$
Bước 2: Đặt $t=\dfrac{1}{x-2}$
- $B=t^2-2t+3=(t-1)^2+2\ge2$
- Dấu "$=$" xảy ra khi $t=1$, tức $x-2=1$, tức $x=3$ (thoả mãn điều kiện).
Vậy giá trị nhỏ nhất của $B$ là $2$, đạt khi $x=3$.

##VD
Tìm giá trị lớn nhất của biểu thức $A=\dfrac{2+2x-x^2}{x^2-2x+3}$.
Bài giải:
Bước 1: Tách phần nguyên
- Mẫu: $x^2-2x+3=(x-1)^2+2>0$ với mọi $x$.
- $A=\dfrac{-(x^2-2x+3)+5}{x^2-2x+3}=-1+\dfrac{5}{(x-1)^2+2}$
Bước 2: Đánh giá
- $(x-1)^2+2\ge2$ $\Rightarrow\dfrac{5}{(x-1)^2+2}\le\dfrac{5}{2}$ $\Rightarrow A\le\dfrac{3}{2}$
- Dấu "$=$" xảy ra khi $x=1$.
Vậy giá trị lớn nhất của $A$ là $\dfrac{3}{2}$, đạt khi $x=1$.

##VD
Tìm giá trị nhỏ nhất và giá trị lớn nhất của biểu thức $G=\dfrac{4x+3}{x^2+1}$.
Bài giải:
Bước 1: Giá trị lớn nhất
- $4-G=\dfrac{4x^2+4-4x-3}{x^2+1}=\dfrac{(2x-1)^2}{x^2+1}\ge0$ $\Rightarrow G\le4$
- Dấu "$=$" xảy ra khi $x=\dfrac{1}{2}$.
Bước 2: Giá trị nhỏ nhất
- $G+1=\dfrac{4x+3+x^2+1}{x^2+1}=\dfrac{(x+2)^2}{x^2+1}\ge0$ $\Rightarrow G\ge-1$
- Dấu "$=$" xảy ra khi $x=-2$.
Vậy giá trị lớn nhất của $G$ là $4$ (khi $x=\dfrac{1}{2}$), giá trị nhỏ nhất của $G$ là $-1$ (khi $x=-2$).

##NX Tìm hai số 4 và −1 thế nào
$m-G=\dfrac{mx^2-4x+m-3}{x^2+1}$.
Tử $mx^2-4x+(m-3)$ viết được thành bình phương khi $m(m-3)=4$, tức $(m-4)(m+1)=0$.
$m=4$: tử là $(2x-1)^2$. $m=-1$: tử là $-(x+2)^2$.
