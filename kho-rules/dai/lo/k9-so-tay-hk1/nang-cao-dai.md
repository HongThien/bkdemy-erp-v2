# PHẦN 5. ĐẠI SỐ NÂNG CAO — CÁC MÔ HÌNH TOÁN THỰC TẾ

### 5.0. Cách làm chung cho mọi bài tối ưu

##PP
Chọn ẩn (số lần tăng / giảm, số máy, kích thước…), ghi điều kiện của ẩn.
Lập biểu thức cần tìm lớn nhất / nhỏ nhất theo ẩn.
Đưa về dạng "hằng số ± (bình phương)", hoặc xét hiệu với giá trị dự đoán, để thấy biểu thức luôn $\ge$ hoặc $\le$ một số.
Tìm ẩn để dấu "$=$" xảy ra, đối chiếu điều kiện, trả lời đúng điều đề hỏi.

##CY
Ẩn là số xe, số cây, số máy… thì phải là số tự nhiên. Dấu "$=$" rơi vào số không nguyên thì chọn số nguyên gần nhất rồi so sánh.

### 5.1. Giảm giá để tăng lượng mua — tìm giá bán cho lợi nhuận lớn nhất

##VD
Giá nhập một máy tính là $18$ triệu đồng, bán ra $22$ triệu đồng thì một năm bán được $500$ chiếc. Cứ giảm giá $200$ nghìn đồng một chiếc thì bán thêm được $50$ chiếc. Hỏi nên bán với giá bao nhiêu để lợi nhuận cao nhất?
Bài giải:
Gọi $x$ là số lần giảm giá, mỗi lần $0{,}2$ triệu đồng ($x\ge0$).
Lãi mỗi chiếc: $22-0{,}2x-18=4-0{,}2x$ (triệu đồng).
Số máy bán được: $500+50x$ (chiếc).
Lợi nhuận: $L=(4-0{,}2x)(500+50x)=-10x^2+100x+2000$.
Hoàn thành bình phương: $L=2250-10(x-5)^2\le2250$.
Dấu "$=$" xảy ra khi $x=5$.
Vậy giá bán là $22-0{,}2\cdot5=21$ triệu đồng.

### 5.2. Thêm số lượng, mỗi đơn vị lãi ít đi — biến nguyên

##VD
Một hãng taxi có $36$ xe, lợi nhuận trung bình mỗi xe $244$ nghìn đồng một ngày. Cứ thêm $1$ xe thì lợi nhuận mỗi xe giảm $5$ nghìn đồng. Hỏi nên thêm bao nhiêu xe để tổng lợi nhuận lớn nhất?
Bài giải:
Gọi $x$ là số xe thêm vào ($x\in\mathbb{N}$).
Số xe: $36+x$; lợi nhuận mỗi xe: $244-5x$ (nghìn đồng).
Tổng lợi nhuận: $L=(36+x)(244-5x)=-5x^2+64x+8784$.
Thử $x=6$ được $L=8988$. Xét hiệu:
$L-8988=-5x^2+64x-204=-(x-6)(5x-34)$.
Vì $x$ nguyên nên $x\le6$ hoặc $x\ge7$:
• $x\le6$: $x-6\le0$ và $5x-34<0$ nên $(x-6)(5x-34)\ge0$.
• $x\ge7$: $x-6>0$ và $5x-34>0$ nên $(x-6)(5x-34)>0$.
Suy ra $L\le8988$, dấu "$=$" khi $x=6$.
Vậy nên thêm $6$ xe, lợi nhuận lớn nhất $8988$ nghìn đồng một ngày.

### 5.3. Chi phí lắp đặt tăng theo số máy, chi phí thời gian giảm — tìm số máy

##VD
Cần sản xuất $9000$ quả bóng; mỗi máy làm $40$ quả một giờ, lắp mỗi máy hết $180$ nghìn đồng, trả người giám sát $320$ nghìn đồng một giờ. Dùng bao nhiêu máy thì chi phí thấp nhất?
Bài giải:
Gọi $n$ là số máy ($n\in\mathbb{N}^*$).
Thời gian sản xuất: $\dfrac{9000}{40n}=\dfrac{225}{n}$ (giờ).
Chi phí lắp máy: $180n$; chi phí giám sát: $320\cdot\dfrac{225}{n}=\dfrac{72000}{n}$ (nghìn đồng).
Tổng chi phí: $C=180n+\dfrac{72000}{n}$.
Xét hiệu: $C-7200=\dfrac{180n^2-7200n+72000}{n}=\dfrac{180(n-20)^2}{n}\ge0$.
Suy ra $C\ge7200$, dấu "$=$" khi $n=20$.
Vậy dùng $20$ máy, chi phí thấp nhất $7200$ nghìn đồng.

### 5.4. Trồng thêm, mỗi cây cho ít đi — tìm số cây thêm

##VD
Vườn có $50$ cây cam, mỗi cây cho $600$ quả. Cứ trồng thêm $1$ cây thì mỗi cây giảm $10$ quả. Trồng thêm bao nhiêu cây để tổng sản lượng lớn nhất?
Bài giải:
Gọi $x$ là số cây trồng thêm ($x\in\mathbb{N}$).
Số cây: $50+x$; số quả mỗi cây: $600-10x$.
Tổng sản lượng: $S=(50+x)(600-10x)=-10x^2+100x+30000$.
Hoàn thành bình phương: $S=30250-10(x-5)^2\le30250$.
Dấu "$=$" xảy ra khi $x=5$.
Vậy trồng thêm $5$ cây, sản lượng lớn nhất $30250$ quả.

### 5.5. Biết tổng (chiều dài rào, tiền) — tìm diện tích lớn nhất

##TC
Cho tổng, hỏi tích: hai cạnh có tổng (có hệ số) không đổi ⇒ diện tích là tam thức bậc hai, hoàn thành bình phương để tìm lớn nhất.

##VD
Rào một mảnh vườn hình chữ nhật dựa vào tường (cạnh sát tường không rào) bằng $84$ m lưới. Tìm kích thước để diện tích lớn nhất.
Bài giải:
Gọi $x$ (m) là độ dài mỗi cạnh vuông góc với tường ($0<x<42$).
Cạnh song song với tường dài $84-2x$ (m).
Diện tích: $S=x(84-2x)=-2x^2+84x$.
Hoàn thành bình phương: $S=882-2(x-21)^2\le882$.
Dấu "$=$" xảy ra khi $x=21$, khi đó cạnh kia dài $84-42=42$ (m).
Vậy vườn có kích thước $21$ m $\times$ $42$ m, diện tích lớn nhất $882\ \text{m}^2$.

### 5.6. Biết diện tích — tìm kích thước để chu vi, vật liệu nhỏ nhất

##TC
Cho tích, hỏi tổng: rút một ẩn theo ẩn kia từ tích, thay vào biểu thức cần tìm, rồi xét hiệu với giá trị dự đoán.

##VD
Trang tạp chí có lề trên, dưới $3$ cm, lề trái, phải $2$ cm; phần chữ có diện tích $384\ \text{cm}^2$. Tìm kích thước trang để diện tích trang nhỏ nhất.
Bài giải:
Gọi chiều ngang, chiều dọc phần chữ là $a$, $b$ (cm), $a,b>0$ và $ab=384$.
Trang có chiều ngang $a+4$, chiều dọc $b+6$.
Diện tích trang: $S=(a+4)(b+6)=ab+6a+4b+24=408+6a+\dfrac{1536}{a}$.
Xét hiệu: $6a+\dfrac{1536}{a}-192=\dfrac{6(a-16)^2}{a}\ge0$.
Suy ra $S\ge408+192=600$, dấu "$=$" khi $a=16$, khi đó $b=\dfrac{384}{16}=24$.
Vậy trang có chiều ngang $20$ cm, chiều dọc $30$ cm.

### 5.7. Biết thể tích hình hộp — tìm kích thước tốn ít vật liệu nhất

##VD
Xây bể không nắp, đáy vuông, thể tích $32\ \text{m}^3$. Tìm cạnh đáy và chiều cao để tổng diện tích đáy và bốn mặt xung quanh nhỏ nhất.
Bài giải:
Gọi cạnh đáy là $x$, chiều cao là $h$ (m), $x,h>0$.
Thể tích: $x^2h=32$, suy ra $h=\dfrac{32}{x^2}$.
Diện tích đáy và xung quanh: $S=x^2+4xh=x^2+\dfrac{128}{x}$.
Xét hiệu: $S-48=\dfrac{x^3-48x+128}{x}=\dfrac{(x-4)^2(x+8)}{x}\ge0$.
Suy ra $S\ge48$, dấu "$=$" khi $x=4$, khi đó $h=\dfrac{32}{16}=2$.
Vậy cạnh đáy $4$ m, chiều cao $2$ m.

### 5.8. Cắt góc tấm vuông gấp thành hộp — tìm thể tích lớn nhất

##VD
Tấm bìa vuông cạnh $18$ cm, cắt ở bốn góc bốn hình vuông cạnh $x$ (cm) rồi gấp thành hộp không nắp. Tìm $x$ để thể tích lớn nhất.
Bài giải:
Điều kiện: $0<x<9$.
Hộp có đáy là hình vuông cạnh $18-2x$, chiều cao $x$.
Thể tích: $V=x(18-2x)^2=4x(9-x)^2$.
Thử $x=3$ được $x(9-x)^2=108$. Xét hiệu:
$108-x(9-x)^2=-x^3+18x^2-81x+108=(x-3)^2(12-x)$.
Vì $x<9$ nên $12-x>0$, do đó hiệu $\ge0$, tức là $V\le4\cdot108=432$.
Dấu "$=$" xảy ra khi $x=3$.
Vậy cắt hình vuông cạnh $3$ cm, thể tích lớn nhất $432\ \text{cm}^3$.

### 5.9. Hình chữ nhật nội tiếp tam giác — diện tích lớn nhất

[HÌNH: hcn-tam-giac]

##TC
Hình chữ nhật $MNPQ$ nội tiếp tam giác $ABC$ ($M\in AB$, $N\in AC$, $P,Q\in BC$), $AH$ là đường cao.
Vì $MN\parallel BC$ và $MQ\parallel AH$ (Thales): $\dfrac{MN}{BC}+\dfrac{MQ}{AH}=\dfrac{AM}{AB}+\dfrac{BM}{AB}=1$.
Hai tỉ số có tổng bằng $1$ nên tích lớn nhất khi mỗi tỉ số bằng $\dfrac12$, suy ra $S_{MNPQ}\le\dfrac12S_{ABC}$.
Dấu "$=$" khi $M$, $N$ là trung điểm của $AB$, $AC$.

##VD
Tam giác $ABC$ có $BC=12$ cm, đường cao $AH=8$ cm. Hình chữ nhật $MNPQ$ có $M\in AB$, $N\in AC$, $P,Q\in BC$. Tìm độ dài $MN$, $MQ$ để hình chữ nhật có diện tích lớn nhất.
Bài giải:
Gọi $MQ=x$ (cm), $0<x<8$.
Vì $MN\parallel BC$ nên $\dfrac{MN}{BC}=\dfrac{AM}{AB}=\dfrac{8-x}{8}$, suy ra $MN=\dfrac{3}{2}(8-x)$.
Diện tích: $S=MN\cdot MQ=\dfrac32x(8-x)=-\dfrac32x^2+12x$.
Hoàn thành bình phương: $S=24-\dfrac32(x-4)^2\le24$.
Dấu "$=$" xảy ra khi $x=4$, khi đó $MN=6$.
Vậy $MN=6$ cm, $MQ=4$ cm, diện tích lớn nhất $24\ \text{cm}^2$ (bằng nửa diện tích tam giác).

### 5.10. Hình chữ nhật trong góc — tấm vách tựa góc cho diện tích nhỏ nhất

[HÌNH: vach-goc]

##VD
Hộp kỹ thuật hình chữ nhật $40\ \text{cm}\times30\ \text{cm}$ đặt sát góc tường (cạnh $40$ dọc sàn, $30$ dọc tường). Tấm vách đi qua đỉnh của hộp đối diện góc tường, hai đầu chạm tường và sàn. Tính chiều dài vách để hai khoảng trống hai bên hộp có tổng diện tích nhỏ nhất.
Bài giải:
Gọi $x$, $y$ (cm) là phần tường và phần sàn mà vách nhô ra ngoài hộp ($x,y>0$).
Hai tam giác vuông hai bên hộp đồng dạng nên $\dfrac{x}{40}=\dfrac{30}{y}$, suy ra $xy=1200$.
Hai khoảng trống: tam giác trên có diện tích $\dfrac12\cdot40x=20x$, tam giác dưới $\dfrac12\cdot30y=15y$.
Tổng: $T=20x+15y=\dfrac{24000}{y}+15y$.
Xét hiệu: $T-1200=\dfrac{15y^2-1200y+24000}{y}=\dfrac{15(y-40)^2}{y}\ge0$.
Suy ra $T\ge1200$, dấu "$=$" khi $y=40$, khi đó $x=30$.
Hai đầu vách cách góc tường $40+40=80$ (cm) và $30+30=60$ (cm).
Vậy vách dài $\sqrt{80^2+60^2}=100$ (cm).

### 5.11. Hình vuông nội tiếp hình vuông — tìm vị trí đỉnh

##VD
Vườn hình vuông $ABCD$ cạnh $8$ m. Lấy $E,F,G,H$ trên $AB,BC,CD,DA$ với $AE=BF=CG=DH$. Bốn tam giác ở góc trồng hoa giá $100$ nghìn đồng/$\text{m}^2$, phần $EFGH$ lát gạch giá $300$ nghìn đồng/$\text{m}^2$. Tìm $AE$ để tổng chi phí nhỏ nhất.
Bài giải:
Gọi $AE=x$ (m), $0<x<8$, khi đó $AH=8-x$.
Mỗi tam giác góc có diện tích $\dfrac{x(8-x)}{2}$, bốn tam giác: $2x(8-x)$.
Phần $EFGH$: $64-2x(8-x)$.
Tổng chi phí (nghìn đồng):
$T=100\cdot2x(8-x)+300\left[64-2x(8-x)\right]=400x^2-3200x+19200$.
Hoàn thành bình phương: $T=400(x-4)^2+12800\ge12800$.
Dấu "$=$" xảy ra khi $x=4$, tức là $E$ là trung điểm của $AB$.
Vậy $AE=4$ m, chi phí nhỏ nhất $12{,}8$ triệu đồng.

### 5.12. Hai ẩn có điều kiện — tách biểu thức theo các điều kiện

##TC
Các điều kiện $\le$ (hoặc $\ge$) và biểu thức cần tìm đều bậc nhất hai ẩn: viết biểu thức $=a\cdot$(điều kiện 1)$\,+\,b\cdot$(điều kiện 2), tìm $a$, $b$ bằng hệ phương trình, rồi thay giới hạn của từng điều kiện.

##VD
Mỗi kg sản phẩm I cần $2$ kg nguyên liệu, $30$ giờ, lãi $40$ nghìn đồng; mỗi kg sản phẩm II cần $4$ kg nguyên liệu, $15$ giờ, lãi $30$ nghìn đồng. Xưởng có $200$ kg nguyên liệu và $1200$ giờ. Sản xuất mỗi loại bao nhiêu kg để lãi lớn nhất?
Bài giải:
Gọi số kg sản phẩm loại I và loại II là $x$ và $y$ ($x,y\ge0$).
Từ đề bài có:
$\begin{cases}2x+4y\le200\\30x+15y\le1200\end{cases}$ hay $\begin{cases}x+2y\le100\\2x+y\le80\end{cases}$
Tiền lãi: $P=40x+30y$ (nghìn đồng).
Tách: $40x+30y=a(x+2y)+b(2x+y)$ với $\begin{cases}a+2b=40\\2a+b=30\end{cases}$ ⇒ $a=\dfrac{20}{3}$, $b=\dfrac{50}{3}$.
Suy ra $P\le\dfrac{20}{3}\cdot100+\dfrac{50}{3}\cdot80=2000$.
Dấu "$=$" xảy ra khi $\begin{cases}x+2y=100\\2x+y=80\end{cases}$ ⇒ $\begin{cases}x=20\\y=40\end{cases}$
Vậy sản xuất $20$ kg loại I và $40$ kg loại II, lãi lớn nhất $2000$ nghìn đồng.

### 5.13. Hai ẩn nguyên — đưa chi phí về một ẩn rồi xét giá trị nguyên

##VD
Cần thuê xe chở vừa đủ $645$ người: xe $35$ chỗ giá $3{,}5$ triệu đồng, xe $50$ chỗ giá $5{,}2$ triệu đồng. Thuê mỗi loại bao nhiêu xe để chi phí ít nhất?
Bài giải:
Gọi số xe $35$ chỗ và $50$ chỗ là $x$ và $y$ ($x,y\in\mathbb{N}$).
Chở vừa đủ $645$ người: $35x+50y=645$, hay $7x+10y=129$.
Chi phí (triệu đồng): $C=3{,}5x+5{,}2y=0{,}1(35x+50y)+0{,}2y=64{,}5+0{,}2y$.
Do đó $C$ nhỏ nhất khi $y$ nhỏ nhất.
• $y=0$: $7x=129$, không có $x$ nguyên.
• $y=1$: $7x=119$, được $x=17$.
Vậy thuê $17$ xe $35$ chỗ và $1$ xe $50$ chỗ, chi phí ít nhất $64{,}7$ triệu đồng.
