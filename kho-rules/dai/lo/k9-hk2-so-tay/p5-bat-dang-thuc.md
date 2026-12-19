# PHẦN 5. BẤT ĐẲNG THỨC, GIÁ TRỊ LỚN NHẤT VÀ NHỎ NHẤT

## Bất đẳng thức

### Bất đẳng thức một biến

##TC Giá trị lớn nhất, giá trị nhỏ nhất
$A$ nhỏ nhất bằng $k$ :: $A\ge k$ và có giá trị của biến để $A=k$
$A$ lớn nhất bằng $k$ :: $A\le k$ và có giá trị của biến để $A=k$

##TC Hai công cụ
Bình phương :: $(x-m)^2\ge0$, dấu "$=$" khi $x=m$
Bất đẳng thức Cô-si ($a,b\ge0$) :: $a+b\ge2\sqrt{ab}$, dấu "$=$" khi $a=b$

##CY Cách trình bày
Dùng Cô-si ở nháp để đoán số $k$.
Vào bài thì xét hiệu $A-k$ rồi phân tích thành bình phương.

#### NDB01380

> biểu thức dạng $ax^2+bx+c$, $x$ là số thực bất kì.

##PP
Bước 1: Đưa về dạng $a(x-m)^2+k$.
Bước 2: $a>0$ thì $A\ge k$ (giá trị nhỏ nhất). $a<0$ thì $A\le k$ (giá trị lớn nhất).
Bước 3: Dấu "$=$" khi $x=m$, kết luận.

##VD
@nguồn NDB01380:1
Tìm giá trị nhỏ nhất của biểu thức $A=2x^2+4x+5$ với $x$ là số thực.
Bài giải:
$A=2(x^2+2x+1)+3=2(x+1)^2+3$.
Vì $2(x+1)^2\ge0$ nên $A\ge3$.
Dấu "$=$" xảy ra khi $x=-1$.
Vậy giá trị nhỏ nhất của $A$ là $3$ khi $x=-1$.

##VD
@nguồn NDB01380:2
Tìm giá trị nhỏ nhất của biểu thức $A=2x^2+5x+2$ với $x$ là số thực.
Bài giải:
$A=2\left(x^2+2\cdot x\cdot\dfrac{5}{4}+\dfrac{25}{16}\right)-\dfrac{25}{8}+2$
$=2\left(x+\dfrac{5}{4}\right)^2-\dfrac{9}{8}$.
Vì $2\left(x+\dfrac{5}{4}\right)^2\ge0$ nên $A\ge-\dfrac{9}{8}$.
Dấu "$=$" xảy ra khi $x=-\dfrac{5}{4}$.
Vậy giá trị nhỏ nhất của $A$ là $-\dfrac{9}{8}$ khi $x=-\dfrac{5}{4}$.

#### NDB01381

> biểu thức bậc hai kèm điều kiện $p\le x\le q$.

##PP
Bước 1: Hoàn thành bình phương để tìm một đầu (kiểm tra $x=m$ có thuộc khoảng đề cho).
Bước 2: Tính giá trị tại $x=p$, $x=q$ để đoán đầu còn lại.
Bước 3: Xét hiệu $A-k$, phân tích thành tích rồi xét dấu theo điều kiện.

##VD
@nguồn NDB01381:2
Tìm giá trị lớn nhất và giá trị nhỏ nhất của biểu thức $A=x^2-2x+6$ với $0\le x\le4$.
Bài giải:
$A=(x-1)^2+5\ge5$.
Dấu "$=$" xảy ra khi $x=1$ (thoả mãn).
$A-14=x^2-2x-8=(x-4)(x+2)$.
Vì $0\le x\le4$ nên $x-4\le0$ và $x+2>0$, suy ra $A-14\le0$, tức là $A\le14$.
Dấu "$=$" xảy ra khi $x=4$ (thoả mãn).
Vậy giá trị nhỏ nhất của $A$ là $5$ khi $x=1$, giá trị lớn nhất của $A$ là $14$ khi $x=4$.

#### NDB01382

> biểu thức dạng $x^2+\dfrac{k}{x}$ với $x>0$.

##PP
Bước 1: Nháp: tách $\dfrac{k}{x}=\dfrac{k}{2x}+\dfrac{k}{2x}$, giải $x^2=\dfrac{k}{2x}$ để đoán $x=a$ và giá trị nhỏ nhất $m$.
Bước 2: Xét hiệu $A-m$, quy đồng, tách tử thành $(x-a)^2(x+2a)$.
Bước 3: Xét dấu với $x>0$ rồi kết luận.

##VD
@nguồn NDB01382:1
Tìm giá trị nhỏ nhất của biểu thức $A=x^2+\dfrac{16}{x}$ với $x>0$.
Bài giải:
$A-12=\dfrac{x^3-12x+16}{x}=\dfrac{(x-2)^2(x+4)}{x}$.
Vì $x>0$ và $(x-2)^2\ge0$ nên $A-12\ge0$, tức là $A\ge12$.
Dấu "$=$" xảy ra khi $x=2$ (thoả mãn).
Vậy giá trị nhỏ nhất của $A$ là $12$ khi $x=2$.

##VD
@nguồn NDB01382:2
Tìm giá trị nhỏ nhất của biểu thức $A=x^2+\dfrac{1}{4x}$ với $x>0$.
Bài giải:
$A-\dfrac{3}{4}=\dfrac{4x^3-3x+1}{4x}=\dfrac{(2x-1)^2(x+1)}{4x}$.
Vì $x>0$ và $(2x-1)^2\ge0$ nên $A-\dfrac{3}{4}\ge0$, tức là $A\ge\dfrac{3}{4}$.
Dấu "$=$" xảy ra khi $x=\dfrac{1}{2}$ (thoả mãn).
Vậy giá trị nhỏ nhất của $A$ là $\dfrac{3}{4}$ khi $x=\dfrac{1}{2}$.

#### NDB01383

> biểu thức dạng $x^2(a-x)$ với $0\le x\le a$.

##PP
Bước 1: Nháp: $x^2(a-x)$ lớn nhất khi $x=\dfrac{2a}{3}$, thay vào tính giá trị lớn nhất $M$.
Bước 2: Xét hiệu $A-M$, tách thành $-(x-t)^2\left(x+\dfrac{t}{2}\right)$ với $t=\dfrac{2a}{3}$.
Bước 3: Xét dấu với $0\le x\le a$ rồi kết luận.

##VD
@nguồn NDB01383:1
Tìm giá trị lớn nhất của biểu thức $A=x^2(6-x)$ với $0\le x\le6$.
Bài giải:
$A-32=-x^3+6x^2-32=-(x-4)^2(x+2)$.
Vì $x\ge0$ nên $x+2>0$, mà $(x-4)^2\ge0$ nên $A-32\le0$, tức là $A\le32$.
Dấu "$=$" xảy ra khi $x=4$ (thoả mãn).
Vậy giá trị lớn nhất của $A$ là $32$ khi $x=4$.

##VD
@nguồn dc14.17
Độ giảm huyết áp của một bệnh nhân được cho bởi công thức $G(x)=0{,}035x^2(15-x)$, trong đó $x$ là liều lượng thuốc được tiêm cho bệnh nhân ($x$ được tính bằng miligam). Tính liều lượng thuốc cần tiêm (đơn vị miligam) cho bệnh nhân để huyết áp giảm nhiều nhất.
Bài giải:
Điều kiện: $0\le x\le15$.
$x^2(15-x)-500=-(x^3-15x^2+500)=-(x-10)^2(x+5)$.
Vì $x\ge0$ và $(x-10)^2\ge0$ nên $x^2(15-x)\le500$.
Suy ra $G(x)\le0{,}035\cdot500=17{,}5$.
Dấu "$=$" xảy ra khi $x=10$ (thoả mãn).
Vậy cần tiêm $10$ miligam thuốc để huyết áp giảm nhiều nhất.

#### NDB01384

> biểu thức có hai phân thức (hoặc $ax$ và $\dfrac{b}{x}$) với tích không đổi, biến dương.

##PP
Bước 1: Nháp: $ax+\dfrac{b}{x}\ge2\sqrt{ab}=m$, dấu "$=$" khi $ax=\dfrac{b}{x}$.
Bước 2: Xét hiệu $A-m$, quy đồng, tử là một bình phương.
Bước 3: Xét dấu mẫu theo điều kiện rồi kết luận.

##VD
@nguồn NDB01384:1
Tìm giá trị nhỏ nhất của biểu thức $A=4x+\dfrac{9}{x}$ với $x>0$.
Bài giải:
$A-12=\dfrac{4x^2-12x+9}{x}=\dfrac{(2x-3)^2}{x}$.
Vì $x>0$ và $(2x-3)^2\ge0$ nên $A-12\ge0$, tức là $A\ge12$.
Dấu "$=$" xảy ra khi $x=\dfrac{3}{2}$ (thoả mãn).
Vậy giá trị nhỏ nhất của $A$ là $12$ khi $x=\dfrac{3}{2}$.

##VD
@nguồn T109000000193
Cho $0<x<2$. Tìm giá trị nhỏ nhất của biểu thức $A=\dfrac{x}{2-x}+\dfrac{8}{x}$.
Bài giải:
$A-8=\dfrac{x^2+8(2-x)-8x(2-x)}{x(2-x)}$
$=\dfrac{9x^2-24x+16}{x(2-x)}=\dfrac{(3x-4)^2}{x(2-x)}$.
Vì $0<x<2$ nên $x(2-x)>0$, mà $(3x-4)^2\ge0$ nên $A-8\ge0$, tức là $A\ge8$.
Dấu "$=$" xảy ra khi $x=\dfrac{4}{3}$ (thoả mãn).
Vậy giá trị nhỏ nhất của $A$ là $8$ khi $x=\dfrac{4}{3}$.

#### NDB01385

> biểu thức bậc hai, $x$ là số nguyên (số người, số chiếc).

##PP
Bước 1: Tìm $x=m$ làm bình phương bằng $0$. $m$ không nguyên thì thử hai số nguyên liền kề $m$ để đoán $k$.
Bước 2: Xét hiệu $A-k$, phân tích thành tích hai thừa số.
Bước 3: Dùng $x$ nguyên để chỉ ra tích không âm.

##VD
@nguồn NDB01385:1
Tìm giá trị nhỏ nhất của biểu thức $A=x^2-3x+5$ với $x$ là số nguyên.
Bài giải:
$A-3=x^2-3x+2=(x-1)(x-2)$.
Nếu $x\ge2$ thì $x-1>0$ và $x-2\ge0$ nên $(x-1)(x-2)\ge0$.
Nếu $x\le1$ thì $x-1\le0$ và $x-2<0$ nên $(x-1)(x-2)\ge0$.
Vì $x$ là số nguyên nên $A-3\ge0$ với mọi $x$, tức là $A\ge3$.
Dấu "$=$" xảy ra khi $x=1$ hoặc $x=2$.
Vậy giá trị nhỏ nhất của $A$ là $3$ khi $x=1$ hoặc $x=2$.

#### NDB01386

> biểu thức dạng $ax+\dfrac{b}{x}$, $x$ là số nguyên dương.

##PP
Bước 1: Nháp: giải $ax=\dfrac{b}{x}$. Nghiệm không nguyên thì thử hai số nguyên liền kề để đoán $k$.
Bước 2: Xét hiệu $A-k$, quy đồng, phân tích tử thành tích.
Bước 3: Dùng $x$ nguyên dương để xét dấu.

##VD
@nguồn NDB01386:1
Tìm giá trị nhỏ nhất của biểu thức $A=x+\dfrac{6}{x}$ với $x\in\mathbb{N}^{\ast}$.
Bài giải:
$A-5=\dfrac{x^2-5x+6}{x}=\dfrac{(x-2)(x-3)}{x}$.
Nếu $x\ge3$ thì $x-2>0$ và $x-3\ge0$ nên $(x-2)(x-3)\ge0$.
Nếu $x\le2$ thì $x-2\le0$ và $x-3<0$ nên $(x-2)(x-3)\ge0$.
Vì $x$ là số nguyên dương nên $A-5\ge0$, tức là $A\ge5$.
Dấu "$=$" xảy ra khi $x=2$ hoặc $x=3$.
Vậy giá trị nhỏ nhất của $A$ là $5$ khi $x=2$ hoặc $x=3$.

### Bất đẳng thức hai biến đối xứng

##TC Ba đẳng thức cần nhớ
$(x+y)^2=(x-y)^2+4xy$
$2(x^2+y^2)=(x+y)^2+(x-y)^2$
$x^2+y^2=(x-y)^2+2xy$

##TC Kết quả, dấu "$=$" khi $x=y$
Tích $xy$ không đổi ($x,y>0$) :: tổng $x+y$ nhỏ nhất
Tổng $x+y$ không đổi :: tích $xy$ lớn nhất, $x^2+y^2$ nhỏ nhất

#### NDB01387

> đề cho $xy$ hoặc $x^2+y^2$, hỏi giá trị lớn nhất, nhỏ nhất của $x+y$.

##PP
Bước 1: Viết $(x+y)^2$ theo đại lượng đề cho và $(x-y)^2$.
Bước 2: Dùng $(x-y)^2\ge0$ để có đánh giá của $(x+y)^2$, suy ra $x+y$.
Bước 3: Dấu "$=$" khi $x=y$, kết hợp điều kiện đề cho để tìm $x$, $y$.

##VD
@nguồn NDB01387:1
Cho $x>0$, $y>0$ thoả mãn $xy=16$. Tìm giá trị nhỏ nhất của $A=x+y$.
Bài giải:
$A^2=(x+y)^2=(x-y)^2+4xy=(x-y)^2+64\ge64$.
Vì $A>0$ nên $A\ge8$.
Dấu "$=$" xảy ra khi $x=y$, mà $xy=16$ nên $x=y=4$.
Vậy giá trị nhỏ nhất của $A$ là $8$ khi $x=y=4$.

##VD
@nguồn NDB01387:2
Cho các số thực $x$, $y$ thoả mãn $x^2+y^2=8$. Tìm giá trị lớn nhất và giá trị nhỏ nhất của $A=x+y$.
Bài giải:
$A^2=(x+y)^2=2(x^2+y^2)-(x-y)^2=16-(x-y)^2\le16$.
Suy ra $-4\le A\le4$.
$A=4$ khi $x=y=2$, $A=-4$ khi $x=y=-2$.
Vậy giá trị lớn nhất của $A$ là $4$ khi $x=y=2$, giá trị nhỏ nhất của $A$ là $-4$ khi $x=y=-2$.

#### NDB01388

> đề cho $x+y$ hoặc $x^2+y^2$, hỏi giá trị lớn nhất của $xy$.

##PP
Bước 1: Cho $x+y$ thì viết $4xy=(x+y)^2-(x-y)^2$. Cho $x^2+y^2$ thì viết $2xy=x^2+y^2-(x-y)^2$.
Bước 2: Dùng $(x-y)^2\ge0$ để đánh giá.
Bước 3: Dấu "$=$" khi $x=y$, tìm $x$, $y$ rồi kết luận.

##VD
@nguồn NDB01388:1
Cho các số thực $x$, $y$ thoả mãn $x+y=10$. Tìm giá trị lớn nhất của $A=xy$.
Bài giải:
$4A=4xy=(x+y)^2-(x-y)^2=100-(x-y)^2\le100$.
Suy ra $A\le25$.
Dấu "$=$" xảy ra khi $x=y$, mà $x+y=10$ nên $x=y=5$.
Vậy giá trị lớn nhất của $A$ là $25$ khi $x=y=5$.

##VD
@nguồn NDB01388:2
Cho các số thực $x$, $y$ thoả mãn $x^2+y^2=18$. Tìm giá trị lớn nhất của $A=xy$.
Bài giải:
$2A=2xy=x^2+y^2-(x-y)^2=18-(x-y)^2\le18$.
Suy ra $A\le9$.
Dấu "$=$" xảy ra khi $x=y$, mà $x^2+y^2=18$ nên $x=y=3$ hoặc $x=y=-3$.
Vậy giá trị lớn nhất của $A$ là $9$ khi $x=y=3$ hoặc $x=y=-3$.

#### NDB01389

> đề hỏi giá trị nhỏ nhất của tổng hai bình phương.

##PP
Bước 1: Cho tổng thì dùng $2(u^2+v^2)=(u+v)^2+(u-v)^2\ge(u+v)^2$. Cho tích thì dùng $u^2+v^2=(u-v)^2+2uv$.
Bước 2: Biểu thức phức tạp thì đặt mỗi ngoặc là $u$, $v$, đánh giá $u+v$ trước.
Bước 3: Kiểm tra dấu "$=$" xảy ra đồng thời ở mọi bước.

##VD
@nguồn NDB01389:1
Cho các số thực $x$, $y$.
a) Biết $x+y=6$, tìm giá trị nhỏ nhất của $x^2+y^2$.
b) Biết $xy=8$, tìm giá trị nhỏ nhất của $x^2+y^2$.
Bài giải:
a) $2(x^2+y^2)=(x+y)^2+(x-y)^2=36+(x-y)^2\ge36$.
Suy ra $x^2+y^2\ge18$.
Dấu "$=$" xảy ra khi $x=y=3$.
Vậy giá trị nhỏ nhất của $x^2+y^2$ là $18$ khi $x=y=3$.
b) $x^2+y^2=(x-y)^2+2xy=(x-y)^2+16\ge16$.
Dấu "$=$" xảy ra khi $x=y$, mà $xy=8$ nên $x=y=2\sqrt{2}$ hoặc $x=y=-2\sqrt{2}$.
Vậy giá trị nhỏ nhất của $x^2+y^2$ là $16$ khi $x=y=2\sqrt{2}$ hoặc $x=y=-2\sqrt{2}$.

##VD
@nguồn T109000000456
Cho $a+b=1$ và $a$, $b>0$. Tìm giá trị nhỏ nhất của biểu thức $P=\left(1+\dfrac{1}{a}\right)^2+\left(1+\dfrac{1}{b}\right)^2$.
Bài giải:
Đặt $u=1+\dfrac{1}{a}$ và $v=1+\dfrac{1}{b}$.
$2P=2(u^2+v^2)=(u+v)^2+(u-v)^2\ge(u+v)^2$.
$u+v=2+\dfrac{a+b}{ab}=2+\dfrac{1}{ab}$.
$4ab=(a+b)^2-(a-b)^2\le1$, mà $ab>0$ nên $\dfrac{1}{ab}\ge4$.
Suy ra $u+v\ge6$.
Do đó $2P\ge36$, tức là $P\ge18$.
Dấu "$=$" xảy ra khi $a=b=\dfrac{1}{2}$.
Vậy giá trị nhỏ nhất của $P$ là $18$ khi $a=b=\dfrac{1}{2}$.

### Ứng dụng phương pháp dồn biến

##TC Dồn về một biến
Cho tổng $x+y=k$ :: thay $y=k-x$
Cho tích $xy=k$ ($x,y>0$) :: thay $y=\dfrac{k}{x}$
Sau khi thay :: trở về bài một biến ở mục trên

#### NDB01390

> hai biến liên hệ bằng hệ thức bậc nhất như $x+2y=3$.

##PP
Bước 1: Rút một biến theo biến kia (chọn biến có hệ số $1$).
Bước 2: Thay vào biểu thức, hoàn thành bình phương.
Bước 3: Có điều kiện của $x$, $y$ thì đổi thành khoảng của biến còn lại.

##VD
@nguồn NDB01390:1
Cho các số thực $x$, $y$ thoả mãn $x+2y=3$. Tìm giá trị nhỏ nhất của biểu thức $A=x^2+2y^2$.
Bài giải:
Từ $x+2y=3$ suy ra $x=3-2y$.
$A=(3-2y)^2+2y^2=6y^2-12y+9=6(y-1)^2+3\ge3$.
Dấu "$=$" xảy ra khi $y=1$, khi đó $x=1$.
Vậy giá trị nhỏ nhất của $A$ là $3$ khi $x=y=1$.

##VD
@nguồn NDB01390:2
Cho các số thực không âm $x$, $y$ thoả mãn $x+y=4$. Tìm giá trị lớn nhất và giá trị nhỏ nhất của biểu thức $A=x^2+2xy$.
Bài giải:
Từ $x+y=4$ suy ra $y=4-x$. Vì $x\ge0$ và $y\ge0$ nên $0\le x\le4$.
$A=x^2+2x(4-x)=8x-x^2$.
$A=16-(x-4)^2\le16$. Dấu "$=$" xảy ra khi $x=4$, $y=0$.
$A=x(8-x)\ge0$ vì $0\le x\le4$. Dấu "$=$" xảy ra khi $x=0$, $y=4$.
Vậy giá trị lớn nhất của $A$ là $16$ khi $x=4$, $y=0$, giá trị nhỏ nhất của $A$ là $0$ khi $x=0$, $y=4$.

#### NDB01391

> hai số dương có tích không đổi, biểu thức không đối xứng.

##PP
Bước 1: Thay $y=\dfrac{k}{x}$ vào biểu thức.
Bước 2: Làm như dạng $ax+\dfrac{b}{x}$ hoặc $x^2+\dfrac{k}{x}$.
Bước 3: Tìm $x$ rồi tính lại $y$.

##VD
@nguồn NDB01391:1
Cho hai số dương $x$, $y$ thoả mãn $xy=12$. Tìm giá trị nhỏ nhất của biểu thức $A=3x+y$.
Bài giải:
Từ $xy=12$ suy ra $y=\dfrac{12}{x}$.
$A=3x+\dfrac{12}{x}$.
$A-12=\dfrac{3x^2-12x+12}{x}=\dfrac{3(x-2)^2}{x}\ge0$ vì $x>0$.
Suy ra $A\ge12$. Dấu "$=$" xảy ra khi $x=2$, khi đó $y=6$.
Vậy giá trị nhỏ nhất của $A$ là $12$ khi $x=2$, $y=6$.

##VD
@nguồn NDB01391:2
Cho hai số dương $x$, $y$ thoả mãn $xy=8$. Tìm giá trị nhỏ nhất của biểu thức $B=x^2+2y$.
Bài giải:
Từ $xy=8$ suy ra $y=\dfrac{8}{x}$.
$B=x^2+\dfrac{16}{x}$.
$B-12=\dfrac{x^3-12x+16}{x}=\dfrac{(x-2)^2(x+4)}{x}\ge0$ vì $x>0$.
Suy ra $B\ge12$. Dấu "$=$" xảy ra khi $x=2$, khi đó $y=4$.
Vậy giá trị nhỏ nhất của $B$ là $12$ khi $x=2$, $y=4$.

### Các bài toán về biểu thức bậc nhất hai biến

##TC Biến đổi bất đẳng thức
Cộng hai bất đẳng thức cùng chiều :: giữ nguyên chiều
Nhân hai vế với số dương :: giữ nguyên chiều
Nhân hai vế với số âm :: đổi chiều

#### NDB01392

> $x$, $y$ là số nguyên, liên hệ bằng hệ thức $ax+by=c$ (thuê xe, mua hàng vừa đủ).

##PP
Bước 1: Dùng tính chia hết để tìm dạng của một biến.
Bước 2: Dùng điều kiện $x$, $y$ không âm để giới hạn, liệt kê các cặp $(x;y)$.
Bước 3: Tính biểu thức tại từng cặp rồi so sánh.

##VD
@nguồn NDB01392:2
Cho $x$, $y$ là các số tự nhiên thoả mãn $7x+5y=100$. Tìm giá trị lớn nhất và giá trị nhỏ nhất của biểu thức $A=x+2y$.
Bài giải:
$7x=100-5y=5(20-y)$ nên $7x$ chia hết cho $5$, suy ra $x$ chia hết cho $5$.
Vì $7x\le100$ nên $x\le14$, do đó $x\in\{0;5;10\}$.
$\def\arraystretch{1.35}\begin{array}{|c|c|c|c|}\hline x & 0 & 5 & 10 \\ \hline y & 20 & 13 & 6 \\ \hline A=x+2y & 40 & 31 & 22 \\ \hline\end{array}$
Vậy giá trị lớn nhất của $A$ là $40$ khi $x=0$, $y=20$, giá trị nhỏ nhất của $A$ là $22$ khi $x=10$, $y=6$.

#### NDB01393

> đề cho hai bất đẳng thức bậc nhất của $x$, $y$, hỏi giá trị lớn nhất (nhỏ nhất) của $px+qy$.

##PP
Bước 1: Nháp: viết $px+qy=m\cdot(\text{vế trái 1})+n\cdot(\text{vế trái 2})$, so hệ số của $x$, $y$ để tìm $m$, $n$ không âm.
Bước 2: Nhân từng điều kiện với $m$, $n$ rồi cộng lại.
Bước 3: Dấu "$=$" khi cả hai điều kiện cùng xảy ra dấu "$=$", giải hệ tìm $x$, $y$.

##VD
@nguồn NDB01393:1
Cho $x$, $y$ là các số thực thoả mãn $x+2y\le8$ và $2x+y\le7$. Tìm giá trị lớn nhất của biểu thức $A=5x+4y$.
Bài giải:
$A=5x+4y=(x+2y)+2(2x+y)$.
Vì $x+2y\le8$ và $2(2x+y)\le14$ nên $A\le8+14=22$.
Dấu "$=$" xảy ra khi $x+2y=8$ và $2x+y=7$, suy ra $x=2$, $y=3$.
Vậy giá trị lớn nhất của $A$ là $22$ khi $x=2$, $y=3$.

#### NDB01394

> ngoài hệ thức chung, từng biến còn có giới hạn riêng như $1\le x\le3$, $y\ge2$.

##PP
Bước 1: Chọn các điều kiện cùng chiều với điều cần tìm (tìm giá trị lớn nhất thì cần chiều $\le$).
Bước 2: Viết biểu thức thành tổng các vế của điều kiện đã chọn rồi cộng lại.
Bước 3: Kiểm tra cặp $(x;y)$ tìm được thoả mãn mọi điều kiện.

##VD
@nguồn NDB01394:1
Cho các số thực $x$, $y$ thoả mãn $1\le x\le3$, $y\ge2$ và $x+y\le6$. Tìm giá trị lớn nhất và giá trị nhỏ nhất của biểu thức $A=x+2y$.
Bài giải:
Vì $x\ge1$ và $2y\ge4$ nên $A=x+2y\ge5$.
Dấu "$=$" xảy ra khi $x=1$, $y=2$ (thoả mãn $x+y\le6$).
$A=2(x+y)-x$. Vì $2(x+y)\le12$ và $-x\le-1$ nên $A\le11$.
Dấu "$=$" xảy ra khi $x+y=6$ và $x=1$, suy ra $y=5$ (thoả mãn $y\ge2$).
Vậy giá trị lớn nhất của $A$ là $11$ khi $x=1$, $y=5$, giá trị nhỏ nhất của $A$ là $5$ khi $x=1$, $y=2$.

### Tính chất của bất đẳng thức

##TC Tính chất, với $a>b$
Cộng cùng một số :: $a+c>b+c$
Nhân với số $c>0$ :: $ac>bc$
Nhân với số $c<0$ :: $ac<bc$
Bắc cầu :: $a>b$ và $b>c$ thì $a>c$
Hai vế không âm :: $a>b$ thì $a^2>b^2$ và $\sqrt{a}>\sqrt{b}$

#### NDB01629

> đề cho $a>b$, yêu cầu so sánh hai biểu thức chứa $a$, $b$.

##PP
Bước 1: Bắt đầu từ bất đẳng thức đề cho, nhân hai vế với hệ số của $a$ (số âm thì đổi chiều).
Bước 2: Cộng hai vế với hạng tử còn lại.
Bước 3: Hai hạng tử tự do khác nhau thì dùng thêm tính chất bắc cầu.

##VD
@nguồn T1090000001446
Cho $a>b$, hãy so sánh $-3a+4$ và $-3b+4$.
Bài giải:
Vì $a>b$ nên $-3a<-3b$ (nhân hai vế với $-3<0$).
Suy ra $-3a+4<-3b+4$.
Vậy $-3a+4<-3b+4$.

##VD
@nguồn T1090000001447
Cho $a>b$, hãy so sánh $2a-3$ và $2b-4$.
Bài giải:
Vì $a>b$ nên $2a>2b$, suy ra $2a-3>2b-3$.
Vì $-3>-4$ nên $2b-3>2b-4$.
Vậy $2a-3>2b-4$.

#### NDB01395

> chứng minh bất đẳng thức chỉ gồm các đa thức.

##PP
Bước 1: Xét hiệu hai vế.
Bước 2: Đưa hiệu về tổng các bình phương hoặc tích các thừa số cùng dấu.
Bước 3: Kết luận và nêu dấu "$=$".

##VD
@nguồn T109000000064
Cho $a,\ b,\ c$ là các số thực. Chứng minh bất đẳng thức: $ab\le\left(\dfrac{a+b}{2}\right)^2\le\dfrac{a^2+b^2}{2}$.
Bài giải:
$\left(\dfrac{a+b}{2}\right)^2-ab=\dfrac{a^2+2ab+b^2-4ab}{4}=\dfrac{(a-b)^2}{4}\ge0$.
Suy ra $ab\le\left(\dfrac{a+b}{2}\right)^2$.
$\dfrac{a^2+b^2}{2}-\left(\dfrac{a+b}{2}\right)^2=\dfrac{2a^2+2b^2-a^2-2ab-b^2}{4}=\dfrac{(a-b)^2}{4}\ge0$.
Suy ra $\left(\dfrac{a+b}{2}\right)^2\le\dfrac{a^2+b^2}{2}$.
Vậy $ab\le\left(\dfrac{a+b}{2}\right)^2\le\dfrac{a^2+b^2}{2}$, dấu "$=$" xảy ra khi $a=b$.

##VD
@nguồn T1090000003769
Cho hai số thực $a$ và $b$ thỏa mãn $a^2+b^2-6a+8b+21\le0$. Chứng minh $a^2+b^2\ge9$.
Bài giải:
Đặt $t=\sqrt{a^2+b^2}$ ($t\ge0$). Ta cần chứng minh $t\ge3$.
Từ giả thiết: $t^2+21\le6a-8b$ (1)
$(6a-8b)^2+(8a+6b)^2=100a^2+100b^2=100t^2$.
Suy ra $(6a-8b)^2\le100t^2$, do đó $6a-8b\le10t$ (2)
Từ (1) và (2): $t^2+21\le10t$
$t^2-10t+25\le4$
$(t-5)^2\le4$
$-2\le t-5\le2$
Suy ra $t\ge3$.
Vậy $a^2+b^2=t^2\ge9$.

#### NDB01396

> chứng minh bất đẳng thức có phân thức, các biến dương.

##PP
Bước 1: Xét hiệu hai vế, quy đồng, nêu mẫu dương.
Bước 2: Phân tích tử thành bình phương nhân với biểu thức dương.
Bước 3: Nhiều biến thì tách thành các bất đẳng thức nhỏ rồi cộng lại. Đề có ý 1 thì ý 2 thường dùng lại ý 1.

##VD
@nguồn T109000000639
1) Chứng minh nếu $x$ là một số thực dương thì $\dfrac{x^2}{2}+\dfrac{1}{x}\ge\dfrac{3}{2}$.
2) Cho $a$, $b$, $c$ là các số thực dương. Chứng minh $a\left(\dfrac{a}{2}+\dfrac{1}{bc}\right)+b\left(\dfrac{b}{2}+\dfrac{1}{ca}\right)+c\left(\dfrac{c}{2}+\dfrac{1}{ab}\right)\ge\dfrac{9}{2}$.
Bài giải:
1) $\dfrac{x^2}{2}+\dfrac{1}{x}-\dfrac{3}{2}=\dfrac{x^3-3x+2}{2x}=\dfrac{(x-1)^2(x+2)}{2x}\ge0$ vì $x>0$.
Vậy $\dfrac{x^2}{2}+\dfrac{1}{x}\ge\dfrac{3}{2}$, dấu "$=$" xảy ra khi $x=1$.
2) Gọi vế trái là $T$.
$T=\dfrac{a^2+b^2+c^2}{2}+\dfrac{a}{bc}+\dfrac{b}{ca}+\dfrac{c}{ab}=\dfrac{a^2+b^2+c^2}{2}+\dfrac{a^2+b^2+c^2}{abc}$.
$2(a^2+b^2+c^2)-2(ab+bc+ca)=(a-b)^2+(b-c)^2+(c-a)^2\ge0$.
Suy ra $a^2+b^2+c^2\ge ab+bc+ca$.
$\dfrac{a^2+b^2+c^2}{abc}\ge\dfrac{ab+bc+ca}{abc}=\dfrac{1}{a}+\dfrac{1}{b}+\dfrac{1}{c}$.
$T\ge\left(\dfrac{a^2}{2}+\dfrac{1}{a}\right)+\left(\dfrac{b^2}{2}+\dfrac{1}{b}\right)+\left(\dfrac{c^2}{2}+\dfrac{1}{c}\right)$.
Theo ý 1, mỗi ngoặc không nhỏ hơn $\dfrac{3}{2}$.
Vậy $T\ge\dfrac{9}{2}$, dấu "$=$" xảy ra khi $a=b=c=1$.

##VD
@nguồn T1090000003991
Cho các số thực dương $a,b$. Chứng minh $a+b+\dfrac{1}{4a(b+1)^2}>1$.
Bài giải:
$a+\dfrac{1}{4a(b+1)^2}-\dfrac{1}{b+1}=\dfrac{4a^2(b+1)^2-4a(b+1)+1}{4a(b+1)^2}=\dfrac{[2a(b+1)-1]^2}{4a(b+1)^2}\ge0$.
Suy ra $a+\dfrac{1}{4a(b+1)^2}\ge\dfrac{1}{b+1}$.
Cộng hai vế với $b$: $a+b+\dfrac{1}{4a(b+1)^2}\ge b+\dfrac{1}{b+1}$.
$b+\dfrac{1}{b+1}-1=\dfrac{b^2}{b+1}>0$ vì $b>0$.
Suy ra $b+\dfrac{1}{b+1}>1$.
Vậy $a+b+\dfrac{1}{4a(b+1)^2}>1$.

#### NDB01397

> chứng minh bất đẳng thức có dấu căn.

##PP
Bước 1: Nêu điều kiện để hai vế không âm.
Bước 2: Bình phương hai vế, hoặc xét hiệu rồi viết thành $(\sqrt{a}-\sqrt{b})^2$.
Bước 3: Kết luận và nêu dấu "$=$" (nếu có).

##VD
@nguồn NDB01397:1
Cho $a$, $b$ là hai số không âm. Chứng minh: $\sqrt{a+b}\le\sqrt{a}+\sqrt{b}$.
Bài giải:
Hai vế đều không âm.
$(\sqrt{a}+\sqrt{b})^2=a+b+2\sqrt{ab}\ge a+b=(\sqrt{a+b})^2$.
Vậy $\sqrt{a+b}\le\sqrt{a}+\sqrt{b}$, dấu "$=$" xảy ra khi $a=0$ hoặc $b=0$.

##VD
@nguồn T1090000003981
Cho các số dương $a,b$. Chứng minh rằng: $\dfrac{a}{a+1}+\dfrac{b}{b+2}<\dfrac{\sqrt{a}+\sqrt{b}}{2}$.
Bài giải:
$a+1-2\sqrt{a}=(\sqrt{a}-1)^2\ge0$ nên $a+1\ge2\sqrt{a}$.
Suy ra $\dfrac{a}{a+1}\le\dfrac{a}{2\sqrt{a}}=\dfrac{\sqrt{a}}{2}$ (1)
$b+2-2\sqrt{b}=(\sqrt{b}-1)^2+1>0$ nên $b+2>2\sqrt{b}$.
Suy ra $\dfrac{b}{b+2}<\dfrac{b}{2\sqrt{b}}=\dfrac{\sqrt{b}}{2}$ (2)
Cộng (1) và (2) ta được $\dfrac{a}{a+1}+\dfrac{b}{b+2}<\dfrac{\sqrt{a}+\sqrt{b}}{2}$.

#### NDB01398

> chứng minh bất đẳng thức có dấu giá trị tuyệt đối.

##PP
Bước 1: Nếu một vế có thể âm thì xét riêng trường hợp đó.
Bước 2: Hai vế không âm thì bình phương, dùng $|a|^2=a^2$ và $|a|\cdot|b|=|ab|$.
Bước 3: Đưa về $|ab|\ge ab$.

##VD
@nguồn NDB01398:1
Cho $a$, $b$ là các số thực. Chứng minh: $|a+b|\le|a|+|b|$.
Bài giải:
Hai vế đều không âm.
$(|a|+|b|)^2-|a+b|^2=a^2+2|ab|+b^2-(a^2+2ab+b^2)=2(|ab|-ab)\ge0$ vì $|ab|\ge ab$.
Suy ra $|a+b|^2\le(|a|+|b|)^2$.
Vậy $|a+b|\le|a|+|b|$, dấu "$=$" xảy ra khi $ab\ge0$.

#### cuc-tri-khac

> bài cuối của đề: nhiều biến, nhiều căn, hoặc phương trình giải bằng cách so sánh hai vế.

##PP
Bước 1: Tìm hằng đẳng thức ẩn trong biểu thức, đưa về tổng các bình phương.
Bước 2: Đánh giá từng phần rồi cộng lại.
Bước 3: Chỉ ra giá trị của biến để mọi dấu "$=$" cùng xảy ra.

##VD
@nguồn T1090000003694
Cho $x,y$ là các số thực thoả mãn $2x^2+y^2+2xy+7x+7y+6=0$. Gọi $M$ và $m$ lần lượt là giá trị lớn nhất và giá trị nhỏ nhất của tổng $S=x+y$. Khi đó $(M+m)$ bằng
A. $2$
B. $-7$
C. $-5$
D. $1$
Bài giải:
$2x^2+y^2+2xy+7x+7y+6=0$
$(x+y)^2+7(x+y)+6=-x^2$
$S^2+7S+6=-x^2\le0$
$(S+1)(S+6)\le0$
Vì $S+6>S+1$ nên $S+6\ge0$ và $S+1\le0$, tức là $-6\le S\le-1$.
$S=-1$ khi $x=0$, $y=-1$, do đó $M=-1$.
$S=-6$ khi $x=0$, $y=-6$, do đó $m=-6$.
$M+m=-7$.
Chọn B.

##VD
@nguồn T1090000002532
Cho $x$, $y$, $z>0$ và $x+y+z=1$. Tìm giá trị nhỏ nhất của biểu thức $T=\sqrt{x^2-xy+y^2}+\sqrt{y^2-yz+z^2}+\sqrt{z^2-zx+x^2}$.
Bài giải:
$x^2-xy+y^2=\dfrac{(x+y)^2}{4}+\dfrac{3(x-y)^2}{4}\ge\dfrac{(x+y)^2}{4}$.
Vì $x,y>0$ nên $\sqrt{x^2-xy+y^2}\ge\dfrac{x+y}{2}$.
Tương tự: $\sqrt{y^2-yz+z^2}\ge\dfrac{y+z}{2}$ và $\sqrt{z^2-zx+x^2}\ge\dfrac{z+x}{2}$.
Cộng ba bất đẳng thức: $T\ge\dfrac{2(x+y+z)}{2}=1$.
Dấu "$=$" xảy ra khi $x=y=z=\dfrac{1}{3}$.
Vậy giá trị nhỏ nhất của $T$ là $1$ khi $x=y=z=\dfrac{1}{3}$.

##VD
@nguồn T1090000004239
Giải phương trình: $\sqrt{3x^2+6x+12}+\sqrt{2x^2+4x+6}=-x^2-2x+4$
Bài giải:
Phương trình đã cho là $\sqrt{3(x+1)^2+9}+\sqrt{2(x+1)^2+4}=5-(x+1)^2$.
Vì $(x+1)^2\ge0$ nên:
$\sqrt{3(x+1)^2+9}\ge3$ và $\sqrt{2(x+1)^2+4}\ge2$
Vế trái $\ge5$.
Vế phải $=5-(x+1)^2\le5$.
Hai vế bằng nhau khi cả hai cùng bằng $5$, tức là $(x+1)^2=0$, suy ra $x=-1$.
Vậy phương trình có nghiệm $x=-1$.
