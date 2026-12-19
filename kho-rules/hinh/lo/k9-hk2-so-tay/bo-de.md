# PHẦN 1. CÁC BỔ ĐỀ HAY DÙNG

### 1.0. Cách dùng phần này

##TC Cách dùng
Phần này gồm 10 nhóm bổ đề; mỗi nhóm mở bằng khung "Nhận ra khi nào", sau đó là từng bổ đề: phát biểu · hình · chứng minh.
Lời giải ở các Phần sau trích bổ đề bằng TÊN trong ngoặc (tên ghi ở đầu khung bổ đề), không chứng minh lại.
Các tên hay trích: (trung tuyến ứng với cạnh huyền) · (đường kính vuông góc với dây) · (điểm chính giữa cung).
Lời giải các bài toán ở những Phần sau chỉ dùng kiến thức trong sách giáo khoa: góc nội tiếp, góc ở tâm, tứ giác nội tiếp, hai tam giác vuông chung cạnh huyền, tam giác đồng dạng.
Các bổ đề KHÔNG có trong sách giáo khoa: phương tích, phương tích đảo, dấu hiệu tứ giác nội tiếp (từ hai góc bằng nhau), góc tạo bởi tiếp tuyến và dây, mẹ con đảo, trung tuyến tương ứng, tam giác xoay, bổ đề trực tâm. Đọc để nhìn ra hướng làm; khi viết bài không ưu tiên dùng, muốn dùng thì phải chép lại phần chứng minh.

##CY
Gần như mọi bài hình học kì 2 đều đi một đường: chứng minh tứ giác nội tiếp $\Rightarrow$ đổi góc $\Rightarrow$ tam giác đồng dạng $\Rightarrow$ hệ thức.
Nhóm 5, 6, 9 là "máy chuyển góc" (tứ giác nội tiếp, tiếp tuyến, dây cung); nhóm 7, 8 là "máy đồng dạng"; nhóm 1–4 là công cụ trung điểm, song song, phân giác; nhóm 10 gắn với mô hình trực tâm.

### 1.1. Bổ đề trung tuyến – cạnh huyền

##NX Nhận ra khi nào
Tứ giác có hai góc vuông cùng nhìn một cạnh $\Rightarrow$ bốn đỉnh cùng thuộc đường tròn có đường kính là cạnh đó (bổ đề 1.2) — câu đầu của hầu hết các mô hình.
Biết độ dài trung tuyến bằng nửa cạnh tương ứng $\Rightarrow$ tam giác vuông (bổ đề 1.3).
Trên cạnh huyền có một điểm tạo ra tam giác cân $\Rightarrow$ điểm đó là trung điểm cạnh huyền (bổ đề 1.4).

##TC Bổ đề 1.1 — Trung tuyến ứng với cạnh huyền
Cho $\triangle ABC$ vuông tại $A$, $M$ là trung điểm của $BC$.
Khi đó $MA=MB=MC=\dfrac{BC}{2}$.

[HÌNH: bd1-1]

##VD Chứng minh
Chứng minh $MA=\dfrac{BC}{2}$.
Bài giải:
Lấy $D$ đối xứng với $A$ qua $M$.
Bước 1: $ABDC$ là hình chữ nhật
- $M$ là trung điểm của $BC$ và $AD$ $\Rightarrow ABDC$ là hình bình hành
- $\widehat{BAC}=90^\circ$ $\Rightarrow ABDC$ là hình chữ nhật
Bước 2: $MA=\dfrac{BC}{2}$
- $AD=BC$ (hai đường chéo của hình chữ nhật)
- $MA=\dfrac{AD}{2}$ $\Rightarrow MA=\dfrac{BC}{2}$
Vậy $MA=MB=MC=\dfrac{BC}{2}$.

##TC Bổ đề 1.2 — Hai tam giác vuông chung cạnh huyền
Cho $\triangle ABC$ vuông tại $B$ và $\triangle ADC$ vuông tại $D$ (chung cạnh huyền $AC$).
Khi đó bốn điểm $A$, $B$, $C$, $D$ cùng thuộc đường tròn đường kính $AC$.

[HÌNH: bd1-2]

##VD Chứng minh
Chứng minh $A$, $B$, $C$, $D$ cùng thuộc đường tròn đường kính $AC$.
Bài giải:
Gọi $I$ là trung điểm của $AC$.
Bước 1: $IA=IB=IC=ID$
- $\triangle ABC$ vuông tại $B$ $\Rightarrow IB=\dfrac{AC}{2}$ (bổ đề 1.1)
- Tương tự, $\triangle ADC$ vuông tại $D$ $\Rightarrow ID=\dfrac{AC}{2}$
Vậy $IA=IB=IC=ID$ $\Rightarrow A$, $B$, $C$, $D$ cùng thuộc đường tròn tâm $I$ đường kính $AC$.

##TC Bổ đề 1.3 — Trung tuyến bằng nửa cạnh (đảo)
Cho $\triangle ABC$ có trung tuyến $AM$ và $AM=\dfrac{BC}{2}$.
Khi đó $\triangle ABC$ vuông tại $A$.

[HÌNH: bd1-3]

##VD Chứng minh
Chứng minh $\widehat{BAC}=90^\circ$.
Bài giải:
Bước 1: $\widehat{BAC}=\widehat{B}+\widehat{C}$
- $MA=MB=\dfrac{BC}{2}$ $\Rightarrow\triangle MAB$ cân tại $M$
- $\Rightarrow\widehat{MAB}=\widehat{B}$
- Tương tự, $MA=MC=\dfrac{BC}{2}$ $\Rightarrow\widehat{MAC}=\widehat{C}$
- $\widehat{BAC}=\widehat{MAB}+\widehat{MAC}=\widehat{B}+\widehat{C}$
Bước 2: $\widehat{BAC}=90^\circ$
- $\widehat{BAC}+\widehat{B}+\widehat{C}=180^\circ$ $\Rightarrow 2\,\widehat{BAC}=180^\circ$
Vậy $\widehat{BAC}=90^\circ$, $\triangle ABC$ vuông tại $A$.

##TC Bổ đề 1.4 — Điểm trên cạnh huyền tạo tam giác cân
Cho $\triangle ABC$ vuông tại $A$, điểm $M$ thuộc cạnh $BC$ sao cho $\triangle MAB$ cân tại $M$.
Khi đó $\triangle MAC$ cũng cân tại $M$ và $M$ là trung điểm của $BC$.

[HÌNH: bd1-4]

##VD Chứng minh
Chứng minh $\triangle MAC$ cân tại $M$ và $MB=MC$.
Bài giải:
Bước 1: $\widehat{MAC}=\widehat{C}$
- $\triangle MAB$ cân tại $M$ $\Rightarrow\widehat{MAB}=\widehat{B}$
- $\widehat{MAC}=90^\circ-\widehat{MAB}=90^\circ-\widehat{B}$
- $\widehat{C}=90^\circ-\widehat{B}$ $\Rightarrow\widehat{MAC}=\widehat{C}$
Bước 2: $MB=MC$
- $\widehat{MAC}=\widehat{C}$ $\Rightarrow\triangle MAC$ cân tại $M$
- $\Rightarrow MC=MA=MB$
Vậy $\triangle MAC$ cân tại $M$ và $M$ là trung điểm của $BC$.

### 1.2. Bổ đề cặp trung điểm

##NX Nhận ra khi nào
Đề có một đoạn thẳng song song với một cạnh của tam giác (hoặc hai đáy của hình thang) cùng trung điểm của nó.
Đường nối đỉnh với trung điểm cạnh đáy đi qua trung điểm của mọi đoạn song song với đáy $\Rightarrow$ dùng để chứng minh trung điểm, thẳng hàng.

##TC Bổ đề 2.1 — Trung tuyến chia đôi đoạn song song
Cho $\triangle ABC$, $MN\parallel BC$ ($M$ thuộc đường thẳng $AB$, $N$ thuộc đường thẳng $AC$), $D$ là trung điểm của $BC$, $AD$ cắt $MN$ tại $E$.
Khi đó $E$ là trung điểm của $MN$.
Kết quả vẫn đúng khi $M$, $N$ nằm trên tia đối của tia $AB$, $AC$.

[HÌNH: bd2-1]

##VD Chứng minh
Chứng minh $EM=EN$.
Bài giải:
Bước 1: $\dfrac{EM}{DB}=\dfrac{EN}{DC}$
- $EM\parallel DB$ $\Rightarrow\triangle AEM\backsim\triangle ADB$ $\Rightarrow\dfrac{EM}{DB}=\dfrac{AE}{AD}$
- $EN\parallel DC$ $\Rightarrow\triangle AEN\backsim\triangle ADC$ $\Rightarrow\dfrac{EN}{DC}=\dfrac{AE}{AD}$
- $\Rightarrow\dfrac{EM}{DB}=\dfrac{EN}{DC}$
Bước 2: $EM=EN$
- $DB=DC$ $\Rightarrow EM=EN$
Vậy $E$ là trung điểm của $MN$.

##TC Bổ đề 2.2 — Đỉnh và hai trung điểm thẳng hàng
Cho $\triangle ABC$, $MN\parallel BC$ ($M$ thuộc $AB$, $N$ thuộc $AC$), $E$ là trung điểm của $MN$, $D$ là trung điểm của $BC$.
Khi đó $A$, $E$, $D$ thẳng hàng.

[HÌNH: bd2-2]

##VD Chứng minh
Chứng minh $A$, $E$, $D$ thẳng hàng.
Bài giải:
Gọi $E'$ là giao điểm của $AD$ và $MN$.
Bước 1: $E'$ là trung điểm của $MN$
- $MN\parallel BC$, $D$ là trung điểm của $BC$ $\Rightarrow E'$ là trung điểm của $MN$ (bổ đề 2.1)
Bước 2: $E'$ trùng $E$
- $E$, $E'$ cùng là trung điểm của $MN$ $\Rightarrow E'\equiv E$
Vậy $E$ thuộc $AD$, tức $A$, $E$, $D$ thẳng hàng.

##TC Bổ đề 2.3 — Hai đoạn song song và hai trung điểm
Cho hai đoạn thẳng $MN\parallel BC$ ($MNCB$ là hình thang, $MN<BC$), $E$ là trung điểm của $MN$, $D$ là trung điểm của $BC$, $BM$ cắt $DE$ tại $A$.
Khi đó $A$, $N$, $C$ thẳng hàng.

[HÌNH: bd2-3]

##VD Chứng minh
Chứng minh $A$, $N$, $C$ thẳng hàng.
Bài giải:
Gọi $N'$ là giao điểm của $AC$ và đường thẳng $MN$.
Bước 1: $E$ là trung điểm của $MN'$
- $MN'\parallel BC$, $AD$ đi qua trung điểm $D$ của $BC$ $\Rightarrow AD$ đi qua trung điểm của $MN'$ (bổ đề 2.1)
- $AD$ cắt đường thẳng $MN$ tại $E$ $\Rightarrow E$ là trung điểm của $MN'$
Bước 2: $N'$ trùng $N$
- $E$ là trung điểm của cả $MN'$ và $MN$ $\Rightarrow N'\equiv N$
Vậy $N$ thuộc $AC$, tức $A$, $N$, $C$ thẳng hàng.

### 1.3. Bổ đề hình thang

##NX Nhận ra khi nào
Đề có hình thang (hoặc hai đoạn thẳng song song) cùng giao điểm hai cạnh bên, giao điểm hai đường chéo, trung điểm hai đáy.
Bốn điểm đó luôn thẳng hàng $\Rightarrow$ biết hai điểm là suy ra đường thẳng đi qua hai điểm còn lại.

##TC Bổ đề 3.1 — Đường nối hai giao điểm đi qua trung điểm hai đáy
Cho hình thang $ABCD$ ($AB\parallel CD$), $AC$ cắt $BD$ tại $O$, $AD$ cắt $BC$ tại $I$; đường thẳng $IO$ cắt $AB$, $CD$ lần lượt tại $M$, $N$.
Khi đó $M$, $N$ lần lượt là trung điểm của $AB$, $CD$.

[HÌNH: bd3-1]

##VD Chứng minh
Chứng minh $MA=MB$ và $NC=ND$.
Bài giải:
Bước 1: $\dfrac{AM}{DN}=\dfrac{BM}{CN}$
- $AM\parallel DN$ $\Rightarrow\triangle IAM\backsim\triangle IDN$ $\Rightarrow\dfrac{AM}{DN}=\dfrac{IM}{IN}$
- $BM\parallel CN$ $\Rightarrow\triangle IBM\backsim\triangle ICN$ $\Rightarrow\dfrac{BM}{CN}=\dfrac{IM}{IN}$
- $\Rightarrow\dfrac{AM}{DN}=\dfrac{BM}{CN}$
Bước 2: $\dfrac{AM}{CN}=\dfrac{BM}{DN}$
- $AM\parallel CN$ $\Rightarrow\triangle OAM\backsim\triangle OCN$ $\Rightarrow\dfrac{AM}{CN}=\dfrac{OM}{ON}$
- $BM\parallel DN$ $\Rightarrow\triangle OBM\backsim\triangle ODN$ $\Rightarrow\dfrac{BM}{DN}=\dfrac{OM}{ON}$
- $\Rightarrow\dfrac{AM}{CN}=\dfrac{BM}{DN}$
Bước 3: $DN=CN$ và $AM=BM$
- Chia vế theo vế hai đẳng thức ở bước 1 và bước 2 $\Rightarrow\dfrac{CN}{DN}=\dfrac{DN}{CN}$
- $\Rightarrow DN^2=CN^2$ $\Rightarrow DN=CN$
- Thay $DN=CN$ vào đẳng thức ở bước 1 $\Rightarrow AM=BM$
Vậy $M$, $N$ lần lượt là trung điểm của $AB$, $CD$.

##TC Bổ đề 3.2 — Bốn điểm thẳng hàng
Cho hình thang $ABCD$ ($AB\parallel CD$), $AC$ cắt $BD$ tại $O$, $AD$ cắt $BC$ tại $I$; $M$, $N$ lần lượt là trung điểm của $AB$, $CD$.
Khi đó $I$, $O$, $M$, $N$ thẳng hàng.

[HÌNH: bd3-2]

##VD Chứng minh
Chứng minh $I$, $O$, $M$, $N$ thẳng hàng.
Bài giải:
Gọi $M'$, $N'$ là giao điểm của đường thẳng $IO$ với $AB$, $CD$.
Bước 1: $M'\equiv M$, $N'\equiv N$
- $M'$, $N'$ là trung điểm của $AB$, $CD$ (bổ đề 3.1)
- $\Rightarrow M'\equiv M$, $N'\equiv N$
Vậy $M$, $N$ thuộc đường thẳng $IO$, tức $I$, $O$, $M$, $N$ thẳng hàng.

##TC Bổ đề 3.3 — Đường nối hai trung điểm đi qua giao điểm hai đường chéo
Cho hình thang $ABCD$ ($AB\parallel CD$), $M$, $N$ lần lượt là trung điểm của $AB$, $CD$, $MN$ cắt $AC$ tại $O$.
Khi đó $O$, $B$, $D$ thẳng hàng.

[HÌNH: bd3-3]

##VD Chứng minh
Chứng minh $O$, $B$, $D$ thẳng hàng.
Bài giải:
Gọi $O'$ là giao điểm của $AC$ và $BD$.
Bước 1: $O'$ thuộc $MN$
- $O'$ là giao điểm hai đường chéo, $M$, $N$ là trung điểm hai đáy $\Rightarrow O'$, $M$, $N$ thẳng hàng (bổ đề 3.2)
Bước 2: $O'\equiv O$
- $O'$ thuộc $AC$ và $MN$; $O$ là giao điểm của $AC$ và $MN$ $\Rightarrow O'\equiv O$
Vậy $O$ thuộc $BD$, tức $O$, $B$, $D$ thẳng hàng.

### 1.4. Bổ đề phân giác

##NX Nhận ra khi nào
Đề có phân giác trong và phân giác ngoài cùng một góc $\Rightarrow$ hai phân giác vuông góc và cho cùng một tỉ số $\dfrac{AB}{AC}$ trên cạnh đối diện.
Cần chứng minh một đường là phân giác $\Rightarrow$ chỉ ra tỉ số hai đoạn bằng tỉ số hai cạnh kề (bổ đề 4.2).
Phân giác cắt một đường song song với cạnh $\Rightarrow$ có tam giác cân.

##TC Bổ đề 4.1 — Tính chất phân giác trong và phân giác ngoài
Cho $\triangle ABC$ ($AB<AC$), phân giác trong và phân giác ngoài của góc $A$ cắt đường thẳng $BC$ lần lượt tại $D$, $E$.
Khi đó $\dfrac{DB}{DC}=\dfrac{EB}{EC}=\dfrac{AB}{AC}$ và $AD\perp AE$.

[HÌNH: bd4-1]

##VD Chứng minh
Chứng minh $\dfrac{DB}{DC}=\dfrac{EB}{EC}=\dfrac{AB}{AC}$.
Bài giải:
Qua $C$ kẻ đường thẳng song song với $AB$, cắt $AD$, $AE$ lần lượt tại $K$, $L$.
Bước 1: $\dfrac{DB}{DC}=\dfrac{AB}{AC}$
- $\widehat{AKC}=\widehat{BAK}$ (so le trong), $\widehat{BAK}=\widehat{KAC}$ (phân giác) $\Rightarrow\triangle ACK$ cân tại $C$
- $\Rightarrow CK=CA$
- $CK\parallel AB$ $\Rightarrow\triangle DAB\backsim\triangle DKC$ $\Rightarrow\dfrac{DB}{DC}=\dfrac{AB}{CK}=\dfrac{AB}{AC}$
Bước 2: $\dfrac{EB}{EC}=\dfrac{AB}{AC}$
- $AK\perp AL$ (phân giác của hai góc kề bù) $\Rightarrow\triangle AKL$ vuông tại $A$
- $C$ thuộc $KL$, $\triangle CAK$ cân tại $C$ $\Rightarrow C$ là trung điểm của $KL$ (bổ đề 1.4) $\Rightarrow CL=CA$
- $CL\parallel AB$ $\Rightarrow\triangle EAB\backsim\triangle ELC$ $\Rightarrow\dfrac{EB}{EC}=\dfrac{AB}{CL}=\dfrac{AB}{AC}$
Vậy $\dfrac{DB}{DC}=\dfrac{EB}{EC}=\dfrac{AB}{AC}$.

##TC Bổ đề 4.2 — Dấu hiệu phân giác
Cho $\triangle ABC$, điểm $D$ thuộc cạnh $BC$ sao cho $\dfrac{DB}{DC}=\dfrac{AB}{AC}$.
Khi đó $AD$ là phân giác của $\widehat{BAC}$.

[HÌNH: bd4-2]

##VD Chứng minh
Chứng minh $AD$ là phân giác của $\widehat{BAC}$.
Bài giải:
Gọi $D'$ là giao điểm của phân giác góc $A$ với $BC$.
Bước 1: $\dfrac{D'B}{D'C}=\dfrac{DB}{DC}$
- $\dfrac{D'B}{D'C}=\dfrac{AB}{AC}$ (bổ đề 4.1) $\Rightarrow\dfrac{D'B}{D'C}=\dfrac{DB}{DC}$
Bước 2: $D'\equiv D$
- $\dfrac{D'B}{D'B+D'C}=\dfrac{DB}{DB+DC}$ (tính chất tỉ lệ thức)
- $\Rightarrow\dfrac{D'B}{BC}=\dfrac{DB}{BC}$ $\Rightarrow D'B=DB$
- $D$, $D'$ cùng thuộc đoạn $BC$ $\Rightarrow D'\equiv D$
Vậy $AD$ là phân giác của $\widehat{BAC}$.

##TC Bổ đề 4.3 — Phân giác cắt đường song song
Cho $\triangle ABC$; đường thẳng qua $B$ song song với $AC$ cắt phân giác trong và phân giác ngoài của góc $A$ lần lượt tại $N$, $M$.
Khi đó $BM=BN$.

[HÌNH: bd4-3]

##VD Chứng minh
Chứng minh $BM=BN$.
Bài giải:
Bước 1: $\triangle BAN$ cân tại $B$
- $\widehat{BNA}=\widehat{NAC}$ (so le trong, $BN\parallel AC$), $\widehat{NAC}=\widehat{NAB}$ ($AN$ là phân giác) $\Rightarrow\widehat{BNA}=\widehat{BAN}$
- $\Rightarrow\triangle BAN$ cân tại $B$
Bước 2: $B$ là trung điểm của $MN$
- $AN\perp AM$ (phân giác của hai góc kề bù) $\Rightarrow\triangle AMN$ vuông tại $A$
- $B$ thuộc $MN$, $\triangle BAN$ cân tại $B$ $\Rightarrow B$ là trung điểm của $MN$ (bổ đề 1.4)
Vậy $BM=BN$.

### 1.5. Bổ đề phương tích

##NX Nhận ra khi nào
Cần đổi một góc thành góc bằng nó ở đỉnh khác $\Rightarrow$ tìm tứ giác nội tiếp chứa cả hai góc (bổ đề 5.3).
Hệ thức dạng tích $MA\cdot MB=MC\cdot MD$ với bốn điểm trên một đường tròn $\Rightarrow$ bổ đề 5.1, 5.2.
Hay gặp: trực tâm $HA\cdot HD=HB\cdot HE=HC\cdot HF$ (mô hình A) · $AK\cdot AE=AH\cdot AB$ (mô hình B) · $MH\cdot MO=MC\cdot MD$ (mô hình C, D).
Cần chứng minh nội tiếp mà không tìm được góc $\Rightarrow$ đi từ hệ thức tích (bổ đề 5.4, 5.5).
Cả nhóm này không có trong sách giáo khoa: khi viết bài thì chứng minh hai tam giác đồng dạng rồi suy ra tích, không ghi "phương tích".

##TC Bổ đề 5.1 — Phương tích (hai dây cắt nhau)
Cho tứ giác $ABCD$ nội tiếp đường tròn, $AC$ cắt $BD$ tại $I$.
Khi đó $\triangle IAB\backsim\triangle IDC$, $\triangle IAD\backsim\triangle IBC$ và $IA\cdot IC=IB\cdot ID$.

[HÌNH: bd5-1]

##VD Chứng minh
Chứng minh $\triangle IAB\backsim\triangle IDC$, $\triangle IAD\backsim\triangle IBC$ và $IA\cdot IC=IB\cdot ID$.
Bài giải:
Bước 1: $\triangle IAB\backsim\triangle IDC$
- $\widehat{IAB}=\widehat{CAB}=\widehat{CDB}=\widehat{IDC}$ (góc nội tiếp cùng chắn cung $\overset\frown{BC}$)
- $\widehat{AIB}=\widehat{DIC}$ (đối đỉnh) $\Rightarrow\triangle IAB\backsim\triangle IDC$ (g.g)
- Chứng minh tương tự (hai góc cùng chắn cung $\overset\frown{CD}$) $\Rightarrow\triangle IAD\backsim\triangle IBC$ (g.g)
Bước 2: Lập tỉ số
- $\triangle IAB\backsim\triangle IDC$ $\Rightarrow\dfrac{IA}{ID}=\dfrac{IB}{IC}$
Vậy $IA\cdot IC=IB\cdot ID$.

##TC Bổ đề 5.2 — Phương tích (hai cát tuyến)
Cho tứ giác $ABCD$ nội tiếp đường tròn, $AD$ cắt $BC$ tại $M$, $AB$ cắt $CD$ tại $N$.
Khi đó $MA\cdot MD=MB\cdot MC$ và $NA\cdot NB=NC\cdot ND$.
Nếu $MT$ là tiếp tuyến ($T$ là tiếp điểm) thì $MT^2=MA\cdot MD$ (bổ đề 6.6).

[HÌNH: bd5-2]

##VD Chứng minh
Chứng minh $MA\cdot MD=MB\cdot MC$ và $NA\cdot NB=NC\cdot ND$ ($A$ nằm giữa $M$ và $D$, $B$ nằm giữa $M$ và $C$).
Bài giải:
Bước 1: $\triangle MAB\backsim\triangle MCD$
- $\widehat{MAB}=\widehat{BCD}$ (cùng bù với $\widehat{BAD}$, tứ giác $ABCD$ nội tiếp), tức $\widehat{MAB}=\widehat{MCD}$
- $\widehat{M}$ chung $\Rightarrow\triangle MAB\backsim\triangle MCD$ (g.g)
Bước 2: Lập tỉ số
- $\triangle MAB\backsim\triangle MCD$ $\Rightarrow\dfrac{MA}{MC}=\dfrac{MB}{MD}$
- $\Rightarrow MA\cdot MD=MB\cdot MC$
Bước 3: Điểm $N$, chứng minh tương tự
- $\triangle NAD\backsim\triangle NCB$ (g.g) $\Rightarrow NA\cdot NB=NC\cdot ND$
Vậy $MA\cdot MD=MB\cdot MC$ và $NA\cdot NB=NC\cdot ND$.

##TC Bổ đề 5.3 — Dấu hiệu tứ giác nội tiếp
Cho tứ giác $ABCD$ có $\widehat{ABD}=\widehat{ACD}$ (hai đỉnh kề $B$, $C$ cùng nhìn cạnh $AD$ dưới hai góc bằng nhau).
Khi đó $ABCD$ nội tiếp, do đó $\widehat{ACB}=\widehat{ADB}$, $\widehat{BAC}=\widehat{BDC}$, $\widehat{CAD}=\widehat{CBD}$.
Mỗi cặp góc bằng nhau sau cũng là một dấu hiệu: $\widehat{ACB}=\widehat{ADB}$ (cùng nhìn cạnh $AB$) · $\widehat{BAC}=\widehat{BDC}$ (cùng nhìn cạnh $BC$) · $\widehat{CAD}=\widehat{CBD}$ (cùng nhìn cạnh $CD$).
Ngược lại, tứ giác nội tiếp thì các góc nội tiếp cùng chắn một cung bằng nhau · hai góc đối bù nhau · góc ngoài bằng góc trong đối diện.

[HÌNH: bd5-3]

##VD Chứng minh
Chứng minh tứ giác $ABCD$ nội tiếp khi $\widehat{ABD}=\widehat{ACD}$ (ba cặp góc còn lại: chứng minh tương tự).
Bài giải:
Gọi $C'$ là giao điểm thứ hai của tia $AC$ với đường tròn ngoại tiếp $\triangle ABD$.
Bước 1: $\widehat{AC'D}=\widehat{ACD}$
- $\widehat{AC'D}=\widehat{ABD}$ (góc nội tiếp cùng chắn cung $\overset\frown{AD}$)
- $\widehat{ABD}=\widehat{ACD}$ (giả thiết) $\Rightarrow\widehat{AC'D}=\widehat{ACD}$
Bước 2: $C'$ trùng $C$
- Nếu $C'$ khác $C$ thì hai góc bằng nhau $\widehat{AC'D}$, $\widehat{ACD}$ ở vị trí đồng vị $\Rightarrow C'D\parallel CD$
- Hai đường thẳng $C'D$, $CD$ cùng đi qua $D$ nên không thể song song $\Rightarrow C'$ trùng $C$
Vậy $C$ thuộc đường tròn ngoại tiếp $\triangle ABD$, tức tứ giác $ABCD$ nội tiếp.

##TC Bổ đề 5.4 — Phương tích đảo (hai đoạn cắt nhau)
Cho tứ giác $ABCD$, $AC$ cắt $BD$ tại $I$ và $IA\cdot IC=IB\cdot ID$.
Khi đó $ABCD$ nội tiếp, do đó $\widehat{ABD}=\widehat{ACD}$, $\widehat{ACB}=\widehat{ADB}$, $\widehat{BAC}=\widehat{BDC}$, $\widehat{CAD}=\widehat{CBD}$.

[HÌNH: bd5-4]

##VD Chứng minh
Chứng minh tứ giác $ABCD$ nội tiếp.
Bài giải:
Bước 1: $\triangle IAB\backsim\triangle IDC$
- $IA\cdot IC=IB\cdot ID$ $\Rightarrow\dfrac{IA}{ID}=\dfrac{IB}{IC}$
- $\widehat{AIB}=\widehat{DIC}$ (đối đỉnh) $\Rightarrow\triangle IAB\backsim\triangle IDC$ (c.g.c)
Bước 2: $\widehat{ABD}=\widehat{ACD}$
- $\triangle IAB\backsim\triangle IDC$ $\Rightarrow\widehat{IBA}=\widehat{ICD}$, tức $\widehat{ABD}=\widehat{ACD}$
Vậy tứ giác $ABCD$ nội tiếp (bổ đề 5.3).

##TC Bổ đề 5.5 — Phương tích đảo (hai cát tuyến)
Cho tứ giác $ABCD$, $AD$ cắt $BC$ tại $M$ ($A$ nằm giữa $M$ và $D$, $B$ nằm giữa $M$ và $C$) và $MA\cdot MD=MB\cdot MC$.
Khi đó $ABCD$ nội tiếp: $\widehat{A}+\widehat{C}=\widehat{B}+\widehat{D}=180^\circ$ và các cặp góc nội tiếp cùng chắn một cung bằng nhau.

[HÌNH: bd5-5]

##VD Chứng minh
Chứng minh tứ giác $ABCD$ nội tiếp.
Bài giải:
Kẻ $AC$, $BD$.
Bước 1: $\triangle MAC\backsim\triangle MBD$
- $MA\cdot MD=MB\cdot MC$ $\Rightarrow\dfrac{MA}{MB}=\dfrac{MC}{MD}$
- $\widehat{M}$ chung $\Rightarrow\triangle MAC\backsim\triangle MBD$ (c.g.c)
Bước 2: $\widehat{ACB}=\widehat{ADB}$
- $\triangle MAC\backsim\triangle MBD$ $\Rightarrow\widehat{MCA}=\widehat{MDB}$, tức $\widehat{ACB}=\widehat{ADB}$
Vậy tứ giác $ABCD$ nội tiếp (bổ đề 5.3).

### 1.6. Bổ đề góc tạo bởi tiếp tuyến và dây cung

##NX Nhận ra khi nào
Đề có tiếp tuyến và cần một góc ở tiếp điểm $\Rightarrow$ đổi sang góc nội tiếp (bổ đề 6.3).
Cần chứng minh $XY^2=XZ\cdot XT$ ($X$, $Z$, $T$ thẳng hàng) $\Rightarrow$ tìm cặp tam giác "mẹ con" chung góc $X$ (bổ đề 6.1).
Cần chứng minh một đường thẳng là tiếp tuyến $\Rightarrow$ chỉ ra góc bằng góc nội tiếp (bổ đề 6.4) hoặc hệ thức bình phương (bổ đề 6.5).
Góc tạo bởi tiếp tuyến và dây không có trong sách giáo khoa: khi viết bài thì kẻ đường kính qua tiếp điểm rồi dùng góc nội tiếp như phần chứng minh của bổ đề 6.3.

##TC Bổ đề 6.1 — Mẹ con
Cho $\triangle ABC$, điểm $M$ thuộc cạnh $BC$ sao cho $\widehat{BAM}=\widehat{ACB}$.
Khi đó $\triangle BAM\backsim\triangle BCA$ và $BA^2=BM\cdot BC$.
Tam giác "mẹ" $BCA$ chứa tam giác "con" $BAM$, hai tam giác chung góc $B$.

[HÌNH: bd6-1]

##VD Chứng minh
Chứng minh $BA^2=BM\cdot BC$.
Bài giải:
Bước 1: $\triangle BAM\backsim\triangle BCA$
- $\widehat{BAM}=\widehat{BCA}$ (giả thiết), $\widehat{B}$ chung $\Rightarrow\triangle BAM\backsim\triangle BCA$ (g.g)
Bước 2: Lập tỉ số
- $\triangle BAM\backsim\triangle BCA$ $\Rightarrow\dfrac{BA}{BC}=\dfrac{BM}{BA}$
Vậy $BA^2=BM\cdot BC$.

##TC Bổ đề 6.2 — Mẹ con (từ hệ thức ra góc)
Cho $\triangle ABC$, điểm $M$ thuộc cạnh $BC$ sao cho $BA^2=BM\cdot BC$.
Khi đó $\widehat{BAM}=\widehat{ACB}$.

[HÌNH: bd6-2]

##VD Chứng minh
Chứng minh $\widehat{BAM}=\widehat{ACB}$.
Bài giải:
Bước 1: $\triangle BAM\backsim\triangle BCA$
- $BA^2=BM\cdot BC$ $\Rightarrow\dfrac{BA}{BC}=\dfrac{BM}{BA}$
- $\widehat{B}$ chung $\Rightarrow\triangle BAM\backsim\triangle BCA$ (c.g.c)
Vậy $\widehat{BAM}=\widehat{BCA}$.

##TC Bổ đề 6.3 — Góc tạo bởi tiếp tuyến và dây
Cho $\triangle ABC$ nội tiếp $(O)$, $MA$ là tiếp tuyến của $(O)$ tại $A$ ($M$ và $C$ nằm khác phía đối với $AB$).
Khi đó $\widehat{MAB}=\widehat{ACB}$.
Ở phía bên kia, $N$ thuộc tia đối của tia $AM$ thì $\widehat{NAC}=\widehat{ABC}$.

[HÌNH: bd6-3]

##VD Chứng minh
Chứng minh $\widehat{MAB}=\widehat{ACB}$ và $\widehat{NAC}=\widehat{ABC}$.
Bài giải:
Kẻ đường kính $AD$ của $(O)$.
Bước 1: $\widehat{MAB}=\widehat{ADB}$
- $MA\perp AD$ (tiếp tuyến) $\Rightarrow\widehat{MAB}+\widehat{BAD}=90^\circ$
- $\widehat{ABD}=90^\circ$ (góc nội tiếp chắn nửa đường tròn) $\Rightarrow\widehat{ADB}+\widehat{BAD}=90^\circ$
- $\Rightarrow\widehat{MAB}=\widehat{ADB}$
Bước 2: $\widehat{ADB}=\widehat{ACB}$
- $\widehat{ADB}=\widehat{ACB}$ (góc nội tiếp cùng chắn cung $\overset\frown{AB}$)
Bước 3: Chứng minh tương tự
- $\widehat{NAC}=\widehat{ADC}$ (cùng phụ với $\widehat{CAD}$), $\widehat{ADC}=\widehat{ABC}$ (góc nội tiếp cùng chắn cung $\overset\frown{AC}$) $\Rightarrow\widehat{NAC}=\widehat{ABC}$
Vậy $\widehat{MAB}=\widehat{ACB}$ và $\widehat{NAC}=\widehat{ABC}$.

##TC Bổ đề 6.4 — Dấu hiệu tiếp tuyến (từ góc)
Cho $\triangle ABC$ nội tiếp $(O)$, điểm $M$ nằm ngoài $(O)$ ($M$ và $C$ nằm khác phía đối với $AB$) sao cho $\widehat{MAB}=\widehat{ACB}$.
Khi đó $MA$ là tiếp tuyến của $(O)$.

[HÌNH: bd6-4]

##VD Chứng minh
Chứng minh $MA\perp OA$.
Bài giải:
Kẻ đường kính $AD$ của $(O)$.
Bước 1: $\widehat{MAB}=\widehat{ADB}$
- $\widehat{ADB}=\widehat{ACB}$ (góc nội tiếp cùng chắn cung $\overset\frown{AB}$), $\widehat{ACB}=\widehat{MAB}$ (giả thiết) $\Rightarrow\widehat{MAB}=\widehat{ADB}$
Bước 2: $\widehat{MAD}=90^\circ$
- $\widehat{ABD}=90^\circ$ (góc nội tiếp chắn nửa đường tròn) $\Rightarrow\widehat{ADB}+\widehat{BAD}=90^\circ$
- $\Rightarrow\widehat{MAB}+\widehat{BAD}=90^\circ$, tức $\widehat{MAD}=90^\circ$
Vậy $MA\perp OA$ tại $A$, $MA$ là tiếp tuyến của $(O)$.

##TC Bổ đề 6.5 — Mẹ con đảo
Cho $\triangle ABC$, điểm $M$ nằm trên tia đối của tia $BC$ sao cho $MA^2=MB\cdot MC$.
Khi đó $MA$ là tiếp tuyến của đường tròn ngoại tiếp $\triangle ABC$.

[HÌNH: bd6-5]

##VD Chứng minh
Chứng minh $MA$ là tiếp tuyến của đường tròn ngoại tiếp $\triangle ABC$.
Bài giải:
Bước 1: $\triangle MAB\backsim\triangle MCA$
- $MA^2=MB\cdot MC$ $\Rightarrow\dfrac{MA}{MC}=\dfrac{MB}{MA}$
- $\widehat{M}$ chung $\Rightarrow\triangle MAB\backsim\triangle MCA$ (c.g.c)
Bước 2: $\widehat{MAB}=\widehat{ACB}$
- $\triangle MAB\backsim\triangle MCA$ $\Rightarrow\widehat{MAB}=\widehat{MCA}=\widehat{ACB}$
Vậy $MA$ là tiếp tuyến của đường tròn ngoại tiếp $\triangle ABC$ (bổ đề 6.4).

##TC Bổ đề 6.6 — Tiếp tuyến – cát tuyến
Từ điểm $M$ nằm ngoài $(O)$ kẻ hai tiếp tuyến $MA$, $MB$ và cát tuyến $MCD$ ($C$ nằm giữa $M$ và $D$); $MO$ cắt $AB$ tại $H$.
Khi đó $MA^2=MC\cdot MD=MH\cdot MO$ và tứ giác $CHOD$ nội tiếp.

[HÌNH: bd6-6]

##VD Chứng minh
Chứng minh $MA^2=MC\cdot MD=MH\cdot MO$ và tứ giác $CHOD$ nội tiếp.
Bài giải:
Bước 1: $MA^2=MC\cdot MD$
- $\widehat{MAC}=\widehat{MDA}$ (góc tạo bởi tiếp tuyến và dây), $\widehat{M}$ chung $\Rightarrow\triangle MAC\backsim\triangle MDA$ (g.g)
- $\Rightarrow MA^2=MC\cdot MD$
Bước 2: $MA^2=MH\cdot MO$
- $MA=MB$, $OA=OB$ $\Rightarrow MO$ là trung trực của $AB$ $\Rightarrow AH\perp MO$
- $\widehat{MHA}=\widehat{MAO}=90^\circ$, $\widehat{AMO}$ chung $\Rightarrow\triangle MAH\backsim\triangle MOA$ (g.g)
- $\Rightarrow\dfrac{MA}{MO}=\dfrac{MH}{MA}$ $\Rightarrow MA^2=MH\cdot MO$
Bước 3: $CHOD$ nội tiếp
- $MC\cdot MD=MH\cdot MO$ (bước 1, 2) $\Rightarrow CHOD$ nội tiếp (phương tích đảo)
Vậy $MA^2=MC\cdot MD=MH\cdot MO$ và tứ giác $CHOD$ nội tiếp.

### 1.7. Bổ đề về tam giác đồng dạng

##NX Nhận ra khi nào
Đã có hai tam giác đồng dạng, đề hỏi về đường cao, phân giác hay trung tuyến của chúng.
Mỗi cặp "đường tương ứng" chia hai tam giác thành các cặp tam giác con đồng dạng, tỉ số hai đường bằng tỉ số đồng dạng.
Hay gặp nhất: $\triangle AEF\backsim\triangle ABC$ ($E$, $F$ là chân đường cao) cùng trung điểm của $EF$ và $BC$ (mô hình A, E).

##TC Bổ đề 7.1 — Đường cao tương ứng
Cho $\triangle ABC\backsim\triangle MNP$, $AD$ và $MH$ là hai đường cao.
Khi đó $\triangle ABD\backsim\triangle MNH$, $\triangle ACD\backsim\triangle MPH$ và $\dfrac{AD}{MH}=\dfrac{AB}{MN}$.

[HÌNH: bd7-1]

##VD Chứng minh
Chứng minh $\triangle ABD\backsim\triangle MNH$ và $\triangle ACD\backsim\triangle MPH$.
Bài giải:
Bước 1: $\triangle ABD\backsim\triangle MNH$
- $\widehat{B}=\widehat{N}$ (hai tam giác đồng dạng)
- $\widehat{ADB}=\widehat{MHN}=90^\circ$ $\Rightarrow\triangle ABD\backsim\triangle MNH$ (g.g)
Bước 2: Chứng minh tương tự
- $\widehat{C}=\widehat{P}$ $\Rightarrow\triangle ACD\backsim\triangle MPH$ (g.g)
Vậy có hai cặp tam giác đồng dạng, suy ra $\dfrac{AD}{MH}=\dfrac{AB}{MN}$.

##TC Bổ đề 7.2 — Phân giác tương ứng
Cho $\triangle ABC\backsim\triangle MNP$, $AE$ và $MI$ là hai đường phân giác.
Khi đó $\triangle ABE\backsim\triangle MNI$, $\triangle ACE\backsim\triangle MPI$ và $\dfrac{AE}{MI}=\dfrac{AB}{MN}$.

[HÌNH: bd7-2]

##VD Chứng minh
Chứng minh $\triangle ABE\backsim\triangle MNI$ và $\triangle ACE\backsim\triangle MPI$.
Bài giải:
Bước 1: $\triangle ABE\backsim\triangle MNI$
- $\widehat{B}=\widehat{N}$ (hai tam giác đồng dạng)
- $\widehat{BAE}=\dfrac{\widehat{BAC}}{2}=\dfrac{\widehat{NMP}}{2}=\widehat{NMI}$ (phân giác) $\Rightarrow\triangle ABE\backsim\triangle MNI$ (g.g)
Bước 2: Chứng minh tương tự
- $\widehat{C}=\widehat{P}$, $\widehat{CAE}=\widehat{PMI}$ $\Rightarrow\triangle ACE\backsim\triangle MPI$ (g.g)
Vậy có hai cặp tam giác đồng dạng, suy ra $\dfrac{AE}{MI}=\dfrac{AB}{MN}$.

##TC Bổ đề 7.3 — Trung tuyến tương ứng
Cho $\triangle ABC\backsim\triangle MNP$, $AF$ và $MK$ là hai đường trung tuyến.
Khi đó $\triangle ABF\backsim\triangle MNK$, $\triangle ACF\backsim\triangle MPK$ và $\dfrac{AF}{MK}=\dfrac{AB}{MN}$.

[HÌNH: bd7-3]

##VD Chứng minh
Chứng minh $\triangle ABF\backsim\triangle MNK$ và $\triangle ACF\backsim\triangle MPK$.
Bài giải:
Bước 1: $\dfrac{AB}{MN}=\dfrac{BF}{NK}$
- $\triangle ABC\backsim\triangle MNP$ $\Rightarrow\dfrac{AB}{MN}=\dfrac{BC}{NP}$
- $BF=\dfrac{BC}{2}$, $NK=\dfrac{NP}{2}$ $\Rightarrow\dfrac{AB}{MN}=\dfrac{BF}{NK}$
Bước 2: $\triangle ABF\backsim\triangle MNK$
- $\widehat{B}=\widehat{N}$ (hai tam giác đồng dạng) $\Rightarrow\triangle ABF\backsim\triangle MNK$ (c.g.c)
Bước 3: Chứng minh tương tự
- $\dfrac{AC}{MP}=\dfrac{CF}{PK}$, $\widehat{C}=\widehat{P}$ $\Rightarrow\triangle ACF\backsim\triangle MPK$ (c.g.c)
Vậy có hai cặp tam giác đồng dạng, suy ra $\dfrac{AF}{MK}=\dfrac{AB}{MN}$.

### 1.8. Bổ đề tam giác xoay

##NX Nhận ra khi nào
Ý chung: hai tam giác đồng dạng mà tam giác này là tam giác kia quay quanh một điểm một góc $\alpha$ (rồi phóng to hay thu nhỏ) thì mọi đường tương ứng của chúng — cạnh, trung tuyến, đường cao, phân giác — hợp với nhau đúng góc $\alpha$.
Đã có một cặp tam giác đồng dạng chung một đỉnh, câu hỏi nói về đoạn nối "chéo" giữa hai tam giác $\Rightarrow$ bổ đề 8.1.
Hai tam giác vuông đồng dạng đặt vuông góc nhau ($\alpha=90^\circ$) $\Rightarrow$ các đường tương ứng vuông góc (bổ đề 8.2 – 8.6).

##TC Bổ đề 8.1 — Tam giác xoay
Cho $\triangle ABC\backsim\triangle ADE$ (hai tam giác chung đỉnh $A$, cùng hướng).
Khi đó $\triangle ABD\backsim\triangle ACE$.

[HÌNH: bd8-1]

##VD Chứng minh
Chứng minh $\triangle ABD\backsim\triangle ACE$.
Bài giải:
Bước 1: $\dfrac{AB}{AC}=\dfrac{AD}{AE}$
- $\triangle ABC\backsim\triangle ADE$ $\Rightarrow\dfrac{AB}{AD}=\dfrac{AC}{AE}$
- $\Rightarrow\dfrac{AB}{AC}=\dfrac{AD}{AE}$
Bước 2: $\widehat{BAD}=\widehat{CAE}$
- $\widehat{BAC}=\widehat{DAE}$ (hai tam giác đồng dạng) $\Rightarrow\widehat{BAD}=\widehat{CAE}$ (cùng thêm hoặc bớt $\widehat{DAC}$)
Vậy $\triangle ABD\backsim\triangle ACE$ (c.g.c).

##CY Hình chung của bổ đề 8.2 – 8.6
Cho điểm $D$ nằm giữa $B$ và $C$, đường thẳng qua $D$ vuông góc với $BC$; $A$, $H$ thuộc đường thẳng đó ($H$ nằm giữa $A$ và $D$) sao cho $\triangle ABD\backsim\triangle CHD$.
Khi đó $\widehat{BAD}=\widehat{HCD}$ và $\triangle CHD$ là $\triangle ABD$ quay quanh $D$ một góc $90^\circ$ $\Rightarrow$ các đường tương ứng của hai tam giác vuông góc với nhau.
Hay gặp: $AD$ là đường cao, $H$ là trực tâm của $\triangle ABC$ ($\widehat{BAD}=\widehat{HCD}$ vì cùng phụ với $\widehat{B}$).

##TC Bổ đề 8.2 — Hai trung tuyến kẻ từ D
Với hình chung ở trên, $DM$, $DN$ là trung tuyến của $\triangle ABD$, $\triangle CHD$ ($M$, $N$ là trung điểm của $AB$, $CH$).
Khi đó $DM\perp DN$.

[HÌNH: bd8-2]

##VD Chứng minh
Chứng minh $DM\perp DN$.
Bài giải:
Bước 1: $\widehat{MDA}=\widehat{NDC}$
- $\triangle ABD$ vuông tại $D$ $\Rightarrow MD=MA$ (trung tuyến ứng với cạnh huyền) $\Rightarrow\widehat{MDA}=\widehat{MAD}=\widehat{BAD}$
- Tương tự, $\triangle CHD$ vuông tại $D$ $\Rightarrow\widehat{NDC}=\widehat{HCD}$
- $\widehat{BAD}=\widehat{HCD}$ $\Rightarrow\widehat{MDA}=\widehat{NDC}$
Bước 2: $\widehat{MDN}=90^\circ$
- $\widehat{MDN}=\widehat{MDA}+\widehat{ADN}=\widehat{NDC}+\widehat{ADN}=\widehat{ADC}=90^\circ$
Vậy $DM\perp DN$.

##TC Bổ đề 8.3 — Hai đường cao kẻ từ D
Với hình chung ở trên, $DE$, $DF$ là đường cao của $\triangle ABD$, $\triangle CHD$ ($E$ thuộc $AB$, $F$ thuộc $CH$).
Khi đó $DE\perp DF$.

[HÌNH: bd8-3]

##VD Chứng minh
Chứng minh $DE\perp DF$.
Bài giải:
Bước 1: $\widehat{EDA}=\widehat{FDC}$
- $\widehat{EDA}=90^\circ-\widehat{EAD}=90^\circ-\widehat{BAD}$ ($\triangle AED$ vuông tại $E$)
- Tương tự, $\widehat{FDC}=90^\circ-\widehat{HCD}$ ($\triangle CFD$ vuông tại $F$)
- $\widehat{BAD}=\widehat{HCD}$ $\Rightarrow\widehat{EDA}=\widehat{FDC}$
Bước 2: $\widehat{EDF}=90^\circ$
- $\widehat{EDF}=\widehat{EDA}+\widehat{ADF}=\widehat{FDC}+\widehat{ADF}=\widehat{ADC}=90^\circ$
Vậy $DE\perp DF$.

##TC Bổ đề 8.4 — Hai trung tuyến kẻ từ A và C
Với hình chung ở trên, $AI$, $CK$ là trung tuyến của $\triangle ABD$, $\triangle CHD$ ($I$, $K$ là trung điểm của $BD$, $HD$).
Khi đó $AI\perp CK$.

[HÌNH: bd8-4]

##VD Chứng minh
Chứng minh $AI\perp CK$.
Bài giải:
Gọi $L$ là giao điểm của $AI$ và $CK$.
Bước 1: $\widehat{DAI}=\widehat{DCK}$
- $\triangle ABD\backsim\triangle CHD$, $I$, $K$ là trung điểm của $BD$, $HD$ $\Rightarrow\triangle ADI\backsim\triangle CDK$ (trung tuyến tương ứng)
- $\Rightarrow\widehat{DAI}=\widehat{DCK}$
Bước 2: $\widehat{ALK}=90^\circ$
- $\widehat{AKL}=\widehat{CKD}$ (đối đỉnh)
- $\widehat{LAK}+\widehat{AKL}=\widehat{DCK}+\widehat{CKD}=90^\circ$ ($\triangle CKD$ vuông tại $D$)
- $\Rightarrow\widehat{ALK}=90^\circ$
Vậy $AI\perp CK$.

##TC Bổ đề 8.5 — Hai phân giác kẻ từ A và C
Với hình chung ở trên, $AI$, $CK$ là phân giác của $\triangle ABD$, $\triangle CHD$ ($I$ thuộc $BD$, $K$ thuộc $HD$).
Khi đó $AI\perp CK$.

[HÌNH: bd8-5]

##VD Chứng minh
Chứng minh $AI\perp CK$.
Bài giải:
Gọi $L$ là giao điểm của $AI$ và $CK$.
Bước 1: $\widehat{DAI}=\widehat{DCK}$
- $\widehat{DAI}=\dfrac{\widehat{BAD}}{2}$, $\widehat{DCK}=\dfrac{\widehat{HCD}}{2}$ (phân giác)
- $\widehat{BAD}=\widehat{HCD}$ $\Rightarrow\widehat{DAI}=\widehat{DCK}$
Bước 2: $\widehat{ALK}=90^\circ$
- $\widehat{AKL}=\widehat{CKD}$ (đối đỉnh)
- $\widehat{LAK}+\widehat{AKL}=\widehat{DCK}+\widehat{CKD}=90^\circ$ ($\triangle CKD$ vuông tại $D$)
- $\Rightarrow\widehat{ALK}=90^\circ$
Vậy $AI\perp CK$.

##TC Bổ đề 8.6 — Hai điểm chia cạnh huyền cùng tỉ số
Với hình chung ở trên, $M$ thuộc $AB$ sao cho $MA=2MB$, $N$ thuộc $CH$ sao cho $NC=2NH$.
Khi đó $DM\perp DN$.

[HÌNH: bd8-6]

##VD Chứng minh
Chứng minh $DM\perp DN$.
Bài giải:
Bước 1: $\triangle AMD\backsim\triangle CND$
- $\dfrac{AM}{CN}=\dfrac{\frac23AB}{\frac23CH}=\dfrac{AB}{CH}=\dfrac{AD}{CD}$ ($\triangle ABD\backsim\triangle CHD$)
- $\widehat{MAD}=\widehat{NCD}$ ($\widehat{BAD}=\widehat{HCD}$) $\Rightarrow\triangle AMD\backsim\triangle CND$ (c.g.c)
Bước 2: $\widehat{MDN}=90^\circ$
- $\triangle AMD\backsim\triangle CND$ $\Rightarrow\widehat{ADM}=\widehat{CDN}$
- $\widehat{MDN}=\widehat{MDA}+\widehat{ADN}=\widehat{NDC}+\widehat{ADN}=\widehat{ADC}=90^\circ$
Vậy $DM\perp DN$.

### 1.9. Bổ đề đường kính và dây cung

##NX Nhận ra khi nào
Đề có đường kính vuông góc với dây (mô hình B), trung điểm của dây (mô hình C: $OI\perp CD$), tia phân giác cắt lại đường tròn.
Đi kèm mẹ con: $\widehat{ACK}=\widehat{AEC}$ $\Rightarrow\triangle ACK\backsim\triangle AEC$ $\Rightarrow AC^2=AK\cdot AE$.

##TC Bổ đề 9.1 — Đường kính vuông góc với dây
Trong một đường tròn, đường kính vuông góc với một dây thì đi qua trung điểm của dây đó.
Ngược lại, đường kính đi qua trung điểm của một dây không đi qua tâm thì vuông góc với dây đó.

[HÌNH: bd9-1]

##VD Chứng minh
Cho $(O)$, đường kính $AB$ cắt dây $CD$ tại $H$. Chứng minh $AB\perp CD$ khi và chỉ khi $HC=HD$.
Bài giải:
Bước 1: $AB\perp CD\Rightarrow HC=HD$
- $OC=OD$ $\Rightarrow\triangle OCD$ cân tại $O$
- $OH\perp CD$ $\Rightarrow OH$ vừa là đường cao vừa là trung tuyến $\Rightarrow HC=HD$
Bước 2: $HC=HD\Rightarrow AB\perp CD$
- $\triangle OCD$ cân tại $O$, $OH$ là trung tuyến $\Rightarrow OH$ cũng là đường cao $\Rightarrow AB\perp CD$
Vậy $AB\perp CD$ khi và chỉ khi $HC=HD$.

##TC Bổ đề 9.2 — Điểm chính giữa cung
Cho $(O)$, đường kính $AB$ vuông góc với dây $CD$; điểm $E$ thuộc cung $CD$ không chứa $A$.
Khi đó $A$ là điểm chính giữa của cung $CD$: $AC=AD$, $\widehat{ACD}=\widehat{ADC}=\widehat{AEC}=\widehat{AED}$ và tia $EA$ là phân giác của $\widehat{CED}$.
Tương tự, $B$ là điểm chính giữa của cung $CD$ còn lại: $BC=BD$.

[HÌNH: bd9-2]

##VD Chứng minh
Chứng minh $AC=AD$, $\widehat{ACD}=\widehat{ADC}=\widehat{AEC}=\widehat{AED}$ và $EA$ là phân giác của $\widehat{CED}$.
Bài giải:
Bước 1: $\overset\frown{AC}=\overset\frown{AD}$
- $AB$ vuông góc với $CD$ tại trung điểm của $CD$ (đường kính vuông góc với dây) $\Rightarrow AC=AD$
- $\Rightarrow\overset\frown{AC}=\overset\frown{AD}$; tương tự $BC=BD$
Bước 2: $\widehat{ACD}=\widehat{ADC}=\widehat{AEC}=\widehat{AED}$
- $AC=AD$ $\Rightarrow\triangle ACD$ cân tại $A$ $\Rightarrow\widehat{ACD}=\widehat{ADC}$
- $\widehat{ACD}$, $\widehat{AEC}$ là hai góc nội tiếp chắn hai cung bằng nhau $\overset\frown{AD}$, $\overset\frown{AC}$ $\Rightarrow\widehat{ACD}=\widehat{AEC}$
- $\widehat{AED}$ chắn cung $\overset\frown{AD}=\overset\frown{AC}$ $\Rightarrow\widehat{AED}=\widehat{AEC}$
Vậy $\widehat{ACD}=\widehat{ADC}=\widehat{AEC}=\widehat{AED}$ và $EA$ là phân giác của $\widehat{CED}$.

### 1.10. Bổ đề trực tâm

##NX Nhận ra khi nào
Đề có trực tâm cùng đường kính qua một đỉnh, hoặc trung điểm cạnh đối diện, hoặc tia đường cao cắt lại đường tròn (mô hình A).
Câu "khi $BC$ cố định thì $AH$ không đổi" là hệ quả của $AH=2\,OM$.
Câu hỏi có $OA\perp EF$, "tiếp tuyến tại $A$ song song với $EF$", diện tích tứ giác $AEOF=\dfrac12\,OA\cdot EF$ $\Rightarrow$ bổ đề 10.3.

##TC Bổ đề 10.1 — Bổ đề trực tâm
Cho $\triangle ABC$ nhọn nội tiếp $(O)$, $H$ là trực tâm, $AK$ là đường kính, $M$ là trung điểm của $BC$.
Khi đó $BHCK$ là hình bình hành, $M$ là trung điểm của $HK$ và $AH=2\,OM$.

[HÌNH: bd10-1]

##VD Chứng minh
Chứng minh $BHCK$ là hình bình hành và $AH=2\,OM$.
Bài giải:
Bước 1: $BHCK$ là hình bình hành
- $\widehat{ACK}=90^\circ$ (góc nội tiếp chắn nửa đường tròn) $\Rightarrow KC\perp AC$
- $BH\perp AC$ $\Rightarrow BH\parallel KC$
- Tương tự $\widehat{ABK}=90^\circ$, $CH\perp AB$ $\Rightarrow CH\parallel KB$
- $\Rightarrow BHCK$ là hình bình hành
Bước 2: $M$ là trung điểm của $HK$
- $M$ là trung điểm của đường chéo $BC$ $\Rightarrow M$ là trung điểm của đường chéo $HK$
Bước 3: $AH=2\,OM$
- $O$, $M$ lần lượt là trung điểm của $AK$, $HK$ $\Rightarrow OM$ là đường trung bình của $\triangle AHK$
Vậy $AH=2\,OM$.

##TC Bổ đề 10.2 — Điểm đối xứng của trực tâm qua một cạnh
Cho $\triangle ABC$ nhọn nội tiếp $(O)$, ba đường cao $AD$, $BE$, $CF$ cắt nhau tại $H$; các tia $AD$, $BE$, $CF$ cắt $(O)$ lần lượt tại $G$, $P$, $Q$.
Khi đó $G$, $P$, $Q$ lần lượt đối xứng với $H$ qua $BC$, $CA$, $AB$.

[HÌNH: bd10-2]

##VD Chứng minh
Chứng minh $DH=DG$, $EH=EP$, $FH=FQ$.
Bài giải:
Bước 1: $\widehat{GBC}=\widehat{HBC}$
- $\widehat{GBC}=\widehat{GAC}$ (góc nội tiếp cùng chắn cung $\overset\frown{GC}$)
- $\widehat{GAC}=\widehat{HBC}$ (cùng phụ với $\widehat{ACB}$)
- $\Rightarrow\widehat{GBC}=\widehat{HBC}$
Bước 2: $DH=DG$
- $\triangle BHG$ có $BD$ vừa là đường cao vừa là phân giác $\Rightarrow\triangle BHG$ cân tại $B$
- $\Rightarrow BD$ cũng là trung tuyến $\Rightarrow DH=DG$
Bước 3: Điểm $P$ và điểm $Q$, chứng minh tương tự
- $\widehat{PCA}=\widehat{HCA}$ $\Rightarrow EH=EP$; $\widehat{QAB}=\widehat{HAB}$ $\Rightarrow FH=FQ$
Vậy $G$, $P$, $Q$ lần lượt đối xứng với $H$ qua $BC$, $CA$, $AB$.

##TC Bổ đề 10.3 — Bán kính qua đỉnh vuông góc với đường nối chân hai đường cao
Cho $\triangle ABC$ nhọn nội tiếp $(O)$, ba đường cao $AD$, $BE$, $CF$.
Khi đó $OA\perp EF$, $OB\perp DF$, $OC\perp DE$ (tiếp tuyến tại $A$, $B$, $C$ lần lượt song song với $EF$, $DF$, $DE$).
Kết quả $OA\perp EF$ vẫn đúng khi $E$, $F$ là hai điểm bất kì trên $AC$, $AB$ mà $BCEF$ nội tiếp — ví dụ $E$, $F$ là hình chiếu của chân đường cao $D$ lên $AC$, $AB$ (mô hình E).

[HÌNH: bd10-3]

##VD Chứng minh
Chứng minh $OA\perp EF$, $OB\perp DF$, $OC\perp DE$.
Bài giải:
Kẻ đường kính $AK$ của $(O)$.
Bước 1: $\widehat{AEF}=\widehat{AKC}$
- $\widehat{BEC}=\widehat{BFC}=90^\circ$ $\Rightarrow B$, $C$, $E$, $F$ cùng thuộc đường tròn đường kính $BC$ (trung tuyến ứng với cạnh huyền)
- $\widehat{AEF}=\widehat{ABC}$ (cùng bù với $\widehat{FEC}$, tứ giác $BCEF$ nội tiếp)
- $\widehat{ABC}=\widehat{AKC}$ (góc nội tiếp cùng chắn cung $\overset\frown{AC}$) $\Rightarrow\widehat{AEF}=\widehat{AKC}$
Bước 2: $OA\perp EF$
- $\widehat{ACK}=90^\circ$ (góc nội tiếp chắn nửa đường tròn) $\Rightarrow\widehat{AKC}+\widehat{KAC}=90^\circ$
- $\Rightarrow\widehat{AEF}+\widehat{KAC}=90^\circ$ (bước 1) $\Rightarrow AK\perp EF$, tức $OA\perp EF$
Bước 3: Đỉnh $B$ và đỉnh $C$, chứng minh tương tự
- $ACDF$ nội tiếp, kẻ đường kính của $(O)$ qua $B$ $\Rightarrow OB\perp DF$
- $ABDE$ nội tiếp, kẻ đường kính của $(O)$ qua $C$ $\Rightarrow OC\perp DE$
Vậy $OA\perp EF$, $OB\perp DF$, $OC\perp DE$.
