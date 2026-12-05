##ĐL Định lí Pythagore và định lí Pythagore đảo (nhắc lại)
Nếu $\triangle ABC$ vuông tại $A$
thì $BC^2=AB^2+AC^2$.
Đảo lại, nếu $\triangle ABC$ có $BC^2=AB^2+AC^2$
thì $\triangle ABC$ vuông tại $A$.

##ĐL Trường hợp 1: một góc nhọn bằng nhau
Nếu tam giác vuông này có một góc nhọn
bằng một góc nhọn của tam giác vuông kia
thì hai tam giác vuông đó đồng dạng.
Xét $\triangle ABC$ vuông tại $A$ và $\triangle A'B'C'$ vuông tại $A'$.
Nếu $\widehat{B'}=\widehat{B}$
thì $\triangle A'B'C'\backsim\triangle ABC$ (g.g).
Lí do: hai tam giác có $\widehat{A'}=\widehat{A}=90^\circ$ và $\widehat{B'}=\widehat{B}$.

{{HINH:ddv_hai_tam_giac|Tam giác ABC vuông tại A và tam giác A′B′C′ vuông tại A′}}

##ĐL Trường hợp 2: hai cạnh góc vuông tỉ lệ
Nếu hai cạnh góc vuông của tam giác vuông này
tỉ lệ với hai cạnh góc vuông của tam giác vuông kia
thì hai tam giác vuông đó đồng dạng.
Xét $\triangle ABC$ vuông tại $A$ và $\triangle A'B'C'$ vuông tại $A'$.
Nếu $\dfrac{A'B'}{AB}=\dfrac{A'C'}{AC}$
thì $\triangle A'B'C'\backsim\triangle ABC$ (c.g.c).
Lí do: góc xen giữa hai cặp cạnh tỉ lệ là hai góc vuông, $\widehat{A'}=\widehat{A}=90^\circ$.

##ĐL Trường hợp 3: cạnh huyền và một cạnh góc vuông tỉ lệ
Nếu cạnh huyền và một cạnh góc vuông của tam giác vuông này
tỉ lệ với cạnh huyền và một cạnh góc vuông của tam giác vuông kia
thì hai tam giác vuông đó đồng dạng.
Xét $\triangle ABC$ vuông tại $A$ và $\triangle A'B'C'$ vuông tại $A'$.
Nếu $\dfrac{B'C'}{BC}=\dfrac{A'B'}{AB}$
thì $\triangle A'B'C'\backsim\triangle ABC$ (cạnh huyền – cạnh góc vuông).

##TC Chứng minh trường hợp cạnh huyền – cạnh góc vuông (dùng định lí Pythagore)
Đặt $\dfrac{B'C'}{BC}=\dfrac{A'B'}{AB}=k$.
Khi đó $B'C'=k\cdot BC$ và $A'B'=k\cdot AB$.
Theo định lí Pythagore trong $\triangle A'B'C'$ vuông tại $A'$:
$A'C'^2=B'C'^2-A'B'^2=k^2\cdot BC^2-k^2\cdot AB^2=k^2\left(BC^2-AB^2\right)$.
Theo định lí Pythagore trong $\triangle ABC$ vuông tại $A$:
$AC^2=BC^2-AB^2$.
Suy ra $A'C'^2=k^2\cdot AC^2$, do đó $A'C'=k\cdot AC$.
Vậy $\dfrac{A'B'}{AB}=\dfrac{A'C'}{AC}=\dfrac{B'C'}{BC}=k$
nên $\triangle A'B'C'\backsim\triangle ABC$ (c.c.c).

##ĐN Hình chiếu của cạnh góc vuông trên cạnh huyền
Cho $\triangle ABC$ vuông tại $A$, đường cao $AH$ ($H\in BC$).
Vì $\widehat{B}$, $\widehat{C}$ là góc nhọn nên $H$ nằm giữa $B$ và $C$.
Đoạn $BH$ gọi là hình chiếu của cạnh góc vuông $AB$ trên cạnh huyền $BC$.
Đoạn $CH$ gọi là hình chiếu của cạnh góc vuông $AC$ trên cạnh huyền $BC$.
Kí hiệu thường dùng: $BC=a$, $CA=b$, $AB=c$, $AH=h$, $CH=b'$, $BH=c'$.

{{HINH:ddv_ki_hieu|Tam giác ABC vuông tại A, đường cao AH và các kí hiệu}}

##TC Ba tam giác vuông đồng dạng tạo bởi đường cao ứng với cạnh huyền
Cho $\triangle ABC$ vuông tại $A$, đường cao $AH$.
- $\triangle HBA\backsim\triangle ABC$ (g.g),
  vì $\widehat{BHA}=\widehat{BAC}=90^\circ$ và $\widehat{B}$ chung.
- $\triangle HAC\backsim\triangle ABC$ (g.g),
  vì $\widehat{AHC}=\widehat{BAC}=90^\circ$ và $\widehat{C}$ chung.
- $\triangle HBA\backsim\triangle HAC$ (g.g),
  vì $\widehat{BHA}=\widehat{AHC}=90^\circ$ và $\widehat{HBA}=\widehat{HAC}$ (cùng phụ với $\widehat{HAB}$).

##ĐL Hệ thức lượng trong tam giác vuông
Cho $\triangle ABC$ vuông tại $A$, đường cao $AH$.
Khi đó:
- $AB^2=BH\cdot BC$ và $AC^2=CH\cdot BC$ (tức $c^2=a\cdot c'$, $b^2=a\cdot b'$).
- $AH^2=BH\cdot HC$ (tức $h^2=b'\cdot c'$).
- $AB\cdot AC=AH\cdot BC$ (tức $b\cdot c=a\cdot h$).
- $\dfrac{1}{AH^2}=\dfrac{1}{AB^2}+\dfrac{1}{AC^2}$ (tức $\dfrac{1}{h^2}=\dfrac{1}{b^2}+\dfrac{1}{c^2}$).

##TC Chứng minh các hệ thức lượng bằng tam giác đồng dạng
Từ $\triangle HBA\backsim\triangle ABC$ suy ra $\dfrac{HB}{AB}=\dfrac{BA}{BC}$
nên $AB^2=BH\cdot BC$.
Từ $\triangle HAC\backsim\triangle ABC$ suy ra $\dfrac{HC}{AC}=\dfrac{AC}{BC}$
nên $AC^2=CH\cdot BC$.
Từ $\triangle HBA\backsim\triangle HAC$ suy ra $\dfrac{HB}{HA}=\dfrac{HA}{HC}$
nên $AH^2=BH\cdot HC$.
Từ $\triangle HBA\backsim\triangle ABC$ suy ra $\dfrac{HA}{AC}=\dfrac{BA}{BC}$
nên $AB\cdot AC=AH\cdot BC$.
Bình phương hai vế ta được $AH^2\cdot BC^2=AB^2\cdot AC^2$.
Mà $BC^2=AB^2+AC^2$ (định lí Pythagore)
nên $\dfrac{1}{AH^2}=\dfrac{BC^2}{AB^2\cdot AC^2}=\dfrac{AB^2+AC^2}{AB^2\cdot AC^2}$.
Vậy $\dfrac{1}{AH^2}=\dfrac{1}{AB^2}+\dfrac{1}{AC^2}$.

##TC Hệ quả của các hệ thức lượng
- Cộng hai hệ thức đầu: $AB^2+AC^2=BC\cdot(BH+CH)=BC\cdot BC=BC^2$.
  Đây là một cách chứng minh định lí Pythagore bằng tam giác đồng dạng.
- Chia hai hệ thức đầu: $\dfrac{AB^2}{AC^2}=\dfrac{BH}{CH}$.
  Bình phương tỉ số hai cạnh góc vuông bằng tỉ số hai hình chiếu của chúng trên cạnh huyền.

##TC Hình hai đường cao của tam giác
Cho $\triangle ABC$ có ba góc nhọn,
hai đường cao $BE$, $CF$ ($E\in AC$, $F\in AB$) cắt nhau tại $H$.
- $\triangle ABE\backsim\triangle ACF$ (g.g),
  vì $\widehat{AEB}=\widehat{AFC}=90^\circ$ và $\widehat{BAC}$ chung.
  Suy ra $\dfrac{AE}{AF}=\dfrac{AB}{AC}$, tức $AE\cdot AC=AF\cdot AB$.
- Từ $\dfrac{AE}{AB}=\dfrac{AF}{AC}$ và $\widehat{BAC}$ chung
  suy ra $\triangle AEF\backsim\triangle ABC$ (c.g.c),
  do đó $\widehat{AEF}=\widehat{ABC}$ và $\widehat{AFE}=\widehat{ACB}$.
- $\triangle HFB\backsim\triangle HEC$ (g.g),
  vì $\widehat{HFB}=\widehat{HEC}=90^\circ$ và $\widehat{FHB}=\widehat{EHC}$ (hai góc đối đỉnh).
  Suy ra $\dfrac{HF}{HE}=\dfrac{HB}{HC}$, tức $HB\cdot HE=HC\cdot HF$.

{{HINH:ddv_hai_duong_cao|Hai đường cao BE, CF của tam giác ABC cắt nhau tại H}}

##PP Cách dùng các trường hợp đồng dạng của tam giác vuông
Tìm các góc vuông trong hình để chọn ra các tam giác vuông
Với hai tam giác vuông, chỉ cần thêm MỘT điều trong ba trường hợp
Tìm cặp góc nhọn bằng nhau: góc chung, đối đỉnh, cùng phụ một góc
Viết đồng dạng đúng thứ tự: đỉnh góc vuông ứng với đỉnh góc vuông
Đẳng thức tích $MN\cdot PQ=RS\cdot UV$: đổi thành $\dfrac{MN}{RS}=\dfrac{UV}{PQ}$ rồi tìm hai tam giác
Tính độ dài: chọn hệ thức chỉ chứa đúng một đoạn chưa biết
Kết hợp định lí Pythagore và $BC=BH+HC$ để tìm các đoạn còn lại

##CY Lưu ý
- Viết đúng thứ tự đỉnh tương ứng.
  Viết $\triangle HBA\backsim\triangle ABC$ là đúng,
  viết $\triangle HAB\backsim\triangle ABC$ là sai
  vì $\widehat{HAB}\ne\widehat{ABC}$ (trừ khi tam giác vuông cân).
- Trường hợp cạnh huyền – cạnh góc vuông phải lập đúng cặp:
  cạnh huyền với cạnh huyền, cạnh góc vuông với cạnh góc vuông.
  Đây là trường hợp riêng của tam giác vuông.
  Với tam giác thường,
  hai cặp cạnh tỉ lệ và một cặp góc KHÔNG xen giữa bằng nhau
  thì chưa kết luận được hai tam giác đồng dạng.
- Các hệ thức lượng chỉ dùng cho đường cao ứng với CẠNH HUYỀN của tam giác vuông.
- Không nhầm $\dfrac{1}{AH}=\dfrac{1}{AB}+\dfrac{1}{AC}$ (sai), hệ thức đúng có bình phương.
- Ở bài này chỉ dùng các trường hợp đồng dạng,
  định lí Pythagore và các hệ thức lượng trên.
  Tính chất về đường cao tương ứng,
  chu vi và diện tích của hai tam giác đồng dạng học ở bài sau.
