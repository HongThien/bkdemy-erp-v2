# PHẦN 3. TẦN SỐ, TẦN SỐ TƯƠNG ĐỐI

## Bảng tần số - Biểu đồ tần số

### Bảng tần số - Biểu đồ tần số

##TC Tần số, tần số tương đối
Tần số $m$ :: số lần giá trị đó xuất hiện
Cỡ mẫu $N$ :: tổng tất cả các tần số
Tần số tương đối $f$ :: $f=\dfrac{m}{N}\cdot100\%$
Tổng các tần số tương đối :: $100\%$

#### NDB03701

> đề cho một dãy số liệu chưa sắp xếp, yêu cầu lập bảng.

##PP
Bước 1: Liệt kê các giá trị khác nhau theo thứ tự tăng dần.
Bước 2: Đếm tần số từng giá trị, cộng lại phải bằng cỡ mẫu $N$.
Bước 3: Tần số tương đối bằng tần số chia $N$ rồi nhân $100\%$.

##VD
@nguồn T1090000003500
Điểm bài kiểm tra môn toán học kì I của $32$ học sinh lớp $9$ được ghi trong bảng sau:
$7$; $4$; $4$; $6$; $6$; $4$; $6$; $8$
$8$; $7$; $2$; $6$; $4$; $8$; $5$; $6$
$9$; $8$; $4$; $7$; $9$; $5$; $5$; $5$
$7$; $2$; $7$; $6$; $7$; $8$; $6$; $10$
Lập bảng tần số.
Bài giải:
Các giá trị khác nhau là $2$; $4$; $5$; $6$; $7$; $8$; $9$; $10$.
Bảng tần số:
$\def\arraystretch{1.35}\begin{array}{|l|c|c|c|c|c|c|c|c|c|}\hline \text{Điểm} & 2 & 4 & 5 & 6 & 7 & 8 & 9 & 10 & \text{Cộng} \\ \hline \text{Tần số} & 2 & 5 & 4 & 7 & 6 & 5 & 2 & 1 & N=32 \\ \hline\end{array}$

##VD
@nguồn T1090000003501
Điểm bài kiểm tra môn toán học kì I của $32$ học sinh lớp $9$ được ghi trong bảng sau:
$7$; $4$; $4$; $6$; $6$; $4$; $6$; $8$
$8$; $7$; $2$; $6$; $4$; $8$; $5$; $6$
$9$; $8$; $4$; $7$; $9$; $5$; $5$; $5$
$7$; $2$; $7$; $6$; $7$; $8$; $6$; $10$
Tìm tần số tương đối của điểm $8$; điểm $9$ (làm tròn kết quả đến chữ số thập phân thứ $2$).
Bài giải:
Điểm $8$ xuất hiện $5$ lần, điểm $9$ xuất hiện $2$ lần, cỡ mẫu $N=32$.
Tần số tương đối của điểm $8$ là $\dfrac{5}{32}\cdot100\%\approx15{,}63\%$.
Tần số tương đối của điểm $9$ là $\dfrac{2}{32}\cdot100\%=6{,}25\%$.
Vậy tần số tương đối của điểm $8$ và điểm $9$ lần lượt là $15{,}63\%$ và $6{,}25\%$.

#### NDB03702

> đề cho sẵn bảng tần số, hỏi số lượng hoặc tỉ lệ phần trăm của một hay nhiều giá trị.

##PP
Bước 1: Cộng các tần số để có $N$ (nếu đề chưa cho).
Bước 2: Chọn đúng các cột đề hỏi: "ít nhất", "trở lên" thì cộng nhiều cột.
Bước 3: Chia cho $N$ để ra tỉ lệ, so sánh hai nhóm khác số người thì so tỉ lệ.

##VD
@nguồn T1090000003621
Thống kê điểm kiểm tra khảo sát môn Toán của $40$ học sinh lớp $9A$ được cho trong bảng sau:
$\def\arraystretch{1.35}\begin{array}{|l|c|c|c|c|}\hline \text{Điểm} & 7 & 8 & 9 & 10 \\ \hline \text{Số học sinh} & 6 & 14 & 16 & 4 \\ \hline\end{array}$
a) Tìm tần số của điểm $7$.
b) Tính tần số tương đối của điểm $10$.
Bài giải:
a) Tần số của điểm $7$ là $6$.
b) Điểm $10$ có tần số $4$, cỡ mẫu $N=40$.
Vậy tần số tương đối của điểm $10$ là $\dfrac{4}{40}\cdot100\%=10\%$.

##VD
@nguồn T1090000002670
Tại một trại hè thanh thiếu niên quốc tế, người ta tìm hiểu xem mỗi đại biểu tham dự có thể sử dụng được bao nhiêu ngoại ngữ. Kết quả được như bảng sau:
$\begin{array}{|c|c|c|c|c|c|}\hline \text{Số ngoại ngữ} & 1 & 2 & 3 & 4 & \ge5 \\ \hline \text{Số đại biểu} & 84 & 64 & 24 & 16 & 12 \\ \hline\end{array}$
a) Tính tỉ lệ phần trăm đại biểu sử dụng được ít nhất $2$ ngoại ngữ.
b) Tại trại hè thanh thiếu niên quốc tế tổ chức $1$ năm trước đó, có $54$ trong tổng số $220$ đại biểu tham dự có thể sử dụng được từ $3$ ngoại ngữ trở lên. Có ý kiến cho rằng "Tỉ lệ đại biểu sử dụng được $3$ ngoại ngữ trở lên có tăng giữa hai năm đó". Ý kiến đó đúng hay sai? Giải thích.
Bài giải:
a) Số đại biểu tham dự là $84+64+24+16+12=200$.
Số đại biểu sử dụng được ít nhất $2$ ngoại ngữ là $200-84=116$.
Vậy tỉ lệ đại biểu sử dụng được ít nhất $2$ ngoại ngữ là $\dfrac{116}{200}\cdot100\%=58\%$.
b) Năm nay, số đại biểu sử dụng được từ $3$ ngoại ngữ trở lên là $24+16+12=52$.
Tỉ lệ năm nay là $\dfrac{52}{200}\cdot100\%=26\%$.
Tỉ lệ năm trước là $\dfrac{54}{220}\cdot100\%\approx24{,}5\%$.
Vì $26\%>24{,}5\%$ nên ý kiến đó đúng.

#### NDB03703

> đề có biểu đồ cột, đoạn thẳng, hình quạt tròn, hoặc yêu cầu vẽ biểu đồ từ bảng.

##PP
Bước 1: Đọc biểu đồ: trục ngang ghi giá trị, chiều cao cột ghi tần số (hoặc tần số tương đối).
Bước 2: Vẽ biểu đồ cột: các cột rộng bằng nhau, cách đều, chiều cao bằng số liệu.
Bước 3: Vẽ hình quạt tròn: giá trị có tần số tương đối $f$ ứng với góc $360^\circ\cdot f$.

##CY Đừng nhầm hai câu hỏi
"Giá trị lớn nhất" đọc ở trục ngang.
"Giá trị xuất hiện nhiều nhất" tìm cột cao nhất.

##VD
@nguồn T1090000003502
Một xưởng sản xuất đá giải khát đã thống kê số tạ đá bán được trong tháng $6$ bằng biểu đồ sau:
[[BĐ:da]]
Số tạ đá bán được nhiều nhất là bao nhiêu? Ít nhất là bao nhiêu?
Bài giải:
Số tạ đá bán được trong một ngày ghi ở trục ngang.
Vậy số tạ đá bán được nhiều nhất là $25$ tạ, ít nhất là $15$ tạ.

##VD
@nguồn T1090000002616
Bạn Vũ điều tra thời gian tự học ở nhà của một số học sinh lớp 9 và trình bày kết quả trong bảng thống kê sau:
$\begin{array}{|c|c|c|c|c|c|c|}\hline \text{Thời gian (phút)} & 60 & 90 & 120 & 150 & 180 & \text{Tổng} \\ \hline \text{Tần số } (n) & 2 & 7 & 16 & 5 & 2 & N=32 \\ \hline\end{array}$
a) Tính tần số tương đối của các dữ liệu trong bảng trên.
b) Lập bảng tần số tương đối ứng với bảng số liệu đã cho.
c) Vẽ biểu đồ tần số tương đối ở dạng biểu đồ cột biểu diễn dữ liệu trong bảng lập ở câu b.
Bài giải:
a) Tần số tương đối của các giá trị $60$; $90$; $120$; $150$; $180$ lần lượt là:
$\dfrac{2}{32}\cdot100\%=6{,}25\%$
$\dfrac{7}{32}\cdot100\%=21{,}875\%$
$\dfrac{16}{32}\cdot100\%=50\%$
$\dfrac{5}{32}\cdot100\%=15{,}625\%$
$\dfrac{2}{32}\cdot100\%=6{,}25\%$
b) Bảng tần số tương đối:
$\def\arraystretch{1.35}\begin{array}{|l|c|c|c|c|c|}\hline \text{Thời gian (phút)} & 60 & 90 & 120 & 150 & 180 \\ \hline \text{Tần số tương đối} & 6{,}25\% & 21{,}875\% & 50\% & 15{,}625\% & 6{,}25\% \\ \hline\end{array}$
c) Biểu đồ tần số tương đối dạng cột:
[[BĐ:tu-hoc]]

##VD
@nguồn T1090000002481
Đánh giá kết quả học tập trong Học kì I của học sinh lớp 8A ở một trường trung học cơ sở được thống kê trong bảng dưới đây:
$\begin{array}{|c|c|c|c|c|}\hline \text{Mức} & \text{Tốt} & \text{Khá} & \text{Đạt} & \text{Chưa đạt} \\ \hline \text{Số học sinh} & 16 & 11 & 10 & 3 \\ \hline\end{array}$
1) Lập bảng tần số tương đối của mẫu số liệu thống kê trên.
2) Vẽ biểu đồ hình quạt tròn biểu diễn các số liệu thống kê đó.
3) Trong buổi sơ kết cuối Học kì I, giáo viên chủ nhiệm lớp 8A thông báo: Tỉ lệ học sinh đạt kết quả học tập Học kì I được đánh giá ở mức Tốt và Khá so với cả lớp là trên $67\%$. Thông báo đó của giáo viên chủ nhiệm có đúng không?
Bài giải:
1) Số học sinh của lớp là $16+11+10+3=40$.
$\def\arraystretch{1.35}\begin{array}{|l|c|c|c|c|}\hline \text{Mức} & \text{Tốt} & \text{Khá} & \text{Đạt} & \text{Chưa đạt} \\ \hline \text{Tần số tương đối} & 40\% & 27{,}5\% & 25\% & 7{,}5\% \\ \hline\end{array}$
2) Số đo góc ở tâm của từng hình quạt:
Tốt: $360^\circ\cdot40\%=144^\circ$
Khá: $360^\circ\cdot27{,}5\%=99^\circ$
Đạt: $360^\circ\cdot25\%=90^\circ$
Chưa đạt: $360^\circ\cdot7{,}5\%=27^\circ$
[[BĐ:ket-qua]]
3) Tỉ lệ học sinh đạt mức Tốt và Khá là $40\%+27{,}5\%=67{,}5\%$.
Vì $67{,}5\%>67\%$ nên thông báo của giáo viên chủ nhiệm đúng.

## Tần số ghép nhóm

### Bảng và biểu đồ tần số ghép nhóm

##TC Tần số ghép nhóm
Nhóm $[a;b)$ :: gồm các giá trị $x$ thoả mãn $a\le x<b$
Tần số của nhóm :: số giá trị thuộc nhóm đó
Giá trị đại diện của nhóm :: $\dfrac{a+b}{2}$

#### NDB03704

> đề cho dãy số liệu và yêu cầu ghép thành các nhóm.

##PP
Bước 1: Viết các nhóm $[a;b)$ liền nhau, độ dài bằng nhau, đủ chứa mọi số liệu.
Bước 2: Đếm số giá trị của từng nhóm. Giá trị bằng $b$ thì tính vào nhóm sau.
Bước 3: Cộng lại để kiểm tra $N$, rồi tính tần số tương đối.

##VD
@nguồn T1090000003900
Mẫu số liệu dưới đây ghi lại số người trong mỗi hộ gia đình (đơn vị: người) của $20$ hộ gia đình trong một cụm dân cư của xã Tích Lộc.
$\def\arraystretch{1.35}\begin{array}{|c|c|c|c|c|c|c|c|c|c|}\hline 3 & 2 & 2 & 4 & 5 & 5 & 6 & 7 & 3 & 4 \\ \hline 4 & 4 & 5 & 4 & 6 & 6 & 7 & 3 & 4 & 5 \\ \hline\end{array}$
a) Dựa vào mẫu số liệu trên, em hãy tìm tần số của nhóm $[2;4)$.
b) Tính xem số hộ gia đình có ít hơn $4$ người bằng bao nhiêu phần trăm so với tổng số hộ gia đình trong mẫu số liệu trên.
Bài giải:
a) Các giá trị thuộc nhóm $[2;4)$ là $2$ và $3$.
Giá trị $2$ xuất hiện $2$ lần, giá trị $3$ xuất hiện $3$ lần.
Vậy tần số của nhóm $[2;4)$ là $2+3=5$.
b) Số hộ có ít hơn $4$ người là $5$ hộ.
Vậy tỉ lệ là $\dfrac{5}{20}\cdot100\%=25\%$.

##VD
@nguồn T1090000004274
Bạn Minh ghi lại thời gian học mỗi ngày (đơn vị: giờ) trong suốt $20$ ngày như sau:
$\def\arraystretch{1.35}\begin{array}{|c|c|c|c|c|c|c|c|c|c|}\hline 2{,}3 & 3{,}2 & 1{,}5 & 2{,}8 & 1{,}2 & 2{,}6 & 4{,}7 & 3{,}1 & 4{,}3 & 2{,}9 \\ \hline 3{,}7 & 2{,}3 & 3{,}5 & 4{,}9 & 0{,}4 & 0{,}6 & 1{,}5 & 4{,}6 & 1{,}7 & 3{,}4 \\ \hline\end{array}$
Hãy chia bảng số liệu thành $5$ nhóm, lập bảng tần số ghép nhóm và bảng tần số tương đối ghép nhóm cho dữ liệu về thời gian học của bạn Minh.
Bài giải:
Số liệu nhỏ nhất là $0{,}4$ và lớn nhất là $4{,}9$ nên chia thành $5$ nhóm $[0;1)$; $[1;2)$; $[2;3)$; $[3;4)$; $[4;5)$.
$\def\arraystretch{1.35}\begin{array}{|l|c|c|c|c|c|c|}\hline \text{Thời gian (giờ)} & [0;1) & [1;2) & [2;3) & [3;4) & [4;5) & \text{Cộng} \\ \hline \text{Tần số} & 2 & 4 & 5 & 5 & 4 & N=20 \\ \hline \text{Tần số tương đối} & 10\% & 20\% & 25\% & 25\% & 20\% & 100\% \\ \hline\end{array}$

#### NDB03705

> đề cho sẵn bảng tần số ghép nhóm, hỏi tần số, tần số tương đối, số phần tử dưới hoặc trên một mốc.

##PP
Bước 1: Tìm nhóm ứng với câu hỏi. "Dưới $b$" thì cộng các nhóm đứng trước mốc $b$.
Bước 2: Cộng các tần số để có $N$.
Bước 3: Tính tần số tương đối nếu đề hỏi phần trăm.

##VD
@nguồn T1090000003956
Khi đo chiều cao (đơn vị: cm) của $40$ học sinh lớp $7A$ tại một trường THCS người ta thu được bảng tần số ghép nhóm như sau:
$\def\arraystretch{1.35}\begin{array}{|l|c|c|c|c|}\hline \text{Chiều cao (cm)} & [150;155) & [155;160) & [160;165) & [165;170) \\ \hline \text{Số học sinh} & 5 & 12 & 15 & 8 \\ \hline\end{array}$
Số học sinh có chiều cao dưới $160$ cm là
A. $15$
B. $17$
C. $23$
D. $32$
Bài giải:
Chiều cao dưới $160$ cm gồm hai nhóm $[150;155)$ và $[155;160)$.
Số học sinh là $5+12=17$.
Chọn B.

##VD
@nguồn T1090000003553
Cho bảng tần số ghép nhóm sau về tuổi thọ của một số ong mật cái như sau:
$\def\arraystretch{1.35}\begin{array}{|l|c|c|c|}\hline \text{Tuổi thọ (ngày)} & [30;40) & [40;50) & [50;60) \\ \hline \text{Tần số} & 14 & 24 & 22 \\ \hline\end{array}$
Tìm tần số ghép nhóm và tần số tương đối ghép nhóm của nhóm $[40;50)$.
Bài giải:
Tần số của nhóm $[40;50)$ là $24$.
Cỡ mẫu là $N=14+24+22=60$.
Tần số tương đối của nhóm $[40;50)$ là $\dfrac{24}{60}\cdot100\%=40\%$.
Vậy nhóm $[40;50)$ có tần số $24$ và tần số tương đối $40\%$.

#### NDB03706

> đề có biểu đồ với trục ngang ghi các nhóm $[a;b)$, hoặc yêu cầu vẽ biểu đồ từ bảng ghép nhóm.

##PP
Bước 1: Biểu đồ cột: mỗi nhóm một cột, các cột liền nhau, chiều cao bằng tần số (tần số tương đối).
Bước 2: Biểu đồ đoạn thẳng: lấy giá trị đại diện của từng nhóm, chấm điểm rồi nối lại.
Bước 3: Đọc biểu đồ: chép chiều cao từng cột vào bảng rồi mới tính.

##VD
@nguồn T1090000003585
Sau khi điều tra về chiều cao (đơn vị: $cm$) của toàn bộ các học sinh lớp $9A$, người ta có được biểu đồ tần số ghép nhóm dưới đây:
[[BĐ:chieu-cao]]
a) Lập bảng tần số ghép nhóm từ biểu đồ trên. Hỏi lớp $9A$ có bao nhiêu học sinh?
b) Tính tần số tương đối ghép nhóm của nhóm $[160;170)$.
Bài giải:
a) Bảng tần số ghép nhóm:
$\def\arraystretch{1.35}\begin{array}{|l|c|c|c|c|c|}\hline \text{Chiều cao (cm)} & [140;150) & [150;160) & [160;170) & [170;180) & \text{Cộng} \\ \hline \text{Tần số} & 10 & 15 & 20 & 5 & N=50 \\ \hline\end{array}$
Vậy lớp $9A$ có $50$ học sinh.
b) Tần số tương đối của nhóm $[160;170)$ là $\dfrac{20}{50}\cdot100\%=40\%$.

##VD
@nguồn dc10.59
Xét mẫu số liệu ghép nhóm có bảng tần số ghép nhóm sau đây:
$\def\arraystretch{1.35}\begin{array}{|c|c|c|c|c|c|}\hline \text{Nhóm} & [10;15) & [15;20) & [20;25) & [25;30) & [30;35) \\ \hline \text{Tần số} & 4 & 12 & 7 & 8 & 9 \\ \hline\end{array}$
a) Lập bảng tần số tương đối ghép nhóm của mẫu số liệu ghép nhóm đó.
b) Vẽ biểu đồ tần số tương đối ghép nhóm dạng cột.
Bài giải:
a) Cỡ mẫu là $N=4+12+7+8+9=40$.
$\def\arraystretch{1.35}\begin{array}{|l|c|c|c|c|c|}\hline \text{Nhóm} & [10;15) & [15;20) & [20;25) & [25;30) & [30;35) \\ \hline \text{Tần số tương đối} & 10\% & 30\% & 17{,}5\% & 20\% & 22{,}5\% \\ \hline\end{array}$
b) Biểu đồ tần số tương đối ghép nhóm dạng cột:
[[BĐ:nhom-cot]]

##VD
@nguồn dc10.60
Cho bảng tần số tương đối ghép nhóm sau về tuổi thọ của một bóng đèn.
$\def\arraystretch{1.35}\begin{array}{|c|c|c|c|c|c|}\hline \text{Tuổi thọ (năm)} & [1;1{,}5) & [1{,}5;2) & [2;2{,}5) & [2{,}5;3) & [3;3{,}5) \\ \hline \text{Tần số tương đối} & 15\% & 20\% & 30\% & 25\% & 10\% \\ \hline\end{array}$
Vẽ biểu đồ tần số tương đối ghép nhóm dạng đoạn thẳng cho bảng thống kê trên.
Bài giải:
Giá trị đại diện của các nhóm lần lượt là $1{,}25$; $1{,}75$; $2{,}25$; $2{,}75$; $3{,}25$.
Chấm các điểm có hoành độ là giá trị đại diện, tung độ là tần số tương đối rồi nối lại:
[[BĐ:bong-den]]

#### tim-tong-so

> đề cho tần số tương đối của các nhóm và số phần tử thật của một nhóm, hỏi tổng số hoặc số phần tử nhóm khác.

##PP
Bước 1: Nhóm đã biết số phần tử $m$ và tần số tương đối $f$ thì $N=m:f$.
Bước 2: Số phần tử nhóm khác bằng $N$ nhân tần số tương đối của nhóm đó.

##VD
@nguồn T1090000003614
Cho biểu đồ biểu diễn tỉ lệ đại biểu tham dự một hội nghị theo độ tuổi. Biết rằng có $54$ đại biểu có độ tuổi từ $25$ đến dưới $35$ tuổi.
[[BĐ:do-tuoi]]
a) Có bao nhiêu đại biểu tham dự hội nghị?
b) Lập bảng tần số ghép nhóm tương ứng.
Bài giải:
a) Nhóm $[25;35)$ có $54$ đại biểu, chiếm $33{,}75\%$.
Số đại biểu tham dự hội nghị là $54:33{,}75\%=160$.
Vậy có $160$ đại biểu tham dự hội nghị.
b) Tần số của các nhóm còn lại:
$160\cdot28{,}75\%=46$
$160\cdot26{,}25\%=42$
$160\cdot11{,}25\%=18$
$\def\arraystretch{1.35}\begin{array}{|l|c|c|c|c|c|}\hline \text{Độ tuổi} & [25;35) & [35;45) & [45;55) & [55;65) & \text{Cộng} \\ \hline \text{Tần số} & 54 & 46 & 42 & 18 & N=160 \\ \hline\end{array}$

##VD
@nguồn ks16836.3
Điểm khảo sát môn Toán của toàn bộ học sinh khối 9 được thống kê trong bảng tần số tương đối ghép nhóm sau:
$\def\arraystretch{1.35}\begin{array}{|l|c|c|c|c|c|}\hline \text{Nhóm} & [0;2) & [2;4) & [4;6) & [6;8) & [8;10) \\ \hline \text{Tần số tương đối} & 2\% & 10\% & 24\% & ? & 28\% \\ \hline\end{array}$
a) Tìm tần số tương đối của nhóm $[6;8)$.
b) Biết số học sinh trong nhóm $[2;4)$ là 5 em. Tính số học sinh lớp 9 đạt điểm giỏi (Điểm từ 8 trở lên được tính đạt điểm giỏi).
Bài giải:
a) Tổng các tần số tương đối bằng $100\%$.
Tần số tương đối của nhóm $[6;8)$ là $100\%-2\%-10\%-24\%-28\%=36\%$.
b) Nhóm $[2;4)$ có $5$ em, chiếm $10\%$ nên khối 9 có $5:10\%=50$ (học sinh).
Số học sinh đạt điểm giỏi là $50\cdot28\%=14$ (học sinh).
Vậy có $14$ học sinh đạt điểm giỏi.
