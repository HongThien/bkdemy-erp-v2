# PHẦN 1. PHÂN THỨC ĐẠI SỐ

### 1.1. Khái niệm, tính chất cơ bản

##TC Phân thức
$\dfrac{A}{B}$ :: $A$, $B$ là đa thức, $B$ khác đa thức $0$. $A$ là tử, $B$ là mẫu
$x^2-5$ :: cũng là phân thức, mẫu bằng $1$
$\dfrac{A}{B}=\dfrac{C}{D}$ :: khi $A\cdot D=B\cdot C$
$B\ne0$ :: điều kiện xác định của $\dfrac{A}{B}$

##TC Tính chất cơ bản
$\dfrac{A}{B}=\dfrac{A\cdot M}{B\cdot M}$ :: nhân cả tử và mẫu với cùng một đa thức $M$ khác đa thức $0$
$\dfrac{A}{B}=\dfrac{A:N}{B:N}$ :: chia cả tử và mẫu cho nhân tử chung $N$
$\dfrac{A}{B}=\dfrac{-A}{-B}$ :: đổi dấu cả tử và mẫu

##TC Phân thức đối, phân thức nghịch đảo
$-\dfrac{A}{B}=\dfrac{-A}{B}=\dfrac{A}{-B}$ :: phân thức đối của $\dfrac{A}{B}$
$\dfrac{B}{A}$ :: phân thức nghịch đảo của $\dfrac{A}{B}$ ($A$ khác đa thức $0$)

#### 1.1.1. Tính chất cơ bản của phân thức

> đề hỏi biểu thức nào là phân thức · hai phân thức có bằng nhau không · điền đa thức vào chỗ trống.

##TC Cách làm
Nhận biết phân thức :: tử và mẫu đều là đa thức, mẫu khác $0$
Tìm phân thức bằng nhau :: rút gọn rồi so sánh, hoặc nhân chéo $A\cdot D$ và $B\cdot C$
Điền chỗ trống :: mẫu nhân (chia) với đa thức nào thì tử nhân (chia) với đúng đa thức đó

##VD
@nguồn 4538
Biểu thức nào không phải là phân thức đại số?
A. $\dfrac{6xz^2}{y}$
B. $\dfrac{x}{x+1}$
C. $x-2$
D. $\dfrac{y+z}{0}$
Bài giải:
Phương án A, B: tử và mẫu là đa thức, mẫu khác đa thức $0$ nên là phân thức.
Phương án C: $x-2=\dfrac{x-2}{1}$ nên là phân thức.
Phương án D: mẫu bằng $0$ nên không phải là phân thức.
Chọn D.

##VD
@nguồn 4541
Phân thức nào sau đây bằng phân thức $\dfrac{8-4x}{x^2-4x+4}$?
A. $\dfrac{-4}{2-x}$
B. $\dfrac{4}{2-x}$
C. $\dfrac{8}{x^2+4}$
D. $\dfrac{2}{x^2}$
Bài giải:
Ta có $x^2-4x+4=(x-2)^2=(2-x)^2$.
$\dfrac{8-4x}{x^2-4x+4}=\dfrac{4(2-x)}{(2-x)^2}=\dfrac{4}{2-x}$.
Chọn B.

##VD
@nguồn 4540
Đa thức thích hợp điền vào chỗ chấm trong đẳng thức $\dfrac{\ldots}{x+3}=\dfrac{5x(x-3)}{x^2-9}$ là
A. $5x$
B. $x(x-3)$
C. $5$
D. $x-3$
Bài giải:
Ta có $x^2-9=(x-3)(x+3)$.
Mẫu $x+3$ được nhân với $x-3$ nên tử cũng được nhân với $x-3$.
Tử sau khi nhân là $5x(x-3)$ nên tử ban đầu là $5x$.
Chọn A.

#### 1.1.2. Tìm điều kiện xác định của phân thức

> đề hỏi điều kiện xác định · tìm $x$ để phân thức có nghĩa.

##PP
Bước 1: Phân tích mẫu thành nhân tử.
Bước 2: Cho từng nhân tử khác $0$ rồi tìm $x$.

##CY
Chỉ xét mẫu, không xét tử.
Có phép chia $\dfrac{A}{B}:\dfrac{C}{D}$ :: $B$, $D$ và cả $C$ đều khác $0$
Mẫu như $x^2+1$ :: luôn khác $0$, phân thức xác định với mọi $x$

##VD
@nguồn 4242
Điều kiện xác định của phân thức $\dfrac{2x+1}{x^3-x}$ là:
A. $x\ne0$
B. $x\ne1$
C. $x\ne0$; $x\ne1$
D. $x\ne0$; $x\ne\pm1$
Bài giải:
Phân thức xác định khi $x^3-x\ne0$.
Ta có $x^3-x=x(x^2-1)=x(x-1)(x+1)$.
Do đó $x\ne0$, $x-1\ne0$ và $x+1\ne0$.
Suy ra $x\ne0$; $x\ne1$; $x\ne-1$.
Chọn D.

##VD
@nguồn 4522
Cho biểu thức $P=\dfrac{3}{x+3}+\dfrac{1}{x-3}-\dfrac{18}{9-x^2}$. Viết điều kiện xác định của biểu thức $P$.
Bài giải:
Ta có $9-x^2=(3-x)(3+x)$.
$P$ xác định khi $x+3\ne0$, $x-3\ne0$ và $(3-x)(3+x)\ne0$.
Suy ra $x\ne-3$ và $x\ne3$.
Vậy điều kiện xác định của $P$ là $x\ne\pm3$.

#### 1.1.3. Tính giá trị phân thức tại giá trị cho trước

> đề hỏi tính $A$ khi $x=3$ · khi $x^2-3x=0$ · khi $|x-4|=1$.

##PP
Bước 1: Tìm điều kiện xác định (nếu đề chưa cho).
Bước 2: Đề chưa cho thẳng $x$ thì tìm $x$ trước.
Bước 3: Giá trị nào không thoả mãn điều kiện thì loại.
Bước 4: Thay giá trị còn lại vào phân thức rồi tính. Số âm phải đặt trong ngoặc.

##VD
@nguồn 4231
Cho phân thức $A=\dfrac{2x-1}{x^2-x}$.
a) Tìm điều kiện để giá trị của phân thức $A$ được xác định.
b) Tính giá trị của phân thức khi $x=0$ và khi $x=3$.
Bài giải:
a) $A$ xác định khi $x^2-x\ne0$, tức là $x(x-1)\ne0$.
Suy ra $x\ne0$ và $x\ne1$.
b) $x=0$ không thoả mãn điều kiện nên giá trị của $A$ không xác định.
$x=3$ thoả mãn điều kiện. Khi đó $A=\dfrac{2\cdot3-1}{3^2-3}=\dfrac{5}{6}$.
Vậy khi $x=3$ thì $A=\dfrac{5}{6}$; khi $x=0$ thì giá trị của $A$ không xác định.

##VD
@nguồn 4235
Tính giá trị của $B=\dfrac{x+1}{x-3}$ (với $x\ne\pm3$) biết $|x-4|=1$.
Bài giải:
$|x-4|=1$ nên $x-4=1$ hoặc $x-4=-1$.
Suy ra $x=5$ (thoả mãn) hoặc $x=3$ (loại vì $x\ne3$).
Thay $x=5$ vào $B$: $B=\dfrac{5+1}{5-3}=\dfrac{6}{2}=3$.
Vậy $B=3$.

#### 1.1.4. Rút gọn phân thức

> đề hỏi rút gọn một phân thức.

##PP
Bước 1: Phân tích tử và mẫu thành nhân tử.
Bước 2: Chia cả tử và mẫu cho nhân tử chung.

##CY
$\dfrac{x+2}{x+3}$ :: không rút gọn được. Chỉ rút gọn nhân tử, không rút gọn hạng tử
$A-B=-(B-A)$ :: đổi dấu để có nhân tử chung
$(A-B)^2=(B-A)^2$ :: bình phương thì không đổi dấu

##VD
@nguồn 4221
Rút gọn phân thức $\dfrac{x^2-16}{4x-x^2}$ (với $x\ne0$, $x\ne4$).
Bài giải:
$\dfrac{x^2-16}{4x-x^2}=\dfrac{(x-4)(x+4)}{x(4-x)}$
$=\dfrac{-(4-x)(x+4)}{x(4-x)}$
$=\dfrac{-(x+4)}{x}$.

##VD
@nguồn 4585
Rút gọn các phân thức sau:
a) $A=\dfrac{x^2-xy+x-y}{x^2+xy+x+y}$
b) $B=\dfrac{x^2-2x+1}{(x-1)(x+3)+x^2-1}$
c) $C=\dfrac{x^2-5x+4}{x^2+x-2}$
d) $D=\dfrac{a^2-2ab+b^2-4}{a^4-a^3b-2a^3}$
Bài giải:
Các phân thức đã cho đều được xét với điều kiện mẫu khác $0$.
a) $A=\dfrac{x(x-y)+(x-y)}{x(x+y)+(x+y)}=\dfrac{(x-y)(x+1)}{(x+y)(x+1)}=\dfrac{x-y}{x+y}$.
b) $(x-1)(x+3)+x^2-1=(x-1)(x+3)+(x-1)(x+1)=(x-1)(2x+4)$
$B=\dfrac{(x-1)^2}{(x-1)(2x+4)}=\dfrac{x-1}{2x+4}$.
c) $x^2-5x+4=x^2-x-4x+4=x(x-1)-4(x-1)=(x-1)(x-4)$
$x^2+x-2=x^2-x+2x-2=x(x-1)+2(x-1)=(x-1)(x+2)$
$C=\dfrac{(x-1)(x-4)}{(x-1)(x+2)}=\dfrac{x-4}{x+2}$.
d) $a^2-2ab+b^2-4=(a-b)^2-2^2=(a-b-2)(a-b+2)$
$a^4-a^3b-2a^3=a^3(a-b-2)$
$D=\dfrac{(a-b-2)(a-b+2)}{a^3(a-b-2)}=\dfrac{a-b+2}{a^3}$.

#### 1.1.5. Quy đồng mẫu thức nhiều phân thức

> đề hỏi tìm mẫu thức chung · quy đồng mẫu các phân thức.

##PP
Bước 1: Phân tích các mẫu thành nhân tử.
Bước 2: Mẫu thức chung: hệ số lấy BCNN, mỗi nhân tử lấy số mũ lớn nhất.
Bước 3: Nhân tử phụ của mỗi mẫu bằng mẫu thức chung chia cho mẫu đó.
Bước 4: Nhân cả tử và mẫu của mỗi phân thức với nhân tử phụ.

##VD
@nguồn 2204
Mẫu thức chung của các phân thức $\dfrac{5}{x+3}$; $\dfrac{x-1}{3-x}$; $\dfrac{2x+1}{x^2-9}$ là:
A. $(x+3)^2$
B. $(x-3)^2$
C. $(x+3)(x-9)$
D. $(x+3)(x-3)$
Bài giải:
Ta có $3-x=-(x-3)$ và $x^2-9=(x-3)(x+3)$.
Mẫu thức chung là $(x+3)(x-3)$.
Chọn D.

##VD
@nguồn 4633
Quy đồng mẫu các phân thức sau:
a) $\dfrac{2}{3x^3y^2}$ và $\dfrac{3}{4x^2y}$
b) $\dfrac{1}{x+2}$ và $\dfrac{8}{2x-x^2}$
Bài giải:
a) Mẫu thức chung: $12x^3y^2$.
$\dfrac{2}{3x^3y^2}=\dfrac{2\cdot4}{3x^3y^2\cdot4}=\dfrac{8}{12x^3y^2}$
$\dfrac{3}{4x^2y}=\dfrac{3\cdot3xy}{4x^2y\cdot3xy}=\dfrac{9xy}{12x^3y^2}$
b) Ta có $2x-x^2=x(2-x)$.
Mẫu thức chung: $x(2-x)(x+2)$.
$\dfrac{1}{x+2}=\dfrac{x(2-x)}{x(2-x)(x+2)}$
$\dfrac{8}{2x-x^2}=\dfrac{8}{x(2-x)}=\dfrac{8(x+2)}{x(2-x)(x+2)}$

### 1.2. Bốn phép tính phân thức

##TC Quy tắc
$\dfrac{A}{M}+\dfrac{B}{M}=\dfrac{A+B}{M}$ :: cùng mẫu: cộng tử, giữ nguyên mẫu
$\dfrac{A}{M}-\dfrac{B}{M}=\dfrac{A-B}{M}$ :: cùng mẫu: trừ tử, giữ nguyên mẫu
$\dfrac{A}{B}\cdot\dfrac{C}{D}=\dfrac{A\cdot C}{B\cdot D}$ :: tử nhân tử, mẫu nhân mẫu
$\dfrac{A}{B}:\dfrac{C}{D}=\dfrac{A}{B}\cdot\dfrac{D}{C}$ :: nhân với phân thức nghịch đảo
Khác mẫu :: quy đồng rồi mới cộng, trừ

#### 1.2.1. Cộng, trừ phân thức

> đề hỏi thực hiện phép tính chỉ có dấu cộng, trừ.

##PP
Bước 1: Phân tích các mẫu thành nhân tử, đổi dấu nếu có hai mẫu đối nhau.
Bước 2: Quy đồng mẫu.
Bước 3: Cộng, trừ các tử và giữ nguyên mẫu.
Bước 4: Thu gọn tử, phân tích tử thành nhân tử rồi rút gọn.

##CY
$-\dfrac{x-1}{M}=\dfrac{-(x-1)}{M}=\dfrac{-x+1}{M}$ :: sau dấu trừ phải đặt tử trong ngoặc, bỏ ngoặc thì đổi dấu mọi hạng tử

##VD
@nguồn 2228
Thực hiện phép tính: $\dfrac{x+1}{x-2}+\dfrac{x-10}{x-2}+\dfrac{x+3}{x-2}$.
Bài giải:
Điều kiện: $x\ne2$.
$\dfrac{x+1}{x-2}+\dfrac{x-10}{x-2}+\dfrac{x+3}{x-2}$
$=\dfrac{(x+1)+(x-10)+(x+3)}{x-2}$
$=\dfrac{3x-6}{x-2}$
$=\dfrac{3(x-2)}{x-2}=3$.

##VD
@nguồn 3313
Thực hiện phép tính: $\dfrac{2}{x+1}-\dfrac{4}{1-x}+\dfrac{5x+1}{1-x^2}$.
Bài giải:
Điều kiện: $x\ne\pm1$.
$\dfrac{2}{x+1}-\dfrac{4}{1-x}+\dfrac{5x+1}{1-x^2}$
$=\dfrac{2}{x+1}+\dfrac{4}{x-1}-\dfrac{5x+1}{(x-1)(x+1)}$
$=\dfrac{2(x-1)+4(x+1)-(5x+1)}{(x-1)(x+1)}$
$=\dfrac{2x-2+4x+4-5x-1}{(x-1)(x+1)}$
$=\dfrac{x+1}{(x-1)(x+1)}$
$=\dfrac{1}{x-1}$.

##VD
@nguồn 4225
Thực hiện phép tính: $\dfrac{1}{xy-x^2}-\dfrac{1}{y^2-xy}$.
Bài giải:
Điều kiện: $x\ne0$, $y\ne0$, $x\ne y$.
$\dfrac{1}{xy-x^2}-\dfrac{1}{y^2-xy}=\dfrac{1}{x(y-x)}-\dfrac{1}{y(y-x)}$
$=\dfrac{y}{xy(y-x)}-\dfrac{x}{xy(y-x)}$
$=\dfrac{y-x}{xy(y-x)}$
$=\dfrac{1}{xy}$.

#### 1.2.2. Nhân hai phân thức

> đề hỏi thực hiện phép tính có dấu nhân.

##PP
Bước 1: Phân tích tử và mẫu thành nhân tử.
Bước 2: Nhân tử với tử, mẫu với mẫu, giữ ở dạng tích.
Bước 3: Rút gọn nhân tử chung.

##VD
@nguồn 4226
Thực hiện phép tính: $\dfrac{5x+10}{4x-8}\cdot\dfrac{4-2x}{x+2}$.
Bài giải:
Điều kiện: $x\ne\pm2$.
$\dfrac{5x+10}{4x-8}\cdot\dfrac{4-2x}{x+2}=\dfrac{5(x+2)}{4(x-2)}\cdot\dfrac{-2(x-2)}{x+2}$
$=\dfrac{-10(x+2)(x-2)}{4(x-2)(x+2)}$
$=-\dfrac{5}{2}$.

##VD
@nguồn 4306
Thực hiện phép tính: $\dfrac{x^2-x}{2x+1}\cdot\dfrac{4x^2-1}{x^3-1}$.
Bài giải:
Điều kiện: $x\ne-\dfrac{1}{2}$, $x\ne1$.
$\dfrac{x^2-x}{2x+1}\cdot\dfrac{4x^2-1}{x^3-1}=\dfrac{x(x-1)}{2x+1}\cdot\dfrac{(2x-1)(2x+1)}{(x-1)(x^2+x+1)}$
$=\dfrac{x(x-1)(2x-1)(2x+1)}{(2x+1)(x-1)(x^2+x+1)}$
$=\dfrac{x(2x-1)}{x^2+x+1}$.

#### 1.2.3. Chia hai phân thức

> đề hỏi thực hiện phép tính có dấu chia.

##PP
Bước 1: Đổi phép chia thành phép nhân với phân thức nghịch đảo.
Bước 2: Phân tích tử và mẫu thành nhân tử rồi nhân, rút gọn.

##CY
Chỉ nghịch đảo phân thức đứng sau dấu chia.

##VD
@nguồn 4134
Thực hiện phép tính: $\dfrac{x-2}{x+1}:\dfrac{x^2-5x+6}{x^2-2x-3}$.
Bài giải:
Ta có $x^2-5x+6=(x-2)(x-3)$ và $x^2-2x-3=(x+1)(x-3)$.
Điều kiện: $x\ne-1$, $x\ne2$, $x\ne3$.
$\dfrac{x-2}{x+1}:\dfrac{x^2-5x+6}{x^2-2x-3}=\dfrac{x-2}{x+1}\cdot\dfrac{(x+1)(x-3)}{(x-2)(x-3)}$
$=\dfrac{(x-2)(x+1)(x-3)}{(x+1)(x-2)(x-3)}$
$=1$.

##VD
@nguồn 4228
Thực hiện phép tính: $\dfrac{5x-15}{4x+4}:\dfrac{x^2-9}{x^2+2x+1}$.
Bài giải:
Điều kiện: $x\ne-1$, $x\ne\pm3$.
$\dfrac{5x-15}{4x+4}:\dfrac{x^2-9}{x^2+2x+1}=\dfrac{5(x-3)}{4(x+1)}\cdot\dfrac{(x+1)^2}{(x-3)(x+3)}$
$=\dfrac{5(x-3)(x+1)^2}{4(x+1)(x-3)(x+3)}$
$=\dfrac{5(x+1)}{4(x+3)}$.

### 1.3. Biểu thức phân thức và bài toán liên quan

##TC Kiến thức cần nhớ
Thứ tự tính :: trong ngoặc trước; nhân, chia trước; cộng, trừ sau
Điều kiện xác định :: mọi mẫu khác $0$; phân thức chia khác $0$
Tìm được $x$ :: phải đối chiếu điều kiện rồi mới kết luận

#### 1.3.1. Rút gọn biểu thức phân thức

> đề hỏi rút gọn biểu thức · chứng minh $B=\ldots$ · rút gọn $P=A\cdot B$, $P=A:B$.

##PP
Bước 1: Tìm điều kiện (nếu đề chưa cho), phân tích các mẫu thành nhân tử.
Bước 2: Tính trong ngoặc, đưa về một phân thức.
Bước 3: Nhân, chia rồi rút gọn.
Bước 4: Kết luận kèm điều kiện.

##CY
"Chứng minh $B=\ldots$" :: rút gọn $B$ tới đúng kết quả đề cho
"Rút gọn $P=A:B$" :: rút gọn từng biểu thức trước, sau đó mới chia

##VD
@nguồn 1504
Thực hiện phép tính: $\left(\dfrac{1}{x+4}+\dfrac{8}{x^2-16}\right):\dfrac{x+1}{x-4}$.
Bài giải:
Điều kiện: $x\ne\pm4$, $x\ne-1$.
$\left(\dfrac{1}{x+4}+\dfrac{8}{x^2-16}\right):\dfrac{x+1}{x-4}$
$=\left[\dfrac{x-4}{(x-4)(x+4)}+\dfrac{8}{(x-4)(x+4)}\right]\cdot\dfrac{x-4}{x+1}$
$=\dfrac{x+4}{(x-4)(x+4)}\cdot\dfrac{x-4}{x+1}$
$=\dfrac{1}{x-4}\cdot\dfrac{x-4}{x+1}$
$=\dfrac{1}{x+1}$.

##VD
@nguồn 3530
Cho biểu thức $M=\dfrac{x+2}{x+3}-\dfrac{5}{x^2+x-6}+\dfrac{1}{2-x}$ với $x\ne-3$; $x\ne2$. Chứng minh $M=\dfrac{x-4}{x-2}$.
Bài giải:
Ta có $x^2+x-6=x^2-2x+3x-6=(x-2)(x+3)$ và $2-x=-(x-2)$.
Với $x\ne-3$; $x\ne2$ ta có:
$M=\dfrac{x+2}{x+3}-\dfrac{5}{(x-2)(x+3)}-\dfrac{1}{x-2}$
$=\dfrac{(x+2)(x-2)-5-(x+3)}{(x-2)(x+3)}$
$=\dfrac{x^2-4-5-x-3}{(x-2)(x+3)}$
$=\dfrac{x^2-x-12}{(x-2)(x+3)}$
$=\dfrac{(x-4)(x+3)}{(x-2)(x+3)}$
$=\dfrac{x-4}{x-2}$.
Vậy $M=\dfrac{x-4}{x-2}$ với $x\ne-3$; $x\ne2$.

##VD
@nguồn 3531
Rút gọn biểu thức $Q=\left(1-\dfrac{x-11}{x+1}\right):\left(\dfrac{3+x}{x-3}-\dfrac{36}{9-x^2}-\dfrac{x-3}{x+3}\right)$ với $x\ne3$; $x\ne-3$.
Bài giải:
Điều kiện: $x\ne\pm3$ và $x\ne-1$ (vì có mẫu $x+1$).
Bước 1: Rút gọn ngoặc thứ nhất
- $1-\dfrac{x-11}{x+1}=\dfrac{x+1-(x-11)}{x+1}=\dfrac{12}{x+1}$
Bước 2: Rút gọn ngoặc thứ hai
- $\dfrac{3+x}{x-3}-\dfrac{36}{9-x^2}-\dfrac{x-3}{x+3}=\dfrac{(x+3)^2+36-(x-3)^2}{(x-3)(x+3)}$
- $(x+3)^2+36-(x-3)^2=12x+36=12(x+3)$
- Ngoặc thứ hai bằng $\dfrac{12(x+3)}{(x-3)(x+3)}=\dfrac{12}{x-3}$
Bước 3: Thực hiện phép chia
- $Q=\dfrac{12}{x+1}:\dfrac{12}{x-3}=\dfrac{12}{x+1}\cdot\dfrac{x-3}{12}=\dfrac{x-3}{x+1}$
Vậy $Q=\dfrac{x-3}{x+1}$ với $x\ne\pm3$; $x\ne-1$.

#### 1.3.2. Tìm $x$ để biểu thức bằng giá trị cho trước

> đề hỏi tìm $x$ để $P=\dfrac{1}{2}$ · để $P=-x$ · biết $M=-3$.

##PP
Bước 1: Rút gọn biểu thức, ghi lại điều kiện.
Bước 2: Cho biểu thức đã rút gọn bằng giá trị đề yêu cầu.
Bước 3: Nhân chéo: $\dfrac{A}{B}=\dfrac{C}{D}$ thì $A\cdot D=B\cdot C$, rồi tìm $x$.
Bước 4: Đối chiếu điều kiện và kết luận.

##VD
@nguồn 3530
Cho biểu thức $M=\dfrac{x+2}{x+3}-\dfrac{5}{x^2+x-6}+\dfrac{1}{2-x}$ với $x\ne-3$; $x\ne2$. Tìm $x$ biết $M=-3$.
Bài giải:
Theo câu {3530}, $M=\dfrac{x-4}{x-2}$ với $x\ne-3$; $x\ne2$.
$M=-3$ khi $\dfrac{x-4}{x-2}=-3$.
Suy ra $x-4=-3(x-2)$
$x-4=-3x+6$
$4x=10$
$x=\dfrac{5}{2}$ (thoả mãn điều kiện).
Vậy $x=\dfrac{5}{2}$.

##VD
@nguồn 3531
Cho biểu thức $Q=\left(1-\dfrac{x-11}{x+1}\right):\left(\dfrac{3+x}{x-3}-\dfrac{36}{9-x^2}-\dfrac{x-3}{x+3}\right)$ với $x\ne3$; $x\ne-3$. Tìm $x$ để $Q=-x$.
Bài giải:
Theo câu {3531}, $Q=\dfrac{x-3}{x+1}$ với $x\ne\pm3$; $x\ne-1$.
$Q=-x$ khi $\dfrac{x-3}{x+1}=-x$.
Suy ra $x-3=-x(x+1)$
$x-3=-x^2-x$
$x^2+2x-3=0$
$(x-1)(x+3)=0$
$x=1$ (thoả mãn) hoặc $x=-3$ (loại vì $x\ne-3$).
Vậy $x=1$.

#### 1.3.3. Tìm $x$ nguyên để biểu thức nhận giá trị nguyên

> đề hỏi tìm $x$ nguyên để $P$ là số nguyên · số nguyên dương · số tự nhiên.

##PP
Bước 1: Rút gọn biểu thức, ghi lại điều kiện.
Bước 2: Tách phần nguyên: $P=m+\dfrac{k}{B}$, trong đó $m$ nguyên khi $x$ nguyên và $k$ là số nguyên.
Bước 3: $P$ nguyên khi $B$ là ước của $k$. Kẻ bảng, lấy cả ước âm.
Bước 4: Đối chiếu điều kiện và yêu cầu thêm của đề.

##CY
$\dfrac{x-4}{x-2}=\dfrac{(x-2)-2}{x-2}=1-\dfrac{2}{x-2}$ :: tách tử theo mẫu
$\dfrac{x^2+2}{x+2}=x-2+\dfrac{6}{x+2}$ :: tử bậc cao hơn thì chia đa thức

##VD
@nguồn 3379
Cho các biểu thức $A=\dfrac{x}{x-4}$ và $B=\dfrac{2x-1}{x+1}-\dfrac{x+1}{x-1}-\dfrac{4}{1-x^2}$ với $x\ne\pm1$; $x\ne4$.
a) Chứng minh $B=\dfrac{x-4}{x+1}$.
b) Tìm các giá trị nguyên của $x$ để biểu thức $P=A\cdot B$ có giá trị là số nguyên.
Bài giải:
a) Với $x\ne\pm1$; $x\ne4$ ta có:
$B=\dfrac{2x-1}{x+1}-\dfrac{x+1}{x-1}+\dfrac{4}{(x-1)(x+1)}$
$=\dfrac{(2x-1)(x-1)-(x+1)^2+4}{(x-1)(x+1)}$
$=\dfrac{2x^2-3x+1-x^2-2x-1+4}{(x-1)(x+1)}$
$=\dfrac{x^2-5x+4}{(x-1)(x+1)}$
$=\dfrac{(x-1)(x-4)}{(x-1)(x+1)}=\dfrac{x-4}{x+1}$.
b) $P=A\cdot B=\dfrac{x}{x-4}\cdot\dfrac{x-4}{x+1}=\dfrac{x}{x+1}$.
$P=\dfrac{(x+1)-1}{x+1}=1-\dfrac{1}{x+1}$.
Với $x$ nguyên, $P$ nguyên khi $x+1$ là ước của $1$.
Suy ra $x+1=1$ hoặc $x+1=-1$.
Do đó $x=0$ hoặc $x=-2$ (đều thoả mãn điều kiện).
Vậy $x\in\{-2;0\}$.

##VD
@nguồn 3377
Cho biểu thức $P=\dfrac{x+2}{x+3}-\dfrac{5}{x^2+x-6}+\dfrac{1}{2-x}$ với $x\ne-3$; $x\ne2$. Tìm các giá trị nguyên của $x$ để biểu thức $P$ có giá trị nguyên dương.
Bài giải:
Biểu thức này đã rút gọn ở câu {3530}: $P=\dfrac{x-4}{x-2}$ với $x\ne-3$; $x\ne2$.
$P=\dfrac{(x-2)-2}{x-2}=1-\dfrac{2}{x-2}$.
Với $x$ nguyên, $P$ nguyên khi $x-2$ là ước của $2$.
Ta có bảng:
$\begin{array}{|c|c|c|c|c|}\hline x-2&-2&-1&1&2\\\hline x&0&1&3&4\\\hline P&2&3&-1&0\\\hline\end{array}$
Các giá trị của $x$ đều thoả mãn điều kiện. $P$ nguyên dương khi $x=0$ hoặc $x=1$.
Vậy $x\in\{0;1\}$.

##VD
@nguồn 4591
Cho biểu thức $A=\dfrac{1-x}{2+x}-\dfrac{x-1}{x-2}+\dfrac{4-x^3}{4-x^2}$ ($x\ne2$; $x\ne-2$).
a) Rút gọn $A$.
b) Tìm giá trị nguyên của $x$ để biểu thức $A$ nhận giá trị nguyên.
Bài giải:
a) Với $x\ne\pm2$ ta có:
$A=\dfrac{1-x}{x+2}-\dfrac{x-1}{x-2}+\dfrac{x^3-4}{(x-2)(x+2)}$
$=\dfrac{(1-x)(x-2)-(x-1)(x+2)+x^3-4}{(x-2)(x+2)}$
$=\dfrac{-x^2+3x-2-x^2-x+2+x^3-4}{(x-2)(x+2)}$
$=\dfrac{x^3-2x^2+2x-4}{(x-2)(x+2)}$
$=\dfrac{x^2(x-2)+2(x-2)}{(x-2)(x+2)}$
$=\dfrac{(x-2)(x^2+2)}{(x-2)(x+2)}=\dfrac{x^2+2}{x+2}$.
b) $A=\dfrac{(x^2-4)+6}{x+2}=x-2+\dfrac{6}{x+2}$.
Với $x$ nguyên thì $x-2$ nguyên, nên $A$ nguyên khi $x+2$ là ước của $6$.
Ta có bảng:
$\begin{array}{|c|c|c|c|c|c|c|c|c|}\hline x+2&-6&-3&-2&-1&1&2&3&6\\\hline x&-8&-5&-4&-3&-1&0&1&4\\\hline\end{array}$
Các giá trị của $x$ đều thoả mãn điều kiện.
Vậy $x\in\{-8;-5;-4;-3;-1;0;1;4\}$.

#### 1.3.4. Tìm giá trị lớn nhất, nhỏ nhất của biểu thức phân thức

> đề hỏi tìm giá trị nhỏ nhất, lớn nhất của $P$ · $x$ nguyên để $P$ lớn nhất.

##PP
Bước 1: Rút gọn biểu thức, ghi lại điều kiện.
Bước 2: Biến đổi theo một trong bốn cách ở khung dưới để so sánh $P$ với một số.
Bước 3: Chỉ ra $x$ để dấu "$=$" xảy ra, kiểm tra điều kiện rồi kết luận.

##CY Chọn cách biến đổi
$P$ là đa thức bậc hai :: viết thành $(x+a)^2+b\ge b$
$P=m+\dfrac{k}{(x+a)^2+b}$ ($k>0$, $b>0$) :: mẫu nhỏ nhất thì $P$ lớn nhất
Tử và mẫu khó tách :: xét hiệu $P-m$, đưa tử về một bình phương
$P=m+\dfrac{k}{B}$, $x$ nguyên :: xét dấu của $B$, chọn $B$ gần $0$ nhất

##VD
@nguồn 4679
Cho biểu thức $P=\left(\dfrac{1}{x-2}-\dfrac{x^2}{8-x^3}\cdot\dfrac{x^2+2x+4}{x+2}\right):\dfrac{1}{x^2-4}$ (với $x\ne2$ và $x\ne-2$).
a) Rút gọn $P$.
b) Tìm giá trị nhỏ nhất của biểu thức $P$.
Bài giải:
a) Ta có $8-x^3=-(x-2)(x^2+2x+4)$. Với $x\ne\pm2$:
$P=\left[\dfrac{1}{x-2}+\dfrac{x^2}{(x-2)(x+2)}\right]\cdot(x-2)(x+2)$
$=\dfrac{x+2+x^2}{(x-2)(x+2)}\cdot(x-2)(x+2)$
$=x^2+x+2$.
b) $P=\left(x^2+x+\dfrac{1}{4}\right)+\dfrac{7}{4}=\left(x+\dfrac{1}{2}\right)^2+\dfrac{7}{4}$.
Vì $\left(x+\dfrac{1}{2}\right)^2\ge0$ nên $P\ge\dfrac{7}{4}$.
Dấu "$=$" xảy ra khi $x=-\dfrac{1}{2}$ (thoả mãn điều kiện).
Vậy giá trị nhỏ nhất của $P$ là $\dfrac{7}{4}$ khi $x=-\dfrac{1}{2}$.

##VD
@nguồn 3384
Tìm giá trị lớn nhất của biểu thức $A=\dfrac{2x^2-4x+7}{x^2-2x+2}$.
Bài giải:
$A=\dfrac{2(x^2-2x+2)+3}{x^2-2x+2}=2+\dfrac{3}{x^2-2x+2}=2+\dfrac{3}{(x-1)^2+1}$.
Vì $(x-1)^2\ge0$ nên $(x-1)^2+1\ge1$.
Suy ra $\dfrac{3}{(x-1)^2+1}\le3$, do đó $A\le5$.
Dấu "$=$" xảy ra khi $x-1=0$, tức là $x=1$.
Vậy giá trị lớn nhất của $A$ là $5$ khi $x=1$.

##VD
@nguồn 4521
Tìm giá trị lớn nhất của biểu thức $A=\dfrac{3+8x}{4x^2+1}$.
Bài giải:
Vì $4x^2+1>0$ với mọi $x$ nên $A$ luôn xác định.
$4-A=\dfrac{4(4x^2+1)-(3+8x)}{4x^2+1}$
$=\dfrac{16x^2-8x+1}{4x^2+1}$
$=\dfrac{(4x-1)^2}{4x^2+1}\ge0$.
Suy ra $A\le4$.
Dấu "$=$" xảy ra khi $4x-1=0$, tức là $x=\dfrac{1}{4}$.
Vậy giá trị lớn nhất của $A$ là $4$ khi $x=\dfrac{1}{4}$.

##VD
@nguồn 3383
Cho biểu thức $A=\dfrac{x+1}{x^2-2x}$ và $B=\dfrac{x+2}{x-2}-\dfrac{x-2}{x+2}-\dfrac{16}{4-x^2}$ với $x\ne\pm2$; $x\ne-1$.
a) Chứng minh $B=\dfrac{8}{x-2}$.
b) Đặt $P=B:A$. Rút gọn biểu thức $P$.
c) Tìm $x$ nguyên âm để $P$ nhận giá trị lớn nhất.
Bài giải:
Điều kiện: $x\ne\pm2$; $x\ne-1$ và $x\ne0$ (vì $A$ có mẫu $x^2-2x$).
a) Ta có:
$B=\dfrac{(x+2)^2-(x-2)^2+16}{(x-2)(x+2)}$
$=\dfrac{8x+16}{(x-2)(x+2)}$
$=\dfrac{8(x+2)}{(x-2)(x+2)}=\dfrac{8}{x-2}$.
b) $P=\dfrac{8}{x-2}:\dfrac{x+1}{x(x-2)}=\dfrac{8}{x-2}\cdot\dfrac{x(x-2)}{x+1}=\dfrac{8x}{x+1}$.
c) $P=\dfrac{8(x+1)-8}{x+1}=8-\dfrac{8}{x+1}=8+\dfrac{8}{-x-1}$.
$x$ nguyên âm, $x\ne-1$, $x\ne-2$ nên $x\le-3$. Suy ra $-x-1\ge2$.
Do đó $\dfrac{8}{-x-1}\le4$ nên $P\le12$.
Dấu "$=$" xảy ra khi $-x-1=2$, tức là $x=-3$ (thoả mãn).
Vậy $x=-3$ thì $P$ nhận giá trị lớn nhất bằng $12$.

#### 1.3.5. Tính giá trị biểu thức phân thức khi biết điều kiện cho trước

> đề cho một hệ thức giữa $a$, $b$, $c$ (hoặc $x$, $y$, $z$), hỏi giá trị của một biểu thức.

##PP
Bước 1: Nhìn xem điều kiện giúp viết lại mẫu, hay giúp ghép hai biểu thức với nhau.
Bước 2: Biến đổi kĩ một phân thức, các phân thức còn lại làm tương tự.
Bước 3: Cộng lại rồi dùng điều kiện lần nữa.

##CY Điều kiện hay gặp
$abc=k$ :: thay số $k$ bởi $abc$ để các mẫu giống nhau
$a+b+c=0$ :: $a+b=-c$ và $a^3+b^3+c^3=3abc$
$\dfrac{1}{a}+\dfrac{1}{b}+\dfrac{1}{c}=0$ :: $ab+bc+ca=0$
Hai biểu thức cùng các mẫu :: lấy hiệu của chúng

##VD
@nguồn 4240
Cho $x$; $y$; $z$ đôi một khác nhau thoả mãn $\dfrac{x^2}{x+y}+\dfrac{y^2}{y+z}+\dfrac{z^2}{z+x}=2024$. Tính giá trị biểu thức $P=\dfrac{y^2}{x+y}+\dfrac{z^2}{y+z}+\dfrac{x^2}{z+x}-2023$.
Bài giải:
Bước 1: Xét hiệu hai tổng có cùng các mẫu
- Đặt $M=\dfrac{x^2}{x+y}+\dfrac{y^2}{y+z}+\dfrac{z^2}{z+x}$ và $N=\dfrac{y^2}{x+y}+\dfrac{z^2}{y+z}+\dfrac{x^2}{z+x}$
- $M-N=\dfrac{x^2-y^2}{x+y}+\dfrac{y^2-z^2}{y+z}+\dfrac{z^2-x^2}{z+x}$
- $M-N=(x-y)+(y-z)+(z-x)=0$
Bước 2: Tính $P$
- $N=M=2024$
- $P=N-2023=2024-2023=1$
Vậy $P=1$.

##VD
@nguồn 2973
Cho $abc=2025$. Tính giá trị của biểu thức:
$A=\dfrac{2025a}{ab+2025a+2025}+\dfrac{b}{bc+b+2025}+\dfrac{c}{ac+c+1}$.
Bài giải:
Bước 1: Thay $2025=abc$ để đưa về cùng mẫu $ac+c+1$
- $abc=2025$ nên $a$, $b$, $c$ đều khác $0$
- $\dfrac{2025a}{ab+2025a+2025}=\dfrac{a^2bc}{ab+a^2bc+abc}=\dfrac{ab\cdot ac}{ab(1+ac+c)}=\dfrac{ac}{ac+c+1}$
- $\dfrac{b}{bc+b+2025}=\dfrac{b}{bc+b+abc}=\dfrac{b}{b(c+1+ac)}=\dfrac{1}{ac+c+1}$
Bước 2: Cộng ba phân thức
- $A=\dfrac{ac}{ac+c+1}+\dfrac{1}{ac+c+1}+\dfrac{c}{ac+c+1}=\dfrac{ac+c+1}{ac+c+1}=1$
Vậy $A=1$.

##VD
@nguồn 4155
Cho $a+b+c=0$, hãy tính giá trị của biểu thức:
$C=\left(\dfrac{a-b}{c}+\dfrac{b-c}{a}+\dfrac{c-a}{b}\right)\left(\dfrac{c}{a-b}+\dfrac{a}{b-c}+\dfrac{b}{c-a}\right)$.
Bài giải:
Điều kiện: $a$, $b$, $c$ khác $0$ và đôi một khác nhau.
Đặt $M=\dfrac{a-b}{c}+\dfrac{b-c}{a}+\dfrac{c-a}{b}$.
Bước 1: Tính $M\cdot\dfrac{c}{a-b}$
- $M\cdot\dfrac{c}{a-b}=1+\dfrac{c}{a-b}\left(\dfrac{b-c}{a}+\dfrac{c-a}{b}\right)$
- $\dfrac{b-c}{a}+\dfrac{c-a}{b}=\dfrac{b^2-bc+ac-a^2}{ab}=\dfrac{(a-b)(c-a-b)}{ab}$
- $a+b=-c$ $\Rightarrow c-a-b=2c$
- $M\cdot\dfrac{c}{a-b}=1+\dfrac{c}{a-b}\cdot\dfrac{2c(a-b)}{ab}=1+\dfrac{2c^2}{ab}=1+\dfrac{2c^3}{abc}$
Bước 2: Làm tương tự rồi cộng lại
- $M\cdot\dfrac{a}{b-c}=1+\dfrac{2a^3}{abc}$ và $M\cdot\dfrac{b}{c-a}=1+\dfrac{2b^3}{abc}$
- $C=3+\dfrac{2(a^3+b^3+c^3)}{abc}$
Bước 3: Tính $a^3+b^3+c^3$
- $a+b=-c$ $\Rightarrow(a+b)^3=-c^3$
- $a^3+b^3+3ab(a+b)=-c^3$
- $a^3+b^3-3abc=-c^3$ $\Rightarrow a^3+b^3+c^3=3abc$
- $C=3+\dfrac{2\cdot3abc}{abc}=3+6=9$
Vậy $C=9$.

#### 1.3.6. Bài toán thực tế viết phân thức theo $x$

> đề hỏi viết phân thức theo $x$ biểu thị thời gian, năng suất, số lượng.

##TC Công thức
Thời gian :: quãng đường chia vận tốc
Thời gian làm việc :: khối lượng công việc chia năng suất
Phần của mỗi người :: tổng số chia số người
Một cạnh hình chữ nhật :: diện tích chia cạnh còn lại

##PP
Bước 1: Viết từng đại lượng theo $x$, ghi kèm đơn vị.
Bước 2: Đề hỏi tổng hoặc hiệu thì cộng, trừ các phân thức vừa viết.
Bước 3: Đề cho $x$ thì thay vào để tính rồi trả lời.

##VD
@nguồn 2985
Bạn Mai đi xe đạp từ nhà đến trường với vận tốc trung bình là $x$ ($x>0$; km/h). Khi về vẫn trên con đường đó bạn đi với vận tốc trung bình lớn hơn vận tốc lúc đi là $3$ (km/h). Biết quãng đường từ nhà đến trường dài $4$ km.
a) Viết biểu thức theo $x$ biểu thị: thời gian đi từ nhà đến trường, thời gian đi từ trường về nhà, tổng thời gian cả đi và về.
b) Cả đi và về hết bao nhiêu phút, nếu vận tốc trung bình lúc đi là $12$ km/h?
Bài giải:
a) Thời gian đi từ nhà đến trường là $\dfrac{4}{x}$ (giờ).
Vận tốc lúc về là $x+3$ (km/h), thời gian đi từ trường về nhà là $\dfrac{4}{x+3}$ (giờ).
Tổng thời gian cả đi và về là:
$\dfrac{4}{x}+\dfrac{4}{x+3}=\dfrac{4(x+3)+4x}{x(x+3)}=\dfrac{8x+12}{x(x+3)}$ (giờ).
b) Với $x=12$, tổng thời gian là $\dfrac{8\cdot12+12}{12\cdot15}=\dfrac{108}{180}=\dfrac{3}{5}$ (giờ) $=36$ (phút).
Vậy Mai đi và về hết $36$ phút.

##VD
@nguồn 1937
Để hưởng ứng phong trào Tết trồng cây, chi đoàn thanh niên dự định trồng $120$ cây xanh. Khi bắt đầu thực hiện, chi đoàn được tăng cường thêm $3$ đoàn viên. Gọi $x$ là số đoàn viên ban đầu của chi đoàn và giả sử số cây mỗi đoàn viên trồng là như nhau. Viết phân thức biểu thị theo $x$:
a) Số cây mỗi đoàn viên trồng theo dự định;
b) Số cây mỗi đoàn viên trồng theo thực tế;
c) Số cây mỗi đoàn viên trồng theo dự định nhiều hơn số cây mỗi đoàn viên trồng theo thực tế.
Bài giải:
Điều kiện: $x$ là số tự nhiên khác $0$.
a) Theo dự định, mỗi đoàn viên trồng $\dfrac{120}{x}$ (cây).
b) Thực tế có $x+3$ đoàn viên, mỗi đoàn viên trồng $\dfrac{120}{x+3}$ (cây).
c) Số cây dự định nhiều hơn số cây thực tế của mỗi đoàn viên là:
$\dfrac{120}{x}-\dfrac{120}{x+3}=\dfrac{120(x+3)-120x}{x(x+3)}=\dfrac{360}{x(x+3)}$ (cây).

#### 1.3.7. Các bài toán nâng cao khác

> đề hỏi tìm $x$ để $P>0$, $P<0$ · chứng minh bất đẳng thức, đẳng thức · tính tổng nhiều phân thức viết theo quy luật.

##TC Cách làm
$\dfrac{A}{B}>0$ :: $A$, $B$ cùng dấu
$\dfrac{A}{B}<0$ :: $A$, $B$ trái dấu
$P\ge m$ :: xét hiệu $P-m$, đưa về $\dfrac{(\ldots)^2}{\text{số dương}}$
Tổng theo quy luật :: $\dfrac{1}{x(x+1)}=\dfrac{1}{x}-\dfrac{1}{x+1}$, các số hạng triệt tiêu dần

##VD
@nguồn 4637
Cho biểu thức $A=\dfrac{x+2}{x-1}$ với $x\ne1$. Tìm $x$ để $A>0$.
Bài giải:
$A>0$ khi $x+2$ và $x-1$ cùng dấu. Ta luôn có $x-1<x+2$.
Cả hai cùng dương khi số nhỏ hơn dương: $x-1>0$, tức là $x>1$.
Cả hai cùng âm khi số lớn hơn âm: $x+2<0$, tức là $x<-2$.
Các giá trị này đều thoả mãn $x\ne1$.
Vậy $x>1$ hoặc $x<-2$.

##VD
@nguồn 3378
Cho biểu thức $A=\dfrac{x-1}{x^2}$ và $B=\dfrac{1}{x}-\dfrac{x}{2x+1}+\dfrac{2x^2-3x-1}{x(2x+1)}$ với $x\ne0$; $x\ne-\dfrac{1}{2}$; $x\ne1$.
a) Rút gọn biểu thức $B$.
b) Đặt $C=A:B$. Chứng minh $C\ge-1$.
Bài giải:
a) Với điều kiện đã cho ta có:
$B=\dfrac{2x+1-x^2+2x^2-3x-1}{x(2x+1)}$
$=\dfrac{x^2-x}{x(2x+1)}$
$=\dfrac{x(x-1)}{x(2x+1)}=\dfrac{x-1}{2x+1}$.
b) $C=\dfrac{x-1}{x^2}:\dfrac{x-1}{2x+1}=\dfrac{x-1}{x^2}\cdot\dfrac{2x+1}{x-1}=\dfrac{2x+1}{x^2}$.
Xét hiệu $C-(-1)=\dfrac{2x+1}{x^2}+1=\dfrac{x^2+2x+1}{x^2}=\dfrac{(x+1)^2}{x^2}$.
Vì $(x+1)^2\ge0$ và $x^2>0$ nên $\dfrac{(x+1)^2}{x^2}\ge0$.
Vậy $C\ge-1$. Dấu "$=$" xảy ra khi $x=-1$ (thoả mãn điều kiện).

##VD
@nguồn 4152
Cho $\dfrac{a}{b+c}+\dfrac{b}{c+a}+\dfrac{c}{a+b}=1$. Chứng minh rằng $\dfrac{a^2}{b+c}+\dfrac{b^2}{c+a}+\dfrac{c^2}{a+b}=0$.
Bài giải:
Bước 1: Nhân hai vế của điều kiện với $a+b+c$
- $\dfrac{a(a+b+c)}{b+c}+\dfrac{b(a+b+c)}{c+a}+\dfrac{c(a+b+c)}{a+b}=a+b+c$
Bước 2: Tách từng phân thức
- $\dfrac{a(a+b+c)}{b+c}=\dfrac{a^2+a(b+c)}{b+c}=\dfrac{a^2}{b+c}+a$
- Tương tự: $\dfrac{b(a+b+c)}{c+a}=\dfrac{b^2}{c+a}+b$ và $\dfrac{c(a+b+c)}{a+b}=\dfrac{c^2}{a+b}+c$
Bước 3: Cộng lại
- $\dfrac{a^2}{b+c}+\dfrac{b^2}{c+a}+\dfrac{c^2}{a+b}+(a+b+c)=a+b+c$
Vậy $\dfrac{a^2}{b+c}+\dfrac{b^2}{c+a}+\dfrac{c^2}{a+b}=0$.

##VD
@nguồn 4575
Kết quả của phép tính $\dfrac{1}{x}+\dfrac{1}{x(x+1)}+\ldots+\dfrac{1}{(x+9)(x+10)}$ là?
Bài giải:
Điều kiện: $x$ khác $0$; $-1$; $-2$; …; $-10$.
Với mỗi số tự nhiên $k$ ta có $\dfrac{1}{(x+k)(x+k+1)}=\dfrac{1}{x+k}-\dfrac{1}{x+k+1}$.
$\dfrac{1}{x}+\dfrac{1}{x(x+1)}+\dfrac{1}{(x+1)(x+2)}+\ldots+\dfrac{1}{(x+9)(x+10)}$
$=\dfrac{1}{x}+\dfrac{1}{x}-\dfrac{1}{x+1}+\dfrac{1}{x+1}-\dfrac{1}{x+2}+\ldots+\dfrac{1}{x+9}-\dfrac{1}{x+10}$
$=\dfrac{2}{x}-\dfrac{1}{x+10}$
$=\dfrac{2(x+10)-x}{x(x+10)}$
$=\dfrac{x+20}{x(x+10)}$.
