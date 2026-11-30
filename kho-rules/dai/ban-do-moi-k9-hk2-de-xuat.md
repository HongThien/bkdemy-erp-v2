# Bản đồ mới K9 — ĐỀ XUẤT các chủ đề học kì II còn THIẾU (27/11/2026, chờ Thùy chốt)

**Vai trò:** Claude chỉ ĐỀ XUẤT; Thùy / trưởng khối quyết cấu trúc (`spec-ban-do-toan.md` §0, §2.8). Chưa ghi gì vào DB.

> **Cập nhật 30/11 (Thùy):** chỉ giữ dạng CÓ TRONG ĐỀ THI; dạng "học để biết" theo SGK thì bỏ. Chủ đề 4: bỏ cả nhóm "Nhận biết và giải phương trình bậc hai dạng đặc biệt", bỏ các dạng tính tổng–tích, nhẩm nghiệm, tính Δ, hệ số vô tỉ, bài thực tế, phân tích nhân tử. **Đã sửa cả trong DB** (bỏ 9 dạng + 1 nhóm; câu máy đã gán vào dạng khuyết c chuyển sang dạng công thức nghiệm).

## 0. Nguồn và cách đọc

- **SGK:** Toán 9 tập 2, Kết nối tri thức (Ch VI–VIII, X; đã đọc bài 18–26, 31–32; bài 27–30 Ch IX là Hình — xem §6).
- **Đề thật:** 36 đề GKII + 31 đề CKII Toán 9 Hà Nội (thư mục `Downloads\Đề thi\GKII, CKII`, trích chữ bằng `pdftotext`). Chỉ đếm theo từ khoá + đọc các câu hỏi khớp; **chưa đọc từng đề**. Khoảng một nửa số PDF ít chữ (nhiều khả năng scan) nên các số đếm bên dưới là **cận dưới**.
- **Kho:** K9 hiện gần như chỉ có đề học kì I; hàng "thiếu dạng" của K9 chỉ có 5 câu (đều thuộc hệ phương trình / đường thẳng). Nên chưa có câu học kì II để đo "câu nào chưa có dạng" — đề xuất này dựa vào SGK + đề thi.
- Ký hiệu nguồn: **[SGK x]** = ví dụ / bài tập SGK · **[Đề]** = thấy trong đề thật (đã đọc câu hỏi) · **[◇]** = đề xuất mở rộng, **chưa thấy trong mẫu đã đọc** — Thùy cân nhắc.
- Luật bản đồ: mã gốc bất biến; dạng mới phải có **mô tả nhận biết** ngay lúc tạo; "nguồn bản đồ phải lấy từ đề thi thật, không từ sách" (K12 05/11) nên có chỗ ngoài SGK nhưng đề Hà Nội hỏi (tương giao parabol–đường thẳng, Viète có tham số) vẫn đưa vào.

## 1. Hiện trạng K9 (đo 27/11, `bdm-ly-thuyet.mjs 9`)

Đã có dạng: CĐ 1 (hệ PT, lập hệ), CĐ 2 (PT & BPT bậc nhất, lập PT), CĐ 3 (căn thức), CĐ 13 (tỉ số lượng giác), CĐ 14 (BĐT), CĐ 8 (mô hình thực tế nâng cao).

**Vỏ rỗng — nhóm có sẵn, 0 dạng:**

| Chủ đề | Chuyên đề | Nhóm (mã) |
|---|---|---|
| 4. Hàm số bậc hai – Định lý Viette | 1. Hàm số bậc hai | 1. Tính chất hàm số bậc hai (NNB01075) |
| 5. Tần số – Tần số tương đối | 1. Bảng tần số – Biểu đồ tần số | 1. Bảng tần số – Biểu đồ tần số (NNB01076) |
| 6. Xác suất | 1. Xác suất của biến cố liên quan tới phép thử | 1. (cùng tên) (NNB01077) |
| 7. Hình học không gian | 1. Tính diện tích – thể tích hình khối không gian | 1. Diện tích – thể tích hình hộp chữ nhật (NNB01078) |

**Chưa có hẳn:** phương trình bậc hai, định lí Viète (chủ đề 4 mới có tên, chuyên đề "Hàm số bậc hai" thôi); hình trụ – nón – cầu.

## 2. Chủ đề 4 — Hàm số y = ax² · Phương trình bậc hai · Viète

Đề xuất tách **3 chuyên đề** (đúng 3 bài SGK 18, 19, 20; bài 21 đã có ở Chủ đề 2 › CĐ4 "Giải toán bằng cách lập phương trình").

### CĐ 4.1 Hàm số y = ax² và đồ thị (dùng lại chuyên đề có sẵn "Hàm số bậc hai", đề nghị **đổi tên** thành "Hàm số y = ax² (a ≠ 0)" cho đúng SGK — mã không đổi)

**Nhóm 1 (NNB01075, giữ mã) — Hàm số y = ax²**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Tính giá trị hàm số, lập bảng giá trị | Cho hàm số y = ax² cụ thể; tính y theo x (hoặc x theo y), hoàn thành bảng giá trị. | SGK 18 (VD1, 6.1) |
| 2 | Xác định hệ số a khi biết điểm thuộc đồ thị | Cho điểm (x₀; y₀) hoặc điểm có tham số (vd "(P) đi qua K(−3;18)", y=(m−3)x²); tìm a hoặc m. | SGK 6.5, 6.16a · Đề |
| 3 | Tìm điểm thuộc parabol khi biết hoành độ hoặc tung độ | Cho x tìm y, cho y tìm x (hai điểm đối xứng qua Oy); kiểm tra điểm có thuộc (P) không. | SGK VD3b, 6.16b–c |
| 4 | Bài toán thực tế mô hình y = ax² | Đề cho tình huống (rơi tự do s = 4,9t², cổng vòm, cầu treo, diện tích hình tròn, thể tích tỉ lệ bình phương) ⇒ tính a rồi tính đại lượng khác. | SGK 18 mở đầu, 6.7, 6.3 |

**Nhóm 2 (mới) — Đồ thị hàm số y = ax²**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Vẽ đồ thị parabol y = ax² | Yêu cầu vẽ (P): lập bảng ≥ 5 điểm (gốc O + hai cặp đối xứng), vẽ đường cong. | SGK VD2–3, 6.4 · Đề ("vẽ đồ thị y=x²", "y=2x²") |
| 2 | Nhận biết tính chất và vị trí đồ thị | Nhận biết đỉnh O, trục đối xứng Oy, đồ thị ở trên / dưới trục hoành theo dấu a; so sánh độ "rộng/hẹp" theo |a|; chọn đồ thị ứng với hàm cho trước. | SGK 18 §2, 6.6 |
| 3 | Đọc đồ thị: tìm a, đọc tọa độ điểm | Cho hình parabol có lưới; đọc điểm đi qua ⇒ tìm a; tìm điểm thuộc đồ thị theo hoành độ / tung độ. | SGK 6.5 |

**Nhóm 3 (mới) — Parabol và đường thẳng** *(ngoài SGK KNTT nhưng thấy trong đề Hà Nội GKII/CKII ≥ 5 đề)*

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Tìm giao điểm của (P) và (d) cho trước | Lập phương trình hoành độ giao điểm ax² = kx + b, giải ra hoành độ, tính tung độ. | Đề ("(d): y=4x−3 cắt (P)…") |
| 2 | Chứng minh (d) luôn cắt (P) tại hai điểm phân biệt | Đường thẳng chứa tham số m; chứng minh Δ > 0 với mọi m (đưa Δ về bình phương + số dương). | Đề |
| 3 | Tìm m để (d) cắt (P) thoả hệ thức hoành độ | (d) cắt (P) tại hai điểm phân biệt có hoành độ x₁, x₂ thoả hệ thức cho trước ⇒ dùng Viète (liên thông với CĐ 4.3 nhóm 3). | Đề |

### CĐ 4.2 (mới) Phương trình bậc hai một ẩn

**Nhóm 1 — Giải phương trình bậc hai bằng công thức nghiệm**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Giải phương trình bậc hai bằng công thức nghiệm (Δ, Δ′) | Hệ số nguyên; chọn Δ hay Δ′ khi b chẵn; gồm ba trường hợp Δ>0, =0, <0. | SGK VD5–7, 6.11 · Đề ("giải các phương trình") |

> **Hỏi Thùy:** "PT quy về bậc hai" (đặt ẩn phụ, trùng phương, ẩn ở mẫu dẫn tới bậc hai) đang có sẵn ở Chủ đề 2 › CĐ1 (NDB00723–725). Đề xuất **không nhân đôi**, chỉ ghi chú nơi tham chiếu. Đồng ý không?

**Nhóm 2 — Phương trình bậc hai chứa tham số (điều kiện về nghiệm)**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Tìm m để phương trình có nghiệm / vô nghiệm / nghiệm kép | Biện luận theo Δ (Δ′); chú ý hệ số a chứa m (a ≠ 0). | ◇ (đề HN thường có) |
| 2 | Chứng minh phương trình luôn có hai nghiệm phân biệt với mọi m | Δ = bình phương + hằng số dương; hoặc a·c < 0. | Đề ("Chứng minh phương trình luôn có hai nghiệm phân biệt với mọi m") |
| 3 | Biết một nghiệm, tìm m và nghiệm còn lại | Thay nghiệm vào tìm m rồi giải tiếp (hoặc dùng Viète). | SGK VD3 bài 20 (chung với CĐ 4.3) |

### CĐ 4.3 (mới) Định lí Viète và ứng dụng

**Nhóm 1 — Định lí Viète: tìm nghiệm còn lại, tìm hai số**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Biết một nghiệm, tìm nghiệm còn lại (và tham số) | Dùng tổng hoặc tích Viète. | SGK VD3, 6.24c |
| 2 | Tìm hai số khi biết tổng và tích | Lập x² − Sx + P = 0, điều kiện S² − 4P ≥ 0; lập PT bậc hai nhận hai số cho trước làm nghiệm. | SGK VD4, 6.25 |

**Nhóm 2 — Biểu thức đối xứng của hai nghiệm**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Tính giá trị biểu thức đối xứng theo S, P | x₁²+x₂², (x₁−x₂)², x₁³+x₂³, 1/x₁+1/x₂, 3x₁²x₂+3x₁x₂²,… biến đổi về S và P. | Đề (x₁³+x₂³; A = 3x₁²x₂ + 3x₁x₂²; A = (x₁−x₂)² − …) |
| 2 | Lập phương trình bậc hai có nghiệm liên quan đến nghiệm cho trước | Phương trình mới có nghiệm x₁², 1/x₁, x₁+1,… ⇒ tính tổng, tích rồi lập. | ◇ |

**Nhóm 3 — Viète với phương trình chứa tham số**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Tìm m để hai nghiệm thoả hệ thức đối xứng | Điều kiện Δ > 0, rồi x₁²+x₂² = 20 / x₁x₂ = m… biến đổi theo S, P. | Đề |
| 2 | Tìm m để hai nghiệm thoả hệ thức không đối xứng | Có hệ số bất đối xứng (2x₁ − 5x₂ = −8; x₁ − 2x₂ = 6; x₁ = 2x₂) ⇒ lập hệ với tổng (hoặc tích) để tìm x₁, x₂. | Đề |
| 3 | Tìm m để hai nghiệm cùng dấu / trái dấu / cùng dương / cùng âm | Điều kiện về Δ, P, S. | SGK "Thử thách nhỏ" bài 19 (a, c trái dấu) · ◇ |
| 4 | Tìm hệ thức liên hệ giữa hai nghiệm không phụ thuộc m | Khử m từ S và P. | ◇ |

## 3. Chủ đề 5 — Tần số – Tần số tương đối *(đã rút gọn 27/11 theo Thùy: chương đơn giản)*

Rút còn **2 chuyên đề, 2 nhóm, 6 dạng**. Gộp "tần số" và "tần số tương đối" vào cùng một dạng vì cùng một thao tác (đếm rồi chia cho cỡ mẫu). Thấy trong đề: **GKII 10 / 36 đề, CKII 13 / 31 đề** có câu tần số.

### CĐ 5.1 Bảng tần số – Biểu đồ tần số (có sẵn, NNB01076, giữ mã; bài 22–23)

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Lập bảng tần số, tần số tương đối từ dãy dữ liệu | Cho dãy giá trị rời rạc (cỡ giày, điểm, loại…); đếm tần số từng giá trị, tính f = m/n · 100 %. | SGK 22–23 (VD1) · Đề ("tính tần số tương đối của điểm 10") |
| 2 | Đọc bảng tần số, tần số tương đối | Tìm giá trị có tần số lớn nhất / nhỏ nhất, tần số của một giá trị, cỡ mẫu, ô còn thiếu; ước lượng xác suất bằng tần số tương đối. | SGK 22–23 · Đề ("số tạ đá có tần số lớn nhất", bảng có ô "?") |
| 3 | Vẽ và đọc biểu đồ tần số, tần số tương đối | Vẽ biểu đồ cột, đoạn thẳng, hình quạt tròn (cung = 360° · f) từ bảng; hoặc đọc biểu đồ để lập bảng và trả lời. | SGK 22–23 (VD2, HĐ2) · Đề |

### CĐ 5.2 (mới) Tần số ghép nhóm (bài 24)

**Nhóm 1 (mới) — Bảng và biểu đồ tần số ghép nhóm**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Lập bảng tần số, tần số tương đối ghép nhóm | Cho mẫu số liệu và các nhóm [a; b) (hoặc mỗi mức phân loại ứng với một nhóm: cỡ áo, AQI, HDI) ⇒ đếm vào nhóm, tính f theo %. | SGK 24 (VD1–2, LT2) · Đề (chiều cao 40 học sinh; "lập bảng tần số ghép nhóm – tần số tương đối") |
| 2 | Đọc bảng tần số ghép nhóm | Tần số / tần số tương đối của một nhóm, nhóm có tần số lớn nhất, tỉ lệ số liệu ≥ ngưỡng. | Đề ("tần số tương đối nhóm [60;70)", "[70;90)") |
| 3 | Vẽ và đọc biểu đồ tần số ghép nhóm dạng cột | Vẽ cột liền nhau, chiều cao = tần số tương đối; hoặc đọc biểu đồ để lập bảng và tính. | SGK 24 §2 · Đề (≥ 4 đề "ghi lại trong biểu đồ tần số ghép nhóm") |

## 4. Chủ đề 6 — Xác suất *(đã rút gọn 27/11 theo Thùy)*

Rút còn **1 chuyên đề, 1 nhóm (NNB01077 có sẵn), 3 dạng**. Thấy trong đề: **GKII 10 / 36, CKII 10 / 31** có câu xác suất; hầu hết là một câu 1,0–1,5 điểm cố định. Việc "liệt kê kết quả thuận lợi" gộp vào hai dạng tính xác suất.

**Nhóm 1 (NNB01077, giữ mã) — Không gian mẫu và xác suất của biến cố (bài 25–26)**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Mô tả không gian mẫu của phép thử | Nhận biết phép thử, kết quả; liệt kê Ω và đếm n(Ω) — có hoàn lại (gieo xúc xắc / đồng xu, quay bìa hai lần, bảng hai chiều) hoặc không hoàn lại / lấy đồng thời (cặp có a ≠ b). | SGK 25 (VD1–2, LT1, 8.1–8.4) |
| 2 | Tính xác suất — một hành động | Số trên thẻ / bi / số tự nhiên viết ra / vòng quay chia hình quạt; liệt kê kết quả thuận lợi rồi P = n(E)/n(Ω). | Đề (**gặp nhiều nhất**: "chia hết cho 6", "chia 7 dư 1", "kim chỉ vào hình quạt…") · SGK 26 |
| 3 | Tính xác suất — hai hành động | Lấy hai đối tượng (đồng thời hoặc liên tiếp), gieo hai lần: biến cố "một xanh một đỏ", tổng / tích bằng k. | Đề ("lấy ngẫu nhiên đồng thời hai viên bi") · SGK 26 VD1 |

## 5. Chủ đề 7 — Hình học không gian (hình trụ – hình nón – hình cầu)

SGK K9 tập 2 không còn "hình hộp chữ nhật" như một bài riêng: bài học là **hình trụ, nón, cầu**. Đề xuất giữ nhóm hình hộp có sẵn (đề CKII vẫn có bể bơi, thùng tôn, hộp quà) và **thêm 3 nhóm**; nên **đổi tên chủ đề 7** thành "Hình học không gian – hình trụ, nón, cầu" (mã không đổi). Thấy trong đề: **hình trụ GKII 3 / CKII 10 · hình cầu CKII 5 · hình nón 2 (cả GKII và CKII) · hình hộp 6**.

**Nhóm 1 (NNB01078, giữ) — Hình hộp chữ nhật, lăng trụ (vận dụng thực tế)** *(chưa đề xuất dạng — kiến thức lớp 8, Thùy quyết có cần dạng riêng khi đã có "Các mô hình toán thực tế nâng cao" ở chủ đề 8)*

**Nhóm 2 (mới) — Hình trụ**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Nhận biết yếu tố hình trụ | Chỉ đáy, bán kính, đường sinh, chiều cao trên hình; nhận ra hình khai triển (hai hình tròn + hình chữ nhật). | SGK 31 (VD1, LT1) |
| 2 | Tính diện tích xung quanh, toàn phần, thể tích hình trụ | Cho R, h ⇒ Sxq = 2πRh, Stp = Sxq + 2πR², V = πR²h. | SGK VD2, LT2 · Đề |
| 3 | Tìm R, h hoặc thể tích khi biết đại lượng khác | Cho Sxq hoặc V (và một kích thước) ⇒ tìm R hoặc h. | Đề ("diện tích xung quanh của cốc là 60π cm²") |
| 4 | Bài toán thực tế hình trụ (thùng, xô, cốc, trục lăn, bể) | Tính lượng nước, lượng sơn, vật liệu; đổi đơn vị (dm³ ↔ lít). | Đề (xô inox, thùng tôn, trục lăn sơn, bể nước) |
| 5 | Bài toán nhúng vật vào cốc / bể (nước dâng, nước tràn) | Thể tích vật = thể tích nước dâng (hoặc tràn); tính nước còn lại. | Đề (thả quả nặng / viên bi vào cốc) |

**Nhóm 3 (mới) — Hình nón**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Nhận biết yếu tố hình nón; quan hệ l² = h² + R² | Đỉnh, đường cao, đường sinh, bán kính; tính một độ dài từ hai độ dài kia. | SGK 31 (VD3) |
| 2 | Tính diện tích xung quanh, toàn phần, thể tích hình nón | Sxq = πRl, Stp = πRl + πR², V = ⅓πR²h. | SGK §2 |
| 3 | Bài toán thực tế hình nón (nón lá, phễu, ly, mũ) | Tính vật liệu / thể tích chứa. | SGK 31 mở đầu · Đề (ít) |

**Nhóm 4 (mới) — Hình cầu**

| # | Dạng đề xuất | Mô tả nhận biết | Nguồn |
|---|---|---|---|
| 1 | Nhận biết tâm, bán kính; mặt cắt của hình cầu | Mặt phẳng cắt cầu là hình tròn / đường tròn; đường tròn lớn qua tâm; tìm bán kính từ chu vi / diện tích đường tròn lớn. | SGK 32 (VD2, LT2) |
| 2 | Tính diện tích mặt cầu, thể tích hình cầu | S = 4πR², V = ⁴⁄₃πR³; cho R hoặc đường kính. | SGK VD3 |
| 3 | Bài toán thực tế hình cầu (bóng, bể cá, Trái Đất) | Tính thể tích khí, nước, lượng sơn; phần hình cầu (⅔ thể tích…). | SGK VD2, VD4 · Đề |
| 4 | Bài toán kết hợp trụ – nón – cầu | Cốc trụ chứa bi cầu; cầu nội tiếp trụ (V cầu = ⅔ V trụ); viên bi chìm làm nước dâng; thả nhiều viên bi. | SGK HĐ4 · Đề (thả 5 viên bi hình cầu vào ly) |

## 6. Phần ngoài khuôn "dạng–câu" — chờ Thùy quyết riêng

Không đề xuất ở đây vì thuộc khuôn **Hình–Học** (bài học → câu, `hinh_hoc_*`) / **Hình–Luyện**:

- Ch IX SGK (bài 27–30): góc nội tiếp · đường tròn ngoại tiếp, nội tiếp tam giác · tứ giác nội tiếp · đa giác đều. Đề thật: **tứ giác nội tiếp GKII 9 / CKII 3 · góc nội tiếp GKII 9 / CKII 7**. HANDOFF 21/11 đã ghi K9 Hình chưa có dạng chờ `HH09000000` và chưa có bài cho các phần này.
- "Quạt giấy / diện tích hình quạt, nửa hình tròn" (Bài 4.1 GKII Mai Dịch): chỉ thấy 1 đề — cần xem SGK tập 1 (đường tròn) trước khi quyết.

## 7. Việc còn lại / cần Thùy quyết (theo thứ tự ưu tiên)

1. **Duyệt cấu trúc** §2–§5 (2 chuyên đề mới ở chủ đề 4, 1 chuyên đề mới ở chủ đề 5, 3 nhóm mới ở chủ đề 7; chủ đề 6 chỉ điền dạng vào nhóm có sẵn). Dạng đánh **[◇]** có giữ không?
2. **Đổi tên** (không đổi mã): chuyên đề "Hàm số bậc hai" → "Hàm số y = ax² (a ≠ 0)"; chủ đề 7 → "Hình học không gian – hình trụ, nón, cầu".
3. **PT quy về bậc hai** (§2 CĐ 4.2): không nhân đôi, chỉ tham chiếu?
4. **Hình (Ch IX)**: có đề xuất riêng cho Hình–Học không?
5. Sau khi chốt: ghi dạng + mô tả (chỉ ô trống), rồi dây chuyền điền lý thuyết + ví dụ theo `ban-do-moi-k9-ghi-chu.md`; sau đó phân lại câu theo vòng lặp "Thùy sửa bản đồ → máy phân lại" (`spec-ban-do-toan.md` §3.4). **Chưa làm gì ở DB.**

## 8. Số lượng (sau rút gọn 30/11)

| Chủ đề | Chuyên đề (mới / dùng lại) | Nhóm (mới / dùng lại) | Dạng |
|---|---|---|---|
| 4 | 2 / 1 | 7 / 1 | **22** (CĐ 4.1: 10 · CĐ 4.2: 4 · CĐ 4.3: 8) |
| 5 | 1 / 1 | 1 / 1 | **6** |
| 6 | 0 / 1 | 0 / 1 | **3** |
| 7 | 0 / 1 | 3 / 1 | **12** |
| **Cộng** | 3 / 4 | 11 / 4 | **43 dạng** (chưa kể nhóm hình hộp) |
