# Bản đồ mới K7 — ĐỀ XUẤT các chủ đề học kì II còn THIẾU (bản 2, 30/11/2026 — mục 2 và 3 ĐÃ GHI LÊN DB)

**Vai trò:** Claude chỉ ĐỀ XUẤT; Thùy / trưởng khối quyết cấu trúc (`spec-ban-do-toan.md` §0, §2.8). **ĐÃ GHI DB 30/11 (mục 2 và 3):** chủ đề NCD00286 (đa thức) · NCD00287 (xác suất) · 4 chuyên đề · 16 nhóm · 63 dạng (script `scripts/kho/bdm-k7-hk2-dung.mjs`, ids ở `kho-rules/dai/lo/toanmath/batch/k7-hk2-ban-do-ids.json`). Từ nay Thùy sửa trực tiếp trên ERP; file này chỉ là lịch sử đề xuất — DB mới là nguồn đúng. **Mục 4, 5, 6 (thống kê, tỉ lệ thức, Hình) CHƯA ghi — còn chờ Thùy quyết.**

**Thùy duyệt 30/11** mục 2 và mục 3 với 4 chỗ gộp: A1 nhóm 1 gộp "viết biểu thức theo lời" + "từ tình huống thực tế" · A2 nhóm 1 gộp "hệ số, bậc của đơn thức" + "cộng trừ đơn thức cùng bậc" · A2 nhóm 2 gộp "tìm tham số để đa thức có bậc cho trước" vào "Bài toán về bậc của đa thức" · A2 nhóm 6 gộp chia hết + chia có dư thành "Chia đa thức cho đa thức".

**Bản 2 (30/11) — tầng 4 (dạng bài) tách theo kỹ năng.** Mỗi dạng là MỘT kỹ năng nhận biết được, có mô tả riêng. Bản 1 (27/11, Thùy đánh giá "không đạt") gộp 28 dạng cho cả học kì; bản này: **Đa thức 46 dạng · Xác suất 17 dạng · Thống kê 6 dạng**. Phần **Tỉ lệ thức KHÔNG đề xuất lại** — Thùy đã tự dựng 30/11 (`NCD00273`, 27 dạng); mục 5 chỉ nhắc 2 dạng đang chờ quyết.

## 0. Nguồn và cách đọc

- **Đề thật:** toàn bộ câu Đại trong các tệp soạn K7 đã có trong repo (`kho-rules/dai/lo/toanmath/batch/B018 · B019 · B022 · B023 · B073 · B075 · B076 · B079 · B080`): đề thi giữa kì II, **đề thi cuối kì II (15 đề, bản 1 chưa có)**, đề cương giữa kì II và cuối kì II. Sau khi bỏ câu trùng đề: **400 câu đa thức · 134 câu xác suất** từ 53 đề, cộng 195 câu thống kê.
- **Cột "Trong đề thật"** đếm bằng MẪU CHỮ trên lời đề nên chỉ **gần đúng**; một bài tự luận nhiều ý được tính ở mọi dạng nó chứa (bài "thu gọn – sắp xếp – tìm bậc – tìm nghiệm" tính 4 lần). "vd" = mã tệp soạn + nhãn câu để mở xem. **◇** = có trong đề đã đọc nhưng máy chưa đếm được, hoặc rất ít câu.
- **SGK:** mục lục Toán 7 tập 2 KNTT (Ch VI bài 20–23 · Ch VII bài 24–28 · Ch VIII bài 29–30 · Ch IX bài 31–35 · Ch X bài 36–37). Máy này không có file SGK tập 2 nên tên bài ghi theo mục lục; nội dung dạng lấy từ đề.
- **Cách cắt (theo bản đồ Tỉ lệ thức Thùy dựng):** chuyên đề cơ bản đi theo thứ tự học; **bài nâng cao tách thành một chuyên đề riêng**, tên dạng gọi theo đặc điểm đề / cách giải.
- Luật bản đồ: mã gốc bất biến; dạng mới có **mô tả nhận biết** ngay lúc tạo; "nguồn bản đồ phải lấy từ đề thi thật".

## 1. Hiện trạng K7 (đọc DB 30/11)

| Chủ đề | Mã | Chuyên đề | Nhóm | Dạng |
|---|---|---|---|---|
| Số hữu tỉ | NCD00151 | 5 | 19 | 47 |
| Số thực | NCD00152 | 5 | 12 | 25 |
| Tỉ lệ thức (Thùy dựng 30/11) | NCD00273 | 3 | 10 | 27 |

**Chưa có chủ đề nào** cho Ch VII (biểu thức đại số, đa thức một biến) và Ch VIII (biến cố, xác suất). Thống kê (Ch V) chỉ có MỘT dạng `NDB01349` trong nhóm `NNB01648`, nằm nhờ ở chủ đề Số hữu tỉ. Hình Ch IX–X chưa có bài Hình–Học (câu đang về bài chờ `HH07000000`).

## 2. Chủ đề A (mới) — Biểu thức đại số và đa thức một biến (Ch VII, SGK bài 24–28) *(3 chuyên đề, 12 nhóm, 46 dạng)*

Thấy trong đề: đề cuối kì II nào cũng có **2–4 câu trắc nghiệm** (nhận biết, bậc, hệ số, nghiệm, biểu thức thực tế) + **một hoặc hai bài tự luận** (thu gọn – sắp xếp – bậc; cộng trừ; nhân chia; tìm nghiệm) + **bài 0,5 điểm cuối đề thường là đa thức nâng cao** (F(10).F(−3) ≥ 0; đa thức có ít nhất hai nghiệm; hệ số nguyên).

### CĐ A1 (mới) — Biểu thức đại số

**Nhóm 1 (mới) — Biểu thức đại số *(SGK bài 24)***

| # | Dạng đề xuất | Mô tả nhận biết | Trong đề thật (gần đúng) |
|---|---|---|---|
| 1 | Nhận biết biểu thức số, biểu thức đại số | Cho các biểu thức ⇒ chọn cái là biểu thức số / biểu thức đại số (có chữ đại diện cho số hay không). | 2 câu · 2 đề — vd B019-02 Câu 6; B023-09 Câu 4 |
| 2 | Viết biểu thức đại số | Dịch sang biểu thức: lời mô tả phép tính ("tổng của x và y", "tổng các bình phương của x và y", "nửa hiệu của a và b") hoặc tình huống thực tế (số tiền mua x kg cam, quãng đường đi x giờ, chu vi – diện tích hình có cạnh x, tuổi). Câu trắc nghiệm hoặc một ý ngắn. | 14 câu · 11 đề — vd B019-02 Câu 4; B019-04 Câu 1 |
| 3 | Tính giá trị của biểu thức đại số | Thay giá trị cho trước của biến (một hoặc hai biến) vào biểu thức rồi tính. Biểu thức chưa gọi là đa thức. | 7 câu · 5 đề — vd B019-13 Bài 1.1; B019-15 Câu 1 |
| 4 | Bài toán thực tế: lập biểu thức rồi tính | Bài tự luận 2 ý: (a) viết biểu thức / đa thức biểu thị số tiền, diện tích…; (b) thay số, so sánh với số tiền mang theo, trả lời câu hỏi thực tế. | 10 câu · 7 đề — vd B019-09 Bài 1; B019-12 Bài 3 |

### CĐ A2 (mới) — Đa thức một biến

**Nhóm 1 (mới) — Đơn thức một biến *(SGK bài 25)***

| # | Dạng đề xuất | Mô tả nhận biết | Trong đề thật (gần đúng) |
|---|---|---|---|
| 1 | Nhận biết đơn thức một biến | Cho các biểu thức ⇒ chọn / đếm đơn thức một biến (tích của một số với luỹ thừa của biến). Bẫy: có phép cộng, biến ở mẫu, hai biến. | 7 câu · 6 đề — vd B018-15 Câu 5; B019-04 Câu 6 |
| 2 | Hệ số, bậc của đơn thức và cộng trừ đơn thức cùng bậc | "Hệ số của đơn thức −5x⁴ là", "bậc của đơn thức…"; cộng trừ các đơn thức cùng bậc: −3x² − x²; 4x³ + 6x³ − 8x³ ⇒ cộng trừ hệ số, giữ nguyên phần biến. | 11 câu · 7 đề — vd B019-06 Câu 4; B019-08 Câu 2 |
| 3 | Nhân hai đơn thức | 7x²·3x; (−½x²)·4x³; luỹ thừa của một đơn thức rồi nhân ⇒ nhân hệ số, cộng số mũ. | 5 câu · 5 đề — vd B019-07 Câu 2; B019-15 Phần II Câu 2 |

**Nhóm 2 (mới) — Thu gọn, sắp xếp, bậc và hệ số của đa thức *(SGK bài 25)***

| # | Dạng đề xuất | Mô tả nhận biết | Trong đề thật (gần đúng) |
|---|---|---|---|
| 1 | Nhận biết đa thức một biến | Cho các biểu thức ⇒ chọn đa thức một biến (loại biểu thức có hai biến, có biến ở mẫu). | 4 câu · 4 đề — vd B019-01 Câu 5; B019-02 Câu 7 |
| 2 | Thu gọn đa thức | Cộng trừ các hạng tử cùng bậc của một đa thức viết lộn xộn. Thường là ý a của bài tự luận. | 68 câu · 27 đề — vd B018-14 Bài 3; B018-15 Bài 2 |
| 3 | Sắp xếp đa thức theo luỹ thừa của biến | Sắp xếp theo luỹ thừa giảm dần / tăng dần; trắc nghiệm chọn cách sắp xếp đúng. | 64 câu · 27 đề — vd B018-14 Bài 3; B018-15 Bài 3 |
| 4 | Bài toán về bậc của đa thức | Tìm bậc của đa thức — phải thu gọn trước (bẫy: hạng tử bậc cao nhất triệt tiêu); "đa thức nào có bậc 3"; tìm tham số để đa thức có bậc cho trước ("P(x) = 4x⁵ − 5x³ + 7x³ + 2ax⁵ có bậc 3 thì a bằng" ⇒ cho hệ số của hạng tử bậc cao bằng 0). | 54 câu · 27 đề — vd B018-14 Bài 3; B018-15 Bài 2 |
| 5 | Xác định hệ số cao nhất, hệ số tự do | Chỉ ra hệ số cao nhất, hệ số tự do (sau khi thu gọn); bẫy dấu âm, đa thức không có hạng tử tự do. | 56 câu · 25 đề — vd B018-14 Bài 3; B018-15 Bài 2 |
| 6 | Tính giá trị của đa thức tại một giá trị của biến | Tính P(−2), A(1) + B(−1), "giá trị của A(x) tại x = −2". | 28 câu · 14 đề — vd B018-14 Bài 3; B019-14 Bài 1 |

**Nhóm 3 (mới) — Nghiệm của đa thức một biến *(SGK bài 25)***

| # | Dạng đề xuất | Mô tả nhận biết | Trong đề thật (gần đúng) |
|---|---|---|---|
| 1 | Kiểm tra một số có là nghiệm của đa thức | Thay số vào đa thức xem có bằng 0: "số nào là nghiệm", "x = 2 có là nghiệm không", "chứng minh x = 2 là nghiệm", "x = 1 không là nghiệm của đa thức nào". | 19 câu · 15 đề — vd B018-15 Câu 6; B019-02 Bài 3 |
| 2 | Tìm nghiệm của đa thức bậc nhất | ax + b = 0 ⇒ x = −b/a; gồm cả đa thức thu gọn xong còn bậc nhất (M(x) = A(x) + B(x) = −2x + 7). | 12 câu · 7 đề — vd B018-15 Câu 6; B019-06 Câu 5 |
| 3 | Tìm nghiệm của đa thức dạng ax² + c | x² − 9; 2x² − 8 ⇒ x² = k ⇒ hai nghiệm đối nhau (hoặc vô nghiệm khi k < 0). Chỉ dùng căn bậc hai lớp 7, không hằng đẳng thức. | 8 câu · 6 đề — vd B019-03 Bài 2.3; B019-13 Bài 2b |
| 4 | Tìm nghiệm của đa thức đưa được về dạng tích | x² + 5x; x³ − 4x; x(x + 3) ⇒ đặt nhân tử chung, tích bằng 0 thì một thừa số bằng 0. | 20 câu · 10 đề — vd B019-01 Bài 2; B019-13 Bài 2c |
| 5 | Chứng minh đa thức không có nghiệm | x⁴ + 1; x² + 7; (x − 4)² + 2/5 ⇒ luỹ thừa chẵn không âm nên đa thức luôn dương. | 7 câu · 7 đề — vd B019-11 Câu 1; B023-02 Đề 4 Bài 1 |

**Nhóm 4 (mới) — Cộng, trừ đa thức một biến *(SGK bài 26)***

| # | Dạng đề xuất | Mô tả nhận biết | Trong đề thật (gần đúng) |
|---|---|---|---|
| 1 | Cộng hai đa thức một biến | Tính A(x) + B(x) (đặt tính dọc hoặc bỏ ngoặc). | 50 câu · 21 đề — vd B018-15 Bài 3; B019-01 Bài 2 |
| 2 | Trừ hai đa thức một biến | Tính A(x) − B(x); bẫy đổi dấu mọi hạng tử của đa thức trừ. | 54 câu · 22 đề — vd B018-15 Bài 3; B019-02 Bài 3 |
| 3 | Tìm đa thức chưa biết trong đẳng thức cộng, trừ | "Tìm B(x) biết A(x) + B(x) = …", "Q(x) − P(x) = …" ⇒ chuyển vế đa thức. | 13 câu · 8 đề — vd B019-08 Bài 1; B023-02 Bài 5 |

**Nhóm 5 (mới) — Nhân đa thức một biến *(SGK bài 27)***

| # | Dạng đề xuất | Mô tả nhận biết | Trong đề thật (gần đúng) |
|---|---|---|---|
| 1 | Nhân đơn thức với đa thức | 3x.(5x² − 2x − 1) ⇒ nhân đơn thức với từng hạng tử. | 17 câu · 7 đề — vd B019-08 Bài 2b; B019-14 Bài 2.1a |
| 2 | Nhân đa thức với đa thức | (x − 3).(2x + 5); (x − 1).(x² − 2x + 1); "tính N(x).M(x)". | 42 câu · 11 đề — vd B019-04 Bài 2b; B019-08 Bài 2b |
| 3 | Rút gọn biểu thức có phép nhân đa thức | (4x − 3)(2x + 1) − 8x²; 5 − 4x(x − 2) + 4x² ⇒ nhân ra rồi thu gọn. | 4 câu · 4 đề — vd B019-08 Bài 2b; B019-14 Bài 2.1b |
| 4 | Chứng tỏ giá trị biểu thức không phụ thuộc vào biến | Nhân ra, thu gọn còn một hằng số. | 2 câu · 2 đề — vd B023-04 Đề 2 Bài 2.2; B023-06 Bài 10 |
| 5 | Tìm x từ đẳng thức có phép nhân đa thức | (x + 1)(x + 3) − x(x + 2) = 7 ⇒ nhân ra, hạng tử bậc hai triệt tiêu, còn tìm x bậc nhất. | 12 câu · 3 đề — vd B021-05 Bài 5j; B022-07 Dạng 2 Bài 9a |

**Nhóm 6 (mới) — Chia đa thức một biến *(SGK bài 28)***

| # | Dạng đề xuất | Mô tả nhận biết | Trong đề thật (gần đúng) |
|---|---|---|---|
| 1 | Chia đơn thức cho đơn thức | (6x³) : (2x) ⇒ chia hệ số, trừ số mũ. | 1 câu · 1 đề — vd B019-15 Phần II Câu 1 |
| 2 | Chia đa thức cho đơn thức | (9x⁴ − 12x³ + 6x²) : (−3x²); (3x² − x) : x ⇒ chia từng hạng tử. | 7 câu · 6 đề — vd B019-08 Bài 2a; B019-10 Câu 4 |
| 3 | Chia đa thức cho đa thức | (2x³ + 9x² + 15x + 9) : (2x + 3) ⇒ đặt tính chia. Phép chia hết hoặc có dư: tìm thương và dư, "tìm đa thức dư trong phép chia P(x) : (2 − x)", viết A = B.Q + R. | 31 câu · 13 đề — vd B019-03 Bài 2.2; B019-04 Bài 2c |
| 4 | Rút gọn, tìm x với biểu thức có phép chia đa thức | A = (5x³ − 3x² − 10x + 6) : (5x − 3) − (2x² − x + 1): chia trước rồi thu gọn / tìm x. | 2 câu · 2 đề — vd B019-12 Bài 1; B019-14 Bài 2.2b |

**Nhóm 7 (mới) — Bài toán thực tế dùng đa thức**

| # | Dạng đề xuất | Mô tả nhận biết | Trong đề thật (gần đúng) |
|---|---|---|---|
| 1 | Lập đa thức biểu thị đại lượng rồi thu gọn, tính | Tiền mua 1 sách + 3 vở giá x; diện tích vườn chiều rộng x, chiều dài hơn 2 m ⇒ viết đa thức, thu gọn, thay số. | 5 câu · 4 đề — vd B019-13 Bài 3; B023-04 Đề 1 Bài 3.1 |
| 2 | Tìm kích thước bằng phép chia đa thức | Hình chữ nhật diện tích (4x² + 4x − 3), chiều rộng (2x − 1) ⇒ chiều dài = diện tích : chiều rộng. | 1 câu · 1 đề — vd B023-04 Đề 1 Bài 3.1 |

### CĐ A3 (mới) — Các bài toán nâng cao về đa thức một biến

**Nhóm 1 (mới) — Xác định hệ số của đa thức**

| # | Dạng đề xuất | Mô tả nhận biết | Trong đề thật (gần đúng) |
|---|---|---|---|
| 1 | Tìm hệ số khi biết giá trị của đa thức tại một số điểm | f(x) = ax² + bx + c, biết f(0) = 2; f(1) = 7; f(−2) = −14 ⇒ thay vào được các đẳng thức của a, b, c. | 5 câu · 4 đề — vd B019-10 Bài 5; B023-02 Bài 44 |
| 2 | Tìm hệ số khi biết nghiệm của đa thức | "f(x) = x² + ax + b + 1 nhận 0 và −2 làm nghiệm"; "H(x) nhận 1 và −1 là nghiệm thì a, c đối nhau". | 2 câu · 2 đề — vd B018-14 Bài 5; B023-06 Bài 17 |
| 3 | Tìm hệ số để hai đa thức bằng nhau | Xác định a, b, c để f(x) = g(x) với mọi x ⇒ hai đa thức bằng nhau khi hệ số cùng bậc bằng nhau. | 1 câu · 1 đề — vd B023-02 Bài 46 |
| 4 | Tìm hệ số để chia hết hoặc có số dư cho trước | "Xác định a, b để x³ + ax + b chia hết cho x − 2 và chia x + 1 dư −9" ⇒ đặt tính chia, cho dư bằng giá trị yêu cầu. | 9 câu · 4 đề — vd B019-10 Bài 5; B023-02 Bài 8 |

**Nhóm 2 (mới) — Giá trị của đa thức**

| # | Dạng đề xuất | Mô tả nhận biết | Trong đề thật (gần đúng) |
|---|---|---|---|
| 1 | Tính giá trị đa thức có hệ số theo quy luật | f(x) = x⁸ − 101x⁷ + 101x⁶ − … + 125, tính f(100) ⇒ viết 101 = x + 1; hoặc tích (x² − 1)(x² − 2)… có một thừa số bằng 0. | 2 câu · 2 đề — vd B018-15 Bài 5; B023-06 Bài 18 |
| 2 | Chứng minh tích hai giá trị không âm (không dương) từ quan hệ hệ số | F(x) = ax² + bx + c, biết 7a + b = 0 ⇒ F(10) = F(−3) nên F(10).F(−3) ≥ 0; biến thể A(2).A(−2) ≤ 0. | 6 câu · 6 đề — vd B019-01 Bài 5; B019-03 Bài 2.4 |
| 3 | Tính hệ số tự do, tổng các hệ số của đa thức | Tổng các hệ số = f(1); tổng hệ số bậc chẵn = [f(1) + f(−1)] : 2; hệ số tự do = f(0). | 1 câu · 1 đề — vd B023-02 Bài 43 |
| 4 | Chứng minh đa thức luôn dương (luôn âm) với mọi x | "Chứng minh Q(x) − x luôn dương với mọi x" ⇒ viết thành tổng luỹ thừa chẵn cộng số dương. | 3 câu · 2 đề — vd B023-02 Đề 2 Bài 1; B023-03 Đề 2 Bài 1 |

**Nhóm 3 (mới) — Đa thức thoả mãn một hệ thức**

| # | Dạng đề xuất | Mô tả nhận biết | Trong đề thật (gần đúng) |
|---|---|---|---|
| 1 | Chứng minh đa thức có ít nhất k nghiệm | x.f(x + 1) = (x + 2).f(x) với mọi x ⇒ thay x = 0, x = −2 để ra f(0) = 0, f(−1) = 0. | 3 câu · 3 đề — vd B019-15 Bài 5; B023-02 Bài 42 |
| 2 | Xác định đa thức từ hệ thức cho trước | Tìm f(x) bậc hai biết f(x) − f(x − 1) = x; P(0) = −2 và 4P(x) − P(2x − 1) = 6x − 6. | 3 câu · 2 đề — vd B023-02 Bài 47; B023-02 Đề 4 Bài 5 |

**Nhóm 4 (mới) — Đa thức và tính chia hết**

| # | Dạng đề xuất | Mô tả nhận biết | Trong đề thật (gần đúng) |
|---|---|---|---|
| 1 | Chứng minh giá trị đa thức nguyên / chia hết với mọi x nguyên | f(−1), f(0), f(1) chia hết cho 3 (hoặc nguyên) ⇒ suy ra c, a + b, a − b rồi suy ra với mọi x nguyên. | 4 câu · 2 đề — vd B023-02 Bài 40; B023-02 Bài 41 |
| 2 | Đa thức hệ số nguyên: P(a) − P(b) chia hết cho a − b | "Không thể đồng thời F(7) = 73 và F(3) = 58"; "P(0) = P(1) = 2, chứng minh P(7) không là số chính phương". | 3 câu · 1 đề — vd B023-02 Bài 48; B023-02 Bài 49 |
| 3 | Tìm số nguyên để giá trị đa thức này chia hết cho giá trị đa thức kia | "Tìm x nguyên để M(x) chia hết cho N(x)" ⇒ chia có dư, đưa về "dư chia hết cho N(x)". | 2 câu · 2 đề — vd B019-15 Bài 3; B023-04 Đề 2 Bài 5 |
| 4 | Tìm đa thức dư của đa thức bậc rất cao | f(x) = x²⁰²⁶ + x²⁰²⁵ + … + 1 chia cho x² − 1 ⇒ gọi dư ax + b, thay x = 1, x = −1. | 1 câu · 1 đề — vd B023-03 Đề 7 Bài 5 |


> **Ghi chú (A):** Thùy giữ tách các dạng của nhóm 2 và giữ đủ 14 dạng nâng cao (30/11). Bài tự luận nhiều ý ("thu gọn – sắp xếp – bậc – nghiệm") khi phân dạng theo luật `spec-giai-bai.md` §A3: gán theo ý trọng tâm; các ý rải ≥ 2 dạng khác hẳn thì chọn một dạng (dạng sau thắng) ở mức "vừa" ⇒ về hàng chờ duyệt.

## 3. Chủ đề B (mới) — Biến cố và xác suất của biến cố (Ch VIII, SGK bài 29–30) *(1 chuyên đề, 4 nhóm, 17 dạng)*

Thấy trong đề: gần như mọi đề giữa kì II và cuối kì II đều có **2–3 câu trắc nghiệm + một bài tự luận 1 điểm**; rút thẻ / chọn số gặp nhiều nhất, rồi xúc xắc, rồi bi – bóng – học sinh.

### CĐ B1 (mới) — Biến cố và xác suất của biến cố

**Nhóm 1 (mới) — Kết quả có thể và kết quả thuận lợi *(SGK bài 29)***

| # | Dạng đề xuất | Mô tả nhận biết | Trong đề thật (gần đúng) |
|---|---|---|---|
| 1 | Liệt kê các kết quả có thể xảy ra | "Viết tập hợp A gồm các kết quả có thể xảy ra" khi rút thẻ, gieo xúc xắc, lấy bóng theo màu. | 18 câu · 14 đề — vd B018-14 Bài 1; B075-01 Câu 4 |
| 2 | Đếm số kết quả có thể xảy ra | "Có thể xảy ra mấy kết quả", "số phần tử của tập hợp các kết quả có thể" (viết số tự nhiên hai chữ số lớn hơn 40…). | 9 câu · 9 đề — vd B018-14 Câu 3; B019-01 Câu 4 |
| 3 | Nêu các kết quả thuận lợi cho biến cố | "Những kết quả thuận lợi cho biến cố: số chấm là số nguyên tố", viết tập hợp kết quả thuận lợi. | 18 câu · 11 đề — vd B019-02 Bài 1a; B019-02 Bài 1b |
| 4 | Đếm số kết quả thuận lợi cho biến cố | "Có bao nhiêu kết quả thuận lợi cho biến cố số viết ra chia hết cho 3". | 5 câu · 5 đề — vd B018-14 Câu 3; B019-13 Câu 3 |

**Nhóm 2 (mới) — Biến cố chắc chắn, không thể, ngẫu nhiên *(SGK bài 29)***

| # | Dạng đề xuất | Mô tả nhận biết | Trong đề thật (gần đúng) |
|---|---|---|---|
| 1 | Phân loại biến cố trong trò chơi một lần thực hiện | Gieo một xúc xắc, rút một thẻ, chọn một số ⇒ biến cố nào chắc chắn / không thể / ngẫu nhiên. | 8 câu · 6 đề — vd B019-01 Câu 2; B019-08 Câu 8 |
| 2 | Phân loại biến cố trong tình huống đời sống | "Ngày mai có mưa ở tỉnh…", "Mặt Trời quay quanh Trái Đất", "nước đun đến 100 độ sẽ sôi". | 3 câu · 3 đề — vd B019-04 Câu 8; B019-14 Câu 5 |
| 3 | Phân loại biến cố khi thực hiện hai lần hoặc chọn hai đối tượng | Gieo hai xúc xắc / tung đồng xu ba lần / rút mỗi hộp một thẻ ⇒ "tổng số chấm không quá 12" là biến cố gì. | 6 câu · 4 đề — vd B019-04 Câu 7; B019-15 Câu 2 |

**Nhóm 3 (mới) — Tính xác suất của biến cố, một lần thực hiện *(SGK bài 30)***

| # | Dạng đề xuất | Mô tả nhận biết | Trong đề thật (gần đúng) |
|---|---|---|---|
| 1 | Xác suất của biến cố chắc chắn, biến cố không thể | Biến cố luôn xảy ra ⇒ 1; không bao giờ xảy ra ⇒ 0 ("số chấm không vượt quá 6", "chọn được số chia hết cho 9" trong 5; 12; 28; 35). | 2 câu · 2 đề — vd B019-01 Câu 3; B023-04 Đề 3 Bài 1.2 |
| 2 | Tính xác suất khi gieo một xúc xắc, tung một đồng xu | Số chấm là số lẻ / nguyên tố / ước của 5 / chia 3 dư 1 ⇒ số mặt thuận lợi chia 6; đồng xu ⇒ 1/2. | 36 câu · 17 đề — vd B018-14 Câu 4; B019-02 Bài 1a |
| 3 | Tính xác suất khi rút thẻ, chọn số | Hộp thẻ đánh số 1…n, chọn một số trong tập hợp ⇒ đếm số thoả tính chất số học (chia hết, nguyên tố, ước, bội, chính phương). **Gặp nhiều nhất.** | 19 câu · 13 đề — vd B018-14 Bài 1; B019-01 Câu 3 |
| 4 | Tính xác suất khi lấy một vật, chọn một người theo nhóm | Hộp có 3 bi đỏ, 6 bi xanh; nhóm 4 nam 2 nữ; học sinh ba khối ⇒ số lượng của loại cần tìm chia tổng số. | 9 câu · 8 đề — vd B019-03 Bài 5; B019-08 Bài 3.2 |
| 5 | Tính xác suất từ bảng thống kê, biểu đồ | Cho bảng / biểu đồ số lượng ⇒ chọn ngẫu nhiên một đối tượng, tính xác suất. | 1 câu · 1 đề — vd B076-09 Câu 7 |
| 6 | Tính xác suất với tập số lớn, phải đếm bằng quy luật | "Viết ngẫu nhiên một số tự nhiên không vượt quá 2025, tính xác suất số đó chia hết cho cả 12; 15 và 36" ⇒ đếm bội chung. | 1 câu · 1 đề — vd B019-11 Câu 2.2 |
| 7 | Tính xác suất còn lại khi biết các xác suất khác | "Xác suất thắng 65 %, thua 30 % ⇒ xác suất hoà" (tổng xác suất các kết quả bằng 1). | 1 câu · 1 đề — vd B023-04 Đề 2 Bài 1.2 |

**Nhóm 4 (mới) — Xác suất khi thực hiện hai lần hoặc chọn hai đối tượng (nâng cao)**

| # | Dạng đề xuất | Mô tả nhận biết | Trong đề thật (gần đúng) |
|---|---|---|---|
| 1 | Gieo hai xúc xắc (hoặc gieo hai lần): tổng, tích, hiệu số chấm | "Bình và Minh mỗi người gieo một xúc xắc, xác suất số chấm hơn nhau đúng 3"; "tổng hai lần gieo bằng 11" ⇒ liệt kê 36 cặp. | 7 câu · 4 đề — vd B075-04 Bài 5.1; B075-05 Bài 2.2 |
| 2 | Rút, chọn đồng thời hai đối tượng | "Lấy đồng thời hai thanh gỗ đánh số 1…6", "rút hai thẻ", "chọn hai bạn trong 4 nữ 3 nam" ⇒ liệt kê các cặp không kể thứ tự. | 3 câu · 2 đề — vd B076-02 Bài 4; B079-02 Bài 5a |
| 3 | Xác suất thực nghiệm từ số lần thử | "Gieo 10 lần, mặt 4 chấm xuất hiện 3 lần ⇒ 3/10". Kiến thức lớp 6 (lặp lại ở lớp 8), đề lớp 7 vẫn hỏi. | 1 câu · 1 đề — vd B019-07 Câu 5 |


> **Ghi chú (B):** Thùy duyệt nguyên 17 dạng (30/11).

## 4. Thống kê (Ch V tập 1) — tách dạng *(đề xuất: 1 chủ đề riêng, 1 chuyên đề, 2 nhóm, 6 dạng)*

Hiện cả chương là một dạng `NDB01349`. Đề xuất làm giống K8 (chủ đề *Dữ liệu và biểu đồ* đã duyệt 30/11):

| # | Dạng đề xuất | Mô tả nhận biết | Trong đề thật (gần đúng) |
|---|---|---|---|
| 1 | Phân loại dữ liệu | Dữ liệu là số liệu hay không là số liệu; không là số có sắp thứ tự được hay không. | 20 câu · 15 đề |
| 2 | Nhận xét tính đại diện, tính hợp lí của dữ liệu | Cách thu thập có đại diện không; số liệu nào không hợp lí. | 7 câu · 7 đề |
| 3 | Chọn loại biểu đồ phù hợp | Mục đích biểu diễn (tỉ lệ %, thay đổi theo thời gian) ⇒ quạt tròn hay đoạn thẳng. | 1 câu · 1 đề |
| 4 | Đọc biểu đồ và tính toán số liệu — **giữ mã NDB01349** | Cho biểu đồ bất kì loại (quạt tròn, đoạn thẳng, cột) ⇒ đọc giá trị rồi tính: lớn nhất / nhỏ nhất, tổng, tỉ số phần trăm, số lượng thật từ %, mức tăng giảm. (Giống K8 đã duyệt 30/11; nếu Thùy muốn tách quạt tròn / đoạn thẳng thì thêm dòng.) | 143 câu · 41 đề |
| 5 | Lập bảng thống kê | Từ biểu đồ hoặc dãy dữ liệu ⇒ lập bảng số liệu. | 39 câu · 25 đề |
| 6 | Vẽ biểu đồ từ bảng số liệu | Cho bảng ⇒ vẽ biểu đồ đoạn thẳng / hoàn thiện biểu đồ quạt tròn. | 24 câu · 9 đề |

> **Hỏi Thùy (thống kê):** tạo **chủ đề riêng "Thu thập và biểu diễn dữ liệu"** cho K7 rồi chuyển nhóm `NNB01648` sang (đổi cha, mã không đổi, câu đi theo), hay để nguyên ở chủ đề Số hữu tỉ và chỉ thêm 5 dạng mới vào nhóm cũ?

## 5. Tỉ lệ thức (`NCD00273`) — không đề xuất lại, chỉ nhắc việc chờ

- Hai dạng còn thiếu, chờ Thùy quyết thêm hay không: **"Đổi tỉ số của các số hữu tỉ về tỉ số của các số nguyên"** (SGK 6.1, BTTL, và có trong đề) · **"Tính giá trị biểu thức từ dãy tỉ số bằng nhau"** (~8 bài giáo trình).
- Trong các tệp soạn còn khoảng 350 câu tỉ lệ thức chưa mang dạng (mới gán 50 câu). Sau khi chốt bản này em phân tiếp theo 27 dạng Thùy đã dựng, câu không khớp dạng nào thì gom lại báo.

## 6. Hình Ch IX–X — ngoài khuôn "dạng–câu"

Câu Hình trong đề học kì II đã soạn: **486 câu**, phần lớn chưa có bài đích. Đếm theo kiến thức (một câu có thể tính ở nhiều dòng):

| Kiến thức (SGK Ch IX–X) | Câu trong đề thật |
|---|---|
| Quan hệ giữa góc và cạnh đối diện trong tam giác | 41 |
| Đường vuông góc và đường xiên | 43 |
| Bất đẳng thức tam giác | 46 |
| Ba đường trung tuyến – trọng tâm | 108 |
| Ba đường phân giác – điểm cách đều ba cạnh | 19 |
| Ba đường trung trực – điểm cách đều ba đỉnh | 16 |
| Ba đường cao – trực tâm | 73 |
| Hình hộp chữ nhật, hình lập phương, lăng trụ đứng | 64 |

> **Hỏi Thùy (Hình):** tạo 8 bài Hình–Học theo 8 dòng trên, hay làm như K9 — một bài chờ "Hình học học kì II — chờ vào kho hình" rồi Thùy dựng sau?

## 7. Cần Thùy quyết (theo thứ tự)

1. **Mục 2 và mục 3: Thùy đã duyệt 30/11** (4 chỗ gộp ghi ở đầu trang).
2. **Thống kê (mục 4):** chủ đề riêng hay giữ chỗ cũ.
3. **Hình (mục 6):** 8 bài hay một bài chờ.
4. **Tỉ lệ thức (mục 5):** thêm 2 dạng hay không.
5. Sau khi chốt: dựng lên DB bằng script (chạy thử ROLLBACK trước, `--ghi` khi Thùy nói) ⇒ điền lý thuyết + ví dụ từ đề ⇒ phân dạng lại các câu `dang=—` trong tệp soạn ⇒ ghi kho. **Chưa làm gì ở DB.**

## 8. Số lượng

| Chủ đề | Chuyên đề (mới) | Nhóm (mới) | Dạng đề xuất |
|---|---|---|---|
| A. Biểu thức đại số – đa thức một biến | 3 | 12 | **46** |
| B. Biến cố – xác suất | 1 | 4 | **17** |
| Thống kê | 1 (hoặc 0) | 2 (hoặc 0) | **6** (1 dạng giữ mã cũ) |
| **Cộng** | | | **69 dạng** |
