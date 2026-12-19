# PHẦN 4. XÁC SUẤT

## Xác suất của biến cố liên quan tới phép thử.

### Xác suất của biến cố liên quan tới phép thử.

##TC Xác suất của biến cố $A$
Không gian mẫu $\Omega$ :: tập hợp tất cả các kết quả có thể xảy ra
Kết quả thuận lợi cho $A$ :: kết quả làm cho $A$ xảy ra
Các kết quả đồng khả năng :: $P(A)=\dfrac{\text{số kết quả thuận lợi cho }A}{\text{số phần tử của }\Omega}$

#### NDB03707

> đề hỏi phép thử là gì, viết không gian mẫu, không gian mẫu có bao nhiêu phần tử.

##PP
Bước 1: Nêu hành động của phép thử.
Bước 2: Liệt kê hết kết quả có thể xảy ra. Có hai hành động thì viết kết quả thành cặp, lập bảng để không sót.
Bước 3: Đếm số phần tử.

##VD
@nguồn T1090000004233
Chọn một số chính phương có hai chữ số nhỏ hơn $60$ và không chia hết cho $5$.
a) Phép thử và kết quả của phép thử là gì?
b) Không gian mẫu có bao nhiêu phần tử?
Bài giải:
Các số chính phương có hai chữ số nhỏ hơn $60$ là $16$; $25$; $36$; $49$.
Bỏ số $25$ vì chia hết cho $5$.
a) Phép thử là chọn một số chính phương có hai chữ số, nhỏ hơn $60$ và không chia hết cho $5$.
Kết quả của phép thử là số được chọn.
b) $\Omega=\{16;36;49\}$.
Vậy không gian mẫu có $3$ phần tử.

##VD
@nguồn T1090000003974
Gieo đồng thời một con xúc xắc và một đồng xu cân đối, đồng chất một lần. Không gian mẫu của phép thử đó có bao nhiêu phần tử?
A. $6$
B. $8$
C. $2$
D. $12$
Bài giải:
Xúc xắc có $6$ kết quả: $1$; $2$; $3$; $4$; $5$; $6$ chấm.
Đồng xu có $2$ kết quả: sấp ($S$), ngửa ($N$).
Các kết quả có thể xảy ra là $(1;S)$; $(2;S)$; $(3;S)$; $(4;S)$; $(5;S)$; $(6;S)$; $(1;N)$; $(2;N)$; $(3;N)$; $(4;N)$; $(5;N)$; $(6;N)$.
Không gian mẫu có $12$ phần tử.
Chọn D.

#### NDB03708

> lấy một viên bi, rút một tấm thẻ, chọn một số, quay đĩa tròn một lần.

##PP
Bước 1: Đếm số kết quả có thể xảy ra, nêu các kết quả đồng khả năng.
Bước 2: Liệt kê các kết quả thuận lợi cho biến cố rồi đếm.
Bước 3: Chia hai số vừa đếm, rút gọn.

##VD
@nguồn T1090000003521
Viết ngẫu nhiên một số tự nhiên có hai chữ số nhỏ hơn $30$.
a) Viết tập hợp $\Omega$ tất cả các kết quả có thể xảy ra đối với số tự nhiên được viết ra.
b) Tính xác suất của biến cố $A$: "Số tự nhiên được viết ra chia hết cho $6$".
Bài giải:
a) $\Omega=\{10;11;12;13;14;15;16;17;18;19;20;21;22;23;24;25;26;27;28;29\}$.
b) Không gian mẫu có $20$ phần tử. Số được viết ngẫu nhiên nên các kết quả là đồng khả năng.
Có $3$ kết quả thuận lợi cho $A$ là $12$; $18$; $24$.
Vậy $P(A)=\dfrac{3}{20}$.

##VD
@nguồn T1090000003476
Một hộp có $20$ viên bi với kích thước và khối lượng như nhau. Bạn Ngân viết lên các viên bi đó các số $1$; $2$; $3$; …; $20$; hai viên bi khác nhau thì viết hai số khác nhau. Xét phép thử “Lấy ngẫu nhiên một viên bi trong hộp”. Tính xác suất biến cố $A$: “Số xuất hiện trên viên bi được lấy ra chia $7$ dư $1$”.
Bài giải:
Có $20$ kết quả có thể xảy ra. Các viên bi có kích thước và khối lượng như nhau nên các kết quả là đồng khả năng.
Có $3$ kết quả thuận lợi cho $A$ là $1$; $8$; $15$.
Vậy $P(A)=\dfrac{3}{20}$.

##VD
@nguồn T1090000003938
Chọn ngẫu nhiên một số tự nhiên từ $1$ đến $20$. Xác suất để chọn được số nguyên tố là
A. $\dfrac{7}{20}$
B. $\dfrac{9}{20}$
C. $\dfrac{3}{10}$
D. $\dfrac{2}{5}$
Bài giải:
Có $20$ kết quả có thể xảy ra, các kết quả là đồng khả năng.
Các số nguyên tố là $2$; $3$; $5$; $7$; $11$; $13$; $17$; $19$, có $8$ số.
Xác suất chọn được số nguyên tố là $\dfrac{8}{20}=\dfrac{2}{5}$.
Chọn D.

#### xs-bang

> đề cho bảng hoặc biểu đồ thống kê rồi chọn ngẫu nhiên một người, một vật.

##PP
Bước 1: Số kết quả có thể xảy ra bằng tổng số người (vật) trong bảng.
Bước 2: Số kết quả thuận lợi bằng tần số của nhóm đề hỏi, gồm nhiều nhóm thì cộng lại.
Bước 3: Chia hai số. Bảng cho tần số tương đối thì xác suất bằng chính tần số tương đối.

##VD
@nguồn T1090000003926
Đầu năm $2025$, một công ty du lịch phỏng vấn $800$ người về số lần đi du lịch trong năm $2024$, kết quả phỏng vấn được biểu diễn ở biểu đồ cột trong hình bên.
[[BĐ:du-lich]]
a) Có bao nhiêu người đã đi du lịch ít nhất $2$ lần?
b) Chọn ngẫu nhiên một người. Xác suất của biến cố người được chọn đã đi du lịch đúng một lần trong năm $2024$ là bao nhiêu?
Bài giải:
a) Số người đã đi du lịch ít nhất $2$ lần là $170+115=285$ (người).
b) Chọn ngẫu nhiên một người trong $800$ người, có $800$ kết quả đồng khả năng.
Số người đi du lịch đúng một lần là $350$ nên có $350$ kết quả thuận lợi.
Vậy xác suất cần tìm là $\dfrac{350}{800}=\dfrac{7}{16}$.

##VD
@nguồn T1090000003631
Kết quả khảo sát $40$ học sinh về thời gian đi từ nhà đến trường (đơn vị: phút) được cho trong bảng tần số tương đối ghép nhóm sau đây:
$\def\arraystretch{1.35}\begin{array}{|l|c|c|c|}\hline \text{Thời gian (phút)} & [0;10) & [10;20) & [20;30) \\ \hline \text{Tần số tương đối} & 30\% & 45\% & 25\% \\ \hline\end{array}$
a) Xác định tần số tương đối và tần số của nhóm $[10;20)$.
b) Chọn ngẫu nhiên một học sinh trong số $40$ học sinh tham gia khảo sát. Tính xác suất của biến cố $A$: "Học sinh được chọn có thời gian đi từ nhà đến trường dưới $10$ phút".
Bài giải:
a) Tần số tương đối của nhóm $[10;20)$ là $45\%$.
Tần số của nhóm $[10;20)$ là $40\cdot45\%=18$.
b) Số học sinh có thời gian đi dưới $10$ phút là $40\cdot30\%=12$.
Chọn ngẫu nhiên một học sinh trong $40$ học sinh, có $40$ kết quả đồng khả năng và $12$ kết quả thuận lợi cho $A$.
Vậy $P(A)=\dfrac{12}{40}=\dfrac{3}{10}$.

#### NDB03709

> gieo hai xúc xắc, gieo đồng xu nhiều lần, lấy hai thẻ, xếp chỗ ngồi.

##PP
Bước 1: Viết mỗi kết quả thành cặp (bộ ba) theo thứ tự, liệt kê hoặc lập bảng.
Bước 2: Đếm số phần tử của $\Omega$, nêu các kết quả đồng khả năng.
Bước 3: Liệt kê các kết quả thuận lợi rồi tính xác suất.

##CY Số phần tử hay gặp
Gieo hai xúc xắc :: $6\cdot6=36$
Gieo đồng xu $2$ lần, $3$ lần :: $4$ và $8$
Xếp $3$ người vào $3$ chỗ :: $6$

##VD
@nguồn T1090000003685
Ta tung một con xúc xắc $6$ mặt hai lần liên tiếp. Xác suất của biến cố: “Tổng số chấm xuất hiện của hai lần tung xúc xắc bằng $6$” là
A. $\dfrac{1}{6}$
B. $\dfrac{5}{36}$
C. $\dfrac{7}{36}$
D. $\dfrac{2}{9}$
Bài giải:
Kí hiệu $(i;j)$ là kết quả lần thứ nhất xuất hiện $i$ chấm, lần thứ hai xuất hiện $j$ chấm.
Không gian mẫu có $6\cdot6=36$ phần tử, các kết quả là đồng khả năng.
Có $5$ kết quả thuận lợi là $(1;5)$; $(2;4)$; $(3;3)$; $(4;2)$; $(5;1)$.
Xác suất cần tìm là $\dfrac{5}{36}$.
Chọn B.

##VD
@nguồn T1090000003731
Gieo một đồng xu cân đối đồng chất ba lần liên tiếp. Tính xác suất của biến cố $A$: “Có ít nhất hai lần xuất hiện mặt ngửa”.
Bài giải:
Kí hiệu $S$ là mặt sấp, $N$ là mặt ngửa.
$\Omega=\{SSS;SSN;SNS;NSS;SNN;NSN;NNS;NNN\}$, có $8$ phần tử. Đồng xu cân đối nên các kết quả là đồng khả năng.
Có $4$ kết quả thuận lợi cho $A$ là $SNN$; $NSN$; $NNS$; $NNN$.
Vậy $P(A)=\dfrac{4}{8}=\dfrac{1}{2}$.

##VD
@nguồn T1090000004281
Ba bạn A, B, C được xếp ngẫu nhiên ngồi trên một hàng ghế có $3$ chỗ ngồi. Tính xác suất của biến cố $E$ “ Hai bạn $A$ và $C$ ngồi cạnh nhau”
Bài giải:
$\Omega=\{ABC;ACB;BAC;BCA;CAB;CBA\}$, có $6$ phần tử. Các bạn được xếp ngẫu nhiên nên các kết quả là đồng khả năng.
Có $4$ kết quả thuận lợi cho $E$ là $ACB$; $BAC$; $BCA$; $CAB$.
Vậy $P(E)=\dfrac{4}{6}=\dfrac{2}{3}$.

#### xs-nguoc

> đề cho xác suất, hỏi số viên bi, số quả bóng.

##PP
Bước 1: Gọi số vật cần tìm là $x$ ($x\in\mathbb{N}^{\ast}$), viết tổng số vật theo $x$.
Bước 2: Viết xác suất theo $x$ rồi cho bằng số đề cho.
Bước 3: Giải phương trình, đối chiếu điều kiện.

##VD
@nguồn T1090000004031
Một chiếc hộp đựng $6$ viên bi đỏ, $4$ viên bi xanh và một số viên bi vàng với kích thước và khối lượng như nhau. Lấy ngẫu nhiên một viên bi từ hộp. Tìm số viên bi vàng có trong hộp biết xác suất viên bi được lấy KHÔNG phải màu vàng là $0,4$.
Bài giải:
Gọi số viên bi vàng là $x$ (viên, $x\in\mathbb{N}^{\ast}$).
Tổng số viên bi trong hộp là $6+4+x=10+x$ (viên).
Có $10$ viên bi không phải màu vàng nên xác suất lấy được viên bi không phải màu vàng là $\dfrac{10}{10+x}$.
Theo đề bài: $\dfrac{10}{10+x}=0{,}4$
$10+x=25$
$x=15$ (thoả mãn).
Vậy trong hộp có $15$ viên bi vàng.

##VD
@nguồn T1090000003778
Một hộp chứa một số quả bóng màu cam và một số quả bóng màu trắng kém bóng màu cam $10$ quả. Các quả bóng có cùng kích thước và khối lượng. Lấy ra ngẫu nhiên một quả bóng từ hộp. Biết xác suất của biến cố “Lấy được quả bóng màu trắng” là $\dfrac{2}{5}$. Hỏi trong hộp có bao nhiêu quả bóng màu trắng?
Bài giải:
Gọi số quả bóng màu trắng là $x$ (quả, $x\in\mathbb{N}^{\ast}$).
Số quả bóng màu cam là $x+10$ (quả), tổng số bóng là $2x+10$ (quả).
Xác suất lấy được quả bóng màu trắng là $\dfrac{x}{2x+10}$.
Theo đề bài: $\dfrac{x}{2x+10}=\dfrac{2}{5}$
$5x=2(2x+10)$
$x=20$ (thoả mãn).
Vậy trong hộp có $20$ quả bóng màu trắng.
