# Bản đồ mới K8 — ĐỀ XUẤT các chủ đề học kì II còn THIẾU (bản 2, 30/11/2026 — ĐÃ GHI LÊN DB)

**Vai trò:** Claude chỉ ĐỀ XUẤT; Thùy / trưởng khối quyết cấu trúc (`spec-ban-do-toan.md` §0, §2.8). **ĐÃ GHI DB 30/11:** 5 chủ đề NCD00279–NCD00283 · 6 chuyên đề · 15 nhóm · 82 dạng (script `scripts/kho/bdm-k8-hk2-dung.mjs`, ids ở `kho-rules/dai/lo/toanmath/batch/k8-hk2-ban-do-ids.json`). Từ nay Thùy sửa trực tiếp trên ERP/DB; file này chỉ là lịch sử đề xuất — DB mới là nguồn đúng. Hình K8 chờ dùng `HH08000000`. **Việc kế:** phân lại nhãn `THIẾU DẠNG`: ĐÃ XONG 30/11 trong tệp soạn cho 1.390 câu (trừ B066; chưa vào DB — xem `ban-do-moi-k8-ghi-chu.md` mục J) · lý thuyết + ví dụ: đã ghi DB Phân thức (30/11) và Phương trình + hàm số bậc nhất (01/12) — mục I; Xác suất ghi DB 02/12 (mục I.3); Hình chóp ghi DB 05/12 (mục I.4); Dữ liệu đã soạn đề xuất 05/12 (mục I.5, chưa ghi DB) · ghi câu + ảnh vào kho CHỈ khi Thùy cho phép · hoàn tất 10 đề cương đang dừng do hết hạn mức tuần (B015-06, B016-05/08, B070-09, B071-03/05/07, B072-05/06/07).

**Bản 2 (30/11) — sửa theo ý Thùy: tầng 4 (dạng bài) KHÔNG GỘP.** Mỗi dạng là MỘT kỹ năng nhận biết được, có mô tả riêng. Bản 1 (27/11) gộp 34 dạng; bản này tách thành **82 dạng** (mục 10 có bảng đối chiếu tên cũ → tên mới để các câu đã gán nhãn cũ phân lại).

## 0. Nguồn và cách đọc

- **SGK:** Toán 8 tập 2 Kết nối tri thức. Bản 1 chỉ có bản scan xấu (142 trang). **Bản 2 Thùy gửi thêm bản đẹp** (`Downloads\SGK Toán 8, tập hai-mau.pdf`, 73 trang): **vẫn là ảnh, không có lớp chữ** (máy không OCR được) và **chỉ chứa trang sách 1–70** (bìa, mục lục, Ch VI, Ch VII, Ch VIII đến hết bài 32 phần ví dụ 4; trang 73 là bìa sau) — **THIẾU Ch IX, Ch X** (tam giác đồng dạng, hình chóp). Mục lục: Ch VI bài 21–24 · Ch VII bài 25–29 · Ch VIII bài 30–32 · Ch IX bài 33–37 · Ch X bài 38–39. **Đã xem bằng mắt:** trang mở đầu bài 21, 22, 23, 26 và phần "2 Hai phân thức bằng nhau / 3 Điều kiện xác định và giá trị của phân thức" (trang 6); bài 21 có **3 mục riêng** (khái niệm phân thức · hai phân thức bằng nhau · điều kiện xác định và giá trị) — ủng hộ việc tách dạng ở §3; bài 22 nêu riêng "rút gọn" và "quy đồng"; bài 23 nêu riêng tính chất giao hoán, kết hợp, quy tắc dấu ngoặc; bài 26 mở đầu bằng toán **chuyển động đuổi kịp**. **Chưa đọc hết từng bài.** Dạng lấy theo tên bài + ma trận / bảng đặc tả trong đề + câu hỏi thật.
- **Đề thật:** **GKII** 33 đề + **CKII** 19 đề Toán 8 Hà Nội (2024–25, 2025–26) ở `Downloads\GKII`, `Downloads\CKII`, **cộng 33 đề cương HK2** (giữa / cuối kì) đã soạn xong phần lớn ở `batch/B015…B072`. Số đếm trong bản 1 chỉ là cận dưới (nhiều đề là scan).
- **Cấu trúc CKII điển hình:** TN 8 câu (PT bậc nhất, xác suất, đồng dạng phối cảnh, hình chóp) · **Bài 1 biểu thức phân thức** (tính giá trị · chứng minh B = … · rút gọn P = A·B · tìm x để P = k / x nguyên / GTNN) · **Bài 2 giải PT + hàm số bậc nhất** · **Bài 3 lập PT** · **Bài 4 hình chóp + tam giác đồng dạng** · **Bài 5 vận dụng cao**.
- **Kho:** K8 chỉ có bản đồ Đại Ch I–III (3 chủ đề, 24 nhóm, ~55 dạng).
- Ký hiệu nguồn: **[SGK]** = tên bài trong mục lục SGK (chưa đọc nội dung) · **[Đề]** = thấy trong đề thi / đề cương thật · **[◇]** = tách ra từ một dạng cũ, **chưa đếm được trong mẫu** — Thùy cân nhắc giữ hay bỏ.
- Luật bản đồ: mã gốc bất biến; dạng mới phải có **mô tả nhận biết** ngay lúc tạo; "nguồn bản đồ phải lấy từ đề thi thật" (K12 05/11).

## 1. Hiện trạng K8 (đo 27/11, `bdm-ly-thuyet.mjs 8`)

Đã có (nhánh Đại): CĐ 1 **Đơn thức – đa thức** (Ch I), CĐ 2 **Hằng đẳng thức** (Ch II), CĐ 3 **Phân tích đa thức thành nhân tử** (Ch II–III). Hình K8 đã có bài HH00058–66, HH00111 (tứ giác), HH00142 Thalès, HH00143 đường trung bình, HH00144 phân giác.

**Chưa có chủ đề nào** cho: dữ liệu và biểu đồ (Ch V) · phân thức đại số (Ch VI) · phương trình bậc nhất / lập phương trình / hàm số bậc nhất (Ch VII) · xác suất (Ch VIII) · hình chóp (Ch X). Tam giác đồng dạng + Pythagore (Ch IX) là Hình.

Việc cũ còn treo (HK1): đề xuất dạng thiếu Ch I–III của 20/10 (`ban-do-moi-k8-de-xuat-dang-thieu.md`, 17 dạng D1–D17 chưa được chốt).

## 2. Chủ đề 4 — Dữ liệu và biểu đồ (Ch V tập 1) *(1 chuyên đề, 2 nhóm, 6 dạng)*

Thấy trong đề: thống kê / biểu đồ có trong ≥ 13 / 33 đề GKII và ≥ 6 / 19 đề CKII; hình quạt ≥ 9 đề GKII, biểu đồ tranh ≥ 6, cột kép ≥ 4, đoạn thẳng ≥ 3, "số liệu không hợp lí" ≥ 8.

**CĐ 4.1 (mới) Thu thập, phân loại, biểu diễn và phân tích dữ liệu**

**Nhóm 1 (mới) — Phân loại dữ liệu và chọn cách biểu diễn**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Phân loại dữ liệu | Cho dãy dữ liệu / bảng ⇒ nói dữ liệu là định tính hay định lượng (rời rạc hay liên tục). | Đề ("Cho các dãy dữ liệu sau") |
| 2 | Nhận biết số liệu không hợp lí | Cho dãy số liệu (chiều cao, điểm, tuổi…) ⇒ chỉ ra giá trị âm, vô lí, không đúng thực tế. | Đề (chiều cao "−150") |
| 3 | Chọn biểu đồ phù hợp | Cho mục đích (so sánh các đại lượng, thể hiện tỉ lệ %, theo dõi thay đổi theo thời gian) ⇒ chọn cột / cột kép / tranh / quạt / đoạn thẳng. | Đề ("bạn Hiếu muốn lập biểu đồ tỉ lệ %…", "biểu đồ nào phù hợp nhất") |

**Nhóm 2 (mới) — Đọc biểu đồ, tính toán số liệu, lập bảng và vẽ biểu đồ** *(Thùy gộp nhóm 2 + 3 cũ, 30/11)*

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Đọc biểu đồ và tính toán số liệu | Cho biểu đồ **bất kì loại** (cột, cột kép, tranh, đoạn thẳng, hình quạt tròn) hoặc bảng số liệu ⇒ đọc giá trị rồi tính: so sánh, tìm lớn nhất / nhỏ nhất, tổng, hiệu, tỉ số phần trăm, mức tăng giảm theo %, số lượng thật từ phần trăm. (Muốn tính phải đọc nên em gộp; tách lại nếu Thùy muốn.) | Đề (kim ngạch xuất khẩu; vé bán theo ngày; biểu đồ tranh học lực; xếp loại lớp 8A; thị trường cà phê; "tổng số học sinh đạt từ 7 điểm trở lên"; "tính tỉ số phần trăm … so với …") |
| 2 | Lập bảng thống kê | Từ biểu đồ hoặc dãy dữ liệu ⇒ lập bảng số liệu. | Đề ("lập bảng số liệu") |
| 3 | Vẽ biểu đồ từ bảng số liệu | Cho bảng ⇒ vẽ biểu đồ cột (hoặc loại khác đề yêu cầu). | Đề (B015-05 "vẽ biểu đồ cột") |

## 3. Chủ đề 5 — Phân thức đại số (Ch VI, bài 21–24) *(1 chuyên đề, 3 nhóm, 16 dạng)*

Thấy trong đề: gần như **mọi đề CKII đọc được đều có "Bài 1: cho biểu thức A, B …"**; GKII ít hơn (trắc nghiệm ĐKXĐ, rút gọn).

**CĐ 5.1 (mới) Phân thức đại số**

**Nhóm 1 (mới) — Khái niệm, tính chất cơ bản (bài 21, 22)**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Nhận biết phân thức | Chọn biểu thức là phân thức (tử, mẫu là đa thức, mẫu khác đa thức 0). | Đề ("… là phân thức") |
| 2 | Tìm điều kiện xác định của phân thức | Mẫu ≠ 0 ⇒ tìm x; kể cả mẫu là tích, mẫu dùng hằng đẳng thức. | Đề ("Điều kiện xác định của phân thức…") |
| 3 | Tính giá trị phân thức tại giá trị cho trước | Thay x vào, đối chiếu ĐKXĐ trước khi kết luận. | Đề ("Tính giá trị của biểu thức A tại x = 0") |
| 4 | Hai phân thức bằng nhau | Kiểm tra A/B = C/D bằng A·D = B·C. | [SGK 21] |
| 5 | Tính chất cơ bản của phân thức | Nhân / chia cả tử và mẫu cho cùng đa thức; đổi dấu; điền đa thức thích hợp. | [SGK 22] |
| 6 | Rút gọn phân thức | Phân tích tử và mẫu thành nhân tử rồi rút nhân tử chung. | Đề ("Rút gọn phân thức (3−x)²/…") |
| 7 | Quy đồng mẫu thức nhiều phân thức | Tìm mẫu thức chung, nhân tử phụ, quy đồng. | [SGK 22] |

**Nhóm 2 (mới) — Bốn phép tính phân thức (bài 23, 24)**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Cộng, trừ phân thức | Cùng mẫu (giữ mẫu, cộng / trừ tử) hoặc khác mẫu (quy đồng rồi cộng / trừ); rút gọn kết quả. | [SGK 23] · Đề |
| 2 | Nhân hai phân thức | Nhân tử với tử, mẫu với mẫu, rút gọn. | [SGK 24] · Đề |
| 3 | Chia hai phân thức | Chia = nhân với phân thức nghịch đảo. | [SGK 24] · Đề |

**Nhóm 3 (mới) — Biểu thức phân thức và bài toán liên quan**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Rút gọn biểu thức phân thức | Biểu thức nhiều phép tính (có ngoặc) ⇒ rút gọn tới dạng tối giản. Gồm cả "chứng minh B = (x+3)/(x−3)" (rút gọn tới kết quả cho sẵn) và "tính P = A·B" (lập tích / thương của hai biểu thức rồi rút gọn). **Dạng gặp nhiều nhất ở CKII.** | Đề |
| 2 | Tìm x để biểu thức bằng giá trị cho trước | "Cho Q = A·B, tìm x để Q = 2/3": lập đẳng thức, giải, đối chiếu ĐKXĐ. | Đề |
| 3 | Tìm x nguyên để biểu thức nhận giá trị nguyên | "tìm x nguyên lớn nhất để P là số nguyên âm": tách phần nguyên, tìm ước. | Đề |
| 4 | Tìm giá trị lớn nhất, nhỏ nhất của biểu thức phân thức | "tìm giá trị nhỏ nhất của N": đưa về bình phương cộng hằng số. | Đề |
| 5 | Tính giá trị biểu thức phân thức khi biết điều kiện cho trước | Cho điều kiện giữa các biến (abc = 2024, x + y = …) ⇒ tính giá trị biểu thức hai / ba biến. | Đề (đề cương: Đề luyện 2, 4 Bài 5) |
| 6 | Bài toán thực tế viết phân thức theo x | Lập phân thức: thời gian = quãng đường / vận tốc, năng suất…; tính giá trị hoặc tổng. | Đề (ô tô đi từ A đến B) |

## 4. Chủ đề 6 — Phương trình bậc nhất và hàm số bậc nhất (Ch VII, bài 25–29)

Tách **2 chuyên đề**.

### CĐ 6.1 (mới) Phương trình bậc nhất một ẩn (bài 25, 26) *(2 nhóm, 18 dạng)*

Thấy trong đề: **giải phương trình ≥ 10 / 19 đề CKII, lập phương trình ≥ 7 / 19** (GKII: ≥ 5 và ≥ 2).

**Nhóm 1 (mới) — Giải phương trình bậc nhất một ẩn**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Nhận biết phương trình bậc nhất một ẩn | Chọn PT dạng ax + b = 0 (a ≠ 0). | Đề ("… là phương trình bậc nhất một ẩn") |
| 2 | Kiểm tra một số có là nghiệm của phương trình | Thay số vào hai vế, so sánh. | Đề ("x = 3 là nghiệm của phương trình") |
| 3 | Giải phương trình ax + b = 0 | Chuyển vế, chia hai vế cho hệ số. | Đề ("2x − 5 = 0") |
| 4 | Giải phương trình có ngoặc, đưa được về bậc nhất | Mở ngoặc, chuyển vế, thu gọn (kể cả x² hai vế triệt tiêu: x² + 3x − 8 = x(x+1)). | Đề |
| 5 | Giải phương trình có mẫu số, đưa được về bậc nhất | Quy đồng khử mẫu số, thu gọn, giải. | Đề |
| 6 | Tìm tham số để phương trình nhận nghiệm cho trước | Tìm m để 2x − m = x + 1 có nghiệm x = −2. | Đề |
| 7 | Giải và biện luận phương trình chứa tham số | Giải theo m; tìm m để PT vô nghiệm / vô số nghiệm / có nghiệm duy nhất. | Đề (đề cương: Nâng cao 1a, 1b) |

**Nhóm 2 (mới) — Giải bài toán bằng cách lập phương trình**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Toán chuyển động: đi – nghỉ – về | Một người đi, nghỉ giữa đường, về (hoặc đổi vận tốc) ⇒ tổng thời gian cho trước. **Gặp nhiều nhất ở CKII.** | Đề ("đi xe máy từ A đến B 40 km/h, nghỉ 30 phút, về 50 km/h…") |
| 2 | Toán chuyển động: gặp nhau, đuổi kịp | Hai chuyển động cùng / ngược chiều, gặp nhau hoặc đuổi kịp. | Đề |
| 3 | Toán chuyển động: xuôi dòng, ngược dòng | Vận tốc ca nô ± vận tốc dòng nước. | Đề |
| 4 | Toán năng suất, kế hoạch và thực tế | Số sản phẩm theo ngày, làm vượt / thiếu so với kế hoạch. | [SGK 26] · Đề |
| 5 | Toán làm chung, làm riêng | Công việc làm chung hai người / hai vòi. | [SGK 26] · Đề |
| 6 | Toán số học (chữ số, số tự nhiên) | Tìm số, tổng hoặc hiệu các chữ số. | [SGK 26] |
| 7 | Toán phần trăm, tăng giảm | Tăng / giảm theo %, tổng số hai đại lượng theo %. | [SGK 26] · Đề |
| 8 | Toán giá cả, giảm giá, khuyến mãi | Giá gốc, giá sau giảm, tổng tiền hai loại hàng. | Đề |
| 9 | Toán lãi suất | Lãi suất gửi tiền (đơn), số tiền sau kì hạn. | Đề (đề cương) |
| 10 | Toán hình học (chu vi, diện tích hình chữ nhật) | Cạnh theo ẩn, chu vi / diện tích cho trước. | [SGK 26] |
| 11 | Toán tuổi | Tuổi hiện tại, sau n năm. | [SGK 26] |

> **Hỏi Thùy:** câu lập PT không khớp dạng nào ở Nhóm 2 (tình huống riêng) → em để `THIẾU DẠNG` chờ, không lập dạng "tình huống khác" (sẽ thành dạng gom). Được không?

### CĐ 6.2 (mới) Hàm số bậc nhất và đồ thị (bài 27–29) *(3 nhóm, 18 dạng)*

Thấy trong đề: hàm số bậc nhất có trong ≥ 7 / 33 đề GKII và ≥ 7 / 19 đề CKII; "song song" ≥ 13 / 33 GKII, 9 / 19 CKII.

**Nhóm 1 (mới) — Hàm số, mặt phẳng toạ độ, đồ thị và hệ số góc**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Nhận biết hàm số | Cho quan hệ y theo x: có phải hàm số không (mỗi x một giá trị y). | [SGK 27] |
| 2 | Tính giá trị của hàm số tại x cho trước | Cho y = f(x) ⇒ tính f(a). | Đề ("Cho hàm số y = f(x) = 4 − 3x…") |
| 3 | Mặt phẳng toạ độ: xác định, biểu diễn toạ độ điểm | Đọc toạ độ điểm trên Oxy; biểu diễn điểm cho trước. | [SGK 27–28] |
| 4 | Nhận biết hàm số bậc nhất | y = ax + b có a ≠ 0; tìm điều kiện để là hàm số bậc nhất. | Đề |
| 5 | Quan hệ giữa điểm và đồ thị | Kiểm tra điểm M(x₀; y₀) có thuộc đồ thị không; chọn điểm thuộc đồ thị; điểm cho theo m thuộc đồ thị ⇒ tìm m. | Đề ("Điểm nào thuộc đồ thị y = −5x + 3") |
| 6 | Vẽ đồ thị y = ax + b | Lập bảng / lấy hai điểm (giao với hai trục), vẽ đường thẳng. **Gặp nhiều nhất.** | Đề ("Vẽ đồ thị hàm số y = x + 3") |
| 7 | Tính chất hệ số góc của đường thẳng | Đọc hệ số góc từ phương trình đường thẳng; nhận biết góc nhọn / tù theo dấu của a; tìm a khi biết hệ số góc. | Đề ("hệ số góc của đường thẳng y = −2x + 5") |
| 8 | Xác định hàm số bậc nhất khi đồ thị đi qua một điểm và biết hệ số góc | Cho a và một điểm ⇒ tìm b. | Đề ("(d) đi qua A(1; 4) tìm m") |
| 9 | Xác định hàm số bậc nhất khi đồ thị đi qua hai điểm | Cho hai điểm ⇒ tìm a, b. | Đề ("Tìm a, b … đi qua A(1; 5)") |

**Nhóm 2 (mới) — Vị trí hai đường thẳng và giao điểm**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Nhận biết vị trí hai đường thẳng (hệ số cho cụ thể) | Cho hai đường y = ax + b, y = a′x + b′ ⇒ song song / cắt / trùng. | Đề |
| 2 | Tìm m để hai đường thẳng thoả mãn điều kiện về vị trí | Có tham số m, đề cho hai đường song song (a = a′ & b ≠ b′), cắt nhau (a ≠ a′) hoặc trùng nhau (a = a′ & b = b′) ⇒ tìm m (nhớ a ≠ 0). **≥ 22 đề nhắc song song.** | Đề ("xác định m để (d′) song song với (d)") |
| 3 | Xác định hàm số khi đồ thị song song với đường cho trước | Biết (d) // (d₀) và đi qua điểm ⇒ tìm a, b. | Đề (đề cương B015: Bài 11–12) |
| 4 | Tìm toạ độ giao điểm của hai đường thẳng | Cho hai đường ⇒ tìm giao điểm (vd "cắt (d₁) tại điểm có tung độ bằng 7"). Trục Ox, Oy cũng là đường thẳng nên **giao điểm với các trục thuộc dạng này** (y = 0 ⇒ giao Ox, x = 0 ⇒ giao Oy). | Đề (Hai Bà Trưng; Nghĩa Tân) |
| 5 | Bài toán liên quan tam giác tạo bởi đường thẳng và hai trục | A, B là giao điểm với Ox, Oy ⇒ OA, OB, AB ⇒ diện tích, chu vi tam giác OAB. | Đề |
| 6 | Ba đường thẳng đồng quy | Tìm m để ba đường thẳng cùng đi qua một điểm. | Đề (đề cương B015) |

**Nhóm 3 (mới) — Bài toán thực tế ứng dụng hàm số bậc nhất**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Lập hàm số bậc nhất từ bài toán thực tế | y = ax + b (giá, cước, lãi, vé…). | Đề ("Lập hàm số y theo x, giá ban đầu ly trà sữa 25 000 đồng") |
| 2 | Tính giá trị trong bài toán hàm số thực tế | Cho x tìm y, hoặc cho y tìm x. | Đề |
| 3 | So sánh chi phí hai phương án bằng hàm số | Lập hai hàm số, so sánh khi x = 50… | Đề |

## 5. Chủ đề 7 — Xác suất (Ch VIII, bài 30–32) *(1 chuyên đề, 2 nhóm, 14 dạng)*

Thấy trong đề: **xác suất ≥ 13 / 33 đề GKII và ≥ 9 / 19 đề CKII**; xác suất thực nghiệm ≥ 7 GKII. Thường 1 câu TN + 1 bài 1,0–1,5 điểm.

**CĐ 7.1 (mới) Xác suất của biến cố**

**Nhóm 1 (mới) — Xác suất theo tỉ số kết quả**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Liệt kê kết quả có thể của phép thử | Phép thử ⇒ tập các kết quả có thể. | [SGK 30] · Đề |
| 2 | Đếm kết quả thuận lợi cho biến cố | Biến cố ⇒ số kết quả thuận lợi. | [SGK 30] · Đề |
| 3 | Tính xác suất: thẻ, bi, quả cầu đánh số | Chọn một thẻ / quả; điều kiện "chia hết cho 5", "chia 6 dư 1". **Nhiều nhất.** | Đề |
| 4 | Tính xác suất: đồng xu, xúc xắc | Tung đồng xu, gieo xúc xắc một hoặc hai lần. | Đề |
| 5 | Tính xác suất: vòng quay chia hình quạt | Mũi tên chỉ vào hình quạt có số / màu. | Đề |
| 6 | Tính xác suất: chọn ngẫu nhiên một đối tượng từ nhóm | Chọn một bạn nữ lớp 8C, một ngày, một công nhân. | Đề |
| 7 | Tính xác suất: chọn hai đối tượng | Chọn hai câu lạc bộ, hai bạn (đếm cặp). | Đề ("chọn ngẫu nhiên hai câu lạc bộ") |
| 8 | Tìm số thêm hoặc bớt để xác suất bằng giá trị cho trước | Thêm k quả vào hộp để P = 1/10. | Đề (đề cương B071-05) |
| 9 | Tìm số lấy ít nhất để chắc chắn có đủ số lượng | Trường hợp xấu nhất (nguyên lí Dirichlet): bốc ít nhất bao nhiêu để chắc chắn có 3 viên cùng màu. | Đề (đề cương B071-05 Bài 14) |

**Nhóm 2 (mới) — Xác suất thực nghiệm và xác suất từ dữ liệu**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Tính xác suất thực nghiệm | Tung / gieo n lần ⇒ xác suất thực nghiệm = số lần xuất hiện / n. | Đề ("11 lần mặt N", "gieo xúc xắc 50 lần") |
| 2 | So sánh xác suất thực nghiệm với xác suất lí thuyết | Tính cả hai, nhận xét. | Đề |
| 3 | Ước lượng số lượng bằng xác suất thực nghiệm | Khảo sát mẫu ⇒ ước lượng cả tổng thể (≈ 430 000 học sinh). | Đề (đề cương B015-08 Bài 41) |
| 4 | Tính xác suất từ bảng số liệu | Chọn ngẫu nhiên từ bảng thống kê. | Đề ("chọn ngẫu nhiên một bạn nữ lớp 8C") |
| 5 | Tính xác suất từ biểu đồ | Chọn ngẫu nhiên một ngày / mốc từ biểu đồ. | Đề ("xác suất chọn được một ngày bán trên 150 vé") |

## 6. Chủ đề 8 — Hình chóp (Ch X, bài 38–39) *(1 chuyên đề, 3 nhóm, 10 dạng)*

Thấy trong đề: **hình chóp ≥ 5 / 19 đề CKII**; thường là TN 1–2 câu + bài thực tế 1,0 điểm (lồng đèn, chụp đèn, tính diện tích giấy / sơn). Đặt ở nhánh Đại (dạng–câu), như K9 đặt hình trụ – nón – cầu.

**CĐ 8.1 (mới) Hình chóp**

**Nhóm 1 (mới) — Hình chóp tam giác đều**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Nhận biết yếu tố của hình chóp tam giác đều | Đỉnh, đáy, mặt bên, cạnh bên, trung đoạn, chiều cao. | [SGK 38] · Đề |
| 2 | Tính diện tích xung quanh hình chóp tam giác đều | Sxq = ½·(chu vi đáy)·trung đoạn. | [SGK 38] · Đề |
| 3 | Tính thể tích hình chóp tam giác đều | V = ⅓·S đáy·h. | [SGK 39] · Đề (ma trận Đa Tốn) |

**Nhóm 2 (mới) — Hình chóp tứ giác đều**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Nhận biết yếu tố, các mặt bên của hình chóp tứ giác đều | Đáy hình vuông, mặt bên là tam giác cân bằng nhau; phân biệt trung đoạn với chiều cao. | Đề ("Hình chóp tứ giác đều có các mặt bên là…") |
| 2 | Tính thể tích hình chóp tứ giác đều | V = ⅓·a²·h khi biết cạnh đáy, chiều cao. | Đề ("thể tích … chiều cao 6 cm, cạnh đáy 4 cm") |
| 3 | Tính diện tích xung quanh hình chóp tứ giác đều | Cho cạnh đáy a, trung đoạn d ⇒ Sxq = 2ad. **Nhiều nhất.** | Đề (lồng đèn đáy 25 cm, trung đoạn 32 cm) |
| 4 | Tính diện tích toàn phần hình chóp tứ giác đều | Stp = Sxq + a². | Đề |

**Nhóm 3 (mới) — Bài toán thực tế và tính độ dài**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Tính trung đoạn hoặc chiều cao hình chóp bằng Pythagore | Đề cho cạnh bên / cạnh đáy, thiếu trung đoạn hoặc chiều cao ⇒ dựng tam giác vuông. | Đề (Chúc Sơn, Phúc Lợi) |
| 2 | Bài toán thực tế về diện tích hình chóp | Lồng đèn, chụp đèn, mái lều: diện tích giấy / sơn. | Đề |
| 3 | Bài toán thực tế về thể tích hình chóp | Vật chứa dạng hình chóp: thể tích chứa. | Đề |

## 7. Phần ngoài khuôn "dạng–câu" — Hình (Ch IV tập 1 + Ch IX tập 2)

Không đề xuất dạng ở đây vì thuộc khuôn **Hình–Học** (bài học → câu, `hinh_hoc_*`):

- **Đã có bài:** Thalès (HH00142), đường trung bình (HH00143), tính chất đường phân giác (HH00144), tứ giác (HH00058–66, HH00111).
- **Chưa có bài: Ch IX (bài 33–37) — tam giác đồng dạng, ba trường hợp đồng dạng, Pythagore và ứng dụng, trường hợp đồng dạng của tam giác vuông, hình đồng dạng (phối cảnh).** Đề CKII: **đồng dạng ≥ 10 / 19**. Theo `spec-giai-bai.md` mục Khối 8, câu Hình này ghi `dang=HH08000000` (chờ). **Đề xuất dựng 1 bài chờ riêng K8** theo mẫu `bdm-k9-hk2-dung.mjs`; **Thùy duyệt thì em dựng cùng lượt dựng bản đồ**.
- **Bài vận dụng cao cuối đề** (0,5 điểm): GTLN diện tích, chứng minh bất đẳng thức, đẳng thức có điều kiện — nhập vào nhóm GTLN – GTNN và "Bài toán thực tế ứng dụng GTLN" đã có (NNB01396 · NDB01356) **trừ dạng đã tách riêng ở §3 Nhóm 3 (dạng 6, 7)**. Hai dạng còn LẠ so với bản đồ cũ, chờ Thùy quyết có lập thêm: **chứng minh bất đẳng thức Cô-si cho hai số không âm**, và **GTLN, GTNN của biểu thức hai biến có điều kiện ràng buộc**.

## 8. Việc còn lại / cần Thùy quyết (theo thứ tự ưu tiên)

1. **Duyệt cấu trúc** §2–§6: 5 chủ đề mới, **6 chuyên đề, 15 nhóm, 82 dạng** (bản 1: 10 nhóm, 34 dạng). Nhiều dạng đánh dấu [◇] hoặc chỉ thấy trong đề cương — Thùy bỏ dạng nào mỏng.
2. **Dữ liệu và biểu đồ (Thùy chốt 30/11):** gộp nhóm 2 + 3; mọi kiểu đọc biểu đồ + mọi phép tính (tỉ số, mức tăng, so sánh, tổng, hiệu) = 1 dạng "Đọc biểu đồ và tính toán số liệu"; lập bảng và vẽ biểu đồ để riêng.
2c. **Hàm số bậc nhất (Thùy chốt 30/11):** bỏ "lập bảng giá trị"; gộp điểm thuộc đồ thị + tìm tham số = "Quan hệ giữa điểm và đồ thị"; đọc hệ số góc + góc nhọn / tù + tìm a = "Tính chất hệ số góc của đường thẳng"; diện tích + chu vi tam giác OAB = 1 dạng; 3 dạng thực tế tách thành Nhóm 3; song song / cắt / trùng có tham số m gộp = "Tìm m để hai đường thẳng thoả mãn điều kiện về vị trí"; giao điểm hai đường thẳng + giao điểm với các trục = 1 dạng "Tìm toạ độ giao điểm của hai đường thẳng".
2b. **Phân thức (Thùy chốt 30/11):** cộng / trừ gồm cả cùng mẫu và khác mẫu = 1 dạng; rút gọn, chứng minh B = …, tính P = A·B = 1 dạng "Rút gọn biểu thức phân thức". Các chủ đề khác **chưa rà theo hướng gộp này** — chờ Thùy chốt từng chủ đề.
3. **Lập PT**: "tình huống khác" không lập dạng (xem câu hỏi ở CĐ 6.1).
4. **Phương trình chứa ẩn ở mẫu, phương trình chứa giá trị tuyệt đối** (học tiếp ở lớp 9): K8 không lập dạng; bài chạm tới thì dùng dạng PT tích đã có (NDB00979–00983) hay `THIẾU DẠNG`.
5. **Hình (Ch IX)**: đồng ý dựng 1 bài chờ K8 như K9?
6. **SGK tập 2 là bản scan** — em mới đọc mục lục. Có cần bản có chữ để đối chiếu nội dung từng bài không?
7. Thứ tự dựng: giải đề HK2 chạy trước, câu HK2 ghi `dang=—` + `THIẾU DẠNG` đến khi Thùy duyệt bản đồ này; sau khi dựng thì **phân lại câu theo mục 10** (bảng đối chiếu) và `spec-ban-do-toan.md` §3.4.
8. Sau khi chốt: ghi dạng + mô tả (chỉ ô trống), điền lý thuyết + ví dụ theo `ban-do-moi-k8-ghi-chu.md`. **Chưa làm gì ở DB.**

## 9. Số lượng

| Chủ đề | Chuyên đề (mới) | Nhóm (mới) | Dạng đề xuất | Bản 1 |
|---|---|---|---|---|
| 4 Dữ liệu và biểu đồ | 1 | 2 | **6** | 4 |
| 5 Phân thức đại số | 1 | 3 | **16** | 6 |
| 6 PT bậc nhất và hàm số bậc nhất | 2 | 5 | **36** (CĐ 6.1: 18 · CĐ 6.2: 18) | 15 |
| 7 Xác suất | 1 | 2 | **14** | 4 |
| 8 Hình chóp | 1 | 3 | **10** | 5 |
| **Cộng** | 6 | 15 | **82 dạng** | 34 |

## 10. Đối chiếu tên cũ (bản 1) → tên mới (để phân lại câu đã gán nhãn cũ)

Các trạm giải đề đã gán `THIẾU DẠNG:` bằng TÊN CŨ (bản 1). Sau khi Thùy duyệt bản này, câu mang tên cũ phân lại theo bảng dưới; tên cũ trùng nhiều dạng mới thì máy chọn theo nội dung câu (một câu nhiều ý ⇒ dạng của ý trọng tâm).

| Tên cũ (bản 1) | Dạng mới (chủ đề · nhóm · #) |
|---|---|
| Phân loại dữ liệu; nhận biết số liệu không hợp lí; chọn biểu đồ phù hợp | 4·N1 #1, #2, #3 |
| Đọc và phân tích biểu đồ cột, cột kép, tranh, đoạn thẳng | 4·N2 #1 |
| Đọc và phân tích biểu đồ hình quạt tròn | 4·N2 #1 |
| Tính tỉ số phần trăm, so sánh, nhận xét từ số liệu | 4·N2 #1 |
| Nhận biết phân thức; điều kiện xác định; tính giá trị | 5·N1 #1, #2, #3 |
| Hai phân thức bằng nhau; tính chất cơ bản; rút gọn; quy đồng | 5·N1 #4–#7 |
| Cộng, trừ, nhân, chia hai phân thức | 5·N2 #1, #2, #3 |
| Rút gọn biểu thức; chứng minh B = …; tính P = A·B | 5·N3 #1 |
| Tìm x để biểu thức bằng giá trị cho trước; x nguyên để giá trị nguyên; GTLN, GTNN | 5·N3 #2, #3, #4 |
| Bài toán thực tế viết phân thức theo x | 5·N3 #6 |
| Nhận biết phương trình bậc nhất; kiểm tra một số có là nghiệm | 6·CĐ6.1·N1 #1, #2 |
| Giải phương trình bậc nhất ax + b = 0 | 6·CĐ6.1·N1 #3 |
| Giải phương trình đưa được về bậc nhất | 6·CĐ6.1·N1 #4, #5 |
| Phương trình chứa tham số | 6·CĐ6.1·N1 #6, #7 |
| Toán chuyển động | 6·CĐ6.1·N2 #1, #2, #3 |
| Toán năng suất, công việc | 6·CĐ6.1·N2 #4, #5 |
| Toán số học, phần trăm, giá cả, tình huống khác | 6·CĐ6.1·N2 #6–#11 |
| Khái niệm hàm số; mặt phẳng toạ độ; hàm số bậc nhất; tính giá trị | 6·CĐ6.2·N1 #1–#4 (bỏ "lập bảng giá trị") |
| Điểm thuộc đồ thị | 6·CĐ6.2·N1 #5 |
| Vẽ đồ thị y = ax + b | 6·CĐ6.2·N1 #6 |
| Hệ số góc của đường thẳng | 6·CĐ6.2·N1 #7 |
| Xác định hàm số bậc nhất khi biết điều kiện | 6·CĐ6.2·N1 #8, #9 · N2 #3 |
| Hai đường thẳng song song, cắt nhau, trùng nhau; tìm m | 6·CĐ6.2·N2 #1, #2 |
| Giao điểm; giao với các trục; diện tích, chu vi tam giác tạo với hai trục | 6·CĐ6.2·N2 #4, #5, #6 |
| Bài toán thực tế quy về hàm số bậc nhất | 6·CĐ6.2·N3 #1, #2, #3 |
| Kết quả có thể và kết quả thuận lợi của biến cố | 7·N1 #1, #2 |
| Tính xác suất bằng tỉ số | 7·N1 #3–#7 |
| Xác suất thực nghiệm và mối liên hệ với xác suất | 7·N2 #1, #2, #3 |
| Xác suất từ bảng số liệu hoặc biểu đồ | 7·N2 #4, #5 |
| Hình chóp tam giác đều › Nhận biết yếu tố, tính diện tích xung quanh và thể tích | 8·N1 #1, #2, #3 |
| Hình chóp tứ giác đều › Nhận biết yếu tố, các mặt bên | 8·N2 #1 |
| Hình chóp tứ giác đều › Tính thể tích | 8·N2 #2 |
| Hình chóp tứ giác đều › Tính diện tích xung quanh, toàn phần | 8·N2 #3, #4 |
| Hình chóp › Bài toán thực tế; tính độ dài bằng Pythagore | 8·N3 #1, #2, #3 |
| Các tên tự đặt của trạm: "Tính giá trị biểu thức phân thức có điều kiện cho trước" | 5·N3 #5 |
| "Đếm trường hợp xấu nhất để chắc chắn có đủ số lượng (nguyên lí Dirichlet)" | 7·N1 #9 |
| "Chứng minh bất đẳng thức Cô-si…", "GTLN, GTNN của biểu thức hai biến có điều kiện ràng buộc" | chờ Thùy quyết (§7) |
