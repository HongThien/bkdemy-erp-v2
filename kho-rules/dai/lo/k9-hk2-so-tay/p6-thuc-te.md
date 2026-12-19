# PHẦN 6. BÀI THỰC TẾ TÌM GIÁ TRỊ LỚN NHẤT, NHỎ NHẤT

## Bài toán về Doanh thu - Lợi nhuận

### Bài toán tối ưu doanh thu - Lợi nhuận

##PP
Bước 1: Gọi ẩn và đặt điều kiện.
Bước 2: Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn.
Bước 3: Tìm giá trị lớn nhất, nhỏ nhất và kết luận.

##TC Doanh thu
Doanh thu :: $=$ giá bán $\cdot$ số lượng bán
Gọi $x$ là số lần tăng (giảm) giá :: giá và số lượng đều viết được theo $x$

#### NDB01203

> đề cho giá và số lượng hiện tại, "cứ tăng (giảm) giá … thì bán ít đi (thêm) …", hỏi doanh thu lớn nhất.

##PP
Bước 1: Gọi $x$ là số tiền tăng (giảm), hoặc số lượng thêm vào.
Bước 2: Viết giá mới, số lượng mới theo $x$, nhân lại ra doanh thu.
Bước 3: Hoàn thành bình phương. $x$ là số nguyên mà bình phương không bằng $0$ được thì xét hai số nguyên liền kề.

##VD
@nguồn T1090000003541
Một khách sạn có $50$ phòng. Hiện tại mỗi phòng khách sạn cho thuê với giá $400$ nghìn đồng một ngày và toàn bộ phòng đã được cho thuê hết. Biết cứ mỗi lần khách sạn tăng giá thuê phòng thêm $20$ nghìn đồng mỗi ngày thì có thêm $2$ phòng trống. Hỏi khách sạn nên tăng giá phòng thêm bao nhiêu để doanh thu của khách sạn trong một ngày là lớn nhất?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi số tiền tăng thêm mỗi phòng là $x$ (nghìn đồng, $x\ge0$).
Bước 2: Biểu diễn doanh thu theo $x$
- Giá thuê mỗi phòng là $400+x$ (nghìn đồng).
- Tăng $20$ nghìn đồng thì trống $2$ phòng nên tăng $x$ nghìn đồng thì trống $\dfrac{x}{10}$ phòng.
- Số phòng cho thuê được là $50-\dfrac{x}{10}$ (phòng).
- Doanh thu là $T=(400+x)\left(50-\dfrac{x}{10}\right)=-\dfrac{1}{10}x^2+10x+20000$ (nghìn đồng).
Bước 3: Tìm giá trị lớn nhất và kết luận
- $T=-\dfrac{1}{10}(x^2-100x+2500)+250+20000=-\dfrac{1}{10}(x-50)^2+20250\le20250$.
- Dấu "$=$" xảy ra khi $x=50$ (thoả mãn).
Vậy khách sạn nên tăng giá phòng thêm $50$ nghìn đồng.

##VD
@nguồn T1090000002571
Trong một trang trại nuôi $100$ con gà. Mỗi con gà đẻ trung bình $250$ quả trứng mỗi năm. Giá bán mỗi quả trứng là $3000$ đồng. Chủ trang trại nhận thấy có thể tăng số lượng gà để tăng doanh thu khi bán trứng nên chủ trang trại đã nuôi thêm một số con gà nữa. Nhưng với mỗi một con gà tăng thêm thì số trứng thu về trên mỗi con lại giảm $2$ quả so với trước do ảnh hưởng về điều kiện sống (coi mỗi con gà đẻ được số trứng như nhau). Hỏi nên bổ sung ít nhất bao nhiêu con gà để doanh thu từ bán trứng đạt cao nhất? Tính doanh thu tối đa để có thể đạt được.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi số gà bổ sung là $x$ (con, $x\in\mathbb{N}$, $x<125$).
Bước 2: Biểu diễn doanh thu theo $x$
- Trang trại có $100+x$ (con gà), mỗi con đẻ $250-2x$ (quả trứng).
- Số trứng thu được là $A=(100+x)(250-2x)=-2x^2+50x+25000$ (quả).
- Doanh thu là $3000A$ (đồng), lớn nhất khi $A$ lớn nhất.
Bước 3: Tìm giá trị lớn nhất và kết luận
- $A-25312=-2(x^2-25x+156)=-2(x-12)(x-13)$.
- Nếu $x\ge13$ thì $(x-12)(x-13)\ge0$. Nếu $x\le12$ thì $(x-12)(x-13)\ge0$.
- Vì $x$ là số tự nhiên nên $A-25312\le0$, tức là $A\le25312$.
- Dấu "$=$" xảy ra khi $x=12$ hoặc $x=13$.
- Doanh thu lớn nhất là $3000\cdot25312=75\,936\,000$ (đồng).
Vậy cần bổ sung ít nhất $12$ con gà, doanh thu tối đa là $75\,936\,000$ đồng.

### Bài toán tối ưu lợi nhuận

##TC Lợi nhuận
Lãi mỗi sản phẩm :: $=$ giá bán $-$ giá vốn
Lợi nhuận :: $=$ lãi mỗi sản phẩm $\cdot$ số lượng bán

#### NDB01204

> đề có thêm giá nhập (giá vốn, chi phí), hỏi lợi nhuận lớn nhất.

##PP
Bước 1: Gọi $x$ là số lần tăng (giảm) giá.
Bước 2: Viết lãi mỗi sản phẩm và số lượng bán theo $x$, nhân lại ra lợi nhuận.
Bước 3: Hoàn thành bình phương, kiểm tra điều kiện của $x$. Giá trị vượt điều kiện thì lấy ở đầu mút.

##VD
@nguồn T1090000002493
Cửa hàng nhà bác Nghĩa chuyên kinh doanh máy tính loại ASUS tại Hà Nội. Giá nhập vào một chiếc là 18 triệu đồng và bán ra với giá 22 triệu đồng. Với giá bán như trên thì một năm số lượng máy tính bán được dự kiến là 500 chiếc. Để tăng thêm lượng tiêu thụ dòng máy tính này, bác Nghĩa dự định giảm giá bán và ước lượng cứ giảm 200 nghìn đồng một chiếc thì số lượng máy tính bán ra trong một năm sẽ tăng 50 chiếc. Vậy bác Nghĩa phải bán với giá bao nhiêu để sau khi giảm giá lợi nhuận thu được sẽ cao nhất?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi số lần giảm giá là $x$ ($x\ge0$), mỗi lần giảm $0{,}2$ triệu đồng.
Bước 2: Biểu diễn lợi nhuận theo $x$
- Giá bán mới là $22-0{,}2x$ (triệu đồng).
- Lãi mỗi chiếc là $22-0{,}2x-18=4-0{,}2x$ (triệu đồng).
- Số máy bán được là $500+50x$ (chiếc).
- Lợi nhuận là $L=(4-0{,}2x)(500+50x)=-10x^2+100x+2000$ (triệu đồng).
Bước 3: Tìm giá trị lớn nhất và kết luận
- $L=-10(x-5)^2+2250\le2250$.
- Dấu "$=$" xảy ra khi $x=5$ (thoả mãn), giá bán là $22-0{,}2\cdot5=21$ (triệu đồng).
Vậy bác Nghĩa phải bán với giá $21$ triệu đồng một chiếc.

##VD
@nguồn ks18939.3
Một cửa hàng bán giày thể thao đang bán mỗi đôi giày với giá 1 500 000 đồng, bán được 100 đôi giày mỗi tháng. Chủ cửa hàng bằng kinh nghiệm và khảo sát thị trường nhận thấy cứ mỗi lần giảm giá 10 000 đồng trên mỗi đôi, thì số lượng bán ra tăng thêm 5 đôi mỗi tháng. Tuy nhiên, do hạn chế nguồn hàng, số lượng bán ra tối đa mỗi tháng không vượt quá 140 đôi. Biết rằng chi phí nhập mỗi đôi giày là 1 100 000 đồng và các chi phí khác không đổi. Hỏi cửa hàng nên bán mỗi đôi giày với giá bao nhiêu tiền để đạt lợi nhuận lớn nhất?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi số lần giảm giá là $x$ ($x\in\mathbb{N}$), mỗi lần giảm $10$ nghìn đồng.
- Số giày bán được là $100+5x$ (đôi). Vì $100+5x\le140$ nên $x\le8$.
Bước 2: Biểu diễn lợi nhuận theo $x$
- Lãi mỗi đôi là $1500-10x-1100=400-10x$ (nghìn đồng).
- Lợi nhuận là $L=(400-10x)(100+5x)=-50x^2+1000x+40000$ (nghìn đồng).
Bước 3: Tìm giá trị lớn nhất và kết luận
- $L-44800=-50(x^2-20x+96)=-50(x-8)(x-12)$.
- Vì $x\le8$ nên $x-8\le0$ và $x-12<0$, suy ra $(x-8)(x-12)\ge0$.
- Do đó $L\le44800$. Dấu "$=$" xảy ra khi $x=8$ (thoả mãn).
- Giá bán là $1500-10\cdot8=1420$ (nghìn đồng).
Vậy cửa hàng nên bán mỗi đôi giày với giá $1\,420\,000$ đồng.

## Bài toán tối ưu chi phí

### Bài toán tối ưu chi phí sản xuất - Dạng 1 biến

##TC Chi phí có hai phần
Phần tăng theo $x$ :: $ax$
Phần giảm theo $x$ :: $\dfrac{b}{x}$
Tổng chi phí :: $ax+\dfrac{b}{x}$, trở về dạng phân thức ở Phần 5

#### NDB01205

> càng nhiều máy (công nhân) thì tiền thiết lập tăng nhưng thời gian làm giảm, hỏi chi phí thấp nhất.

##PP
Bước 1: Gọi số máy (số công nhân) là $x$ ($x\in\mathbb{N}^{\ast}$).
Bước 2: Viết chi phí thiết lập $ax$, thời gian làm rồi chi phí theo thời gian $\dfrac{b}{x}$, cộng lại.
Bước 3: Nháp bằng Cô-si để đoán giá trị nhỏ nhất, trình bày bằng xét hiệu.

##VD
@nguồn T1090000002537
Một công ty sản xuất dụng cụ thể thao nhận được một đơn đặt hàng sản xuất $8000$ quả bóng tennis. Công ty này sở hữu một số máy móc, mỗi máy móc có thể sản xuất $30$ quả bóng trong một giờ. Chi phí thiết lập các máy này là $200$ nghìn đồng cho mỗi máy. Khi được thiết lập, hoạt động sản xuất sẽ hoàn toàn diễn ra tự động dưới sự giám sát. Số tiền phải trả cho người giám sát là $192$ nghìn đồng một giờ (người này sẽ giám sát tất cả các máy hoạt động). Số máy móc công ty nên sử dụng là bao nhiêu để chi phí sản xuất là thấp nhất?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi số máy công ty sử dụng là $x$ (máy, $x\in\mathbb{N}^{\ast}$).
Bước 2: Biểu diễn chi phí theo $x$
- Chi phí thiết lập máy là $200x$ (nghìn đồng).
- Thời gian sản xuất là $\dfrac{8000}{30x}=\dfrac{800}{3x}$ (giờ).
- Tiền trả người giám sát là $192\cdot\dfrac{800}{3x}=\dfrac{51200}{x}$ (nghìn đồng).
- Tổng chi phí là $C=200x+\dfrac{51200}{x}$ (nghìn đồng).
Bước 3: Tìm giá trị nhỏ nhất và kết luận
- $C-6400=\dfrac{200(x^2-32x+256)}{x}=\dfrac{200(x-16)^2}{x}\ge0$.
- Suy ra $C\ge6400$. Dấu "$=$" xảy ra khi $x=16$ (thoả mãn).
Vậy công ty nên sử dụng $16$ máy.

##VD
@nguồn T1090000003669
Một công ty dự định thuê một kho xưởng và điều động một số công nhân để hoàn thành đơn hàng $1000$ sản phẩm. Chi phí thuê kho xưởng được tính theo ngày với giá $3$ triệu đồng một ngày. Biết một ngày mỗi công nhân làm được $5$ sản phẩm và công ty dự định thưởng mỗi công nhân $1$ triệu đồng sau khi đơn hàng được hoàn thành. Công ty muốn tổng chi phí thuê kho xưởng và thưởng công nhân khi hoàn thành đơn hàng là nhỏ nhất. Hỏi công ty nên điều động bao nhiêu công nhân và thuê kho xưởng trong bao nhiêu ngày?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi số công nhân được điều động là $x$ (người, $x\in\mathbb{N}^{\ast}$).
Bước 2: Biểu diễn chi phí theo $x$
- Mỗi ngày làm được $5x$ (sản phẩm), số ngày thuê kho xưởng là $\dfrac{1000}{5x}=\dfrac{200}{x}$ (ngày).
- Tiền thuê kho xưởng là $3\cdot\dfrac{200}{x}=\dfrac{600}{x}$ (triệu đồng), tiền thưởng là $x$ (triệu đồng).
- Tổng chi phí là $C=x+\dfrac{600}{x}$ (triệu đồng).
Bước 3: Tìm giá trị nhỏ nhất và kết luận
- $C-49=\dfrac{x^2-49x+600}{x}=\dfrac{(x-24)(x-25)}{x}$.
- Vì $x$ là số nguyên dương nên $(x-24)(x-25)\ge0$, suy ra $C\ge49$.
- Dấu "$=$" xảy ra khi $x=24$ hoặc $x=25$.
- Với $x=24$, số ngày là $\dfrac{200}{24}$ không nguyên (loại). Với $x=25$, số ngày là $\dfrac{200}{25}=8$ (thoả mãn).
Vậy công ty nên điều động $25$ công nhân và thuê kho xưởng trong $8$ ngày.

## Bài toán thực tế nâng cao hình học

### Bài toán chu vi - diện tích

##TC Hai chiều của bài toán
Biết tổng (chu vi, hàng rào, tiền) :: hỏi tích (diện tích) lớn nhất
Biết tích (diện tích) :: hỏi tổng (chu vi, hàng rào) nhỏ nhất

#### NDB01208

> đề cho độ dài hàng rào, sợi dây hoặc số tiền, hỏi diện tích lớn nhất.

##PP
Bước 1: Gọi một cạnh là $x$, đặt điều kiện để cạnh kia dương.
Bước 2: Tính cạnh kia theo $x$ từ tổng đã cho, viết diện tích theo $x$.
Bước 3: Hoàn thành bình phương. Vẽ phác hình để không tính thừa cạnh giáp sông, giáp tường.

##VD
@nguồn T1090000004177
Ông An có $2400$ m hàng rào và muốn rào lại cánh đồng hình chữ nhật tiếp giáp với con sông. Ông không cần rào cho phía giáp bờ sông. Hỏi ông có thể rào được cánh đồng với diện tích lớn nhất là bao nhiêu?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi độ dài cạnh vuông góc với bờ sông là $x$ (m, $0<x<1200$).
Bước 2: Biểu diễn diện tích theo $x$
- Có hai cạnh vuông góc với bờ sông nên cạnh song song với bờ sông dài $2400-2x$ (m).
- Diện tích cánh đồng là $S=x(2400-2x)=-2x^2+2400x$ (m²).
Bước 3: Tìm giá trị lớn nhất và kết luận
- $S=-2(x-600)^2+720000\le720000$.
- Dấu "$=$" xảy ra khi $x=600$ (thoả mãn).
Vậy cánh đồng có diện tích lớn nhất là $720\,000$ m².

[HÌNH: h3570]

##VD
@nguồn T1090000003570
Một người nông dân chỉ có $15000000$ đồng và muốn dùng số tiền đó làm hàng rào hình chữ $E$ để rào khu đất bên bờ sông (như hình vẽ bên). Đối với hàng rào song song với bờ sông thì chi phí nguyên vật liệu là $60000$ đồng mỗi mét dài, còn đối với ba hàng rào vuông góc với bờ sông thì chi phí nguyên vật liệu là $50000$ đồng mỗi mét dài. Tìm diện tích lớn nhất của khu đất có thể rào được.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi độ dài mỗi hàng rào vuông góc với bờ sông là $x$ (m, $0<x<100$).
Bước 2: Biểu diễn diện tích theo $x$
- Ba hàng rào vuông góc với bờ sông hết $3\cdot50000x=150000x$ (đồng).
- Hàng rào song song với bờ sông dài $\dfrac{15000000-150000x}{60000}=250-\dfrac{5}{2}x$ (m).
- Diện tích khu đất là $S=x\left(250-\dfrac{5}{2}x\right)=-\dfrac{5}{2}x^2+250x$ (m²).
Bước 3: Tìm giá trị lớn nhất và kết luận
- $S=-\dfrac{5}{2}(x-50)^2+6250\le6250$.
- Dấu "$=$" xảy ra khi $x=50$ (thoả mãn).
Vậy diện tích lớn nhất của khu đất rào được là $6250$ m².

#### NDB01209

> đề cho diện tích, hỏi hàng rào ngắn nhất, trang giấy nhỏ nhất.

##PP
Bước 1: Gọi một cạnh là $x$, cạnh kia bằng diện tích chia $x$.
Bước 2: Viết đại lượng cần nhỏ nhất theo $x$. Trang giấy có lề, đất có lối đi thì cộng thêm cả hai bên.
Bước 3: Đưa về $ax+\dfrac{b}{x}$, xét hiệu để kết luận.

##VD
@nguồn ks16511.3
Trên một cánh đồng trống tiếp giáp với một bờ sông, người nông dân dự định rào lại cánh đồng hình chữ nhật để trồng cây với diện tích cần rào là 320000m2 và không cần rào phía giáp bờ sông (xem hình vẽ). Người nông dân cần chọn các kích thước cần rào như thế nào để độ dài của hàng rào là nhỏ nhất?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi độ dài cạnh vuông góc với bờ sông là $x$ (m, $x>0$).
Bước 2: Biểu diễn độ dài hàng rào theo $x$
- Cạnh song song với bờ sông dài $\dfrac{320000}{x}$ (m).
- Hàng rào dài $L=2x+\dfrac{320000}{x}$ (m).
Bước 3: Tìm giá trị nhỏ nhất và kết luận
- $L-1600=\dfrac{2(x^2-800x+160000)}{x}=\dfrac{2(x-400)^2}{x}\ge0$ vì $x>0$.
- Suy ra $L\ge1600$. Dấu "$=$" xảy ra khi $x=400$ (thoả mãn).
- Cạnh song song với bờ sông dài $\dfrac{320000}{400}=800$ (m).
Vậy cạnh vuông góc với bờ sông dài $400$ m, cạnh song song với bờ sông dài $800$ m.

##VD
@nguồn T1090000002462
Một trang tạp chí có dạng hình chữ nhật. Ban biên tập cần thiết kế sao cho lề trên và lề dưới đều là $3\ \text{cm}$, lề trái và lề phải đều là $2\ \text{cm}$ thì phần còn lại chứa chữ cũng có dạng hình chữ nhật với diện tích là $384\ \text{cm}^2$. Hỏi chiều ngang và chiều dọc tối ưu của trang tạp chí lúc đầu lần lượt là bao nhiêu để diện tích trang tạp chí là nhỏ nhất?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi chiều ngang của phần chứa chữ là $x$ (cm, $x>0$).
Bước 2: Biểu diễn diện tích trang theo $x$
- Chiều dọc của phần chứa chữ là $\dfrac{384}{x}$ (cm).
- Trang tạp chí có chiều ngang $x+4$ (cm), chiều dọc $\dfrac{384}{x}+6$ (cm).
- Diện tích trang là $S=(x+4)\left(\dfrac{384}{x}+6\right)=6x+\dfrac{1536}{x}+408$ (cm²).
Bước 3: Tìm giá trị nhỏ nhất và kết luận
- $S-600=\dfrac{6(x^2-32x+256)}{x}=\dfrac{6(x-16)^2}{x}\ge0$ vì $x>0$.
- Suy ra $S\ge600$. Dấu "$=$" xảy ra khi $x=16$ (thoả mãn).
- Chiều ngang là $16+4=20$ (cm), chiều dọc là $\dfrac{384}{16}+6=30$ (cm).
Vậy trang tạp chí có chiều ngang $20$ cm, chiều dọc $30$ cm.

### Bài toán thể tích - diện tích : Cho thể tích - hỏi diện tích

##TC Hình hộp chữ nhật đáy $a$, $b$, chiều cao $h$
Thể tích :: $V=abh$
Diện tích xung quanh :: $2(a+b)h$
Diện tích các mặt, không có nắp :: $ab+2(a+b)h$

#### NDB01210

> làm thùng, bể, hộp có thể tích cho trước, hỏi kích thước để tốn ít vật liệu nhất.

##PP
Bước 1: Gọi một cạnh đáy là $x$ ($x>0$), viết các cạnh còn lại theo $x$ nhờ thể tích.
Bước 2: Cộng diện tích đúng các mặt phải làm (có nắp không, có vách ngăn không).
Bước 3: Kết quả dạng $ax+\dfrac{b}{x}$ hoặc $x^2+\dfrac{k}{x}$ thì làm như Phần 5.

[HÌNH: h3630]

##VD
@nguồn T1090000003630
Người ta muốn thiết kế một bể cá bằng kính không có nắp với thể tích $72\ dm^3$ và chiều cao là $3\ dm$, chiều dài $b$ ($dm$), chiều rộng $a$ ($dm$). Một vách ngăn (là mặt kính) ở giữa, chia bể cá thành hai ngăn như hình vẽ. Tính $a$, $b$ để bể cá tốn ít nguyên liệu nhất (tính cả tấm kính ở giữa), coi bề dày các tấm kính như nhau và không ảnh hưởng đến thể tích của bể.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Chiều rộng là $a$ (dm, $a>0$). Vì $3ab=72$ nên chiều dài là $b=\dfrac{24}{a}$ (dm).
Bước 2: Biểu diễn diện tích kính theo $a$
- Đáy bể có diện tích $ab=24$ (dm²).
- Hai mặt theo chiều dài có diện tích $2\cdot3b=6b$ (dm²).
- Hai mặt bên và vách ngăn có diện tích $3\cdot3a=9a$ (dm²).
- Diện tích kính là $S=24+9a+6b=24+9a+\dfrac{144}{a}$ (dm²).
Bước 3: Tìm giá trị nhỏ nhất và kết luận
- $S-96=\dfrac{9(a^2-8a+16)}{a}=\dfrac{9(a-4)^2}{a}\ge0$ vì $a>0$.
- Suy ra $S\ge96$. Dấu "$=$" xảy ra khi $a=4$ (thoả mãn), khi đó $b=6$.
Vậy $a=4$ dm, $b=6$ dm.

[HÌNH: h3588]

##VD
@nguồn T1090000003588
Bác Minh đặt mua một chiếc hộp đựng quà lưu niệm có dạng hình hộp chữ nhật với mặt đáy $ABCD$ là hình vuông như hình dưới đây.
Để món quà trở nên đặc biệt, bác Minh muốn mạ bốn mặt xung quanh và mặt đáy dưới (đáy $MNPQ$) của chiếc hộp bằng kim loại quý (không mạ nắp hộp). Em hãy tìm độ dài cạnh $MN$ của mặt đáy và chiều cao $AM$ của hộp quà sao cho tổng diện tích các mặt được mạ kim loại quý của chiếc hộp là nhỏ nhất biết rằng thể tích của chiếc hộp là $4\ dm^3$.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi độ dài cạnh đáy $MN$ là $x$ (dm, $x>0$).
Bước 2: Biểu diễn diện tích cần mạ theo $x$
- Vì thể tích là $4$ dm³ nên chiều cao là $AM=\dfrac{4}{x^2}$ (dm).
- Mặt đáy dưới có diện tích $x^2$ (dm²).
- Bốn mặt xung quanh có diện tích $4x\cdot\dfrac{4}{x^2}=\dfrac{16}{x}$ (dm²).
- Tổng diện tích cần mạ là $S=x^2+\dfrac{16}{x}$ (dm²).
Bước 3: Tìm giá trị nhỏ nhất và kết luận
- $S-12=\dfrac{x^3-12x+16}{x}=\dfrac{(x-2)^2(x+4)}{x}\ge0$ vì $x>0$.
- Suy ra $S\ge12$. Dấu "$=$" xảy ra khi $x=2$ (thoả mãn), khi đó $AM=\dfrac{4}{4}=1$.
Vậy $MN=2$ dm và $AM=1$ dm.

### Bài toán thể tích - diện tích : Cho diện tích - hỏi thể tích

##TC Cắt bốn góc hình vuông cạnh $a$, mỗi góc một hình vuông cạnh $x$
Đáy hộp :: hình vuông cạnh $a-2x$
Chiều cao hộp :: $x$
Thể tích :: $x(a-2x)^2$, với $0<x<\dfrac{a}{2}$

#### NDB01211

> cắt góc rồi gấp tấm nhôm, tấm bìa thành hộp, máng, hỏi thể tích lớn nhất.

##PP
Bước 1: Gọi $x$ là độ dài cắt (hoặc độ dài cạnh đề cho), đặt điều kiện để các cạnh đều dương.
Bước 2: Viết thể tích theo $x$.
Bước 3: Nháp để đoán giá trị lớn nhất $M$, xét hiệu $V-M$. Có căn thì tìm giá trị lớn nhất của bình phương.

[HÌNH: h2480]

##VD
@nguồn T1090000002480
Cho một tấm nhôm hình vuông cạnh $12$ cm. Người ta cắt ở bốn góc của tấm nhôm đó bốn hình vuông bằng nhau, mỗi hình vuông có cạnh bằng $x$ (cm), rồi gấp tấm nhôm lại như hình vẽ bên để được một cái hộp không nắp. Tìm $x$ để thể tích của hộp là lớn nhất.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Cạnh hình vuông bị cắt là $x$ (cm, $0<x<6$).
Bước 2: Biểu diễn thể tích theo $x$
- Đáy hộp là hình vuông cạnh $12-2x$ (cm), chiều cao hộp là $x$ (cm).
- Thể tích hộp là $V=x(12-2x)^2=4x^3-48x^2+144x$ (cm³).
Bước 3: Tìm giá trị lớn nhất và kết luận
- $V-128=4(x^3-12x^2+36x-32)=4(x-2)^2(x-8)$.
- Vì $0<x<6$ nên $x-8<0$, mà $(x-2)^2\ge0$ nên $V-128\le0$, tức là $V\le128$.
- Dấu "$=$" xảy ra khi $x=2$ (thoả mãn).
Vậy $x=2$ thì thể tích của hộp lớn nhất.

[HÌNH: h3474]

##VD
@nguồn T1090000003474
Một hành lang có dạng hình lăng trụ đứng (hình vẽ). Hai mặt bên $ABB'A'$ và $ACC'A'$ là hai tấm kính hình chữ nhật dài $16$ m, rộng $4$ m. Gọi $x$ (m) là độ dài của cạnh $BC$. Tìm $x$ để thể tích không gian hành lang lớn nhất và tính giá trị lớn nhất đó.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- $BC=x$ (m). Tam giác $ABC$ có $AB=AC=4$ (m) nên $0<x<8$.
Bước 2: Biểu diễn thể tích theo $x$
- Kẻ đường cao $AH$ của tam giác $ABC$ cân tại $A$ thì $HB=HC=\dfrac{x}{2}$ (m).
- Theo định lí Pythagore: $AH=\sqrt{4^2-\dfrac{x^2}{4}}=\dfrac{\sqrt{64-x^2}}{2}$ (m).
- Diện tích đáy là $\dfrac{1}{2}\cdot x\cdot\dfrac{\sqrt{64-x^2}}{2}=\dfrac{x\sqrt{64-x^2}}{4}$ (m²).
- Thể tích là $V=16\cdot\dfrac{x\sqrt{64-x^2}}{4}=4x\sqrt{64-x^2}$ (m³).
Bước 3: Tìm giá trị lớn nhất và kết luận
- $V^2=16x^2(64-x^2)=16\left[1024-(x^2-32)^2\right]\le16\cdot1024=16384$.
- Vì $V>0$ nên $V\le128$.
- Dấu "$=$" xảy ra khi $x^2=32$, tức là $x=4\sqrt{2}$ (thoả mãn).
Vậy $x=4\sqrt{2}$ m thì thể tích lớn nhất, bằng $128$ m³.

### Hình chữ nhật nội tiếp hình tam giác

##TC Cách lập hệ thức
Có đường thẳng song song :: dùng tam giác đồng dạng để viết cạnh này theo cạnh kia
Có góc $60^\circ$, $45^\circ$, $30^\circ$ :: dùng tỉ số lượng giác

#### NDB01212

> hình chữ nhật có các đỉnh nằm trên cạnh tam giác, hoặc đường thẳng đi qua một đỉnh cố định của hình chữ nhật.

##PP
Bước 1: Gọi một cạnh là $x$, đặt điều kiện theo cạnh tam giác.
Bước 2: Dùng tam giác đồng dạng hoặc tỉ số lượng giác để tính cạnh còn lại, viết diện tích theo $x$.
Bước 3: Hoàn thành bình phương hoặc xét hiệu.

[HÌNH: h3790]

##VD
@nguồn T1090000003790
Một miếng nhôm mỏng hình tam giác đều $ABC$, cạnh bằng $16$ dm. Thợ làm bảng hiệu cắt một hình chữ nhật $MNPQ$ từ miếng nhôm trên để làm một chiếc bảng hiệu (với $M$, $N$ thuộc cạnh $BC$; $P$, $Q$ lần lượt thuộc cạnh $AC$ và $AB$). Diện tích hình chữ nhật $MNPQ$ lớn nhất bằng bao nhiêu?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi $MN=PQ=x$ (dm, $0<x<16$).
Bước 2: Biểu diễn diện tích theo $x$
- Hai tam giác vuông $BMQ$ và $CNP$ có $MQ=NP$, $\widehat{B}=\widehat{C}=60^\circ$ nên $\triangle BMQ=\triangle CNP$.
- Suy ra $BM=CN=\dfrac{16-x}{2}$ (dm).
- $MQ=BM\cdot\tan60^\circ=\dfrac{\sqrt{3}(16-x)}{2}$ (dm).
- Diện tích hình chữ nhật là $S=\dfrac{\sqrt{3}}{2}x(16-x)$ (dm²).
Bước 3: Tìm giá trị lớn nhất và kết luận
- $x(16-x)=64-(x-8)^2\le64$ nên $S\le32\sqrt{3}$.
- Dấu "$=$" xảy ra khi $x=8$ (thoả mãn).
Vậy diện tích hình chữ nhật $MNPQ$ lớn nhất bằng $32\sqrt{3}$ dm².

[HÌNH: h4082]

##VD
@nguồn T1090000004082
Nhà bác Thịnh có một cái ao nuôi cá hình chữ nhật $ABCD$ (như hình minh họa bên cạnh). Đợt này vừa có một loại cá giống mới nên bác đã giăng lưới quây lại để nuôi thử nghiệm trên một góc ao của mình. Biết rằng lưới được giăng theo một đường thẳng từ một vị trí $M$ ở bờ $AB$ đến một vị trí $N$ ở bờ $AD$ và phải đi qua một cái cọc cố định đã cắm sẵn ở vị trí $E$. Biết khoảng cách $EH$ và $EQ$ từ cọc $E$ đến bờ $AB$, $AD$ lần lượt là $5\ m$ và $12\ m$. Hỏi diện tích nhỏ nhất của phần góc ao $AMN$ mà bác Thịnh có thể quây được là bao nhiêu?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Tứ giác $AHEQ$ có ba góc vuông nên là hình chữ nhật, do đó $AH=EQ=12$ (m).
- Gọi $AM=x$ (m, $x>12$), khi đó $MH=x-12$ (m).
Bước 2: Biểu diễn diện tích theo $x$
- Vì $HE$ // $AN$ nên $\triangle MHE\backsim\triangle MAN$.
- Suy ra $\dfrac{HE}{AN}=\dfrac{MH}{MA}$, do đó $AN=\dfrac{5x}{x-12}$ (m).
- Diện tích phần góc ao là $S=\dfrac{1}{2}AM\cdot AN=\dfrac{5x^2}{2(x-12)}$ (m²).
Bước 3: Tìm giá trị nhỏ nhất và kết luận
- $S-120=\dfrac{5x^2-240x+2880}{2(x-12)}=\dfrac{5(x-24)^2}{2(x-12)}\ge0$ vì $x>12$.
- Suy ra $S\ge120$. Dấu "$=$" xảy ra khi $x=24$ (thoả mãn), khi đó $AN=10$ (m).
Vậy diện tích nhỏ nhất của phần góc ao là $120$ m².

### Hình vuông nội tiếp hình vuông

##TC Hình vuông $EFGH$ nội tiếp hình vuông $ABCD$ cạnh $a$
Bốn tam giác ở bốn góc :: bằng nhau
Đặt $AE=x$ :: $AH=BE=a-x$
Diện tích $EFGH$ :: $EH^2=x^2+(a-x)^2$

#### NDB01630

> hình vuông nhỏ có bốn đỉnh nằm trên bốn cạnh hình vuông lớn, hỏi vị trí đỉnh để diện tích (chu vi) nhỏ nhất.

##PP
Bước 1: Gọi $AE=x$, đặt điều kiện $0<x<a$.
Bước 2: Chứng minh hai tam giác ở góc bằng nhau để có $AH=BE=a-x$, tính $EH^2$ bằng định lí Pythagore.
Bước 3: Hoàn thành bình phương, kết luận vị trí của $E$.

[HÌNH: h3886]

##VD
@nguồn T1090000003886
Một mảnh đất hình vuông $ABCD$ cạnh $30$ m. Người ta xây dựng một vườn hoa dạng hình vuông $EFGH$ có các đỉnh $E$, $F$, $G$, $H$ thuộc các cạnh của hình vuông $ABCD$ (hình vẽ). Xác định vị trí điểm $E$ trên cạnh $AB$ để diện tích vườn hoa nhỏ nhất.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi $AE=x$ (m, $0<x<30$), khi đó $BE=30-x$ (m).
Bước 2: Biểu diễn diện tích vườn hoa theo $x$
- $\widehat{AHE}+\widehat{AEH}=90^\circ$ và $\widehat{BEF}+\widehat{AEH}=90^\circ$ nên $\widehat{AHE}=\widehat{BEF}$.
- Hai tam giác vuông $AEH$ và $BFE$ có $EH=EF$, $\widehat{AHE}=\widehat{BEF}$ nên $\triangle AEH=\triangle BFE$.
- Suy ra $AH=BE=30-x$ (m).
- Diện tích vườn hoa là $S=EH^2=AE^2+AH^2=x^2+(30-x)^2=2x^2-60x+900$ (m²).
Bước 3: Tìm giá trị nhỏ nhất và kết luận
- $S=2(x-15)^2+450\ge450$.
- Dấu "$=$" xảy ra khi $x=15$ (thoả mãn).
Vậy $E$ là trung điểm của $AB$ thì diện tích vườn hoa nhỏ nhất.

### Các bài hình tối ưu khác

##TC Ba đánh giá hay dùng
$x^2+y^2$ không đổi :: $xy$ lớn nhất khi $x=y$
Hình chữ nhật nội tiếp đường tròn :: đường chéo bằng đường kính
Ba điểm $C'$, $M$, $D$ :: $C'M+MD\ge C'D$, dấu "$=$" khi $M$ thuộc đoạn $C'D$

#### hcn-tron

> hình chữ nhật nằm trong nửa hình tròn, trong hình tròn, hoặc có đường chéo không đổi.

##PP
Bước 1: Gọi một cạnh là $x$, nối tâm với đỉnh nằm trên đường tròn.
Bước 2: Dùng định lí Pythagore để tính cạnh kia, viết diện tích theo $x$.
Bước 3: Có căn thì tìm giá trị lớn nhất của bình phương rồi suy ra.

[HÌNH: h3524]

##VD
@nguồn T1090000003524
Từ một miếng tôn hình bán nguyệt có bán kính $R=6$ m, một người thợ muốn cắt một hình chữ nhật $ABCD$ có diện tích lớn nhất (như hình vẽ). Hỏi chiều dài cạnh $AB$ bằng bao nhiêu để diện tích hình chữ nhật là lớn nhất?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi $O$ là tâm của nửa hình tròn, $AB=x$ (m, $0<x<6$).
Bước 2: Biểu diễn diện tích theo $x$
- Tam giác $OAB$ vuông tại $A$, $OB=6$ (m) nên $OA=\sqrt{36-x^2}$ (m).
- Hai tam giác vuông $OAB$ và $ODC$ có $OB=OC$, $AB=DC$ nên bằng nhau, suy ra $OA=OD$.
- Do đó $AD=2OA=2\sqrt{36-x^2}$ (m).
- Diện tích hình chữ nhật là $S=2x\sqrt{36-x^2}$ (m²).
Bước 3: Tìm giá trị lớn nhất và kết luận
- $S^2=4x^2(36-x^2)=4\left[324-(x^2-18)^2\right]\le4\cdot324=1296$.
- Vì $S>0$ nên $S\le36$.
- Dấu "$=$" xảy ra khi $x^2=18$, tức là $x=3\sqrt{2}$ (thoả mãn).
Vậy $AB=3\sqrt{2}$ m thì diện tích hình chữ nhật lớn nhất.

[HÌNH: h4218]

##VD
@nguồn T1090000004218
Một mảnh vườn hình chữ nhật có diện tích $961$ $m^2$, người ta muốn mở rộng $4$ phần đất sao tro tạo thành hình tròn ngoại tiếp mảnh vườn. Biết tâm hình tròn trùng với tâm hình chữ nhật (xem hình minh họa). Tính diện tích nhỏ nhất của $4$ phần đất được mở rộng.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi hai kích thước của mảnh vườn là $a$ và $b$ (m, $a,b>0$), khi đó $ab=961$.
Bước 2: Biểu diễn diện tích phần mở rộng
- Đường kính hình tròn là đường chéo hình chữ nhật, bằng $\sqrt{a^2+b^2}$ (m).
- Diện tích hình tròn là $\pi\cdot\dfrac{a^2+b^2}{4}$ (m²).
- Diện tích phần mở rộng là $S=\dfrac{\pi(a^2+b^2)}{4}-961$ (m²).
Bước 3: Tìm giá trị nhỏ nhất và kết luận
- $a^2+b^2=(a-b)^2+2ab\ge2ab=1922$.
- Suy ra $S\ge\dfrac{1922\pi}{4}-961=961\left(\dfrac{\pi}{2}-1\right)\approx548{,}5$.
- Dấu "$=$" xảy ra khi $a=b=31$ (thoả mãn).
Vậy diện tích nhỏ nhất của bốn phần đất mở rộng là $961\left(\dfrac{\pi}{2}-1\right)\approx548{,}5$ m².

#### duong-ngan

> chọn điểm $M$ trên một đường thẳng để tổng độ dài, thời gian hoặc chi phí nhỏ nhất.

##PP
Bước 1: Tổng hai đoạn thẳng $CM+MD$: lấy điểm đối xứng để $M$ nằm giữa hai điểm rồi dùng $C'M+MD\ge C'D$.
Bước 2: Hai đoạn có giá (vận tốc) khác nhau: gọi $BM=x$, viết tổng theo $x$, có chứa $\sqrt{x^2+a^2}$.
Bước 3: Đánh giá $k\sqrt{x^2+a^2}\ge mx+n$ bằng cách xét hiệu hai bình phương.

[HÌNH: h3742]

##VD
@nguồn T1090000003742
Có hai chiếc cọc cao $5$ m và $15$ m đặt vuông góc với mặt đất tại hai vị trí $A$ và $B$. Biết khoảng cách giữa hai cọc là $12$ m. Người ta đặt một cái chốt ở vị trí $M$ trên mặt đất nằm giữa hai chân cọc để giăng dây nối đến hai đỉnh $C$ và $D$ của hai cọc (như hình vẽ). Hỏi người ta phải đặt chốt ở vị trí cách $A$ một khoảng bằng bao nhiêu để tổng độ dài của hai sợi dây đó là ngắn nhất?
Bài giải:
Lấy điểm $C'$ đối xứng với $C$ qua $A$.
Vì $MA$ vuông góc với $CC'$ tại trung điểm $A$ nên $MC=MC'$.
Tổng độ dài hai sợi dây là $MC+MD=MC'+MD\ge C'D$.
Dấu "$=$" xảy ra khi $M$ thuộc đoạn thẳng $C'D$.
Khi đó $AC'$ // $BD$ nên $\triangle MAC'\backsim\triangle MBD$.
$\dfrac{AM}{BM}=\dfrac{AC'}{BD}=\dfrac{5}{15}=\dfrac{1}{3}$
$BM=3AM$, mà $AM+BM=12$ nên $4AM=12$, suy ra $AM=3$ (m).
Vậy phải đặt chốt cách $A$ một khoảng $3$ m.

[HÌNH: h3620]

##VD
@nguồn T1090000003620
Một đường dây điện được nối từ một nhà máy điện gió ở vị trí $A$, nằm sát bờ biển, đến một hòn đảo ở vị trí $C$. Khoảng cách từ vị trí $C$ đến bờ biển là đoạn thẳng $BC$ bằng $4\ km$ như hình vẽ. Bờ biển chạy thẳng từ vị trí $A$ đến vị trí $B$ với khoảng cách là $10\ km$. Chi phí lắp đặt cho $1\ km$ dây điện trên biển là $5$ tỷ đồng, còn lắp đặt $1\ km$ trên đất liền chỉ là $3$ tỷ đồng. Xác định vị trí điểm $M$ (điểm bắt đầu nối dây từ đất liền ra đảo) trên đoạn thẳng $AB$ để tổng chi phí lắp đặt là nhỏ nhất và tính giá trị nhỏ nhất đó.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi $BM=x$ (km, $0\le x\le10$), khi đó $AM=10-x$ (km).
Bước 2: Biểu diễn chi phí theo $x$
- Theo định lí Pythagore: $MC=\sqrt{x^2+16}$ (km).
- Tổng chi phí là $T=3(10-x)+5\sqrt{x^2+16}$ (tỷ đồng).
Bước 3: Tìm giá trị nhỏ nhất và kết luận
- $25(x^2+16)-(3x+16)^2=16x^2-96x+144=16(x-3)^2\ge0$.
- Vì $3x+16>0$ nên $5\sqrt{x^2+16}\ge3x+16$.
- Suy ra $T\ge30-3x+3x+16=46$.
- Dấu "$=$" xảy ra khi $x=3$ (thoả mãn), khi đó $AM=7$ (km).
Vậy điểm $M$ cách $A$ một khoảng $7$ km, chi phí nhỏ nhất là $46$ tỷ đồng.

#### toi-uu-khac

> bài hình tìm kích thước tốt nhất không thuộc các dạng trên.

##PP
Bước 1: Gọi ẩn cho kích thước thay đổi được.
Bước 2: Viết đại lượng cần tìm theo ẩn, tách phần không đổi ra ngoài.
Bước 3: Phần còn lại là tổng hoặc tích thì dùng đẳng thức $(a+b)^2=(a-b)^2+4ab$.

##VD
@nguồn T1090000004131
Một bể cá có dạng hình hộp chữ nhật có chiều cao $60cm$, chu vi đáy của bể cá bằng $180cm$. Xác định kích thước bể cá sao cho lượng nước khi đổ đầy bể là nhiều nhất. (Không tính độ dày của bể)
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi hai cạnh đáy của bể là $a$ và $b$ (cm, $a,b>0$). Chu vi đáy bằng $180$ cm nên $a+b=90$.
Bước 2: Biểu diễn thể tích
- Thể tích bể là $V=60ab$ (cm³).
Bước 3: Tìm giá trị lớn nhất và kết luận
- $4ab=(a+b)^2-(a-b)^2\le90^2=8100$ nên $ab\le2025$.
- Suy ra $V\le60\cdot2025=121500$.
- Dấu "$=$" xảy ra khi $a=b=45$ (thoả mãn).
Vậy đáy bể là hình vuông cạnh $45$ cm thì lượng nước nhiều nhất.

[HÌNH: h2512]

##VD
@nguồn T1090000002512
Bác Hoa có mảnh đất dạng hình vuông $ABCD$ diện tích $64\ \text{m}^2$, bác dự định chia mảnh đất này thành bốn phần như hình vẽ, trong đó phần đất dạng tam giác $CMN$ có diện tích không thay đổi là $2\ \text{m}^2$ sẽ dựng mái che để nghỉ ngơi, hai phần đất dạng tam giác $ADN$ và $ABM$ để trồng rau, phần còn lại để quây nuôi gà. Em hãy xác định giúp bác Hoa vị trí của các điểm $M$, $N$ trên cạnh $BC$, $CD$ sao cho diện tích đất để trồng rau là lớn nhất.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Cạnh hình vuông là $\sqrt{64}=8$ (m).
- Gọi $CM=a$, $CN=b$ (m, $0<a,b\le8$). Diện tích tam giác $CMN$ bằng $2$ m² nên $\dfrac{1}{2}ab=2$, tức là $ab=4$.
Bước 2: Biểu diễn diện tích trồng rau
- $BM=8-a$ và $DN=8-b$ (m).
- Diện tích trồng rau là $S=\dfrac{1}{2}\cdot8(8-a)+\dfrac{1}{2}\cdot8(8-b)$ (m²).
- $S=64-4(a+b)$.
Bước 3: Tìm giá trị lớn nhất và kết luận
- $(a+b)^2=(a-b)^2+4ab\ge16$, mà $a+b>0$ nên $a+b\ge4$.
- Suy ra $S\le64-16=48$. Dấu "$=$" xảy ra khi $a=b=2$ (thoả mãn).
Vậy $M$, $N$ cách $C$ một khoảng $2$ m thì diện tích trồng rau lớn nhất.

## Bài toán tối ưu doanh thu chi phí 2 biến

### Bài toán tối ưu doanh thu chi phí có miền điều kiện

##TC Lập các điều kiện
Nguyên liệu, giờ làm, số tiền có hạn :: bất đẳng thức chiều $\le$
Cần ít nhất, phải đủ chỗ :: bất đẳng thức chiều $\ge$
Số người, số xe :: số tự nhiên

#### NDB00513

> hai loại sản phẩm (hai loại thực phẩm), có từ hai giới hạn trở lên, hỏi lợi nhuận cao nhất hoặc chi phí ít nhất.

##PP
Bước 1: Gọi số lượng hai loại là $x$, $y$, viết mỗi giới hạn thành một bất đẳng thức rồi rút gọn.
Bước 2: Viết lợi nhuận (chi phí) theo $x$, $y$, tách thành tổng các vế trái đã rút gọn.
Bước 3: Cộng các bất đẳng thức, giải hệ để tìm $x$, $y$ khi dấu "$=$" xảy ra.

##VD
@nguồn ks18792.3
Một xưởng sản xuất hai loại sản phẩm, mỗi kg sản phẩm loại I cần 2kg nguyên liệu và 30 giờ để hoàn thành, đem lại mức lợi nhuận 40000 đồng. Mỗi kg sản phẩm loại II cần 4kg nguyên liệu và 15 giờ để hoàn thành, đem lại mức lợi nhuận 30 000 đồng. Xưởng có 200kg nguyên liệu và 1200 giờ làm việc. Hãy tính xem xưởng nên sản xuất mỗi loại sản phẩm bao nhiêu kg để có mức lợi nhuận cao nhất?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi số kg sản phẩm loại I, loại II lần lượt là $x$, $y$ ($x,y\ge0$).
- Nguyên liệu: $2x+4y\le200$, tức là $x+2y\le100$ (1)
- Giờ làm: $30x+15y\le1200$, tức là $2x+y\le80$ (2)
Bước 2: Biểu diễn lợi nhuận
- Lợi nhuận là $L=40x+30y$ (nghìn đồng).
- $L=\dfrac{20}{3}(x+2y)+\dfrac{50}{3}(2x+y)$.
Bước 3: Tìm giá trị lớn nhất và kết luận
- Từ (1) và (2): $L\le\dfrac{20}{3}\cdot100+\dfrac{50}{3}\cdot80=2000$.
- Dấu "$=$" xảy ra khi $x+2y=100$ và $2x+y=80$, suy ra $x=20$, $y=40$ (thoả mãn).
Vậy xưởng nên sản xuất $20$ kg sản phẩm loại I và $40$ kg sản phẩm loại II.

##VD
@nguồn ks16836.1
Một gia đình cần ít nhất 900 đơn vị protein và 400 đơn vị lipit trong thức ăn mỗi ngày. Mỗi kilôgam thịt bò chứa 800 đơn vị protein và 200 đơn vị lipit. Mỗi kilôgam thịt lợn chứa 600 đơn vị protein và 400 đơn vị lipit. Biết rằng gia đình này chỉ mua nhiều nhất là 1,6kg thịt bò và 1,1kg thịt lợn; giá tiền 1kg thịt bò là 250 nghìn đồng; 1kg thịt lợn là 160 nghìn đồng. Tìm khối lượng thịt mỗi loại mà gia đình cần mua để đảm bảo yêu cầu về lượng protein và lipit nhưng chi phí là ít nhất.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi khối lượng thịt bò, thịt lợn cần mua lần lượt là $x$, $y$ (kg, $0\le x\le1{,}6$, $0\le y\le1{,}1$).
- Protein: $800x+600y\ge900$, tức là $8x+6y\ge9$ (1)
- Lipit: $200x+400y\ge400$, tức là $x+2y\ge2$ (2)
Bước 2: Biểu diễn chi phí
- Chi phí là $T=250x+160y$ (nghìn đồng).
- $T=\dfrac{125}{4}(8x+6y)-\dfrac{55}{2}y$.
Bước 3: Tìm giá trị nhỏ nhất và kết luận
- Từ (1) và $y\le1{,}1$: $T\ge\dfrac{125}{4}\cdot9-\dfrac{55}{2}\cdot1{,}1=251$.
- Dấu "$=$" xảy ra khi $8x+6y=9$ và $y=1{,}1$, suy ra $x=0{,}3$.
- Khi đó $x+2y=2{,}5\ge2$ nên thoả mãn (2).
Vậy gia đình cần mua $0{,}3$ kg thịt bò và $1{,}1$ kg thịt lợn.

#### NDB00514

> thuê hai loại xe, hai loại phòng cho đủ số người, số xe là số tự nhiên.

##PP
Bước 1: Gọi số xe hai loại là $x$, $y$ ($x,y\in\mathbb{N}$), viết điều kiện đủ chỗ.
Bước 2: "Vừa đủ chỗ" là một phương trình: dùng chia hết để liệt kê các cặp $(x;y)$. "Ít nhất" là bất đẳng thức: tách chi phí theo các vế trái.
Bước 3: So sánh chi phí rồi kết luận.

##VD
@nguồn T1090000004036
Một công ty tổ chức cho $750$ nhân viên đi nghỉ mát. Công ty đã liên hệ với đơn vị du lịch để thuê hai loại xe: xe $35$ chỗ ngồi và $45$ chỗ ngồi (không kể lái xe). Biết rằng giá thuê xe loại $35$ chỗ ngồi là $3500000$ đồng/xe; loại $45$ chỗ ngồi là $5200000$ đồng/xe. Hỏi công ty nên thuê mỗi loại bao nhiêu xe để vừa đủ chỗ ngồi cho $750$ nhân viên và chi phí thuê xe là ít nhất?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi số xe $35$ chỗ, $45$ chỗ lần lượt là $x$, $y$ (xe, $x,y\in\mathbb{N}$).
- Vì vừa đủ chỗ cho $750$ người nên $35x+45y=750$, tức là $7x+9y=150$.
Bước 2: Tìm các cặp $(x;y)$
- $9y=150-7x$ suy ra $2y-3=147-7x-7y=7(21-x-y)$ nên $2y-3$ chia hết cho $7$.
- Vì $9y\le150$ nên $y\le16$, do đó $y=5$ hoặc $y=12$.
- Với $y=5$ thì $x=15$. Với $y=12$ thì $x=6$.
Bước 3: So sánh chi phí và kết luận
- $15$ xe $35$ chỗ và $5$ xe $45$ chỗ: $15\cdot3500000+5\cdot5200000=78\,500\,000$ (đồng).
- $6$ xe $35$ chỗ và $12$ xe $45$ chỗ: $6\cdot3500000+12\cdot5200000=83\,400\,000$ (đồng).
Vậy công ty nên thuê $15$ xe $35$ chỗ và $5$ xe $45$ chỗ.

##VD
@nguồn ks19960.3
Một trường THCS dự định tổ chức cho 350 học sinh và giáo viên của khối 9 đi dâng hương tại Đền thờ Chu Văn An bằng hai loại xe: xe 35 chỗ ngồi và 45 chỗ ngồi (không kể lái xe). Mỗi xe không ngồi quá số người quy định và có 8 lớp nên trường cần thuê ít nhất 8 xe. Biết giá thuê một xe 35 chỗ là 1,8 triệu đồng, giá thuê một xe 45 chỗ là 2,3 triệu đồng. Hỏi nhà trường cần thuê mỗi loại bao nhiêu xe để chi phí thuê xe là ít nhất?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi số xe $35$ chỗ, $45$ chỗ lần lượt là $x$, $y$ (xe, $x,y\in\mathbb{N}$).
- Thuê ít nhất $8$ xe: $x+y\ge8$ (1)
- Đủ chỗ cho $350$ người: $35x+45y\ge350$, tức là $7x+9y\ge70$ (2)
Bước 2: Biểu diễn chi phí
- Chi phí thuê xe là $T=1{,}8x+2{,}3y$ (triệu đồng).
- $T=0{,}05(x+y)+0{,}25(7x+9y)$.
Bước 3: Tìm giá trị nhỏ nhất và kết luận
- Từ (1) và (2): $T\ge0{,}05\cdot8+0{,}25\cdot70=17{,}9$.
- Dấu "$=$" xảy ra khi $x+y=8$ và $7x+9y=70$, suy ra $x=1$, $y=7$ (thoả mãn).
Vậy nhà trường cần thuê $1$ xe $35$ chỗ và $7$ xe $45$ chỗ.
