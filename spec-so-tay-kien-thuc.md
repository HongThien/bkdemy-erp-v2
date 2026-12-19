# Sổ tay kiến thức học kì — cách làm (mọi khối)

> Thùy chốt qua bản Toán 9 HK1, 05–07/12/2026. **Đọc trước khi làm sổ tay kiến thức cho BẤT KỲ khối / môn nào.**
> Mẫu đã xong: "Sổ tay kiến thức học kì 1 — Toán 9" (7 Phần, 70 câu, bản in `reports/So-tay-kien-thuc-HK1-Toan-9-ban-in-06-12g.pdf`).
> Liên quan: dữ liệu + builder + app HS ở `spec-builder.md` §7c · thẻ nội dung `##PP/##TC/##VD…` ở `spec-ban-do-toan.md` §8.2 ·
> luật giải bài ở `spec-giai-bai.md` · khung in BK ở memory "Khung in BK hiện hành". Sổ tay **bài tập** (tuyển câu từ kho) là thứ khác — `spec-builder.md` §7b.

---

> **⭐ Đang làm sổ tay + sách bài tập Đại 6, 7, 8, 9 học kì 2 ⇒ đọc §2c trước** (có gì rồi, sửa ở đâu, việc còn chờ Thùy), rồi §2b (luật).

---

## 0. Trạng thái bản Toán 9 học kì 1 (07/12)

- **Bản HTML + PDF là bản chuẩn.** Mọi luật trình bày ở §3–§5 đã có trong bản xem thử / bản in.
- **ERP CHƯA đồng bộ** (Thùy 06/12: *"tạm thời không sửa trên ERP, sửa HTML đã, khi nào chốt xong rồi sửa ERP sau"*). DB đang giữ bản 05/12
  (đếm câu nối tiếp, còn chữ "Bài giải", lời giải kiểu cũ, chưa có hình riêng từng câu Hình). Việc ERP còn nợ: §7.
- ⇒ Khối mới: làm **HTML → PDF trước**, ghi ERP chỉ khi Thùy nói "ghi" và khi §7 đã xong.

---

## 1. Một cuốn sổ tay gồm gì

| Tầng | Là gì | Ví dụ K9 |
|---|---|---|
| **Phần** | Một chủ đề lớn, có trang bìa Phần (masthead) | Phần 1 Căn thức · … · Phần 5 Đại nâng cao · Phần 6–7 Hình nâng cao |
| **Mục** (`###`) | Một dạng / một bài toán | 1.8 Dạng 4: So sánh A với a · 7.6 Bài toán 13 |
| **Khung** | Thẻ nội dung trong mục | `##PP` Phương pháp · `##TC` Kiến thức cần nhớ · `##CY` Chú ý · `##NX` Nhận xét · `##VD` Câu (đề + lời giải) |

- **Thứ tự Phần:** Đại cơ bản → Hình cơ bản (nếu có) → Đại nâng cao → Hình nâng cao. Phần Hình nâng cao chia theo **mô hình** (một đề bài gốc, nhiều câu hỏi).
- **⭐ Sổ tay HÌNH: bốn phần lý thuyết RIÊNG, không lẫn vào nhau** (Thùy 19/12: *"là các phần riêng đừng lẫn lộn… mỗi phần này có đề mục và header nổi bật"*): Phần 1 Kiến thức đã học · Phần 2 Kiến thức mới học · Phần 3 Bổ đề hình học · Phần 4 Các dạng câu hỏi chính · từ Phần 5, mỗi mô hình một Phần. "Cách dùng sổ tay" đứng trước Phần 1. Mỗi phần một dải tiêu đề màu, đề mục con và mục lục cùng màu.
  - Phần 4 xếp theo câu đề hỏi (thẳng hàng, song song, vuông góc, trung điểm…); mỗi cách một hàng: hình nhỏ · khi đề có · viết · số câu để luyện. Lý thuyết ở Phần 1, 2 không nhắc lại cách chứng minh đã có ở Phần 4.
  - Máy dùng chung cho mọi khối: `kho-rules/hinh/lo/k8-hk2-so-tay/dau-phan.mjs` (dải màu) và `bang.mjs` (bảng hình – cách làm); khối khác `import`, không chép.
- **Khung lý thuyết viết ngắn, nhìn là hiểu; trỏ câu để luyện thì dùng khung "Bài tập áp dụng"** — luật ở §5b mục 8, 9 (Thùy 19/12).
- **Lý thuyết không chứa ví dụ** (`spec-ban-do-toan.md`): ví dụ luôn là khung `##VD` riêng.
- **Đánh số câu:** khung `##VD` hiện "Câu N". **Đại và Hình đếm RIÊNG** — Phần Hình đầu tiên bắt đầu lại từ Câu 1 (Thùy 06/12; dòng `[ĐẾM CÂU LẠI]` ngay dưới tiêu đề Phần đó). *Thay luật "đếm nối tiếp cả tài liệu" 05/12 ở `spec-builder.md` §7c — ERP chưa theo, xem §7.*
- Lời giải trỏ câu khác bằng **số câu trong cùng phần Đại / Hình** ("câu 26"); thêm bớt câu thì phải rà lại các chỗ trỏ.
- **Bìa — file PDF RIÊNG, in riêng (Thùy 13/12):** không nằm trong PDF ruột; ruột bắt đầu từ mục lục (trang 1). Hai loại cùng bố cục: **Phần cơ bản** (nền sáng ô li) · **Phần nâng cao** (nền xanh đêm); mỗi khối một bìa: logo BK · "<Môn> · Lớp k" (thêm được dòng "Học kì 1") · "SỔ TAY KIẾN THỨC" · nhãn Phần · số lớp to · **khung ghi Họ và tên + Lớp** (dòng chấm, Thùy 06/12). Thiết kế: `mockups/bia-so-tay-kien-thuc.html`; xuất: `node scripts/so-tay/xuat-bia.mjs [--khoi 6,9] [--loai cb|nc] [--mon …] [--phu "Học kì 1"]` → `reports/bia-so-tay/Bia-So-tay-<Môn>-<khối>-co-ban.pdf` · `…-nang-cao.pdf`.

---

## 2. Quy trình làm cho một khối

1. **Thùy chốt phạm vi:** các Phần, dạng nào vào, nguồn bài (đề thi, sách…). Câu/số là *đích* hay *hiện có* thì hỏi (R1).
2. **Soạn nguồn `.md`** theo §1 (một file cho phần cơ bản, file riêng cho Đại nâng cao, mỗi mô hình Hình một file). Giải bài theo `spec-giai-bai.md`, trình bày theo §3.
3. **Vẽ hình bằng code** theo §4 (không cắt ảnh sách). Chạy bộ kiểm nhãn, 0 lỗi mới dùng.
4. **Dựng HTML xem thử** (§6) — phải "0 công thức lỗi". Tự xem trên trình duyệt (preview `reports`, cổng 5291) các câu khó trước khi đưa Thùy.
5. **Thùy duyệt HTML** → sửa nguồn → dựng lại. Mọi sửa đổi đi vào NGUỒN `.md` / công cụ, không sửa tay file HTML.
6. **Xuất PDF in** (§5, §6) khi Thùy cần in — tên mới mỗi lần (`…-ban-in-<ngày><chữ>.pdf`, file cũ có thể đang mở ⇒ khoá). Bộ soát gãy dòng phải báo 0.
7. **Ghi ERP** chỉ khi Thùy nói "ghi" và §7 đã làm xong.

---

## 2b. Quy trình làm SỔ TAY + SÁCH BÀI TẬP ĐẠI SỐ cho một khối, một học kì (lệnh Thùy 19/12)

> Thùy: *"ý nghĩa tương tự Hình nhưng kiến trúc thì khác, vẫn tuân theo Chủ đề – chuyên đề – Nhóm bài – Dạng… các bước làm vẫn giống như Hình… đại số các tỉnh rất khác nhau nên ưu tiên lấy của Thành phố Hà Nội thôi… bản đồ kiến thức đã làm rồi, bây giờ dò xét lại một lần để tối ưu xem có gì cần sửa không."*
> Bản Hình đã chạy: `spec-hinh.md` §A6b (đọc trước). Mục này chỉ ghi chỗ Đại làm KHÁC hoặc cần nói rõ; chỗ không nhắc thì làm như Hình.
> ✅ = Thùy chốt · 📝 = Claude đặt tạm, cả bốn khối làm theo cho tới khi Thùy sửa ở đây. **Phiên của từng khối không hỏi lại các mục 📝.**

**Ra hai thứ** ✅: **sổ tay** (lý thuyết, phương pháp, bài mẫu có lời giải, để học) và **sách bài tập** (câu trong đề thật của Hà Nội, để luyện). HTML trước cho Thùy duyệt, PDF chỉ khi Thùy bảo.

### 2b.1 Các bước. 🛑 = dừng, chờ Thùy duyệt

| Bước | Làm gì | Ra gì | Thư mục `kho-rules/dai/lo/` |
|---|---|---|---|
| 1 | Phạm vi: chủ đề nào của bản đồ thuộc học kì 2, kiến thức được dùng (`spec-giai-bai.md` Phần B của khối). Không dừng, nộp chung với bước 4 | một đoạn ngắn | `k<khối>-hk2-nguon/pham-vi.md` |
| 2 | Gom đủ đề Hà Nội, xong mới làm bước sau | `cau.json` + bảng phủ (loại đề × năm: đã có · chỉ có PDF · chưa thấy) | `k<khối>-hk2-nguon` |
| 3 | Lọc trùng | mỗi câu một bản, ghi đủ nguồn | `k<khối>-hk2-loc-trung` |
| 4 | **Dò lại bản đồ** bằng chính các câu vừa gom | trang đề xuất sửa bản đồ 🛑 | `k<khối>-hk2-ban-do` |
| 5a | Soạn thử sổ tay trọn MỘT chuyên đề | trang xem thử 🛑 | `k<khối>-hk2-so-tay` |
| 5b | Soạn hết sổ tay | trang sổ tay 🛑 | như trên |
| 6 | Chọn câu cho sách bài tập, phủ mọi dạng | trang sách bài tập 🛑 | `k<khối>-hk2-sach-bai-tap` |
| 7 | Câu nào kho chưa có thì gõ đề, ghi kho chờ duyệt | mã câu `da_duyet = false` 🛑 trước khi ghi | `k<khối>-hk2-vao-kho` |
| 8 | Giải câu của sách bài tập theo lối của sổ tay đã duyệt | lô mẫu 🛑, rồi làm hết; 🛑 trước khi ghi kho | `k<khối>-hk2-giai` |

Trang xem đặt ở `reports/`: `ban-do-dai-<khối>-hk2.html` · `so-tay-dai-<khối>-hk2.html` · `sach-bai-tap-dai-<khối>-hk2.html` · `dai-<khối>-hk2-loi-giai.html`.

### 2b.2 Nguồn (bước 2)

- ✅ **Chỉ lấy đề của Hà Nội:** giữa kì 2, cuối kì 2, đề cương; lớp 9 thêm đề vào 10 của Hà Nội, đề thi thử và khảo sát của các trường, phường, xã Hà Nội. Đề tỉnh khác chỉ dùng khi một dạng trong bản đồ không có câu Hà Nội nào, và phải ghi rõ tỉnh cạnh câu.
- 📝 Mốc năm: lớp 6, 7, 8 từ năm học 2023–2024; lớp 9 từ 2024–2025 (năm đầu học sách mới).
- **Thứ tự lấy:** ① Kho đề thi trên ERP (đọc DB, chỉ đọc) ② tệp soạn `.soan.md` trong `kho-rules/dai/lo/toanmath/batch/` và `kho-rules/dai/lo/dot-1219-hk2/` ③ PDF, Word trên máy: `Downloads/GKII` · `CKII` · `Đề cương/GKII` · `Đề cương/CKII` · `C:/Users/Admin/bk-kho-lam-viec/` ④ mạng: bảng nguồn ở `spec-hinh.md` §A6b.1 (mã mục toanmath, trang nào cấm máy). Sổ các bài đã tải: `kho-rules/dai/lo/toanmath/hang-doi.json`.
- ✅ **Kiểm ERP trước, thiếu mới lên mạng** (Thùy 19/12). So từng đề theo loại · kì · năm · trường, không chỉ đếm theo tên; rồi tìm ở tệp soạn ② (có đề đã gõ xong mà chưa ghi ERP); chỉ phần còn thiếu thật mới tìm trên mạng hoặc nhờ người tải.
- ✅ **Phân biệt đề dùng sách Cánh Diều và Kết nối, mọi khối** (Thùy 19/12: "cho tất cả các khối - m cần phân biệt đề dùng sách cánh diều và kết nối đấy"). Gắn nhãn cho từng TÀI LIỆU, không cho từng câu: `Kết nối` · `Cánh Diều` · `chưa rõ`, kèm chứng cứ. Thứ tự chứng cứ: ① chữ in trên đề, ma trận, đề cương ② chương mà đề GIỮA KÌ hỏi (tách rõ nhất) ③ đề khác của cùng trường. Không đủ chứng cứ thì ghi `chưa rõ`, không đoán. Mọi bảng đếm "đề hay hỏi dạng nào" phải có số riêng cho hai bộ sách: một dạng có nhiều câu có thể chỉ vì trường Cánh Diều học nó ở học kì 2. Dấu hiệu lớp 7 và mẫu script: `kho-rules/dai/lo/k7-hk2-nguon/bo-sach.mjs`.
- Trang cấm máy tải tệp thì không lách: lập danh sách nhờ người tải, kèm link từng đề (mẫu `reports/de-hk2-can-nguoi-tai.html`).
- Lấy **mọi câu Đại của học kì 2** trong một lượt, gồm cả trắc nghiệm, đúng sai, trả lời ngắn, tự luận. Câu Hình bỏ qua (`spec-hinh.md`). Câu của học kì 1 nằm trong đề giữa kì 2 thì ghi vào danh sách riêng, không đưa vào sách.
- Câu đã có trong kho giữ nguyên `ma_cau`, không chép bản thứ hai.

**Số đo lúc BẮT ĐẦU, sáng 19/12** (Hà Nội, năm học 2024–2025 và 2025–2026; nay đã gom thêm, số mới ở §2c.1):

| Khối | Đề + đề cương trong sổ tải | Có PDF ở Downloads | Đã ở Kho đề thi (đếm theo tên có "Hà Nội") |
|---|---|---|---|
| 6 | 32 + 26 | 0 (máy này không có) | 7 đề giữa kì, 94 câu Đại |
| 7 | 40 + 26 | 40 + 26 | 86 tài liệu, 1.401 câu Đại, 960 câu đã có dạng |
| 8 | 52 + 33 | 52 + 33 | 62 tài liệu, 938 câu Đại, 119 câu đã có dạng |
| 9 | 67 + 24 | 0 (đề cương không có PDF trên máy này) | 66 đề, 383 câu Đại, 179 câu đã có dạng; chưa tính đề vào 10 |

**Đối chiếu từng đề với ERP lúc bắt đầu 19/12** (khớp tên máy, có thể lệch vài đề; Hà Nội, 2024–2026):

| Khối | Đề thi giữa kì 2 · cuối kì 2 | Đề cương kì 2 |
|---|---|---|
| 6 | giữa kì: 7 đề ở ERP, thêm 13 đề đã gõ ở `batch/B082` chưa ghi ERP · **cuối kì: chưa có đề nào** | ERP chưa có; 13 đề cương giữa kì đã gõ ở `batch/B085`, `B086` chưa ghi ERP · cuối kì: chưa có |
| 7 | gần đủ, nghi thiếu 7 đề | nghi thiếu 5 |
| 8 | đủ | đủ |
| 9 | gần đủ (70 đề ở ERP), nghi thiếu 8 | **ERP chưa có đề cương kì 2 nào**, cũng chưa gõ |

### 2b.3 Lọc trùng (bước 3)

- Trùng hẳn (cùng đề, cùng số) ⇒ một câu, ghi đủ các trường. Lưới máy: `scripts/kho/trung/kiem-trung.mjs`; câu nghi thì trạm đọc rồi điều phối đọc lại (`spec-kho-cau-hoi.md` §20).
- So chữ để sót (gặp ở cả bốn khối): "thứ hai" và "thứ 2", câu trắc nghiệm đảo thứ tự đáp án, `\ne` và `\neq`, cùng số mà đổi lời kể. Phải quét lại lần hai trong từng dạng, theo bộ số và theo cả tập đáp án.
- **Khác Hình:** câu Đại cùng khuôn chỉ khác số KHÔNG phải trùng, vẫn giữ và đếm. Số câu cùng khuôn chính là số đo "đề hay hỏi dạng này".

### 2b.4 Dò lại bản đồ (bước 4)

- Bản đồ đã dựng và đang dùng thật, nên việc này là **soát để sửa**, không dựng lại. Đọc bản đồ từ DB (`dai_bdm_*`); các tệp `kho-rules/dai/ban-do-moi-k*-hk2-de-xuat.md` chỉ là lịch sử.
- Xếp từng câu vào dạng bằng **sổ phân dạng, hai bước chủ đề → dạng** (`spec-ban-do-toan.md` §3.4, §3.4b; sổ bốn khối đều đủ dạng, `kiem.mjs` sạch 19/12). Trộn câu đã có người gán để đo trạm xếp đúng bao nhiêu. Kết quả để ở tệp, chưa ghi DB.
- ✅ **Bài nhiều ý xếp dạng theo TỪNG Ý** (Thùy 19/12: *"3 ý thì 3 dạng. Bài này sẽ thuộc kho cả 3"*): bài có mặt và được đếm ở dạng của mọi ý, không gộp cả bài về một dạng. Công cụ mẫu: `kho-rules/dai/lo/k8-hk2-ban-do/tach-y.mjs`, `brief-y.md`, `kiem-y.mjs`. Câu khó không có dạng hợp thì cho vào "Các bài toán nâng cao khác", không mở dạng riêng cho vài câu.
- ✅ **Cùng một lĩnh vực thì MỘT dạng** (Thùy 19/12: *"cùng 1 lĩnh vực thì 1 dạng thôi: bài toán lãi suất, bài toán dung dịch… chứ còn chia nhỏ hơn thì bao nhiêu dạng cho vừa"*). Chỉ tách khi kiến thức dùng khác hẳn. Phần quá dễ (dữ liệu, biểu đồ, xác suất lớp 6) gộp còn 2–3 dạng. Dạng không có kiến thức riêng thì nhập vào dạng cổ điển. Phần nền tảng (bất đẳng thức lớp 9) vẫn giữ dù đề không hỏi thẳng. Tự soát trước khi đưa Thùy.
- Trang đề xuất có: cây bốn tầng kèm số câu Hà Nội từng dạng (giữa kì, cuối kì, đề cương) và một câu thật mỗi dạng; rồi **danh sách chỗ nên sửa**, mỗi dòng ghi đang thế nào · sửa thành gì · căn cứ mấy câu · nút đồng ý / không:
  1. câu thật chưa có dạng ⇒ thêm dạng, nhóm hoặc chủ đề;
  2. dạng không có câu Hà Nội nào ⇒ giữ làm bước đệm để dạy, hay bỏ khỏi sách;
  3. một dạng gom nhiều cách giải ⇒ tách; hai dạng cùng một cách giải ⇒ gộp;
  4. thứ tự học chưa hợp lý (dạng sau dùng kiến thức chưa học);
  5. tên hoặc mô tả nhận biết khó hiểu;
  6. nhóm hoặc dạng thiếu lý thuyết, thiếu ví dụ.
- **Không sửa bản đồ trong DB khi Thùy chưa duyệt từng dòng.** Duyệt xong mới ghi, theo `spec-ban-do-toan.md` §2, §3.3 (mã không đổi, chuyển bằng RPC, xoá theo Luật xoá), rồi viết lại sổ phân dạng của đúng chủ đề vừa sửa.
- **Trước khi xin xoá một dạng phải đếm cả lịch sử, không chỉ đếm câu kho:** `bai_test_cau`, `gami_session_problems`, `bo_tro_yeu_dang`, `tu_luyen_dang_lan`, `buoi_danh_gia_dang`, `mastery_luu_san`, và giáo trình trỏ bằng chữ ở `tai_lieu_phan.ref_ma`. Không bảng nào có khoá ngoại nên xoá là mồ côi âm thầm. Mẫu ghi có sao lưu và tự dừng khi dạng còn bị trỏ: `k9-hk2-ban-do/ghi-db.mjs`, `ghi-db-2.mjs` (chuyển lịch sử theo câu).

### 2b.5 Sổ tay (bước 5)

- ✅ Đi đúng bốn tầng của bản đồ, đúng thứ tự, **tên lấy nguyên văn từ bản đồ, không tự đặt** (Thùy 14/12). 📝 Phần = chủ đề · trong Phần chia chuyên đề · mỗi **nhóm bài** một mục, mở bằng lý thuyết và phương pháp chung · trong mục, mỗi **dạng** một đề mục nhỏ: dấu hiệu nhận ra, các bước làm, 1–3 câu mẫu có lời giải.
- 📝 Sổ tay học kì 2 gồm **cả cơ bản lẫn nâng cao**: chuyên đề nâng cao của bản đồ đặt sau chuyên đề cơ bản cùng chủ đề. Luật "sổ tay Đại chỉ lấy bài nâng cao, không lấy toán thực tế" (14/12, §6) là của quyển nâng cao học kì 1 lớp 8, không áp ở đây.
- Câu mẫu lấy từ đề Hà Nội, ghi trường và năm. Lý thuyết lấy từ bản đồ nếu đã có, viết lại theo khung ngắn (§5b mục 8, 9). Bỏ phần "Bổ đề" và "Các dạng câu hỏi chính" của sổ Hình: Đại không có; chỗ của chúng là lý thuyết nhóm và các bước làm của dạng.
- ✅ **Viết cho lớp S trước**, đủ cả phần nâng cao, không ghi "không bắt buộc"; bản ABC cắt ra sau (Thùy 19/12).
- ✅ **Lý thuyết viết bằng chính biểu thức trong đề, không qua chữ đặt tắt.** Viète: viết `x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂`, không dùng S, P (Thùy 19/12). `k9-hk2-so-tay/xem.mjs` tự dừng nếu còn S, P.
- Lời giải theo §3; lập phương trình, hệ phương trình theo ba bước cố định (§3.4). Chỉ dùng kiến thức đã học tới bài đó. **Mọi đáp số thử lại bằng máy.** Biểu đồ, đồ thị vẽ bằng code.
- Công cụ dựng: `scripts/so-tay/xem.mjs`, `kiem-html.mjs`. Mẫu cấu hình: `kho-rules/dai/lo/k8-so-tay-dai/xem.mjs`, `kho-rules/dai/lo/k7-so-tay-hk1/`. Dải màu đầu Phần: `kho-rules/hinh/lo/k8-hk2-so-tay/dau-phan.mjs`.
- **Bốn khối một khuôn:** khối nào được Thùy duyệt bước 5a trước thì khuôn đó là khuôn chung, ghi vào mục 2b.8; khối sau theo.

### 2b.6 Sách bài tập (bước 6)

- Xếp đúng thứ tự sổ tay. **Mọi dạng của sổ tay đều có bài**, xếp dễ trước khó sau, không lấy hai câu chỉ khác số quá hai lần. Đầu mỗi nhóm in bảng phủ: dạng nào · bài nào · đề Hà Nội hỏi mấy lần.
- ✅ **Đếm theo NHÓM, mỗi nhóm khoảng 30 câu** (Thùy 19/12: *"1 buổi trên lớp phải 10 -15 câu, về nhà cũng thế, xong còn ôn tập thì phải tầm 30 câu chứ"*; thay mức 3–8 câu mỗi dạng). Chỉ áp cho Đại. Nhóm thiếu thì lấy thêm đề Hà Nội; hết câu thì báo tên nhóm và hỏi Thùy có soạn thêm không (lớp 7 đã được "Soạn thêm").
- Câu soạn thêm: đổi số, đổi bối cảnh từ câu đề Hà Nội cùng dạng, ghi rõ là tự soạn ở chỗ trường và năm, máy tính lại đáp số từ chính đề.
- **Không lấy lại câu mẫu của sổ tay**, trừ dạng chỉ còn đúng câu đó. Câu đề sai, mơ hồ, có hai đáp số thì loại và ghi mã; không tự sửa số liệu rồi vẫn ghi tên trường.
- **Mỗi câu phải giải ra đáp số trước khi đưa vào**, tốt nhất là viết phép thử bằng máy độc lập với cách giải tay (mẫu brief cho trạm: `k9-hk2-sach-bai-tap/brief.md`).
- 📝 Cuối mỗi chủ đề một mục tổng hợp: câu kéo qua nhiều dạng (bài rút gọn nhiều ý, bài 0,5 điểm cuối đề).
- Giữ dạng câu như đề gốc (trắc nghiệm vẫn là trắc nghiệm), in nguồn "(trường, năm học)". Bài nhiều ý in trọn một khối, đặt ở dạng học sau cùng.
- Bản cho Thùy duyệt ghi mã dạng cạnh từng ý, bản học sinh ẩn đi. Không dòng kẻ (§5b). **Khác Hình:** biểu đồ, bảng số liệu, đồ thị là dữ kiện của đề nên in ngay cạnh đề, không dồn cuối sách.

### 2b.7 Ghi kho và giải (bước 7, 8)

- Phần lớn câu đã ở kho: chỉ nối mã, không chèn lại. Câu mới ghi `da_duyet = false` kèm ĐỀ XUẤT dạng, không gán, không duyệt (`spec-giai-bai.md` §C6). Chạy thử trước, `--ghi` sau khi Thùy cho phép, ngoài 17–22 giờ, ghi xong đọc lại DB.
- Giải theo `spec-giai-bai.md` Phần A và mục khối, cùng lối với sổ tay đã duyệt. Câu kho đã có lời giải thì kiểm lại, không giải đè. Người kiểm không phải người giải.

### 2b.8 Bốn phiên chạy song song

- Mỗi khối một phiên, chung một thư mục repo. Phiên chỉ sửa tệp trong `kho-rules/dai/lo/k<khối>-hk2-*`, tệp `reports/` của khối mình, và thêm mục mới ở cuối `DEVLOG.md`. Commit đúng tệp của mình trong một lệnh; không `git add -A`, không đổi nhánh, không tạo worktree.
- Sửa công cụ chung (`scripts/so-tay/`, `scripts/kho/`) hoặc spec này: sửa nhỏ, thêm tuỳ chọn mới chứ không đổi cách chạy cũ, đọc lại tệp ngay trước khi sửa, commit ngay.
- Mỗi phiên chạy cùng lúc không quá 3 trạm con, vì bốn phiên dùng chung máy và chung DB.
- **✅ Khuôn chung đã duyệt (Thùy 19/12, sổ Đại 8 — "Chốt, soạn tiếp"):** mẫu `kho-rules/dai/lo/k8-hk2-so-tay/` (`xem.mjs`, `p1-phan-thuc.md`). Phần = chủ đề, dải màu riêng · nhóm bài = tiêu đề lớn gạch chân, mở bằng khung lý thuyết ngắn · **tên dạng trong card bo tròn cùng màu với Phần** (Thùy: "tên dạng theo t nên đặt trong 1 cái card bo tròn") · "Dấu hiệu nhận ra" một dòng, không đóng khung · Phương pháp ghi "Bước N:" · Chú ý nếu cần · câu mẫu ghi trường, loại đề, năm.

**Riêng từng khối** (đọc DB sáng 19/12, TRƯỚC khi sửa bản đồ; số dạng nay ở §2c.1):

| Khối | Chủ đề học kì 2 đã có trên bản đồ | Cần để ý |
|---|---|---|
| 6 | `NCD00288` Phân số (21 nhóm, 55 dạng) | **Chưa có chủ đề** Số thập phân (chương VII) và Dữ liệu, xác suất thực nghiệm (chương IX). Bước 4 phải đề xuất dựng hai chủ đề này, không chỉ soát. Thiếu tệp đề trên máy: cần danh sách nhờ người tải sớm. Luật giải cuối kì 2 chưa có |
| 7 | `NCD00273` Tỉ lệ thức (10 nhóm, 27 dạng) · `NCD00286` Biểu thức đại số và đa thức một biến (12, 46) · `NCD00287` Biến cố và xác suất (4, 17) | Đa thức và xác suất: chưa nhóm nào có lý thuyết chung. Thống kê chỉ có một dạng `NDB01349` nằm ở Số hữu tỉ |
| 8 | `NCD00280` Phân thức (3, 16) · `NCD00281` Phương trình và hàm số bậc nhất (5, 36) · `NCD00282` Xác suất (2, 14) · `NCD00283` Hình chóp (3, 10) · `NCD00279` Dữ liệu và biểu đồ (2, 6; sách tập 1 nhưng đề giữa kì 2 vẫn hỏi) | Hầu hết câu của đề cuối kì 2 và đề cương chưa có dạng. Hình chóp nằm ở bản đồ Đại và sổ tay Hình 8 học kì 2 không có (kiểm 19/12) ⇒ 📝 đưa vào sách Đại, đặt cuối |
| 9 | `NCD00161` Hàm số bậc hai, định lý Viète (8, 23) · `NCD00162` Tần số (2, 6) · `NCD00163` Xác suất (1, 3) · phần dùng phương trình bậc hai ở `NCD00159`, `NCD00165`, `NCD00192` | Ba chủ đề đầu chưa nhóm nào có lý thuyết chung. Câu cuối kì 2 chưa câu nào có dạng. Đề vào 10 hỏi cả năm: chỉ lấy câu thuộc học kì 2 |

---

## 2c. Đại 6, 7, 8, 9 học kì 2: đang ở đâu, mai làm tiếp từ đâu (tổng kết 19/12)

> **Thùy 19/12: "duyệt lần 1 tất cả 6 7 8 9 rồi. mai t sẽ phản biện sau".** Cả tám cuốn là **bản 1**: khung và nội dung được đi tiếp, chưa phải bản cuối.
> Bước 1–6 của §2b xong ở cả bốn khối. **Bước 7 (ghi kho) và bước 8 (giải) chưa khối nào làm, và chưa làm khi Thùy chưa phản biện xong**: sửa câu sau khi đã ghi kho hoặc đã giải là làm hai lần.

### 2c.1 Đã có gì

| Khối | Sổ tay | Sách bài tập | Câu đã gom (lọc trùng) | Bản đồ trên ERP |
|---|---|---|---|---|
| 6 | 3 Phần, 93 dạng, 213 câu mẫu, 129 trang | 1.205 bài, 156 trang | 3.661 | ✅ đã ghi bản mới |
| 7 | 4 Phần, 91 dạng, 174 câu mẫu, 120 trang | 1.235 bài, 171 trang | 2.377 | ❌ **vẫn là bản cũ**: 12 dạng của sổ chưa có trên ERP (§2c.4) |
| 8 | 5 Phần, 75 dạng, 171 câu mẫu, 130 trang | 916 bài, 174 trang | 1.768 | ✅ đã ghi bản mới |
| 9 | 6 Phần, 80 dạng, 173 câu mẫu, 147 trang | 889 bài, 160 trang | 1.860 | ✅ đã ghi bản mới |
| Cộng | 339 dạng, 731 câu mẫu | 4.245 bài | | |

Các Phần, theo thứ tự in:
- **6:** Phân số · Số thập phân · Dữ liệu và xác suất thực nghiệm.
- **7:** Tỉ lệ thức · Biểu thức đại số và đa thức một biến · Biến cố và xác suất · Dữ liệu và biểu đồ.
- **8:** Phân thức đại số · Phương trình bậc nhất và hàm số bậc nhất · Xác suất · Hình chóp · Dữ liệu và biểu đồ.
- **9:** Hàm số y = ax², phương trình bậc hai, định lí Viète · Giải bài toán bằng cách lập phương trình · Tần số · Xác suất · Bất đẳng thức, giá trị lớn nhất và nhỏ nhất · Bài toán thực tế.

Sách chưa có lời giải và chưa in đáp số. Sổ tay thì câu mẫu nào cũng có lời giải.

### 2c.2 Tệp ở đâu, sửa rồi dựng lại thế nào

| Thứ | Đường dẫn (`<k>` = 6, 7, 8, 9) |
|---|---|
| Trang xem | `reports/so-tay-dai-<k>-hk2.html` · `reports/sach-bai-tap-dai-<k>-hk2.html` (nút Bản duyệt / Bản học sinh) · `reports/ban-do-dai-<k>-hk2.html` |
| Bản in | `reports/So-tay-Dai-so-<k>-hoc-ki-2.pdf` · `reports/Sach-bai-tap-Dai-so-<k>-hoc-ki-2.pdf` |
| Bìa in riêng | `reports/bia-so-tay/Bia-…-Dai-so-<k>-Hoc-ki-2*.pdf` |
| Nguồn sổ tay | `kho-rules/dai/lo/k<k>-hk2-so-tay/p*.md` |
| Nguồn sách | `kho-rules/dai/lo/k<k>-hk2-sach-bai-tap/` |

**Không sửa tay tệp HTML, chỉ sửa nguồn rồi dựng lại:**
```
node kho-rules/dai/lo/k<k>-hk2-so-tay/thu.mjs            # thử lại đáp số câu mẫu
node kho-rules/dai/lo/k<k>-hk2-so-tay/xem.mjs            # dựng trang
node kho-rules/dai/lo/k<k>-hk2-so-tay/xuat-pdf.mjs
node kho-rules/dai/lo/k<k>-hk2-sach-bai-tap/xem.mjs      # dựng sách, tự kiểm trùng câu và thứ tự dạng
node kho-rules/dai/lo/k<k>-hk2-sach-bai-tap/xuat-pdf.mjs
```
- Câu chọn cho sách: khối 6 `chon.mjs` · khối 7 `chon.mjs` + `them.mjs` + `tu-soan.mjs` · khối 8 `chon.mjs` + `them.mjs` · khối 9 `chon-p*.json`, `chon-p5.mjs`, `them.mjs`. Đề viết lại và biểu đồ ở `sua.mjs` (khối 9 thêm `ve-p*.mjs`).
- Đổi số bài thì đổi cả bìa (bìa khối 9 in "889 bài"). Thêm, bớt, đổi câu mẫu của sổ tay thì dựng lại cả sách vì sách tránh câu mẫu.
- Bìa: `scripts/so-tay/xuat-bia.mjs` **luôn truyền `--khoi`, `--loai`, `--ten`**. Công cụ không có `--help`, thiếu tham số là nó xuất đè toàn bộ bìa cũ.
- Xuất từng PDF một, không chạy hai cuốn cùng lúc (quá hạn chờ).

### 2c.3 Chỗ bốn khối đang LỆCH nhau, chờ Thùy chọn một cách chung

| # | Việc | Đang thế nào |
|---|---|---|
| 1 | Nhóm thiếu câu thì có soạn thêm không | Khối 7 đã soạn 147 câu · khối 9 đã soạn 88 câu và lấy 126 câu kho BKdemy · khối 6, 8 chưa soạn câu nào |
| 2 | Cách ghi câu soạn thêm | Khối 7 "(Tự soạn)" · khối 9 "(BKdemy soạn thêm)", câu kho ghi "(BKdemy)" |
| 3 | Bìa | Sách khối 7 chưa có bìa · sổ tay khối 7, 9 đang có hai mẫu cơ bản và nâng cao, cần chọn một · khối 6, 8 đủ |
| 4 | Một bài có được chia sang trang sau không | Luật §5b mục 7 cho chia. Sổ 7 và sách 8 giữ trọn bài nên có trang trống 6–10 cm ở cuối |
| 5 | Đáp số ở cuối sách | Chưa cuốn nào có |
| 6 | Ô Góp ý trên trang xem | Chỉ hai trang khối 6 có |

**Mức kiểm đáp số của sách cũng khác nhau** (câu mẫu của sổ tay: khối 6, 9 máy tính lại đủ từng câu, khối 8 130 trên 171, khối 7 100 trên 174): khối 9 máy tính lại từng câu (câu chứng minh chỉ thử bằng số) · khối 7 máy chỉ tính lại 147 câu tự soạn, còn lại nhẩm tay · khối 6, 8 chủ yếu nhẩm tay. Vì vậy khả năng còn câu đề sai ở sách 6, 7, 8 cao hơn sách 9.

**Nhóm còn ít câu** (mức mong muốn khoảng 30):
- **6:** 1.9 18 · 1.13 21 · 1.15 24 · 1.18 15 · 1.21 1 · 2.2 23 · 2.3 26 · 2.5 15 · 2.9 15 · 2.12 13.
- **7:** bảy nhóm từng thiếu đã đủ sau khi soạn thêm.
- **8:** 2.5 10 · 4.1 6 · 4.2 4 · 4.3 15 · 5.1 25. Hai dạng 4.2.3, 4.2.4 (diện tích xung quanh, toàn phần hình chóp tứ giác đều) chưa có câu nào.
- **9:** mười ba nhóm dưới 20 bài: 2.3 19 · 2.4 18 · 2.7 19 · 5.3 19 · 6.1 13 · 6.2 10 · 6.3 8 · 6.4 14 · 6.5 13 · 6.6 13 · 6.7 9 · 6.8 7 · 6.10 16. Câu thực tế trong kho gần như chỉ đổi số nên muốn đủ thì phải soạn mới. Dạng 1.7.6 mới 3 bài.

**Sổ 9 dùng câu ngoài đề học kì 2:** phần Bất đẳng thức có 23 câu mẫu ghi "Câu của BKdemy", sách có 57 bài đề học kì 1 và lớp 8, vì đề học kì 2 không hỏi riêng phần này.

**Chưa cuốn nào có:** chương X lớp 7 (hình hộp chữ nhật, lập phương, lăng trụ đứng), không ở sổ Đại lẫn sổ Hình 7. Hình trụ, nón, cầu lớp 9 có chủ đề riêng, Thùy đã chốt không vào sách Đại.

### 2c.4 Việc còn nợ, theo thứ tự nên làm

1. **Thùy phản biện** tám cuốn và chọn sáu mục ở §2c.3 ⇒ sửa nguồn, dựng lại, xuất lại bản in.
2. **Bản đồ lớp 7 lên ERP** (chưa có lệnh ghi, mẫu `k9-hk2-ban-do/ghi-db.mjs`). Mười hai dạng có trong sổ mà ERP chưa có hoặc khác tên: 1.2.1 · 1.2.3 · 1.6.1 · 1.8.1 · 1.8.2 · 1.9.3 · 2.4.2 · 2.4.4 · 2.10.2 · 4.1.1 · 4.1.2 · 4.1.3 (Phần 4 là chủ đề mới). Câu 5794 đang gán nhầm, đúng là 3.3.3 rút thẻ. Ghi xong thì viết lại sổ phân dạng lớp 7.
3. **Lý thuyết trong sổ tay chưa đưa lên ERP.** Đọc DB 19/12, số dạng còn trống lý thuyết: khối 6 41 dạng (cả hai chủ đề mới) · khối 7 15 · khối 8 4 · khối 9 18. Nhóm còn trống lý thuyết chung: khối 6 16 · khối 7 20 · khối 8 0 · khối 9 27. Số khối 9 đếm cả sáu chủ đề có dính học kì 2 (94 dạng), gồm cả dạng học kì 1 không có trong sổ.
4. **Bước 7, ghi câu mới vào kho** chờ duyệt, theo §2b.7. Cần Thùy cho phép từng khối.
5. **Bước 8, giải sách bài tập:** mỗi khối một lô mẫu cho Thùy xem trước. Chỉ khối 9 và phần tự soạn của khối 7 có sẵn đáp số viết ra để đối chiếu; các câu còn lại phải giải và kiểm độc lập. Gặp câu đề sai thì bỏ khỏi sách, đánh số lại, sửa số bài trên bìa.
6. **Sửa câu sai trong kho** (§2c.5).
7. **Bản ABC** cắt từ bản này, sau khi bản S chốt.
8. Đổi tên `NDB03695` trên ERP: còn chữ "theo S, P", sổ in "Tính biểu thức đối xứng của hai nghiệm". Chờ Thùy.

### 2c.5 Câu sai tìm thấy khi làm sách (đã loại khỏi sách, CHƯA sửa trong kho)

- **6** (mã ở `k6-hk2-nguon`): n21.98 · pt001.101 · c097.17 · n28.14 · d017.5 · g061.4 · vNL02.3 · c093.8.
- **7:** 5779 · gt24-036 · 3377 · 3085 · tc23dc-070 · 2950 · 3198 · hht23dc-018 · nl23c-024 · hht23dc-001 · 3375 · tc23dc-076 · 4426 · kt25-001.
- **8:** HHC025240 · 4207 · 3752 · 4329 · 3560c · 4653 · 3670 · X-TM13656-1 · 4476 · 4452 · 4430 · 3905 · 4436d · 4428 · 3600 · 4513 · 3861 · 4151 · 4537b · 4659 · 4236 · 4175 · 3636 · 3904.
- **9:** mục `bo` trong `k9-hk2-sach-bai-tap/chon-p*.json`, có lý do từng câu. Đáp án kho sai: `T109080102032` (x² − 2x + 8 trên [1; 5]) ghi 18 và 7, đúng là 23 và 7.
- Khối 6, 7, 8 mới ghi lý do cho một số câu (`DEVLOG.md`, các mục 19/12), chưa đủ. Trước khi sửa kho phải mở từng câu đọc lại đề gốc, không sửa theo danh sách này.

### 2c.6 Hình học kì 2 (để biết, luật và việc ở `spec-hinh.md`)

Cùng ngày đã có bản in: **7** sổ tay 169 trang, sách 61 trang, lời giải 231 trang · **8** sổ tay dạng bài 93 trang, sách 76 trang · **9** sổ tay 201 trang, sách 115 trang. Tệp: `reports/` tên có "Hinh", nguồn `kho-rules/hinh/lo/k<k>-hk2-*`. Khối 6 chưa có sổ Hình học kì 2.

---

## 3. Luật trình bày lời giải

### 3.1 Chung
- **Không có dòng "Bài giải"** — vào thẳng lời giải (đỡ tốn dòng).
- **Một câu văn một dòng** — hết câu là xuống dòng, không viết đoạn văn liền.
- **Mỗi dòng chỉ suy ra MỘT lần:** `A ⇒ B`; `B ⇒ C` xuống dòng mới, bắt đầu bằng `⇒ C` (tự động, §6). Ngoại lệ: chuỗi **cực đơn giản**
  (toàn ký hiệu, không lời, không phân số, ngắn — vd `DE=2R ⇔ DE∥AB ⇔ OC⊥AB`) giữ một dòng.
- **Biến đổi dài không được gãy giữa chừng:** dài quá khổ thì xuống dòng **trước** dấu `=` (hoặc ⇔ ⇒ ≤ ≥), dòng sau bắt đầu bằng `= …` và thụt vào.
  Công thức ngắn không bao giờ bị bẻ đôi (cả cụm xuống dòng). Cả hai tự động (§6) — nguồn cứ viết một dòng.
- Dấu suy ra / tương đương viết **trong công thức** (`\Rightarrow`, `\Leftrightarrow`), không gõ ký tự "⇒" ngoài `$…$` (sẽ bị trơ cuối dòng).

### 3.2 Khuôn BƯỚC (mọi lời giải nhiều ý)
Cú pháp trong nguồn, ngay sau `Bài giải:`:
```
Gọi F là giao điểm của BC và Ax.          ← dòng mở đầu (nếu cần): in nghiêng
Bước 1: $OD\parallel BF$                   ← tên bước = ĐÍCH của bước, có khung mờ
- $DA=DC$, $OA=OC$ $\Rightarrow OD$ là trung trực của $AC$     ← gạch đầu dòng ◆
- …
Bước 2: …
Vậy …                                       ← dòng kết: in đậm, có ⟹ phía trước
```
- Chỉ **dòng tên bước** có khung mờ; phần diễn giải bên dưới không khung (Thùy 06/12).
- Dòng chỉ có bảng (`\begin{array}`) không có dấu ◆.
- Lời giải không có "Bước" nào thì hiện từng dòng như cũ (để phần chưa chuyển không vỡ).

### 3.3 Hình học — ký hiệu, ngắn gọn (mẫu: câu 11 Phần 6 K9)
- Chia **bước trước**: mỗi bước là một điều trung gian cần chứng minh; bên trong là các dòng siêu ngắn, **hướng làm**, không giải thích dài.
- Mỗi dòng: **điều đã có ⇒ điều suy ra (lý do ngắn)**. Dùng ký hiệu, hạn chế lời văn. Vd:
  `$IC\parallel DF$ $\Rightarrow\triangle BIC\backsim\triangle BDF$ $\Rightarrow\dfrac{IC}{DF}=\dfrac{BI}{BD}$`
- Lý do trong ngoặc ngắn nhất có thể: "(hai tiếp tuyến cắt nhau)", "(góc nội tiếp chắn nửa đường tròn)", "(Thales)", "(c.g.c)", "(đường trung bình)".
- **Lời giải bài toán chỉ dùng kiến thức trong sách giáo khoa (Thùy 18/12):** bổ đề không có trong sách (góc tạo bởi tiếp tuyến và dây, phương tích, dấu hiệu tứ giác nội tiếp, hệ thức lượng, mẹ con…) muốn dùng phải chứng minh ⇒ không ưu tiên, viết bằng **góc nội tiếp, góc ở tâm, tam giác đồng dạng**. Danh sách cấm: `spec-giai-bai.md` (mục K9). Phần Bổ đề của sổ tay vẫn có các bổ đề đó để học sinh nhìn ra hướng, kèm chứng minh cũng bằng kiến thức sách, và ghi rõ là không có trong sách. Bảng cách thay: `kho-rules/hinh/lo/k9-hk2-so-tay/brief-tram.md`.
- **Hình vẽ không được trông như trường hợp đặc biệt (Thùy 18/12):** tứ giác nội tiếp vẽ lệch hẳn, không giống hình chữ nhật; góc đang nói tới phải đủ to để nhìn.
- Bốn điểm cùng thuộc đường tròn (hai góc vuông chung cạnh huyền): K9 dùng **trung tuyến ứng với cạnh huyền** — gọi trung điểm cạnh huyền, chỉ ra cách đều 4 điểm (theo ví dụ Thùy đưa 06/12; câu 1, 2, 22 Phần Hình K9).
- Câu sau dùng kết quả câu trước: ghi "(câu N)" làm lý do.

### 3.4 Toán lời văn — 3 bước cố định (mẫu: Phần 2, 3, 5 K9)

| Loại bài | Bước 1 | Bước 2 | Bước 3 |
|---|---|---|---|
| Lập phương trình / hệ | Gọi ẩn và đặt điều kiện | Biểu diễn các phương trình theo yêu cầu của đề bài | Giải phương trình và kết luận |
| Lập bất phương trình | Gọi ẩn và đặt điều kiện | Biểu diễn các bất phương trình theo yêu cầu của đề bài | Giải bất phương trình và kết luận |
| Toán thực tế (tối ưu) | Gọi ẩn và đặt điều kiện | Biểu diễn đại lượng cần tìm lớn nhất, nhỏ nhất theo ẩn | Tìm giá trị lớn nhất, nhỏ nhất và kết luận |

- Bước 2 kết thúc bằng phương trình / bất phương trình / biểu thức đã lập; **giải để sang Bước 3**.
- Bảng (năng suất, chuyển động, kế hoạch–thực tế) đặt trong Bước 2, một dòng riêng.
- Khung `##PP` "Các bước giải chung" của Phần viết đúng 3 bước này, mỗi dòng bắt đầu "Bước N:" (không đánh số tự động).

### 3.5 Đại (căn thức, biến đổi) chưa theo Bước
- Vẫn một câu một dòng; biến đổi dài tự ngắt trước dấu bằng (§3.1). Muốn chuyển sang khuôn Bước thì chờ Thùy chốt từng Phần.

---

## 4. Hình

- **Mỗi câu Hình có hình RIÊNG** (Thùy 06/12), kể cả câu không vẽ thêm: hình = giả thiết đề + đúng các ký hiệu lời giải câu đó dùng;
  **điều vừa chứng minh tô đỏ**, đường phụ đỏ nét đứt. Không đặt hình chung ở đề bài. Nguồn: `[HÌNH: <id>]` ngay trước mỗi `##VD`.
- **Một câu chỉ có MỘT lệnh "Chứng minh"** (Thùy 14/12, câu 23 Hình lớp 7: "Sao lại có tận 2 cái chứng minh trong cùng 1 câu, phải tách ra làm 2"): bài gốc có hai ý, ý sau dựng thêm điểm / đường rồi mới chứng minh tiếp ⇒ mỗi ý một `##VD` riêng, có hình riêng; câu sau dẫn kết quả câu trước bằng `(câu N)`. Một lệnh "Chứng minh" kèm vài kết luận cùng giả thiết ("Chứng minh … , … và …") vẫn là một câu. Soát nhanh: đề của `##VD` nào có từ hai chữ "hứng minh" trở lên là phải tách.
- **Vị trí:** hình chèn **góc trên phải lời giải** (rộng 40% màn / 42% bản in), chữ lời giải chảy quanh hình; đề bài và khung "Câu N" full dòng;
  lời giải dài hơn hình thì phần dưới full dòng. Màn hẹp (điện thoại) hình nằm trên.
- **Vẽ bằng code, không cắt ảnh sách:** mỗi mô hình một file `hinh-<mô hình>.mjs` xuất `{ id: svg }`; nhãn điểm đặt bằng
  `scripts/anh/nhan_khong_de.mjs` (`boHinh` + `kiemSvg` — tên điểm không đè đường, ký hiệu vuông góc / bằng nhau). **kiemSvg 0 lỗi** mới dùng.
- **Tên điểm cùng cỡ ở mọi hình khi in:** hình khung rộng thì tăng cỡ chữ theo bề rộng (`co = 15 * max(1, rộng/270)`).
- Phần công thức có hình minh hoạ (vd hình tròn) dùng khuôn **gọn**: hình nhỏ 27% cột, xếp vừa số trang Thùy chốt (K9 Phần 4: 3 mục / trang đầu, 2 mục / trang sau).

---

## 5. Chữ & bản in

- **Phông:** chữ thường Times New Roman. **Chữ cái + số trong công thức cũng Times, cùng cỡ chữ thường** (Thùy 06/12 — phông KaTeX gốc bè, thấp, nhìn "dẹt"); ký hiệu (⇒ ⊥ ∥ ∽ căn, phân số, mũ góc) giữ phông công thức.
  Chữ tiếng Việt trong công thức (`\text{…}`, vd tiêu đề bảng) in bằng Times thật, không để bộ vẽ công thức tự ghép dấu (dấu sắc lệch).
- **Cỡ:** màn 17px · in 11,5pt (Thùy 06/12 giảm một cỡ).
- **Khổ A4, in 2 mặt đóng quyển:** lề gáy 30 mm (trang lẻ gáy trái, trang chẵn gáy phải), ngoài 15 · trên 26 · dưới 22 mm. Đầu trang logo BK + tên sổ tay; chân trang số trang + địa chỉ BK. Mỗi Phần mở bằng masthead (khung in BK hiện hành).
- **Ngắt trang:** một câu **được chia 2 trang** — không giữ cả câu trên một trang làm trống trang (Thùy 06/12). Chỉ giữ: hình không cắt đôi · tên bước không đứng trơ cuối trang · tiêu đề mục + đề bài + câu đầu không trơ cuối trang.
- **Soát trước khi in:** `xuat-pdf.mjs` dựng thử ở bề rộng vùng in thật và liệt kê công thức còn gãy dòng — phải **0** (trừ hệ `cases` nhiều dòng — báo nhầm); xem tận mắt vài trang (`pdftoppm`).
  Lời giải nằm cạnh hình (cột chữ hẹp ~55%) dễ gãy hơn: tách dòng biến đổi tại dấu quan hệ (dòng sau mở bằng `=`, `\Leftrightarrow`, `\ge`…), dòng nối tiếp có tích phân phải giữ `\displaystyle`.
  *(Trước 10/12 bộ soát đo ở bề rộng 165 mm mà bản HTML coi đó là màn điện thoại ⇒ hình không nằm cạnh chữ ⇒ bỏ sót gãy dòng cạnh hình; đã sửa: kiểu điện thoại chỉ áp `@media screen`.)*

---

## 5b. Logic trình bày chung — MỌI sổ tay (Thùy chốt 17/12)

Áp cho **mọi** sổ tay: sổ tay kiến thức (bản HTML / PDF chuẩn và bản trên ERP — chuyên đề có mục văn bản, in qua `PrintView`) **và** sổ tay bài tập
(`tai_lieu loai='so_tay'`, soạn ở màn đề thi, in qua `DeThiPrintView` — `spec-builder.md` §7b). Luật bản in chi tiết: `spec-in-tai-lieu.md` §5.8–§5.9.

**Gốc của mọi luật dưới đây: sổ tay là tài liệu để ĐỌC** (kiến thức + bài mẫu + cách giải, học sinh giữ lâu, đóng quyển), **không phải phiếu làm bài**.
Học sinh làm bài ra vở / giấy riêng. Thứ gì chỉ có nghĩa khi giấy là chỗ làm bài thì sổ tay không có.

1. **Không dòng kẻ / dòng chấm để viết** (Thùy 17/12: *"tất cả sổ tay trên ERP không có dòng chấm chấm, bỏ khỏi builder luôn"*):
   - Bản in không kẻ dòng ở **mọi** chế độ ("Chỉ đề" lẫn "Đề + lời giải"), mọi loại câu (tự luận, trả lời ngắn, bài Hình–Luyện cả bài).
   - Builder sổ tay **không có ô đặt dòng**: không ô "dòng" từng câu, không ô "Dòng kẻ · cả phần", không ô "dòng" của thẻ bài Hình–Luyện.
   - Số dòng đã đặt tay trước 17/12 vẫn nằm trong `cau_hinh.btvnLinesByCau` (đo 17/12: 8 sổ tay bài tập · 2 sổ tay kiến thức đều 0 câu có số dòng — dòng chấm trước đây là số MẶC ĐỊNH 4 dòng của câu tự luận / bài Hình–Luyện) — không xoá, bản in bỏ qua.
   - Khi bài của sổ tay được dùng lại ở tài liệu khác (BTVN, ET, giáo trình…) thì dòng kẻ theo luật của tài liệu đó, không theo sổ tay.
2. **Không ô Họ và tên · Lớp · SBD · Điểm** ở đầu trang. Chỗ ghi tên chỉ có ở **BÌA** (§1, khung dòng chấm của bìa là chỗ DUY NHẤT của sổ tay có dòng chấm).
3. **Mặc định đề + lời giải**, lời giải nằm ngay dưới đề của bài đó (builder sổ tay bài tập mở sẵn lời giải). Bản "Chỉ đề" chỉ bỏ lời giải, không thêm gì vào chỗ trống.
4. **Đánh số:** sổ tay bài tập in "Bài N. (nguồn)", N đếm liên tục cả sổ, mục không đếm lại · sổ tay kiến thức in "Câu N" ở khung `##VD`, Đại và Hình đếm riêng (§1).
5. **Nguồn bài:** có thì in sau số bài (`fn_tl_nguon_cau`); không có thì để trống, không bịa.
6. **Hình:** bài Hình in hình bên phải đề, đề các ý ở cột trái, lời giải từng ý in DƯỚI cả khối · sổ tay kiến thức: hình góc trên phải lời giải (§4).
7. **Ngắt trang:** một bài được chia sang trang sau, không đẩy cả bài sang trang mới để lại khoảng trắng (§5) — khối không xé chỉ bọc phần đề (`spec-in-tai-lieu.md` luật khối nguyên tử).
8. **⭐ Khung lý thuyết NGẮN, NHÌN LÀ HIỂU** (Thùy 19/12, sổ Hình 7: *"Phần này nhiều chữ quá… phải nhìn phát hiểu luôn… ngắn gọn như AH : đường vuông góc, AB : đường xiên… liền tù tì toàn text ko ai muốn đọc… viết dài thì khác gì sách giáo khoa"*).
   Áp cho `##TC` · `##CY` · `##NX` · `##PP` ở mọi Phần, mọi khối:
   - Mỗi dòng là **kí hiệu → nghĩa** hoặc **điều đã có → điều suy ra**, viết trong nguồn bằng dấu ` :: `: `$AH$ :: đường vuông góc` · `$HB=HC$ :: $\Rightarrow AB=AC$, và ngược lại`. Công cụ xếp thành hai cột thẳng hàng.
   - Một dòng một ý, vừa một dòng in; khung thường 2–6 dòng. Kí hiệu phải **khớp với hình đặt cạnh khung** — hình nói hộ chữ, không tả lại hình bằng câu văn.
   - Không chép định lí kiểu sách giáo khoa ("Trong các đường xiên và đường vuông góc kẻ từ một điểm…"), không cặp "Giả thiết: … Kết luận: …", không nói một ý hai lần (một lần bằng lời, một lần bằng kí hiệu). Định lí thuận và đảo để hai dòng cạnh nhau hoặc ghi "và ngược lại".
   - Ngắn nhưng **không bỏ điều kiện**: định lí cần vuông góc, cần điểm nằm trong góc… thì có dòng "Có sẵn :: …".
   - **Lời giải và chứng minh thì ngược lại: viết đầy đủ như bài làm thật**, không rút gọn theo luật này.
   - Kiến thức đã học từ kì trước: **một ví dụ cho mỗi trường hợp** là đủ, để nhìn lại cách trình bày chuẩn.
9. **⭐ "Bài tập áp dụng", không chú thích linh tinh** (Thùy 19/12: *"bỏ mấy cái kiểu Gặp trong phần nào đi… đây là sách học"*; *"muốn có dòng đó để học sinh luyện cũng ok — ghi là bài tập áp dụng"*):
   - Bỏ các khung và dòng kiểu "Gặp trong Phần 3", "Chứng minh ở Bổ đề 1", "Trong lời giải sẽ ghi gọn là…", "Cách nghĩ…".
   - Muốn trỏ câu để luyện thì đặt ở **cuối mục** khung `##NX Bài tập áp dụng`, bên trong **chỉ có số câu** ("Câu 30, 55, 85."), xếp tăng dần; mục có nhiều loại thì mỗi loại một dòng ("Loại 1: câu 164."). Không kèm lời giải thích.
   - Câu đưa vào phải **thật sự dùng** phương pháp / bổ đề của mục đó trong lời giải (mở lời giải ra đối chiếu). Viết bằng `@A1.6` để số câu tự đổi khi thêm bớt câu.

**Code (17/12):** một chỗ quyết định dòng kẻ cho mọi tài liệu in qua màn đề thi (đề thi · đề cương · sổ tay) = `deKhongKeDong` (luôn đúng) + `dongCuaCauDe`
(`src/lib/dethi.ts`); bài Hình–Luyện trong sổ tay in `BaiHinhIn` với `lines = 0`; builder `KhoDeThi.tsx` không còn ô dòng, thẻ bài Hình–Luyện gọi
`BaiLuyenXem … khongDong`. Sổ tay kiến thức trên ERP (chuyên đề) vốn in kiểu danh sách, không kẻ dòng. **File PDF đã lưu sẵn trước 17/12 (nút 🔗 Copy link)
vẫn còn dòng chấm cho tới khi dựng lại link** (`spec-in-tai-lieu.md` §6 — đổi khuôn in ⇒ dựng lại link cả loại). 17/12 có 3 sổ tay bài tập đã có link:
Sổ tay lớp 9 · Sổ tay nâng cao 9 · Sổ tay toán 12 — dựng lại sau khi deploy bản này (chờ lệnh).

---

## 6. Công cụ (dựng HTML + xuất PDF + ghi DB: `scripts/so-tay/` chung, mỗi cuốn một file cấu hình)

| File | Việc |
|---|---|
| `*.md` | Nguồn nội dung (thẻ §1, khuôn Bước §3). Hình nâng cao: `kho-rules/hinh/lo/k9-so-tay-mo-hinh/m9.md`, `m2t.md` |
| `hinh.mjs` | Gom hình: hình Phần cơ bản vẽ tại chỗ + import `hinh-m9.mjs`, `hinh-m2t.mjs` |
| `scripts/so-tay/xem.mjs` | **Công cụ chung (tách 10/12, khi làm K12)** — hàm `dungSoTay(cauHinh)`; mỗi cuốn có `xem.mjs` cấu hình trong thư mục của nó (nguồn, tên file ra, tiêu đề bìa, hình, ảnh có sẵn `[ẢNH: khoá]` từ `anh.json`, Phần khuôn gọn). Phương án trắc nghiệm `A. … D. …` cuối đề tự xếp 4 / 2 / 1 cột. Bản K9 dựng ra giống hệt từng byte như trước khi tách. Dựng HTML xem thử vào `reports/`. Làm hết phần "tự động" của §3, §5: khuôn Bước (`dungLoiGiai`), một lần suy ra / dòng (`tachSuyRa`), ngắt trước dấu bằng (`ngatBang`, ước độ dài, ngưỡng 72), công thức ngắn không bẻ (`.ct-ngan`), chữ Việt trong công thức (`VNQ<k>Z` → `span.vn`), `[ĐẾM CÂU LẠI]`, hình góc phải (`.giai`/`.giu`/`.hinh-phai`) |
| `scripts/so-tay/xem.mjs` — thêm 11/12 | `mucLuc: true` ⇒ **mục lục ở đầu ruột (trang 1 khi in — bìa in riêng từ 13/12)**, liệt kê Phần + mục, bấm là nhảy tới — Thùy 11/12: sổ tay nào cũng cần mục lục · `canh` = tên file ghi cạnh nguồn (không đè bản khác dùng chung file nguồn đầu) · hình có `data-w="NN"` trên `<svg>` ⇒ hình cạnh lời giải rộng NN% (mỗi hình tự chọn cỡ; mặc định 40%). Không bật ⇒ HTML y như cũ |
| `scripts/so-tay/xuat-pdf.mjs` — thêm 11/12 | Sổ tay có mục lục ⇒ **tự điền số trang vào mục lục**: xuất thử trong bộ nhớ với dấu mốc ẩn ở mỗi tiêu đề, đọc lại bằng `pdfjs-dist`, điền số rồi xuất thật; thiếu mục nào thì dừng. Trang 1 mục lục · từ trang 2 nội dung (từ 13/12 ruột không còn trang bìa — bìa in riêng). **Đơn vị viết TRONG công thức** (`$5\text{ cm}$`, `…\ (\text{cm}^2)$`) — viết ngoài thì rớt dòng một mình cạnh hình |
| `scripts/so-tay/kiem-html.mjs` | Mở HTML bằng Chrome ở 900 / 760 px: báo dòng tràn khung, link mục lục hỏng, hình sai cỡ; có thư mục ảnh ⇒ chụp trang đầu + phần bài tập để soát bằng mắt. Phải "Đạt" trước khi đưa Thùy duyệt |
| `scripts/so-tay/xem.mjs` — thêm 11/12 (Sổ tay Hình 8) | **Bài nhiều ý mà sổ tay chỉ giải MỘT ý** (Thùy 11/12, Hình 8: "không cần giải ý a, b, chỉ giải ý cuối là ý nâng cao"): khung `##VD` in đủ đề các ý, dòng của ý được giải mở bằng `(*) ` ⇒ nhãn ý in đậm đỏ; lời giải chỉ của ý đó, kết quả ý trước ghi "(ý a)". Một bài = một câu, một hình cho ý được giải. Mẫu: `kho-rules/hinh/lo/k8-so-tay-hinh/` (`so-tay-hinh-8.md`, `hinh.mjs` — mỗi hình có câu `kiem(…)` thử bằng số điều phải chứng minh, `xem.mjs`) |
| Mẫu Số học nâng cao lớp 6 — 12/12 (bản xem thử, chờ Thùy duyệt) | `kho-rules/dai/lo/k6-so-tay-nang-cao/` (`so-tay-nang-cao-6.md`, `xem.mjs`, `xuat-pdf.mjs`): 30 câu của "Sổ tay nâng cao 6" trên ERP xếp theo cách làm, mỗi mục một `##TC` (kiến thức + "Cách dùng"), lời giải 2 Bước; viết kiểu lớp 6 — phép nhân dấu chấm, chia hết `\ \vdots\ `, cặp số `(a;b)`, không dùng đồng dư. Tập nghiệm dài quá một dòng thì rút gọn bằng lời (bộ soát PDF báo "công thức bị gãy dòng"). **Bổ sung 14/12: 47 câu, 16 mục — Thùy duyệt, ĐÃ GHI ERP 14/12** (tài liệu Chuyên đề "Sổ tay nâng cao Toán 6", `d1ea5e15-2722-4ab3-b165-e5f7c17e14ad`, 4 Phần + 16 mục văn bản, **đã bật hiện trên app học sinh 14/12** (Thùy "Bật luôn"); ghi bằng `ghi.mjs` của cuốn này, sửa nội dung về sau: sửa nguồn md rồi `--cap-nhat`; tài liệu `so_tay` "Sổ tay nâng cao 6" 30 câu là sổ tay bài tập, không đụng) — thêm 17 câu cho các dạng nâng cao của kho lớp 6 (chủ đề Tính chia hết, Số nguyên) chưa có trong sổ tay, 12 câu lấy từ ba đề cương cập nhật 11–13/12 (Nam Từ Liêm · Lương Thế Vinh · Lômônôxốp); hai mục mới: 2.3 biểu thức chia hết cho biểu thức · 3.2 số dư khi chia cho 5 (và 2.4 thêm cách "chia hết cho p mà không chia hết cho p²"). Thùy bỏ ba mục đã thử thêm: tích các số tự nhiên liên tiếp · tìm số để biểu thức là số chính phương · giá trị lớn nhất, nhỏ nhất — không đưa lại. Bài chia hết trong tập số nguyên lấy cả ước âm. |
| `scripts/so-tay/ve-hinh.mjs` — tách 13/12 (khi làm K7) | **Bộ vẽ hình dùng chung** (lấy nguyên từ `hinh.mjs` của Sổ tay Hình 8, hình K8 dựng ra không đổi): `ve(P, {...})` theo toạ độ toán + `giua · doiXung · chan · cat · keo · vuongGoc · thangHang · kiem`; nét `doan · dam · nhat · do · net · daGiac`, ký hiệu `vuong · gach · goc`, thêm `vung` (tô nền một tam giác / đa giác — cặp tam giác bằng nhau) và `cheo` (dấu ×). File hình của mỗi cuốn chỉ còn toạ độ + câu `kiem(…)`; không chép bộ vẽ sang thư mục khối mới |
| Mẫu Sổ tay kiến thức lớp 7 — 13/12; **Thùy duyệt + xuất PDF 14/12** (`reports/So-tay-kien-thuc-Toan-7.pdf`, 47 trang; chưa ghi ERP) | `kho-rules/dai/lo/k7-so-tay-hk1/` (`dai.md`, `hinh.md`, `hinh.mjs`, `xem.mjs`, `xuat-pdf.mjs`): 36 câu của "Sổ tay lớp 7" trên ERP; phần Hình bổ sung từ "Chuyên đề tuyển tập Hình 7 — Cuối kì 1" (118 bài, xếp theo giả thiết) thành 6 bài toán, 38 câu. **Hình: bài cùng giả thiết gộp thành MỘT bài toán (một mô hình)** — khung `##TC Đề bài` nêu giả thiết chung một lần, mỗi câu hỏi của các bài gốc thành một `##VD` có hình riêng, tên điểm đổi về một bộ thống nhất; câu trùng giữa các bài chỉ giữ một; cách cho giả thiết khác của bài gốc ghi ở khung `##NX Cách cho khác`. Khung `##CY Đề xuất gộp` (bài gốc nào → câu nào, đổi tên điểm gì) chỉ để duyệt, **bỏ trước khi xuất PDF** — không xoá hẳn: tách sang tệp riêng không dựng (K7: `hinh-nguon-goc.md`, 14/12) để còn lần lại bài gốc khi ghi ERP. **Tiêu đề Phần (`# PHẦN …`) không viết công thức `$…$`**: dòng Phần của mục lục in xếp theo hàng ngang nên công thức bị tách thành ô riêng, hở chữ ("TÌM  x  . SỐ NGUYÊN") — viết chữ thường. **Đại: không đặt ẩn phụ cho biểu thức chứa giá trị tuyệt đối** — đánh giá trực tiếp trên $|x+1|$, $|x+2|+|x-1|$… (Thùy 13/12, câu 9 và câu 11 — nay là câu 9 và câu 12). **Bổ sung 13/12 từ hai đề cương mới cập nhật (ALPHA, Tây Mỗ 2026–2027): Đại 25 → 28 câu, Hình 38 → 42 câu.** **14/12 (sau khi đã xuất PDF): tách câu 23 Hình thành câu 23 + 24 ⇒ Hình 43 câu, bản in mới `reports/So-tay-kien-thuc-Toan-7-v2.pdf` (47 trang).** Câu mới của một bài toán Hình nối vào CUỐI bài toán đó; ý mới trùng giả thiết thì thêm vào câu đang có hoặc vào khung `##NX` cách cho khác, không mở bài toán mới. Chèn câu ⇒ đổi số một lượt cả `(câu N)` trong md lẫn id hình `k7-m<bài>-c<câu>` trong `hinh.mjs`. Tỉ lệ thức, dãy tỉ số bằng nhau KHÔNG đưa vào (ngoài phạm vi học kì 1 của BK) |
| Sổ tay **NÂNG CAO** Đại số 8 — **bản sửa 14/12 chờ Thùy xem** (`reports/so-tay-nang-cao-dai-k8.html` → `reports/So-tay-nang-cao-Dai-so-8-v2.pdf`, 39 trang: 5 Phần = 5 chuyên đề của bản đồ, 30 mục = 30 dạng của bản đồ, 55 câu, không còn hình; bản 61 câu Thùy duyệt trước đó là `reports/So-tay-nang-cao-Dai-so-8.pdf`, đã bị thay; danh sách bài trên `reports/so-tay-dai-k8-de-xuat.html`, bỏ nhóm Lập biểu thức đại số và các bài toán thực tế; bìa in riêng `reports/bia-so-tay/Bia-So-tay-Toan-8-nang-cao.pdf`; chưa ghi ERP) | `kho-rules/dai/lo/k8-so-tay-dai/` (`chup.json`, `chon.txt`, `de-xuat.mjs` = bước lọc bài · `phan-1-3.md`, `phan-4-5.md`, `xem.mjs`, `xuat-pdf.mjs` = sổ tay · `da-bo-toan-thuc-te.md` + `hinh.mjs` = sáu bài toán thực tế đã bỏ, giữ lại, không dựng). **⭐ TÊN PHẦN, TÊN MỤC LẤY TỪ BẢN ĐỒ KIẾN THỨC, KHÔNG TỰ ĐẶT (Thùy 14/12: "m đừng đặt tên theo ý m, ưu tiên đặt tên theo bản đồ kiến thức") — Phần = chuyên đề của bản đồ, mục = dạng của bản đồ, tên nguyên văn (chỉ sửa lỗi gõ), thứ tự theo bản đồ; bài không khớp dạng nào thì xếp vào dạng gần nhất của bản đồ, không đặt dạng mới. Bản đầu tôi tự gom 4 Phần và 24 mục tên tự đặt, bị trả về. Áp cho sổ tay Đại số mọi khối. Sổ tay nâng cao Đại số KHÔNG lấy bài toán thực tế (Thùy 14/12).** **Công thức dài trong ĐỀ BÀI viết ở dòng riêng của đề (xuống dòng trong nguồn) — để liền câu dẫn thì gãy dòng khi in; điều kiện của ẩn cạnh hình viết `, $x>1$` thay cho `($x>1$)` — dấu ngoặc mở bị bỏ lại cuối dòng.** **Dòng `[HÌNH: id]` phải là một đoạn RIÊNG (dòng trống ngay sau) — viết liền với `##VD` thì cả câu bị nuốt mất, công cụ không báo lỗi.** **Sổ tay Đại số của một khối = sổ tay NÂNG CAO: chỉ lấy bài từ các Chuyên đề nâng cao, KHÔNG lấy chuyên đề ôn thi cơ bản (Thùy 14/12 — lượt đầu tôi đọc cả chuyên đề ôn thi HKI 246 câu, bị trả về).** Nguồn: "Chuyên đề nâng cao Đại số 8" (49 câu) + "Chuyên đề nâng cao Đại số 8 — Cuối kì 1" (55 câu) + cây bản đồ lớp 8. **Bước lọc bài làm TRƯỚC khi viết sổ tay**: xếp từng câu vào dạng của bản đồ, mỗi dạng giữ 1–3 bài (tiêu biểu · đặc biệt · cân nhắc), câu trùng hoặc cùng khuôn chỉ khác số thì gộp, câu hỏng thì loại kèm lí do — `de-xuat.mjs` tự kiểm mỗi câu nằm đúng MỘT chỗ và mỗi bài vào đúng MỘT mục sổ tay. 104 câu → 55 bài (27 tiêu biểu · 17 đặc biệt · 11 cân nhắc), gộp 22, loại 27 (kể cả 7 câu Lập biểu thức đại số và 15 câu toán thực tế Thùy bỏ 14/12); chia 5 Phần theo chuyên đề của bản đồ (Rút gọn biểu thức · Các bài toán nâng cao về Đa thức · GTLN - GTNN của biểu thức · Các bài toán biến đổi đặc biệt về hằng đẳng thức · Các bài toán nâng cao về PTĐTTNT). **Bài "rút gọn rồi chứng minh chia hết với mọi n" xếp vào dạng "Bài toán về chia hết" của Phân tích đa thức thành nhân tử (NDB03054), KHÔNG xếp vào "Rút gọn biểu thức" dù kho đang gán vậy (Thùy 14/12)**. `chup.json` còn chứa 246 câu cơ bản và `kiem-dap-an.py` (sympy, 5 đáp án clone sai) là của lượt đầu — không dùng cho sổ tay |
| `scripts/so-tay/xuat-pdf.mjs` | **Công cụ chung (tách 10/12, khi làm K12)** — hàm `xuatPdf({ nguon, dich, dauTrang, tenPhan, nhanPhan?, cssThem? })`: PDF A4 từ HTML (puppeteer), lề gương, đầu/chân trang, masthead Phần, soát gãy dòng; **không in bìa** (13/12 — bìa là file riêng, `scripts/so-tay/xuat-bia.mjs`). Mỗi cuốn có `xuat-pdf.mjs` cấu hình (K9 xuất ra giống hệt bản cũ: cùng số trang, chữ trùng khớp). `cssThem` = CSS in riêng một cuốn (K12: khung kiến thức dài được chảy qua trang) |
| K9 tách hai quyển (Thùy 11/12) — quyển nâng cao dựng 13/12 | **Sổ tay cơ bản** = `xem-co-ban.mjs` + `xuat-pdf-co-ban.mjs` (4 Phần + bài tập hình tròn). **Sổ tay nâng cao** = `xem-nang-cao.mjs` + `xuat-pdf-nang-cao.mjs`: CHỈ Đại số nâng cao (`nang-cao-dai.md`) + hai Phần Hình nâng cao (`m9.md`, `m2t.md`), có mục lục, KHÔNG gồm 4 Phần cơ bản — Thùy bảo "xuất PDF sổ tay nâng cao" là xuất quyển này, không phải bản đủ 7 Phần. File nguồn còn ghi "PHẦN 5 · 6 · 7" (dùng chung với bản đủ 7 Phần); quyển nâng cao đánh lại thành Phần 1 · 2 · 3 lúc dựng bằng `suaNguon(md)` của `scripts/so-tay/xem.mjs` (sửa nguồn đã ghép trước khi dựng, không đụng file nguồn). Câu Đại đếm 1 → 17, câu Hình đếm lại 1 → 91. **Sổ tay Hình nâng cao** (15/12, quyển chỉ có Hình) = `kho-rules/hinh/lo/k9-so-tay-mo-hinh/xem-hinh-nang-cao.mjs` + `xuat-pdf-hinh-nang-cao.mjs`: `m9.md` + `m2t.md`, Phần 1 · 2, 91 câu, cùng file nguồn với quyển nâng cao (sửa nguồn thì dựng lại cả hai) |
| `scripts/so-tay/ghi.mjs` | **Công cụ chung (tách 14/12, khi ghi cuốn Toán 6)** — hàm `ghiSoTay({ thuMuc, nguon, ten, mon, khoi, tenPhan, hinh?, hienHS? })`: ghi DB (Chuyên đề + Phần + mục `van_ban`), mặc định chỉ kiểm; `--ghi` · `--them-phan` · `--cap-nhat`. Mỗi cuốn có `ghi.mjs` cấu hình trong thư mục của nó (K9: `kho-rules/dai/lo/k9-so-tay-hk1/ghi.mjs`, kết quả kiểm giống hệt trước khi tách · K6: `kho-rules/dai/lo/k6-so-tay-nang-cao/ghi.mjs`). `hienHS: false` ⇒ tạo xong chưa hiện trên app học sinh |
| `cho-erp/` | Bản vá ERP đã viết, chưa áp (§7) |
| Sổ tay **Hình học kì 2 — Toán 9** — 16/12, 241 câu; 19/12 xuất PDF 201 trang và sách bài tập 283 bài ở `kho-rules/hinh/lo/k9-hk2-sach-bai-tap/` (chưa ghi ERP) | `kho-rules/hinh/lo/k9-hk2-so-tay/` (`bo-de.md` + `a1 a2 b1 b2 c d ef .md`, `hinh-*.mjs`, `xem.mjs`; dựng: `node kho-rules/hinh/lo/k9-hk2-so-tay/xem.mjs [nhóm]` → `reports/so-tay-hinh-9-hk2.html`). Nội dung = 6 mô hình A–F của đề xuất `kho-rules/hinh/lo/k9-hk2-mo-hinh/de-xuat.html` (Thùy "OK" 16/12), 28 bài toán, 241 câu, mỗi câu một hình (19/12 thêm 33 câu: bài toán A7, B7, C6, D3 — `a7 b7 c6 d3 .md`, hình ở `hinh-them.mjs`). **⭐ Phần 1 "Các bổ đề hay dùng" (Thùy 16/12: "phải tổng kết các Bổ đề hay dùng — kiến thức dùng ở mọi bài")**: 11 bổ đề, mỗi bổ đề = `##TC Bổ đề k` (phát biểu) + `##NX Nhận ra khi nào` + hình + `##VD Chứng minh` (không đếm câu); lời giải các Phần sau trích bổ đề bằng TÊN trong ngoặc — "(phương tích)", "(mẹ con)", "(tam giác xoay)", "(cặp trung điểm)"… — không chứng minh lại (bảng tên trích ở `brief-tram.md`). Trỏ câu viết `@A1.3` (câu thứ 3 của Bài toán A1), `xem.mjs` đổi ra số câu lúc dựng ⇒ soạn song song nhiều trạm không phải biết số câu toàn cuốn. Đầu vào mỗi bài toán cho trạm: `vao/<id>.md` (từ `xuat-vao.mjs`) |
| Công cụ chung — thêm 16/12 | `scripts/so-tay/xem.mjs`: **`##VD <nhãn>`** (vd `##VD Chứng minh`) ⇒ khung mang nhãn đó, KHÔNG đếm làm Câu (`##VD` trơn như cũ — mọi sổ tay cũ dựng ra không đổi). `scripts/so-tay/ve-hinh.mjs`: `.tron(O, r)` · `.cung(O, r, độ0, độ1)` · `.tronNet(I, r)` (đường tròn kẻ thêm, đứt đỏ) + `vien(O, r)` (đưa vào `them` để khung chứa trọn đường tròn) — sổ tay Hình có đường tròn dùng bộ vẽ chung, không viết bộ vẽ riêng như `hinh-m9.mjs` |
| Công cụ chung — thêm 19/12 | `scripts/so-tay/xem.mjs`: dòng `kí hiệu :: nghĩa` trong khung `##TC`, `##CY`, `##NX` (chưa có ở `##PP`) ⇒ hai cột thẳng hàng, cột trái in đậm (§5b mục 8; dòng không có ` :: ` như cũ) · `rongHinhGon: 36` ⇒ bề rộng hình (%) ở khuôn gọn, mặc định 27 · `thutDieuKien: true` ⇒ thụt các dòng điều kiện sau "Xét … có:". Mẫu: `kho-rules/hinh/lo/k7-hk2-so-tay/` |
| Công cụ chung cho sổ tay ĐẠI học kì 2 — 19/12 | `scripts/so-tay/khuon-dai.mjs`: khuôn đã duyệt ở §2b.8 (card tên dạng, dòng nguồn câu, dấu hiệu nhận ra, mục lục bốn tầng). Mới có lớp 9 dùng; lớp 6, 7, 8 còn khuôn riêng trong `xem.mjs` của mình ⇒ **đổi khuôn chung phải sửa cả bốn chỗ** · `xuat-pdf.mjs` thêm `mocCuoi: true` (sổ dùng `khuon-dai` phải bật, không thì mục lục lệch trang) và `nhanSo` (số trên khung đầu Phần) · `xuat-bia.mjs` thêm `--tua --nhan --mota --cua --ten` (bìa sách bài tập) · soát mục lục khớp trang thật: `kho-rules/dai/lo/k7-hk2-so-tay/soat-muc-luc.mjs` · biểu đồ, đồ thị vẽ bằng code: `bieu-do.mjs`, `hinh.mjs` trong thư mục sổ tay từng khối |
| Bẫy khi dựng và in — gặp 19/12 | `[HÌNH: id]` viết liền `##VD` là cả câu bị nuốt ⇒ `xem.mjs` phải so số câu nguồn với số câu trên trang · CSS cho điện thoại phải là `@media screen and (max-width…)`, thiếu `screen` là ăn vào bản in · trang có sẵn `@page` thì in ra hai số trang · số thập phân trong công thức viết `2{,}5`, viết "2,5" là hở chữ · đơn vị cm, km/h phải để chữ đứng · trường `nam` của đề: kiểm là năm đầu hay năm cuối của năm học trước khi in nguồn |

Lệnh (K9):
```
node kho-rules/dai/lo/k9-so-tay-hk1/xem.mjs so-tay-hk1.md,nang-cao-dai.md,../../../hinh/lo/k9-so-tay-mo-hinh/m9.md,../../../hinh/lo/k9-so-tay-mo-hinh/m2t.md so-tay-k9-day-du.html
node kho-rules/dai/lo/k9-so-tay-hk1/xuat-pdf.mjs reports/so-tay-k9-day-du.html So-tay-kien-thuc-HK1-Toan-9-ban-in-<ngày>.pdf
```

**Làm khối mới:** dựng HTML + xuất PDF đã chung (K12: `kho-rules/dai/lo/k12-so-tay/xem.mjs`, `xuat-pdf.mjs`). Ghi DB cũng đã chung từ 14/12 (`scripts/so-tay/ghi.mjs`): khối mới viết một file cấu hình `ghi.mjs` (tên sổ, khối, danh sách nguồn, tên Phần, file hình, có hiện trên app học sinh ngay không) —
không chép thư mục K9 rồi sửa (hai bản công cụ = hai bộ luật trình bày lệch nhau). Nguồn khối mới đặt ở `kho-rules/<nhánh>/lo/k<khối>-so-tay-hk<k>/`.

---

## 7. Việc ERP còn nợ (làm khi Thùy chốt "sửa ERP")

Bản xem thử đã làm, builder / bản in / app HS (`parseLyThuyetBlocks` · `LyThuyetBlockView` · `PrintView` › `DocBdm` · `hs_sotay_tl_muc`) CHƯA:
1. Bỏ nhãn "Bài giải" — bản vá sẵn `cho-erp/an-nhan-bai-giai.patch` (cờ `anNhanGiai`).
2. Phần "đếm câu lại" (Đại / Hình đếm riêng): cờ cho Phần ở DB + `cau_truoc` của `hs_sotay_tl_muc` + builder + bản in; `ghi.mjs` hiểu `[ĐẾM CÂU LẠI]` (hiện chặn ghi vì "đoạn thiếu thẻ" — đúng ý, chờ ERP).
3. Khuôn Bước (tên bước có khung, gạch ◆, dòng kết ⟹) · một lần suy ra / dòng · ngắt trước dấu bằng · công thức ngắn không bẻ — chuyển logic của `xem.mjs` sang trình hiển thị dùng chung, **một nguồn công thức trình bày** cho builder + in + app HS.
4. Chữ trong công thức dùng Times + chữ Việt trong `\text{}` (cả app HS — kiểm `check:style-hs`).
5. Hình riêng từng câu Hình (ảnh trong mục) + vị trí góc phải lời giải trên bản in.
6. Ghi lại DB bằng `--cap-nhat` toàn bộ 7 Phần sau khi 1–5 xong; đối chiếu bản in ERP với PDF chuẩn.
