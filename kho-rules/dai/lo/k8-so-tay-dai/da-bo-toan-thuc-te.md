> KHÔNG nằm trong sổ tay. Sáu bài toán thực tế đã viết xong cho bản 61 câu (14/12), Thùy bảo bỏ phần toán thực tế cùng ngày.
> Giữ lại để lấy lại được nếu cần (hình ở hinh.mjs). Hai dạng của bản đồ: "Bài toán thực tế ứng dụng GTLN - GTNN biểu thức bậc hai" (NDB01356)
> và "Bài toán thực tế ứng dụng phân tích đa thức thành nhân tử" (NDB04129).

[HÌNH: hang-rao]

##VD
Bác Toán có một mảnh đất giáp với bờ sông. Bác dự tính mua một tấm lưới sắt dài $180$ mét để rào một khu đất trồng rau có dạng hình chữ nhật $ABCD$. Bác chỉ rào ba mặt của khu đất, mặt còn lại giáp với bờ sông từ $C$ đến $D$ bác không rào để tiện lấy nước tưới rau. Hỏi bác Toán phải rào khu đất với các kích thước như thế nào để được diện tích lớn nhất?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi $y$ (m) là độ dài cạnh $BC$ ($0<y<90$).
- $AD=BC=y$ (m).
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- Lưới dài $180$ m rào ba cạnh $AD$, $AB$, $BC$ $\Rightarrow AB=180-2y$ (m).
- Diện tích khu đất: $S=y(180-2y)=-2y^2+180y$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- $S=4050-2(y-45)^2\le4050$.
- Dấu "$=$" xảy ra khi $y=45$ (thoả mãn điều kiện), khi đó $AB=180-2.45=90$.
Vậy rào khu đất có $AB=90\text{ m}$, $BC=AD=45\text{ m}$ thì diện tích lớn nhất, bằng $4050\text{ m}^2$.

[HÌNH: day-phao]

##VD
Ban quản lí một bãi biển dùng $400$ m dây phao quây một khu vực hình chữ nhật để tạo thành "khu vực tắm biển an toàn". Bờ biển là một cạnh của hình chữ nhật, dây phao tạo thành ba cạnh còn lại. Để bảo đảm an toàn, người tắm biển chỉ được bơi cách bờ không quá $20$ m. Tính diện tích lớn nhất của khu vực tắm biển an toàn, khi đó chiều dài bờ biển của khu vực là bao nhiêu?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi $x$ (m) là độ dài cạnh vuông góc với bờ biển, $0<x\le20$.
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- Cạnh song song với bờ biển: $400-2x$ (m).
- Diện tích: $S=x(400-2x)=-2x^2+400x$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- $S=20000-2(x-100)^2$, nhưng $x=100$ không thoả mãn $x\le20$.
- Với $x=20$ thì $S=7200$. Xét hiệu: $7200-S=2x^2-400x+7200=2(x-20)(x-180)$.
- $0<x\le20$ $\Rightarrow x-20\le0$ và $x-180<0$ $\Rightarrow 7200-S\ge0$ $\Rightarrow S\le7200$.
- Dấu "$=$" xảy ra khi $x=20$, khi đó cạnh song song với bờ biển dài $400-2.20=360$ (m).
Vậy diện tích lớn nhất là $7200\text{ m}^2$, khi đó chiều dài bờ biển của khu vực là $360\text{ m}$.

[HÌNH: nen-nha]

##VD
Bác An có một mảnh đất hình tam giác vuông cân $ABC$ có cạnh huyền $BC=20\text{ m}$. Bác muốn dựng một căn nhà có nền $MNPQ$ là một hình chữ nhật ($Q$, $P$ thuộc cạnh $BC$; $M$ thuộc cạnh $AB$; $N$ thuộc cạnh $AC$). Biết $BQ=PC=x$ (m). Tìm $x$ để diện tích nền nhà lớn nhất và tính diện tích lớn nhất đó.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Đề đã cho $BQ=PC=x$ (m), điều kiện $0<x<10$.
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- $\triangle ABC$ vuông cân tại $A$ $\Rightarrow\widehat{B}=45^\circ$.
- $\triangle BQM$ vuông tại $Q$ có $\widehat{B}=45^\circ$ nên vuông cân $\Rightarrow MQ=BQ=x$.
- $QP=BC-BQ-PC=20-2x$.
- Diện tích nền nhà: $S=MQ.QP=x(20-2x)=-2x^2+20x$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- $S=50-2(x-5)^2\le50$.
- Dấu "$=$" xảy ra khi $x=5$ (thoả mãn điều kiện).
Vậy $x=5\text{ m}$ thì diện tích nền nhà lớn nhất, bằng $50\text{ m}^2$.

##VD
Một miếng đất hình chữ nhật có chiều dài bằng $20$ m, chiều rộng bằng nửa chiều dài. Người ta giảm chiều dài đi $x$ (m) và tăng chiều rộng thêm $x$ (m). Tìm $x$ để diện tích miếng đất thu được là lớn nhất.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Đề đã cho $x$ (m), điều kiện $0<x<20$.
- Chiều rộng ban đầu: $20:2=10$ (m).
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- Chiều dài mới: $20-x$ (m). Chiều rộng mới: $10+x$ (m).
- Diện tích: $S=(20-x)(10+x)=-x^2+10x+200$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- $S=225-(x-5)^2\le225$.
- Dấu "$=$" xảy ra khi $x=5$ (thoả mãn điều kiện).
Vậy $x=5$ thì diện tích miếng đất lớn nhất, bằng $225\text{ m}^2$.

##VD
Một khách sạn có $50$ phòng. Hiện tại mỗi phòng cho thuê với giá $400$ nghìn đồng một ngày và toàn bộ phòng đã được thuê hết. Cứ mỗi lần khách sạn tăng giá thuê thêm $10$ nghìn đồng một phòng mỗi ngày thì có thêm $1$ phòng trống. Hỏi khách sạn nên tăng giá phòng lên bao nhiêu để doanh thu trong một ngày là lớn nhất?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi $n$ là số lần tăng giá, mỗi lần $10$ nghìn đồng ($n\in\mathbb{N}$, $n\le50$).
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn
- Giá thuê một phòng: $400+10n$ (nghìn đồng).
- Số phòng có khách: $50-n$ (phòng).
- Doanh thu một ngày: $D=(400+10n)(50-n)=-10n^2+100n+20000$.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận
- $D=20250-10(n-5)^2\le20250$.
- Dấu "$=$" xảy ra khi $n=5$ (thoả mãn điều kiện).
- Giá thuê khi đó: $400+10.5=450$ (nghìn đồng).
Vậy khách sạn nên tăng giá phòng lên $450$ nghìn đồng một ngày, doanh thu lớn nhất là $20250$ nghìn đồng.

[HÌNH: khoi-go]

##VD
Bác Bình có một khối gỗ hình lập phương. Vì một góc của khối gỗ là gỗ dác (phần gỗ sát vỏ, dễ bị mối mọt) nên bác phải cắt đi ở góc đó một phần có dạng hình hộp chữ nhật với một cạnh bằng cạnh của khối gỗ ban đầu, hai cạnh còn lại dài $1$ dm. Khi đó thể tích khối gỗ còn lại bằng $120\text{ dm}^3$. Tính thể tích khối gỗ ban đầu.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi $x$ (dm) là độ dài cạnh của khối gỗ ban đầu, $x>1$.
Bước 2: Biểu diễn các phương trình theo yêu cầu của đề bài
- Thể tích khối gỗ ban đầu: $x^3$.
- Thể tích phần cắt đi: $x.1.1=x$.
- Phần còn lại: $x^3-x=120$.
Bước 3: Giải phương trình và kết luận
- $(x^3-125)-(x-5)=0$
- $(x-5)(x^2+5x+25)-(x-5)=0$
- $(x-5)(x^2+5x+24)=0$
- $x^2+5x+24=\left(x+\dfrac{5}{2}\right)^2+\dfrac{71}{4}>0$ $\Rightarrow x-5=0$ $\Rightarrow x=5$ (thoả mãn điều kiện)
Vậy thể tích khối gỗ ban đầu là $5^3=125\text{ dm}^3$.

