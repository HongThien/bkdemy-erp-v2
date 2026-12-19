# PHẦN 2. GIẢI BÀI TOÁN BẰNG CÁCH LẬP PHƯƠNG TRÌNH

## Giải toán bằng cách lập phương trình

### Bài toán Năng suất

##PP
Bước 1: Gọi ẩn và đặt điều kiện.
Bước 2: Biểu diễn các đại lượng theo ẩn, lập phương trình theo yêu cầu của đề bài.
Bước 3: Giải phương trình, đối chiếu điều kiện rồi kết luận.

##TC Năng suất
Khối lượng công việc :: $=$ năng suất $\cdot$ thời gian
Thời gian :: $=\dfrac{\text{khối lượng công việc}}{\text{năng suất}}$
Xong sớm $t$ giờ :: thời gian dự định $-$ thời gian thực tế $=t$
Xong chậm $t$ giờ :: thời gian thực tế $-$ thời gian dự định $=t$

#### NDB00732

> đề có "theo kế hoạch", "dự định", "thực tế", mỗi ngày làm thêm, xong trước hạn.

##PP
Bước 1: Gọi năng suất theo kế hoạch là $x$ ($x>0$).
Bước 2: Viết thời gian dự định, thời gian thực tế theo $x$. Làm vượt khối lượng thì thời gian thực tế tính theo khối lượng mới.
Bước 3: Lấy hiệu hai thời gian để lập phương trình (đổi phút ra giờ).

##VD
@nguồn T1090000002634
Giải bài toán sau bằng cách lập phương trình hoặc hệ phương trình: Theo kế hoạch một người thợ phải làm $60$ sản phẩm trong một thời gian nhất định. Nhưng do cải tiến kĩ thuật nên mỗi giờ người đó đã làm thêm được $2$ sản phẩm. Vì vậy, người thợ không những đã hoàn thành sớm hơn dự định $30$ phút mà còn làm thêm được $3$ sản phẩm. Hỏi theo kế hoạch, mỗi giờ người đó phải làm bao nhiêu sản phẩm?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi số sản phẩm mỗi giờ người đó phải làm theo kế hoạch là $x$ (sản phẩm, $x>0$).
Bước 2: Lập phương trình
- Thời gian dự định là $\dfrac{60}{x}$ (giờ).
- Thực tế mỗi giờ làm $x+2$ (sản phẩm), làm tất cả $60+3=63$ (sản phẩm).
- Thời gian thực tế là $\dfrac{63}{x+2}$ (giờ).
- Đổi $30$ phút $=\dfrac{1}{2}$ giờ. Vì xong sớm hơn dự định $30$ phút nên $\dfrac{60}{x}-\dfrac{63}{x+2}=\dfrac{1}{2}$.
Bước 3: Giải phương trình và kết luận
- $120(x+2)-126x=x(x+2)$
- $x^2+8x-240=0$
- $\Delta'=4^2+240=256>0$ nên $x_1=-4+16=12$ (thoả mãn), $x_2=-4-16=-20$ (loại).
Vậy theo kế hoạch mỗi giờ người đó phải làm $12$ sản phẩm.

##VD
@nguồn T1090000004170
Theo kế hoạch, một nông trường cao su phải khai thác $384$ tấn mủ trong một thời gian nhất định. Trên thực tế, mỗi ngày nông trường đều khai thác vượt định mức $3$ tấn nên nông trường đã khai thác được $385$ tấn và xong trước thời hạn một ngày. Hỏi theo kế hoạch mỗi ngày nông trường phải khai thác bao nhiêu tấn mủ cao su?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi số tấn mủ mỗi ngày nông trường phải khai thác theo kế hoạch là $x$ (tấn, $x>0$).
Bước 2: Lập phương trình
- Thời gian dự định là $\dfrac{384}{x}$ (ngày).
- Thực tế mỗi ngày khai thác $x+3$ (tấn), thời gian thực tế là $\dfrac{385}{x+3}$ (ngày).
- Vì xong trước thời hạn một ngày nên $\dfrac{384}{x}-\dfrac{385}{x+3}=1$.
Bước 3: Giải phương trình và kết luận
- $384(x+3)-385x=x(x+3)$
- $x^2+4x-1152=0$
- $\Delta'=2^2+1152=1156>0$ nên $x_1=-2+34=32$ (thoả mãn), $x_2=-2-34=-36$ (loại).
Vậy theo kế hoạch mỗi ngày nông trường phải khai thác $32$ tấn mủ cao su.

##VD
@nguồn ks18862.2
Để chuẩn bị quà tặng cho các em nhỏ ở Bản Én – Thanh Hóa, bạn Minh Anh dự định tự tay làm 70 chiếc kẹp tóc trong một khoảng thời gian nhất định. Nhưng thực tế, để có đủ quà cho tất cả các em, Minh Anh phải làm tổng cộng 84 chiếc. Mặc dù mỗi giờ bạn ấy đã cố gắng làm thêm 1 chiếc so với dự định, song thời gian hoàn thành toàn bộ số kẹp tóc vẫn chậm hơn so với kế hoạch ban đầu là 35 phút. Hỏi theo dự định, mỗi giờ Minh Anh làm được bao nhiêu chiếc kẹp tóc? Biết rằng năng suất làm tối đa của bạn ấy không vượt quá 10 chiếc mỗi giờ.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi số kẹp tóc mỗi giờ Minh Anh dự định làm là $x$ (chiếc, $x\in\mathbb{N}^{\ast}$, $x+1\le10$).
Bước 2: Lập phương trình
- Thời gian dự định là $\dfrac{70}{x}$ (giờ).
- Thực tế mỗi giờ làm $x+1$ (chiếc), thời gian thực tế là $\dfrac{84}{x+1}$ (giờ).
- Đổi $35$ phút $=\dfrac{7}{12}$ giờ. Vì xong chậm hơn dự định $35$ phút nên $\dfrac{84}{x+1}-\dfrac{70}{x}=\dfrac{7}{12}$.
Bước 3: Giải phương trình và kết luận
- Chia hai vế cho $7$: $\dfrac{12}{x+1}-\dfrac{10}{x}=\dfrac{1}{12}$
- $144x-120(x+1)=x(x+1)$
- $x^2-23x+120=0$
- $\Delta=(-23)^2-4\cdot120=49>0$ nên $x_1=\dfrac{23+7}{2}=15$ (loại vì $x+1\le10$), $x_2=\dfrac{23-7}{2}=8$ (thoả mãn).
Vậy theo dự định mỗi giờ Minh Anh làm được $8$ chiếc kẹp tóc.

### Bài toán Chuyển động

##TC Chuyển động
Quãng đường, vận tốc, thời gian :: $s=v\cdot t$, $v=\dfrac{s}{t}$, $t=\dfrac{s}{v}$
Đến sớm hơn :: lấy thời gian dài trừ thời gian ngắn
Đơn vị :: km, km/h thì thời gian tính bằng giờ

##TC Trên sông
Xuôi dòng :: vận tốc riêng $+$ vận tốc dòng nước
Ngược dòng :: vận tốc riêng $-$ vận tốc dòng nước
Điều kiện :: vận tốc riêng lớn hơn vận tốc dòng nước

#### NDB00729

> hai xe cùng đi một quãng đường, hoặc một xe đi rồi về · đề cho hiệu vận tốc và hiệu thời gian.

##PP
Bước 1: Gọi vận tốc nhỏ hơn là $x$ ($x>0$), vận tốc kia là $x$ cộng phần hơn.
Bước 2: Viết hai thời gian $\dfrac{s}{v}$ theo $x$, lấy hiệu để lập phương trình.
Bước 3: Giải phương trình. Đề hỏi thời gian thì tính thêm một bước.

##VD
@nguồn T1090000003472
Giải bài toán bằng cách lập phương trình
Một ô tô và một xe máy cùng khởi hành từ $A$ để đi đến $B$ với tốc độ của mỗi xe không đổi trên toàn bộ quãng đường $AB$ dài $120$ km. Do tốc độ xe ô tô lớn hơn tốc độ xe máy là $10$ km/h nên xe ô tô đến $B$ sớm hơn xe máy là $36$ phút. Tính tốc độ của mỗi xe.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi tốc độ của xe máy là $x$ (km/h, $x>0$).
- Tốc độ của ô tô là $x+10$ (km/h).
Bước 2: Lập phương trình
- Thời gian xe máy đi hết quãng đường $AB$ là $\dfrac{120}{x}$ (giờ), ô tô là $\dfrac{120}{x+10}$ (giờ).
- Đổi $36$ phút $=\dfrac{3}{5}$ giờ. Vì ô tô đến sớm hơn $36$ phút nên $\dfrac{120}{x}-\dfrac{120}{x+10}=\dfrac{3}{5}$.
Bước 3: Giải phương trình và kết luận
- $600(x+10)-600x=3x(x+10)$
- $x^2+10x-2000=0$
- $\Delta'=5^2+2000=2025>0$ nên $x_1=-5+45=40$ (thoả mãn), $x_2=-5-45=-50$ (loại).
Vậy tốc độ của xe máy là $40$ km/h, tốc độ của ô tô là $50$ km/h.

##VD
@nguồn ks15805.1
Một người đi xe đạp từ A đến B cách nhau 24 km. Khi từ B trở về A, người đó tăng vận tốc thêm 4 km/h so với lúc đi, vì vậy thời gian về ít hơn thời gian đi là 30 phút. Tính thời gian của người đi xe đạp lúc đi từ A đến B.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi vận tốc lúc đi của người đó là $x$ (km/h, $x>0$).
- Vận tốc lúc về là $x+4$ (km/h).
Bước 2: Lập phương trình
- Thời gian đi là $\dfrac{24}{x}$ (giờ), thời gian về là $\dfrac{24}{x+4}$ (giờ).
- Đổi $30$ phút $=\dfrac{1}{2}$ giờ. Vì thời gian về ít hơn thời gian đi $30$ phút nên $\dfrac{24}{x}-\dfrac{24}{x+4}=\dfrac{1}{2}$.
Bước 3: Giải phương trình và kết luận
- $48(x+4)-48x=x(x+4)$
- $x^2+4x-192=0$
- $\Delta'=2^2+192=196>0$ nên $x_1=-2+14=12$ (thoả mãn), $x_2=-2-14=-16$ (loại).
- Thời gian đi từ A đến B là $\dfrac{24}{12}=2$ (giờ).
Vậy người đó đi từ A đến B hết $2$ giờ.

#### cd-giua-chung

> đi được một đoạn thì nghỉ, tăng hoặc giảm vận tốc trên quãng đường còn lại.

##PP
Bước 1: Gọi vận tốc dự định là $x$. Chia quãng đường thành từng đoạn có vận tốc không đổi.
Bước 2: Viết thời gian của từng đoạn, cộng cả thời gian nghỉ.
Bước 3: Đến đúng hạn thì tổng thời gian thực tế bằng thời gian dự định.

##VD
@nguồn T1090000002504
Một ô tô dự định đi từ $A$ đến $B$ cách nhau $120\ \text{km}$ trong một thời gian quy định. Sau khi đi được $1$ giờ thì ô tô bị chặn bởi xe cứu hỏa $10$ phút. Do đó để đến $B$ đúng hạn xe phải tăng vận tốc thêm $6\ \text{km/h}$ trên quãng đường còn lại. Tính vận tốc lúc đầu của ô tô (đơn vị $\text{km/h}$).
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi vận tốc lúc đầu của ô tô là $x$ (km/h, $0<x<120$).
Bước 2: Lập phương trình
- Thời gian dự định là $\dfrac{120}{x}$ (giờ).
- Sau $1$ giờ ô tô đi được $x$ (km), quãng đường còn lại là $120-x$ (km).
- Thời gian đi quãng đường còn lại là $\dfrac{120-x}{x+6}$ (giờ).
- Đổi $10$ phút $=\dfrac{1}{6}$ giờ. Vì đến $B$ đúng hạn nên $1+\dfrac{1}{6}+\dfrac{120-x}{x+6}=\dfrac{120}{x}$.
Bước 3: Giải phương trình và kết luận
- $7x(x+6)+6x(120-x)=720(x+6)$
- $x^2+42x-4320=0$
- $\Delta'=21^2+4320=4761>0$ nên $x_1=-21+69=48$ (thoả mãn), $x_2=-21-69=-90$ (loại).
Vậy vận tốc lúc đầu của ô tô là $48$ km/h.

##VD
@nguồn T1090000002674
Một ô tô phải đi quãng đường $AB$ dài $120$ km trong một thời gian nhất định. Ô tô đi nửa quãng đường đầu với vận tốc lớn hơn vận tốc dự định là $5$ km/h và đi nửa quãng đường sau với vận tốc kém vận tốc dự định là $4$ km/h. Biết ô tô đến $B$ đúng dự định. Tính thời gian ô tô dự định đi quãng đường $AB$ (đơn vị: giờ).
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi vận tốc dự định của ô tô là $x$ (km/h, $x>4$).
Bước 2: Lập phương trình
- Thời gian dự định là $\dfrac{120}{x}$ (giờ). Nửa quãng đường dài $120:2=60$ (km).
- Thời gian đi nửa đầu là $\dfrac{60}{x+5}$ (giờ), nửa sau là $\dfrac{60}{x-4}$ (giờ).
- Vì ô tô đến $B$ đúng dự định nên $\dfrac{60}{x+5}+\dfrac{60}{x-4}=\dfrac{120}{x}$.
Bước 3: Giải phương trình và kết luận
- Chia hai vế cho $60$: $\dfrac{1}{x+5}+\dfrac{1}{x-4}=\dfrac{2}{x}$
- $x(2x+1)=2(x+5)(x-4)$
- $2x^2+x=2x^2+2x-40$
- $x=40$ (thoả mãn).
- Thời gian dự định là $\dfrac{120}{40}=3$ (giờ).
Vậy thời gian ô tô dự định đi quãng đường $AB$ là $3$ giờ.

#### NDB00731

> ca nô, tàu, thuyền đi xuôi dòng rồi ngược dòng · đề cho vận tốc dòng nước.

##PP
Bước 1: Gọi vận tốc riêng là $x$, điều kiện $x$ lớn hơn vận tốc dòng nước.
Bước 2: Viết thời gian xuôi dòng, thời gian ngược dòng theo $x$.
Bước 3: Cộng hai thời gian (và thời gian nghỉ nếu có) để lập phương trình.

##VD
@nguồn T1090000003522
Giải bài toán bằng cách lập phương trình hoặc hệ phương trình:
Khoảng cách giữa hai bến sông từ $A$ đến $B$ là $48$ km. Một ca nô đi từ bến $A$ đến bến $B$ rồi quay lại bến $A$. Thời gian cả đi và về là $5$ giờ. Tính vận tốc của ca nô khi nước yên lặng, biết rằng vận tốc của dòng nước là $4$ km/h.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi vận tốc của ca nô khi nước yên lặng là $x$ (km/h, $x>4$).
Bước 2: Lập phương trình
- Thời gian xuôi dòng là $\dfrac{48}{x+4}$ (giờ), ngược dòng là $\dfrac{48}{x-4}$ (giờ).
- Vì cả đi và về hết $5$ giờ nên $\dfrac{48}{x+4}+\dfrac{48}{x-4}=5$.
Bước 3: Giải phương trình và kết luận
- $48(x-4)+48(x+4)=5(x^2-16)$
- $5x^2-96x-80=0$
- $\Delta'=48^2+5\cdot80=2704>0$ nên $x_1=\dfrac{48+52}{5}=20$ (thoả mãn), $x_2=\dfrac{48-52}{5}=-\dfrac{4}{5}$ (loại).
Vậy vận tốc của ca nô khi nước yên lặng là $20$ km/h.

##VD
@nguồn T1090000003787
Lúc $6$ giờ $30$ phút sáng, một ca-nô chở hàng đi xuôi dòng từ $A$ đến $B$ dài $48$ km. Khi đến $B$, ca-nô nghỉ $30$ phút để bốc dỡ hàng sau đó lại đi ngược dòng từ $B$ đến $C$ dài $30$ km. Ca-nô đến $C$ lúc $10$ giờ $30$ phút buổi sáng cùng ngày. Tìm vận tốc của ca-nô khi nước yên lặng, biết vận tốc dòng nước là $2$ km/h và vận tốc ca-nô khi nước yên lặng không thay đổi trong suốt quá trình chuyển động của ca-nô.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi vận tốc của ca-nô khi nước yên lặng là $x$ (km/h, $x>2$).
Bước 2: Lập phương trình
- Từ $6$ giờ $30$ phút đến $10$ giờ $30$ phút là $4$ giờ, ca-nô nghỉ $30$ phút nên thời gian chạy là $4-\dfrac{1}{2}=\dfrac{7}{2}$ (giờ).
- Thời gian xuôi dòng là $\dfrac{48}{x+2}$ (giờ), ngược dòng là $\dfrac{30}{x-2}$ (giờ).
- Ta có phương trình $\dfrac{48}{x+2}+\dfrac{30}{x-2}=\dfrac{7}{2}$.
Bước 3: Giải phương trình và kết luận
- $96(x-2)+60(x+2)=7(x^2-4)$
- $7x^2-156x+44=0$
- $\Delta'=78^2-7\cdot44=5776>0$ nên $x_1=\dfrac{78+76}{7}=22$ (thoả mãn), $x_2=\dfrac{78-76}{7}=\dfrac{2}{7}$ (loại).
Vậy vận tốc của ca-nô khi nước yên lặng là $22$ km/h.

### Bài toán Công việc chung - riêng

##TC Làm chung, làm riêng
Một mình xong trong $x$ giờ :: mỗi giờ làm được $\dfrac{1}{x}$ công việc
Cùng làm xong trong $t$ giờ :: mỗi giờ cả hai làm được $\dfrac{1}{t}$ công việc
Phương trình :: $\dfrac{1}{x}+\dfrac{1}{y}=\dfrac{1}{t}$

#### NDB00733

> hai người, hai vòi nước cùng làm · đề cho thời gian làm chung và người này nhanh hơn người kia bao nhiêu giờ.

##PP
Bước 1: Gọi thời gian người làm nhanh hơn xong một mình là $x$, điều kiện $x$ lớn hơn thời gian làm chung.
Bước 2: Viết phần việc mỗi giờ của từng người, cộng lại bằng phần việc chung.
Bước 3: Giải phương trình, đối chiếu điều kiện.

##VD
@nguồn T1090000003612
Hai người làm chung một công việc thì sau $4$ giờ xong. Nếu làm một mình thì người thứ hai làm xong công việc nhanh hơn người thứ nhất là $6$ giờ. Tính thời gian mỗi người làm một mình xong công việc.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi thời gian người thứ hai làm một mình xong công việc là $x$ (giờ, $x>4$).
- Thời gian người thứ nhất làm một mình xong công việc là $x+6$ (giờ).
Bước 2: Lập phương trình
- Mỗi giờ người thứ hai làm được $\dfrac{1}{x}$, người thứ nhất làm được $\dfrac{1}{x+6}$ công việc.
- Mỗi giờ cả hai người làm được $\dfrac{1}{4}$ công việc nên $\dfrac{1}{x}+\dfrac{1}{x+6}=\dfrac{1}{4}$.
Bước 3: Giải phương trình và kết luận
- $4(x+6)+4x=x(x+6)$
- $x^2-2x-24=0$
- $\Delta'=(-1)^2+24=25>0$ nên $x_1=1+5=6$ (thoả mãn), $x_2=1-5=-4$ (loại).
Vậy người thứ nhất làm một mình xong trong $12$ giờ, người thứ hai làm một mình xong trong $6$ giờ.

##VD
@nguồn T1090000003868
Hai người cùng làm chung một công việc thì sau $3$ giờ $36$ phút làm xong. Nếu làm một mình thì người thứ nhất hoàn thành công việc sớm hơn người thứ hai là $3$ giờ. Hỏi nếu mỗi người làm một mình thì bao lâu xong công việc.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Đổi $3$ giờ $36$ phút $=\dfrac{18}{5}$ giờ.
- Gọi thời gian người thứ nhất làm một mình xong công việc là $x$ (giờ, $x>\dfrac{18}{5}$).
- Thời gian người thứ hai làm một mình xong công việc là $x+3$ (giờ).
Bước 2: Lập phương trình
- Mỗi giờ cả hai người làm được $1:\dfrac{18}{5}=\dfrac{5}{18}$ công việc.
- Ta có phương trình $\dfrac{1}{x}+\dfrac{1}{x+3}=\dfrac{5}{18}$.
Bước 3: Giải phương trình và kết luận
- $18(x+3)+18x=5x(x+3)$
- $5x^2-21x-54=0$
- $\Delta=(-21)^2+4\cdot5\cdot54=1521>0$ nên $x_1=\dfrac{21+39}{10}=6$ (thoả mãn), $x_2=\dfrac{21-39}{10}=-\dfrac{9}{5}$ (loại).
Vậy người thứ nhất làm một mình xong trong $6$ giờ, người thứ hai làm một mình xong trong $9$ giờ.

### Bài toán về Lãi suất

##TC Gửi $A$ đồng, lãi suất $x\%$ một kì, lãi nhập vào gốc
Sau $1$ kì :: $A\left(1+\dfrac{x}{100}\right)$
Sau $2$ kì, lãi suất không đổi :: $A\left(1+\dfrac{x}{100}\right)^2$
Kì sau đổi sang $y\%$ :: $A\left(1+\dfrac{x}{100}\right)\left(1+\dfrac{y}{100}\right)$

#### NDB00734

> gửi tiết kiệm, vay ngân hàng hai kì liên tiếp, lãi kì trước nhập vào gốc.

##PP
Bước 1: Gọi lãi suất là $x\%$ ($x>0$), hoặc gọi số tiền gửi nếu đề đã cho lãi suất.
Bước 2: Viết số tiền sau từng kì, cho bằng số tiền nhận được (phải trả).
Bước 3: Giải phương trình, chọn giá trị dương.

##VD
@nguồn ks15795.2
Cô Dương gửi tiết kiệm 100 triệu đồng kì hạn 1 năm ở một ngân hàng. Sau kì hạn 1 năm, do chưa có nhu cầu sử dụng nên cô Dương không rút tiền ra mà tiếp tục đem (cả gốc và lãi sau năm đầu tiên) gửi 1 năm nữa, với lãi suất như cũ. Sau 2 năm, cô Dương rút tiền ra thì nhận được 110 250 000 đồng cả vốn lẫn lãi. Hỏi lãi suất gửi tiết kiệm cho kì hạn 1 năm của ngân hàng đó là bao nhiêu?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi lãi suất tiết kiệm kì hạn $1$ năm là $x\%$ ($x>0$).
Bước 2: Lập phương trình
- Sau $1$ năm, cô Dương có $100\left(1+\dfrac{x}{100}\right)$ (triệu đồng).
- Sau $2$ năm, cô Dương có $100\left(1+\dfrac{x}{100}\right)^2$ (triệu đồng).
- Đổi $110\,250\,000$ đồng $=110{,}25$ triệu đồng. Ta có phương trình $100\left(1+\dfrac{x}{100}\right)^2=110{,}25$.
Bước 3: Giải phương trình và kết luận
- $\left(1+\dfrac{x}{100}\right)^2=1{,}1025$
- $1+\dfrac{x}{100}=1{,}05$ (vì $1+\dfrac{x}{100}>0$)
- $x=5$ (thoả mãn).
Vậy lãi suất gửi tiết kiệm kì hạn $1$ năm là $5\%$.

##VD
@nguồn ks16752.1
Bác Châu vay 20 000 000 đồng của ngân hàng để làm kinh tế. Trong một năm đầu bác chưa trả được nên số tiền lãi trong năm đầu được chuyển thành vốn để tính lãi năm sau. Sau 2 năm bác Châu phải trả là 22 575 000 đồng. Hỏi lãi suất cho vay là bao nhiêu phần trăm trong một năm đầu? Biết rằng lãi suất năm thứ hai tăng 50% so với lãi suất năm đầu.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi lãi suất cho vay năm đầu là $x\%$ ($x>0$).
- Lãi suất năm thứ hai tăng $50\%$ nên là $1{,}5x\%$.
Bước 2: Lập phương trình
- Sau năm đầu, số tiền nợ là $20\left(1+\dfrac{x}{100}\right)$ (triệu đồng).
- Sau năm thứ hai, số tiền nợ là $20\left(1+\dfrac{x}{100}\right)\left(1+\dfrac{1{,}5x}{100}\right)$ (triệu đồng).
- Đổi $22\,575\,000$ đồng $=22{,}575$ triệu đồng. Ta có phương trình $20\left(1+\dfrac{x}{100}\right)\left(1+\dfrac{1{,}5x}{100}\right)=22{,}575$.
Bước 3: Giải phương trình và kết luận
- $(100+x)(100+1{,}5x)=11287{,}5$
- $1{,}5x^2+250x-1287{,}5=0$
- $3x^2+500x-2575=0$
- $\Delta'=250^2+3\cdot2575=70225>0$ nên $x_1=\dfrac{-250+265}{3}=5$ (thoả mãn), $x_2=\dfrac{-250-265}{3}<0$ (loại).
Vậy lãi suất cho vay năm đầu là $5\%$.

### Bài toán Hình học

##TC Hình chữ nhật có hai cạnh $a$, $b$
Chu vi :: $2(a+b)$
Diện tích :: $ab$
Đường chéo $d$ :: $d^2=a^2+b^2$

#### NDB04113

> mảnh đất hình chữ nhật, cho diện tích hoặc đường chéo, hỏi kích thước.

##PP
Bước 1: Gọi một cạnh là $x$ ($x>0$), viết cạnh kia theo $x$.
Bước 2: Lập phương trình từ diện tích hoặc từ định lí Pythagore.
Bước 3: Giải phương trình, trả lời đúng đại lượng đề hỏi.

##VD
@nguồn T1090000002586
Một sân khấu hình chữ nhật có các kích thước như hình dưới (đường chéo dài $10\ \text{m}$, hai cạnh dài $x\ \text{m}$ và $(x+2)\ \text{m}$). Hãy tìm chiều dài, chiều rộng của sân khấu.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Hai cạnh của sân khấu là $x$ (m) và $x+2$ (m), điều kiện $x>0$.
Bước 2: Lập phương trình
- Đường chéo dài $10$ m nên theo định lí Pythagore: $x^2+(x+2)^2=10^2$.
Bước 3: Giải phương trình và kết luận
- $2x^2+4x-96=0$
- $x^2+2x-48=0$
- $\Delta'=1^2+48=49>0$ nên $x_1=-1+7=6$ (thoả mãn), $x_2=-1-7=-8$ (loại).
Vậy sân khấu có chiều dài $8$ m, chiều rộng $6$ m.

##VD
@nguồn T1090000004244
Một mảnh đất hình chữ nhật có diện tích là $600\ m^2$. Nếu tăng chiều rộng thêm $4\ m$ và giảm chiều dài đi $5\ m$ thì diện tích mảnh đất không đổi. Tính chu vi mảnh đất đó.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi chiều rộng của mảnh đất là $x$ (m, $x>0$). Chiều dài là $\dfrac{600}{x}$ (m).
Bước 2: Lập phương trình
- Sau khi thay đổi, chiều rộng là $x+4$ (m), chiều dài là $\dfrac{600}{x}-5$ (m).
- Vì diện tích không đổi nên $(x+4)\left(\dfrac{600}{x}-5\right)=600$.
Bước 3: Giải phương trình và kết luận
- $(x+4)(600-5x)=600x$
- $x^2+4x-480=0$
- $\Delta'=2^2+480=484>0$ nên $x_1=-2+22=20$ (thoả mãn), $x_2=-2-22=-24$ (loại).
- Chiều dài là $\dfrac{600}{20}=30$ (m).
Vậy chu vi mảnh đất là $2(20+30)=100$ m.

### Bài toán Chia đều

##TC Chia đều
Mỗi phần :: $=\dfrac{\text{tổng}}{\text{số phần}}$
Thêm số phần :: mỗi phần giảm đi
Bớt số phần :: mỗi phần tăng lên

#### NDB04115

> chia hàng cho số xe, chia việc cho số người, xếp ghế theo dãy · số xe, số người thay đổi thì mỗi phần thay đổi.

##PP
Bước 1: Gọi số xe (số người, số dãy) lúc đầu là $x$, điều kiện $x\in\mathbb{N}^{\ast}$.
Bước 2: Viết mỗi phần lúc đầu và lúc sau theo $x$, lấy hiệu để lập phương trình.
Bước 3: Giải phương trình, chọn nghiệm là số nguyên dương.

##VD
@nguồn T1090000003497
Để chở hết $120$ tấn hàng ủng hộ đồng bào miền Trung khắc phục hậu quả của cơn bão Yagi, một đội tình nguyện dự định dùng một số xe cùng loại. Lúc sắp khởi hành thì đội được bổ sung thêm $5$ xe cùng loại nên mỗi xe chở ít hơn $2$ tấn hàng so với dự định. Hỏi lúc đầu đội có bao nhiêu xe?
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi số xe lúc đầu của đội là $x$ (xe, $x\in\mathbb{N}^{\ast}$).
Bước 2: Lập phương trình
- Lúc đầu mỗi xe dự định chở $\dfrac{120}{x}$ (tấn).
- Lúc sau có $x+5$ (xe), mỗi xe chở $\dfrac{120}{x+5}$ (tấn).
- Vì mỗi xe chở ít hơn $2$ tấn nên $\dfrac{120}{x}-\dfrac{120}{x+5}=2$.
Bước 3: Giải phương trình và kết luận
- $60(x+5)-60x=x(x+5)$
- $x^2+5x-300=0$
- $\Delta=5^2+4\cdot300=1225>0$ nên $x_1=\dfrac{-5+35}{2}=15$ (thoả mãn), $x_2=\dfrac{-5-35}{2}=-20$ (loại).
Vậy lúc đầu đội có $15$ xe.

##VD
@nguồn T1090000004251
Một tổ công nhân phải làm $144$ dụng cụ. Do $3$ công nhân chuyển đi làm việc khác nên mỗi người còn lại phải làm thêm $4$ dụng cụ. Tính số công nhân lúc đầu của tổ nếu năng suất của mỗi người là như nhau.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi số công nhân lúc đầu của tổ là $x$ (người, $x\in\mathbb{N}^{\ast}$, $x>3$).
Bước 2: Lập phương trình
- Lúc đầu mỗi người phải làm $\dfrac{144}{x}$ (dụng cụ).
- Lúc sau còn $x-3$ (người), mỗi người phải làm $\dfrac{144}{x-3}$ (dụng cụ).
- Vì mỗi người phải làm thêm $4$ dụng cụ nên $\dfrac{144}{x-3}-\dfrac{144}{x}=4$.
Bước 3: Giải phương trình và kết luận
- $36x-36(x-3)=x(x-3)$
- $x^2-3x-108=0$
- $\Delta=(-3)^2+4\cdot108=441>0$ nên $x_1=\dfrac{3+21}{2}=12$ (thoả mãn), $x_2=\dfrac{3-21}{2}=-9$ (loại).
Vậy lúc đầu tổ có $12$ công nhân.

### Bài toán về Số

##TC Viết hai số theo một ẩn
Hai số tự nhiên liên tiếp :: $x$ và $x+1$
Hai số hơn kém nhau $k$ :: $x$ và $x+k$
Hai số có tổng bằng $k$ :: $x$ và $k-x$

#### NDB04116

> đề cho hai số liên tiếp, hai số hơn kém nhau, kèm tích hoặc tổng các bình phương.

##PP
Bước 1: Gọi một số là $x$, viết số kia theo $x$, đặt điều kiện (số tự nhiên, số nguyên).
Bước 2: Lập phương trình theo tích hoặc tổng các bình phương.
Bước 3: Giải phương trình, đối chiếu điều kiện.

##VD
@nguồn dc22.14
Tích của hai số tự nhiên liên tiếp lớn hơn tổng của chúng là 109. Tìm hai số đó.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi số bé là $x$ ($x\in\mathbb{N}$). Số lớn là $x+1$.
Bước 2: Lập phương trình
- Tích của hai số là $x(x+1)$, tổng của hai số là $2x+1$.
- Vì tích lớn hơn tổng là $109$ nên $x(x+1)-(2x+1)=109$.
Bước 3: Giải phương trình và kết luận
- $x^2-x-110=0$
- $\Delta=(-1)^2+4\cdot110=441>0$ nên $x_1=\dfrac{1+21}{2}=11$ (thoả mãn), $x_2=\dfrac{1-21}{2}=-10$ (loại).
Vậy hai số cần tìm là $11$ và $12$.

##VD
@nguồn dc10.47
Tìm hai số tự nhiên, biết rằng số lớn hơn số bé 5 đơn vị và tổng các bình phương của chúng bằng 4153.
Bài giải:
Bước 1: Gọi ẩn và đặt điều kiện
- Gọi số bé là $x$ ($x\in\mathbb{N}$). Số lớn là $x+5$.
Bước 2: Lập phương trình
- Vì tổng các bình phương bằng $4153$ nên $x^2+(x+5)^2=4153$.
Bước 3: Giải phương trình và kết luận
- $2x^2+10x-4128=0$
- $x^2+5x-2064=0$
- $\Delta=5^2+4\cdot2064=8281>0$ nên $x_1=\dfrac{-5+91}{2}=43$ (thoả mãn), $x_2=\dfrac{-5-91}{2}=-48$ (loại).
Vậy hai số cần tìm là $43$ và $48$.
