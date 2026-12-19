# K9 — nhận biết CHỦ ĐỀ (bước 1)
> Ghép mục A của 8 sổ phân dạng (kho-rules/dai/so-phan-dang/k9/). Mã chủ đề hợp lệ: NCD00158 · NCD00159 · NCD00160 · NCD00161 · NCD00162 · NCD00163 · NCD00165 · NCD00192 · HINH (hình học phẳng — kho Hình) · KHAC (ngoài mọi chủ đề trên).

## NCD00158 — Phương trình và hệ phương trình bậc nhất hai ẩn
- Thuộc khi: phương trình $ax+by=c$ (nghiệm, kiểm tra cặp số, viết phương trình từ tình huống, biểu diễn tập nghiệm) · giải hệ hai phương trình bậc nhất hai ẩn (kể cả phải khai triển, quy đồng, đặt ẩn phụ, có GTTĐ) · hệ chứa tham số $m$ · bài lời văn có HAI đại lượng chưa biết độc lập, hai dữ kiện độc lập ⇒ lập hệ bậc nhất (tích $xy$ nếu có thì triệt tiêu).
- Gồm cả: đường thẳng $y=ax+b$ qua hai điểm, giao điểm hai đường thẳng, ba đường thẳng đồng quy — khâu chính là giải hệ (`NDB00703`, C#2).
- Bài lời văn mà lệnh CHỈ ghi "giải bài toán bằng cách lập hệ phương trình" ⇒ ở đây; lệnh CHỈ ghi "lập phương trình" ⇒ NCD00159 (lệnh là tên kỹ năng — luật chung 5; `_mau-thuan.md` K9-X1). Các dòng dưới chỉ áp khi lệnh ghi "phương trình hoặc hệ phương trình" hoặc không nêu cách.
- Không thuộc — **bài lời văn** (quyết bằng CÁCH GIẢI: một ẩn + phương trình một ẩn ⇒ NCD00159; hai ẩn + hệ bậc nhất ⇒ ở đây):
  - một đối tượng đi CÙNG quãng đường (đi–về, dự định–thực tế, đường về khác đường đi) với hai vận tốc đã biết / hơn kém, cho hiệu hoặc tổng thời gian ⇒ NCD00159 `NDB00729` (hiệu) · `NDB00737` (tổng). (C#7)
  - ca nô biết vận tốc dòng nước, xuôi–ngược, tổng/hiệu thời gian (một ẩn) ⇒ NCD00159 `NDB00731`.
  - MỘT đối tượng, năng suất dự định ↔ thực tế, xong sớm/muộn ⇒ NCD00159 `NDB00732`. (C#8)
  - làm chung $n$ ngày + "làm riêng A xong trước B $k$ ngày" / tổng thời gian làm riêng ⇒ NCD00159 `NDB00733`.
  - tổng cố định chia đều (hàng/xe, ghế/dãy với TỔNG số ghế cho sẵn, cây/người, tiền cố định/đơn giá), số phần đổi làm mỗi phần đổi ⇒ NCD00159 `NDB04115`. (C#9)
  - hình cho diện tích (không chu vi), chu vi + lối đi/diện tích phần trong, chu vi/hiệu cạnh + đường chéo ⇒ NCD00159 `NDB04113` / `NDB04114`. (C#16)
  - tìm số mà phải giải phương trình bậc hai (tích, tổng bình phương, số liên tiếp) ⇒ NCD00159 `NDB04116`.
  - một khoản gửi/vay, tìm gốc / lãi suất ⇒ NCD00159 `NDB01635` / `NDB00734` / `NDB00735`; lời văn có "ít nhất / không quá" (bất phương trình) ⇒ NCD00159 (`NDB00936`…`NDB00939`).
- Không thuộc — khác:
  - giải phương trình một ẩn, bất phương trình ⇒ NCD00159.
  - giao (P) $y=ax^2$ với (d), phương trình bậc hai có tham số ⇒ NCD00161.
  - bài lập hệ mà hỏi GTLN/GTNN (tối ưu doanh thu–chi phí hai biến) ⇒ NCD00165 `NDB00513`.
  - nghiệm nguyên của $ax+by=c$ để tìm GTLN/GTNN của $px+qy$, THUẦN ký hiệu ⇒ NCD00192 `NDB01392` (có lời văn thực tế ⇒ NCD00165, `_mau-thuan.md` K9-X2); biểu diễn $px+qy$ qua hai bất đẳng thức (giải hệ tìm hệ số) ⇒ NCD00192 `NDB01393`.
  - Câu Đúng/Sai nhiều mệnh đề ⇒ chỉ gán chủ đề.

## NCD00159 — Phương trình và bất phương trình bậc nhất một ẩn
- Thuộc khi: (1) giải PT bậc nhất / quy về bậc nhất, PT tích, PT phải phân tích nhân tử hoặc đặt ẩn phụ mới thành tích, PT chứa ẩn ở mẫu · (2) giải BPT bậc nhất một ẩn (cả nghiệm chung hai BPT) · (3) bài thực tế lập BPT bậc nhất (số nguyên lớn nhất / nhỏ nhất thoả một giới hạn), hoặc lập MỘT phương trình một ẩn (chuyển động, năng suất, làm chung–riêng, lãi suất, hình, chia đều, tìm số).
- Không thuộc — **Phương trình** (chuyển hết về một vế; CÁCH GIẢI quyết, không theo chữ "giải phương trình" / "tìm x"):
  - PT bậc hai ĐÃ gọn hoặc chỉ cần chuyển vế, gom đơn thức: $ax^2+bx+c=0$, khuyết $b$ ($4x^2-9=0$, $A^2=k$ với $k$ là SỐ), khuyết $c$ ($3x^2-6x=0$) — giải bằng $\Delta$, nhẩm nghiệm, tách, khai căn, kể cả lệnh "đưa về dạng tích", "hoàn thành bình phương". Phải khai triển hết các tích rồi ra tam thức đủ ba hạng tử, không nhân tử chung nhìn thấy ($(x+1)(x-3)=5$) cũng vậy ⇒ NCD00161 `NDB03684`. (C#1)
  - Còn ở ĐÂY: đề đã là TÍCH $=0$ (`NDB00722`) · nhân tử chung / hiệu hai bình phương giữa các BIỂU THỨC chứa x ($x^2+4x+4=(x+2)(2x-5)$, $(1+x)^2=(x-1)^2$), bậc ≥ 3 (`NDB00726`) · ẩn phụ, trùng phương (`NDB00724`) · ẩn ở mẫu (`NDB00723`/`NDB00725`).
  - PT bậc hai chứa tham số $m$ (biện luận, Viète; kể cả ý "giải PT khi $m=\dots$" của bài đó) ⇒ NCD00161.
  - PT chứa căn ($2\sqrt{x-1}+\dots=3$, $\sqrt{x^2-6x+9}=2$) ⇒ NCD00160 (`NDB00822`, `NDB00824`).
  - Hệ phương trình ⇒ NCD00158.
- Không thuộc — **Bất phương trình**:
  - Tìm x để biểu thức căn $P$ lớn / nhỏ hơn số hoặc biểu thức ⇒ NCD00160 (`NDB00501`, `NDB00502`). Chứng minh BĐT, so sánh, GTLN–GTNN ⇒ NCD00192.
  - BPT ẩn $m$ trong bài PT bậc hai chứa tham số ⇒ NCD00161.
- Không thuộc — **Bài thực tế**:
  - Lập HỆ: lệnh chỉ "lập hệ phương trình" ⇒ NCD00158; lệnh chỉ "lập phương trình" ⇒ ở đây (lệnh là tên kỹ năng). Lệnh "phương trình hoặc hệ" / không lệnh: HAI đại lượng chưa biết nối bằng hai điều kiện BẬC NHẤT (kể cả bậc nhất theo $\frac1x,\frac1y$: làm chung rồi mỗi người làm một quãng; xuôi–ngược hai lần, chưa biết vận tốc dòng nước; chu vi + diện tích tăng một lượng mà $xy$ khử nhau) ⇒ NCD00158. MỘT đại lượng chưa biết, hoặc quan hệ ra tích / thương cố định ⇒ PT bậc hai hay chứa ẩn ở mẫu ⇒ ở đây. (C#8)
  - Tìm GIÁ TRỊ làm doanh thu / lợi nhuận / chi phí / diện tích / thể tích lớn nhất – nhỏ nhất (tối ưu) ⇒ NCD00165. Mua / thuê HAI loại (hai biến tự do, miền điều kiện) ⇒ NCD00165 (`NDB00513`, `NDB00514`).
  - Tìm hai số biết đúng TỔNG và TÍCH ⇒ NCD00161 `NDB03693`. (C#9)
  - Công thức $y=ax^2$ cho sẵn (rơi tự do $s=5t^2$, $F=av^2$) ⇒ NCD00161 `NDB03673`.

## NCD00160 — Căn bậc hai - Căn thức bậc hai
- Thuộc khi: tính / rút gọn / trục căn biểu thức SỐ chứa căn bậc hai · tìm ĐKXĐ của biểu thức chứa căn · phương trình chứa căn giải bằng đưa thừa số ra ngoài hoặc $\sqrt{A^2}=|A|$.
- Thuộc khi: biểu thức chứa $\sqrt x$ (thường $P$, $A$, $B$ trong "bài rút gọn"): tính giá trị tại $x$, rút gọn / chứng minh $B=\dots$, và mọi câu hỏi tiếp theo về nó — $P=k$, $P>k$, $|P|$, $P$ nguyên, $P$ nguyên tố, GTLN–GTNN, chứng minh $P>k$. Lời giải luôn đi qua $\sqrt x$ (đặt / chia / chặn theo $\sqrt x\ge0$).
- Không thuộc — **cực trị, bất đẳng thức** (quyết bằng CÁCH GIẢI: có đi qua biểu thức $\sqrt x$ rút gọn không):
  - GTLN–GTNN của đa thức / phân thức theo $x$ KHÔNG có $\sqrt x$ (hoàn thành bình phương, $ax+\frac bx$ với $t=x$, hai biến, có điều kiện) ⇒ NCD00192 (`NDB01380`–`NDB01394`).
  - Chứng minh bất đẳng thức với chữ tổng quát ($\sqrt{a+b}\le\sqrt a+\sqrt b$ với mọi $a,b\ge0$) ⇒ NCD00192 `NDB01397`; đa thức / phân thức ⇒ `NDB01395` / `NDB01396`. Chứng minh $P>k$ với $P$ là biểu thức một biến $\sqrt x$ đã cho / rút gọn ⇒ ở đây `NDB00504`.
  - Tối ưu trong bài thực tế (hàng rào, hộp, doanh thu) ⇒ NCD00165.
- Không thuộc — **phương trình, bất phương trình, hệ**:
  - PT / BPT theo $x$ không có căn (bậc nhất, tích, chứa ẩn ở mẫu) ⇒ NCD00159 (`NDB00721`, `NDB00722`, `NDB00723`, `NDB00727`, `NDB00728`); PT bậc hai theo $x$ ⇒ NCD00161 `NDB03684`.
  - Hệ phương trình (kể cả hệ số chứa căn) ⇒ NCD00158 `NDB00703`.
  - Viète có căn của nghiệm ($\sqrt{x_1}+\sqrt{x_2}$, $x_1\sqrt{x_2}$…) ⇒ NCD00161 (`NDB03695` / `NDB03697`); giá trị hàm $y=ax^2$ tại $x$ chứa căn ⇒ NCD00161 `NDB03670`.
- Không thuộc — khác: tỉ số lượng giác, hệ thức lượng (dù đáp số có căn) ⇒ kho Hình. Câu Đúng/Sai nhiều mệnh đề ⇒ chỉ gán chủ đề này, không gán dạng.

## NCD00161 — Hàm số bậc hai - Định lý Viette
- Thuộc khi: hàm số $y=ax^2$ (giá trị, hệ số $a$, điểm thuộc, đồ thị, tính chất, bài thực tế có công thức $y=ax^2$) · parabol $(P)$ với đường thẳng $(d)$ · PT bậc hai một ẩn dạng $ax^2+bx+c=0$ (giải, biện luận theo $m$) · định lí Viète (nghiệm còn lại, tổng–tích, biểu thức hai nghiệm, hệ thức theo $m$).
- Không thuộc — **Phương trình không tham số** (chuyển hết về một vế; CÁCH GIẢI quyết):
  - Ở ĐÂY `NDB03684`: PT bậc hai gọn sẵn hoặc chỉ cần chuyển vế, gom đơn thức — kể cả khuyết $b$ ($4x^2-9=0$, $A^2=k$ với $k$ là SỐ), khuyết $c$ ($3x^2-6x=0$), khai triển hết các tích rồi ra tam thức đủ ba hạng tử không nhân tử chung, lệnh "đưa về tích", "hoàn thành bình phương", "nhẩm nghiệm". (C#1)
  - Đề đã là tích $=0$ ⇒ NCD00159 `NDB00722` · nhân tử chung / $A^2=B^2$ với $B$ chứa x giữa các biểu thức ($9(x-2)^2-4(x-1)^2=0$, $x^2+4x+4=(x+2)(2x-5)$), bậc ≥ 3 ⇒ NCD00159 `NDB00726` · trùng phương, cụm lặp, tích bốn nhân tử ⇒ NCD00159 `NDB00724` · ẩn ở mẫu ⇒ NCD00159 `NDB00723`/`NDB00725` · $x^2$ khử nhau còn bậc nhất ⇒ NCD00159 `NDB00721` · chứa căn ⇒ NCD00160 (`NDB00822`, `NDB00824`).
  - PT bậc hai sinh ra trong bài toán LẬP phương trình (chuyển động, năng suất, hình, chia đều, tìm số) ⇒ NCD00159 (dạng theo bối cảnh). Riêng tìm hai số biết đúng TỔNG và TÍCH ⇒ ở đây `NDB03693`. (C#5)
- Không thuộc — khác:
  - Hàm số / đường thẳng bậc nhất không có parabol (qua hai điểm, giao hai đường thẳng, đồng quy), hệ PT chứa tham số ⇒ NCD00158 (đường thẳng: trống `THIẾU DẠNG`).
  - Bài thực tế tìm giá trị làm doanh thu / chi phí / diện tích lớn nhất – nhỏ nhất ⇒ NCD00165. GTLN–GTNN của biểu thức một biến bậc hai (không qua nghiệm PT) ⇒ NCD00192 `NDB01380`.
  - BPT bậc nhất ⇒ NCD00159.

## NCD00162 — Tần số - Tần số tương đối
- Thuộc khi: mẫu số liệu (dãy, bảng, biểu đồ) và câu hỏi về tần số, tần số tương đối, cỡ mẫu, nhóm $[a;b)$: lập / đọc bảng tần số (ghép nhóm hoặc không), vẽ / đọc biểu đồ cột, đoạn thẳng, hình quạt tròn.
- Gồm cả: ước lượng xác suất bằng tần số tương đối (phép thử lặp nhiều lần, "xác suất thực nghiệm") ⇒ `NDB03702` (mô tả).
- Không thuộc:
  - chọn ngẫu nhiên một phần tử / tung đồng xu / gieo xúc xắc, tính xác suất cổ điển (đếm kết quả thuận lợi chia tổng), kể cả khi đếm từ bảng tần số ⇒ NCD00163 (`NDB03708`; hai hành động `NDB03709`). (C#4)
  - bài nhiều ý vừa thống kê vừa xác suất: chủ đề của phần lớn các ý; ngang nhau ⇒ chủ đề của ý đầu, mức `vua`. (C#4)
  - Câu Đúng/Sai nhiều mệnh đề ⇒ chỉ gán chủ đề.

## NCD00163 — Xác suất
- Thuộc khi: phép thử ngẫu nhiên (rút thẻ, lấy bi, gieo xúc xắc / đồng xu, quay vòng quay, chọn ngẫu nhiên người / vật): mô tả không gian mẫu $\Omega$, đếm $n(\Omega)$, tính $P(E)=\dfrac{n(E)}{n(\Omega)}$ bằng liệt kê kết quả thuận lợi.
- Gồm cả: chọn ngẫu nhiên một phần tử từ một mẫu số liệu thống kê rồi tính xác suất bằng đếm (ý xác suất của bài thống kê) ⇒ `NDB03708` / `NDB03709`.
- Không thuộc:
  - ước lượng xác suất bằng tần số tương đối (phép thử lặp nhiều lần, "xác suất thực nghiệm") ⇒ NCD00162 `NDB03702`.
  - lập / đọc bảng, biểu đồ tần số ⇒ NCD00162; bài nhiều ý thống kê + xác suất ⇒ chủ đề của phần lớn các ý, ngang nhau ⇒ ý đầu, mức `vua` (sổ NCD00162 C#4).
  - Câu Đúng/Sai nhiều mệnh đề ⇒ chỉ gán chủ đề.

## NCD00165 — Các mô hình toán thực tế nâng cao
- Thuộc khi: bài LỜI VĂN thực tế (bán hàng, sản xuất, rào đất, hộp/bể, góc tường, thuê xe, trồng cây…) hỏi giá trị LỚN NHẤT / NHỎ NHẤT; khâu chính là tự đặt ẩn, LẬP biểu thức (một hoặc hai ẩn) từ tình huống rồi đánh giá (hoàn thành bình phương, xét hiệu $ax+\frac bx$, phân tích hiệu bậc ba, cộng bất đẳng thức điều kiện, xét giá trị nguyên).
- Không thuộc:
  - Biểu thức / điều kiện CHO SẴN bằng ký hiệu, không bối cảnh ("Tìm GTNN của $4x+\frac9x$", "Cho $x+2y\le8$, $2x+y\le7$, tìm GTLN $5x+4y$") ⇒ NCD00192 (`NDB01380`–`NDB01394`). Cùng cách đánh giá nhưng có lời văn thực tế ⇒ ở đây (đề xuất, C#1).
  - Thực tế KHÔNG hỏi cực trị, lập phương trình / hệ để tìm đại lượng (biết diện tích tìm kích thước, đổi kích thước đổi diện tích) ⇒ NCD00159 (`NDB04113`) · NCD00158 (`NDB00720`, `NDB00736`).
  - "Nhiều nhất / ít nhất bao nhiêu" giải bằng MỘT bất phương trình bậc nhất một ẩn (không có biểu thức mục tiêu để đánh giá) ⇒ NCD00159 `NDB00936` / `NDB00937`.
  - Tìm nghiệm nguyên (dương) của $ax+by=c$ trong bài thực tế mà không hỏi lớn nhất / nhỏ nhất ⇒ NCD00158 (gần nhất `NDB00701`, tối đa `vua`) (C#11).
  - Mô hình $y=ax^2$ (rơi tự do, cổng vòm): tính $a$ rồi tính đại lượng ⇒ NCD00161 `NDB03673`.

## NCD00192 — Các dạng bài toán nâng cao
- Thuộc khi: bất đẳng thức THUẦN ký hiệu — tìm GTLN / GTNN của biểu thức một hoặc hai biến cho sẵn (có thể kèm điều kiện), chứng minh bất đẳng thức (đa thức, phân thức, căn, giá trị tuyệt đối), so sánh hai biểu thức từ $a>b$. Lời giải dùng bình phương không âm, xét hiệu, Cô-si nhẩm điểm rơi, dồn biến, cộng bất đẳng thức, xét giá trị nguyên.
- Không thuộc:
  - Có lời văn thực tế (giá vé, rào đất, hộp, bể, thuê xe, dây, mảnh vườn…), phải tự đặt ẩn lập biểu thức rồi tìm lớn nhất / nhỏ nhất ⇒ NCD00165, kể cả khi cách đánh giá trùng dạng ở đây (đề xuất, C#1).
  - GTLN / GTNN, chứng minh $P>$ số, với $P$ là biểu thức chứa căn vừa RÚT GỌN (câu c bài rút gọn) ⇒ NCD00160 (`NDB01013`, `NDB00831`–`NDB00834`, `NDB00504`).
  - Cực trị / hệ thức của biểu thức hai nghiệm phương trình bậc hai có tham số (Viète) ⇒ NCD00161.
  - GIẢI bất phương trình (tìm tập nghiệm) ⇒ NCD00159 (`NDB00727`, `NDB00728`).
  - Tìm nghiệm nguyên của $ax+by=c$ mà không hỏi GTLN / GTNN ⇒ NCD00158 (gần nhất `NDB00701`, tối đa `vua`) (C#9).
