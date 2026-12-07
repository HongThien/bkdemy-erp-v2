luat: 6bbed6fa1f75
# ĐỀ | Đề cương ôn tập cuối học kì 1 Toán 6 năm 2026-2027 — THCS Tây Mỗ, Hà Nội
nam: 2026
bo_sach: KNTT
kieu: de_cuong

## PHẦN 3 | Phần B. III. Một số bài tập nâng cao | tu_luan

### Bài 13a | kho=dai | loai=tu_luan | dap_an=— | dang=NDB00388 | chac=cao
**Đề:** Chứng minh rằng các cặp sau đây là nguyên tố cùng nhau, với mọi số tự nhiên $n$:
$n+3$ và $n+4$

**Phần 1. Hướng dẫn**

**Mấu chốt:** hai biểu thức có cùng hệ số của $n$ nên lấy hiệu là mất $n$; hiệu là một số cụ thể giúp tìm ước chung lớn nhất.

**Bước 1.** Gọi $d$ là ước chung lớn nhất của hai biểu thức rồi ghi rằng cả hai biểu thức đều chia hết cho $d$.

**Bước 2.** Nhận xét hệ số của $n$ ở hai biểu thức bằng nhau, nên chỉ cần lấy biểu thức lớn trừ biểu thức bé để $n$ mất đi.

**Bước 3.** Dùng tính chất chia hết của hiệu để suy ra hiệu vừa tìm chia hết cho $d$, từ đó xác định được $d$.

**Bước 4.** Kết luận hai biểu thức nguyên tố cùng nhau vì ước chung lớn nhất của chúng chỉ có thể là 1.

**Chú ý:** chỉ kết luận được khi hiệu bằng đúng 1; hiệu lớn hơn 1 thì chưa đủ để nói hai biểu thức nguyên tố cùng nhau.

**Phần 2. Trình bày**

Gọi $d=\text{ƯCLN}(n+3,n+4)$ với $d\in\mathbb{N}^*$.

$\begin{cases}n+3\vdots d\\n+4\vdots d\end{cases}$

$\Rightarrow (n+4)-(n+3)\vdots d$

$\Rightarrow 1\vdots d$

$\Rightarrow d=1$.

Vậy $n+3$ và $n+4$ là hai số nguyên tố cùng nhau.

### Bài 13b | kho=dai | loai=tu_luan | dap_an=— | dang=NDB00390 | chac=cao
**Đề:** Chứng minh rằng các cặp sau đây là nguyên tố cùng nhau, với mọi số tự nhiên $n$:
$2n+5$ và $3n+7$

**Phần 1. Hướng dẫn**

**Mấu chốt:** hệ số của $n$ ở hai biểu thức khác nhau, nên nhân mỗi biểu thức với một số thích hợp để hai hệ số bằng nhau rồi lấy hiệu.

**Bước 1.** Gọi $d$ là ước chung lớn nhất của hai biểu thức rồi ghi rằng cả hai biểu thức đều chia hết cho $d$.

**Bước 2.** Tìm bội chung nhỏ nhất của hai hệ số của $n$, từ đó biết cần nhân mỗi biểu thức với số nào để hai hệ số bằng nhau.

**Bước 3.** Nhân cả hằng số lẫn hệ số của $n$ ở mỗi biểu thức, vì một số chia hết cho $d$ thì tích của nó với số tự nhiên bất kì cũng chia hết cho $d$.

**Bước 4.** Lấy hai tích vừa có trừ cho nhau để $n$ mất đi, rồi dựa vào hiệu đó kết luận về $d$.

**Chú ý:** phải nhân cả hằng số của biểu thức, đừng chỉ nhân hệ số của $n$; hiệu khác 1 thì chưa kết luận được.

**Phần 2. Trình bày**

Gọi $d=\text{ƯCLN}(2n+5,3n+7)$ với $d\in\mathbb{N}^*$.

$\begin{cases}2n+5\vdots d\\3n+7\vdots d\end{cases}$

$\Rightarrow \begin{cases}3.(2n+5)\vdots d\\2.(3n+7)\vdots d\end{cases}$

$\Rightarrow \begin{cases}6n+15\vdots d\\6n+14\vdots d\end{cases}$

$\Rightarrow (6n+15)-(6n+14)\vdots d$

$\Rightarrow 1\vdots d$

$\Rightarrow d=1$.

Vậy $2n+5$ và $3n+7$ là hai số nguyên tố cùng nhau.

### Bài 14a | kho=dai | loai=tu_luan | dap_an=$n\in\{-10;-2;-1;7\}$ | dang=NDB01327 | chac=cao
**Đề:** Tìm tất cả các số nguyên $n$, biết:
$4n+23$ chia hết cho $2n+3$.

**Phần 1. Hướng dẫn**

**Mấu chốt:** tách số bị chia thành một bội của số chia cộng với một số cố định, rồi đưa về số chia là ước của số cố định đó.

**Bước 1.** So sánh hệ số của $n$ ở số bị chia với hệ số ở số chia để biết cần nhân số chia với số nguyên nào cho hai hệ số bằng nhau.

**Bước 2.** Lấy số bị chia trừ đi phần vừa nhân, được một số nguyên cố định; phần nhân đã chia hết cho số chia nên điều kiện đề bài đưa về số cố định đó chia hết cho số chia.

**Bước 3.** Viết số chia thuộc tập các ước của số cố định đó, lấy cả ước âm vì $n$ là số nguyên.

**Bước 4.** Cho số chia bằng từng ước rồi tìm $n$ như tìm số hạng chưa biết; giá trị không nguyên thì loại.

**Chú ý:** hệ số của $n$ ở số chia lớn hơn 1 nên phải kiểm tra từng ước xem $n$ có là số nguyên hay không.

**Phần 2. Trình bày**

Ta có $2.(2n+3)=4n+6\vdots(2n+3)$.

Hiệu $(4n+23)-2.(2n+3)=17$.

Vì $(4n+23)\vdots(2n+3)$ và $2.(2n+3)\vdots(2n+3)$ nên $17\vdots(2n+3)$.

Suy ra $2n+3\in\text{Ư}(17)=\{-17;-1;1;17\}$.

Với $2n+3=1$ thì $2n=1-3=-2$, suy ra $n=-1$.

Với $2n+3=-1$ thì $2n=-1-3=-4$, suy ra $n=-2$.

Với $2n+3=17$ thì $2n=17-3=14$, suy ra $n=7$.

Với $2n+3=-17$ thì $2n=-17-3=-20$, suy ra $n=-10$.

Cả bốn giá trị đều là số nguyên.

Vậy $n\in\{-10;-2;-1;7\}$.

### Bài 14b | kho=dai | loai=tu_luan | dap_an=$n\in\{-17;-7;-2;-1;1;2;4;5;7;8;13;23\}$ | dang=NDB01327 | chac=cao
**Đề:** Tìm tất cả các số nguyên $n$, biết:
$3n+11$ chia hết cho $n-3$.

**Phần 1. Hướng dẫn**

**Mấu chốt:** tách số bị chia thành một bội của số chia cộng với một số cố định, rồi đưa về số chia là ước của số cố định đó.

**Bước 1.** So sánh hệ số của $n$ ở số bị chia với hệ số ở số chia để biết cần nhân số chia với số nguyên nào cho hai hệ số bằng nhau.

**Bước 2.** Lấy số bị chia trừ đi phần vừa nhân, được một số nguyên cố định; phần nhân đã chia hết cho số chia nên điều kiện đề bài đưa về số cố định đó chia hết cho số chia.

**Bước 3.** Viết số chia thuộc tập các ước của số cố định đó, lấy cả ước âm, rồi liệt kê đủ các ước.

**Bước 4.** Cho số chia bằng từng ước rồi tìm $n$ như tìm số bị trừ chưa biết; hệ số của $n$ ở số chia là 1 nên mọi ước đều cho $n$ nguyên.

**Chú ý:** ước âm cũng cho nghiệm, nên số nghiệm bằng số ước nguyên của số cố định.

**Phần 2. Trình bày**

Ta có $3.(n-3)=3n-9\vdots(n-3)$.

Hiệu $(3n+11)-3.(n-3)=20$.

Vì $(3n+11)\vdots(n-3)$ và $3.(n-3)\vdots(n-3)$ nên $20\vdots(n-3)$.

Suy ra $n-3\in\text{Ư}(20)=\{\pm 1;\pm 2;\pm 4;\pm 5;\pm 10;\pm 20\}$.

Với $n-3=1$ thì $n=1+3=4$.

Với $n-3=-1$ thì $n=-1+3=2$.

Với $n-3=2$ thì $n=2+3=5$.

Với $n-3=-2$ thì $n=-2+3=1$.

Với $n-3=4$ thì $n=4+3=7$.

Với $n-3=-4$ thì $n=-4+3=-1$.

Với $n-3=5$ thì $n=5+3=8$.

Với $n-3=-5$ thì $n=-5+3=-2$.

Với $n-3=10$ thì $n=10+3=13$.

Với $n-3=-10$ thì $n=-10+3=-7$.

Với $n-3=20$ thì $n=20+3=23$.

Với $n-3=-20$ thì $n=-20+3=-17$.

Vậy $n\in\{-17;-7;-2;-1;1;2;4;5;7;8;13;23\}$.

### Bài 15 | kho=dai | loai=tu_luan | dap_an=$(a;b)\in\{(6;66);(30;42);(42;30);(66;6)\}$ | dang=NDB00416 | chac=cao
**Đề:** Tìm tất cả các cặp số tự nhiên $(a,b)$ sao cho $\text{ƯCLN}(a,b)=6$ và $a+b=72$.

**Phần 1. Hướng dẫn**

**Mấu chốt:** ƯCLN bằng 6 nên hai số cùng chia hết cho 6; viết mỗi số là 6 nhân một thừa số rồi dùng tổng để tìm hai thừa số đó.

**Bước 1.** Đặt $a$ và $b$ bằng 6 nhân với hai số tự nhiên khác 0 nguyên tố cùng nhau, vì ƯCLN của hai số là 6.

**Bước 2.** Dùng tổng đề cho để tìm tổng của hai thừa số mới, bằng cách chia tổng $a+b$ cho 6.

**Bước 3.** Liệt kê các cặp thừa số có tổng đó, rồi loại những cặp có ước chung lớn hơn 1 vì chúng không nguyên tố cùng nhau.

**Bước 4.** Nhân các thừa số còn lại với 6 để được $a$ và $b$; đề không đòi thứ tự nên đổi chỗ hai số cũng là một nghiệm.

**Chú ý:** các cặp có tổng đúng chưa chắc nguyên tố cùng nhau, nên không được bỏ bước loại.

**Phần 2. Trình bày**

Vì $\text{ƯCLN}(a,b)=6$ nên $a=6.m$, $b=6.n$ với $m,n\in\mathbb{N}^*$ và $m$, $n$ nguyên tố cùng nhau.

Vì $a+b=72$ nên $6.m+6.n=6.(m+n)=72$, suy ra $m+n=72:6=12$.

Các cặp $(m;n)$ có $m<n$ và $m+n=12$ là $(1;11)$, $(2;10)$, $(3;9)$, $(4;8)$, $(5;7)$.

Loại $(2;10)$, $(3;9)$, $(4;8)$ vì có ước chung lớn hơn 1 (lần lượt là 2, 3, 4).

Còn $(m;n)\in\{(1;11);(5;7)\}$.

Với $(m;n)=(1;11)$ thì $a=6.1=6$, $b=6.11=66$.

Với $(m;n)=(5;7)$ thì $a=6.5=30$, $b=6.7=42$.

Đề không đòi $a<b$ nên đổi chỗ $a$, $b$ ta cũng được nghiệm: $(66;6)$ và $(42;30)$.

Vậy $(a;b)\in\{(6;66);(30;42);(42;30);(66;6)\}$.

### Bài 16 | kho=dai | loai=tra_loi_ngan | dap_an=3 | dang=NDB00394 | chac=cao
**Đề:** Tìm số nguyên tố $p$ sao cho $p+4$ và $p+8$ là các số nguyên tố.

**Phần 1. Hướng dẫn**

**Mấu chốt:** ba số $p$, $p+4$, $p+8$ có số dư khác nhau khi chia cho 3, nên xét $p$ theo số dư khi chia cho 3 để tìm biểu thức chia hết cho 3.

**Bước 1.** Xét riêng trường hợp $p$ bằng 3 bằng cách thay vào rồi kiểm tra các số còn lại có là số nguyên tố hay không.

**Bước 2.** Với $p$ khác 3 thì $p$ không chia hết cho 3, nên $p$ chia 3 dư 1 hoặc dư 2; viết $p$ dưới dạng $3k+1$ hoặc $3k+2$.

**Bước 3.** Ở mỗi dạng, chỉ ra một trong hai biểu thức $p+4$ và $p+8$ viết được thành 3 nhân một số nên chia hết cho 3.

**Bước 4.** Chú ý biểu thức đó phải lớn hơn 3 thì mới là hợp số, rồi loại hai dạng này và kết luận.

**Chú ý:** số $k$ ở dạng $3k+2$ có thể bằng 0 (ứng với $p=2$), còn ở dạng $3k+1$ thì $k$ phải khác 0.

**Phần 2. Trình bày**

TH1: $p=3$.

$\begin{cases}p+4=3+4=7\\p+8=3+8=11\end{cases}$ đều là số nguyên tố (thỏa mãn).

TH2: $p\neq 3$.

Vì $p$ là số nguyên tố khác 3 nên $p\not\vdots 3$, suy ra $p$ chia 3 dư 1 hoặc dư 2.

Nếu $p$ chia 3 dư 1 thì $p=3k+1$ (với $k\in\mathbb{N}^*$).

$\Rightarrow p+8=3k+1+8=3k+9=3.(k+3)\vdots 3$

Mà $p+8>3$ nên $p+8$ là hợp số (loại).

Nếu $p$ chia 3 dư 2 thì $p=3k+2$ (với $k\in\mathbb{N}$).

$\Rightarrow p+4=3k+2+4=3k+6=3.(k+2)\vdots 3$

Mà $p+4>3$ nên $p+4$ là hợp số (loại).

Vậy chỉ có $p=3$ thỏa mãn.

## GHI CHÚ CHO NGƯỜI DUYỆT

- Khúc p7 gồm Bài 13a, 13b, 14a, 14b, 15, 16 (6 câu). Không câu nào bị bỏ.
- Dạng bản đồ: 13a NDB00388 (hệ số của $n$ bằng nhau) · 13b NDB00390 (nhân hệ số cả hai biểu thức) · 14a, 14b NDB01327 (nhóm Số nguyên: hệ số tử chia hết hệ số mẫu, lấy ước nguyên cả ước âm) · 15 NDB00416 (ƯCLN và tổng) · 16 NDB00394 (nhóm xét số dư khi chia cho 3).
- Bài 14 đề cho $n$ là số nguyên nên đã chọn nhóm Số nguyên (NNB01639), không chọn nhóm số tự nhiên (NNB00911); theo luật Khối 6, ước xét trong $\mathbb{Z}$ và lấy cả ước âm.
- Bài 15 đề in $(a,b)$ không đòi $a<b$ nên đáp số liệt kê cả hai thứ tự.
- Bài 16 đáp số là một số nên nhập `tra_loi_ngan` dù nằm ở phần tự luận (§A10).
- Phạm vi kiến thức đã áp: ước chung lớn nhất, tính chất chia hết của hiệu, ước nguyên, số nguyên tố, xét số dư khi chia cho 3; không dùng thuật toán Euclid, hằng đẳng thức hay phương trình.
