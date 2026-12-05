##ĐN Hai tam giác đồng dạng
Tam giác $A'B'C'$ gọi là đồng dạng với tam giác $ABC$ nếu
$\widehat{A'}=\widehat{A}$, $\widehat{B'}=\widehat{B}$, $\widehat{C'}=\widehat{C}$
và $\dfrac{A'B'}{AB}=\dfrac{B'C'}{BC}=\dfrac{C'A'}{CA}$.
Kí hiệu $\triangle A'B'C'\backsim\triangle ABC$.
Khi viết kí hiệu, các đỉnh tương ứng đặt cùng vị trí:
$A'$ ứng với $A$, $B'$ ứng với $B$, $C'$ ứng với $C$.

{{HINH:dd_dinh_nghia|Tam giác A'B'C' đồng dạng với tam giác ABC}}

##ĐN Tỉ số đồng dạng
Nếu $\triangle A'B'C'\backsim\triangle ABC$
và $\dfrac{A'B'}{AB}=\dfrac{B'C'}{BC}=\dfrac{C'A'}{CA}=k$
thì $k$ gọi là tỉ số đồng dạng của $\triangle A'B'C'$ với $\triangle ABC$.
Cạnh của tam giác viết trước nằm ở tử số.
Hai tam giác bằng nhau thì đồng dạng với tỉ số $k=1$.

##TC Tính chất của hai tam giác đồng dạng
- Phản xạ: mỗi tam giác đồng dạng với chính nó (tỉ số $1$).
- Đối xứng: nếu $\triangle A'B'C'\backsim\triangle ABC$ theo tỉ số $k$
  thì $\triangle ABC\backsim\triangle A'B'C'$ theo tỉ số $\dfrac{1}{k}$.
- Bắc cầu: nếu $\triangle A'B'C'\backsim\triangle A''B''C''$ theo tỉ số $k_1$
  và $\triangle A''B''C''\backsim\triangle ABC$ theo tỉ số $k_2$
  thì $\triangle A'B'C'\backsim\triangle ABC$ theo tỉ số $k_1k_2$.
- Tỉ số chu vi của hai tam giác đồng dạng bằng tỉ số đồng dạng.
  Thật vậy, từ $\dfrac{A'B'}{AB}=\dfrac{B'C'}{BC}=\dfrac{C'A'}{CA}=k$
  và tính chất dãy tỉ số bằng nhau
  suy ra $\dfrac{A'B'+B'C'+C'A'}{AB+BC+CA}=k$.

##ĐL Định lí: đường thẳng song song với một cạnh tạo tam giác đồng dạng
Nếu một đường thẳng cắt hai cạnh của tam giác
và song song với cạnh còn lại
thì nó tạo thành một tam giác mới đồng dạng với tam giác đã cho.
Xét $\triangle ABC$ có $M\in AB$, $N\in AC$ và $MN\parallel BC$
thì $\triangle AMN\backsim\triangle ABC$.

{{HINH:dd_co_ban|MN song song BC tạo tam giác AMN đồng dạng với tam giác ABC}}

##TC Chứng minh định lí
Vì $MN\parallel BC$
nên $\widehat{AMN}=\widehat{ABC}$, $\widehat{ANM}=\widehat{ACB}$ (hai góc đồng vị).
Lại có $\widehat{MAN}=\widehat{BAC}$ (góc chung).
Theo hệ quả của định lí Thalès,
$\dfrac{AM}{AB}=\dfrac{AN}{AC}=\dfrac{MN}{BC}$.
Hai tam giác có ba cặp góc bằng nhau
và ba cặp cạnh tương ứng tỉ lệ
nên $\triangle AMN\backsim\triangle ABC$ (định nghĩa hai tam giác đồng dạng).

##TC Định lí vẫn đúng khi đường thẳng cắt phần kéo dài hai cạnh
Đường thẳng song song với $BC$ cắt các đường thẳng $AB$, $AC$ tại $M$, $N$
ở dạng kéo dài cùng phía hoặc dạng đồng hồ cát
thì vẫn có $\triangle AMN\backsim\triangle ABC$.
Chứng minh như trên.
Ở dạng kéo dài, các cặp góc bằng nhau là góc đồng vị.
Ở dạng đồng hồ cát, $\widehat{AMN}=\widehat{ABC}$ (hai góc so le trong)
và $\widehat{MAN}=\widehat{BAC}$ (hai góc đối đỉnh).
Tỉ số các cạnh lấy từ hệ quả của định lí Thalès.

{{HINH:dd_co_ban_mo_rong|a) Dạng kéo dài cùng phía; b) Dạng đồng hồ cát}}

##ĐL Trường hợp đồng dạng thứ nhất (c.c.c)
Nếu ba cạnh của tam giác này tỉ lệ với ba cạnh của tam giác kia
thì hai tam giác đó đồng dạng.
Xét $\triangle A'B'C'$ và $\triangle ABC$
có $\dfrac{A'B'}{AB}=\dfrac{A'C'}{AC}=\dfrac{B'C'}{BC}$
thì $\triangle A'B'C'\backsim\triangle ABC$ (c.c.c).

##TC Chứng minh trường hợp c.c.c
Nếu $A'B'=AB$ thì từ giả thiết suy ra ba cặp cạnh bằng nhau,
hai tam giác bằng nhau nên đồng dạng.
Nếu $A'B'<AB$, trên cạnh $AB$ lấy điểm $M$ sao cho $AM=A'B'$,
qua $M$ kẻ đường thẳng song song với $BC$, cắt $AC$ tại $N$.
Theo định lí trên, $\triangle AMN\backsim\triangle ABC$
nên $\dfrac{AM}{AB}=\dfrac{AN}{AC}=\dfrac{MN}{BC}$.
Thay $AM=A'B'$ rồi so với giả thiết
ta được $\dfrac{AN}{AC}=\dfrac{A'C'}{AC}$ và $\dfrac{MN}{BC}=\dfrac{B'C'}{BC}$.
Suy ra $AN=A'C'$ và $MN=B'C'$.
Do đó $\triangle AMN=\triangle A'B'C'$ (c.c.c).
Từ $\triangle A'B'C'\backsim\triangle AMN$ (tỉ số $1$)
và $\triangle AMN\backsim\triangle ABC$
suy ra $\triangle A'B'C'\backsim\triangle ABC$ (tính chất bắc cầu).
Nếu $A'B'>AB$ thì làm như trên, đổi vai trò hai tam giác.

{{HINH:dd_ccc_cm|Chứng minh c.c.c: lấy M trên AB với AM = A'B', kẻ MN song song BC (nét đứt đỏ)}}

##ĐL Trường hợp đồng dạng thứ hai (c.g.c)
Nếu hai cạnh của tam giác này tỉ lệ với hai cạnh của tam giác kia
và hai góc tạo bởi các cặp cạnh đó bằng nhau
thì hai tam giác đó đồng dạng.
Xét $\triangle A'B'C'$ và $\triangle ABC$
có $\dfrac{A'B'}{AB}=\dfrac{A'C'}{AC}$ và $\widehat{A'}=\widehat{A}$
thì $\triangle A'B'C'\backsim\triangle ABC$ (c.g.c).

##TC Chứng minh trường hợp c.g.c
Xét trường hợp $A'B'<AB$.
Trường hợp $A'B'=AB$ cho hai tam giác bằng nhau (c.g.c),
trường hợp $A'B'>AB$ thì đổi vai trò hai tam giác.
Lấy $M$ trên cạnh $AB$ sao cho $AM=A'B'$,
kẻ $MN\parallel BC$ ($N\in AC$).
Ta có $\triangle AMN\backsim\triangle ABC$
nên $\dfrac{AM}{AB}=\dfrac{AN}{AC}$.
Mà $AM=A'B'$ và $\dfrac{A'B'}{AB}=\dfrac{A'C'}{AC}$ (gt)
nên $AN=A'C'$.
Xét $\triangle AMN$ và $\triangle A'B'C'$
có $AM=A'B'$, $\widehat{MAN}=\widehat{B'A'C'}$, $AN=A'C'$
nên $\triangle AMN=\triangle A'B'C'$ (c.g.c).
Suy ra $\triangle A'B'C'\backsim\triangle ABC$ (tính chất bắc cầu).

{{HINH:dd_cgc_cm|Chứng minh c.g.c: AM = A'B', MN song song BC (nét đứt đỏ)}}

##ĐL Trường hợp đồng dạng thứ ba (g.g)
Nếu hai góc của tam giác này lần lượt bằng hai góc của tam giác kia
thì hai tam giác đó đồng dạng.
Xét $\triangle A'B'C'$ và $\triangle ABC$
có $\widehat{A'}=\widehat{A}$, $\widehat{B'}=\widehat{B}$
thì $\triangle A'B'C'\backsim\triangle ABC$ (g.g).

##TC Chứng minh trường hợp g.g
Xét trường hợp $A'B'<AB$.
Trường hợp $A'B'=AB$ cho hai tam giác bằng nhau (g.c.g),
trường hợp $A'B'>AB$ thì đổi vai trò hai tam giác.
Lấy $M$ trên cạnh $AB$ sao cho $AM=A'B'$,
kẻ $MN\parallel BC$ ($N\in AC$).
Ta có $\triangle AMN\backsim\triangle ABC$
và $\widehat{AMN}=\widehat{ABC}$ (hai góc đồng vị).
Mà $\widehat{ABC}=\widehat{A'B'C'}$ (gt)
nên $\widehat{AMN}=\widehat{A'B'C'}$.
Xét $\triangle AMN$ và $\triangle A'B'C'$
có $\widehat{MAN}=\widehat{B'A'C'}$, $AM=A'B'$, $\widehat{AMN}=\widehat{A'B'C'}$
nên $\triangle AMN=\triangle A'B'C'$ (g.c.g).
Suy ra $\triangle A'B'C'\backsim\triangle ABC$ (tính chất bắc cầu).
Hai tam giác có hai cặp góc bằng nhau
thì cặp góc thứ ba cũng bằng nhau (tổng ba góc của tam giác).

{{HINH:dd_gg_cm|Chứng minh g.g: AM = A'B', MN song song BC (nét đứt đỏ)}}

##TC Hai tam giác có chung góc: góc bằng nhau khi và chỉ khi tích bằng nhau
Cho $\triangle ABC$, điểm $D$ thuộc tia $AB$, điểm $E$ thuộc tia $AC$.
Ba điều sau tương đương:
- $\widehat{ADE}=\widehat{ACB}$;
- $AD\cdot AB=AE\cdot AC$;
- $\triangle ADE\backsim\triangle ACB$.
Chứng minh.
Từ $\widehat{ADE}=\widehat{ACB}$ và góc $A$ chung
suy ra $\triangle ADE\backsim\triangle ACB$ (g.g).
Từ $AD\cdot AB=AE\cdot AC$ suy ra $\dfrac{AD}{AC}=\dfrac{AE}{AB}$,
cùng với góc $A$ chung xen giữa
suy ra $\triangle ADE\backsim\triangle ACB$ (c.g.c).
Ngược lại, từ $\triangle ADE\backsim\triangle ACB$
suy ra $\widehat{ADE}=\widehat{ACB}$ và $\dfrac{AD}{AC}=\dfrac{AE}{AB}$.
Kết quả vẫn đúng ở dạng đối đỉnh:
$D$, $E$ nằm trên hai tia đối của tia $AB$, tia $AC$
(hai đoạn $BD$, $CE$ cắt nhau tại $A$),
khi đó dùng $\widehat{DAE}=\widehat{CAB}$ (hai góc đối đỉnh) thay cho góc chung.

{{HINH:dd_chung_goc|a) D, E trên hai tia AB, AC; b) dạng đối đỉnh}}

##TC Trường hợp đặc biệt: $MA^2=MB\cdot MC$
Cho $\triangle MAC$, điểm $B$ nằm giữa $M$ và $C$.
Nếu $\widehat{MAB}=\widehat{MCA}$
thì $\triangle MAB\backsim\triangle MCA$ (g.g, góc $M$ chung),
suy ra $\dfrac{MA}{MC}=\dfrac{MB}{MA}$,
tức $MA^2=MB\cdot MC$.
Ngược lại, nếu $MA^2=MB\cdot MC$
thì $\dfrac{MA}{MC}=\dfrac{MB}{MA}$, cùng với góc $M$ chung
suy ra $\triangle MAB\backsim\triangle MCA$ (c.g.c),
do đó $\widehat{MAB}=\widehat{MCA}$.
Đây là hệ thức cát tuyến – tiếp tuyến sẽ gặp lại ở đường tròn.

{{HINH:dd_cat_tuyen|Góc MAB bằng góc MCA khi và chỉ khi MA² = MB·MC}}

##PP Cách chứng minh hai tam giác đồng dạng
Viết tên hai tam giác theo đúng thứ tự đỉnh tương ứng trước khi xét.
Có đường thẳng song song với một cạnh: dùng ngay định lí cơ bản.
Tìm hai cặp góc bằng nhau rồi dùng trường hợp g.g.
Nguồn góc bằng nhau: góc chung, đối đỉnh, so le trong, đồng vị.
Chỉ có một cặp góc bằng nhau: xét hai cặp cạnh kề góc đó (c.g.c).
Đề cho tích $AD\cdot AB=AE\cdot AC$: đổi thành tỉ số rồi dùng c.g.c.
Chỉ biết ba cạnh: xếp cạnh tăng dần, so ba tỉ số (c.c.c).
Khó thấy trực tiếp: tìm tam giác trung gian hoặc kẻ thêm đường song song.

##PP Cách khai thác hai tam giác đồng dạng
Viết ba tỉ số cạnh tương ứng theo đúng thứ tự đỉnh.
Chọn hai tỉ số chứa đoạn cần tìm, thay số để tính độ dài.
Nhân chéo tỉ lệ thức để được đẳng thức tích $AD\cdot AB=AE\cdot AC$.
Dùng cặp góc tương ứng bằng nhau để suy ra song song, vuông góc.
Dùng tỉ số, góc vừa có để chứng minh cặp tam giác đồng dạng tiếp theo.

##CY Lưu ý
- Thứ tự đỉnh quyết định tỉ số.
  $\triangle ABC\backsim\triangle DEF$ nghĩa là $A$, $B$, $C$ lần lượt ứng với $D$, $E$, $F$,
  khi đó $\dfrac{AB}{DE}=\dfrac{BC}{EF}=\dfrac{CA}{FD}$.
  Viết sai thứ tự đỉnh thì các tỉ số và cặp góc suy ra đều sai.
- Ở trường hợp c.c.c, cạnh nhỏ nhất ứng với cạnh nhỏ nhất,
  cạnh lớn nhất ứng với cạnh lớn nhất.
  Hai đỉnh tương ứng là hai đỉnh đối diện với một cặp cạnh tương ứng.
- Ở trường hợp c.g.c,
  góc bằng nhau phải là góc xen giữa hai cặp cạnh tỉ lệ.
  Hai cặp cạnh tỉ lệ và một cặp góc không xen giữa bằng nhau
  thì chưa kết luận được hai tam giác đồng dạng.
- Ở hình chung góc, $\widehat{ADE}=\widehat{ACB}$ cho $\triangle ADE\backsim\triangle ACB$
  ($D$ ứng với $C$), không phải $\triangle ADE\backsim\triangle ABC$.
  Khi đó $DE$ nói chung không song song với $BC$.
- Tỉ số đồng dạng của $\triangle A'B'C'$ với $\triangle ABC$ là $\dfrac{A'B'}{AB}$;
  đổi thứ tự hai tam giác thì tỉ số thành $\dfrac{AB}{A'B'}$.
- Trong bài này chưa dùng tỉ số đường cao, tỉ số diện tích
  và hệ thức lượng trong tam giác vuông (các bài sau).
