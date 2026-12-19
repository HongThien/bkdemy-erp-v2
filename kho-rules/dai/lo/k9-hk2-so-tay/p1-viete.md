# PHẦN 1. HÀM SỐ Y = AX², PHƯƠNG TRÌNH BẬC HAI, ĐỊNH LÍ VIÈTE

## Định lí Viète và ứng dụng

### Định lí Viète: tìm nghiệm còn lại, tìm hai số

##TC Định lí Viète
Có sẵn :: $ax^2+bx+c=0$ ($a\ne0$) có hai nghiệm $x_1$, $x_2$
$x_1+x_2$ :: $=-\dfrac{b}{a}$
$x_1x_2$ :: $=\dfrac{c}{a}$

##TC Nhẩm nghiệm
$a+b+c=0$ :: $x_1=1$, $x_2=\dfrac{c}{a}$
$a-b+c=0$ :: $x_1=-1$, $x_2=-\dfrac{c}{a}$

##TC Tìm hai số
Biết tổng $u+v$ và tích $uv$ :: $u$, $v$ là hai nghiệm của $x^2-(u+v)x+uv=0$
$(u+v)^2-4uv<0$ :: không có hai số nào

#### NDB03692

> đề cho biết một nghiệm, hỏi nghiệm còn lại, hỏi $m$ hoặc giá trị một biểu thức.

##PP
Bước 1: Xem hệ số nào không chứa tham số. Biết $b$ thì dùng $x_1+x_2=-\dfrac{b}{a}$, biết $c$ thì dùng $x_1x_2=\dfrac{c}{a}$.
Bước 2: Thay nghiệm đã biết vào để tính nghiệm còn lại.
Bước 3: Thay hai nghiệm vào biểu thức đề hỏi.

##VD
@nguồn T1090000003670
Cho phương trình $x^2+(3m+2)x+5=0$ có một nghiệm là $-5$. Nghiệm còn lại của phương trình là
A. $-1$
B. $2$
C. $-3$
D. $3$
Bài giải:
Theo định lí Viète: $x_1\cdot x_2=5$.
Thay $x_1=-5$ ta được $-5\cdot x_2=5$.
Suy ra $x_2=-1$.
Chọn A.

##VD
@nguồn T1090000003789
Biết rằng phương trình bậc hai $x^2+x+m=0$ có hai nghiệm là $x_1=\sqrt{2}-1$ và $x_2$. Tính giá trị của biểu thức $A=2025x_1-2026x_2$.
Bài giải:
Theo định lí Viète: $x_1+x_2=-1$.
Suy ra $x_2=-1-x_1=-1-(\sqrt{2}-1)=-\sqrt{2}$.
$A=2025(\sqrt{2}-1)-2026\cdot(-\sqrt{2})$
$=2025\sqrt{2}-2025+2026\sqrt{2}$
$=4051\sqrt{2}-2025$.
Vậy $A=4051\sqrt{2}-2025$.

##VD
@nguồn T1090000003624
Cho phương trình $x^2-x+m=0$ có hai nghiệm $x_1$, $x_2$ và $x_1=\dfrac{1+\sqrt{13}}{2}$. Tính giá trị của biểu thức $A=3x_1^2x_2+3x_1x_2^2$.
Bài giải:
Theo định lí Viète: $x_1+x_2=1$.
Suy ra $x_2=1-x_1=1-\dfrac{1+\sqrt{13}}{2}=\dfrac{1-\sqrt{13}}{2}$.
$x_1x_2=\dfrac{1+\sqrt{13}}{2}\cdot\dfrac{1-\sqrt{13}}{2}=\dfrac{1-13}{4}=-3$.
$A=3x_1x_2(x_1+x_2)=3\cdot(-3)\cdot1=-9$.
Vậy $A=-9$.

#### NDB03693

> đề cho tổng và tích của hai số · cho hai nghiệm rồi bắt lập phương trình.

##PP
Bước 1: Tính tổng và tích của hai số.
Bước 2: Viết phương trình $x^2-(\text{tổng})x+\text{tích}=0$.
Bước 3: Giải phương trình. Hai nghiệm là hai số cần tìm.

##CY Đưa về tổng và tích
Cho hiệu $x-y$ :: đặt $z=-y$, khi đó $x+z=x-y$ và $x\cdot z=-xy$
Cho $x^2+y^2$ và $xy$ :: $(x+y)^2=x^2+y^2+2xy$, tổng có hai giá trị đối nhau

##VD
@nguồn dc03.26
Tìm hai số $x$ và $y$ biết:
a) $x+y=18$ và $xy=77$
b) $x+y=-3$ và $xy=5$
c) $x-y=2\sqrt{3}$ và $xy=1$
d) $x^2+y^2=34$ và $xy=-15$
Bài giải:
a) $x$, $y$ là hai nghiệm của phương trình $t^2-18t+77=0$.
$\Delta'=(-9)^2-77=4>0$ nên $t_1=9+2=11$, $t_2=9-2=7$.
Vậy hai số cần tìm là $11$ và $7$.
b) $x$, $y$ là hai nghiệm của phương trình $t^2+3t+5=0$.
$\Delta=3^2-4\cdot1\cdot5=-11<0$ nên phương trình vô nghiệm.
Vậy không có hai số nào thoả mãn.
c) Đặt $z=-y$. Khi đó $x+z=2\sqrt{3}$ và $xz=-xy=-1$.
$x$, $z$ là hai nghiệm của phương trình $t^2-2\sqrt{3}t-1=0$.
$\Delta'=(-\sqrt{3})^2+1=4>0$ nên $t_1=\sqrt{3}+2$, $t_2=\sqrt{3}-2$.
Nếu $x=\sqrt{3}+2$ thì $z=\sqrt{3}-2$, do đó $y=2-\sqrt{3}$.
Nếu $x=\sqrt{3}-2$ thì $z=\sqrt{3}+2$, do đó $y=-2-\sqrt{3}$.
Vậy $(x;y)$ là $(2+\sqrt{3};\,2-\sqrt{3})$ hoặc $(\sqrt{3}-2;\,-2-\sqrt{3})$.
d) $(x+y)^2=x^2+y^2+2xy=34-30=4$.
Suy ra $x+y=2$ hoặc $x+y=-2$.
Nếu $x+y=2$ thì $x$, $y$ là hai nghiệm của $t^2-2t-15=0$, tức là $5$ và $-3$.
Nếu $x+y=-2$ thì $x$, $y$ là hai nghiệm của $t^2+2t-15=0$, tức là $3$ và $-5$.
Vậy hai số cần tìm là $5$ và $-3$, hoặc $3$ và $-5$.

##VD
@nguồn T1090000004224
Lập phương trình bậc hai có hai nghiệm là $\sqrt{5}+1$ và $\sqrt{5}-1$.
Bài giải:
$(\sqrt{5}+1)+(\sqrt{5}-1)=2\sqrt{5}$.
$(\sqrt{5}+1)(\sqrt{5}-1)=5-1=4$.
Vậy phương trình cần lập là $x^2-2\sqrt{5}x+4=0$.

### Biểu thức của hai nghiệm

##TC Đổi về tổng và tích hai nghiệm
$x_1^2+x_2^2$ :: $=(x_1+x_2)^2-2x_1x_2$
$(x_1-x_2)^2$ :: $=(x_1+x_2)^2-4x_1x_2$
$x_1^3+x_2^3$ :: $=(x_1+x_2)^3-3x_1x_2(x_1+x_2)$
$\dfrac{1}{x_1}+\dfrac{1}{x_2}$ :: $=\dfrac{x_1+x_2}{x_1x_2}$
$\dfrac{x_1}{x_2}+\dfrac{x_2}{x_1}$ :: $=\dfrac{(x_1+x_2)^2-2x_1x_2}{x_1x_2}$

##TC Có căn, có giá trị tuyệt đối
$\left(\sqrt{x_1}+\sqrt{x_2}\right)^2$ :: $=x_1+x_2+2\sqrt{x_1x_2}$, cần $x_1\ge0$, $x_2\ge0$
$|x_1-x_2|^2$ :: $=(x_1+x_2)^2-4x_1x_2$
$\left(|x_1|+|x_2|\right)^2$ :: $=(x_1+x_2)^2-2x_1x_2+2|x_1x_2|$

#### NDB03695

> đổi chỗ $x_1$ và $x_2$ thì biểu thức không đổi · đề ghi "không giải phương trình".

##PP
Bước 1: Chứng tỏ phương trình có hai nghiệm: tính $\Delta$, hoặc chỉ ra $a$ và $c$ trái dấu.
Bước 2: Viết $x_1+x_2$ và $x_1x_2$ theo định lí Viète.
Bước 3: Biến đổi biểu thức cho tới khi chỉ còn $x_1+x_2$ và $x_1x_2$ rồi thay số.

##VD
@nguồn T1090000003529
Cho phương trình bậc hai $x^2+3x-5=0$. Chứng minh rằng phương trình có hai nghiệm phân biệt $x_1$, $x_2$. Tính $x_1+x_2-x_1x_2$.
Bài giải:
$\Delta=3^2-4\cdot1\cdot(-5)=29>0$ nên phương trình có hai nghiệm phân biệt $x_1$, $x_2$.
Theo định lí Viète: $x_1+x_2=-3$ và $x_1x_2=-5$.
Vậy $x_1+x_2-x_1x_2=-3-(-5)=2$.

##VD
@nguồn T1090000004258
Cho phương trình $x^2-5x+4=0$. Không giải phương trình, hãy tính giá trị của biểu thức $A=\dfrac{5x_1-x_2}{x_1}-\dfrac{x_1-5x_2}{x_2}$.
Bài giải:
$\Delta=(-5)^2-4\cdot1\cdot4=9>0$ nên phương trình có hai nghiệm phân biệt $x_1$, $x_2$.
Theo định lí Viète: $x_1+x_2=5$ và $x_1x_2=4$.
$A=5-\dfrac{x_2}{x_1}-\left(\dfrac{x_1}{x_2}-5\right)$
$=10-\dfrac{x_1^2+x_2^2}{x_1x_2}$
$=10-\dfrac{(x_1+x_2)^2-2x_1x_2}{x_1x_2}$.
Thay số: $A=10-\dfrac{5^2-2\cdot4}{4}=10-\dfrac{17}{4}=\dfrac{23}{4}$.
Vậy $A=\dfrac{23}{4}$.

##VD
@nguồn T1090000004203
Cho phương trình $x^2-12x+4=0$ có hai nghiệm dương phân biệt $x_1$, $x_2$. Không giải phương trình, hãy tính giá trị của biểu thức $T=\dfrac{x_1^2+x_2^2}{\sqrt{x_1}+\sqrt{x_2}}$.
Bài giải:
Theo định lí Viète: $x_1+x_2=12$ và $x_1x_2=4$.
$x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=12^2-2\cdot4=136$.
$(\sqrt{x_1}+\sqrt{x_2})^2=x_1+x_2+2\sqrt{x_1x_2}=12+2\sqrt{4}=16$.
Vì $\sqrt{x_1}+\sqrt{x_2}>0$ nên $\sqrt{x_1}+\sqrt{x_2}=4$.
Vậy $T=\dfrac{136}{4}=34$.

##VD
@nguồn T1090000004065
Cho phương trình $x^2-8x-5=0$ có hai nghiệm $x_1>x_2$. Không giải phương trình, tính giá trị biểu thức $T=\dfrac{|x_1|-|x_2|}{x_1^2+x_2^2}$.
Bài giải:
Theo định lí Viète: $x_1+x_2=8$ và $x_1x_2=-5$.
Vì $x_1x_2<0$ và $x_1>x_2$ nên $x_1>0>x_2$.
Suy ra $|x_1|-|x_2|=x_1-(-x_2)=x_1+x_2=8$.
$x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=8^2-2\cdot(-5)=74$.
Vậy $T=\dfrac{8}{74}=\dfrac{4}{37}$.

#### bt-khong-doi-xung

> đổi chỗ $x_1$ và $x_2$ thì biểu thức thay đổi, ví dụ $x_1^2+3x_2$, $x_1^3+10x_2$.

##PP
Bước 1: Viết $x_1+x_2$ và $x_1x_2$ theo định lí Viète.
Bước 2: $x_1$ là nghiệm nên thay vào phương trình, rút $x_1^2$ theo $x_1$.
Bước 3: Hạ bậc biểu thức cho tới khi chỉ còn $x_1+x_2$ và $x_1x_2$.

##VD
@nguồn T1090000002505
Cho phương trình $4x^2-2x-1=0$ có hai nghiệm là $x_1$; $x_2$. Không giải phương trình, hãy tính giá trị của biểu thức $A=(x_1-x_2)^2-x_1\left(x_1-\dfrac{1}{2}\right)$.
Bài giải:
Theo định lí Viète: $x_1+x_2=\dfrac{1}{2}$ và $x_1x_2=-\dfrac{1}{4}$.
$(x_1-x_2)^2=(x_1+x_2)^2-4x_1x_2=\dfrac{1}{4}+1=\dfrac{5}{4}$.
Vì $x_1$ là nghiệm của phương trình nên $4x_1^2-2x_1-1=0$.
Suy ra $x_1^2-\dfrac{1}{2}x_1=\dfrac{1}{4}$, tức là $x_1\left(x_1-\dfrac{1}{2}\right)=\dfrac{1}{4}$.
Vậy $A=\dfrac{5}{4}-\dfrac{1}{4}=1$.

##VD
@nguồn T1090000004073
Cho phương trình $x^2-3x-1=0$ có hai nghiệm phân biệt $x_1$, $x_2$. Không giải phương trình, hãy tính giá trị của biểu thức $A=x_1^3+10x_2-30$.
Bài giải:
Theo định lí Viète: $x_1+x_2=3$.
Vì $x_1$ là nghiệm của phương trình nên $x_1^2=3x_1+1$.
$x_1^3=x_1\cdot x_1^2=x_1(3x_1+1)=3x_1^2+x_1$
$=3(3x_1+1)+x_1=10x_1+3$.
$A=10x_1+3+10x_2-30=10(x_1+x_2)-27$.
Vậy $A=10\cdot3-27=3$.

##VD
@nguồn T1090000004103
Biết phương trình $x^2+10x+4=0$ có hai nghiệm âm phân biệt $x_1$, $x_2$. Không giải phương trình, hãy tính giá trị của biểu thức $A=\sqrt{-16x_1+5}-x_2$.
Bài giải:
Theo định lí Viète: $x_1+x_2=-10$.
Vì $x_1$ là nghiệm của phương trình nên $x_1^2+10x_1+4=0$.
Cộng $-16x_1+5$ vào hai vế: $x_1^2-6x_1+9=-16x_1+5$.
Do đó $-16x_1+5=(x_1-3)^2$.
Suy ra $\sqrt{-16x_1+5}=|x_1-3|=3-x_1$ (vì $x_1<0$).
$A=3-x_1-x_2=3-(x_1+x_2)=3-(-10)=13$.
Vậy $A=13$.

#### NDB03696

> đề cho phương trình có nghiệm $x_1$, $x_2$ rồi bắt lập phương trình khác có nghiệm $\dfrac{1}{x_1}$ và $\dfrac{1}{x_2}$, $x_1^2$ và $x_2^2$…

##PP
Bước 1: Viết $x_1+x_2$ và $x_1x_2$ của phương trình đã cho.
Bước 2: Tính tổng và tích của hai nghiệm mới.
Bước 3: Phương trình cần lập là $x^2-(\text{tổng mới})x+\text{tích mới}=0$.

##VD
@nguồn dc10.44
Cho phương trình $x^2+x-3=0$ có hai nghiệm $x_1$, $x_2$. Lập phương trình bậc hai có hai nghiệm là $\dfrac{1}{x_1}$ và $\dfrac{1}{x_2}$.
Bài giải:
Theo định lí Viète: $x_1+x_2=-1$ và $x_1x_2=-3$.
$\dfrac{1}{x_1}+\dfrac{1}{x_2}=\dfrac{x_1+x_2}{x_1x_2}=\dfrac{-1}{-3}=\dfrac{1}{3}$.
$\dfrac{1}{x_1}\cdot\dfrac{1}{x_2}=\dfrac{1}{x_1x_2}=-\dfrac{1}{3}$.
Phương trình cần lập là $x^2-\dfrac{1}{3}x-\dfrac{1}{3}=0$, hay $3x^2-x-1=0$.

##VD
@nguồn dc24.25 ý c
Cho phương trình $x^2-6x+7=0$ có hai nghiệm là $x_1$ và $x_2$. Lập một phương trình bậc hai với hệ số nguyên có các nghiệm là $u=2x_1+x_2$ và $v=2x_2+x_1$.
Bài giải:
$\Delta'=(-3)^2-7=2>0$ nên phương trình có hai nghiệm phân biệt $x_1$, $x_2$.
Theo định lí Viète: $x_1+x_2=6$ và $x_1x_2=7$.
$u=x_1+(x_1+x_2)=x_1+6$ và $v=x_2+(x_1+x_2)=x_2+6$.
$u+v=x_1+x_2+12=6+12=18$.
$uv=(x_1+6)(x_2+6)=x_1x_2+6(x_1+x_2)+36=7+36+36=79$.
Vậy phương trình cần lập là $x^2-18x+79=0$.

### Viète với phương trình chứa tham số

##TC Làm trước tiên
Phương trình có hai nghiệm :: $a\ne0$ và $\Delta\ge0$
Phương trình có hai nghiệm phân biệt :: $a\ne0$ và $\Delta>0$
$a$ và $c$ trái dấu :: luôn có hai nghiệm phân biệt, không cần tính $\Delta$
Tìm được $m$ :: so lại với điều kiện vừa tìm rồi mới kết luận

##TC Nhìn hệ thức để chọn cách làm
Đổi chỗ $x_1$, $x_2$ mà không đổi :: đưa về $x_1+x_2$ và $x_1x_2$
Đổi chỗ thì khác đi :: ghép với $x_1+x_2$ để tính riêng từng nghiệm
$\Delta$ là bình phương của một biểu thức :: tính hẳn hai nghiệm theo $m$

#### NDB03697

> đề cho hệ thức như $x_1^2+x_2^2=20$, $\sqrt{x_1}+\sqrt{x_2}=3$, hỏi $m$.

##PP
Bước 1: Tìm điều kiện của $m$ để phương trình có hai nghiệm.
Bước 2: Viết $x_1+x_2$ và $x_1x_2$ theo $m$.
Bước 3: Biến đổi hệ thức về tổng và tích, thay vào để được phương trình ẩn $m$.
Bước 4: Giải tìm $m$, đối chiếu với điều kiện rồi kết luận.

##VD
@nguồn T1090000002479
Cho phương trình $x^2-6x-2m+3=0$. Tìm $m$ để phương trình có hai nghiệm phân biệt $x_1$, $x_2$ thoả mãn $x_1^2+x_2^2=20$.
Bài giải:
$\Delta'=(-3)^2-(-2m+3)=2m+6$.
Phương trình có hai nghiệm phân biệt khi $2m+6>0$, tức là $m>-3$.
Theo định lí Viète: $x_1+x_2=6$ và $x_1x_2=-2m+3$.
$x_1^2+x_2^2=20$
$(x_1+x_2)^2-2x_1x_2=20$
$6^2-2(-2m+3)=20$
$30+4m=20$
$m=-2{,}5$ (thoả mãn $m>-3$).
Vậy $m=-2{,}5$.

##VD
@nguồn T1090000003639
Cho phương trình $x^2-6x+m=0$. Tìm tất cả các giá trị của $m$ để phương trình có hai nghiệm phân biệt $x_1$, $x_2$ thoả mãn $x_1^2x_2+x_1x_2^2\ge36$.
Bài giải:
$\Delta'=(-3)^2-m=9-m$.
Phương trình có hai nghiệm phân biệt khi $9-m>0$, tức là $m<9$.
Theo định lí Viète: $x_1+x_2=6$ và $x_1x_2=m$.
$x_1^2x_2+x_1x_2^2\ge36$
$x_1x_2(x_1+x_2)\ge36$
$6m\ge36$
$m\ge6$.
Kết hợp với $m<9$ ta được $6\le m<9$.
Vậy $6\le m<9$.

##VD
@nguồn T1090000003613
Biết phương trình bậc hai $x^2-(m+1)x+m=0$ có hai nghiệm $x_1$, $x_2$ thoả mãn $\sqrt{x_1}+\sqrt{x_2}=3$. Tính $x_1^3+x_2^3$.
Bài giải:
Phương trình có $a+b+c=1-(m+1)+m=0$ nên có hai nghiệm là $1$ và $m$.
Để có $\sqrt{x_1}$ và $\sqrt{x_2}$ thì $m\ge0$.
$\sqrt{x_1}+\sqrt{x_2}=3$ trở thành $\sqrt{1}+\sqrt{m}=3$.
Suy ra $\sqrt{m}=2$ nên $m=4$ (thoả mãn).
Vậy $x_1^3+x_2^3=1^3+4^3=65$.

#### NDB03698

> hệ thức như $2x_1-5x_2=-8$, $x_1^2=2x_2+5$: đổi chỗ $x_1$ và $x_2$ thì thành hệ thức khác.

##PP
Bước 1: Tìm điều kiện của $m$ để phương trình có hai nghiệm.
Bước 2: Viết $x_1+x_2$ và $x_1x_2$.
Bước 3: Hệ thức bậc nhất thì ghép với $x_1+x_2$ để tính $x_1$, $x_2$. Hệ thức có $x_1^2$ thì rút $x_2$ từ tổng rồi thế vào, hoặc rút $x_1^2$ từ phương trình.
Bước 4: Thay hai nghiệm vào $x_1x_2$ để tìm $m$, đối chiếu điều kiện.

##VD
@nguồn T1090000002511
Cho phương trình $x^2-3x+m-1=0$. Tìm $m$ để phương trình có hai nghiệm $x_1$, $x_2$ thoả mãn $2x_1-5x_2=-8$.
Bài giải:
$\Delta=(-3)^2-4(m-1)=13-4m$.
Phương trình có hai nghiệm khi $13-4m\ge0$, tức là $m\le\dfrac{13}{4}$.
Theo định lí Viète: $x_1+x_2=3$ và $x_1x_2=m-1$.
Từ $x_1+x_2=3$ suy ra $x_1=3-x_2$.
Thay vào hệ thức: $2(3-x_2)-5x_2=-8$
$6-7x_2=-8$
$x_2=2$, do đó $x_1=1$.
Khi đó $m-1=x_1x_2=2$ nên $m=3$ (thoả mãn $m\le\dfrac{13}{4}$).
Vậy $m=3$.

##VD
@nguồn dc16.9
Cho phương trình $x^2+x+2m-4=0$ ($x$ là ẩn, $m$ là tham số). Tìm $m$ để phương trình có hai nghiệm $x_1$, $x_2$ thoả mãn $x_1^2=2x_2+5$.
Bài giải:
$\Delta=1^2-4(2m-4)=17-8m$.
Phương trình có hai nghiệm khi $17-8m\ge0$, tức là $m\le\dfrac{17}{8}$.
Theo định lí Viète: $x_1+x_2=-1$ và $x_1x_2=2m-4$.
Từ $x_1+x_2=-1$ suy ra $x_2=-1-x_1$.
Thay vào hệ thức: $x_1^2=2(-1-x_1)+5$
$x_1^2+2x_1-3=0$.
Suy ra $x_1=1$ hoặc $x_1=-3$.
Nếu $x_1=1$ thì $x_2=-2$, khi đó $2m-4=-2$ nên $m=1$ (thoả mãn).
Nếu $x_1=-3$ thì $x_2=2$, khi đó $2m-4=-6$ nên $m=-1$ (thoả mãn).
Vậy $m=1$ hoặc $m=-1$.

##VD
@nguồn T1090000003905
Tìm các giá trị của tham số $m$ sao cho phương trình $x^2-2mx-4m-5=0$ có hai nghiệm $x_1$, $x_2$ thoả mãn $x_1^2-2(m-1)x_1+2x_2-4m=5+2x_1x_2$.
Bài giải:
$\Delta'=(-m)^2-(-4m-5)=m^2+4m+5=(m+2)^2+1>0$ với mọi $m$.
Do đó phương trình luôn có hai nghiệm phân biệt $x_1$, $x_2$.
Theo định lí Viète: $x_1+x_2=2m$ và $x_1x_2=-4m-5$.
Vì $x_1$ là nghiệm của phương trình nên $x_1^2=2mx_1+4m+5$.
Thay vào hệ thức: $2mx_1+4m+5-2mx_1+2x_1+2x_2-4m=5+2x_1x_2$
$2(x_1+x_2)=2x_1x_2$
$x_1+x_2=x_1x_2$
$2m=-4m-5$
$m=-\dfrac{5}{6}$.
Vậy $m=-\dfrac{5}{6}$.

##VD
@nguồn T1090000004130
Cho phương trình bậc hai (ẩn $x$): $x^2-mx-1=0$ có hai nghiệm $x_1$, $x_2$ thoả mãn $|x_1x_2|+5|x_1|=5x_2$. Tính giá trị của biểu thức $A=x_1^2x_2+x_1x_2^2$.
Bài giải:
Phương trình có $a$ và $c$ trái dấu nên luôn có hai nghiệm phân biệt $x_1$, $x_2$.
Theo định lí Viète: $x_1x_2=-1$ nên $x_1$ và $x_2$ trái dấu.
Vì $5x_2=|x_1x_2|+5|x_1|>0$ nên $x_2>0$, do đó $x_1<0$.
Khi đó $|x_1|=-x_1$ và hệ thức trở thành $1-5x_1=5x_2$.
Suy ra $x_1+x_2=\dfrac{1}{5}$.
$A=x_1x_2(x_1+x_2)=-1\cdot\dfrac{1}{5}=-\dfrac{1}{5}$.
Vậy $A=-\dfrac{1}{5}$.

#### hai-nghiem-theo-m

> $\Delta$ là bình phương của một biểu thức, hoặc $a+b+c=0$, $a-b+c=0$.

##PP
Bước 1: Tính $\Delta$, viết thành bình phương, tìm điều kiện của $m$.
Bước 2: Tính hai nghiệm, một nghiệm thường là số.
Bước 3: Đề không nói nghiệm nào là $x_1$ thì xét cả hai trường hợp.
Bước 4: Giải từng trường hợp, đối chiếu điều kiện.

##VD
@nguồn T1090000003753
Cho phương trình $x^2-(m+2)x+2m=0$ $(1)$ với $m$ là tham số.
a) Giải phương trình $(1)$ với $m=3$.
b) Tìm các giá trị của tham số $m$ để phương trình $(1)$ có hai nghiệm phân biệt $x_1$, $x_2$ thoả mãn hệ thức $x_1=2x_2^2$.
Bài giải:
a) Với $m=3$, phương trình $(1)$ trở thành $x^2-5x+6=0$.
$\Delta=(-5)^2-4\cdot1\cdot6=1>0$.
Phương trình có hai nghiệm phân biệt $x=3$ và $x=2$.
b) $\Delta=(m+2)^2-4\cdot2m=m^2-4m+4=(m-2)^2$.
Phương trình $(1)$ có hai nghiệm phân biệt khi $(m-2)^2>0$, tức là $m\ne2$.
Khi đó hai nghiệm là $\dfrac{m+2+(m-2)}{2}=m$ và $\dfrac{m+2-(m-2)}{2}=2$.
Trường hợp 1: $x_1=2$, $x_2=m$.
$x_1=2x_2^2$ trở thành $2=2m^2$ nên $m=1$ hoặc $m=-1$ (thoả mãn $m\ne2$).
Trường hợp 2: $x_1=m$, $x_2=2$.
$x_1=2x_2^2$ trở thành $m=2\cdot2^2=8$ (thoả mãn $m\ne2$).
Vậy $m\in\{-1;\,1;\,8\}$.

##VD
@nguồn T1090000003830
Cho phương trình $x^2+(m+1)x+2m-2=0$ với $m$ là tham số.
1) Chứng minh rằng phương trình luôn có hai nghiệm $x_1$, $x_2$ với mọi $m$.
2) Tìm $m$ để phương trình có hai nghiệm $x_1$, $x_2$ thoả mãn hệ thức $\sqrt{x_1}<x_2^2$.
Bài giải:
1) $\Delta=(m+1)^2-4(2m-2)=m^2-6m+9=(m-3)^2\ge0$ với mọi $m$.
Do đó phương trình luôn có hai nghiệm $x_1$, $x_2$ với mọi $m$.
2) Hai nghiệm là $\dfrac{-(m+1)+(m-3)}{2}=-2$ và $\dfrac{-(m+1)-(m-3)}{2}=1-m$.
Để có $\sqrt{x_1}$ thì $x_1\ge0$, do đó $x_1=1-m$ và $x_2=-2$.
Điều kiện: $1-m\ge0$, tức là $m\le1$.
$\sqrt{x_1}<x_2^2$ trở thành $\sqrt{1-m}<4$.
Hai vế không âm nên $1-m<16$, tức là $m>-15$.
Vậy $-15<m\le1$.

#### NDB03699

> đề hỏi hai nghiệm trái dấu · cùng dấu · cùng dương · cùng âm.

##TC Dấu của hai nghiệm
Trái dấu :: $x_1x_2<0$
Cùng dấu :: $\Delta\ge0$, $x_1x_2>0$
Cùng dương :: $\Delta\ge0$, $x_1x_2>0$, $x_1+x_2>0$
Cùng âm :: $\Delta\ge0$, $x_1x_2>0$, $x_1+x_2<0$
Hai nghiệm phân biệt :: thay $\Delta\ge0$ bằng $\Delta>0$

##VD
@nguồn dc04.9
Phương trình nào sau đây có hai nghiệm trái dấu?
A. $x^2+1=0$
B. $x^2+4x+1=0$
C. $x^2-4x+1=0$
D. $x^2+x+1-\sqrt{3}=0$
Bài giải:
Phương trình có hai nghiệm trái dấu khi $a$ và $c$ trái dấu.
Phương án A, B, C có $a=1$ và $c=1$ cùng dấu nên không có hai nghiệm trái dấu.
Phương án D có $a=1>0$ và $c=1-\sqrt{3}<0$ nên có hai nghiệm trái dấu.
Chọn D.

##VD
@nguồn dc14.6
Tìm các giá trị của tham số $m$ để phương trình:
a) $x^2-2(m-1)x+2m-3=0$ có hai nghiệm phân biệt trái dấu
b) $x^2-2(m-3)x+5-2m=0$ có hai nghiệm phân biệt âm
c) $x^2-6x+2m+1=0$ có hai nghiệm phân biệt cùng dương
d) $x^2-2(m-1)x-3-m=0$ có đúng một nghiệm dương
Bài giải:
a) Phương trình có hai nghiệm trái dấu khi $x_1x_2<0$.
$2m-3<0$ nên $m<\dfrac{3}{2}$.
Vậy $m<\dfrac{3}{2}$.
b) $\Delta'=(m-3)^2-(5-2m)=m^2-4m+4=(m-2)^2$.
Phương trình có hai nghiệm phân biệt âm khi $\Delta'>0$, $x_1x_2>0$ và $x_1+x_2<0$.
$\Delta'>0$ khi $m\ne2$.
$x_1x_2=5-2m>0$ khi $m<\dfrac{5}{2}$.
$x_1+x_2=2(m-3)<0$ khi $m<3$.
Vậy $m<\dfrac{5}{2}$ và $m\ne2$.
c) $\Delta'=(-3)^2-(2m+1)=8-2m$.
Phương trình có hai nghiệm phân biệt cùng dương khi $\Delta'>0$, $x_1x_2>0$ và $x_1+x_2>0$.
$\Delta'=8-2m>0$ khi $m<4$.
$x_1x_2=2m+1>0$ khi $m>-\dfrac{1}{2}$.
$x_1+x_2=6>0$ luôn đúng.
Vậy $-\dfrac{1}{2}<m<4$.
d) $\Delta'=(m-1)^2-(-3-m)=m^2-m+4=\left(m-\dfrac{1}{2}\right)^2+\dfrac{15}{4}>0$ với mọi $m$.
Phương trình luôn có hai nghiệm phân biệt nên có đúng một nghiệm dương khi nghiệm còn lại âm hoặc bằng $0$.
Nếu có nghiệm bằng $0$ thì $-3-m=0$, tức là $m=-3$. Khi đó phương trình là $x^2+8x=0$, hai nghiệm là $0$ và $-8$, không có nghiệm dương (loại).
Nếu hai nghiệm trái dấu thì $-3-m<0$, tức là $m>-3$.
Vậy $m>-3$.

#### dk-khac

> đề hỏi nghiệm nguyên · $x_1<2<x_2$ · hai nghiệm là độ dài hai cạnh của tam giác.

##TC Đổi điều kiện ra tổng và tích hai nghiệm
$x_1<k<x_2$ :: $(x_1-k)(x_2-k)<0$
$k<x_1<x_2$ :: $\Delta>0$, $(x_1-k)+(x_2-k)>0$, $(x_1-k)(x_2-k)>0$
Hai nghiệm nguyên, tích $x_1x_2$ là một số :: $x_1$, $x_2$ là ước của số đó
Hai cạnh góc vuông, cạnh huyền $d$ :: $x_1+x_2>0$, $x_1x_2>0$, $x_1^2+x_2^2=d^2$

##VD
@nguồn T1090000004164
Cho phương trình $x^2-mx-3=0$, $x$ là ẩn số. Tìm tất cả các giá trị của $m$ để phương trình trên có hai nghiệm nguyên.
Bài giải:
Phương trình có $a$ và $c$ trái dấu nên luôn có hai nghiệm phân biệt $x_1$, $x_2$.
Theo định lí Viète: $x_1+x_2=m$ và $x_1x_2=-3$.
Hai nghiệm nguyên có tích bằng $-3$ nên hai nghiệm là $1$ và $-3$, hoặc $-1$ và $3$.
Nếu hai nghiệm là $1$ và $-3$ thì $m=1+(-3)=-2$.
Nếu hai nghiệm là $-1$ và $3$ thì $m=-1+3=2$.
Vậy $m=2$ hoặc $m=-2$.

##VD
@nguồn dc10.43
Tìm $m$ để phương trình $x^2+(2-m)x+1=0$ có nghiệm $x_1$, $x_2$ thoả mãn điều kiện $-1<x_1<x_2$.
Bài giải:
$\Delta=(2-m)^2-4=m^2-4m=m(m-4)$.
Theo định lí Viète, khi phương trình có hai nghiệm thì $x_1+x_2=m-2$ và $x_1x_2=1$.
$-1<x_1<x_2$ khi $\Delta>0$, $(x_1+1)+(x_2+1)>0$ và $(x_1+1)(x_2+1)>0$.
$(x_1+1)+(x_2+1)=m-2+2=m$.
$(x_1+1)(x_2+1)=x_1x_2+(x_1+x_2)+1=1+m-2+1=m$.
Cả hai biểu thức đều dương khi $m>0$.
Vì $m>0$ nên $m(m-4)>0$ khi $m-4>0$, tức là $m>4$.
Vậy $m>4$.

##VD
@nguồn dc07.11
Cho phương trình $x^2-2(m+1)x+2m+1=0$ $(1)$ với $m$ là tham số.
a) Chứng minh phương trình $(1)$ luôn có nghiệm với mọi $m$.
b) Tìm $m$ để phương trình có hai nghiệm là độ dài hai cạnh góc vuông của một tam giác vuông có cạnh huyền bằng $\sqrt{5}$.
c) Tìm $m$ để phương trình có hai nghiệm phân biệt $x_1$, $x_2$ thoả mãn $x_1<2<x_2$.
Bài giải:
a) $\Delta'=(m+1)^2-(2m+1)=m^2\ge0$ với mọi $m$.
Vậy phương trình $(1)$ luôn có nghiệm với mọi $m$.
b) Theo định lí Viète: $x_1+x_2=2m+2$ và $x_1x_2=2m+1$.
Hai nghiệm là độ dài hai cạnh nên $2m+2>0$ và $2m+1>0$, tức là $m>-\dfrac{1}{2}$.
Theo định lí Pythagore: $x_1^2+x_2^2=5$
$(x_1+x_2)^2-2x_1x_2=5$
$(2m+2)^2-2(2m+1)=5$
$4m^2+4m-3=0$.
Suy ra $m=\dfrac{1}{2}$ (thoả mãn) hoặc $m=-\dfrac{3}{2}$ (loại).
Vậy $m=\dfrac{1}{2}$.
c) $x_1<2<x_2$ khi $(x_1-2)(x_2-2)<0$
$x_1x_2-2(x_1+x_2)+4<0$
$2m+1-2(2m+2)+4<0$
$-2m+1<0$
$m>\dfrac{1}{2}$.
Khi đó $\Delta'=m^2>0$ nên phương trình có hai nghiệm phân biệt.
Vậy $m>\dfrac{1}{2}$.

#### NDB03700

> đề hỏi hệ thức giữa $x_1$ và $x_2$ không chứa $m$ · chứng minh giá trị biểu thức không phụ thuộc $m$.

##PP
Bước 1: Tìm điều kiện để phương trình có hai nghiệm.
Bước 2: Viết $x_1+x_2$ và $x_1x_2$ theo $m$.
Bước 3: Nhân tổng, tích với số thích hợp rồi cộng, trừ để mất $m$.

##VD
@nguồn dc03.23
Cho phương trình $x^2-2(m-2)x+2m-5=0$ ($m$ là tham số).
a) Tìm điều kiện của $m$ để phương trình có hai nghiệm phân biệt $x_1$; $x_2$.
b) Tìm hệ thức liên hệ giữa $x_1$; $x_2$ không phụ thuộc vào tham số $m$.
Bài giải:
a) $\Delta'=(m-2)^2-(2m-5)=m^2-6m+9=(m-3)^2$.
Phương trình có hai nghiệm phân biệt khi $(m-3)^2>0$, tức là $m\ne3$.
Vậy $m\ne3$.
b) Theo định lí Viète: $x_1+x_2=2m-4$ và $x_1x_2=2m-5$.
Trừ theo vế: $x_1+x_2-x_1x_2=(2m-4)-(2m-5)=1$.
Vậy hệ thức cần tìm là $x_1+x_2-x_1x_2=1$.

##VD
@nguồn T1090000004252
Cho phương trình $x^2-2(m+1)x+m-4=0$. Chứng minh rằng phương trình luôn có hai nghiệm phân biệt với mọi $m$. Gọi $x_1$; $x_2$ là hai nghiệm của phương trình. Chứng minh giá trị của biểu thức $A=x_1(1-x_2)+x_2(1-x_1)$ không phụ thuộc vào $m$.
Bài giải:
$\Delta'=(m+1)^2-(m-4)=m^2+m+5=\left(m+\dfrac{1}{2}\right)^2+\dfrac{19}{4}>0$ với mọi $m$.
Do đó phương trình luôn có hai nghiệm phân biệt với mọi $m$.
Theo định lí Viète: $x_1+x_2=2m+2$ và $x_1x_2=m-4$.
$A=x_1-x_1x_2+x_2-x_1x_2=(x_1+x_2)-2x_1x_2$
$=2m+2-2(m-4)=10$.
Vậy $A=10$ với mọi $m$, không phụ thuộc vào $m$.

#### m-cuc-tri

> đề hỏi $m$ để $x_1^2+x_2^2$ hoặc một biểu thức của hai nghiệm nhỏ nhất, lớn nhất.

##PP
Bước 1: Tìm điều kiện của $m$ để phương trình có hai nghiệm.
Bước 2: Viết biểu thức theo $x_1+x_2$ và $x_1x_2$, rồi theo $m$.
Bước 3: Đưa về bình phương cộng một số.
Bước 4: Tìm $m$ để dấu "$=$" xảy ra, đối chiếu với điều kiện.

##VD
@nguồn dc11.37
Cho phương trình $x^2-2(m-1)x-m-3=0$. Tìm $m$ để biểu thức $A=x_1^2+x_2^2$ đạt giá trị nhỏ nhất.
Bài giải:
$\Delta'=(m-1)^2-(-m-3)=m^2-m+4=\left(m-\dfrac{1}{2}\right)^2+\dfrac{15}{4}>0$ với mọi $m$.
Do đó phương trình luôn có hai nghiệm phân biệt $x_1$, $x_2$.
Theo định lí Viète: $x_1+x_2=2m-2$ và $x_1x_2=-m-3$.
$A=(x_1+x_2)^2-2x_1x_2=(2m-2)^2-2(-m-3)$
$=4m^2-6m+10$
$=\left(2m-\dfrac{3}{2}\right)^2+\dfrac{31}{4}$.
Vì $\left(2m-\dfrac{3}{2}\right)^2\ge0$ nên $A\ge\dfrac{31}{4}$.
Dấu "$=$" xảy ra khi $2m-\dfrac{3}{2}=0$, tức là $m=\dfrac{3}{4}$.
Vậy $A$ đạt giá trị nhỏ nhất bằng $\dfrac{31}{4}$ khi $m=\dfrac{3}{4}$.

##VD
@nguồn dc03.25
Cho phương trình $x^2-2(m+2)x+m^2+3m-2=0$ $(1)$ với $m$ là tham số.
a) Giải phương trình $(1)$ khi $m=3$.
b) Tìm các giá trị của $m$ để phương trình $(1)$ có hai nghiệm phân biệt $x_1$; $x_2$ sao cho biểu thức $A=2018+3x_1x_2-x_1^2-x_2^2$ đạt giá trị nhỏ nhất.
Bài giải:
a) Khi $m=3$, phương trình $(1)$ trở thành $x^2-10x+16=0$.
$\Delta'=(-5)^2-16=9>0$.
Phương trình có hai nghiệm phân biệt $x=8$ và $x=2$.
b) $\Delta'=(m+2)^2-(m^2+3m-2)=m+6$.
Phương trình có hai nghiệm phân biệt khi $m+6>0$, tức là $m>-6$.
Theo định lí Viète: $x_1+x_2=2m+4$ và $x_1x_2=m^2+3m-2$.
$A=2018+5x_1x_2-(x_1+x_2)^2$
$=2018+5(m^2+3m-2)-(2m+4)^2$
$=m^2-m+1992$
$=\left(m-\dfrac{1}{2}\right)^2+1991{,}75$.
Vì $\left(m-\dfrac{1}{2}\right)^2\ge0$ nên $A\ge1991{,}75$.
Dấu "$=$" xảy ra khi $m=\dfrac{1}{2}$ (thoả mãn $m>-6$).
Vậy $A$ đạt giá trị nhỏ nhất bằng $1991{,}75$ khi $m=\dfrac{1}{2}$.

### Parabol và đường thẳng

##TC Từ hình sang phương trình
Có sẵn :: $(P)$: $y=ax^2$ ($a\ne0$) và $(d)$: $y=mx+n$
Phương trình hoành độ giao điểm :: $ax^2=mx+n$, hay $ax^2-mx-n=0$
$\Delta>0$ :: $(d)$ cắt $(P)$ tại hai điểm phân biệt
$\Delta=0$ :: $(d)$ tiếp xúc với $(P)$
$\Delta<0$ :: $(d)$ và $(P)$ không có điểm chung

##TC Vị trí hai giao điểm
Hai phía trục tung :: hai nghiệm trái dấu
Cùng bên phải trục tung :: hai nghiệm cùng dương
Cùng bên trái trục tung :: hai nghiệm cùng âm

#### NDB03677

> đề cho sẵn $(P)$ và $(d)$, hỏi toạ độ giao điểm.

##PP
Bước 1: Viết phương trình hoành độ giao điểm rồi giải tìm $x$.
Bước 2: Thay từng $x$ vào $(P)$ hoặc $(d)$ để tìm $y$.
Bước 3: Viết toạ độ các giao điểm.

##CY Vẽ parabol
Bảng giá trị :: ít nhất $5$ giá trị của $x$, đối xứng qua $0$: $-2$; $-1$; $0$; $1$; $2$
$a>0$ :: nằm phía trên trục hoành
$a<0$ :: nằm phía dưới trục hoành

[HÌNH: h2450]

##VD
@nguồn T1090000002450
Trong mặt phẳng toạ độ $Oxy$, cho hàm số $y=ax^2$ ($a\ne0$) có đồ thị hàm số $(P)$.
a) Xác định $a$, biết đồ thị hàm số $(P)$ đi qua điểm $A(-1;1)$.
b) Vẽ đồ thị hàm số $(P)$.
c) Cho đường thẳng $(d)$: $y=4x-3$. Tìm toạ độ giao điểm của $(P)$ và $(d)$.
Bài giải:
a) $(P)$ đi qua $A(-1;1)$ nên $1=a\cdot(-1)^2$.
Vậy $a=1$ (thoả mãn $a\ne0$).
b) Với $a=1$ ta có $(P)$: $y=x^2$. Bảng giá trị:
$\def\arraystretch{1.35}\begin{array}{|c|c|c|c|c|c|}\hline x&-2&-1&0&1&2\\\hline y=x^2&4&1&0&1&4\\\hline\end{array}$
$(P)$ là đường cong đi qua các điểm $(-2;4)$; $(-1;1)$; $(0;0)$; $(1;1)$; $(2;4)$.
c) Phương trình hoành độ giao điểm của $(P)$ và $(d)$: $x^2=4x-3$
$x^2-4x+3=0$.
$a+b+c=1-4+3=0$ nên phương trình có hai nghiệm $x_1=1$, $x_2=3$.
Với $x=1$ thì $y=1^2=1$.
Với $x=3$ thì $y=3^2=9$.
Vậy toạ độ giao điểm của $(P)$ và $(d)$ là $(1;1)$ và $(3;9)$.

##VD
@nguồn T1090000002619
Cho hàm số $y=(m-2)x^2$ (với $m\ne2$) có đồ thị là parabol $(P)$.
a) Tìm $m$ để $(P)$ đi qua điểm $A(-2;8)$.
b) Với $m$ tìm được ở câu a, tìm toạ độ giao điểm của $(P)$ với đường thẳng $(d)$: $y=-x+3$.
Bài giải:
a) $(P)$ đi qua $A(-2;8)$ nên $8=(m-2)\cdot(-2)^2$.
$4(m-2)=8$
$m-2=2$
$m=4$ (thoả mãn $m\ne2$).
Vậy $m=4$.
b) Với $m=4$ ta có $(P)$: $y=2x^2$.
Phương trình hoành độ giao điểm của $(P)$ và $(d)$: $2x^2=-x+3$
$2x^2+x-3=0$.
$a+b+c=2+1-3=0$ nên phương trình có hai nghiệm $x_1=1$, $x_2=-\dfrac{3}{2}$.
Với $x=1$ thì $y=-1+3=2$.
Với $x=-\dfrac{3}{2}$ thì $y=\dfrac{3}{2}+3=\dfrac{9}{2}$.
Vậy toạ độ giao điểm là $(1;2)$ và $\left(-\dfrac{3}{2};\dfrac{9}{2}\right)$.

#### NDB03678

> đề hỏi $m$ để $(d)$ cắt, tiếp xúc, không cắt $(P)$ · chứng minh $(d)$ luôn cắt $(P)$.

##PP
Bước 1: Viết phương trình hoành độ giao điểm, chuyển về $ax^2+bx+c=0$.
Bước 2: Tính $\Delta$ theo $m$.
Bước 3: Dùng dấu của $\Delta$. Chứng minh "luôn cắt" thì viết $\Delta$ thành bình phương cộng một số dương.

##VD
@nguồn T1090000004189
Cho $(P)$: $y=2x^2$ và $(d)$: $y=2(m-1)x+m-1$. Tính tổng các giá trị của $m$ để đường thẳng $(d)$ tiếp xúc với $(P)$.
Bài giải:
Phương trình hoành độ giao điểm của $(P)$ và $(d)$: $2x^2=2(m-1)x+m-1$
$2x^2-2(m-1)x-(m-1)=0$.
$\Delta'=(m-1)^2+2(m-1)=(m-1)(m+1)$.
$(d)$ tiếp xúc với $(P)$ khi $\Delta'=0$.
$(m-1)(m+1)=0$ nên $m=1$ hoặc $m=-1$.
Vậy tổng các giá trị của $m$ là $1+(-1)=0$.

##VD
@nguồn dc11.11
Cho parabol $(P)$: $y=\dfrac{x^2}{2}$ và đường thẳng $d$: $y=mx-m+2$. Chứng minh rằng với mọi giá trị của $m$ thì $d$ và $(P)$ luôn cắt nhau tại hai điểm phân biệt.
Bài giải:
Phương trình hoành độ giao điểm của $(P)$ và $d$: $\dfrac{x^2}{2}=mx-m+2$
$x^2-2mx+2m-4=0$.
$\Delta'=(-m)^2-(2m-4)=m^2-2m+4=(m-1)^2+3>0$ với mọi $m$.
Do đó phương trình luôn có hai nghiệm phân biệt với mọi $m$.
Vậy $d$ và $(P)$ luôn cắt nhau tại hai điểm phân biệt với mọi giá trị của $m$.

##VD
@nguồn dc04.36
Cho parabol $(P)$: $y=x^2$ và đường thẳng $(d)$: $y=-2x+m$.
a) Tìm toạ độ giao điểm của $(P)$ và $(d)$ khi $m=3$.
b) Tìm $m$ để $(d)$ tiếp xúc với $(P)$.
c) Tìm $m$ để $(d)$ cắt $(P)$ tại hai điểm phân biệt nằm về hai phía đối với trục $Oy$.
d) Tìm $m$ để $(d)$ cắt $(P)$ tại hai điểm phân biệt có hoành độ âm.
e) Tìm $m$ để $(d)$ cắt $(P)$ tại hai điểm phân biệt có hoành độ dương.
Bài giải:
Phương trình hoành độ giao điểm của $(P)$ và $(d)$: $x^2=-2x+m$, hay $x^2+2x-m=0$ $(1)$.
$\Delta'=1^2-(-m)=m+1$.
a) Khi $m=3$, phương trình $(1)$ trở thành $x^2+2x-3=0$.
$a+b+c=1+2-3=0$ nên phương trình có hai nghiệm $x_1=1$, $x_2=-3$.
Với $x=1$ thì $y=1$. Với $x=-3$ thì $y=9$.
Vậy toạ độ giao điểm là $(1;1)$ và $(-3;9)$.
b) $(d)$ tiếp xúc với $(P)$ khi $\Delta'=0$.
$m+1=0$ nên $m=-1$.
Vậy $m=-1$.
c) Hai giao điểm nằm về hai phía đối với trục $Oy$ khi phương trình $(1)$ có hai nghiệm trái dấu.
$x_1x_2=-m<0$ nên $m>0$.
Vậy $m>0$.
d) Phương trình $(1)$ có hai nghiệm phân biệt cùng âm khi $\Delta'>0$, $x_1x_2>0$ và $x_1+x_2<0$.
$\Delta'=m+1>0$ khi $m>-1$.
$x_1x_2=-m>0$ khi $m<0$.
$x_1+x_2=-2<0$ luôn đúng.
Vậy $-1<m<0$.
e) Vì $x_1+x_2=-2<0$ nên hai nghiệm không thể cùng dương.
Vậy không có giá trị nào của $m$ thoả mãn.

#### NDB03679

> $(d)$ chứa $m$, đề cho hệ thức giữa hoành độ $x_1$, $x_2$ của hai giao điểm.

##PP
Bước 1: Viết phương trình hoành độ giao điểm.
Bước 2: Tìm điều kiện để phương trình có hai nghiệm phân biệt.
Bước 3: Làm tiếp như bài Viète chứa tham số.

##CY Hệ thức có tung độ
Giao điểm nằm trên $(P)$ :: $y_1=ax_1^2$
Giao điểm nằm trên $(d)$ :: $y_1=mx_1+n$, không còn bình phương

##VD
@nguồn T1090000003506
Trên mặt phẳng $Oxy$, cho parabol $(P)$: $y=x^2$ và đường thẳng $(d)$: $y=2mx+6$.
a) Chứng minh rằng đường thẳng $(d)$ luôn cắt $(P)$ tại hai điểm phân biệt với mọi $m$.
b) Tìm $m$ để đường thẳng $(d)$ cắt $(P)$ tại hai điểm phân biệt có hoành độ $x_1$, $x_2$ thoả mãn $\dfrac{1}{x_1}+\dfrac{1}{x_2}=3$.
Bài giải:
a) Phương trình hoành độ giao điểm của $(P)$ và $(d)$: $x^2=2mx+6$
$x^2-2mx-6=0$.
$\Delta'=(-m)^2+6=m^2+6>0$ với mọi $m$.
Vậy $(d)$ luôn cắt $(P)$ tại hai điểm phân biệt với mọi $m$.
b) Theo định lí Viète: $x_1+x_2=2m$ và $x_1x_2=-6$.
$\dfrac{1}{x_1}+\dfrac{1}{x_2}=3$
$\dfrac{x_1+x_2}{x_1x_2}=3$
$\dfrac{2m}{-6}=3$
$m=-9$.
Vậy $m=-9$.

##VD
@nguồn dc12.9
Cho parabol $(P)$: $y=x^2$ và đường thẳng $(d)$: $y=2mx-m^2+4$.
a) Chứng tỏ $(d)$ luôn cắt $(P)$ tại hai điểm phân biệt.
b) Tìm $m$ để $(d)$ và $(P)$ cắt nhau tại hai điểm phân biệt có hoành độ thoả mãn $x_1+2x_2=3$.
Bài giải:
a) Phương trình hoành độ giao điểm của $(P)$ và $(d)$: $x^2=2mx-m^2+4$
$x^2-2mx+m^2-4=0$.
$\Delta'=(-m)^2-(m^2-4)=4>0$ với mọi $m$.
Vậy $(d)$ luôn cắt $(P)$ tại hai điểm phân biệt.
b) Theo định lí Viète: $x_1+x_2=2m$ và $x_1x_2=m^2-4$.
$x_1+2x_2=3$ nên $x_2=3-(x_1+x_2)=3-2m$.
Suy ra $x_1=2m-x_2=2m-(3-2m)=4m-3$.
Thay vào $x_1x_2=m^2-4$: $(4m-3)(3-2m)=m^2-4$
$-8m^2+18m-9=m^2-4$
$9m^2-18m+5=0$.
$\Delta'=(-9)^2-9\cdot5=36>0$ nên $m=\dfrac{9+6}{9}=\dfrac{5}{3}$ hoặc $m=\dfrac{9-6}{9}=\dfrac{1}{3}$.
Vậy $m=\dfrac{5}{3}$ hoặc $m=\dfrac{1}{3}$.

##VD
@nguồn dc16.12
Trên mặt phẳng toạ độ $Oxy$ cho đường thẳng $(d)$: $y=2mx-m^2+1$ và parabol $(P)$: $y=x^2$.
a) Tìm toạ độ giao điểm của $(d)$ và $(P)$ khi $m=2$.
b) Tìm $m$ để đường thẳng $(d)$ cắt parabol $(P)$ tại hai điểm có hoành độ $x_1$; $x_2$ thoả mãn $2y_1+4mx_2-2m^2-3<0$.
Bài giải:
Phương trình hoành độ giao điểm của $(P)$ và $(d)$: $x^2=2mx-m^2+1$, hay $x^2-2mx+m^2-1=0$ $(1)$.
a) Khi $m=2$, phương trình $(1)$ trở thành $x^2-4x+3=0$.
$a+b+c=1-4+3=0$ nên phương trình có hai nghiệm $x_1=1$, $x_2=3$.
Với $x=1$ thì $y=1$. Với $x=3$ thì $y=9$.
Vậy toạ độ giao điểm là $(1;1)$ và $(3;9)$.
b) $\Delta'=(-m)^2-(m^2-1)=1>0$ nên $(d)$ luôn cắt $(P)$ tại hai điểm phân biệt.
Theo định lí Viète: $x_1+x_2=2m$.
Giao điểm có hoành độ $x_1$ nằm trên $(d)$ nên $y_1=2mx_1-m^2+1$.
$2y_1+4mx_2-2m^2-3<0$
$2(2mx_1-m^2+1)+4mx_2-2m^2-3<0$
$4m(x_1+x_2)-4m^2-1<0$
$4m\cdot2m-4m^2-1<0$
$4m^2<1$
$-\dfrac{1}{2}<m<\dfrac{1}{2}$.
Vậy $-\dfrac{1}{2}<m<\dfrac{1}{2}$.

#### pd-dien-tich

> $(d)$ cắt $(P)$ tại $A$, $B$, đề hỏi diện tích tam giác $OAB$ hoặc tứ giác.

##PP
Bước 1: Tìm toạ độ $A$, $B$, vẽ hình.
Bước 2: $(d)$ song song với $Ox$ thì lấy đáy $AB$. $(d)$ không song song với $Ox$ thì gọi $C$ là giao điểm của $(d)$ với $Oy$, chia tam giác $OAB$ thành hai tam giác có chung đáy $OC$.
Bước 3: Tính từng phần rồi cộng lại.

##CY
Độ dài trên trục :: lấy giá trị tuyệt đối của toạ độ
$A$, $B$ ở hai phía trục tung :: $S_{OAB}=\dfrac{1}{2}\cdot OC\cdot(|x_A|+|x_B|)$

[HÌNH: h3678]

##VD
@nguồn T1090000003678
Trong mặt phẳng toạ độ $Oxy$, cho parabol $(P)$: $y=\dfrac{1}{2}x^2$ và đường thẳng $(d)$: $y=2$. Biết đường thẳng $(d)$ cắt parabol $(P)$ tại hai điểm $A$ và $B$. Diện tích tam giác $OAB$ bằng
A. $2$ (đvdt)
B. $6$ (đvdt)
C. $4\sqrt{2}$ (đvdt)
D. $4$ (đvdt)
Bài giải:
Phương trình hoành độ giao điểm của $(P)$ và $(d)$: $\dfrac{1}{2}x^2=2$
$x^2=4$.
Suy ra $x=2$ hoặc $x=-2$.
Do đó $A(-2;2)$ và $B(2;2)$.
$(d)$ cắt $Oy$ tại $C(0;2)$, $OC\perp AB$.
$AB=2+2=4$ và $OC=2$.
$S_{OAB}=\dfrac{1}{2}\cdot AB\cdot OC=\dfrac{1}{2}\cdot4\cdot2=4$ (đvdt).
Chọn D.

[HÌNH: h15-5]

##VD
@nguồn dc15.5
Cho $(P)$: $y=3x^2$ và $(d)$: $y=x+4$.
a) Vẽ hai đồ thị hàm số trên cùng mặt phẳng toạ độ.
b) Tìm toạ độ giao điểm $A$, $B$ của $(P)$ và $(d)$ bằng phép tính.
c) Tính diện tích tam giác $OAB$.
Bài giải:
a) Bảng giá trị của $(P)$:
$\def\arraystretch{1.35}\begin{array}{|c|c|c|c|c|c|}\hline x&-2&-1&0&1&2\\\hline y=3x^2&12&3&0&3&12\\\hline\end{array}$
$(d)$ đi qua hai điểm $(0;4)$ và $(-4;0)$.
b) Phương trình hoành độ giao điểm của $(P)$ và $(d)$: $3x^2=x+4$
$3x^2-x-4=0$.
$a-b+c=3+1-4=0$ nên phương trình có hai nghiệm $x_1=-1$, $x_2=\dfrac{4}{3}$.
Với $x=-1$ thì $y=-1+4=3$.
Với $x=\dfrac{4}{3}$ thì $y=\dfrac{4}{3}+4=\dfrac{16}{3}$.
Vậy $A(-1;3)$ và $B\left(\dfrac{4}{3};\dfrac{16}{3}\right)$.
c) Gọi $C$ là giao điểm của $(d)$ và $Oy$, ta có $C(0;4)$ nên $OC=4$.
Khoảng cách từ $A$ đến $Oy$ là $\left|-1\right|=1$, khoảng cách từ $B$ đến $Oy$ là $\dfrac{4}{3}$.
$S_{OAB}=S_{OAC}+S_{OBC}=\dfrac{1}{2}\cdot4\cdot1+\dfrac{1}{2}\cdot4\cdot\dfrac{4}{3}$
$=2+\dfrac{8}{3}=\dfrac{14}{3}$ (đvdt).
Vậy $S_{OAB}=\dfrac{14}{3}$ (đvdt).

[HÌNH: h15-4]

##VD
@nguồn dc15.4
Cho hàm số $y=x^2$ và $y=-2x+3$.
a) Vẽ hai đồ thị hàm số trên cùng mặt phẳng toạ độ.
b) Xác định toạ độ giao điểm $A$, $B$ của chúng.
c) Gọi $M$, $N$ lần lượt là hình chiếu của $A$, $B$ trên $Ox$. Tính diện tích tứ giác $ABNM$.
Bài giải:
a) Bảng giá trị của hàm số $y=x^2$:
$\def\arraystretch{1.35}\begin{array}{|c|c|c|c|c|c|}\hline x&-2&-1&0&1&2\\\hline y=x^2&4&1&0&1&4\\\hline\end{array}$
Đồ thị hàm số $y=-2x+3$ là đường thẳng đi qua hai điểm $(0;3)$ và $(1;1)$.
b) Phương trình hoành độ giao điểm: $x^2=-2x+3$
$x^2+2x-3=0$.
$a+b+c=1+2-3=0$ nên phương trình có hai nghiệm $x_1=1$, $x_2=-3$.
Với $x=1$ thì $y=1$. Với $x=-3$ thì $y=9$.
Vậy $A(1;1)$ và $B(-3;9)$.
c) $M$, $N$ là hình chiếu của $A$, $B$ trên $Ox$ nên $M(1;0)$ và $N(-3;0)$.
$AM\perp Ox$ và $BN\perp Ox$ nên $AM\parallel BN$.
Do đó $ABNM$ là hình thang vuông có chiều cao $MN$.
$AM=1$, $BN=9$ và $MN=1+3=4$.
$S_{ABNM}=\dfrac{(AM+BN)\cdot MN}{2}=\dfrac{(1+9)\cdot4}{2}=20$ (đvdt).
Vậy $S_{ABNM}=20$ (đvdt).
