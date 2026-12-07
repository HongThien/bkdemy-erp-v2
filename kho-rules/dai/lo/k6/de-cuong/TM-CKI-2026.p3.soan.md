luat: 6bbed6fa1f75
# ĐỀ | Đề cương ôn tập cuối học kì 1 Toán 6 năm 2026-2027 — THCS Tây Mỗ, Hà Nội
nam: 2026
bo_sach: KNTT
kieu: de_cuong

## PHẦN 2 | Phần B. II. Tự luận | tu_luan

### Bài 1.1 | kho=dai | loai=tu_luan | dap_an=— | dang=NDB01296 | chac=vua
**Đề:** Cho hai tập hợp $A=\{-1; 2; 4; 5\}$ và $B=\{x\in\mathbb{Z}\mid -3<x\le 4\}$.
a) Viết tập hợp $B$ bằng cách liệt kê các phần tử và tính tổng các phần tử của nó.
b) Tìm các phần tử vừa thuộc tập hợp $A$, vừa thuộc tập hợp $B$.
**Ghi chú:** ý a thuộc nhóm "Tập hợp số nguyên: liệt kê, đếm, tính tổng" (NDB01294 liệt kê, NDB01296 tính tổng — dạng sau thắng); ý b (phần tử chung của hai tập) chưa có dạng riêng nên để mức vừa.

**Phần 1. Hướng dẫn**

**Mấu chốt:** đọc đúng hai đầu mút của khoảng để liệt kê đủ số nguyên, rồi ghép các cặp số đối có tổng bằng $0$.

**Bước 1.** Ý a: xác định số nguyên nhỏ nhất và lớn nhất thoả mãn điều kiện, chú ý đầu nào có dấu $<$ và đầu nào có dấu $\le$.

**Bước 2.** Ý a: liệt kê các số nguyên từ nhỏ đến lớn trong ngoặc nhọn, nhớ có cả số $0$.

**Bước 3.** Ý a: ghép các cặp số đối nhau, mỗi cặp có tổng bằng $0$, rồi cộng các số còn lại không có số đối.

**Bước 4.** Ý b: lần lượt xét từng phần tử của tập $A$ xem có nằm trong danh sách các phần tử của $B$ hay không.

**Chú ý:** số ở đầu mút có dấu $<$ thì không được lấy vào tập hợp.

**Phần 2. Trình bày**

a) Vì $-3<x$ nên $x$ bắt đầu từ số liền sau $-3$, đó là $-2$.

Vì $x\le 4$ nên $x$ có thể bằng $4$.

Do đó $B=\{-2;-1;0;1;2;3;4\}$.

Tổng các phần tử của $B$ là:

$(-2)+(-1)+0+1+2+3+4$

$=[(-2)+2]+[(-1)+1]+0+3+4$

$=0+0+0+7$

$=7$

Vậy tổng các phần tử của $B$ bằng $7$.

b) Ta có $-1\in B$, $2\in B$, $4\in B$.

Số $5\notin B$ vì $5>4$.

Vậy các phần tử vừa thuộc $A$, vừa thuộc $B$ là $-1$; $2$; $4$.

### Bài 1.2 | kho=dai | loai=tu_luan | dap_an=— | dang=NDB00337 | chac=vua
**Đề:** Cho tập hợp $M=\{0; 3; 6; 9; 12;\dots; 96; 99\}$.
a) Viết tập hợp $M$ bằng cách chỉ ra tính chất đặc trưng cho các phần tử của tập hợp đó.
b) Tìm số phần tử của tập hợp $M$ và tính tổng các phần tử của $M$.
**Ghi chú:** ý a đúng dạng NDB00337 (tính chất đặc trưng); ý b (đếm số phần tử, tính tổng dãy cách đều) gần NDB00336 — hai ý rải hai dạng nên để mức vừa.

**Phần 1. Hướng dẫn**

**Mấu chốt:** các phần tử cùng là bội của $3$ và không vượt quá $99$; số phần tử đếm theo khoảng cách đều, tổng tính bằng cách ghép cặp hai đầu.

**Bước 1.** Ý a: tìm điểm chung của các phần tử đã cho, chọn tập số gốc có chứa số $0$.

**Bước 2.** Ý a: viết điều kiện về giới hạn, phần tử lớn nhất là $99$ nên ghi thêm điều kiện không vượt quá $99$.

**Bước 3.** Ý b: đếm số phần tử bằng cách lấy hiệu hai đầu chia cho khoảng cách giữa hai phần tử liên tiếp rồi cộng thêm một.

**Bước 4.** Ý b: ghép các phần tử cách đều hai đầu thành từng cặp, kiểm tra các cặp có cùng một tổng.

**Bước 5.** Ý b: lấy số cặp nhân với tổng của mỗi cặp để được tổng các phần tử.

**Chú ý:** tập $M$ có cả số $0$ nên phải dùng tập $\mathbb{N}$ chứ không dùng $\mathbb{N}^*$.

**Phần 2. Trình bày**

a) Các phần tử của $M$ đều là số tự nhiên chia hết cho $3$ và không vượt quá $99$.

Vậy $M=\{x\in\mathbb{N}\mid x\vdots 3\text{ và }x\le 99\}$.

b) Hai phần tử liên tiếp của $M$ hơn kém nhau $3$ đơn vị.

Số phần tử của $M$ là:

$(99-0):3+1=33+1=34$ (phần tử).

Ghép các phần tử thành từng cặp, mỗi cặp gồm một số ở đầu và một số ở cuối:

$0+99=3+96=6+93=\dots=99$

Có $34:2=17$ cặp, mỗi cặp có tổng bằng $99$.

Tổng các phần tử của $M$ là:

$99.17=1683$

Vậy $M$ có $34$ phần tử và tổng các phần tử của $M$ bằng $1683$.

### Bài 2a | kho=dai | loai=tra_loi_ngan | dap_an=-100 | dang=NDB01306 | chac=cao
**Đề:** Thực hiện phép tính (tính hợp lý nếu có thể):
$-278+109-22+91$

**Phần 1. Hướng dẫn**

**Mấu chốt:** nhóm các số hạng cộng lại thành số tròn trăm bằng tính chất giao hoán và kết hợp.

**Bước 1.** Tìm hai số hạng âm có tổng là số tròn trăm và hai số hạng dương có tổng là số tròn trăm.

**Bước 2.** Đổi chỗ các số hạng, giữ nguyên dấu đứng trước mỗi số, rồi nhóm chúng bằng dấu ngoặc.

**Bước 3.** Tính từng nhóm, sau đó cộng hai kết quả với nhau.

**Chú ý:** hai số âm cộng lại thì lấy tổng hai số rồi đặt dấu trừ ở đằng trước.

**Phần 2. Trình bày**

$-278+109-22+91$

$=(-278-22)+(109+91)$

$=-300+200$

$=-100$

### Bài 2b | kho=dai | loai=tu_luan | dap_an=17200 | dang=NDB00346 | chac=vua
**Đề:** Thực hiện phép tính (tính hợp lý nếu có thể):
$31.32+141.32+172.68$
**Ghi chú:** rút thừa số chung hai lần ($32$ rồi $172$) nên gán NDB00346; biểu thức chỉ có ba cụm, không đủ bốn cụm như mô tả dạng nên để mức vừa.

**Phần 1. Hướng dẫn**

**Mấu chốt:** rút thừa số chung ở hai cụm đầu, kết quả trong ngoặc lại trùng với một thừa số của cụm thứ ba nên rút thừa số chung lần nữa.

**Bước 1.** Nhận ra hai cụm đầu cùng có thừa số chung, rút thừa số đó ra ngoài dấu ngoặc.

**Bước 2.** Tính tổng trong ngoặc rồi so với các thừa số của cụm thứ ba xem có số nào trùng không.

**Bước 3.** Rút thừa số chung mới ra ngoài, tính tổng còn lại trong ngoặc, rồi nhân hai số.

**Chú ý:** tổng trong ngoặc ở lần rút thứ hai thường là số tròn chục hoặc tròn trăm.

**Phần 2. Trình bày**

$31.32+141.32+172.68$

$=(31+141).32+172.68$

$=172.32+172.68$

$=172.(32+68)$

$=172.100$

$=17200$

### Bài 2c | kho=dai | loai=tra_loi_ngan | dap_an=3600 | dang=NDB00356 | chac=cao
**Đề:** Thực hiện phép tính (tính hợp lý nếu có thể):
$6^2.37+12.38.3+18.25.2$

**Phần 1. Hướng dẫn**

**Mấu chốt:** biến đổi để thừa số chung hiện ra, mỗi cụm đều có thể đưa về cùng một số.

**Bước 1.** Tính luỹ thừa trong cụm đầu rồi nhân các thừa số nhỏ trong hai cụm còn lại để xem có ra cùng một số không.

**Bước 2.** Viết lại từng cụm với số vừa tìm được để thừa số chung xuất hiện ở cả ba cụm.

**Bước 3.** Rút thừa số chung ra ngoài, tính tổng trong ngoặc rồi nhân kết quả.

**Chú ý:** chỉ nhân các thừa số nằm trong cùng một cụm, thừa số còn lại của cụm giữ nguyên.

**Phần 2. Trình bày**

$6^2.37+12.38.3+18.25.2$

Ta có $6^2=36$; $12.3=36$; $18.2=36$.

$=36.37+(12.3).38+(18.2).25$

$=36.37+36.38+36.25$

$=36.(37+38+25)$

$=36.100$

$=3600$

### Bài 2d | kho=dai | loai=tra_loi_ngan | dap_an=-298 | dang=NDB01306 | chac=cao
**Đề:** Thực hiện phép tính (tính hợp lý nếu có thể):
$(-164)+135-(298-164)-135$

**Phần 1. Hướng dẫn**

**Mấu chốt:** bỏ ngoặc theo quy tắc dấu ngoặc rồi nhóm các cặp số đối nhau để chúng triệt tiêu.

**Bước 1.** Nhìn dấu đứng trước ngoặc, dấu trừ thì phải đổi dấu tất cả các số hạng trong ngoặc.

**Bước 2.** Tìm các cặp số đối nhau trong biểu thức đã bỏ ngoặc.

**Bước 3.** Nhóm các cặp số đối lại để mỗi nhóm có tổng bằng $0$, rồi cộng với số còn lại.

**Chú ý:** đổi dấu cả hai số hạng trong ngoặc chứ không chỉ số hạng đầu tiên.

**Phần 2. Trình bày**

$(-164)+135-(298-164)-135$

$=-164+135-298+164-135$

$=(-164+164)+(135-135)-298$

$=0+0-298$

$=-298$

### Bài 2e | kho=dai | loai=tra_loi_ngan | dap_an=3 | dang=NDB01310 | chac=cao
**Đề:** Thực hiện phép tính (tính hợp lý nếu có thể):
$180:\{23+[3^2.5-(-1+3^{11}:3^9)]\}$

**Phần 1. Hướng dẫn**

**Mấu chốt:** tính lần lượt từ ngoặc trong cùng ra ngoài theo thứ tự ngoặc tròn, ngoặc vuông, ngoặc nhọn.

**Bước 1.** Trong ngoặc tròn, tính phép chia hai luỹ thừa cùng cơ số trước rồi mới cộng với số âm.

**Bước 2.** Trong ngoặc vuông, tính luỹ thừa và phép nhân rồi trừ đi kết quả của ngoặc tròn.

**Bước 3.** Trong ngoặc nhọn, cộng kết quả của ngoặc vuông với số đứng trước nó.

**Bước 4.** Cuối cùng thực hiện phép chia số bị chia cho giá trị của ngoặc nhọn.

**Chú ý:** trừ đi một số thì phải viết số đó trong ngoặc, không làm sai dấu khi bỏ ngoặc.

**Phần 2. Trình bày**

$180:\{23+[3^2.5-(-1+3^{11}:3^9)]\}$

$=180:\{23+[3^2.5-(-1+3^2)]\}$

$=180:\{23+[3^2.5-(-1+9)]\}$

$=180:\{23+[3^2.5-8]\}$

$=180:\{23+[9.5-8]\}$

$=180:\{23+[45-8]\}$

$=180:\{23+37\}$

$=180:60$

$=3$

### Bài 2f | kho=dai | loai=tra_loi_ngan | dap_an=-3 | dang=NDB01310 | chac=vua
**Đề:** Thực hiện phép tính (tính hợp lý nếu có thể):
$256:2^6+140:(3^3+43)-9^{2022}:9^{2021}$
**Ghi chú:** biểu thức chỉ có một cấp ngoặc, trọng tâm là chia hai luỹ thừa cùng cơ số (NDB00354, nhưng dạng đó chỉ số tự nhiên) mà kết quả âm; NDB01310 (nhiều cấp ngoặc) không khớp trọn nên để mức vừa.

**Phần 1. Hướng dẫn**

**Mấu chốt:** tính luỹ thừa và ngoặc trước, sau đó làm phép chia, cuối cùng cộng trừ từ trái sang phải.

**Bước 1.** Tính các luỹ thừa có số mũ nhỏ, và dùng quy tắc chia hai luỹ thừa cùng cơ số cho hai luỹ thừa có số mũ lớn.

**Bước 2.** Tính tổng trong ngoặc tròn để lấy được số chia của phép chia thứ hai.

**Bước 3.** Thực hiện các phép chia, rồi cộng trừ từ trái sang phải.

**Chú ý:** kết quả có thể là số âm vì ở bước cuối ta trừ đi một số lớn hơn tổng hai số đứng trước.

**Phần 2. Trình bày**

$256:2^6+140:(3^3+43)-9^{2022}:9^{2021}$

$=256:64+140:(27+43)-9^{2022-2021}$

$=256:64+140:70-9^1$

$=4+2-9$

$=6-9$

$=-3$

### Bài 2g | kho=dai | loai=tra_loi_ngan | dap_an=100 | dang=NDB01310 | chac=vua
**Đề:** Thực hiện phép tính (tính hợp lý nếu có thể):
$185-[120-(13-7)^2]-1^{2021}$
**Ghi chú:** biểu thức thuần số tự nhiên có hai cấp ngoặc và luỹ thừa, có thể xếp NDB00360 (thứ tự thực hiện phép tính, ngoặc tròn và ngoặc vuông) hoặc NDB01310 — gán dạng sau (NDB01310) nhưng để mức vừa.

**Phần 1. Hướng dẫn**

**Mấu chốt:** tính từ ngoặc tròn ra ngoặc vuông, trong mỗi ngoặc làm luỹ thừa trước rồi mới đến phép trừ.

**Bước 1.** Tính phép trừ trong ngoặc tròn rồi nâng kết quả lên luỹ thừa.

**Bước 2.** Tính trong ngoặc vuông, lấy số đứng trước trừ đi giá trị luỹ thừa vừa tìm được.

**Bước 3.** Tính luỹ thừa của số $1$ rồi thực hiện hai phép trừ còn lại từ trái sang phải.

**Chú ý:** luỹ thừa của số $1$ với số mũ bất kì đều bằng chính số $1$.

**Phần 2. Trình bày**

$185-[120-(13-7)^2]-1^{2021}$

$=185-[120-6^2]-1$

$=185-[120-36]-1$

$=185-84-1$

$=101-1$

$=100$

### Bài 2h | kho=dai | loai=tra_loi_ngan | dap_an=17 | dang=NDB01306 | chac=cao
**Đề:** Thực hiện phép tính (tính hợp lý nếu có thể):
$-(-1324+827)-(139+324)-17$

**Phần 1. Hướng dẫn**

**Mấu chốt:** bỏ ngoặc bằng cách đổi dấu các số hạng trong ngoặc có dấu trừ đứng trước, rồi nhóm hai số có hiệu là số tròn nghìn.

**Bước 1.** Bỏ ngoặc thứ nhất rồi bỏ ngoặc thứ hai, đổi dấu tất cả các số hạng bên trong mỗi ngoặc.

**Bước 2.** Tìm hai số hạng có thể nhóm lại để được kết quả là số tròn nghìn.

**Bước 3.** Gom các số hạng còn lại có dấu trừ vào một ngoặc, cộng chúng với nhau rồi thực hiện phép trừ cuối cùng.

**Chú ý:** khi gom nhiều số có dấu trừ vào ngoặc có dấu trừ đằng trước thì các số trong ngoặc mang dấu cộng.

**Phần 2. Trình bày**

$-(-1324+827)-(139+324)-17$

$=1324-827-139-324-17$

$=(1324-324)-(827+139+17)$

$=1000-983$

$=17$

## GHI CHÚ CHO NGƯỜI DUYỆT

- Khúc p3 gồm Bài 1.1, 1.2, 2a đến 2h (10 câu), không có câu Hình, không câu nào bị bỏ.
- Bộ sách đoán theo nội dung: KNTT (Số nguyên Ch III trong đề cương cuối kì I).
- Phạm vi kiến thức đã áp: tập hợp, số nguyên (cộng trừ, quy tắc dấu ngoặc, luỹ thừa mũ tự nhiên), thứ tự thực hiện phép tính, tính chất giao hoán kết hợp phân phối; không dùng giá trị tuyệt đối, chuyển vế hay công thức tổng dãy đã biết.
- Loại câu: các bài 2a, 2c, 2d, 2e, 2f, 2g, 2h có đáp số là một số vừa 4 ô nên ghi tra_loi_ngan; Bài 2b đáp số 17200 (5 chữ số) giữ tu_luan.
- Phân dạng (bản đồ K6): Bài 1.1 NDB01296 vừa · Bài 1.2 NDB00337 vừa · Bài 2a NDB01306 cao · Bài 2b NDB00346 vừa · Bài 2c NDB00356 cao · Bài 2d NDB01306 cao · Bài 2e NDB01310 cao · Bài 2f NDB01310 vừa · Bài 2g NDB01310 vừa · Bài 2h NDB01306 cao.
