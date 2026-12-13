# PHẦN 5. ĐẠI SỐ NÂNG CAO — CÁC MÔ HÌNH TOÁN THỰC TẾ

### 5.0. Cách làm chung cho mọi bài tối ưu

##PP
Bước 1: Gọi ẩn (số lần tăng / giảm, số máy, kích thước…) và đặt điều kiện cho ẩn.
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất / nhỏ nhất theo ẩn.
Bước 3: Đưa về dạng "hằng số ± (bình phương)", hoặc xét hiệu với giá trị dự đoán, để thấy biểu thức luôn $\ge$ hoặc $\le$ một số; tìm ẩn để dấu "$=$" xảy ra, đối chiếu điều kiện và kết luận.

##CY
Ẩn là số xe, số cây, số máy… thì phải là số tự nhiên. Dấu "$=$" rơi vào số không nguyên thì chọn số nguyên gần nhất rồi so sánh.

### 5.1. Giảm giá để tăng lượng mua — tìm giá bán cho lợi nhuận lớn nhất

##VD
Giá nhập một máy tính là $18$ triệu đồng, bán ra $22$ triệu đồng thì một năm bán được $500$ chiếc. Cứ giảm giá $200$ nghìn đồng một chiếc thì bán thêm được $50$ chiếc. Hỏi nên bán với giá bao nhiêu để lợi nhuận cao nhất?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi $x$ là số lần giảm giá, mỗi lần $0{,}2$ triệu đồng ($x\ge0$).
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- Lãi mỗi chiếc: $22-0{,}2x-18=4-0{,}2x$ (triệu đồng).
- Số máy bán được: $500+50x$ (chiếc).
- Lợi nhuận: $L=(4-0{,}2x)(500+50x)=-10x^2+100x+2000$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- $L=2250-10(x-5)^2\le2250$.
- Dấu "$=$" xảy ra khi $x=5$.
Vậy giá bán là $22-0{,}2\cdot5=21$ triệu đồng.

### 5.2. Thêm số lượng, mỗi đơn vị lãi ít đi — biến nguyên

##VD
Một hãng taxi có $36$ xe, lợi nhuận trung bình mỗi xe $244$ nghìn đồng một ngày. Cứ thêm $1$ xe thì lợi nhuận mỗi xe giảm $5$ nghìn đồng. Hỏi nên thêm bao nhiêu xe để tổng lợi nhuận lớn nhất?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi $x$ là số xe thêm vào ($x\in\mathbb{N}$).
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- Số xe: $36+x$.
- Lợi nhuận mỗi xe: $244-5x$ (nghìn đồng).
- Tổng lợi nhuận: $L=(36+x)(244-5x)=-5x^2+64x+8784$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- Thử $x=6$ được $L=8988$.
- Xét hiệu: $L-8988=-5x^2+64x-204=-(x-6)(5x-34)$.
- $x\le6$: $x-6\le0$ và $5x-34<0$ nên $(x-6)(5x-34)\ge0$.
- $x\ge7$: $x-6>0$ và $5x-34>0$ nên $(x-6)(5x-34)>0$.
- Suy ra $L\le8988$, dấu "$=$" khi $x=6$.
Vậy nên thêm $6$ xe, lợi nhuận lớn nhất $8988$ nghìn đồng một ngày.

##CY
Dấu "$=$" của tam thức rơi đúng giữa hai số tự nhiên liên tiếp (ví dụ $x=6{,}5$) thì hai số hai bên ($x=6$ và $x=7$) cho cùng một giá trị lớn nhất: trả lời cả hai. Đề hỏi "ít nhất" hoặc "nhiều nhất" thì chọn số tương ứng.

### 5.3. Chi phí lắp đặt tăng theo số máy, chi phí thời gian giảm — tìm số máy

##VD
Cần sản xuất $9000$ quả bóng; mỗi máy làm $40$ quả một giờ, lắp mỗi máy hết $180$ nghìn đồng, trả người giám sát $320$ nghìn đồng một giờ. Dùng bao nhiêu máy thì chi phí thấp nhất?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi $n$ là số máy ($n\in\mathbb{N}^*$).
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- Thời gian sản xuất: $\dfrac{9000}{40n}=\dfrac{225}{n}$ (giờ).
- Chi phí lắp máy: $180n$ (nghìn đồng).
- Chi phí giám sát: $320\cdot\dfrac{225}{n}=\dfrac{72000}{n}$ (nghìn đồng).
- Tổng chi phí: $C=180n+\dfrac{72000}{n}$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- Xét hiệu: $C-7200=\dfrac{180n^2-7200n+72000}{n}=\dfrac{180(n-20)^2}{n}\ge0$.
- Suy ra $C\ge7200$, dấu "$=$" khi $n=20$.
Vậy dùng $20$ máy, chi phí thấp nhất $7200$ nghìn đồng.

### 5.4. Trồng thêm, mỗi cây cho ít đi — tìm số cây thêm

##VD
Vườn có $50$ cây cam, mỗi cây cho $600$ quả. Cứ trồng thêm $1$ cây thì mỗi cây giảm $10$ quả. Trồng thêm bao nhiêu cây để tổng sản lượng lớn nhất?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi $x$ là số cây trồng thêm ($x\in\mathbb{N}$).
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- Số cây: $50+x$.
- Số quả mỗi cây: $600-10x$.
- Tổng sản lượng: $S=(50+x)(600-10x)=-10x^2+100x+30000$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- $S=30250-10(x-5)^2\le30250$.
- Dấu "$=$" xảy ra khi $x=5$.
Vậy trồng thêm $5$ cây, sản lượng lớn nhất $30250$ quả.

### 5.5. Biết tổng (chiều dài rào, tiền) — tìm diện tích lớn nhất

##TC
Cho tổng, hỏi tích: hai cạnh có tổng (có hệ số) không đổi ⇒ diện tích là tam thức bậc hai, hoàn thành bình phương để tìm lớn nhất.

##VD
Rào một mảnh vườn hình chữ nhật dựa vào tường (cạnh sát tường không rào) bằng $84$ m lưới. Tìm kích thước để diện tích lớn nhất.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi $x$ (m) là độ dài mỗi cạnh vuông góc với tường ($0<x<42$).
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- Cạnh song song với tường dài $84-2x$ (m).
- Diện tích: $S=x(84-2x)=-2x^2+84x$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- $S=882-2(x-21)^2\le882$.
- Dấu "$=$" xảy ra khi $x=21$, khi đó cạnh kia dài $84-42=42$ (m).
Vậy vườn có kích thước $21$ m $\times$ $42$ m, diện tích lớn nhất $882\ \text{m}^2$.

##CY
Ẩn có thêm điều kiện (ví dụ tường chỉ dài $30$ m nên $84-2x\le30$, tức $x\ge27$) mà giá trị làm dấu "$=$" không thoả mãn thì tam thức không đạt được giá trị đó. Làm như mục 5.2: thử giá trị ở biên của điều kiện ($x=27$) rồi xét hiệu.

### 5.6. Biết diện tích — tìm kích thước để chu vi, vật liệu nhỏ nhất

##TC
Cho tích, hỏi tổng: rút một ẩn theo ẩn kia từ tích, thay vào biểu thức cần tìm, rồi xét hiệu với giá trị dự đoán.

##VD
Trang tạp chí có lề trên, dưới $3$ cm, lề trái, phải $2$ cm; phần chữ có diện tích $384\ \text{cm}^2$. Tìm kích thước trang để diện tích trang nhỏ nhất.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi chiều ngang, chiều dọc phần chữ là $a$, $b$ (cm), $a,b>0$ và $ab=384$.
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- Trang có chiều ngang $a+4$, chiều dọc $b+6$.
- Diện tích trang: $S=(a+4)(b+6)=ab+6a+4b+24=408+6a+\dfrac{1536}{a}$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- Xét hiệu: $6a+\dfrac{1536}{a}-192=\dfrac{6(a-16)^2}{a}\ge0$.
- Suy ra $S\ge408+192=600$.
- Dấu "$=$" khi $a=16$, khi đó $b=\dfrac{384}{16}=24$.
Vậy trang có chiều ngang $20$ cm, chiều dọc $30$ cm.

### 5.7. Biết thể tích hình hộp — tìm kích thước tốn ít vật liệu nhất

##VD
Xây bể không nắp, đáy vuông, thể tích $32\ \text{m}^3$. Tìm cạnh đáy và chiều cao để tổng diện tích đáy và bốn mặt xung quanh nhỏ nhất.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi cạnh đáy là $x$, chiều cao là $h$ (m), $x,h>0$.
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- Thể tích: $x^2h=32$, suy ra $h=\dfrac{32}{x^2}$.
- Diện tích đáy và xung quanh: $S=x^2+4xh=x^2+\dfrac{128}{x}$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- Xét hiệu: $S-48=\dfrac{x^3-48x+128}{x}=\dfrac{(x-4)^2(x+8)}{x}\ge0$.
- Suy ra $S\ge48$.
- Dấu "$=$" khi $x=4$, khi đó $h=\dfrac{32}{16}=2$.
Vậy cạnh đáy $4$ m, chiều cao $2$ m.

### 5.8. Cắt góc tấm vuông gấp thành hộp — tìm thể tích lớn nhất

##VD
Tấm bìa vuông cạnh $18$ cm, cắt ở bốn góc bốn hình vuông cạnh $x$ (cm) rồi gấp thành hộp không nắp. Tìm $x$ để thể tích lớn nhất.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Cạnh hình vuông cắt ở góc là $x$ (cm), $0<x<9$.
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- Hộp có đáy là hình vuông cạnh $18-2x$, chiều cao $x$.
- Thể tích: $V=x(18-2x)^2=4x(9-x)^2$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- Thử $x=3$ được $x(9-x)^2=108$.
- Xét hiệu: $108-x(9-x)^2=-x^3+18x^2-81x+108=(x-3)^2(12-x)$.
- Vì $x<9$ nên $12-x>0$, do đó hiệu $\ge0$, tức là $V\le4\cdot108=432$.
- Dấu "$=$" xảy ra khi $x=3$.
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
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi $MQ=x$ (cm), $0<x<8$.
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- Vì $MN\parallel BC$ nên $\dfrac{MN}{BC}=\dfrac{AM}{AB}=\dfrac{8-x}{8}$, suy ra $MN=\dfrac{3}{2}(8-x)$.
- Diện tích: $S=MN\cdot MQ=\dfrac32x(8-x)=-\dfrac32x^2+12x$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- $S=24-\dfrac32(x-4)^2\le24$.
- Dấu "$=$" xảy ra khi $x=4$, khi đó $MN=6$.
Vậy $MN=6$ cm, $MQ=4$ cm, diện tích lớn nhất $24\ \text{cm}^2$ (bằng nửa diện tích tam giác).

### 5.10. Hình chữ nhật trong góc — tấm vách tựa góc cho diện tích nhỏ nhất

[HÌNH: vach-goc]

##VD
Hộp kỹ thuật hình chữ nhật $40\ \text{cm}\times30\ \text{cm}$ đặt sát góc tường (cạnh $40$ dọc sàn, $30$ dọc tường). Tấm vách đi qua đỉnh của hộp đối diện góc tường, hai đầu chạm tường và sàn. Tính chiều dài vách để hai khoảng trống hai bên hộp có tổng diện tích nhỏ nhất.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi $x$, $y$ (cm) là phần tường và phần sàn mà vách nhô ra ngoài hộp ($x,y>0$).
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- Hai tam giác vuông hai bên hộp đồng dạng nên $\dfrac{x}{40}=\dfrac{30}{y}$, suy ra $xy=1200$.
- Tam giác trên có diện tích $\dfrac12\cdot40x=20x$, tam giác dưới $\dfrac12\cdot30y=15y$.
- Tổng: $T=20x+15y=\dfrac{24000}{y}+15y$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- Xét hiệu: $T-1200=\dfrac{15y^2-1200y+24000}{y}=\dfrac{15(y-40)^2}{y}\ge0$.
- Suy ra $T\ge1200$, dấu "$=$" khi $y=40$, khi đó $x=30$.
- Hai đầu vách cách góc tường $40+40=80$ (cm) và $30+30=60$ (cm).
Vậy vách dài $\sqrt{80^2+60^2}=100$ (cm).

### 5.11. Hình vuông nội tiếp hình vuông — tìm vị trí đỉnh

##VD
Vườn hình vuông $ABCD$ cạnh $8$ m. Lấy $E,F,G,H$ trên $AB,BC,CD,DA$ với $AE=BF=CG=DH$. Bốn tam giác ở góc trồng hoa giá $100$ nghìn đồng/$\text{m}^2$, phần $EFGH$ lát gạch giá $300$ nghìn đồng/$\text{m}^2$. Tìm $AE$ để tổng chi phí nhỏ nhất.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi $AE=x$ (m), $0<x<8$, khi đó $AH=8-x$.
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- Mỗi tam giác góc có diện tích $\dfrac{x(8-x)}{2}$, bốn tam giác: $2x(8-x)$.
- Phần $EFGH$: $64-2x(8-x)$.
- Tổng chi phí (nghìn đồng): $T=100\cdot2x(8-x)+300\left[64-2x(8-x)\right]=400x^2-3200x+19200$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- $T=400(x-4)^2+12800\ge12800$.
- Dấu "$=$" xảy ra khi $x=4$, tức là $E$ là trung điểm của $AB$.
Vậy $AE=4$ m, chi phí nhỏ nhất $12{,}8$ triệu đồng.

### 5.12. Hai ẩn có điều kiện — tách biểu thức theo các điều kiện

##TC
Các điều kiện $\le$ (hoặc $\ge$) và biểu thức cần tìm đều bậc nhất hai ẩn: viết biểu thức $=a\cdot$(điều kiện 1)$\,+\,b\cdot$(điều kiện 2), tìm $a$, $b$ bằng hệ phương trình, rồi thay giới hạn của từng điều kiện.

##VD
Mỗi kg sản phẩm I cần $2$ kg nguyên liệu, $30$ giờ, lãi $40$ nghìn đồng; mỗi kg sản phẩm II cần $4$ kg nguyên liệu, $15$ giờ, lãi $30$ nghìn đồng. Xưởng có $200$ kg nguyên liệu và $1200$ giờ. Sản xuất mỗi loại bao nhiêu kg để lãi lớn nhất?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi số kg sản phẩm loại I và loại II là $x$ và $y$ ($x,y\ge0$).
- Từ đề bài: $\begin{cases}2x+4y\le200\\30x+15y\le1200\end{cases}\Leftrightarrow\begin{cases}x+2y\le100\\2x+y\le80\end{cases}$
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- Tiền lãi: $P=40x+30y$ (nghìn đồng).
- Tách: $40x+30y=a(x+2y)+b(2x+y)$ với $\begin{cases}a+2b=40\\2a+b=30\end{cases}\Rightarrow a=\dfrac{20}{3},\ b=\dfrac{50}{3}$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- $P\le\dfrac{20}{3}\cdot100+\dfrac{50}{3}\cdot80=2000$.
- Dấu "$=$" xảy ra khi $\begin{cases}x+2y=100\\2x+y=80\end{cases}\Rightarrow\begin{cases}x=20\\y=40\end{cases}$
Vậy sản xuất $20$ kg loại I và $40$ kg loại II, lãi lớn nhất $2000$ nghìn đồng.

##VD
Một gia đình cần ít nhất $900$ đơn vị protein và $400$ đơn vị lipit mỗi ngày. Mỗi kg thịt bò chứa $800$ đơn vị protein, $200$ đơn vị lipit, giá $250$ nghìn đồng; mỗi kg thịt lợn chứa $600$ đơn vị protein, $400$ đơn vị lipit, giá $160$ nghìn đồng. Gia đình mua nhiều nhất $1{,}6$ kg thịt bò và $1{,}1$ kg thịt lợn. Mua mỗi loại bao nhiêu kg để chi phí ít nhất?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi số kg thịt bò và thịt lợn là $x$ và $y$ ($0\le x\le1{,}6$; $0\le y\le1{,}1$).
- Từ đề bài: $\begin{cases}800x+600y\ge900\\200x+400y\ge400\end{cases}\Leftrightarrow\begin{cases}4x+3y\ge4{,}5\\x+2y\ge2\end{cases}$
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- Chi phí: $C=250x+160y$ (nghìn đồng).
- Tách theo hai điều kiện protein, lipit: $250x+160y=a(4x+3y)+b(x+2y)$ với $\begin{cases}4a+b=250\\3a+2b=160\end{cases}\Rightarrow a=68,\ b=-22$.
- $b<0$ nên không thay được giới hạn "$\ge$" của điều kiện lipit; đổi sang tách theo điều kiện protein và $y\le1{,}1$: $C=62{,}5(4x+3y)-27{,}5y$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- $4x+3y\ge4{,}5$ và $y\le1{,}1$ nên $C\ge62{,}5\cdot4{,}5-27{,}5\cdot1{,}1=251$.
- Dấu "$=$" xảy ra khi $\begin{cases}4x+3y=4{,}5\\y=1{,}1\end{cases}\Rightarrow\begin{cases}x=0{,}3\\y=1{,}1\end{cases}$
- Kiểm tra điều kiện chưa dùng: $x+2y=2{,}5\ge2$ và $0\le0{,}3\le1{,}6$ (thoả mãn).
Vậy mua $0{,}3$ kg thịt bò và $1{,}1$ kg thịt lợn, chi phí ít nhất $251$ nghìn đồng.

##CY
Tìm nhỏ nhất thì điều kiện "$\ge$" phải đi với hệ số dương, điều kiện "$\le$" đi với hệ số âm (tìm lớn nhất thì ngược lại). Tách ra hệ số sai dấu thì đổi sang cặp điều kiện khác, và luôn kiểm tra giá trị tìm được với các điều kiện chưa dùng.

### 5.13. Hai ẩn nguyên — đưa chi phí về một ẩn rồi xét giá trị nguyên

##VD
Cần thuê xe chở vừa đủ $645$ người: xe $35$ chỗ giá $3{,}5$ triệu đồng, xe $50$ chỗ giá $5{,}2$ triệu đồng. Thuê mỗi loại bao nhiêu xe để chi phí ít nhất?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi số xe $35$ chỗ và $50$ chỗ là $x$ và $y$ ($x,y\in\mathbb{N}$).
- Chở vừa đủ $645$ người: $35x+50y=645$, hay $7x+10y=129$.
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- Chi phí (triệu đồng): $C=3{,}5x+5{,}2y=0{,}1(35x+50y)+0{,}2y=64{,}5+0{,}2y$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- $C$ nhỏ nhất khi $y$ nhỏ nhất.
- $y=0$: $7x=129$, không có $x$ nguyên.
- $y=1$: $7x=119$, được $x=17$.
Vậy thuê $17$ xe $35$ chỗ và $1$ xe $50$ chỗ, chi phí ít nhất $64{,}7$ triệu đồng.

### 5.14. Hình chữ nhật trong nửa hình tròn — diện tích lớn nhất

[HÌNH: hcn-nua-tron]

##VD
Từ một miếng bìa hình nửa hình tròn tâm $O$, bán kính $10$ cm, cắt một hình chữ nhật $ABCD$ có cạnh $AB$ nằm trên đường kính, hai đỉnh $C$, $D$ nằm trên nửa đường tròn. Tính độ dài $AB$ để diện tích hình chữ nhật lớn nhất.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- $OD=OC=10$, $AD=BC$ nên $\triangle OAD=\triangle OBC$ (cạnh huyền – cạnh góc vuông), suy ra $OA=OB$.
- Gọi $OB=x$ (cm), $0<x<10$.
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- $\triangle OBC$ vuông tại $B$: $BC=\sqrt{100-x^2}$ (Pythagore).
- Diện tích: $S=AB\cdot BC=2x\sqrt{100-x^2}$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- Với mọi $a$, $b$: $(a-b)^2\ge0$ nên $2ab\le a^2+b^2$, dấu "$=$" khi $a=b$.
- $S=2\cdot x\cdot\sqrt{100-x^2}\le x^2+(100-x^2)=100$.
- Dấu "$=$" xảy ra khi $x=\sqrt{100-x^2}$, hay $x^2=50$, $x=5\sqrt2$.
Vậy $AB=10\sqrt2$ cm, diện tích lớn nhất $100\ \text{cm}^2$.

### 5.15. Cắt một sợi dây uốn thành nhiều hình — tổng diện tích nhỏ nhất

##TC
Tổng độ dài các đoạn dây không đổi, tổng diện tích là tổng các bình phương: đưa về một ẩn rồi hoàn thành bình phương. Các hình cùng loại thì tổng diện tích nhỏ nhất khi các đoạn dây bằng nhau.

##VD
Dùng hết một sợi dây thép dài $7$ m để uốn thành một hình vuông và một hình chữ nhật có chiều rộng bằng $\dfrac13$ chiều dài. Tìm cạnh hình vuông để tổng diện tích hai hình nhỏ nhất.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi cạnh hình vuông là $x$ (m), chiều rộng hình chữ nhật là $y$ (m), chiều dài là $3y$ (m) ($x,y>0$).
- Dùng hết $7$ m dây: $4x+2(y+3y)=7$, suy ra $y=\dfrac{7-4x}{8}$ ($0<x<1{,}75$).
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- Tổng diện tích: $S=x^2+3y^2=x^2+\dfrac{3(7-4x)^2}{64}=\dfrac{112x^2-168x+147}{64}$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- $S=\dfrac{112(x-0{,}75)^2+84}{64}\ge\dfrac{84}{64}=\dfrac{21}{16}$.
- Dấu "$=$" xảy ra khi $x=0{,}75$ (thoả mãn điều kiện).
Vậy cạnh hình vuông là $0{,}75$ m, tổng diện tích nhỏ nhất $\dfrac{21}{16}\ \text{m}^2$.

##VD
Cắt một đoạn dây dài $60$ cm thành $3$ đoạn, uốn mỗi đoạn thành một hình vuông. Chia đoạn dây thế nào để tổng diện tích ba hình vuông nhỏ nhất?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi độ dài ba đoạn là $a$, $b$, $c$ (cm) ($a,b,c>0$), $a+b+c=60$.
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- Cạnh ba hình vuông: $\dfrac a4$, $\dfrac b4$, $\dfrac c4$ (cm).
- Tổng diện tích: $S=\dfrac{a^2+b^2+c^2}{16}$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- $3(a^2+b^2+c^2)-(a+b+c)^2=(a-b)^2+(b-c)^2+(c-a)^2\ge0$.
- Suy ra $a^2+b^2+c^2\ge\dfrac{60^2}{3}=1200$, nên $S\ge75$.
- Dấu "$=$" xảy ra khi $a=b=c=20$.
Vậy chia thành ba đoạn bằng nhau, mỗi đoạn $20$ cm; tổng diện tích nhỏ nhất $75\ \text{cm}^2$.
