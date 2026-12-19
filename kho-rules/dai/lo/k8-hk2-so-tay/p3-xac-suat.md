# PHẦN 3. XÁC SUẤT

### 3.1. Xác suất theo tỉ số kết quả

##TC Xác suất của biến cố $A$
$P(A)=\dfrac{k}{n}$ :: $k$ là số kết quả thuận lợi cho $A$, $n$ là số kết quả có thể
Điều kiện dùng :: các kết quả có khả năng xảy ra như nhau (thẻ giống nhau, xúc xắc cân đối)
Giá trị :: từ $0$ đến $1$

#### 3.1.1. Liệt kê kết quả có thể của phép thử

> đề hỏi có bao nhiêu kết quả có thể xảy ra · viết tập hợp các kết quả có thể.

##TC Đếm số kết quả có thể
Lấy một vật trong $n$ vật :: $n$ kết quả, kể cả khi nhiều vật cùng màu
Các số từ $a$ đến $b$ :: $b-a+1$ kết quả
Gieo một xúc xắc :: $6$ kết quả
Tung một đồng xu :: $2$ kết quả

##VD
@nguồn X-GK25-AiMo-De4-4
Một hộp chứa 6 tấm thẻ như nhau được đánh số từ 3 đến 8. Rút ngẫu nhiên một tấm thẻ từ hộp. Có bao nhiêu kết quả có thể xảy ra?
A. 3
B. 5
C. 6
D. 8
Bài giải:
Các kết quả có thể là rút được thẻ ghi số $3$; $4$; $5$; $6$; $7$; $8$.
Có $6$ kết quả có thể.
Chọn C.

##VD
@nguồn 4671
Một hộp đựng $10$ chiếc bút bi gồm $3$ màu xanh, $4$ màu đen và $3$ màu đỏ. Không nhìn và lấy ngẫu nhiên một chiếc bút. Có bao nhiêu kết quả có thể xảy ra
A. $10$
B. $4$
C. $3$
D. $6$
Bài giải:
Mỗi chiếc bút là một kết quả, không phải mỗi màu là một kết quả.
Hộp có $10$ chiếc bút nên có $10$ kết quả có thể.
Chọn A.

#### 3.1.2. Đếm kết quả thuận lợi cho biến cố

> đề hỏi các kết quả thuận lợi, số kết quả thuận lợi cho một biến cố, chưa hỏi xác suất.

##PP
Bước 1: Viết hết các kết quả có thể.
Bước 2: Chọn ra những kết quả làm cho biến cố xảy ra.

##TC Số hay gặp
Số nguyên tố :: $2$; $3$; $5$; $7$; $11$; $13$; $17$; $19$; … (số $1$ không là số nguyên tố)
Số chính phương :: $1$; $4$; $9$; $16$; $25$; $36$; …

##VD
@nguồn 3803
Trong một hộp có 10 tấm thẻ giống nhau được đánh số 11; 12; 13; …; 20. Rút ngẫu nhiên một tấm thẻ từ trong hộp.
a) Liệt kê các kết quả có thể của hành động trên.
b) Liệt kê các kết quả thuận lợi cho các biến cố sau:
$E$: "Rút được tấm thẻ ghi số là bội của 3"
$F$: "Rút được tấm thẻ ghi số nguyên tố"
Bài giải:
a) Các kết quả có thể là thẻ ghi số $11$; $12$; $13$; $14$; $15$; $16$; $17$; $18$; $19$; $20$.
b) Các kết quả thuận lợi cho $E$ là thẻ ghi số $12$; $15$; $18$.
Các kết quả thuận lợi cho $F$ là thẻ ghi số $11$; $13$; $17$; $19$.

##VD
@nguồn 3126
Hình vẽ mô tả một đĩa tròn bằng bìa cứng được chia làm mười hai phần bằng nhau và ghi các số $1$; $2$; $3$; …; $11$; $12$. Mũi tên được gắn cố định vào trục quay ở tâm của đĩa. Quay đĩa một lần. Số kết quả thuận lợi cho biến cố "Mũi tên chỉ vào hình quạt ghi số nguyên tố" là
[[H:quay-12]]
A. $5$
B. $6$
C. $7$
D. $8$
Bài giải:
Các số nguyên tố từ $1$ đến $12$ là $2$; $3$; $5$; $7$; $11$.
Có $5$ kết quả thuận lợi.
Chọn A.

#### 3.1.3. Xác suất: thẻ, số được chọn ngẫu nhiên

> rút một thẻ ghi số, chọn một số · biến cố nói về tính chất của số (chẵn, nguyên tố, chia hết, có chữ số…).

##PP
Bước 1: Đếm số kết quả có thể $n$.
Bước 2: Liệt kê rồi đếm số kết quả thuận lợi $k$.
Bước 3: Tính $\dfrac{k}{n}$ và rút gọn.

##VD
@nguồn 3503
Để tổ chức một trò chơi, cô giáo chuẩn bị một chiếc hộp có $20$ chiếc thẻ giống nhau được đánh số từ $1$ đến $20$. Trong đó những tấm thẻ ghi số chính phương là những tấm thẻ chứa ngôi sao may mắn. Bạn Mai bốc ngẫu nhiên một tấm thẻ. Tính xác suất để Mai bốc được tấm thẻ chứa ngôi sao may mắn.
Bài giải:
Có $20$ kết quả có thể.
Các số chính phương từ $1$ đến $20$ là $1$; $4$; $9$; $16$ nên có $4$ kết quả thuận lợi.
Xác suất cần tìm là $\dfrac{4}{20}=\dfrac{1}{5}$.

##VD
@nguồn 3481
Chọn một số có hai chữ số, tính xác suất của các biến cố sau:
a) Số được chọn chứa chữ số $5$.
b) Số được chọn có hai chữ số giống nhau.
c) Số được chọn lớn hơn $70$.
d) Số được chọn không chứa chữ số $3$.
Bài giải:
Các số có hai chữ số là $10$; $11$; …; $99$, có $99-10+1=90$ kết quả có thể.
a) Có $10$ số có chữ số hàng chục là $5$ và $9$ số có chữ số hàng đơn vị là $5$, số $55$ được đếm hai lần.
Số kết quả thuận lợi là $10+9-1=18$. Xác suất là $\dfrac{18}{90}=\dfrac{1}{5}$.
b) Các số $11$; $22$; …; $99$, có $9$ số. Xác suất là $\dfrac{9}{90}=\dfrac{1}{10}$.
c) Các số $71$; $72$; …; $99$, có $99-71+1=29$ số. Xác suất là $\dfrac{29}{90}$.
d) Chữ số hàng chục có $8$ cách chọn (khác $0$ và $3$), chữ số hàng đơn vị có $9$ cách chọn (khác $3$).
Số kết quả thuận lợi là $8\cdot9=72$. Xác suất là $\dfrac{72}{90}=\dfrac{4}{5}$.

#### 3.1.4. Tính xác suất: đồng xu, xúc xắc

> gieo một hoặc hai con xúc xắc, tung đồng xu.

##TC Số kết quả có thể
Một đồng xu :: $2$
Một xúc xắc :: $6$
Hai xúc xắc :: $6\cdot6=36$, kết quả $(2;5)$ khác kết quả $(5;2)$

##VD
@nguồn 3806
Gieo một con xúc xắc cân đối. Tính xác suất của các biến cố sau:
a) $A$: "Số chấm xuất hiện trên con xúc xắc khác 6".
b) $B$: "Số chấm xuất hiện trên con xúc xắc bé hơn 3".
c) $C$: "Số chấm xuất hiện trên con xúc xắc lớn hơn 2".
Bài giải:
Có $6$ kết quả có thể.
a) Các kết quả thuận lợi là $1$; $2$; $3$; $4$; $5$ chấm. Xác suất của $A$ là $\dfrac{5}{6}$.
b) Các kết quả thuận lợi là $1$; $2$ chấm. Xác suất của $B$ là $\dfrac{2}{6}=\dfrac{1}{3}$.
c) Các kết quả thuận lợi là $3$; $4$; $5$; $6$ chấm. Xác suất của $C$ là $\dfrac{4}{6}=\dfrac{2}{3}$.

##VD
@nguồn 3482
Gieo đồng thời $2$ con xúc xắc, tính xác suất của mỗi biến cố sau:
a) Tổng số chấm xuất hiện trên $2$ con xúc xắc từ $10$ trở lên.
b) Tổng số chấm xuất hiện trên $2$ con xúc xắc chia hết cho $3$.
c) Tổng số chấm xuất hiện trên $2$ con xúc xắc là một số nguyên tố.
d) Hiệu số chấm xuất hiện trên $2$ con xúc xắc lớn hơn $4$.
Bài giải:
Có $6\cdot6=36$ kết quả có thể. Bảng dưới đây cho số kết quả ứng với mỗi tổng:
$\begin{array}{|l|c|c|c|c|c|c|c|c|c|c|c|}\hline\text{Tổng}&2&3&4&5&6&7&8&9&10&11&12\\\hline\text{Số kết quả}&1&2&3&4&5&6&5&4&3&2&1\\\hline\end{array}$
a) Tổng là $10$; $11$; $12$: có $3+2+1=6$ kết quả. Xác suất là $\dfrac{6}{36}=\dfrac{1}{6}$.
b) Tổng là $3$; $6$; $9$; $12$: có $2+5+4+1=12$ kết quả. Xác suất là $\dfrac{12}{36}=\dfrac{1}{3}$.
c) Tổng là $2$; $3$; $5$; $7$; $11$: có $1+2+4+6+2=15$ kết quả. Xác suất là $\dfrac{15}{36}=\dfrac{5}{12}$.
d) Hiệu lớn hơn $4$ thì hiệu bằng $5$: có $2$ kết quả là $(6;1)$ và $(1;6)$. Xác suất là $\dfrac{2}{36}=\dfrac{1}{18}$.

#### 3.1.5. Tính xác suất: vòng quay chia hình quạt

> đĩa tròn chia thành các phần bằng nhau, ghi số, quay rồi xem mũi tên chỉ vào đâu.

##PP
Bước 1: Đếm số hình quạt bằng nhau, đó là số kết quả có thể.
Bước 2: Đếm số hình quạt có số thoả mãn biến cố.
Bước 3: Lập tỉ số và rút gọn.

##VD
@nguồn 3559
Hình bên mô tả một đĩa tròn bằng bìa cứng được chia làm tám phần bằng nhau và ghi các số 1; 2; 3; 4; 5; 6; 7; 8. Chiếc kim được gắn cố định vào trục quay ở tâm của đĩa. Quay đĩa tròn một lần. Tính xác suất của các biến cố sau:
[[H:quay-8]]
a) "Mũi tên chỉ vào hình quạt ghi số nhỏ hơn 6."
b) "Mũi tên chỉ vào hình quạt ghi số chia 4 dư 2."
c) "Mũi tên chỉ vào hình quạt ghi số là bội của 3."
Bài giải:
Đĩa có $8$ hình quạt bằng nhau nên có $8$ kết quả có thể.
a) Các số nhỏ hơn $6$ là $1$; $2$; $3$; $4$; $5$. Xác suất là $\dfrac{5}{8}$.
b) Các số chia $4$ dư $2$ là $2$; $6$. Xác suất là $\dfrac{2}{8}=\dfrac{1}{4}$.
c) Các bội của $3$ là $3$; $6$. Xác suất là $\dfrac{2}{8}=\dfrac{1}{4}$.

##VD
@nguồn 3805
Một tấm bìa cứng hình tròn được chia thành 12 hình quạt bằng nhau và đánh số $1$; $2$; $3$; …; $11$; $12$. Được gắn vào trục quay có mũi tên cố định ở tâm. Quay tấm bìa xem mũi tên chỉ vào hình quạt nào khi tấm bìa dừng lại. Tính xác suất của các biến cố sau.
a) $A$: "Mũi tên chỉ vào hình quạt ghi số nguyên tố".
b) $B$: "Mũi tên chỉ vào hình quạt ghi số chính phương".
Bài giải:
Có $12$ kết quả có thể.
a) Các số nguyên tố là $2$; $3$; $5$; $7$; $11$. Xác suất của $A$ là $\dfrac{5}{12}$.
b) Các số chính phương là $1$; $4$; $9$. Xác suất của $B$ là $\dfrac{3}{12}=\dfrac{1}{4}$.

#### 3.1.6. Xác suất: chọn một vật, một người theo loại (màu, nam nữ)

> hộp có các vật nhiều màu, nhóm có nam và nữ, lấy ngẫu nhiên một.

##TC Cách làm
Số kết quả có thể :: cộng số vật của tất cả các loại
"Loại này hoặc loại kia" :: cộng số vật của hai loại
"Không phải loại này" :: lấy tổng trừ số vật của loại này

##VD
@nguồn 3480
Trong một nhóm đi cắm trại có $16$ học sinh lớp 8A ($10$ nam, $6$ nữ) và $14$ học sinh lớp 8B ($7$ nam, $7$ nữ). Chọn ngẫu nhiên một học sinh trong nhóm. Tính xác suất của các biến cố sau:
a) $A$: "Chọn được học sinh nữ".
b) $B$: "Chọn được học sinh nam lớp 8A".
c) $C$: "Chọn được học sinh nữ lớp 8B".
Bài giải:
Nhóm có $16+14=30$ học sinh nên có $30$ kết quả có thể.
a) Có $6+7=13$ học sinh nữ. Xác suất của $A$ là $\dfrac{13}{30}$.
b) Có $10$ học sinh nam lớp 8A. Xác suất của $B$ là $\dfrac{10}{30}=\dfrac{1}{3}$.
c) Có $7$ học sinh nữ lớp 8B. Xác suất của $C$ là $\dfrac{7}{30}$.

##VD
@nguồn 3479
Một túi đựng các quả cầu có kích cỡ giống nhau, khác nhau về màu, trong đó có $25$ quả màu đỏ, $40$ quả màu tím, $12$ quả màu vàng, $10$ quả màu trắng và $15$ quả màu đen. Lấy ngẫu nhiên một quả cầu trong túi. Tính xác suất để:
a) Lấy được quả màu đỏ.
b) Lấy được quả màu tím hoặc vàng.
c) Lấy được quả không phải màu đen.
Bài giải:
Túi có $25+40+12+10+15=102$ quả cầu nên có $102$ kết quả có thể.
a) Có $25$ quả màu đỏ. Xác suất là $\dfrac{25}{102}$.
b) Có $40+12=52$ quả màu tím hoặc vàng. Xác suất là $\dfrac{52}{102}=\dfrac{26}{51}$.
c) Có $102-15=87$ quả không phải màu đen. Xác suất là $\dfrac{87}{102}=\dfrac{29}{34}$.

#### 3.1.7. Các bài toán xác suất khác

> biết xác suất, hỏi số lượng · chọn cùng lúc hai, ba vật · hỏi lấy ít nhất bao nhiêu để chắc chắn.

##TC Cách làm
Biết xác suất $p$, tổng số $n$ :: số vật loại đó là $p\cdot n$
Chọn $2$ vật trong $n$ vật :: $\dfrac{n(n-1)}{2}$ cách
Chọn $3$ vật trong $n$ vật :: $\dfrac{n(n-1)(n-2)}{6}$ cách
"Có ít nhất một" :: lấy tổng số cách trừ số cách không có vật nào
"Chắc chắn có" :: xét trường hợp xấu nhất rồi cộng thêm $1$

##VD
@nguồn 4218
Trong một hộp kín đựng $15$ quả bóng khác màu nhau có cùng kích thước để tham gia trò chơi, trong đó quả bóng màu đen là quả bóng của người được giải đặc biệt. Do số lượng người chơi tăng thêm $5$ người nên ban tổ chức đã bỏ vào trong hộp thêm $5$ quả bóng nữa. Người chơi chọn ngẫu nhiên một quả trong hộp. Biết rằng xác suất được quả bóng màu đen là $\dfrac{1}{10}$. Hỏi trong hộp có bao nhiêu quả bóng màu đen
Bài giải:
Sau khi bỏ thêm, trong hộp có $15+5=20$ quả bóng.
Số quả bóng màu đen là $\dfrac{1}{10}\cdot20=2$ (quả).
Vậy trong hộp có $2$ quả bóng màu đen.

##VD
@nguồn 3845
Một bó hoa gồm $3$ bông màu đỏ và $4$ bông màu vàng. Bạn Bình chọn ngẫu nhiên $2$ bông hoa từ bó hoa đó. Tính xác suất của biến cố $A$: "Trong hai bông hoa được chọn ra, có ít nhất $1$ bông hoa màu đỏ".
Bài giải:
Bó hoa có $3+4=7$ bông. Số cách chọn $2$ bông là $\dfrac{7\cdot6}{2}=21$.
Số cách chọn $2$ bông đều màu vàng (không có bông đỏ) là $\dfrac{4\cdot3}{2}=6$.
Số kết quả thuận lợi cho $A$ là $21-6=15$.
Vậy xác suất của $A$ là $\dfrac{15}{21}=\dfrac{5}{7}$.

##VD
@nguồn 2931
Trong một trò chơi, $8$ người chơi đứng ở vị trí $8$ đỉnh của một hình bát giác đều như hình vẽ. Quản trò chọn ngẫu nhiên $3$ người trong số $8$ người chơi. Tính xác suất của biến cố "$3$ người được chọn đứng ở vị trí $3$ đỉnh của một tam giác vuông".
[[H:bat-giac]]
Bài giải:
Bước 1: Đếm số kết quả có thể
- Số cách chọn $3$ người trong $8$ người là $\dfrac{8\cdot7\cdot6}{6}=56$
Bước 2: Đếm số tam giác vuông
- $8$ đỉnh cách đều tâm $O$. Tam giác có ba đỉnh trong $8$ đỉnh vuông khi có một cạnh đi qua $O$
- Có $4$ đoạn nối hai đỉnh đi qua $O$, mỗi đoạn ghép với $1$ trong $6$ đỉnh còn lại được một tam giác vuông
- Có $4\cdot6=24$ tam giác vuông
Bước 3: Tính xác suất
- $\dfrac{24}{56}=\dfrac{3}{7}$
Vậy xác suất của biến cố là $\dfrac{3}{7}$.

##VD
@nguồn 2911
Trong hộp có $20$ viên bi vàng, $18$ viên bi xanh, $26$ viên bi đỏ có kích thước giống hệt nhau. Không nhìn vào hộp, cần bốc ra ít nhất bao nhiêu viên để chắc chắn trong số các viên bi lấy ra có ít nhất $13$ viên vàng, $10$ viên xanh và $9$ viên đỏ.
Bài giải:
Bước 1: Tìm số viên bốc nhiều nhất mà vẫn chưa đạt
- Thiếu bi vàng: nhiều nhất $12$ viên vàng và hết bi xanh, bi đỏ, được $12+18+26=56$ (viên)
- Thiếu bi xanh: nhiều nhất $9$ viên xanh và hết bi vàng, bi đỏ, được $9+20+26=55$ (viên)
- Thiếu bi đỏ: nhiều nhất $8$ viên đỏ và hết bi vàng, bi xanh, được $8+20+18=46$ (viên)
Bước 2: Trả lời
- Bốc $56$ viên vẫn có thể chưa đạt, bốc $57$ viên thì chắc chắn đạt
Vậy cần bốc ít nhất $57$ viên.

### 3.2. Xác suất thực nghiệm và xác suất từ dữ liệu

##TC Xác suất thực nghiệm của biến cố $A$
$\dfrac{k}{n}$ :: $n$ là số lần thực hiện, $k$ là số lần $A$ xảy ra
Khi $n$ càng lớn :: xác suất thực nghiệm càng gần xác suất của biến cố
Dự đoán :: làm $N$ lần thì $A$ xảy ra khoảng $\dfrac{k}{n}\cdot N$ lần

#### 3.2.1. Tính xác suất thực nghiệm

> đề cho số lần đã làm và số lần một kết quả xuất hiện, hỏi xác suất thực nghiệm.

##PP
Bước 1: Xác định tổng số lần thực hiện $n$.
Bước 2: Xác định số lần biến cố xảy ra $k$.
Bước 3: Tính $\dfrac{k}{n}$ và rút gọn.

##CY
Xác suất thực nghiệm lấy theo số lần đếm được, không lấy theo số mặt của đồng xu, xúc xắc.

##VD
@nguồn 4677
Xác suất thực nghiệm của biến cố "Mặt xuất hiện của đồng xu là mặt N" trong trường hợp: Tung một đồng xu $49$ lần liên tiếp, có $21$ lần xuất hiện mặt S là:
A. $\dfrac{2}{5}$
B. $\dfrac{3}{5}$
C. $\dfrac{4}{7}$
D. $\dfrac{1}{6}$
Bài giải:
Số lần xuất hiện mặt N là $49-21=28$ (lần).
Xác suất thực nghiệm là $\dfrac{28}{49}=\dfrac{4}{7}$.
Chọn C.

##VD
@nguồn 3552
Bạn Lan gieo một con xúc xắc $6$ mặt cân đối $60$ lần liên tiếp và thống kê được kết quả như sau:
$\begin{array}{|l|c|c|c|c|c|c|}\hline\text{Mặt}&1\text{ chấm}&2\text{ chấm}&3\text{ chấm}&4\text{ chấm}&5\text{ chấm}&6\text{ chấm}\\\hline\text{Số lần}&14&18&9&7&6&6\\\hline\end{array}$
Tính xác suất thực nghiệm của biến cố: "Mặt xuất hiện của xúc xắc là mặt có số chấm không chia hết cho $3$".
Bài giải:
Các mặt có số chấm không chia hết cho $3$ là mặt $1$; $2$; $4$; $5$ chấm.
Số lần biến cố xảy ra là $14+18+7+6=45$ (lần).
Vậy xác suất thực nghiệm là $\dfrac{45}{60}=\dfrac{3}{4}$.

#### 3.2.2. So sánh xác suất thực nghiệm với xác suất lí thuyết

> đề hỏi khi số lần thử ngày càng lớn thì xác suất thực nghiệm gần số nào · khẳng định nào đúng.

##TC Phân biệt
Xác suất (lí thuyết) :: tính trước khi làm, là một số cố định
Xác suất thực nghiệm :: tính sau khi làm, mỗi lượt thử có thể khác nhau
Số lần thử rất lớn :: hai số gần bằng nhau, không chắc chắn bằng nhau

##VD
@nguồn 3243
Một hộp có $1$ quả bóng màu xanh, $1$ quả bóng màu đỏ, $1$ quả bóng màu vàng; các quả bóng có kích thước và khối lượng như nhau. Mỗi lần bạn Hùng lấy ngẫu nhiên $1$ quả bóng trong hộp, ghi lại màu của quả bóng lấy ra và bỏ lại quả bóng đó vào hộp. Trong $40$ lần lấy bóng liên tiếp, quả bóng màu xanh xuất hiện $12$ lần, quả bóng màu đỏ xuất hiện $17$ lần.
a) Tính xác suất thực nghiệm của biến cố: "Quả bóng lấy ra là quả bóng màu vàng".
b) Khi số lần lấy ra ngẫu nhiên một quả bóng ngày càng lớn thì xác suất thực nghiệm của biến cố "Quả bóng lấy ra là quả bóng màu vàng" ngày càng gần với số thực nào?
Bài giải:
a) Số lần lấy được bóng màu vàng là $40-12-17=11$ (lần).
Xác suất thực nghiệm là $\dfrac{11}{40}$.
b) Hộp có $3$ quả bóng, trong đó có $1$ quả màu vàng nên xác suất của biến cố là $\dfrac{1}{3}$.
Vậy khi số lần lấy ngày càng lớn, xác suất thực nghiệm ngày càng gần $\dfrac{1}{3}$.

##VD
@nguồn 3632
Một hộp có 10 chiếc thẻ cùng loại, mỗi thẻ được ghi một trong các số nguyên dương không vượt quá 10, hai thẻ khác nhau thì ghi hai số khác nhau. Lấy ngẫu nhiên một chiếc thẻ từ trong hộp, ghi lại số của thẻ lấy ra và bỏ lại thẻ đó vào hộp. Sau 48 lần lấy thẻ liên tiếp, thẻ ghi số 1 được lấy ra 12 lần.
a) Tính xác suất thực nghiệm của biến cố "Thẻ lấy ra ghi số 1".
b) Nêu mối liên hệ giữa xác suất thực nghiệm của biến cố "Thẻ rút ra ghi số là hợp số" với xác suất của biến cố đó khi số lần rút thẻ ngày càng lớn.
Bài giải:
a) Xác suất thực nghiệm là $\dfrac{12}{48}=\dfrac{1}{4}$.
b) Các hợp số từ $1$ đến $10$ là $4$; $6$; $8$; $9$; $10$ nên xác suất của biến cố là $\dfrac{5}{10}=\dfrac{1}{2}$.
Vậy khi số lần rút thẻ ngày càng lớn, xác suất thực nghiệm ngày càng gần $\dfrac{1}{2}$.

#### 3.2.3. Ước lượng số lượng bằng xác suất thực nghiệm

> đề ghi "Dự đoán", "Ước lượng" số lần, số sản phẩm khi làm với số lượng khác.

##PP
Bước 1: Tính xác suất thực nghiệm từ số liệu đã có.
Bước 2: Nhân xác suất đó với số lượng mới.
Bước 3: Làm tròn cho hợp lí (số viên đạn, số lần là số tự nhiên).

##VD
@nguồn 3477
Một cỗ máy gieo một xúc xắc cân đối, đồng chất $30$ lần liên tiếp, $5$ lần xuất hiện mặt $4$ chấm.
a) Tính xác suất thực nghiệm của biến cố $A$: "Mặt xuất hiện của xúc xắc là mặt $4$ chấm".
b) Giả sử cỗ máy gieo xúc xắc $12000$ lần liên tiếp. Dự đoán số lần xuất hiện mặt $4$ chấm.
Bài giải:
a) Xác suất thực nghiệm của $A$ là $\dfrac{5}{30}=\dfrac{1}{6}$.
b) Số lần xuất hiện mặt $4$ chấm khoảng $\dfrac{1}{6}\cdot12000=2000$ (lần).

##VD
@nguồn 4365
Một xạ thủ bắn $200$ viên đạn vào một mục tiêu và thấy có $148$ viên trúng đích.
a) Tính xác suất thực nghiệm của biến cố "Xạ thủ bắn trúng mục tiêu".
b) Giả sử xạ thủ chỉ bắn $80$ viên đạn. Dự đoán xem xạ thủ bắn trúng bao nhiêu viên.
Bài giải:
a) Xác suất thực nghiệm là $\dfrac{148}{200}=0{,}74$.
b) Ta có $0{,}74\cdot80=59{,}2$.
Vậy dự đoán xạ thủ bắn trúng khoảng $59$ viên.

#### 3.2.4. Tính xác suất từ bảng số liệu

> đề cho bảng thống kê, hỏi xác suất (xác suất thực nghiệm) của một biến cố.

##PP
Bước 1: Cộng tất cả các số trong bảng để được $n$ (nếu đề chưa cho).
Bước 2: Cộng các cột thoả mãn biến cố để được $k$.
Bước 3: Tính $\dfrac{k}{n}$ và rút gọn.

##TC Đọc đúng lời đề
"Nhiều hơn $3$" :: không lấy cột $3$
"Từ $3$ trở lên", "ít nhất $3$" :: lấy cả cột $3$
"Nhiều nhất $2$" :: lấy các cột $0$; $1$; $2$

##VD
@nguồn 3708
Đội cờ đỏ theo dõi và thống kê số học sinh đi học muộn mỗi ngày. Sau $2$ tháng theo dõi, kết quả thu được như sau:
$\begin{array}{|l|c|c|c|c|c|c|c|}\hline\text{Số học sinh đi muộn}&0&1&2&3&4&5&6\\\hline\text{Số ngày}&4&15&12&11&8&7&3\\\hline\end{array}$
a) Tính xác suất thực nghiệm của biến cố A: "Trong một ngày chỉ có $2$ học sinh đi học muộn".
b) Tính xác suất thực nghiệm của biến cố B: "Trong một ngày có nhiều hơn $3$ học sinh đi học muộn".
c) Tính xác suất thực nghiệm của biến cố C: "Trong một ngày có nhiều nhất $2$ học sinh đi học muộn".
Bài giải:
Tổng số ngày theo dõi là $4+15+12+11+8+7+3=60$ (ngày).
a) Có $12$ ngày. Xác suất thực nghiệm của A là $\dfrac{12}{60}=\dfrac{1}{5}$.
b) Có $8+7+3=18$ ngày. Xác suất thực nghiệm của B là $\dfrac{18}{60}=\dfrac{3}{10}$.
c) Có $4+15+12=31$ ngày. Xác suất thực nghiệm của C là $\dfrac{31}{60}$.

##VD
@nguồn 3551
Thống kê thời gian của $80$ chương trình quảng cáo trên đài truyền hình tỉnh $C$ cho kết quả như sau:
$\begin{array}{|l|c|c|c|c|}\hline\text{Thời gian (giây)}&0-19&20-39&40-59&\text{Trên }60\\\hline\text{Số chương trình}&12&40&24&4\\\hline\end{array}$
Tính xác suất thực nghiệm của các biến cố sau:
a) $A$: "Chương trình quảng cáo của đài truyền hình tỉnh $C$ kéo dài trên $1$ phút".
b) $B$: "Chương trình quảng cáo của đài truyền hình tỉnh $C$ kéo dài trong khoảng từ $20$ đến $59$ giây".
Bài giải:
a) Trên $1$ phút là trên $60$ giây, có $4$ chương trình.
Xác suất thực nghiệm của $A$ là $\dfrac{4}{80}=\dfrac{1}{20}$.
b) Từ $20$ đến $59$ giây có $40+24=64$ chương trình.
Xác suất thực nghiệm của $B$ là $\dfrac{64}{80}=\dfrac{4}{5}$.

#### 3.2.5. Tính xác suất từ biểu đồ

> đề cho biểu đồ, chọn ngẫu nhiên một ngày, một người rồi hỏi xác suất.

##PP
Bước 1: Đọc số liệu trên từng cột, từng điểm của biểu đồ.
Bước 2: Đếm số kết quả có thể và số kết quả thuận lợi.
Bước 3: Lập tỉ số và rút gọn.

##VD
@nguồn 3249
Thời gian tự học tại nhà của bạn Tú trong một tuần được biểu diễn bằng biểu đồ cột sau đây.
[[H:tu-hoc]]
Chọn ngẫu nhiên một ngày trong tuần, tính xác suất của biến cố sau: "Ngày được chọn có thời gian tự học tại nhà của bạn Tú lớn hơn $170$ phút".
Bài giải:
Một tuần có $7$ ngày nên có $7$ kết quả có thể.
Các ngày tự học hơn $170$ phút là thứ sáu ($180$ phút), thứ bảy ($175$ phút), chủ nhật ($190$ phút).
Vậy xác suất của biến cố là $\dfrac{3}{7}$.

##VD
@nguồn 3944
Biểu đồ dưới đây cho thông tin về số vé đã bán được vào các ngày trong tuần từ $13/2$ đến $19/2$ (từ thứ Hai đến Chủ nhật) tại một phòng chiếu phim.
[[H:so-ve]]
Tính xác suất để chọn được một ngày trong tuần từ $13/2$ đến $19/2$ bán được trên $150$ vé.
Bài giải:
Có $7$ ngày nên có $7$ kết quả có thể.
Các ngày bán được trên $150$ vé là thứ Tư ($151$ vé), thứ Sáu ($166$ vé), thứ Bảy ($187$ vé), Chủ nhật ($175$ vé).
Vậy xác suất cần tìm là $\dfrac{4}{7}$.
