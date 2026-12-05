# PHẦN 5. ĐẠI SỐ NÂNG CAO — CÁC MÔ HÌNH TOÁN THỰC TẾ

### 5.0. Cách làm chung cho mọi bài tối ưu

##PP
Chọn ẩn (số lần tăng / giảm, số máy, kích thước…), ghi điều kiện.
Lập biểu thức cần tìm lớn nhất / nhỏ nhất theo ẩn.
Đưa về dạng "hằng số ± (bình phương)" hoặc xét hiệu với giá trị dự đoán để thấy biểu thức luôn $\ge$ hoặc $\le$ một số.
Tìm ẩn để dấu "$=$" xảy ra, đối chiếu điều kiện, trả lời đúng điều đề hỏi.

##CY
Ẩn là số xe, số cây, số máy… thì phải là số tự nhiên: dấu "$=$" rơi vào số lẻ thì chọn số nguyên gần nhất rồi so sánh.

### 5.1. Giảm giá để tăng lượng mua — tìm giá bán cho lợi nhuận lớn nhất

##VD
Giá nhập một máy tính là $18$ triệu đồng, bán ra $22$ triệu đồng thì một năm bán được $500$ chiếc. Cứ giảm giá $200$ nghìn đồng một chiếc thì bán thêm được $50$ chiếc. Hỏi nên bán với giá bao nhiêu để lợi nhuận cao nhất?
Bài giải:
Gọi $x$ là số lần giảm $0{,}2$ triệu đồng: lãi mỗi chiếc $4-0{,}2x$, số máy $500+50x$.
$L=(4-0{,}2x)(500+50x)=2250-10(x-5)^2\le2250$.
Dấu "$=$" khi $x=5$ ⇒ giá bán $22-0{,}2\cdot5=21$ triệu đồng.

### 5.2. Thêm số lượng, mỗi đơn vị lãi ít đi — biến nguyên

##VD
Một hãng taxi có $36$ xe, lợi nhuận trung bình mỗi xe $244$ nghìn đồng một ngày. Cứ thêm $1$ xe thì lợi nhuận mỗi xe giảm $5$ nghìn đồng. Hỏi nên thêm bao nhiêu xe để tổng lợi nhuận lớn nhất?
Bài giải:
Thêm $x$ xe ($x\in\mathbb{N}$): $L=(36+x)(244-5x)=-5x^2+64x+8784$.
Dự đoán $x=6$ cho $L=8988$; xét hiệu $L-8988=-(x-6)(5x-34)$.
$x$ nguyên nên $x\le6$ hoặc $x\ge7$: cả hai trường hợp $(x-6)(5x-34)\ge0$ ⇒ $L\le8988$.
Vậy thêm $6$ xe, lợi nhuận lớn nhất $8988$ nghìn đồng một ngày.

### 5.3. Chi phí lắp đặt tăng theo số máy, chi phí thời gian giảm — tìm số máy

##VD
Cần sản xuất $9000$ quả bóng; mỗi máy làm $40$ quả một giờ, lắp mỗi máy hết $180$ nghìn đồng, trả người giám sát $320$ nghìn đồng một giờ. Dùng bao nhiêu máy thì chi phí thấp nhất?
Bài giải:
$n$ máy chạy hết $\frac{9000}{40n}=\frac{225}{n}$ giờ ⇒ $C=180n+\frac{72000}{n}$.
Xét hiệu $C-7200=\frac{180(n-20)^2}{n}\ge0$ ⇒ $C\ge7200$.
Dấu "$=$" khi $n=20$: dùng $20$ máy, chi phí $7200$ nghìn đồng.

### 5.4. Trồng thêm, mỗi cây cho ít đi — tìm số cây thêm

##VD
Vườn có $50$ cây cam, mỗi cây cho $600$ quả. Cứ trồng thêm $1$ cây thì mỗi cây giảm $10$ quả. Trồng thêm bao nhiêu cây để tổng sản lượng lớn nhất?
Bài giải:
Thêm $x$ cây: $S=(50+x)(600-10x)=30250-10(x-5)^2\le30250$.
Dấu "$=$" khi $x=5$: trồng thêm $5$ cây, được $30250$ quả.

### 5.5. Biết tổng (chiều dài rào, tiền) — tìm diện tích lớn nhất

##TC
Cho tổng, hỏi tích: hai cạnh có tổng (có hệ số) không đổi ⇒ diện tích lớn nhất khi hai phần "cân nhau".

##VD
Rào một mảnh vườn hình chữ nhật dựa vào tường (cạnh sát tường không rào) bằng $84$ m lưới. Tìm kích thước để diện tích lớn nhất.
Bài giải:
Hai cạnh vuông góc tường dài $x$, cạnh song song tường dài $84-2x$.
$S=x(84-2x)=882-2(x-21)^2\le882$.
Dấu "$=$" khi $x=21$: vườn $21$ m $\times$ $42$ m, diện tích $882\ \text{m}^2$.

### 5.6. Biết diện tích — tìm kích thước để chu vi, vật liệu nhỏ nhất

##TC
Cho tích, hỏi tổng: rút một ẩn theo ẩn kia từ tích, rồi xét hiệu với giá trị dự đoán.

##VD
Trang tạp chí có lề trên, dưới $3$ cm, lề trái, phải $2$ cm; phần chữ có diện tích $384\ \text{cm}^2$. Tìm kích thước trang để diện tích trang nhỏ nhất.
Bài giải:
Phần chữ ngang $a$, dọc $b$, $ab=384$ ⇒ trang $(a+4)(b+6)=408+6a+\frac{1536}{a}$.
Xét hiệu: $6a+\frac{1536}{a}-192=\frac{6(a-16)^2}{a}\ge0$ ⇒ diện tích trang $\ge600$.
Dấu "$=$" khi $a=16$, $b=24$: trang $20$ cm $\times$ $30$ cm.

### 5.7. Biết thể tích hình hộp — tìm kích thước tốn ít vật liệu nhất

##VD
Xây bể không nắp, đáy vuông, thể tích $32\ \text{m}^3$. Tìm cạnh đáy và chiều cao để tổng diện tích đáy và bốn mặt xung quanh nhỏ nhất.
Bài giải:
Cạnh đáy $x$, cao $h=\frac{32}{x^2}$ ⇒ $S=x^2+4xh=x^2+\frac{128}{x}$.
Xét hiệu $S-48=\frac{(x-4)^2(x+8)}{x}\ge0$ ⇒ $S\ge48$.
Dấu "$=$" khi $x=4$: cạnh đáy $4$ m, cao $2$ m.

### 5.8. Cắt góc tấm vuông gấp thành hộp — tìm thể tích lớn nhất

##VD
Tấm bìa vuông cạnh $18$ cm, cắt ở bốn góc bốn hình vuông cạnh $x$ rồi gấp thành hộp không nắp. Tìm $x$ để thể tích lớn nhất.
Bài giải:
Hộp có đáy cạnh $18-2x$, cao $x$ ($0<x<9$): $V=x(18-2x)^2=4x(9-x)^2$.
Dự đoán $x=3$: xét hiệu $108-x(9-x)^2=(x-3)^2(12-x)\ge0$ (vì $x<9$) ⇒ $V\le432$.
Cắt $x=3$ cm, thể tích lớn nhất $432\ \text{cm}^3$.

### 5.9. Hình chữ nhật trong góc — tấm vách tựa góc cho diện tích nhỏ nhất

##VD
Hộp kỹ thuật hình chữ nhật $40\ \text{cm}\times30\ \text{cm}$ đặt sát góc tường (cạnh $40$ dọc sàn, $30$ dọc tường). Tấm vách đi qua đỉnh của hộp đối diện góc tường, hai đầu chạm tường và sàn. Tính chiều dài vách để hai khoảng trống hai bên hộp có tổng diện tích nhỏ nhất.
Bài giải:
Phần vách nhô ra trên tường $x$, trên sàn $y$; hai tam giác nhỏ đồng dạng ⇒ $xy=40\cdot30=1200$.
Tổng hai khoảng trống $=15y+20x=15y+\frac{24000}{y}$; xét hiệu $15y+\frac{24000}{y}-1200=\frac{15(y-40)^2}{y}\ge0$.
Dấu "$=$" khi $y=40$, $x=30$ ⇒ vách nối hai điểm cách góc $80$ cm và $60$ cm, dài $\sqrt{80^2+60^2}=100$ cm.

### 5.10. Hình vuông nội tiếp hình vuông — tìm vị trí đỉnh

##VD
Vườn hình vuông $ABCD$ cạnh $8$ m. Lấy $E,F,G,H$ trên $AB,BC,CD,DA$ với $AE=BF=CG=DH$. Bốn tam giác ở góc trồng hoa giá $100$ nghìn đồng/$\text{m}^2$, phần $EFGH$ lát gạch giá $300$ nghìn đồng/$\text{m}^2$. Tìm $AE$ để tổng chi phí nhỏ nhất.
Bài giải:
$AE=x$ ⇒ bốn tam giác có diện tích $2x(8-x)$, phần $EFGH$ còn $64-2x(8-x)$.
Chi phí $T=100\cdot2x(8-x)+300\left[64-2x(8-x)\right]=400(x-4)^2+12800\ge12800$.
Dấu "$=$" khi $x=4$ ($E$ là trung điểm $AB$), chi phí nhỏ nhất $12{,}8$ triệu đồng.

### 5.11. Hai ẩn có điều kiện — tách biểu thức theo các điều kiện

##TC
Có các điều kiện $\le$ (hoặc $\ge$) và biểu thức cần tối ưu đều bậc nhất hai ẩn: viết biểu thức $=$ $a\cdot$(điều kiện 1) $+$ $b\cdot$(điều kiện 2), tìm $a,b$ bằng hệ phương trình, rồi thay giới hạn của từng điều kiện.

##VD
Mỗi kg sản phẩm I cần $2$ kg nguyên liệu, $30$ giờ, lãi $40$ nghìn đồng; mỗi kg sản phẩm II cần $4$ kg nguyên liệu, $15$ giờ, lãi $30$ nghìn đồng. Xưởng có $200$ kg nguyên liệu và $1200$ giờ. Sản xuất mỗi loại bao nhiêu kg để lãi lớn nhất?
Bài giải:
$x$ kg loại I, $y$ kg loại II: $x+2y\le100$ và $2x+y\le80$; lãi $P=40x+30y$.
Tách $40x+30y=\frac{20}{3}(x+2y)+\frac{50}{3}(2x+y)\le\frac{20}{3}\cdot100+\frac{50}{3}\cdot80=2000$.
Dấu "$=$" khi $x+2y=100$, $2x+y=80$ ⇒ $x=20$, $y=40$: lãi lớn nhất $2000$ nghìn đồng.

### 5.12. Hai ẩn nguyên — đưa chi phí về một ẩn rồi xét giá trị nguyên

##VD
Cần thuê xe chở vừa đủ $645$ người: xe $35$ chỗ giá $3{,}5$ triệu đồng, xe $50$ chỗ giá $5{,}2$ triệu đồng. Thuê mỗi loại bao nhiêu xe để chi phí ít nhất?
Bài giải:
$x$ xe $35$ chỗ, $y$ xe $50$ chỗ: $35x+50y=645$, tức là $7x+10y=129$.
Chi phí $3{,}5x+5{,}2y=0{,}1(35x+50y)+0{,}2y=64{,}5+0{,}2y$ ⇒ nhỏ nhất khi $y$ nhỏ nhất.
$y=0$: $7x=129$ không nguyên; $y=1$: $x=17$ ⇒ thuê $17$ xe $35$ chỗ, $1$ xe $50$ chỗ, chi phí $64{,}7$ triệu đồng.
