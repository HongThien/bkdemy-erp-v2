### VHB2-238 → HH00129
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §16 BT 238@p92 (giải p207) · bài tập
**sach:** Sách chứng minh $\widehat{E}=\widehat{A_2}=\widehat{A_1}$ rồi g.g, ý b nhân chéo ra $a^2=b^2+c^2$ (một cách chứng minh định lí Pythagore). Kho đi đúng hướng sách, viết rõ vì sao $\widehat{DAE}=90^\circ$ (trung tuyến $AC$ bằng nửa $DE$).
**cong_cu:** đồng dạng g.g · định lí đảo của trung tuyến ứng với cạnh huyền
**loai:** nhieu_y
**loi_dan:**
Cho tam giác $ABC$ vuông tại $A$ (cạnh huyền $CB$). Trên cạnh $CB$ lấy điểm $D$ sao cho $CD=CA$. Gọi $E$ là điểm đối xứng với $D$ qua $C$.
**hinh:** VHB2-238.png
#### y a
**loai_cau:** tu_luan
**cau_hoi:** Chứng minh rằng hai tam giác $ABD$ và $EBA$ đồng dạng.
**da_biet:**
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Hai tam giác $ABD$, $EBA$ có góc $B$ chung nên chỉ cần $\widehat{BAD}=\widehat{BEA}$. Vì $CA=CD=CE$ nên trung tuyến $AC$ bằng nửa $DE$, suy ra $\widehat{DAE}=90^\circ=\widehat{BAC}$; hai góc vuông này cùng chứa góc $CAD$ nên $\widehat{BAD}=\widehat{CAE}$, mà $\widehat{CAE}=\widehat{CEA}$ do $\triangle CAE$ cân.

- n1 | - | $\widehat{CAE}=\widehat{CEA}$ | gt | $\triangle CAE$ cân tại $C$ vì $CE=CD=CA$
- n2 | - | $\widehat{DAE}=90^\circ$ | gt | $AC=CD=CE=\dfrac{1}{2}DE$ nên $\triangle ADE$ vuông tại $A$ (định lí đảo của trung tuyến ứng với cạnh huyền)
- n3 | - | $\widehat{BAD}=\widehat{CAE}$ | n2, gt | $\widehat{BAC}$ và $\widehat{DAE}$ đều bằng $90^\circ$ và cùng chứa $\widehat{CAD}$
- n4 | - | $\widehat{BAD}=\widehat{BEA}$ | n1, n3 | $\widehat{CEA}=\widehat{BEA}$ vì tia $EC$ trùng tia $EB$
- n5 | - | $\triangle ABD\backsim\triangle EBA$ | n4, gt | (g.g): $\widehat{B}$ chung và $\widehat{BAD}=\widehat{BEA}$

**Phần 2. Trình bày**

[[so-do:n1]]
Vì $E$ đối xứng với $D$ qua $C$ (gt)
nên $C$ là trung điểm của $DE$, suy ra $CE=CD$.
Mà $CD=CA$ (gt)
nên $CE=CA$.
Xét $\triangle CAE$ có $CE=CA$
nên $\triangle CAE$ cân tại $C$.
Do đó $\widehat{CAE}=\widehat{CEA}$ (tính chất tam giác cân).
[[so-do:n2]]
Ta có $CA=CD=CE$ nên $CA=\dfrac{1}{2}DE$.
Xét $\triangle ADE$ có trung tuyến $AC=\dfrac{1}{2}DE$
nên $\triangle ADE$ vuông tại $A$ (định lí đảo của trung tuyến ứng với cạnh huyền).
Vậy $\widehat{DAE}=90^\circ$.
[[so-do:n3]]
Vì $D$ thuộc cạnh $BC$ nên tia $AD$ nằm giữa hai tia $AB$, $AC$
nên $\widehat{BAD}=\widehat{BAC}-\widehat{CAD}=90^\circ-\widehat{CAD}$.
Vì $C$ nằm giữa $D$ và $E$ nên tia $AC$ nằm giữa hai tia $AD$, $AE$
nên $\widehat{CAE}=\widehat{DAE}-\widehat{CAD}=90^\circ-\widehat{CAD}$ (cmt).
Suy ra $\widehat{BAD}=\widehat{CAE}$.
[[so-do:n4]]
Vì $C$ nằm giữa $B$ và $E$ nên tia $EC$ trùng tia $EB$
nên $\widehat{CEA}=\widehat{BEA}$.
Mà $\widehat{BAD}=\widehat{CAE}=\widehat{CEA}$ (cmt)
nên $\widehat{BAD}=\widehat{BEA}$.
[[so-do:n5]]
Xét $\triangle ABD$ và $\triangle EBA$ có:
$\widehat{B}$ chung
$\widehat{BAD}=\widehat{BEA}$ (cmt)
Do đó $\triangle ABD\backsim\triangle EBA$ (g.g).
**hinh_lg:** VHB2-238_a_lg.png
#### y b
**loai_cau:** tu_luan
**cau_hoi:** Đặt $BC=a$, $CA=b$, $AB=c$. So sánh $a^2$ với $b^2+c^2$ mà không dùng định lí Pythagore.
**da_biet:** Biết $\triangle ABD\backsim\triangle EBA$ (ý a).
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Từ $\triangle ABD\backsim\triangle EBA$ có $\dfrac{AB}{EB}=\dfrac{BD}{BA}$; tính $BD=a-b$, $BE=a+b$ rồi nhân chéo để được $c^2=a^2-b^2$, tức $a^2=b^2+c^2$.

- n1 | - | $BD=a-b$ và $BE=a+b$ | gt | $D$ nằm giữa $B$, $C$ và $C$ nằm giữa $B$, $E$ với $CD=CE=CA=b$
- n2 | - | $\dfrac{AB}{EB}=\dfrac{BD}{BA}$ | gt | hai cạnh tương ứng của hai tam giác đồng dạng $ABD$, $EBA$
- n3 | - | $c^2=(a+b)(a-b)$ | n1, n2 | thay $AB=c$, $EB=a+b$, $BD=a-b$ rồi nhân chéo
- n4 | - | $a^2=b^2+c^2$ | n3 | chuyển vế

**Phần 2. Trình bày**

[[so-do:n1]]
Vì $D$ thuộc đoạn $BC$ và $CD=CA=b$ (gt)
nên $BD=BC-CD=a-b$.
Vì $C$ nằm giữa $B$ và $E$ và $CE=CD=b$ (gt)
nên $BE=BC+CE=a+b$.
[[so-do:n2]]
Vì $\triangle ABD\backsim\triangle EBA$ (ý a)
nên $\dfrac{AB}{EB}=\dfrac{BD}{BA}$ (hai cạnh tương ứng).
[[so-do:n3]]
Thay $AB=c$, $EB=a+b$, $BD=a-b$ vào, ta được:
$\dfrac{c}{a+b}=\dfrac{a-b}{c}$.
Suy ra $c^2=(a+b)(a-b)=a^2-b^2$.
[[so-do:n4]]
Chuyển vế, ta được $a^2=b^2+c^2$.
Vậy $a^2=b^2+c^2$.
**nghi_van:** Sách ghi "so sánh" nhưng kết quả là bằng nhau: bài chứng minh định lí Pythagore bằng tam giác đồng dạng. Sách ghi $\widehat{E}=\widehat{A_2}=\widehat{A_1}$ mà không nói vì sao $\widehat{DAE}=90^\circ$; kho chứng minh bằng định lí đảo của trung tuyến ứng với cạnh huyền (công cụ lớp 8, không dùng Pythagore). Đã kiểm số 60 tam giác vuông: g.g, $BD=a-b$, $BE=a+b$, $a^2=b^2+c^2$.

### VHB2-239 → DE_SAU (HH00134)
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §16 BT 239@p92 (giải p207) · bài tập
**noi_dung:** Cho tam giác $ABC$, đường phân giác $AD$ ($D\in BC$). Chứng minh rằng $AD^2<AB\cdot AC$.
**ly_do:** Kết luận là một bất đẳng thức giữa các độ dài (so $AD^2$ với $AB\cdot AC$) nên xếp bài bất đẳng thức hình (HH00134). Lời giải sách chỉ dùng g.g: lấy $E\in AC$ sao cho $\widehat{ADE}=\widehat{B}$ thì $\triangle ADE\backsim\triangle ABD$ nên $AD^2=AB\cdot AE<AB\cdot AC$ (vì $\widehat{ADE}=\widehat{B}<\widehat{ADC}$ nên $E$ nằm trong đoạn $AC$). Nếu điều phối coi đây là câu chứng minh đồng dạng thì nhập được vào HH00129; đã kiểm số 60 tam giác ($AD^2<AB\cdot AC$ và $AD^2=AB\cdot AE$, $AE<AC$).

### VHB2-240 → HH00129
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §16 BT 240@p92 (giải p207) · bài tập (ý b* là bài khó)
**sach:** Sách lấy $D$ trên tia đối của tia $BA$ với $BD=BC$ để có $\triangle ACD\backsim\triangle ABC$ (g.g), được $AC^2=AB\cdot AD$ (ý a) và $b^2=c^2+ac$ (ý b), rồi xét $b=c+1$ hoặc $b=c+2$. Kho đi đúng hướng sách; ý b viết đủ phần loại nghiệm và thử lại chiều ngược lại (sách chỉ nêu $c=4$, $a=5$, $b=6$).
**cong_cu:** đồng dạng g.g · góc ngoài của tam giác · nghiệm nguyên (đưa về tích)
**loai:** nhieu_y
**loi_dan:**
Cho tam giác $ABC$ có $\widehat{B}=2\widehat{C}$.
**hinh:** VHB2-240.png
#### y a
**loai_cau:** tra_loi_ngan
**dap_an:** 6
**cau_hoi:** Biết $AB=4$ cm, $BC=5$ cm. Tính độ dài $AC$.
**da_biet:**
**loi_giai:**
**Phần 1. Hướng dẫn**
**Mấu chốt:** Vì $\widehat{B}=2\widehat{C}$ nên kéo dài $AB$ về phía $B$ một đoạn $BD=BC$ để có tam giác cân $BCD$ với góc đáy bằng $\widehat{C}$, từ đó tạo ra cặp tam giác đồng dạng chứa $AC$.
**Bước 1.** Lấy $D$ trên tia đối của tia $BA$ sao cho $BD=BC$ để có $\triangle BCD$ cân tại $B$ và biết $AD=AB+BC$.
**Bước 2.** Dùng góc ngoài của $\triangle BCD$ tại $B$ để chỉ ra $\widehat{ADC}=\dfrac{1}{2}\widehat{ABC}=\widehat{ACB}$.
**Bước 3.** Chứng minh $\triangle ACD\backsim\triangle ABC$ (g.g) rồi viết tỉ lệ thức có chứa $AC$.
**Bước 4.** Nhân chéo để có $AC^2=AB\cdot AD$, thay số rồi rút $AC$.
**Chú ý:** $AC$ là cạnh đối diện với góc $B$ (góc gấp đôi); ghép đúng đỉnh tương ứng $A\leftrightarrow A$, $C\leftrightarrow B$, $D\leftrightarrow C$ khi viết tỉ lệ thức.

**Phần 2. Trình bày**
Trên tia đối của tia $BA$ lấy $D$ sao cho $BD=BC=5$ (cm)
nên $\triangle BCD$ cân tại $B$
và $AD=AB+BD=4+5=9$ (cm).
Vì $\widehat{ABC}$ là góc ngoài của $\triangle BCD$ tại $B$
nên $\widehat{ABC}=\widehat{BDC}+\widehat{BCD}$ (tính chất góc ngoài của tam giác).
Mà $\widehat{BDC}=\widehat{BCD}$ ($\triangle BCD$ cân tại $B$)
nên $\widehat{ABC}=2\widehat{BDC}$.
Lại có $\widehat{ABC}=2\widehat{ACB}$ (gt)
nên $\widehat{BDC}=\widehat{ACB}$, tức $\widehat{ADC}=\widehat{ACB}$.
Xét $\triangle ACD$ và $\triangle ABC$ có:
$\widehat{A}$ chung
$\widehat{ADC}=\widehat{ACB}$ (cmt)
Do đó $\triangle ACD\backsim\triangle ABC$ (g.g).
Suy ra $\dfrac{AC}{AB}=\dfrac{AD}{AC}$ (hai cạnh tương ứng tỉ lệ).
Hay $AC^2=AB\cdot AD=4\cdot9=36$.
Suy ra $AC=6$ (cm).
Vậy $AC=6$ cm.
**hinh_lg:** VHB2-240_a_lg.png
#### y b
**loai_cau:** tra_loi_ngan
**dap_an:** AB=4; BC=5; CA=6
**cau_hoi:** Đặt $BC=a$, $CA=b$, $AB=c$. Tính độ dài các cạnh của tam giác $ABC$, biết số đo ba cạnh là ba số tự nhiên liên tiếp.
**da_biet:**
**loi_giai:**
**Phần 1. Hướng dẫn**
**Mấu chốt:** Từ $\widehat{B}=2\widehat{C}$ lập được hệ thức $b^2=c(c+a)$ bằng tam giác cân phụ và cặp tam giác đồng dạng; sau đó điều kiện ba số tự nhiên liên tiếp cho $b-c$ chỉ có hai khả năng, mỗi khả năng đưa về một tích hai số nguyên bằng hằng số.
**Bước 1.** Dùng quan hệ giữa góc và cạnh đối diện để so sánh $b$ với $c$ (góc $B$ lớn hơn góc $C$).
**Bước 2.** Lấy $D$ trên tia đối của tia $BA$ với $BD=BC$, chứng minh $\triangle ACD\backsim\triangle ABC$ để có $b^2=c(c+a)$.
**Bước 3.** Vì $b>c$ và ba số liên tiếp nên xét hai trường hợp của $b-c$, thay vào hệ thức để được $c(a-2)=1$ hoặc $c(a-4)=4$.
**Bước 4.** Tìm các ước nguyên dương, loại bộ ba không lập được tam giác hoặc không liên tiếp, rồi thử lại điều kiện $\widehat{B}=2\widehat{C}$ cho bộ ba còn lại.
**Chú ý:** Hệ thức $b^2=c(c+a)$ mới là điều kiện cần; phải thử lại nghiệm tìm được có đúng $\widehat{B}=2\widehat{C}$ hay không.

**Phần 2. Trình bày**
Vì $\widehat{B}=2\widehat{C}>\widehat{C}$ (gt)
nên $AC>AB$ (quan hệ giữa góc và cạnh đối diện), tức $b>c$.
Trên tia đối của tia $BA$ lấy $D$ sao cho $BD=BC=a$
nên $\triangle BCD$ cân tại $B$ và $AD=c+a$.
Vì $\widehat{ABC}$ là góc ngoài của $\triangle BCD$ tại $B$
nên $\widehat{ABC}=2\widehat{BDC}$ (tính chất góc ngoài và tam giác cân).
Mà $\widehat{ABC}=2\widehat{ACB}$ (gt)
nên $\widehat{ADC}=\widehat{BDC}=\widehat{ACB}$.
Xét $\triangle ACD$ và $\triangle ABC$ có:
$\widehat{A}$ chung
$\widehat{ADC}=\widehat{ACB}$ (cmt)
Do đó $\triangle ACD\backsim\triangle ABC$ (g.g).
Suy ra $\dfrac{AC}{AB}=\dfrac{AD}{AC}$,
hay $b^2=c(c+a)=c^2+ac$. (1)
Vì $a$, $b$, $c$ là ba số tự nhiên liên tiếp và $b>c$
nên $b-c=1$ hoặc $b-c=2$.
Trường hợp $b=c+1$:
Thay vào (1): $(c+1)^2=c^2+ac$
suy ra $2c+1=ac$, tức $c(a-2)=1$.
Vì $c$ là số tự nhiên nên $c=1$ và $a=3$, khi đó $b=2$.
Nhưng $b+c=3=a$ nên ba đoạn $3$, $2$, $1$ không lập được tam giác. Loại.
Trường hợp $b=c+2$:
Thay vào (1): $(c+2)^2=c^2+ac$
suy ra $4c+4=ac$, tức $c(a-4)=4$.
Vì $c$ và $a-4$ là số nguyên dương có tích bằng $4$ nên $c\in\{1;2;4\}$.
Với $c=1$: $a=8$, $b=3$ không là ba số liên tiếp. Loại.
Với $c=2$: $a=6$, $b=4$ không là ba số liên tiếp. Loại.
Với $c=4$: $a=5$, $b=6$ là ba số liên tiếp. Nhận.
Thử lại với $AB=4$, $BC=5$, $CA=6$:
Lấy $D$ trên tia đối của tia $BA$ sao cho $BD=BC=5$ thì $AD=9$.
Khi đó $AC^2=36=AB\cdot AD$
nên $\dfrac{AB}{AC}=\dfrac{AC}{AD}$.
Xét $\triangle ABC$ và $\triangle ACD$ có $\widehat{A}$ chung và $\dfrac{AB}{AC}=\dfrac{AC}{AD}$
nên $\triangle ABC\backsim\triangle ACD$ (c.g.c).
Suy ra $\widehat{ACB}=\widehat{ADC}$.
Mà $\widehat{ABC}=2\widehat{BDC}=2\widehat{ADC}$ (cmt, $\triangle BCD$ cân tại $B$)
nên $\widehat{ABC}=2\widehat{ACB}$, đúng điều kiện đề bài.
Vậy $AB=4$, $BC=5$, $CA=6$.
**hinh_lg:** VHB2-240_b_lg.png
**nghi_van:** Sách chỉ ghi "chỉ có $c=4$, $a=5$, $b=6$ thoả mãn" mà không thử lại chiều ngược lại; kho thêm bước thử lại (c.g.c) để chắc tam giác có cạnh 4, 5, 6 thật sự có $\widehat{B}=2\widehat{C}$. Đã kiểm số: vét cạn mọi bộ ba số tự nhiên liên tiếp tới 400 chỉ ra duy nhất $(a,b,c)=(5,6,4)$; 50 tam giác có $\widehat{B}=2\widehat{C}$ đều thoả $AC^2=AB\cdot AD$.

### VHB2-241 → HH00129
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §16 BT 241@p92 (giải p207–208) · bài tập
**sach:** Sách có ba cách: (1) dùng kết quả ý a của bài tam giác có $\widehat{B}=2\widehat{C}$; (2) kẻ phân giác $CE$ của $\triangle CBD$ rồi g.g + dãy tỉ số; (3) công thức tổng quát $BD^2=AB\cdot BC-AD\cdot DC$ của ví dụ trước. Kho chọn cách 2 vì tự đủ (không viện dẫn bài khác, không cần công thức ngoài).
**cong_cu:** tính chất đường phân giác · đồng dạng g.g · dãy tỉ số bằng nhau
**loai:** don
**loai_cau:** tra_loi_ngan
**dap_an:** 6
**noi_dung:**
Cho tam giác $ABC$ cân tại $A$, đường phân giác $BD$ ($D\in AC$). Tính độ dài $BD$, biết $BC=5$ cm, $AC=20$ cm.
**loi_giai:**
**Phần 1. Hướng dẫn**
**Mấu chốt:** Tính chất đường phân giác cho $DC$; rồi trong $\triangle BCD$ có góc $C$ gấp đôi góc $B$ (do tam giác $ABC$ cân và $BD$ là phân giác), nên kẻ phân giác $CE$ để có cặp tam giác đồng dạng chứa $BD$.
**Bước 1.** Dùng tính chất đường phân giác trong $\triangle ABC$ để tìm $DC$ từ $\dfrac{DA}{DC}=\dfrac{BA}{BC}$ và $DA+DC=AC$.
**Bước 2.** Nhận ra trong $\triangle BCD$ có $\widehat{BCD}=2\widehat{CBD}$ nhờ tam giác cân và $BD$ là phân giác.
**Bước 3.** Kẻ phân giác $CE$ của $\triangle BCD$ ($E\in BD$) để có $EB=EC$ và $\triangle CED\backsim\triangle BCD$ (g.g).
**Bước 4.** Đặt $DE=x$, $EB=EC=y$, dùng tỉ lệ thức và $x+y=BD$ để lập phương trình cho $BD$.
**Chú ý:** Ghép đúng đỉnh tương ứng $C\leftrightarrow B$, $E\leftrightarrow C$, $D\leftrightarrow D$; $E$ nằm trên đoạn $BD$ nên $DE+EB=BD$.

**Phần 2. Trình bày**
Vì $\triangle ABC$ cân tại $A$ nên $AB=AC=20$ (cm).
Xét $\triangle ABC$ có $BD$ là đường phân giác (gt)
nên $\dfrac{DA}{DC}=\dfrac{BA}{BC}=\dfrac{20}{5}=4$ (tính chất đường phân giác).
Suy ra $\dfrac{DA}{4}=\dfrac{DC}{1}=\dfrac{DA+DC}{4+1}=\dfrac{20}{5}=4$
(tính chất dãy tỉ số bằng nhau, $D\in AC$).
Do đó $DC=4$ (cm).
Vì $\triangle ABC$ cân tại $A$ nên $\widehat{ABC}=\widehat{ACB}$.
Mà $\widehat{CBD}=\dfrac{1}{2}\widehat{ABC}$ ($BD$ là đường phân giác)
nên $\widehat{BCD}=\widehat{ACB}=\widehat{ABC}=2\widehat{CBD}$.
Vẽ $CE$ là tia phân giác của $\widehat{BCD}$ ($E\in BD$)
nên $\widehat{DCE}=\widehat{ECB}=\dfrac{1}{2}\widehat{BCD}=\widehat{CBD}$.
Xét $\triangle EBC$ có $\widehat{ECB}=\widehat{EBC}$ (cmt)
nên $\triangle EBC$ cân tại $E$, suy ra $EB=EC$.
Đặt $DE=x$, $EB=EC=y$
thì $BD=x+y$ (vì $E$ nằm giữa $B$ và $D$).
Xét $\triangle CED$ và $\triangle BCD$ có:
$\widehat{D}$ chung
$\widehat{DCE}=\widehat{DBC}$ (cmt)
Do đó $\triangle CED\backsim\triangle BCD$ (g.g).
Suy ra $\dfrac{ED}{CD}=\dfrac{EC}{BC}=\dfrac{CD}{BD}$ (hai cạnh tương ứng tỉ lệ).
Hay $\dfrac{x}{4}=\dfrac{y}{5}=\dfrac{4}{BD}$.
Theo tính chất dãy tỉ số bằng nhau:
$\dfrac{4}{BD}=\dfrac{x+y}{4+5}=\dfrac{BD}{9}$.
Suy ra $BD^2=36$
nên $BD=6$ (cm).
Vậy $BD=6$ cm.
**hinh:** VHB2-241.png
**hinh_lg:** VHB2-241_lg.png
**nghi_van:** Hình rất hẹp vì $AC=20$ gấp bốn lần $BC=5$ (vẽ đúng tỉ lệ). Đã kiểm số: $DC=4$, $BD=6$, $EB=EC$, $\triangle CED\backsim\triangle BCD$, $x+y=BD$.

### VHB2-242 → HH00129
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §16 BT 242@p92 (giải p208) · bài tập
**sach:** Sách: $\triangle ADE$ cân (đường cao cũng là phân giác), kí hiệu $\alpha$, $\beta$, $\gamma$, tứ giác $DBCE$ có tổng góc $360^\circ$ nên $\alpha+\beta+\gamma=180^\circ$, suy ra $\widehat{CKE}=\beta$, g.g; ý b suy ra từ ý a. Kho viết đủ các chỗ sách bỏ qua (vì sao $AK$ là phân giác, vì sao $B$ nằm giữa $A$ và $D$) và tính các góc qua $\widehat{A}$, $\widehat{B}$, $\widehat{C}$ thay cho tứ giác $DBCE$.
**cong_cu:** đồng dạng g.g · tính chất tia phân giác (điểm cách đều hai cạnh) · tam giác bằng nhau g.c.g
**loai:** nhieu_y
**loi_dan:**
Cho tam giác $ABC$. Các đường phân giác của các góc ngoài tại các đỉnh $B$ và $C$ cắt nhau ở $K$. Đường thẳng vuông góc với $AK$ tại $K$ cắt các đường thẳng $AB$, $AC$ theo thứ tự ở $D$, $E$.
**hinh:** VHB2-242.png
#### y a
**loai_cau:** tu_luan
**cau_hoi:** Chứng minh rằng hai tam giác $DBK$ và $EKC$ đồng dạng.
**da_biet:**
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** $K$ cách đều ba đường thẳng $AB$, $BC$, $CA$ nên $AK$ là phân giác góc $A$; $AK$ vừa là phân giác vừa vuông góc $DE$ nên hai tam giác vuông $AKD$, $AKE$ bằng nhau, cho $\widehat{D}=\widehat{E}=90^\circ-\dfrac{\widehat{A}}{2}$ và $K$ là trung điểm $DE$. Sau đó tính $\widehat{DBK}$ và $\widehat{EKC}$ qua $\widehat{B}$ để có cặp góc thứ hai bằng nhau.

- n1 | - | $AK$ là tia phân giác của $\widehat{BAC}$ | gt | $K$ cách đều $AB$, $BC$, $CA$ và nằm trong góc $BAC$
- n2 | - | $D\in$ tia $AB$, $E\in$ tia $AC$, $K$ là trung điểm $DE$ và $\widehat{ADK}=\widehat{AEK}=90^\circ-\dfrac{\widehat{A}}{2}$ | n1, gt | $\triangle AKD=\triangle AKE$ (g.c.g)
- n3 | - | $\widehat{ABK}=90^\circ+\dfrac{\widehat{B}}{2}$ và $\widehat{ACK}=90^\circ+\dfrac{\widehat{C}}{2}$ | gt | góc $ABC$ cộng nửa góc ngoài tại $B$; tương tự tại $C$
- n4 | - | $B$ nằm giữa $A$ và $D$, $C$ nằm giữa $A$ và $E$ | n2, n3 | trong $\triangle ABK$: $\widehat{AKB}<90^\circ=\widehat{AKD}$
- n5 | - | $\widehat{DBK}=\widehat{EKC}=90^\circ-\dfrac{\widehat{B}}{2}$ | n2, n3, n4 | hai góc kề bù và tổng ba góc của $\triangle CKE$
- n6 | - | $\triangle DBK\backsim\triangle EKC$ | n2, n5 | (g.g): $\widehat{BDK}=\widehat{KEC}$ và $\widehat{DBK}=\widehat{EKC}$

**Phần 2. Trình bày**

[[so-do:n1]]
Kẻ $KP\perp AB$, $KQ\perp AC$, $KR\perp BC$
($P$, $Q$, $R$ thuộc các đường thẳng $AB$, $AC$, $BC$).
Vì $BK$ là tia phân giác của góc ngoài tại $B$ (gt)
nên $KP=KR$ (tính chất tia phân giác của một góc).
Vì $CK$ là tia phân giác của góc ngoài tại $C$ (gt)
nên $KQ=KR$ (tính chất tia phân giác của một góc).
Suy ra $KP=KQ$.
Vì $K$ nằm trong góc ngoài tại $B$ nên $K$ cùng phía với $C$ đối với $AB$.
Vì $K$ nằm trong góc ngoài tại $C$ nên $K$ cùng phía với $B$ đối với $AC$.
Do đó $K$ nằm trong góc $BAC$ và cách đều hai cạnh $AB$, $AC$
nên $AK$ là tia phân giác của $\widehat{BAC}$ (điểm trong góc cách đều hai cạnh của góc).
[[so-do:n2]]
Vì $\triangle AKD$ vuông tại $K$ (gt)
nên $\widehat{DAK}$ là góc nhọn.
Mà $\widehat{BAK}=\dfrac{1}{2}\widehat{A}<90^\circ$ nên tia đối của tia $AB$ tạo với $AK$ một góc tù
nên $D$ thuộc tia $AB$, tức $\widehat{DAK}=\widehat{BAK}$.
Tương tự $E$ thuộc tia $AC$ và $\widehat{EAK}=\widehat{CAK}$.
Xét $\triangle AKD$ và $\triangle AKE$ có:
$\widehat{DAK}=\widehat{EAK}$ ($AK$ là tia phân giác, cmt)
$AK$ chung
$\widehat{AKD}=\widehat{AKE}=90^\circ$ (gt)
Do đó $\triangle AKD=\triangle AKE$ (g.c.g).
Suy ra $KD=KE$ và $\widehat{ADK}=\widehat{AEK}$ (hai cạnh, hai góc tương ứng).
Mà $D$, $E$ nằm về hai phía của đường thẳng $AK$ (vì $AK$ nằm trong góc $BAC$)
nên $K$ là trung điểm của $DE$.
Trong $\triangle AKD$ vuông tại $K$ có $\widehat{DAK}=\dfrac{\widehat{A}}{2}$
nên $\widehat{ADK}=90^\circ-\dfrac{\widehat{A}}{2}=\widehat{AEK}$.
[[so-do:n3]]
Vì $BK$ là tia phân giác của góc ngoài tại $B$ (gt)
nên $\widehat{CBK}=\dfrac{1}{2}\left(180^\circ-\widehat{B}\right)=90^\circ-\dfrac{\widehat{B}}{2}$.
Vì tia $BC$ nằm giữa hai tia $BA$, $BK$
nên $\widehat{ABK}=\widehat{B}+\widehat{CBK}=90^\circ+\dfrac{\widehat{B}}{2}$.
Tương tự $\widehat{ACK}=90^\circ+\dfrac{\widehat{C}}{2}$.
[[so-do:n4]]
Trong $\triangle ABK$ có $\widehat{BAK}=\dfrac{\widehat{A}}{2}$ và $\widehat{ABK}=90^\circ+\dfrac{\widehat{B}}{2}$
nên $\widehat{AKB}=90^\circ-\dfrac{\widehat{A}}{2}-\dfrac{\widehat{B}}{2}<90^\circ$ (tổng ba góc của tam giác).
Mà $\widehat{AKD}=90^\circ$ (gt) nên $\widehat{AKB}<\widehat{AKD}$.
Vì $B$, $D$ cùng thuộc tia $AB$ (cmt)
nên $B$ nằm giữa $A$ và $D$.
Tương tự $C$ nằm giữa $A$ và $E$.
[[so-do:n5]]
Vì $B$ nằm giữa $A$ và $D$ (cmt)
nên $\widehat{DBK}=180^\circ-\widehat{ABK}=90^\circ-\dfrac{\widehat{B}}{2}$ (hai góc kề bù).
Vì $C$ nằm giữa $A$ và $E$ (cmt)
nên $\widehat{KCE}=180^\circ-\widehat{ACK}=90^\circ-\dfrac{\widehat{C}}{2}$ (hai góc kề bù).
Mà $\widehat{CEK}=\widehat{AEK}=90^\circ-\dfrac{\widehat{A}}{2}$ (cmt).
Trong $\triangle CKE$:
$\widehat{EKC}=180^\circ-\widehat{CEK}-\widehat{KCE}=\dfrac{\widehat{A}+\widehat{C}}{2}$ (tổng ba góc của tam giác).
Vì $\widehat{A}+\widehat{B}+\widehat{C}=180^\circ$
nên $\widehat{EKC}=90^\circ-\dfrac{\widehat{B}}{2}$.
Vậy $\widehat{DBK}=\widehat{EKC}$.
[[so-do:n6]]
Xét $\triangle DBK$ và $\triangle EKC$ có:
$\widehat{BDK}=\widehat{KEC}$ (cmt)
$\widehat{DBK}=\widehat{EKC}$ (cmt)
Do đó $\triangle DBK\backsim\triangle EKC$ (g.g).
**hinh_lg:** VHB2-242_a_lg.png
#### y b
**loai_cau:** tu_luan
**cau_hoi:** Chứng minh rằng $DE^2=4\,BD\cdot CE$.
**da_biet:** Biết $\triangle DBK\backsim\triangle EKC$ và $K$ là trung điểm của $DE$ (ý a).
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Từ $\triangle DBK\backsim\triangle EKC$ có $\dfrac{DB}{EK}=\dfrac{DK}{EC}$, nhân chéo được $DB\cdot EC=DK\cdot EK$; vì $K$ là trung điểm $DE$ nên $DK=EK=\dfrac{DE}{2}$.

- n1 | - | $\dfrac{DB}{EK}=\dfrac{DK}{EC}$ | gt | hai cạnh tương ứng của $\triangle DBK\backsim\triangle EKC$ ($D\leftrightarrow E$, $B\leftrightarrow K$, $K\leftrightarrow C$)
- n2 | - | $DB\cdot EC=DK\cdot EK$ | n1 | nhân chéo
- n3 | - | $DE^2=4\,BD\cdot CE$ | n2, gt | $K$ là trung điểm $DE$ nên $DK=EK=\dfrac{DE}{2}$

**Phần 2. Trình bày**

[[so-do:n1]]
Vì $\triangle DBK\backsim\triangle EKC$ (ý a)
nên $\dfrac{DB}{EK}=\dfrac{DK}{EC}$ (hai cạnh tương ứng tỉ lệ).
[[so-do:n2]]
Suy ra $DB\cdot EC=DK\cdot EK$.
[[so-do:n3]]
Vì $K$ là trung điểm của $DE$ (ý a)
nên $DK=EK=\dfrac{DE}{2}$.
Do đó $BD\cdot CE=\dfrac{DE}{2}\cdot\dfrac{DE}{2}=\dfrac{DE^2}{4}$.
Vậy $DE^2=4\,BD\cdot CE$.
**hinh_lg:** VHB2-242_b_lg.png
**nghi_van:** Cách đọc: "phân giác các góc ngoài tại $B$ và $C$" là tia phân giác của góc kề bù với góc trong. Đã kiểm số 60 tam giác nhọn: $K$ cách đều ba đường thẳng, $AK$ là phân giác góc $A$, $B$ nằm giữa $A$ và $D$, $C$ nằm giữa $A$ và $E$, $KD=KE$, $\triangle DBK\backsim\triangle EKC$, $DE^2=4BD\cdot CE$.

### VHB2-243 → HH00129
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §16 BT 243@p92 (giải p208) · bài tập
**sach:** Sách dùng ba góc kề nhau tại $M$ và tổng ba góc của $\triangle BDM$ để có $\widehat{D_1}=\widehat{M_2}$, rồi g.g. Kho đi đúng hướng sách.
**cong_cu:** đồng dạng g.g · tổng ba góc của tam giác
**loai:** don
**loai_cau:** tu_luan
**noi_dung:**
Cho tam giác $ABC$ cân tại $A$, góc đáy $\alpha$. Các điểm $D$, $M$, $E$ theo thứ tự thuộc các cạnh $AB$, $BC$, $CA$ sao cho $\widehat{DME}=\alpha$. Chứng minh rằng hai tam giác $BDM$ và $CME$ đồng dạng.
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Hai tam giác đã có $\widehat{B}=\widehat{C}=\alpha$; cặp góc thứ hai bằng nhau nhận được từ ba góc kề nhau tại $M$ trên đường thẳng $BC$ (tổng bằng $180^\circ$) và tổng ba góc của $\triangle BDM$.

- n1 | - | $\widehat{BMD}+\widehat{CME}=180^\circ-\alpha$ | gt | ba góc $BMD$, $DME$, $EMC$ kề nhau tại $M$ tạo thành góc bẹt $BMC$
- n2 | - | $\widehat{BDM}=\widehat{CME}$ | n1, gt | $\triangle BDM$ có $\widehat{B}=\alpha$ nên $\widehat{BDM}=180^\circ-\alpha-\widehat{BMD}$
- n3 | - | $\triangle BDM\backsim\triangle CME$ | n2, gt | (g.g): $\widehat{B}=\widehat{C}=\alpha$ và $\widehat{BDM}=\widehat{CME}$

**Phần 2. Trình bày**

[[so-do:n1]]
Vì $D$ thuộc cạnh $AB$ và $E$ thuộc cạnh $CA$
nên các tia $MB$, $MD$, $ME$, $MC$ nằm theo thứ tự đó.
Do đó $\widehat{BMD}+\widehat{DME}+\widehat{EMC}=180^\circ$ (ba góc kề nhau tạo thành góc bẹt).
Mà $\widehat{DME}=\alpha$ (gt)
nên $\widehat{BMD}+\widehat{CME}=180^\circ-\alpha$.
[[so-do:n2]]
Xét $\triangle BDM$ có $\widehat{B}=\alpha$ (gt)
nên $\widehat{BDM}=180^\circ-\alpha-\widehat{BMD}$ (tổng ba góc của tam giác).
Mà $\widehat{BMD}+\widehat{CME}=180^\circ-\alpha$ (cmt)
nên $\widehat{BDM}=\widehat{CME}$.
[[so-do:n3]]
Vì $\triangle ABC$ cân tại $A$ có góc đáy $\alpha$ (gt)
nên $\widehat{B}=\widehat{C}=\alpha$.
Xét $\triangle BDM$ và $\triangle CME$ có:
$\widehat{B}=\widehat{C}$ (cmt)
$\widehat{BDM}=\widehat{CME}$ (cmt)
Do đó $\triangle BDM\backsim\triangle CME$ (g.g).
**hinh:** VHB2-243.png
**hinh_lg:** VHB2-243_lg.png
**nghi_van:** Đã kiểm số 60 bộ ($D$, $M$ thuộc cạnh, $E$ dựng sao cho $\widehat{DME}=\alpha$ và $E$ thuộc đoạn $CA$): thứ tự tia $MB$, $MD$, $ME$, $MC$, $\widehat{BDM}=\widehat{CME}$, g.g.

### VHB2-244 → TRUNG (HHC016702, HHC016703)
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §16 BT 244@p92 (giải p208) · bài tập
**ly_do:** Ý a giống hệt HHC016702 (tam giác $ABC$ trung tuyến $AM$, $D$ thuộc cạnh $BC$, đường thẳng qua $D$ song song $AM$ cắt $AB$, $AC$ ở $E$, $F$; chứng minh $DE+DF$ không đổi), ý b giống hệt HHC016703 (qua $A$ kẻ song song $BC$ cắt $EF$ ở $K$; chứng minh $K$ là trung điểm $EF$); bản trong kho chỉ thêm điều kiện chống suy biến "$D$ khác $B$, $M$, $C$". Cùng cách giải (Thalès, không cần đồng dạng). Đã kiểm số 50 bộ: $DE+DF=2AM$, $K$ là trung điểm $EF$.

### VHB2-245 → HH00129
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §16 BT 245@p92 (giải p209) · bài tập
**sach:** Sách vẽ $\triangle ADE=\triangle A'B'C'$ ghép vào hình ($D$ trên tia đối của tia $AC$, $E$ trên tia $AB$), kẻ $EF\parallel BC$, được $bb'=c\cdot AF$ (Thalès) và $aa'=c\cdot AF+cc'$ (g.g), rồi cộng. Kho đi đúng hướng sách; viết thêm cách dựng $D$, $E$ bằng c.g.c (sách chỉ nói "vẽ bằng") và vị trí các điểm trên đường thẳng $AC$.
**cong_cu:** đồng dạng g.g · định lí Thalès · tam giác bằng nhau c.g.c
**loai:** don
**loai_cau:** tu_luan
**noi_dung:**
Cho hai tam giác $ABC$ và $A'B'C'$ có $\widehat{A}+\widehat{A'}=180^\circ$ và $\widehat{B}=\widehat{B'}$. Đặt $BC=a$, $AC=b$, $AB=c$, $B'C'=a'$, $A'C'=b'$, $A'B'=c'$. Chứng minh rằng $aa'=bb'+cc'$.
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Ghép $\triangle A'B'C'$ vào hình của $\triangle ABC$ sao cho góc $A'$ kề bù với góc $A$: lấy $D$ trên tia đối của tia $AC$ và $E$ trên tia $AB$ để có $\triangle ADE=\triangle A'B'C'$. Kẻ $EF\parallel BC$ để có hai tỉ lệ thức (Thalès và đồng dạng g.g), cộng lại ra $aa'=bb'+cc'$.

- n1 | - | $\triangle ADE=\triangle A'B'C'$, nên $AD=c'$, $AE=b'$, $DE=a'$, $\widehat{ADE}=\widehat{B}$ | gt | $D$ trên tia đối của tia $AC$ với $AD=c'$, $E$ trên tia $AB$ với $AE=b'$, $\widehat{DAE}=180^\circ-\widehat{A}=\widehat{A'}$ (c.g.c)
- n2 | - | $bb'=c\cdot AF$ | n1 | kẻ $EF\parallel BC$ ($F\in AC$); định lí Thalès cho $\triangle ABC$: $\dfrac{AE}{AB}=\dfrac{AF}{AC}$
- n3 | - | $\triangle ABC\backsim\triangle EDF$ | n1, n2 | (g.g): $\widehat{ABC}=\widehat{EDF}$ và $\widehat{ACB}=\widehat{EFD}$ (hai góc đồng vị)
- n4 | - | $aa'=cc'+c\cdot AF$ | n1, n3 | $\dfrac{BC}{DF}=\dfrac{AB}{ED}$ với $DF=DA+AF$
- n5 | - | $aa'=bb'+cc'$ | n2, n4 | thay $c\cdot AF=bb'$

**Phần 2. Trình bày**

[[so-do:n1]]
Trên tia đối của tia $AC$ lấy điểm $D$ sao cho $AD=c'$.
Trên tia $AB$ lấy điểm $E$ sao cho $AE=b'$.
Vì $D$ thuộc tia đối của tia $AC$ và $E$ thuộc tia $AB$
nên $\widehat{DAE}$ và $\widehat{BAC}$ là hai góc kề bù.
Suy ra $\widehat{DAE}=180^\circ-\widehat{BAC}=\widehat{B'A'C'}$ (gt).
Xét $\triangle ADE$ và $\triangle A'B'C'$ có:
$AD=A'B'=c'$ (cách dựng)
$\widehat{DAE}=\widehat{B'A'C'}$ (cmt)
$AE=A'C'=b'$ (cách dựng)
Do đó $\triangle ADE=\triangle A'B'C'$ (c.g.c).
Suy ra $DE=B'C'=a'$ và $\widehat{ADE}=\widehat{A'B'C'}=\widehat{B}$ (hai cạnh, hai góc tương ứng).
[[so-do:n2]]
Qua $E$ kẻ đường thẳng song song với $BC$, cắt tia $AC$ tại $F$.
Xét $\triangle ABC$ có $EF\parallel BC$ ($E\in$ tia $AB$, $F\in$ tia $AC$)
nên $\dfrac{AE}{AB}=\dfrac{AF}{AC}$ (hệ quả của định lí Thalès).
Hay $\dfrac{b'}{c}=\dfrac{AF}{b}$.
Suy ra $bb'=c\cdot AF$. (1)
[[so-do:n3]]
Vì $F$ thuộc tia $AC$ và $D$ thuộc tia đối của tia $AC$
nên $A$ nằm giữa $D$ và $F$, tia $FD$ trùng tia $FA$.
Vì $EF\parallel BC$ nên $\widehat{EFA}=\widehat{ACB}$ (hai góc đồng vị).
Suy ra $\widehat{EFD}=\widehat{ACB}$.
Tương tự tia $DF$ trùng tia $DA$ nên $\widehat{EDF}=\widehat{ADE}=\widehat{B}$ (cmt).
Xét $\triangle ABC$ và $\triangle EDF$ có:
$\widehat{ABC}=\widehat{EDF}$ (cmt)
$\widehat{ACB}=\widehat{EFD}$ (cmt)
Do đó $\triangle ABC\backsim\triangle EDF$ (g.g).
[[so-do:n4]]
Suy ra $\dfrac{BC}{DF}=\dfrac{AB}{ED}$ (hai cạnh tương ứng tỉ lệ).
Mà $DF=DA+AF=c'+AF$ ($A$ nằm giữa $D$ và $F$)
và $ED=a'$ (cmt)
nên $\dfrac{a}{c'+AF}=\dfrac{c}{a'}$.
Suy ra $aa'=c\left(c'+AF\right)=cc'+c\cdot AF$. (2)
[[so-do:n5]]
Từ (1) và (2) suy ra $aa'=cc'+bb'$.
Vậy $aa'=bb'+cc'$.
**hinh:** VHB2-245.png
**hinh_lg:** VHB2-245_lg.png
**nghi_van:** Hình đề vẽ hai tam giác cạnh nhau với $\widehat{A}=70^\circ$, $\widehat{A'}=110^\circ$, $\widehat{B}=\widehat{B'}=50^\circ$ (một bộ số thoả đề; hai tam giác có kích thước tuỳ ý). Đã kiểm số 60 bộ: $aa'=bb'+cc'$, $\triangle ADE=\triangle A'B'C'$ (c.g.c), $F$ thuộc tia $AC$, $\triangle ABC\backsim\triangle EDF$, $aa'=c(AF+c')$.

### VHB2-246 → HH00129
**nguon:** Nâng cao và phát triển Toán 8 tập 2 – Vũ Hữu Bình · §16 BT 246@p93 (giải p209) · bài tập
**sach:** Sách: $\widehat{M_1}$ là góc ngoài của $\triangle AIM$ nên $\widehat{M_1}=\widehat{A_2}+\widehat{I_1}$ và $\widehat{M_1}=90^\circ-\widehat{C_1}$, suy ra $\widehat{AIM}=\dfrac{\widehat{B}}{2}$, g.g; ý b: $AI^2=AM\cdot AB$, tương tự $BI^2=BN\cdot AB$ rồi chia. Kho đi đúng hướng sách; ý b viết đủ phần "tương tự" cho $\triangle BIN\backsim\triangle BAI$.
**cong_cu:** đồng dạng g.g · tính chất góc ngoài của tam giác
**loai:** nhieu_y
**loi_dan:**
Cho tam giác $ABC$, $I$ là giao điểm của ba đường phân giác. Đường thẳng vuông góc với $CI$ tại $I$ cắt $AC$, $BC$ theo thứ tự ở $M$, $N$.
**hinh:** VHB2-246.png
#### y a
**loai_cau:** tu_luan
**cau_hoi:** Chứng minh rằng $\triangle AIM\backsim\triangle ABI$.
**da_biet:**
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Hai tam giác có chung nửa góc $A$ ($AI$ là phân giác), nên chỉ cần $\widehat{AIM}=\widehat{ABI}=\dfrac{\widehat{B}}{2}$. Tính $\widehat{AIM}$ qua góc ngoài của $\triangle AIM$ tại $M$, vì $\widehat{IMC}=90^\circ-\dfrac{\widehat{C}}{2}$ ($\triangle IMC$ vuông tại $I$).

- n1 | - | $\widehat{IMC}=90^\circ-\dfrac{\widehat{C}}{2}$ | gt | $\triangle IMC$ vuông tại $I$ và $\widehat{ICM}=\dfrac{\widehat{C}}{2}$ ($CI$ là phân giác)
- n2 | - | $\widehat{AIM}=\dfrac{\widehat{B}}{2}$ | n1, gt | $\widehat{IMC}$ là góc ngoài của $\triangle AIM$ tại $M$, $\widehat{IAM}=\dfrac{\widehat{A}}{2}$ và $\widehat{A}+\widehat{B}+\widehat{C}=180^\circ$
- n3 | - | $\triangle AIM\backsim\triangle ABI$ | n2, gt | (g.g): $\widehat{IAM}=\widehat{BAI}=\dfrac{\widehat{A}}{2}$ và $\widehat{AIM}=\widehat{ABI}=\dfrac{\widehat{B}}{2}$

**Phần 2. Trình bày**

[[so-do:n1]]
Vì $MN\perp CI$ tại $I$ (gt)
nên $\triangle IMC$ vuông tại $I$.
Vì $CI$ là tia phân giác của $\widehat{ACB}$ (gt)
nên $\widehat{ICM}=\dfrac{\widehat{C}}{2}$.
Suy ra $\widehat{IMC}=90^\circ-\dfrac{\widehat{C}}{2}$ (hai góc nhọn của tam giác vuông phụ nhau).
[[so-do:n2]]
Vì $M$ thuộc cạnh $AC$ nên $\widehat{IMC}$ là góc ngoài của $\triangle AIM$ tại $M$.
Do đó $\widehat{IMC}=\widehat{IAM}+\widehat{AIM}$ (tính chất góc ngoài của tam giác).
Vì $AI$ là tia phân giác của $\widehat{BAC}$ (gt)
nên $\widehat{IAM}=\dfrac{\widehat{A}}{2}$.
Suy ra $\widehat{AIM}=90^\circ-\dfrac{\widehat{C}}{2}-\dfrac{\widehat{A}}{2}=\dfrac{180^\circ-\widehat{A}-\widehat{C}}{2}=\dfrac{\widehat{B}}{2}$
(tổng ba góc của tam giác).
[[so-do:n3]]
Vì $BI$ là tia phân giác của $\widehat{ABC}$ (gt)
nên $\widehat{ABI}=\dfrac{\widehat{B}}{2}$.
Xét $\triangle AIM$ và $\triangle ABI$ có:
$\widehat{IAM}=\widehat{BAI}=\dfrac{\widehat{A}}{2}$ ($AI$ là tia phân giác)
$\widehat{AIM}=\widehat{ABI}=\dfrac{\widehat{B}}{2}$ (cmt)
Do đó $\triangle AIM\backsim\triangle ABI$ (g.g).
**hinh_lg:** VHB2-246_a_lg.png
#### y b
**loai_cau:** tu_luan
**cau_hoi:** Chứng minh rằng $\dfrac{AM}{BN}=\left(\dfrac{AI}{BI}\right)^2$.
**da_biet:** Biết $\triangle AIM\backsim\triangle ABI$ (ý a).
**loi_giai:**
**Sơ đồ tư duy**

**Mấu chốt:** Từ ý a có $AI^2=AM\cdot AB$; làm tương tự cho $B$ (chứng minh $\triangle BIN\backsim\triangle BAI$) để có $BI^2=BN\cdot BA$, rồi chia hai đẳng thức vế theo vế.

- n1 | - | $AI^2=AM\cdot AB$ | gt | từ $\triangle AIM\backsim\triangle ABI$ có $\dfrac{AM}{AI}=\dfrac{AI}{AB}$
- n2 | - | $\widehat{BIN}=\dfrac{\widehat{A}}{2}$ | gt | $\triangle INC$ vuông tại $I$ nên $\widehat{INC}=90^\circ-\dfrac{\widehat{C}}{2}$; $\widehat{INC}$ là góc ngoài của $\triangle BIN$ tại $N$
- n3 | - | $\triangle BIN\backsim\triangle BAI$ | n2, gt | (g.g): $\widehat{IBN}=\widehat{ABI}=\dfrac{\widehat{B}}{2}$ và $\widehat{BIN}=\widehat{BAI}=\dfrac{\widehat{A}}{2}$
- n4 | - | $BI^2=BN\cdot BA$ | n3 | $\dfrac{BN}{BI}=\dfrac{BI}{BA}$
- n5 | - | $\dfrac{AM}{BN}=\left(\dfrac{AI}{BI}\right)^2$ | n1, n4 | chia hai đẳng thức vế theo vế

**Phần 2. Trình bày**

[[so-do:n1]]
Vì $\triangle AIM\backsim\triangle ABI$ (ý a)
nên $\dfrac{AM}{AI}=\dfrac{AI}{AB}$ (hai cạnh tương ứng tỉ lệ).
Suy ra $AI^2=AM\cdot AB$. (1)
[[so-do:n2]]
Vì $MN\perp CI$ tại $I$ (gt)
nên $\triangle INC$ vuông tại $I$.
Vì $CI$ là tia phân giác của $\widehat{ACB}$ (gt)
nên $\widehat{ICN}=\dfrac{\widehat{C}}{2}$.
Suy ra $\widehat{INC}=90^\circ-\dfrac{\widehat{C}}{2}$ (hai góc nhọn của tam giác vuông phụ nhau).
Vì $N$ thuộc cạnh $BC$ nên $\widehat{INC}$ là góc ngoài của $\triangle BIN$ tại $N$.
Do đó $\widehat{INC}=\widehat{IBN}+\widehat{BIN}$ (tính chất góc ngoài của tam giác).
Vì $BI$ là tia phân giác của $\widehat{ABC}$ (gt)
nên $\widehat{IBN}=\dfrac{\widehat{B}}{2}$.
Suy ra $\widehat{BIN}=90^\circ-\dfrac{\widehat{C}}{2}-\dfrac{\widehat{B}}{2}=\dfrac{\widehat{A}}{2}$
(tổng ba góc của tam giác).
[[so-do:n3]]
Vì $AI$ là tia phân giác của $\widehat{BAC}$ (gt)
nên $\widehat{BAI}=\dfrac{\widehat{A}}{2}$.
Xét $\triangle BIN$ và $\triangle BAI$ có:
$\widehat{IBN}=\widehat{ABI}=\dfrac{\widehat{B}}{2}$ ($BI$ là tia phân giác)
$\widehat{BIN}=\widehat{BAI}=\dfrac{\widehat{A}}{2}$ (cmt)
Do đó $\triangle BIN\backsim\triangle BAI$ (g.g).
[[so-do:n4]]
Suy ra $\dfrac{BN}{BI}=\dfrac{BI}{BA}$ (hai cạnh tương ứng tỉ lệ).
Do đó $BI^2=BN\cdot BA$. (2)
[[so-do:n5]]
Chia (1) cho (2) theo từng vế:
$\dfrac{AI^2}{BI^2}=\dfrac{AM\cdot AB}{BN\cdot BA}=\dfrac{AM}{BN}$.
Vậy $\dfrac{AM}{BN}=\left(\dfrac{AI}{BI}\right)^2$.
**hinh_lg:** VHB2-246_b_lg.png
**nghi_van:** Đề ghi "cắt $AC$, $BC$" (cạnh hoặc đường thẳng); kho đọc $M$ thuộc cạnh $AC$, $N$ thuộc cạnh $BC$ (đúng với mọi tam giác nhọn đã thử, và khớp hình sách). Đã kiểm số 60 tam giác: $\widehat{AIM}=\dfrac{\widehat{B}}{2}$, g.g, $AI^2=AM\cdot AB$, $BI^2=BN\cdot BA$, $\dfrac{AM}{BN}=\left(\dfrac{AI}{BI}\right)^2$.
