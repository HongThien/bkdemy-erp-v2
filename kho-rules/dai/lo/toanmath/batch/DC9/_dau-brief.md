# ĐẦU RIÊNG BATCH DC9 — K9 ĐỀ CƯƠNG CUỐI KÌ I năm học 2026–2027 (Thùy giao 05/12) — chỉ đường dẫn + bảng; LUẬT ở spec-giai-bai.md, brief này không viết luật

- Repo = `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2`. `<MA>` theo bảng dưới. `<LV>` = `C:\Users\WBPC\bk-kho-lam-viec\de-thi\toanmath\DC9\<MA>` gồm `goc.pdf` (NGUYÊN file tải về) · `trang\p-NN.png` hoặc `trang\p-N.png` (150 dpi, số trang trong goc.pdf — xem đúng tên tệp trong thư mục) · `goc.txt` (pdftotext -layout: CHỈ để tìm chữ, công thức trong đó hỏng — **ảnh trang là nguồn**, §A11) · `img\` · `tam\`.
- **Đề cương dài ⇒ chia KHÚC THEO TRANG (spec §A10 "Đề cương dài")**: khúc N = trang a–b ⇒ làm mọi câu / bài **BẮT ĐẦU** trong trang a–b (bài tràn sang trang sau làm trọn; bài bắt đầu ở trang trước a thuộc khúc trước — KHÔNG làm). Tệp soạn khúc: `Repo\kho-rules\dai\lo\toanmath\batch\DC9\<MA>.k<N>.soan.md`, đủ dòng đầu tệp như thường; khúc bắt đầu giữa một mục ⇒ PHẦN đầu ghi `<tên mục> (tiếp)`; ghi ở `## GHI CHÚ CHO NGƯỜI DUYỆT` "Khúc N từ <nhãn đầu> đến <nhãn cuối>". Hình tiền tố `k<N>_` trong `<LV>\img\`; script nháp trong `<LV>\tam\k<N>\`. Nhãn phải duy nhất trên TOÀN đề (đề cương đánh số lại từ 1 ở mỗi phần ⇒ thêm tiền tố phần như in, vd "Hình Bài 2a", "Đề 1 Bài 3").
- Đầu tệp: `# ĐỀ | <tên đề đúng từng chữ ở cột cuối bảng>` · `kieu: de_cuong` · `nam: 2026` · `bo_sach: KNTT` (đề / nội dung cho thấy bộ khác thì ghi đúng + nêu ở GHI CHÚ). KHÔNG dòng `thoi_gian_phut`. Tên đề thành `ten_de_goc` của mọi câu — đừng đổi.
- Cổng (chạy ở Repo, sửa tới khi "✔ đạt cổng"): `node scripts/kho/de-thi/dung-de-tu-soan.mjs kho-rules/dai/lo/toanmath/batch/DC9/<MA>.k<N>.soan.md --lam-viec "C:/Users/WBPC/bk-kho-lam-viec/de-thi/toanmath/DC9/<MA>" --khoi 9 --chi-kiem`
- Hình đề: theo §A8 — gốc ổn ⇒ cắt từ `goc.pdf` bằng `pdftoppm -r 150 -f <tr> -l <tr> -x <X> -y <Y> -W <W> -H <H> -png -singlefile goc.pdf img/k<N>_<tên>` (toạ độ theo ảnh 150 dpi; chừa biên trắng nhỏ; MỞ ẢNH kiểm đúng câu, không cụt, không dính chữ câu khác, không vết khoanh đáp án), ghi `**Hình:** k<N>_<tên>.png | nguon=goc`; gốc tệ (mã a–f) ⇒ vẽ lại bằng code (`scripts/anh/ve_hinh_lib.mjs`, `scripts/anh/nhan_khong_de.mjs`) + `nguon=ve_lai:<mã>`. Bài Hình tự luận đề không cho hình ⇒ `**Hình giải:**` vẽ bằng code (khuôn vẽ ở mục Hình chung). Trạm KHÔNG đẩy kho, không ghi DB, không commit.
- ⭐ **Bản đồ K9 — PHÂN DẠNG TRƯỚC KHI GIẢI** (xuất từ DB lúc dựng batch 05/12): mục lục `C:\Users\WBPC\bk-kho-lam-viec\de-thi\toanmath\_ban-do-k9\ban-do-k9-muc-luc.md` · đủ mô tả + lý thuyết + ví dụ từng dạng `C:\Users\WBPC\bk-kho-lam-viec\de-thi\toanmath\_ban-do-k9\ban-do-k9-chi-tiet.txt` (tìm theo `[NDB…]`) · bài Hình `C:\Users\WBPC\bk-kho-lam-viec\de-thi\toanmath\_ban-do-k9\hinh-k9.md`. Đọc ĐỦ mô tả + lý thuyết + ví dụ của dạng ứng viên rồi mới gán (§A3). Dòng câu đủ `| dang=<mã> | chac=<cao|vua|—>`; không khớp ⇒ `dang=—` `chac=—` + nhãn lý do (`THIẾU DẠNG: …` / `KHÔNG THUỘC CHỦ ĐỀ: …` / `THIẾU HÌNH: …` / `ĐỀ LỖI: …`) ghi ở GHI CHÚ CHO NGƯỜI DUYỆT (bảng nhãn → lý do). Câu Đúng/Sai ⇒ `dang=NCD…` (chủ đề).
- K9: câu Hình (hệ thức lượng, đường tròn, tiếp tuyến, góc nội tiếp, tứ giác nội tiếp) ⇒ `kho=hinh_hoc`, `dang=` = mã bài HH trong `hinh-k9.md` (không khớp ⇒ để mã bài gần nhất mức `vua` hoặc `—`). Toán thực tế có hình mà bản chất là lập PT / tính toán ⇒ `kho=dai`. Lượng giác thuần số ⇒ theo bảng Phân kho mục Khối 9.
- Câu Hình nhiều ý (đề thi / đề cương): giữ MỘT câu `tu_luan` cho cả bài như các lô trước (vd `batch/B013/B013-01.soan.md` "Bài 11"), Sơ đồ tư duy §A6 khi có ý chứng minh. (Tách bài–ý vào kho Hình làm ở bước sau ghi, không phải việc của trạm.)
- Đề cương KHÔNG có đáp án in ⇒ tự giải toàn bộ; mọi đáp số thử bằng script (§A12) viết vào `<LV>\tam\k<N>\`.
- Mẫu tệp soạn ĐẠT (đề cương cuối kì I cùng khối): `batch/B121/B121-09.soan.md` (Đại, có `dang=`/`chac=`) và một đề cương K9 Hình bất kỳ có Sơ đồ tư duy trong `batch/B05*/`. Mẫu có dòng `dang=`/`chac=`: `batch/B108/B108-01.soan.md`.

## Bảng đề

| MA | Trường | Trang · lớp chữ | Khúc | Tên đề (đúng từng chữ) |
|---|---|---|---|---|
| DC9-01 | Hệ thống Giáo dục Archimedes School, Hà Nội | 8 trang · chữ (pdftotext hỏng căn/phân số — ảnh trang là nguồn) | k1=tr.1-2 · k2=tr.3 · k3=tr.4 · k4=tr.5 · k5=tr.6 · k6=tr.7-8 | `Đề cương ôn tập cuối học kì 1 Toán 9 năm 2026-2027 — Hệ thống Giáo dục Archimedes School, Hà Nội` |
| DC9-02 | THCS Từ Liêm 2, Hà Nội | 11 trang · SCAN (không lớp chữ; mép phải vài trang bị cụt) · 8 "Đề tự luyện cuối kỳ 1" (Đề số 01–08), mỗi đề 5 bài | KHÚC THEO LƯỢT — xem mục dưới | `Đề cương ôn tập cuối học kì 1 Toán 9 năm 2026-2027 — THCS Từ Liêm 2, Hà Nội` |
| DC9-03 | THCS Tây Mỗ, Hà Nội | 11 trang ảnh chụp điện thoại (mờ, có vết khoanh tay — bỏ qua) = trang 17–27 của tập đề cương; thiếu trang ≤ 16 (Thùy xác nhận 07/12 không có); trang 27 phần "MÔN CÔNG NGHỆ" bỏ | KHÚC THEO LƯỢT — xem mục dưới | `Đề cương ôn tập cuối học kì 1 Toán 9 năm 2026-2027 — THCS Tây Mỗ, Hà Nội` |

## DC9-02 · DC9-03 — thêm tay 07/12 (phiên giải đề K9; Thùy giao): KHÚC THEO LƯỢT, nguồn chữ đã gõ

- **Đề cương cuối kì làm HAI lượt** (spec mục Khối 9 › Theo loại nguồn › Đề cương): khúc Hình (k1…) soạn + soát TRƯỚC, khúc Đại sau; mỗi bài chỉ thuộc ĐÚNG MỘT khúc (danh sách dưới) — không nhập đôi. Khúc chia theo NỘI DUNG (không theo trang) vì Hình rải khắp các đề; mọi luật khác của "Đề cương dài" giữ nguyên (tệp `<MA>.k<N>.soan.md`, hình `k<N>_`, nháp `tam\k<N>\`). Điều phối ghép các khúc theo THỨ TỰ IN (PHẦN cùng tên gộp lại, câu xếp theo thứ tự trong `<MA>.go.md`) ⇒ đề giữ cấu trúc gốc.
- **Nguồn chữ**: `Repo\kho-rules\dai\lo\toanmath\batch\DC9\<MA>.go.md` = đề đã GÕ LẠI từ ảnh (Sonnet) và ĐỐI CHIẾU ảnh (Opus) — dùng để chép đề cho nhanh, nhưng **ảnh trang vẫn là nguồn chính** (§A11): thấy lệch ⇒ theo ảnh + báo điều phối. Mục `**Cảnh báo gõ:**` trong `.go.md` (chữ cụt mép, không đọc chắc) phải được xử lí ở tệp soạn: khôi phục theo nghĩa + `**Ghi chú:**` (nêu nguyên văn phần đọc được), không chắc ⇒ `**Chưa chắc:**`.
- **Nhãn** (§A10 + mục Đề cương K9; duy nhất trên toàn đề): DC9-02 tiền tố `Đề <n>` + chữ "Bài"/"Câu" như in, La Mã ⇒ số (vd `Đề 7 Câu 4.2`); DC9-03 tiền tố `Dạng <n>` cho các Dạng và `Đề tham khảo` cho mục IV (vd `Dạng 2 Bài 3`, `Đề tham khảo Bài 4.1`). Bài gom hai bài toán độc lập (in "1)", "2)" / "1.", "2.") ⇒ `Bài N.1`, `Bài N.2`. Đúng nhãn đã dùng trong `<MA>.go.md`.
- **Tìm bản gốc / bài đã giải trước khi soạn** (mục Đề cương K9): chữ sách `C:\Users\WBPC\bk-kho-lam-viec\de-cuong\K9\CK\_nguon-2627\NDT.txt` (Ngô Đức Tài HK1) · `NT.txt` (Nguyễn Trãi HK1) — grep cụm chữ đặc trưng; bài cùng đề đã soạn ĐẠT ở các lô trước: grep `Repo\kho-rules\dai\lo\k9\**\*.soan.md` và `Repo\kho-rules\dai\lo\toanmath\batch\**\*.soan.md` (vd "bóng tennis", "OHBI", "Bảo tháp", "bánh Pizza", "con dê", "Đố vui để học" đã có). Chỉ là NHÂN CHỨNG + gợi ý: vẫn tự giải theo luật hiện hành, tự thử bằng script, dòng `dang=`/`chac=` phân lại theo bản đồ mới. Đề cương in sai so với bản gốc ⇒ theo §A4 (lỗi in hiển nhiên ⇒ sửa + Ghi chú).
- **Bản đồ K9 đã xuất lại từ DB 07/12 17:14** (cùng đường dẫn ở trên; bản 05/12 lưu `.cu-05-12`).
- Bài trùng nguyên văn giữa hai đề cương / trong cùng đề cương vẫn soạn đủ ở mỗi chỗ (§A17) — được chép lời giải của chỗ kia sang nếu đề giống hệt (kiểm lại từng chữ số).

### DC9-02 (Từ Liêm 2) — khúc
| Khúc | Lượt | Bài |
|---|---|---|
| k1 | Hình | Đề 1 Bài 4.1, 4.2 · Đề 2 Bài 4.1, 4.2 · Đề 3 Bài 4.1, 4.2 · Đề 4 Bài 5.1, 5.2 (bài "Bài 5 (4,0 điểm)") |
| k2 | Hình | Đề 5 Bài 4.1, 4.2 · Đề 6 Bài 4.1, 4.2 · Đề 7 Câu 4.1, 4.2 · Đề 8 Câu 4.1, 4.2 |
| k3 | Đại | Đề 1, Đề 2 — mọi bài còn lại (kể cả Bài 5 cực trị) |
| k4 | Đại | Đề 3, Đề 4 — mọi bài còn lại (Đề 4 in hai lần "Bài 5": bài cực trị bể nước "Bài 5 (0,5 điểm)" đánh lại `Đề 4 Bài 6` + Ghi chú) |
| k5 | Đại | Đề 5, Đề 6 — mọi bài còn lại |
| k6 | Đại | Đề 7, Đề 8 — mọi bài còn lại |

### DC9-03 (Tây Mỗ) — khúc
| Khúc | Lượt | Bài |
|---|---|---|
| k1 | Hình | Dạng 4 Bài 1–11 (lượng giác thực tế ⇒ `kho=hgt` theo bảng Phân kho K9; hình tròn, quạt, vành khuyên ⇒ `kho=hinh_hoc`) |
| k2 | Hình | Dạng 5 Bài 1–5 |
| k3 | Hình | Dạng 5 Bài 6–9 · Dạng 6 Bài 3, 5, 6 · Đề tham khảo Bài 4.1, 4.2 |
| k4 | Đại | Dạng 1 (Bài 1 — PDF bắt đầu giữa bài, lời dẫn ở trang 16 không có ⇒ đề ghi "Giải các hệ phương trình sau:" + Ghi chú; Bài 2–5). PHẦN ghi `Dạng 1 (tiếp)` |
| k5 | Đại | Dạng 2 Bài 1–5 |
| k6 | Đại | Dạng 2 Bài 6–9 · Đề tham khảo Bài 1, 2 |
| k7 | Đại | Dạng 3 Bài 1–10 · Dạng 6 Bài 1, 2, 4 · Đề tham khảo Bài 3, 5 |

## ⚠️ Phạm vi kiến thức TỪNG đề (spec §A2 hai luật cứng + §A15 — nhìn toàn bộ đề; không chứng minh được trong phạm vi ⇒ `DE_SAU` / `**Chưa chắc:**` theo §A2, cấm dùng công cụ ngoài)

- **DC9-01**: Đề in "Giới hạn: Đại: Hết Vi ét; Hình: Hết tứ giác nội tiếp" (KNTT: Đại = PT/HPT bậc nhất hai ẩn, BĐT–BPT bậc nhất, căn bậc hai–căn bậc ba, hàm số y=ax², PT bậc hai một ẩn, định lí Viète (kể cả nhẩm nghiệm a+b+c=0, a−b+c=0), giải toán bằng cách lập PT/HPT; Hình = hệ thức lượng trong tam giác vuông, đường tròn, vị trí tương đối, tiếp tuyến, góc ở tâm, góc nội tiếp, đường tròn ngoại tiếp–nội tiếp tam giác, tứ giác nội tiếp). CẤM đa giác đều, hình trụ–nón–cầu, thống kê–xác suất lớp 9. Cấu trúc: Bài 1–33 theo chủ đề, sau đó các ĐỀ tham khảo (mỗi đề Bài 1–5) ⇒ nhãn "Đề 1 Bài 2", "Đề 1 Bài 2a"… (đánh Đề 1, 2, … theo thứ tự in; đề có tiêu đề riêng thì vẫn đánh số theo thứ tự).
- **DC9-02** (Từ Liêm 2) và **DC9-03** (Tây Mỗ): đề KHÔNG in giới hạn (Tây Mỗ thiếu các trang đầu — Thùy 07/12: không có) ⇒ phạm vi **Cuối kì I K9 chuẩn** của spec (mục Khối 9 › Phạm vi › Cuối kì I): C1–C3 đầy đủ · C4 · C5 nửa đầu (đường tròn, dây, vị trí đường thẳng – đường tròn, tiếp tuyến, hai tiếp tuyến cắt nhau, hai đường tròn; độ dài cung, quạt, vành khuyên). **CẤM kiến thức học kì II**: góc nội tiếp, góc chắn nửa đường tròn, đường tròn ngoại tiếp tam giác vuông (dùng trung tuyến ứng cạnh huyền thay), tứ giác nội tiếp, hàm số $y=ax^2$, PT bậc hai, Viète — và mọi mục "Đã bỏ khỏi chương trình 2018" (hệ thức lượng cạnh–đường cao!). Câu HK2 lọt vào đề ⇒ theo dòng cuối mục Phạm vi K9 (giải trong phạm vi HK1 nếu được; không được ⇒ cách ngoài phạm vi + `**Ghi chú:** dùng <công cụ> (kiến thức học kì II)`). Đã thấy: DC9-03 Dạng 5 Bài 2 ($\widehat{BED}=30^\circ$, E trên cung lớn AB — tính $\widehat{BOD}$, $\widehat{BAD}$). Cực trị bài thực tế (vườn, bể, hộp, lều, máy, giá bán) ⇒ `kho=dai`, hoàn thành bình phương / xét hiệu, KHÔNG Cô-si dùng thẳng; Dạng 6 nâng cao bất đẳng thức thì theo dạng bản đồ.
