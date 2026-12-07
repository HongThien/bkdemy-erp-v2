luat: 6bbed6fa1f75
# ĐỀ | Đề cương ôn tập cuối học kì 1 Toán 6 năm 2026-2027 — THCS Tây Mỗ, Hà Nội
nam: 2026
bo_sach: KNTT
kieu: de_cuong

## PHẦN 2 | Phần B. II. Tự luận | tu_luan

### Bài 5 | kho=dai | loai=tra_loi_ngan | dap_an=6 | dang=NDB00404 | chac=cao
**Đề:** Để phòng chống dịch Covid – 19, TP Hà Nội đã thành lập các đội phản ứng nhanh bao gồm $18$ bác sĩ hồi sức cấp cứu, $24$ bác sĩ đa khoa và $48$ điều dưỡng viên. Hỏi có thể thành lập nhiều nhất bao nhiêu đội phản ứng nhanh, trong đó các bác sĩ và điều dưỡng viên chia đều vào mỗi đội.

**Phần 1. Hướng dẫn**

**Mấu chốt:** chia đều ba loại nhân viên vào các đội và muốn có nhiều đội nhất thì số đội là ƯCLN của ba số đã cho.

**Bước 1.** Gọi số đội nhiều nhất cần tìm là $x$ và đặt điều kiện $x\in\mathbb{N}^*$.

**Bước 2.** Chuyển "chia đều vào mỗi đội" thành ba phép chia hết để chỉ ra $x$ là ước chung của ba số.

**Bước 3.** Phân tích từng số ra thừa số nguyên tố rồi lập tích các thừa số chung với số mũ nhỏ nhất.

**Bước 4.** Vì cần nhiều đội nhất nên lấy ƯCLN vừa tìm làm giá trị của $x$ rồi kết luận.

**Chú ý:** từ khoá "nhiều nhất" cho biết phải chọn ƯCLN, không chọn một ước chung bất kì.

**Phần 2. Trình bày**

Gọi số đội phản ứng nhanh nhiều nhất có thể thành lập là $x$ (đội) ($x\in\mathbb{N}^*$).

Vì các bác sĩ và điều dưỡng viên chia đều vào mỗi đội nên $18\vdots x$; $24\vdots x$; $48\vdots x$.

Suy ra $x\in\text{ƯC}(18,24,48)$ mà $x$ lớn nhất nên $x=\text{ƯCLN}(18,24,48)$.

$18=2.3^2$

$24=2^3.3$

$48=2^4.3$

Suy ra $\text{ƯCLN}(18,24,48)=2.3=6$ hay $x=6$.

Vậy có thể thành lập nhiều nhất $6$ đội phản ứng nhanh.

### Bài 6 | kho=dai | loai=tra_loi_ngan | dap_an=600 | dang=NDB00410 | chac=cao
**Đề:** Số học sinh khối THCS của một trường khi xếp hàng $15$; $20$; $25$ đều vừa đủ. Tính số học sinh khối THCS của trường đó biết rằng số học sinh đó từ $500$ đến $700$ em.

**Phần 1. Hướng dẫn**

**Mấu chốt:** xếp hàng nào cũng vừa đủ nên số học sinh là một bội chung của $15$, $20$, $25$ nằm trong khoảng đề cho.

**Bước 1.** Gọi số học sinh cần tìm là $x$ và đặt điều kiện $x\in\mathbb{N}^*$ cùng khoảng giới hạn của đề.

**Bước 2.** Chuyển "xếp hàng đều vừa đủ" thành ba phép chia hết để chỉ ra $x$ là bội chung của ba số.

**Bước 3.** Phân tích ra thừa số nguyên tố để tìm BCNN, rồi viết BC là tập các bội của BCNN.

**Bước 4.** Chọn trong tập đó giá trị nằm trong khoảng giới hạn của đề rồi kết luận.

**Chú ý:** khoảng "từ $500$ đến $700$" lấy cả hai đầu mút; cần liệt kê bội đủ tới khi vượt giới hạn trên.

**Phần 2. Trình bày**

Gọi số học sinh khối THCS của trường là $x$ (học sinh) ($x\in\mathbb{N}^*$, $500\le x\le 700$).

Vì xếp hàng $15$; $20$; $25$ đều vừa đủ nên $x\vdots 15$; $x\vdots 20$; $x\vdots 25$.

Suy ra $x\in\text{BC}(15,20,25)$.

$15=3.5$

$20=2^2.5$

$25=5^2$

$\text{BCNN}(15,20,25)=2^2.3.5^2=300$

$\text{BC}(15,20,25)=\text{B}(300)=\{0;300;600;900;\dots\}$

Vì $500\le x\le 700$ nên $x=600$.

Vậy số học sinh khối THCS của trường là $600$ em.

### Bài 7 | kho=dai | loai=tra_loi_ngan | dap_an=119 | dang=NDB00411 | chac=cao
**Đề:** Tính số học sinh khối 6 của một trường biết nếu xếp hàng $3$; $4$; $5$ thì đều thiếu $1$ học sinh. Nếu xếp hàng $7$ thì vừa đủ. Tính số học sinh của khối 6 biết số học sinh ít hơn $350$.

**Phần 1. Hướng dẫn**

**Mấu chốt:** xếp hàng $3$, $4$, $5$ đều thiếu $1$ học sinh nên thêm $1$ học sinh vào thì được một bội chung của ba số, rồi lọc theo điều kiện chia hết cho $7$.

**Bước 1.** Gọi số học sinh cần tìm là $x$, đặt điều kiện $x\in\mathbb{N}^*$ và $x<350$.

**Bước 2.** Vì xếp hàng $3$, $4$, $5$ đều thiếu $1$ nên thêm $1$ vào thì chia hết cho cả ba số, suy ra $x+1$ là bội chung.

**Bước 3.** Tìm BCNN bằng cách phân tích ra thừa số nguyên tố, viết các bội chung rồi đổi khoảng giới hạn cho $x+1$.

**Bước 4.** Tính ngược về $x$ cho từng giá trị, rồi giữ lại giá trị chia hết cho $7$ vì xếp hàng $7$ vừa đủ.

**Chú ý:** đừng trả lời giá trị của $x+1$; phải trừ đi $1$ để trở về $x$.

**Phần 2. Trình bày**

Gọi số học sinh khối 6 của trường là $x$ (học sinh) ($x\in\mathbb{N}^*$, $x<350$).

Vì xếp hàng $3$; $4$; $5$ đều thiếu $1$ học sinh nên thêm $1$ thì $x+1\vdots 3$; $x+1\vdots 4$; $x+1\vdots 5$.

Suy ra $x+1\in\text{BC}(3,4,5)$.

$3=3$

$4=2^2$

$5=5$

$\text{BCNN}(3,4,5)=2^2.3.5=60$

$\text{BC}(3,4,5)=\text{B}(60)=\{0;60;120;180;240;300;360;\dots\}$

Vì $1\le x<350$ nên $2\le x+1<351$, suy ra $x+1\in\{60;120;180;240;300\}$.

Do đó $x\in\{59;119;179;239;299\}$.

Vì xếp hàng $7$ thì vừa đủ nên $x\vdots 7$.

$59=7.8+3$ nên $59\not\vdots 7$.

$119=7.17$ nên $119\vdots 7$.

$179=7.25+4$ nên $179\not\vdots 7$.

$239=7.34+1$ nên $239\not\vdots 7$.

$299=7.42+5$ nên $299\not\vdots 7$.

Vậy số học sinh khối 6 của trường là $119$ em.

### Bài 8a | kho=hinh_hoc | loai=tu_luan | dap_an=— | dang=— | chac=—
**Đề:** Tính chu vi và diện tích các hình sau:
Hình chữ nhật có chiều rộng $4\ \text{cm}$ và chiều dài $9\ \text{cm}$.

**Phần 1. Hướng dẫn**

**Mấu chốt:** hình chữ nhật biết hai kích thước thì chu vi bằng hai lần tổng hai cạnh liền kề, diện tích bằng tích hai cạnh đó.

**Bước 1.** Xác định hai kích thước đề cho và kiểm tra hai số đo cùng một đơn vị.

**Bước 2.** Chọn công thức chu vi và công thức diện tích của hình chữ nhật rồi thay số.

**Bước 3.** Ghi đúng đơn vị: chu vi theo $\text{cm}$, diện tích theo $\text{cm}^2$.

**Phần 2. Trình bày**

Hình chữ nhật có chiều rộng $4\ \text{cm}$ và chiều dài $9\ \text{cm}$.

Chu vi hình chữ nhật là:

$2.(4+9)=26\ (\text{cm})$.

Diện tích hình chữ nhật là:

$4.9=36\ (\text{cm}^2)$.

Vậy chu vi là $26\ \text{cm}$, diện tích là $36\ \text{cm}^2$.

### Bài 8b | kho=hinh_hoc | loai=tu_luan | dap_an=— | dang=— | chac=—
**Đề:** Tính chu vi và diện tích các hình sau:
Hình vuông có cạnh $3\ \text{cm}$.

**Phần 1. Hướng dẫn**

**Mấu chốt:** hình vuông có bốn cạnh bằng nhau nên chu vi bằng bốn lần cạnh, diện tích bằng cạnh nhân với cạnh.

**Bước 1.** Xác định độ dài cạnh hình vuông đề cho.

**Bước 2.** Chọn công thức chu vi và công thức diện tích của hình vuông rồi thay số.

**Bước 3.** Ghi đúng đơn vị: chu vi theo $\text{cm}$, diện tích theo $\text{cm}^2$.

**Phần 2. Trình bày**

Hình vuông có cạnh $3\ \text{cm}$.

Chu vi hình vuông là:

$4.3=12\ (\text{cm})$.

Diện tích hình vuông là:

$3.3=9\ (\text{cm}^2)$.

Vậy chu vi là $12\ \text{cm}$, diện tích là $9\ \text{cm}^2$.

### Bài 8c | kho=hinh_hoc | loai=tu_luan | dap_an=— | dang=— | chac=—
**Đề:** Tính chu vi và diện tích các hình sau:
Hình thang cân có độ dài hai đáy là $3\ \text{cm}$ và $8\ \text{cm}$ chiều cao $4\ \text{cm}$, cạnh bên $6\ \text{cm}$.
**Ghi chú:** Đề sai: hình thang cân có hai đáy 3 cm, 8 cm và chiều cao 4 cm thì cạnh bên chỉ khoảng 4,7 cm, không thể là 6 cm (số liệu in không dựng được thành hình). Chu vi, diện tích vẫn tính theo đúng số in; lời giải không dùng định lí Pythagore.

**Phần 1. Hướng dẫn**

**Mấu chốt:** chu vi hình thang cân là tổng bốn cạnh, còn diện tích tính bằng nửa tích của tổng hai đáy với chiều cao.

**Bước 1.** Xác định hai đáy, chiều cao và hai cạnh bên bằng nhau của hình thang cân.

**Bước 2.** Cộng độ dài bốn cạnh để được chu vi.

**Bước 3.** Dùng chiều cao, không dùng cạnh bên, để tính diện tích theo công thức hình thang cân.

**Bước 4.** Ghi đúng đơn vị: chu vi theo $\text{cm}$, diện tích theo $\text{cm}^2$.

**Chú ý:** diện tích hình thang cân luôn tính bằng chiều cao, không dùng cạnh bên.

**Phần 2. Trình bày**

Lưu ý: số liệu đề cho cạnh bên $6\ \text{cm}$ chưa khớp với hai đáy và chiều cao; ta tính theo đúng số liệu đề in.

Hình thang cân có hai cạnh bên bằng nhau, cùng dài $6\ \text{cm}$.

Chu vi hình thang cân là:

$3+8+6+6=23\ (\text{cm})$.

Diện tích hình thang cân là:

$\dfrac{(3+8).4}{2}=22\ (\text{cm}^2)$.

Vậy chu vi là $23\ \text{cm}$, diện tích là $22\ \text{cm}^2$.

### Bài 8d | kho=hinh_hoc | loai=tu_luan | dap_an=— | dang=— | chac=—
**Đề:** Tính chu vi và diện tích các hình sau:
Hình thoi có cạnh $7\ \text{cm}$, độ dài hai đường chéo là $8\ \text{cm}$ và $12\ \text{cm}$.
**Ghi chú:** Đề sai (lệch nhẹ): hình thoi có hai đường chéo 8 cm, 12 cm thì cạnh khoảng 7,2 cm, không đúng 7 cm. Chu vi, diện tích vẫn tính theo đúng số in; lời giải không dùng định lí Pythagore.

**Phần 1. Hướng dẫn**

**Mấu chốt:** hình thoi có bốn cạnh bằng nhau nên chu vi bằng bốn lần cạnh, còn diện tích bằng nửa tích hai đường chéo.

**Bước 1.** Xác định độ dài cạnh và hai đường chéo của hình thoi.

**Bước 2.** Lấy bốn lần độ dài cạnh để được chu vi.

**Bước 3.** Lấy tích hai đường chéo chia cho hai để được diện tích.

**Bước 4.** Ghi đúng đơn vị: chu vi theo $\text{cm}$, diện tích theo $\text{cm}^2$.

**Chú ý:** diện tích hình thoi dùng hai đường chéo, không dùng cạnh.

**Phần 2. Trình bày**

Lưu ý: số liệu đề cho cạnh $7\ \text{cm}$ hơi lệch so với hai đường chéo; ta tính theo đúng số liệu đề in.

Hình thoi có cạnh $7\ \text{cm}$, hai đường chéo $8\ \text{cm}$ và $12\ \text{cm}$.

Chu vi hình thoi là:

$4.7=28\ (\text{cm})$.

Diện tích hình thoi là:

$\dfrac{8.12}{2}=48\ (\text{cm}^2)$.

Vậy chu vi là $28\ \text{cm}$, diện tích là $48\ \text{cm}^2$.

### Bài 8e | kho=hinh_hoc | loai=tu_luan | dap_an=— | dang=— | chac=—
**Đề:** Tính chu vi và diện tích các hình sau:
Hình bình hành $ABCD$ có độ dài hai cạnh $AB$ và $BC$ lần lượt là $3\ \text{cm}$ và $5\ \text{cm}$, chiều cao $AH$ là $4\ \text{cm}$.
**Ghi chú:** Đề không nói chiều cao $AH$ ứng với cạnh đáy nào. Hiểu theo hình vẽ thông thường: $H$ nằm trên cạnh $CD$, $AH$ là chiều cao ứng với cạnh đáy $CD=AB=3\ \text{cm}$, diện tích $12\ \text{cm}^2$. Cách đọc "$AH$ vuông góc với $BC$" (đáy $5\ \text{cm}$, diện tích $20\ \text{cm}^2$) không dựng được hình: khoảng cách từ $A$ tới đường thẳng $BC$ không vượt quá $AB=3\ \text{cm}$. Lời giải chỉ nêu cách hiểu, không lập luận bằng "đường vuông góc ngắn hơn đường xiên" (kiến thức lớp 7).

**Phần 1. Hướng dẫn**

**Mấu chốt:** chu vi hình bình hành bằng hai lần tổng hai cạnh liền kề, diện tích bằng cạnh đáy nhân chiều cao ứng với chính cạnh đáy đó.

**Bước 1.** Xác định hai cạnh liền kề $AB$, $BC$ và chiều cao $AH$ đề cho.

**Bước 2.** Hiểu $AH$ là chiều cao hạ từ đỉnh $A$ xuống cạnh $CD$, nên cạnh đáy ứng với $AH$ là $CD$, dài bằng cạnh đối $AB$.

**Bước 3.** Tính chu vi bằng hai lần tổng hai cạnh liền kề.

**Bước 4.** Tính diện tích bằng cạnh đáy ứng với chiều cao nhân với chiều cao rồi ghi đơn vị.

**Chú ý:** phải dùng chiều cao ứng đúng với cạnh đáy, không dùng độ dài cạnh bên.

**Phần 2. Trình bày**

Lưu ý: đề không nói rõ $AH$ ứng với cạnh nào; ta hiểu $AH$ là chiều cao hạ từ $A$ xuống cạnh $CD$.

Hình bình hành $ABCD$ có $AB=3\ \text{cm}$, $BC=5\ \text{cm}$, chiều cao $AH=4\ \text{cm}$ ứng với cạnh đáy $CD$.

Vì $ABCD$ là hình bình hành nên $CD=AB=3\ \text{cm}$.

Chu vi hình bình hành $ABCD$ là:

$2.(3+5)=16\ (\text{cm})$.

Diện tích hình bình hành $ABCD$ là:

$3.4=12\ (\text{cm}^2)$.

Vậy chu vi là $16\ \text{cm}$, diện tích là $12\ \text{cm}^2$.

## GHI CHÚ CHO NGƯỜI DUYỆT

Khúc p5: Bài 5 đến Bài 8e (8 câu). Bài 5, 6, 7 đáp số một số vừa 4 ô nên đổi `tra_loi_ngan`.

| Câu | dạng bản đồ Đại tương ứng | ghi chú |
|---|---|---|
| Bài 8a, 8b | NDB01218 | kho `hinh_hoc`, `dang=—` theo luật; người duyệt quyết kho |
| Bài 8c, 8d | NDB01218 | số liệu in lệch nhẹ (thang cân cạnh bên thật khoảng 4,7 cm; thoi cạnh thật khoảng 7,2 cm); giải theo số in |
| Bài 8e | NDB01218 | đề không nói AH ứng với cạnh nào; giải theo cách đọc duy nhất dựng được hình (AH ⊥ CD, S = 12 cm²); cách đọc AH ⊥ BC (S = 20 cm²) không tồn tại hình |

Phạm vi: chỉ dùng kiến thức KNTT Toán 6 Tập 1 (ƯC, ƯCLN, BC, BCNN, chu vi diện tích hình phẳng); không dùng Pythagore, không dùng "chia đôi nhau" của đường chéo hình thoi.
