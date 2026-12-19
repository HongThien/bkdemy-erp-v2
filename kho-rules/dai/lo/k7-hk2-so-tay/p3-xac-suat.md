# PHẦN 3. BIẾN CỐ VÀ XÁC SUẤT

### 3.1. Kết quả có thể và kết quả thuận lợi

##TC Kết quả có thể, kết quả thuận lợi
Kết quả có thể :: mọi kết quả có thể xảy ra khi thực hiện trò chơi
Kết quả thuận lợi cho biến cố :: kết quả làm cho biến cố xảy ra
Gieo một xúc xắc :: có $6$ kết quả: $1;2;3;4;5;6$ (chấm)
Tung một đồng xu :: có $2$ kết quả: mặt sấp (S), mặt ngửa (N)

#### 3.1.1. Liệt kê các kết quả có thể xảy ra

> đề yêu cầu viết tập hợp các kết quả có thể xảy ra.

##PP
Bước 1: Xác định lấy cái gì: thẻ, số, bi, mặt xúc xắc.
Bước 2: Liệt kê hết, mỗi kết quả viết một lần, đặt trong dấu ngoặc nhọn.

##VD
@nguồn 5739
Một chiếc hộp có $20$ chiếc thẻ cùng loại, mỗi thẻ được ghi một số trong các số $1$; $2$; $3$; $4$; $\dots$; $19$; $20$. Hai thẻ khác nhau thì ghi hai số khác nhau. Rút ngẫu nhiên một chiếc thẻ trong hộp.
Viết tập hợp $A$ gồm các kết quả có thể xảy ra đối với số xuất hiện trên thẻ được rút ra.
Bài giải:
Số trên thẻ rút ra có thể là một trong các số từ $1$ đến $20$.
Vậy $A=\{1;2;3;4;\ldots;19;20\}$.

#### 3.1.2. Đếm số kết quả có thể xảy ra

> đề hỏi có bao nhiêu kết quả có thể xảy ra.

##PP
Bước 1: Liệt kê các kết quả có thể xảy ra.
Bước 2: Đếm. Với dãy số cách đều thì số số bằng (số cuối − số đầu) : khoảng cách + 1.

##VD
@nguồn 3056
Một hộp bút màu có nhiều màu: màu xanh, màu vàng, màu đỏ, màu đen, màu hồng. Hỏi nếu rút bất kỳ một cây bút màu thì có thể xảy ra mấy kết quả?
A. $3$
B. $4$
C. $5$
D. $6$
Bài giải:
Các kết quả có thể xảy ra là: màu xanh, màu vàng, màu đỏ, màu đen, màu hồng.
Có $5$ kết quả.
Chọn C.

#### 3.1.3. Nêu các kết quả thuận lợi cho biến cố

> đề cho một biến cố, yêu cầu nêu (viết tập hợp) các kết quả thuận lợi.

##PP
Bước 1: Viết các kết quả có thể xảy ra.
Bước 2: Xét từng kết quả, giữ lại kết quả làm cho biến cố xảy ra.

##CY
Số nguyên tố :: $2;3;5;7;11;13;17;19;\ldots$ (số $1$ không là số nguyên tố)

##VD
@nguồn tl24-030
Gieo một con xúc xắc cân đối đồng chất 1 lần.
Viết tập hợp A gồm các kết quả thuận lợi cho biến cố "số chấm trên mặt xuất hiện của xúc xắc là số chia 3 dư 2".
Bài giải:
Số chấm có thể là $1;2;3;4;5;6$.
Trong đó các số chia cho $3$ dư $2$ là $2$ và $5$.
Vậy $A=\{2;5\}$.

##VD
@nguồn 2686
Một hộp có 12 thẻ cùng loại, mỗi thẻ được ghi một trong các số $1$; $2$; $3$; $\dots$; $12$. Hai thẻ khác nhau thì ghi hai số khác nhau. Rút ngẫu nhiên một thẻ trong hộp. Các kết quả thuận lợi cho biến cố "Số xuất hiện trên thẻ được rút là số nguyên tố" là:
A. Có 5 kết quả thuận lợi: $1;2;3;5;7$
B. Có 5 kết quả thuận lợi: $2;3;5;7;11$
C. Có 4 kết quả thuận lợi: $4;3;5;7;11$
D. Có 6 kết quả thuận lợi: $1;2;3;5;7;11$
Bài giải:
Trong các số từ $1$ đến $12$, các số nguyên tố là $2;3;5;7;11$.
Vậy có 5 kết quả thuận lợi.
Chọn B.

#### 3.1.4. Đếm số kết quả thuận lợi cho biến cố

> đề hỏi biến cố có bao nhiêu kết quả thuận lợi.

##PP
Bước 1: Liệt kê các kết quả thuận lợi cho biến cố.
Bước 2: Đếm số kết quả đó.

##VD
@nguồn 3157
Viết ngẫu nhiên một số tự nhiên có một chữ số. Xét biến cố $A$: "Số tự nhiên được viết ra là số lớn hơn $3$". Số kết quả thuận lợi của biến cố $A$ là
A. $5$
B. $6$
C. $7$
D. $\dfrac{3}{5}$
Bài giải:
Các số tự nhiên có một chữ số là $0;1;2;3;4;5;6;7;8;9$.
Các số lớn hơn $3$ là $4;5;6;7;8;9$, có $6$ số.
Chọn B.

### 3.2. Biến cố chắc chắn, không thể, ngẫu nhiên

##TC Ba loại biến cố
Biến cố chắc chắn :: biết trước là luôn xảy ra
Biến cố không thể :: biết trước là không bao giờ xảy ra
Biến cố ngẫu nhiên :: không biết trước có xảy ra hay không

#### 3.2.1. Phân loại biến cố trong trò chơi một lần thực hiện

> rút một thẻ, chọn một số, gieo một lần; đề hỏi biến cố thuộc loại nào.

##PP
Bước 1: Viết các kết quả có thể xảy ra.
Bước 2: Kiểm tra từng kết quả có làm biến cố xảy ra không.
Bước 3: Mọi kết quả đều được là chắc chắn, không kết quả nào được là không thể, chỉ một phần được là ngẫu nhiên.

##VD
@nguồn 3087
Chọn ngẫu nhiên $1$ số trong tập hợp $\{2;3;5;6;7;8;10\}$. Điền từ thích hợp vào chỗ trống:
a) Biến cố "Số chọn được là số chính phương" là biến cố …
b) Biến cố "Số chọn được là số nhỏ hơn $11$" là biến cố …
Bài giải:
a) Trong tập hợp không có số nào là số chính phương nên đây là biến cố không thể.
b) Mọi số trong tập hợp đều nhỏ hơn $11$ nên đây là biến cố chắc chắn.

##VD
@nguồn 5767
Một hộp có $4$ tấm thẻ cùng kích thước được in số lần lượt là $6$; $7$; $8$; $9$. Rút ra ngẫu nhiên một thẻ từ hộp.
$A$: “Thẻ rút ra ghi số chia hết cho $5$”
$B$: “Thẻ rút ra ghi số chẵn”
$C$: “Thẻ rút ra ghi số lớn hơn $5$”.
Cho biết các biến cố sau là biến cố ngẫu nhiên, chắc chắn hay không thể.
Bài giải:
Trong các số $6;7;8;9$ không có số nào chia hết cho $5$ nên $A$ là biến cố không thể.
Có số chẵn ($6$; $8$) và có số lẻ ($7$; $9$) nên $B$ là biến cố ngẫu nhiên.
Cả bốn số đều lớn hơn $5$ nên $C$ là biến cố chắc chắn.

#### 3.2.2. Phân loại biến cố trong tình huống đời sống

> biến cố về thời tiết, lịch, hiện tượng tự nhiên.

##PP
Bước 1: Dùng hiểu biết thực tế xem việc đó có luôn đúng, hay không bao giờ đúng.
Bước 2: Không nói chắc được trước thì là biến cố ngẫu nhiên.

##VD
@nguồn 3086
Biến cố "Ngày mai có mưa rào và giông ở tỉnh Phú Thọ" là:
A. Biến cố ngẫu nhiên.
B. Biến cố chắc chắn.
C. Biến cố đồng khả năng.
D. Biến cố không thể.
Bài giải:
Hôm nay chưa biết chắc ngày mai có mưa rào và giông hay không nên đây là biến cố ngẫu nhiên.
Chọn A.

##VD
@nguồn 3170
Trong các biến cố sau đây, biến cố nào là biến cố không thể?
A. Khi gieo con xúc xắc thì số chấm xuất hiện là $6$
B. Trong điều kiện bình thường nước đun đến $100$ độ sẽ sôi
C. Ngày mai mặt trời mọc đằng Đông
D. Tháng hai năm sau có $31$ ngày
Bài giải:
Phương án A là biến cố ngẫu nhiên.
Phương án B, C là biến cố chắc chắn.
Tháng hai chỉ có $28$ hoặc $29$ ngày nên phương án D là biến cố không thể.
Chọn D.

#### 3.2.3. Phân loại biến cố khi thực hiện hai lần hoặc chọn hai đối tượng

> tung nhiều lần, gieo hai xúc xắc, lấy hai hay ba vật cùng lúc; đề hỏi loại biến cố.

##PP
Bước 1: Tìm các trường hợp có thể xảy ra (số lần sấp, số bút mỗi màu, tổng nhỏ nhất, tổng lớn nhất).
Bước 2: So từng trường hợp với biến cố.
Bước 3: Kết luận loại biến cố.

##VD
@nguồn 5783
Trong một hộp bút có $3$ bút xanh, $2$ bút đỏ và $1$ bút đen. Rút ngẫu nhiên $3$ bút từ hộp, biến cố nào sau đây là biến cố không thể?
A. “Rút được $3$ bút xanh”.
B. “Rút được $2$ bút xanh và $1$ bút đỏ”.
C. “Rút được $3$ bút đỏ”.
D. “Rút được $1$ bút đỏ và $1$ bút đen và $1$ bút xanh”.
Bài giải:
Trong hộp chỉ có $2$ bút đỏ nên không thể rút được $3$ bút đỏ.
Chọn C.

##VD
@nguồn 3252
Tung một đồng xu ba lần. Trong các biến cố sau, biến cố nào là biến cố chắc chắn, biến cố không thể, biến cố ngẫu nhiên?
A: "Có $2$ lần xuất hiện mặt S".
B: "Số lần xuất hiện mặt S và số lần xuất hiện mặt N bằng nhau".
C: "Cả ba lần xuất hiện mặt N".
D: "Số lần xuất hiện mặt S và số lần xuất hiện mặt N không bằng nhau".
Bài giải:
Tung ba lần thì tổng số lần xuất hiện mặt S và mặt N là $3$.
$3$ là số lẻ nên số lần xuất hiện mặt S và số lần xuất hiện mặt N không thể bằng nhau.
Do đó B là biến cố không thể, D là biến cố chắc chắn.
A và C có thể xảy ra, cũng có thể không xảy ra nên là biến cố ngẫu nhiên.

### 3.3. Tính xác suất của biến cố, một lần thực hiện

##TC Xác suất của biến cố
Các kết quả đồng khả năng :: xác suất $=\dfrac{\text{số kết quả thuận lợi}}{\text{số kết quả có thể}}$
Biến cố chắc chắn :: xác suất bằng $1$
Biến cố không thể :: xác suất bằng $0$
Biến cố ngẫu nhiên :: xác suất lớn hơn $0$ và nhỏ hơn $1$

#### 3.3.1. Xác suất của biến cố chắc chắn, biến cố không thể

> biến cố luôn xảy ra hoặc không bao giờ xảy ra; đề hỏi xác suất.

##PP
Bước 1: Xét xem biến cố là chắc chắn hay không thể.
Bước 2: Chắc chắn thì xác suất bằng $1$, không thể thì xác suất bằng $0$.

##VD
@nguồn 3184
Một túi chứa $10$ viên bi có cùng kích thước, trong đó $7$ viên bi màu xanh và $3$ viên bi màu vàng. Không nhìn vào túi lấy ra $4$ viên bi bất kỳ. Xác suất của biến cố "Lấy được ít nhất $1$ viên bi màu xanh" là bao nhiêu?
Bài giải:
Trong túi chỉ có $3$ viên bi màu vàng.
Lấy ra $4$ viên thì luôn có ít nhất $1$ viên bi màu xanh.
Do đó đây là biến cố chắc chắn.
Vậy xác suất của biến cố bằng $1$.

#### 3.3.2. Tính xác suất khi gieo một xúc xắc, tung một đồng xu

> gieo một con xúc xắc một lần hoặc tung một đồng xu một lần.

##PP
Bước 1: Nêu số kết quả có thể: xúc xắc có $6$, đồng xu có $2$, các kết quả đồng khả năng.
Bước 2: Liệt kê các kết quả thuận lợi.
Bước 3: Lấy số kết quả thuận lợi chia cho số kết quả có thể, rồi rút gọn.

##VD
@nguồn 3112
Gieo ngẫu nhiên một con xúc xắc một lần. Tính xác suất của mỗi biến cố sau:
a) "Mặt xuất hiện của xúc xắc có số chấm là ước của $5$".
b) "Mặt xuất hiện của xúc xắc có số chấm là số chẵn không chia hết cho $4$".
Bài giải:
Có $6$ kết quả có thể, đồng khả năng là $1;2;3;4;5;6$ (chấm).
a) Có $2$ kết quả thuận lợi là $1;5$.
Xác suất của biến cố là $\dfrac{2}{6}=\dfrac{1}{3}$.
b) Có $2$ kết quả thuận lợi là $2;6$.
Xác suất của biến cố là $\dfrac{2}{6}=\dfrac{1}{3}$.

##VD
@nguồn 3171
Gieo một đồng xu cân đối, đồng chất $1$ lần. Xác suất của biến cố "Đồng xu xuất hiện mặt ngửa" là:
A. $\dfrac{1}{4}$
B. $\dfrac{1}{3}$
C. $\dfrac{1}{2}$
D. $1$
Bài giải:
Có $2$ kết quả có thể, đồng khả năng là mặt sấp và mặt ngửa.
Có $1$ kết quả thuận lợi nên xác suất bằng $\dfrac{1}{2}$.
Chọn C.

#### 3.3.3. Tính xác suất khi rút thẻ, chọn số

> rút một thẻ ghi số, chọn một số trong một dãy số.

##PP
Bước 1: Đếm số thẻ (số) có thể được chọn.
Bước 2: Liệt kê các số thoả mãn biến cố rồi đếm.
Bước 3: Lập tỉ số và rút gọn.

##VD
@nguồn 3185
Có $10$ tấm thẻ được đánh số từ $1$ đến $10$. Rút ngẫu nhiên một tấm thẻ từ $10$ tấm trên và kiểm tra xem số ghi trên thẻ đó là bao nhiêu. Tính xác suất của biến cố:
a) $A$: "Trên thẻ rút ra có ghi số chẵn".
b) $B$: "Trên thẻ rút ra có ghi số nguyên tố".
Bài giải:
Có $10$ kết quả có thể, đồng khả năng là $1;2;3;\ldots;10$.
a) Có $5$ kết quả thuận lợi cho $A$ là $2;4;6;8;10$.
Xác suất của biến cố $A$ là $\dfrac{5}{10}=\dfrac{1}{2}$.
b) Có $4$ kết quả thuận lợi cho $B$ là $2;3;5;7$.
Xác suất của biến cố $B$ là $\dfrac{4}{10}=\dfrac{2}{5}$.

##VD
@nguồn 5739
Một chiếc hộp có $20$ chiếc thẻ cùng loại, mỗi thẻ được ghi một số trong các số $1$; $2$; $3$; $4$; $\dots$; $19$; $20$. Hai thẻ khác nhau thì ghi hai số khác nhau. Rút ngẫu nhiên một chiếc thẻ trong hộp.
Xét biến cố: “Số xuất hiện trên thẻ được rút ra là số chia cho $2$ và $3$ đều có số dư là $1$”. Tính xác suất của biến cố đó.
Bài giải:
Có $20$ kết quả có thể, đồng khả năng.
Các số từ $1$ đến $20$ chia cho $2$ và $3$ đều dư $1$ là $1;7;13;19$.
Có $4$ kết quả thuận lợi.
Vậy xác suất của biến cố là $\dfrac{4}{20}=\dfrac{1}{5}$.

#### 3.3.4. Tính xác suất khi lấy một vật, chọn một người theo nhóm

> lấy một viên bi, một chiếc bút trong hộp nhiều màu; chọn một bạn trong nhóm nam, nữ.

##PP
Bước 1: Cộng hết các nhóm để có số kết quả có thể.
Bước 2: Đếm số vật (người) thuộc nhóm đề hỏi. Hỏi "xanh hoặc đen" thì cộng hai nhóm.
Bước 3: Lập tỉ số và rút gọn.

##VD
@nguồn 3078
Một hộp chứa $3$ viên bi màu đỏ và $6$ viên bi màu xanh có kích thước và khối lượng như nhau. Lấy ra ngẫu nhiên $1$ viên bi từ hộp. Tính xác suất để:
a) Viên bi lấy ra có màu xanh.
b) Viên bi lấy ra có màu đỏ.
Bài giải:
Trong hộp có $3+6=9$ viên bi nên có $9$ kết quả có thể, đồng khả năng.
a) Có $6$ viên bi màu xanh nên xác suất là $\dfrac{6}{9}=\dfrac{2}{3}$.
b) Có $3$ viên bi màu đỏ nên xác suất là $\dfrac{3}{9}=\dfrac{1}{3}$.

##VD
@nguồn 4434
Một hộp bút có $10$ chiếc bút gồm $5$ chiếc màu xanh, $3$ chiếc màu đen, $2$ chiếc màu đỏ. Lấy ra ngẫu nhiên $1$ chiếc bút từ hộp. Tính xác suất của các biến cố:
a. $A$: "Chiếc bút lấy ra có màu đỏ".
b. $B$: "Chiếc bút lấy ra có màu xanh hoặc đen".
Bài giải:
Có $10$ kết quả có thể, đồng khả năng.
a) Có $2$ chiếc bút màu đỏ nên xác suất của biến cố $A$ là $\dfrac{2}{10}=\dfrac{1}{5}$.
b) Số bút màu xanh hoặc đen là $5+3=8$ (chiếc).
Xác suất của biến cố $B$ là $\dfrac{8}{10}=\dfrac{4}{5}$.

#### 3.3.5. Tính xác suất từ bảng thống kê, biểu đồ

> số lượng từng nhóm cho trong bảng hoặc biểu đồ; chọn ngẫu nhiên một người, một vật.

##PP
Bước 1: Đọc số lượng của từng nhóm trong bảng hoặc biểu đồ.
Bước 2: Cộng lại để có số kết quả có thể.
Bước 3: Lấy số lượng của nhóm đề hỏi chia cho tổng.

##VD
@nguồn 2687
Bảng thống kê sau thể hiện số bút màu có trong một chiếc ngăn kéo (bút màu xanh: $8$; bút màu đỏ: $7$; bút màu hồng: $10$; bút màu tím: $15$). Chọn ngẫu nhiên một chiếc bút từ trong ngăn kéo và gọi $B$ là biến cố "Bút được chọn là bút màu tím". Xác suất của biến cố $B$ là:
A. $0,375$
B. $0,3$
C. $0,2$
D. $0,25$
Bài giải:
Tổng số bút là $8+7+10+15=40$ (chiếc).
Có $15$ chiếc bút màu tím nên xác suất của biến cố $B$ là $\dfrac{15}{40}=0,375$.
Chọn A.

#### 3.3.6. Tính xác suất với tập số lớn, phải đếm bằng quy luật

> chọn một số trong hàng trăm, hàng nghìn số; không liệt kê hết được.

##PP
Bước 1: Đếm số kết quả có thể, chú ý có số $0$ hay không.
Bước 2: Tìm quy luật của các số thuận lợi, ví dụ chia hết cho nhiều số thì chia hết cho BCNN.
Bước 3: Đếm: (số cuối − số đầu) : khoảng cách + 1.
Bước 4: Lập tỉ số và rút gọn.

##VD
@nguồn 3148
Viết ngẫu nhiên một số tự nhiên không vượt quá $2025$. Tính xác suất của biến cố: "Số được viết ra là số chia hết cho cả $12$; $15$ và $36$".
Bài giải:
Các số tự nhiên không vượt quá $2025$ là $0;1;2;\ldots;2025$, có $2026$ số.
Do đó có $2026$ kết quả có thể, đồng khả năng.
BCNN của $12$; $15$; $36$ là $180$.
Các số chia hết cho cả $12$; $15$ và $36$ là $0;180;360;\ldots;1980$.
Số các số đó là $(1980-0):180+1=12$.
Vậy xác suất của biến cố là $\dfrac{12}{2026}=\dfrac{6}{1013}$.

#### 3.3.7. Tính xác suất còn lại khi biết các xác suất khác

> đề cho xác suất thắng, thua, hoà (hoặc xác suất từng màu), hỏi khả năng còn lại.

##PP
Bước 1: Liệt kê hết các khả năng, tổng các xác suất bằng $1$ (hay $100\%$).
Bước 2: Lấy $1$ trừ các xác suất đã biết, hoặc đổi sang đội kia: đội này thua là đội kia thắng.
Bước 3: So sánh, trả lời.

##VD
@nguồn 3357
Các bạn trong hai lớp dự đoán kết quả trận thi đấu kéo co của hai lớp $7A$ và $7B$ như sau: xác suất thắng của đội $A$ là $65\%$, xác suất thua của đội $A$ là $30\%$ và xác suất hoà là $5\%$. Theo dự đoán trên, đội nào có khả năng thắng cao hơn?
Bài giải:
Xác suất thắng của đội $A$ là $65\%$.
Đội $A$ thua tức là đội $B$ thắng nên xác suất thắng của đội $B$ là $30\%$.
Vì $65\%>30\%$ nên đội $A$ có khả năng thắng cao hơn.

### 3.4. Xác suất khi thực hiện hai lần hoặc chọn hai đối tượng (nâng cao)

##TC Đếm số kết quả có thể
Gieo hai xúc xắc (hoặc gieo hai lần) :: $6.6=36$ kết quả, viết thành cặp $(a;b)$
Lấy cùng lúc hai vật trong $n$ vật :: $\dfrac{n.(n-1)}{2}$ cách lấy
Xác suất thực nghiệm :: $\dfrac{\text{số lần xảy ra}}{\text{tổng số lần thử}}$

#### 3.4.1. Gieo hai xúc xắc (hoặc gieo hai lần): tổng, tích, hiệu số chấm

> đề hỏi xác suất về tổng, tích, hiệu số chấm của hai lần gieo.

##PP
Bước 1: Có $6.6=36$ kết quả có thể, đồng khả năng.
Bước 2: Liệt kê các cặp $(a;b)$ thoả mãn. Nhiều quá thì đếm các cặp không thoả mãn rồi lấy $36$ trừ đi.
Bước 3: Lập tỉ số và rút gọn.

##CY
$(4;1)$ và $(1;4)$ là hai kết quả khác nhau.

##VD
@nguồn 2313
Bình và Minh mỗi người gieo một con xúc xắc cân đối và đồng chất loại $6$ mặt. Tìm xác suất để số chấm xuất hiện trên mặt con xúc xắc của Bình hơn của Minh đúng $3$ chấm.
Bài giải:
Mỗi con xúc xắc có $6$ kết quả nên có $6.6=36$ kết quả có thể, đồng khả năng.
Viết số chấm của Bình trước, của Minh sau, các kết quả thuận lợi là $(4;1)$; $(5;2)$; $(6;3)$.
Có $3$ kết quả thuận lợi.
Vậy xác suất cần tìm là $\dfrac{3}{36}=\dfrac{1}{12}$.

##VD
@nguồn nt-gk24-Bài7b
Gieo $2$ lần một con xúc xắc cân đối đồng chất. Tính xác suất của biến cố B: “tích $2$ lần gieo được kết quả là số chẵn”.
Bài giải:
Có $6.6=36$ kết quả có thể, đồng khả năng.
Tích là số lẻ khi cả hai lần gieo đều được số lẻ ($1$; $3$; $5$), có $3.3=9$ kết quả.
Số kết quả có tích là số chẵn là $36-9=27$.
Vậy xác suất của biến cố B là $\dfrac{27}{36}=\dfrac{3}{4}$.

#### 3.4.2. Rút, chọn đồng thời hai đối tượng

> chọn cùng lúc hai bạn, hai thẻ, hai viên bi.

##PP
Bước 1: Đếm số cách chọn hai đối tượng trong $n$ đối tượng: $\dfrac{n.(n-1)}{2}$.
Bước 2: Đếm số cách chọn thoả mãn (liệt kê, hoặc dùng công thức trên cho nhóm nhỏ).
Bước 3: Lập tỉ số và rút gọn.

##VD
@nguồn 2641
Trong một buổi liên hoan của lớp, có $7$ học sinh tham gia trò chơi bốc thăm nhận quà, gồm $4$ bạn nữ và $3$ bạn nam. Ban tổ chức sẽ chọn ngẫu nhiên hai bạn trong số đó để lên sân khấu nhận phần quà đặc biệt. Tính xác suất của biến cố "hai bạn được chọn đều là nữ".
Bài giải:
Mỗi bạn trong $7$ bạn ghép với $6$ bạn còn lại, mỗi cặp được tính hai lần nên số cách chọn hai bạn là $\dfrac{7.6}{2}=21$.
Các cách chọn này đồng khả năng.
Tương tự, số cách chọn hai bạn nữ trong $4$ bạn nữ là $\dfrac{4.3}{2}=6$.
Vậy xác suất của biến cố là $\dfrac{6}{21}=\dfrac{2}{7}$.

##VD
@nguồn nt-gk24-Bài5e
Trong hộp có sáu thanh gỗ được gắn số từ $1$ đến $6$. Lấy ra ngẫu nhiên đồng thời hai thanh gỗ từ hộp trên. Tính xác suất của biến cố E: “Tích các số gắn trên hai thanh gỗ bằng $4$”.
Bài giải:
Số cách lấy hai thanh gỗ trong sáu thanh là $\dfrac{6.5}{2}=15$, các cách lấy đồng khả năng.
Hai số khác nhau từ $1$ đến $6$ có tích bằng $4$ chỉ có $1$ và $4$.
Có $1$ kết quả thuận lợi.
Vậy xác suất của biến cố E là $\dfrac{1}{15}$.

#### 3.4.3. Xác suất thực nghiệm từ số lần thử

> đề cho số lần gieo (tung, bắn) và số lần xảy ra, hỏi xác suất thực nghiệm.

##PP
Bước 1: Tìm tổng số lần thử và số lần biến cố xảy ra.
Bước 2: Lấy số lần xảy ra chia cho tổng số lần thử.

##VD
@nguồn 3108
Sau khi gieo một con xúc xắc $10$ lần liên tiếp thì thấy mặt $4$ chấm xuất hiện $3$ lần. Khi đó xác suất xuất hiện mặt $4$ chấm là:
A. $\dfrac{4}{10}$
B. $\dfrac{3}{10}$
C. $\dfrac{7}{10}$
D. $\dfrac{3}{14}$
Bài giải:
Gieo $10$ lần, mặt $4$ chấm xuất hiện $3$ lần nên xác suất thực nghiệm là $\dfrac{3}{10}$.
Chọn B.
