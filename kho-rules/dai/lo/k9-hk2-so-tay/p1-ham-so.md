# PHẦN 1. HÀM SỐ Y = AX², PHƯƠNG TRÌNH BẬC HAI, ĐỊNH LÍ VIÈTE

## Hàm số y = ax² (a ≠ 0)

### Hàm số y = ax²

##TC Điểm và đồ thị
$M(x_0;y_0)$ thuộc đồ thị $y=ax^2$ :: $y_0=ax_0^2$
$x$ và $-x$ :: cho cùng một giá trị $y$

#### NDB03671

> đề cho đồ thị đi qua một điểm, hỏi $a$ hoặc $m$.

##PP
Bước 1: Thay toạ độ điểm vào $y=ax^2$.
Bước 2: Giải phương trình tìm $a$ (hoặc $m$), đối chiếu điều kiện $a\ne0$.

##VD
@nguồn T1090000003849
Xác định $m$ để đồ thị hàm số $y=(m^2-2)x^2$ đi qua điểm $A(1;2)$. Với $m$ tìm được, đồ thị hàm số có đi qua điểm $B(2;9)$ hay không?
Bài giải:
Đồ thị đi qua $A(1;2)$ nên $2=(m^2-2)\cdot1^2$.
$m^2-2=2$
$m^2=4$
$m=2$ hoặc $m=-2$.
Khi đó hàm số là $y=2x^2$.
Thay $x=2$ ta được $y=2\cdot2^2=8\ne9$.
Vậy $m=2$ hoặc $m=-2$, đồ thị hàm số không đi qua điểm $B(2;9)$.

##VD
@nguồn T1090000003598
Trong mặt phẳng tọa độ $Oxy$, cho điểm $M(1;2)$ thuộc đồ thị của hàm số $y=kx^2$.
a) Tìm hệ số $k$.
b) Vẽ đồ thị của hàm số.
Bài giải:
a) Đồ thị đi qua $M(1;2)$ nên $2=k\cdot1^2$.
Vậy $k=2$.
b) Với $k=2$ ta có $y=2x^2$. Bảng giá trị:
$\def\arraystretch{1.35}\begin{array}{|c|c|c|c|c|c|}\hline x & -2 & -1 & 0 & 1 & 2 \\ \hline y=2x^2 & 8 & 2 & 0 & 2 & 8 \\ \hline\end{array}$
Đồ thị là parabol đỉnh $O$, đi qua các điểm $(-2;8)$; $(-1;2)$; $(1;2)$; $(2;8)$.

#### NDB03672

> đề hỏi điểm nào thuộc đồ thị · cho hoành độ hỏi tung độ, hoặc ngược lại.

##PP
Bước 1: Biết $x$ thì thay vào $y=ax^2$ để tính $y$.
Bước 2: Biết $y$ thì giải $ax^2=y$, được hai giá trị $x$ đối nhau.

##VD
@nguồn T1090000003934
Điểm nào sau đây thuộc đồ thị hàm số $y=2x^2$?
A. $M(2;1)$
B. $N(1;2)$
C. $P(4;1)$
D. $Q(1;4)$
Bài giải:
Với $x=1$ thì $y=2\cdot1^2=2$ nên $N(1;2)$ thuộc đồ thị, $Q(1;4)$ không thuộc đồ thị.
Với $x=2$ thì $y=2\cdot2^2=8\ne1$.
Với $x=4$ thì $y=2\cdot4^2=32\ne1$.
Chọn B.

##VD
@nguồn T1090000003758
Cho hàm số $y=ax^2$ $(a\ne0)$ có đồ thị là một parabol $(P)$ đi qua điểm $A(-1;2)$. Gọi $B$ là điểm thuộc $(P)$ có hoành độ bằng $-5$. Hỏi tung độ của điểm $B$ bằng bao nhiêu?
Bài giải:
$(P)$ đi qua $A(-1;2)$ nên $2=a\cdot(-1)^2$, suy ra $a=2$.
Thay $x=-5$ vào $y=2x^2$ ta được $y=2\cdot(-5)^2=50$.
Vậy tung độ của điểm $B$ bằng $50$.

#### NDB03673

> cổng hình parabol · vật rơi tự do · động năng, đề cho sẵn công thức $y=ax^2$.

##PP
Bước 1: Xem số liệu đề cho là $x$ hay $y$.
Bước 2: Thay vào công thức để tính đại lượng còn lại.
Bước 3: Chọn giá trị hợp thực tế (thời gian, vận tốc dương), ghi đơn vị.

##VD
@nguồn T1090000002603
Một vật rơi tự do từ độ cao $125$ m so với mặt đất (bỏ qua sức cản của không khí), quãng đường chuyển động $s$ (m) của vật phụ thuộc vào thời gian $t$ (giây) được cho bởi công thức $s=5t^2$.
a) Sau $2$ giây vật này cách mặt đất bao nhiêu mét?
b) Sau bao lâu thì vật này tiếp đất?
Bài giải:
a) Sau $2$ giây vật rơi được $s=5\cdot2^2=20$ (m).
Vật còn cách mặt đất $125-20=105$ (m).
Vậy sau $2$ giây vật cách mặt đất $105$ m.
b) Vật tiếp đất khi $s=125$.
$5t^2=125$
$t^2=25$
$t=5$ (vì $t>0$).
Vậy sau $5$ giây vật tiếp đất.

[HÌNH: cong]

##VD
@nguồn T1090000003463
Một chiếc cổng có hình dạng parabol $y=-\dfrac{1}{4}x^2$ với khoảng cách giữa hai chân cổng $AB=12$ (m) (như hình vẽ). Tính chiều cao $h$ của cổng.
Bài giải:
Đặt đỉnh cổng tại $O$, trục $Oy$ là trục đối xứng của cổng.
Vì $AB=12$ (m) nên hoành độ của $A$ là $12:2=6$.
Tung độ của $A$ là $y=-\dfrac{1}{4}\cdot6^2=-9$.
Chiều cao của cổng là $h=\left|-9\right|=9$ (m).
Vậy cổng cao $9$ m.

### Đồ thị hàm số y = ax²

##TC Đồ thị $y=ax^2$ ($a\ne0$)
Hình dạng :: parabol, đỉnh $O(0;0)$
Trục đối xứng :: trục $Oy$
$a>0$ :: nằm phía trên trục hoành, $O$ là điểm thấp nhất
$a<0$ :: nằm phía dưới trục hoành, $O$ là điểm cao nhất

#### NDB03674

> đề yêu cầu vẽ đồ thị hàm số $y=ax^2$.

##PP
Bước 1: Lập bảng giá trị với ít nhất $5$ giá trị $x$ đối xứng qua $0$.
Bước 2: Đánh dấu các điểm trên mặt phẳng toạ độ.
Bước 3: Vẽ đường cong đi qua các điểm đó, đối xứng qua $Oy$.

[HÌNH: h2525]

##VD
@nguồn T1090000002525
Vẽ đồ thị hàm số $y=\dfrac{1}{2}x^2$.
Bài giải:
Bảng giá trị:
$\def\arraystretch{1.9}\begin{array}{|c|c|c|c|c|c|}\hline x & -2 & -1 & 0 & 1 & 2 \\ \hline y=\dfrac{1}{2}x^2 & 2 & \dfrac{1}{2} & 0 & \dfrac{1}{2} & 2 \\[0.5em] \hline\end{array}$
Đồ thị là parabol đỉnh $O$, đi qua các điểm $(-2;2)$; $\left(-1;\dfrac{1}{2}\right)$; $\left(1;\dfrac{1}{2}\right)$; $(2;2)$.

[HÌNH: h3782]

##VD
@nguồn T1090000003782
Cho hàm số $y=-\dfrac{1}{2}x^2$
a) Vẽ đồ thị hàm số.
b) Tìm trên đồ thị điểm $M$ khác gốc tọa độ có khoảng cách đến trục tung gấp $2$ lần khoảng cách từ $M$ đến trục hoành.
Bài giải:
a) Bảng giá trị:
$\def\arraystretch{1.9}\begin{array}{|c|c|c|c|c|c|}\hline x & -2 & -1 & 0 & 1 & 2 \\ \hline y=-\dfrac{1}{2}x^2 & -2 & -\dfrac{1}{2} & 0 & -\dfrac{1}{2} & -2 \\[0.5em] \hline\end{array}$
Đồ thị là parabol đỉnh $O$, đi qua các điểm $(-2;-2)$; $\left(-1;-\dfrac{1}{2}\right)$; $\left(1;-\dfrac{1}{2}\right)$; $(2;-2)$.
b) Gọi $M\left(x;-\dfrac{1}{2}x^2\right)$ với $x\ne0$.
Khoảng cách từ $M$ đến trục tung là $|x|$.
Khoảng cách từ $M$ đến trục hoành là $\dfrac{1}{2}x^2$.
Theo đề bài: $|x|=2\cdot\dfrac{1}{2}x^2$
$|x|=|x|^2$
$|x|=1$ (vì $|x|\ne0$).
Suy ra $x=1$ hoặc $x=-1$, khi đó $y=-\dfrac{1}{2}$.
Vậy $M\left(1;-\dfrac{1}{2}\right)$ hoặc $M\left(-1;-\dfrac{1}{2}\right)$.

#### NDB03675

> đề hỏi trục đối xứng, đỉnh, đồ thị nằm trên hay dưới trục hoành · hỏi hàm số nào có dạng $y=ax^2$.

##PP
Bước 1: Viết hàm số về dạng $y=ax^2$, xác định $a$.
Bước 2: Xét dấu của $a$ rồi đối chiếu với tính chất của đồ thị.

##VD
@nguồn T1090000003811
Phát biểu nào sau đây là đúng?
A. Đồ thị của hàm số $y=3x^2$ nhận trục $Ox$ làm trục đối xứng
B. Đồ thị của hàm số $y=3x^2$ nhận trục $Oy$ làm trục đối xứng
C. Đồ thị của hàm số $y=3x^2$ nhận đường thẳng $y=x$ làm trục đối xứng
D. Đồ thị của hàm số $y=3x^2$ nhận đường thẳng $y=-x$ làm trục đối xứng
Bài giải:
Đồ thị hàm số $y=3x^2$ là parabol có đỉnh $O$ và nhận trục $Oy$ làm trục đối xứng.
Chọn B.

##VD
@nguồn dc24.2
Hàm số nào sau đây có dạng $y=ax^2\ (a\ne 0)$?
A. $y=\dfrac{5}{x^2}$
B. $y=-5x$
C. $y=3x^2$
D. $y=\dfrac{1}{4x^2}$
Bài giải:
Phương án A và D có $x^2$ ở mẫu.
Phương án B là hàm số bậc nhất.
Phương án C có dạng $y=ax^2$ với $a=3$.
Chọn C.

## Phương trình bậc hai một ẩn

### Giải phương trình bậc hai bằng công thức nghiệm

##TC Công thức nghiệm $\Delta=b^2-4ac$
$\Delta>0$ :: $x_1=\dfrac{-b+\sqrt{\Delta}}{2a}$, $x_2=\dfrac{-b-\sqrt{\Delta}}{2a}$
$\Delta=0$ :: nghiệm kép $x_1=x_2=-\dfrac{b}{2a}$
$\Delta<0$ :: vô nghiệm

##TC Công thức thu gọn $\Delta'=b'^2-ac$ ($b=2b'$)
$\Delta'>0$ :: $x_1=\dfrac{-b'+\sqrt{\Delta'}}{a}$, $x_2=\dfrac{-b'-\sqrt{\Delta'}}{a}$
$\Delta'=0$ :: nghiệm kép $x_1=x_2=-\dfrac{b'}{a}$
$\Delta'<0$ :: vô nghiệm

##TC Trường hợp đặc biệt
$b=0$ :: chuyển về $x^2=k$
$c=0$ :: đặt $x$ làm nhân tử chung
$a+b+c=0$ :: $x_1=1$, $x_2=\dfrac{c}{a}$
$a-b+c=0$ :: $x_1=-1$, $x_2=-\dfrac{c}{a}$

#### NDB03684

> đề chỉ ghi "giải phương trình", phương trình có $x^2$.

##PP
Bước 1: Đưa về $ax^2+bx+c=0$, xem có rơi vào trường hợp đặc biệt không.
Bước 2: $b$ chẵn thì tính $\Delta'$, $b$ lẻ thì tính $\Delta$.
Bước 3: Viết nghiệm theo công thức.

##VD
@nguồn dc15.32 ý a, b
Giải phương trình sau:
a) $2x^2-50=0$
b) $5x^2-7x=0$
Bài giải:
a) $2x^2=50$
$x^2=25$
$x=5$ hoặc $x=-5$.
Vậy phương trình có hai nghiệm $x=5$ và $x=-5$.
b) $x(5x-7)=0$
$x=0$ hoặc $5x-7=0$
$x=0$ hoặc $x=\dfrac{7}{5}$.
Vậy phương trình có hai nghiệm $x=0$ và $x=\dfrac{7}{5}$.

##VD
@nguồn T1090000002477
Giải phương trình $2x^2-9x+7=0$.
Bài giải:
$a+b+c=2-9+7=0$.
Vậy phương trình có hai nghiệm $x_1=1$ và $x_2=\dfrac{7}{2}$.

##VD
@nguồn T1090000002628
Giải phương trình $x^2-5x-4=0$.
Bài giải:
$\Delta=(-5)^2-4\cdot1\cdot(-4)=41>0$.
Phương trình có hai nghiệm phân biệt:
$x_1=\dfrac{5+\sqrt{41}}{2}$; $x_2=\dfrac{5-\sqrt{41}}{2}$.
Vậy phương trình có hai nghiệm $x_1=\dfrac{5+\sqrt{41}}{2}$ và $x_2=\dfrac{5-\sqrt{41}}{2}$.

##VD
@nguồn T1090000002526
Giải phương trình $6x^2-4x-1=0$.
Bài giải:
$\Delta'=(-2)^2-6\cdot(-1)=10>0$.
Vậy phương trình có hai nghiệm phân biệt $x_1=\dfrac{2+\sqrt{10}}{6}$ và $x_2=\dfrac{2-\sqrt{10}}{6}$.

##VD
@nguồn dc24.24 ý a, d
Giải các phương trình ẩn x sau
a) $3x^2-5x+7=0$
d) $x^2-\sqrt{40}x+10=0$.
Bài giải:
a) $\Delta=(-5)^2-4\cdot3\cdot7=-59<0$.
Vậy phương trình vô nghiệm.
d) $\Delta=(-\sqrt{40})^2-4\cdot1\cdot10=40-40=0$.
Phương trình có nghiệm kép $x_1=x_2=\dfrac{\sqrt{40}}{2}=\sqrt{10}$.
Vậy phương trình có nghiệm kép $x=\sqrt{10}$.

### Phương trình bậc hai chứa tham số

##TC Số nghiệm của $ax^2+bx+c=0$ ($a\ne0$)
Hai nghiệm phân biệt :: $\Delta>0$
Nghiệm kép :: $\Delta=0$
Có nghiệm, có hai nghiệm $x_1$, $x_2$ :: $\Delta\ge0$
Vô nghiệm :: $\Delta<0$
$a$ và $c$ trái dấu :: luôn có hai nghiệm phân biệt

#### NDB03687

> đề hỏi $m$ để phương trình có nghiệm, vô nghiệm, có nghiệm kép, có hai nghiệm phân biệt.

##PP
Bước 1: Hệ số $a$ chứa $m$ thì xét riêng trường hợp $a=0$.
Bước 2: Tính $\Delta$ (hoặc $\Delta'$) theo $m$.
Bước 3: Viết điều kiện của $\Delta$ ứng với yêu cầu của đề, giải tìm $m$.

##VD
@nguồn T1090000003969
Phương trình $x^2-2x+m-1=0$ có hai nghiệm phân biệt khi
A. $m<2$
B. $m>2$
C. $m>4$
D. $m<4$
Bài giải:
$\Delta'=(-1)^2-(m-1)=2-m$.
Phương trình có hai nghiệm phân biệt khi $2-m>0$, tức là $m<2$.
Chọn A.

##VD
@nguồn dc24.9
Phương trình $mx^2-4x-5=0$ có nghiệm khi và chỉ khi
A. $m\le \dfrac{5}{4}$
B. $m\le -\dfrac{5}{4}$
C. $m\ge -\dfrac{4}{5}$
D. $m\ge \dfrac{4}{5}$
Bài giải:
Nếu $m=0$, phương trình là $-4x-5=0$, có nghiệm $x=-\dfrac{5}{4}$.
Nếu $m\ne0$: $\Delta'=(-2)^2-m\cdot(-5)=4+5m$.
Phương trình có nghiệm khi $4+5m\ge0$, tức là $m\ge-\dfrac{4}{5}$.
Giá trị $m=0$ cũng thoả mãn $m\ge-\dfrac{4}{5}$.
Chọn C.

##VD
@nguồn dc07.6
Cho phương trình $x^2-2(m-3)x+m^2-3=0$ (1) với $m$ là tham số.
a) Giải phương trình (1) với $m=1$.
b) Tìm $m$ để phương trình (1) có nghiệm kép. Tìm nghiệm kép đó.
Bài giải:
a) Với $m=1$, phương trình là $x^2+4x-2=0$.
$\Delta'=2^2+2=6>0$.
Vậy phương trình có hai nghiệm $x_1=-2+\sqrt{6}$ và $x_2=-2-\sqrt{6}$.
b) $\Delta'=(m-3)^2-(m^2-3)=-6m+12$.
Phương trình có nghiệm kép khi $-6m+12=0$, tức là $m=2$.
Khi đó $x_1=x_2=m-3=-1$.
Vậy $m=2$, nghiệm kép là $x=-1$.

#### NDB03688

> đề yêu cầu chứng minh phương trình luôn có hai nghiệm, luôn có hai nghiệm phân biệt với mọi $m$.

##PP
Bước 1: $a$ và $c$ trái dấu thì kết luận ngay.
Bước 2: Không trái dấu thì tính $\Delta$, đưa về bình phương cộng một số dương.
Bước 3: $\Delta>0$ với mọi $m$ thì luôn có hai nghiệm phân biệt. $\Delta\ge0$ với mọi $m$ thì luôn có hai nghiệm.

##VD
@nguồn T1090000003534
Cho phương trình $x^2+(m+1)x-3=0$.
a) Chứng tỏ rằng phương trình luôn có $2$ nghiệm phân biệt với mọi giá trị của $m$.
b) Gọi $x_1$; $x_2$ là nghiệm của phương trình trên. Tìm giá trị của $m$ để $\dfrac{1}{x_1}+\dfrac{1}{x_2}=2$.
Bài giải:
a) $\Delta=(m+1)^2-4\cdot(-3)=(m+1)^2+12>0$ với mọi $m$.
Vậy phương trình luôn có hai nghiệm phân biệt với mọi giá trị của $m$.
b) Theo định lí Viète: $x_1+x_2=-m-1$ và $x_1x_2=-3$.
$\dfrac{1}{x_1}+\dfrac{1}{x_2}=\dfrac{x_1+x_2}{x_1x_2}=\dfrac{-m-1}{-3}=\dfrac{m+1}{3}$.
Theo đề bài: $\dfrac{m+1}{3}=2$
$m+1=6$
$m=5$.
Vậy $m=5$.

##VD
@nguồn T1090000003767
Cho phương trình $x^2+mx+m-1=0$ $(1)$ với $m$ là tham số.
1) Chứng minh rằng phương trình $(1)$ luôn có hai nghiệm $x_1,x_2$ với mọi $m$.
2) Tìm $m$ để phương trình $(1)$ có hai nghiệm $x_1,x_2$ thỏa mãn hệ thức $x_1^2+x_2^2=2$.
Bài giải:
1) $\Delta=m^2-4(m-1)=m^2-4m+4=(m-2)^2\ge0$ với mọi $m$.
Vậy phương trình luôn có hai nghiệm $x_1$, $x_2$ với mọi $m$.
2) Theo định lí Viète: $x_1+x_2=-m$ và $x_1x_2=m-1$.
$x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=m^2-2(m-1)=m^2-2m+2$.
Theo đề bài: $m^2-2m+2=2$
$m(m-2)=0$
$m=0$ hoặc $m=2$.
Vậy $m=0$ hoặc $m=2$.
