# TIẾP TỤC — K7 TỈ LỆ THỨC (toanmath · kho bài tập) · tạm dừng 30/11 (Thùy đổi máy)

**Bản đồ:** Thùy TỰ dựng 30/11 (không dùng bản đề xuất `ban-do-moi-k7-hk2-de-xuat.*` — Thùy: "không đạt"). Chủ đề `NCD00273` Tỉ lệ thức · 3 chuyên đề (`NCH00718/720/721`) · 10 nhóm (`NNB02343–02352`) · 27 dạng (`NDB03723–03749`). Dump: `ti-le-thuc-k7/ban-do.md`.

## ⏸ 05/12 — 682 ĐỀ XUẤT MỨC CAO: đã rà + chạy thử, CHƯA ghi (chờ Thùy xem trang rồi nói "ghi")

- Còn chờ: **682** đề xuất cao K7 (câu đẩy 01/12: Tỉ lệ thức 271 · đa thức 337 · xác suất 70 · kì I 4). Trang xem: `kho-rules/dai/k7-de-xuat-dang-duyet.html` (cả hàng chờ: cao 682 · vừa 317 · thiếu dạng 88).
- Rà mù 140 câu (`b3/k7-ra0512/`, mẫu `b3/_mau/k7-ra0512.json`): trùng 139. ⚠ Máy so máy, KHÔNG phải nhãn người.
- Chạy thử `node scripts/bdm-b3-duyet-cao.mjs --kho dai --khoi 7` (ROLLBACK): gán +682, rút 682 đề xuất; cả 682 đủ điều kiện DB tự duyệt. `--tru T1…` để loại câu; thêm `--ghi` khi Thùy nói ghi (tạo `ghi.lock` tay).
- ⚠ **Nợ lượt nạp 969 câu:** `spec-ban-do-toan.md` §3.4 đòi mức cao đúng **≥ 97 %** mới gán thẳng; lượt đó đo 88 % (≈ 93 % theo phân xử của Claude). 733 gán đã ghi mà lúc xin phép Claude không nêu ngưỡng. Cần soát lại 733 câu (rà mù lượt hai; lệch ⇒ người xem) hoặc hậu kiểm ở hàng Kiểm mẫu.

## ✅ 05/12 — ĐÃ NẠP DB kết quả phân dạng K7 (Thùy: "Nạp, ax+b=c về 798")

- **Ghi:** 733 gán dạng (`nguon='ai'`) · 115 đề xuất mức vừa (`dai_bdm_de_xuat`) · 88 thiếu dạng (`dai_bdm_cau_thieu_dang`). DB tự duyệt thêm **662 câu**. Đọc lại: 0 gán lệch kết quả. 33 câu người đã gán trong ngày 04–05/12 được giữ nguyên (không đè). Danh sách mã để truy / hoàn tác: `b3/k7-dt0312m/nap-0512.json` (xoá gán KHÔNG tự bỏ duyệt).
- 12 câu ax+b=c máy xếp NDB00429 đã chuyển NDB00798 trước khi nạp. **ĐÃ CHỐT (Thùy 05/12: "Giữ NDB00798"): tìm x dạng ax+b=c ⇒ NDB00798.** Đã chuyển 2 câu sang NDB00798 (Thùy: "Chuyển 2 câu", giữ `nguon='nguoi'`); trước đó sáng 05/12 có người gán T107000000967 (`3x−1,5=7,8`) và 968 (`2x−3/4=1/2`) vào **NDB00429** — ngược lệnh này. Ba câu người gán 21/10 (108, 158, 289) thì ở NDB00798.
- Độ khớp thêm một mẫu độc lập: trong 32 câu máy mức cao mà người vừa gán tay, trùng 27.
- Đề lỗi: T107000000949 (A không chia hết cho 13) · T1070000001302 (thiếu yêu cầu).
- **Còn lại:** duyệt 115 đề xuất vừa · 88 câu thiếu dạng (chủ yếu thống kê) · 684 đề xuất mức cao của lượt đẩy 01/12 chưa thành gán · mô tả NDB00883 ("không có cộng trừ") trái ví dụ · mẫu 90 câu: mức cao đúng 66/75.

## ✅ 02/12 — ĐÃ GHI DB: mô tả / lý thuyết / ví dụ cho 85 dạng K7 (Thùy: "ghi đi"); cổng B3 khối 7 thiếu 0 dạng

- Đã ghi bằng `k7-hk2/ban-do/ghi.mjs ra/*.txt --ghi`: 20 mô tả · 66 lý thuyết · ví dụ cho 64 dạng (chỉ ô trống, 0 ô bị bỏ qua). Đọc lại DB: `ho-so.mjs` báo thiếu 0 dạng, không lý thuyết nào lẫn `##VD`. **Các điểm "Cần xem" trong từng `ra/*.soat.md` Thùy CHƯA chốt** — sửa trên màn bản đồ ERP (ô đã có nội dung nên `ghi.mjs` không ghi đè nữa).
- **Việc kế tiếp:** phân dạng 925 câu đề thi đã có trong DB (B3, `scripts/bdm-b3-xuat-lo.mjs` — cổng đã mở); nạp / duyệt 684 đề xuất mức cao; câu có hình (266) vẫn gác.

### (lịch sử) 01/12 chiều — soạn, chưa ghi

- Cổng B3 thiếu 85 dạng: đa thức NCD00286 (46 dạng thiếu lý thuyết + ví dụ) · xác suất NCD00287 (17) · Tỉ lệ thức NCD00273 (20 dạng thiếu mô tả + 4 ô lẻ). Dạng cũ Ch I–II (72) đã đủ.
- Dây chuyền dùng lại của K9, đặt ở `k7-hk2/ban-do/`: `ho-so.mjs` (chỉ đọc DB → hồ sơ + câu đề thật) · `_giao-soan.md` / `_giao-soat.md` (lời giao) · `kiem.mjs` (máy kiểm khuôn) · `ghi.mjs` (chỉ ghi ô TRỐNG, mặc định ROLLBACK, giữ ghi.lock) · `duyet.mjs` (trang duyệt → `kho-rules/dai/k7-ban-do-moi-hk2-duyet.html`). Bản soạn đã soát: `k7-hk2/ban-do/ra/{D1..D5,X1,X2,T1}.txt` + `.soat.md` (8 lượt, tất cả KẾT LUẬN: ĐẠT, mọi ví dụ trạm soát tự giải lại bằng máy).
- Kết quả: 20 mô tả · 66 lý thuyết · 146 ví dụ. Luật KHÔNG BỊA: ví dụ chỉ lấy từ câu đề thật hoặc sách kì 2. Dạng chỉ 1 ví dụ (thiếu nguồn): NDB04011, 04016, 04022, 04034, 04038, 04039 (xem mục "Cần CEO xem" của từng `.soat.md`).
- **Việc kế tiếp:** (1) Thùy duyệt trang HTML + các điểm "Cần xem"; (2) `node kho-rules/dai/lo/toanmath/k7-hk2/ban-do/ghi.mjs ra/*.txt` chạy thử (ROLLBACK) rồi `--ghi` — CHƯA chạy lần nào (không có lệnh); (3) `node --env-file=.env scripts/kho/bdm-ly-thuyet.mjs 7` kiểm lại; chạy lại `ho-so.mjs` ⇒ cổng B3 phải hết thiếu; (4) sau đó mới phân dạng 925 câu đề thi cũ trong DB (B3).
- Soạn bằng Sonnet, soát bằng Opus; đã chép bản soạn vào repo vì `<BK_LV>/bdm/k7` ngoài git (máy nhà không có).

## ✅ 01/12 (máy công ty) — ĐÃ ĐẨY CÂU KHÔNG HÌNH VÀO KHO (Thùy: "câu có hình tạm gác lại, đẩy các câu khác vào kho trước")

- **Đã ghi DB:** 1.089 câu của 44 tệp (B076 · B079 · B080 · B019 · B022-07 · B023) — **Đại 916 · Hình 173** (1.084 câu mới, 5 câu trùng câu đã có trong kho). Kiểu ghi: **chỉ câu, CHƯA dựng đề** (`ghi.mjs --chi-cau`; Kho đề thi chưa có 44 đề này). Câu `da_duyet=false`.
- **Dạng:** 887 câu Đại có ĐỀ XUẤT dạng ở `dai_bdm_de_xuat` (cao 684 · vừa 203: Tỉ lệ thức 353 · đa thức 440 · xác suất 79 · kì I 15) · 3 câu trùng câu cũ đã gán sẵn · 26 câu Đại chưa dạng · 173 câu Hình ở bài chờ `HH07000000`. **Đề xuất mức cao CHƯA thành gán** — phải nạp đề xuất (`spec-ban-do-toan.md` §3.4) hoặc duyệt ở màn Duyệt kho.
- **Còn lại chưa vào kho — 266 câu thiếu hình:** 43 câu Đại (hình cắt từ đề: biểu đồ, bảng) + 223 câu Hình (57 hình cắt từ đề · 166 hình vẽ). Danh sách từng câu + tên tệp hình thiếu: `k7-hk2/chi-cau-<LÔ>.json` (`bo_thieu_hinh`); mã câu đã cấp cũng ở đó (`ma_cau`).
- **Cách chạy lại / lô khác:** `node kho-rules/dai/lo/toanmath/k7-hk2/ghi-chi-cau.mjs <LÔ> [--ghi]` (thử = ROLLBACK; đề đã đẩy thì tự bỏ qua theo sổ). Cổng có cờ mới `--bo-cau-thieu-hinh`; `de.json` dựng bằng cờ này mang `thieu_cau_do_hinh` và `ghi.mjs` từ chối dựng đề từ nó.
- **Khi có hình (máy nhà đẩy lên, hoặc cắt lại 95 hình `goc`):** chạy `ghi-batch.sh <LÔ> 7` như thường để DỰNG ĐỀ — câu đã vào kho được nhận là trùng nguyên văn nên đề trỏ về câu cũ, chỉ câu có hình vào mới. ⚠ ĐỪNG sửa lời đề / lời giải của các câu đã đẩy trong tệp soạn trước khi dựng đề (sửa là hết trùng ⇒ sinh câu đôi).
- **Biết trước:** trong 1.089 câu có ~56 câu GẦN trùng nhau giữa các đề cương (chỉ khác dấu câu / cách gõ; máy chỉ gộp trùng nguyên văn) — nhiều nhất B023-02 ↔ B023-03 (Archimedes hai năm, 20 câu), B080-01 ↔ B080-05 (8). Rà bằng `kiem-nghi-trung.mjs` khi cần.
- **Cổng đọc `dang=` đã được thử trọn đường** qua lượt này (ROLLBACK cả 6 lô rồi ghi thật; mã dạng hợp lệ, đề xuất tạo đúng số).

## ⭐ VIỆC Ở MÁY NHÀ — làm theo thứ tự (bàn giao 30/11 tối từ máy công ty; mọi thứ dưới đây đã push `main`)

> **Cập nhật 01/12:** bước 2 (chạy thử cổng) và phần "câu không hình" của bước 3 ĐÃ làm ở máy công ty (mục ✅ trên). Ở máy nhà chỉ còn: bước 1 đẩy hình ⇒ `ghi-batch.sh <LÔ> 7` (thử rồi `--ghi`) để dựng 44 đề + đưa 266 câu có hình vào.

**0. Trước hết:** `git pull`. Script lô mặc định thư mục làm việc máy CÔNG TY ⇒ ở máy nhà PHẢI đặt `BK_LV=C:/Users/Admin/bk-kho-lam-viec` trước mỗi lệnh `ghi-batch.sh` / `anh-batch.mjs` / `chuan-bi-batch.mjs` (ví dụ dưới viết kiểu bash).

**1. Đẩy hình 6 lô K7 lên kho** (hình chỉ có ở máy nhà — máy công ty kéo về 0 tệp, thiếu ≈ 337 hình). Mỗi lô một lệnh, `<B>` = B019 · B022 · B023 · B076 · B079 · B080:
`BK_LV=C:/Users/Admin/bk-kho-lam-viec node kho-rules/dai/lo/toanmath/anh-batch.mjs day <B>`
Lưu ý B076: bản soạn trên `main` là bản máy nhà; nếu thư mục làm việc máy nhà của B076 thiếu hình theo tên trong tệp soạn thì cổng sẽ báo đúng tên tệp thiếu.

**2. Chạy thử ghi một lô (ROLLBACK, DB không đổi) — bắt buộc, vì cổng mới vá chưa từng đi hết tới `ghi.mjs`:**
`BK_LV=C:/Users/Admin/bk-kho-lam-viec bash kho-rules/dai/lo/toanmath/ghi-batch.sh B076 7`
Mỗi đề phải in `câu mới N · trùng … M` và KHÔNG có `❌`. Gặp `dang_bai không có / không thuộc nhánh … của bản đồ mới: NDB…` ⇒ mã dạng trong tệp soạn sai, sửa dòng tiêu đề câu rồi chạy lại. Muốn thấy số đề xuất dạng: chạy riêng `node --env-file=.env scripts/kho/de-thi/ghi.mjs <thư mục làm việc của một đề>` và đối chiếu với dòng `dạng từ tệp soạn: N câu` mà cổng in.

**3. Ghi thật khi Thùy nói "ghi"** — một lượt một lô, tạo `ghi.lock` trong thư mục làm việc (cờ `wx`), thêm `--ghi`: thứ tự đề nghị B076 → B079 → B080 → B019 → B022 → B023 (lô ít câu trước). Kết quả mong đợi: 894 câu Đại thành ĐỀ XUẤT dạng ở `dai_bdm_de_xuat` (710 mức cao · 184 mức vừa), 24 câu Đại + ~398 câu Hình về dạng chờ. Sau mỗi lô: cập nhật `TINH-TRANG.md`.
Sau khi ghi: 710 đề xuất mức cao muốn thành GÁN phải qua bước nạp đề xuất (`spec-ban-do-toan.md` §3.4 — `bdm-b3-nap-de-xuat.mjs`, hoặc Thùy duyệt trên màn Duyệt kho); cổng + `ghi.mjs` KHÔNG tự gán.

**4. Thùy còn phải quyết (chưa ghi gì):** (a) thống kê Ch V — chủ đề riêng "Thu thập và biểu diễn dữ liệu" (chuyển nhóm `NNB01648` sang) hay chỉ thêm 5 dạng vào nhóm cũ; (b) Hình Ch IX–X — 8 bài Hình–Học theo kiến thức hay một bài chờ như K9; (c) thêm 2 dạng Tỉ lệ thức hay không; (d) `NDB03982` — Thùy nói "gộp 2 và 3" nên đang là "Hệ số, bậc của đơn thức và cộng trừ đơn thức cùng bậc"; nếu ý là gộp cộng trừ + nhân thì đổi tên 2 dạng trên ERP; (e) bài đa thức nhiều ý có cần một dạng "bài tổng hợp" không (hiện 184 câu mức vừa phần lớn là loại này). Bản đề xuất đầy đủ: `kho-rules/dai/ban-do-moi-k7-hk2-de-xuat.html` (mục 4–6).

**5. Việc Claude làm được không cần ghi DB:** soạn lý thuyết + ví dụ cho 16 nhóm mới (đa thức, xác suất) từ đề thật để Thùy duyệt · phân dạng 925 câu đề thi K7 ĐÃ ở trong DB (B018, B022-01…05, B073, B075) theo bản đồ mới — làm theo dây chuyền B3 (`spec-ban-do-toan.md` §3.4), ghi đề xuất cần Thùy cho phép · rà 184 câu mức vừa.

**6. Nợ nhỏ:** tệp soạn K7 còn mang `luat: a3b29bdb3415`, mã hiện hành của spec sau lượt sửa 30/11 đã khác (xem `node scripts/kho/cat-luat.mjs 7 --ma`) — cổng chưa kiểm `luat:` nên không chặn ghi; đóng mã khi có lượt sửa luật kế · 147 dòng `dai_bdm_de_xuat` cũ của 147 câu Tỉ lệ thức đã gán tay chưa rút · B079-02, B080-03 chưa ĐẠT.

## Bản đồ K7 học kì II — phần còn lại (30/11 chiều, máy công ty)

- **ĐÃ GHI DB (Thùy duyệt bản đề xuất bản 2, "Ghi DB đi"):** chủ đề `NCD00286` Biểu thức đại số và đa thức một biến (3 chuyên đề `NCH00738–740` · 12 nhóm `NNB02399–02410` · 46 dạng `NDB03977–04022`) · chủ đề `NCD00287` Biến cố và xác suất (1 chuyên đề `NCH00741` · 4 nhóm `NNB02411–02414` · 17 dạng `NDB04023–04039`). Mỗi dạng có mô tả nhận biết; lý thuyết + ví dụ CHƯA điền. Đề xuất: `kho-rules/dai/ban-do-moi-k7-hk2-de-xuat.md` (+ `.html`) · script `scripts/kho/bdm-k7-hk2-dung.mjs` · mã: `batch/k7-hk2-ban-do-ids.json`.
- **Thùy sửa khi duyệt (4 chỗ gộp):** "viết biểu thức theo lời" + "từ tình huống thực tế" · "hệ số, bậc của đơn thức" + "cộng trừ đơn thức cùng bậc" (`NDB03982` — Thùy nói "gộp 2 và 3", làm đúng chữ; nếu ý là gộp cộng trừ + nhân thì đổi tên 2 dạng trên ERP) · "tìm tham số để có bậc cho trước" vào "Bài toán về bậc của đa thức" · chia hết + chia có dư thành "Chia đa thức cho đa thức".
- **CHƯA ghi, chờ Thùy quyết (mục 4–6 của đề xuất):** thống kê (chủ đề riêng hay thêm 5 dạng vào nhóm `NNB01648`) · 2 dạng tỉ lệ thức · Hình Ch IX–X (8 bài Hình–Học hay một bài chờ; 486 câu Hình đã soạn).
- **ĐÃ phân dạng lại trong TỆP SOẠN (30/11, Thùy "Phân dạng lại"; chưa ghi DB):** 918 câu Đại `dang=—` của 44 tệp đã ĐẠT chưa ghi (B019, B022-07, B023, B076, B079, B080) ⇒ **894 câu có dạng (710 mức cao · 184 mức vừa) · 24 câu giữ trống**. 8 trạm Sonnet phân theo danh mục 91 dạng đọc từ DB (Tỉ lệ thức 27 · đa thức 46 · xác suất 17 · thống kê `NDB01349`), điều phối kiểm mẫu ~120 câu mức cao (sửa 1, hạ mức 2). Chỉ đổi dòng tiêu đề câu (`dang=` · `chac=`; 93 dòng bỏ đuôi `| THIẾU DẠNG: …` ở B023-06 và B080-01). Sổ từng câu + lí do: `k7-hk2/phan-dang.json`.
  - 24 câu trống: 8 "đổi tỉ số hữu tỉ về tỉ số số nguyên" · 4 "viết dãy tỉ số từ «a, b, c tỉ lệ với…»" · 2 trộn dung dịch theo tỉ lệ · 2 nghiệm đa thức dạng x³ + a · còn lại lẻ (đề ngoài chủ đề, đề lỗi).
  - Chỗ các trạm thấy bản đồ mơ hồ (để Thùy xem): đẳng thức tích HAI ẩn `2x = 3y` + tổng (đang về `NDB03726` mức vừa) · "tính giá trị biểu thức từ dãy tỉ số" (đang về `NDB03743` / `NDB03747` mức vừa) · `NDB03737` ↔ `NDB03738` khi đề cho sẵn hệ số rồi hỏi một giá trị · `NDB04019` ↔ `NDB04020` · bài đa thức nhiều ý (thu gọn – cộng trừ – nghiệm) mỗi trạm chọn một dạng khác nhau, đều mức vừa.
- **ĐÃ vá cổng đọc `dang=` / `chac=` (30/11, Thùy "Vá cổng"; nợ `spec-giai-bai.md` §C10 #11):** `scripts/kho/de-thi/dung-de-tu-soan.mjs` — câu thường Đại/HGT `dang=NDB…` + `chac=cao|vua` ⇒ `dang_bai` / `dang_bai_chac` trong `de.json` (ghi.mjs tạo ĐỀ XUẤT ở `dai_bdm_de_xuat`, KHÔNG gán thẳng; mã không có trên bản đồ ⇒ ghi.mjs dừng cả đề) · câu Đúng/Sai `dang=NCD…` ⇒ `chu_de` · câu Hình `dang=HH…` CHƯA đọc (vẫn luật cũ). Giá trị lạ ở `dang=` / thiếu `chac=` ⇒ cổng báo lỗi. Đã thử: cổng chỉ-kiểm trên 308 tệp soạn K7/K8/K9 có thư mục làm việc — 0 lỗi mới; `de.json` của B073-01 ra đúng 3 câu có dạng. **CHƯA chạy thử `ghi-batch.sh` (ROLLBACK) qua cổng mới** — máy công ty chặn lệnh đó trong phiên Claude; chạy tay `bash kho-rules/dai/lo/toanmath/ghi-batch.sh B076 7` trước lượt ghi thật đầu tiên. Dòng §A10 / §C10 #11 của spec CHƯA sửa (sửa Phần A/C là đổi mã `luat:` — để dành lượt sửa spec gom).
- **⛔ CHẶN GHI LÔ K7 TỪ MÁY CÔNG TY (đo 30/11 tối): hình của cả 44 tệp CHƯA có trên kho.** Chạy thử `ghi-batch.sh B076 7` (Thùy cho phép): `anh-batch.mjs keo` báo "kéo 0 tệp" cho B019 · B022 · B023 · B076 · B079 · B080, cả 15 đề B076 dừng ở cổng vì "không có hình img/…" (≈ 337 hình thiếu: B019 54 · B022-07 10 · B023 140 · B076 65 · B079 21 · B080 47) ⇒ `ghi.mjs` chưa chạy tới, DB không đổi. Hình chỉ nằm ở thư mục làm việc MÁY NHÀ (`C:\Users\Admin\bk-kho-lam-viec\de-thi\toanmath\<B>\<MA>\img`). **Ở máy nhà chạy `node kho-rules/dai/lo/toanmath/anh-batch.mjs day <B>` cho 6 lô trên** (hoặc ghi lô ngay tại máy nhà sau khi `git pull`). B019 · B022-07 · B023 ở máy công ty còn chưa có thư mục làm việc.
- **Việc kế:** (1) đẩy hình lên kho từ máy nhà (trên) ⇒ chạy thử `ghi-batch.sh <B> 7` ⇒ ghi lô khi Thùy nói; (2) như cũ: (3) điền lý thuyết + ví dụ cho 16 nhóm mới; (4) câu K7 học kì II ĐÃ ở trong DB (B018, B022-01…05, B073, B075 — 925 câu đề thi chưa ai xét) cần phân dạng trên DB, chưa làm.
- **Kiểm lại file này 30/11 (máy công ty) — chỗ đã lệch:** cổng `scripts/kho/de-thi/dung-de-tu-soan.mjs` **chắc chắn KHÔNG đọc `dang=`** (ghi bây giờ thì câu không mang dạng) · **B073-01 đã ghi DB từ 20–21/11** (`tai_lieu 841b273f…`, có `da-ghi.txt`) ⇒ `ghi-batch.sh` bỏ qua, 3 câu tỉ lệ thức của đề này phải gán trên DB; ảnh `B073-01_cau16.png` có trong thư mục làm việc máy công ty · ngoài 50 câu đã gán còn ~86 câu ghi chú tỉ lệ thức vẫn `dang=—` trong tệp ĐẠT chưa ghi (B080-01: 54) · 147 dòng `dai_bdm_de_xuat` của 147 câu đã gán vẫn còn, chưa rút · máy công ty: thư mục làm việc `C:/Users/WBPC/bk-kho-lam-viec`, nguồn đề `E:/BK ACADEMY/Tài liệu tham khảo`, KHÔNG có 3 PDF nguồn Tỉ lệ thức.

## Đã làm + ĐÃ GHI DB (30/11)
- **167 bài tập** (giáo trình 7T tr.1–46 + BTTL + SGK KNTT 7 tập 2 Ch VI) → `dai_cau_hoi` K7, nguồn giải AI, mỗi bài Opus giải MÙ khớp đáp số. **147 câu GÁN THẲNG** dạng (`dai_bdm_gan_cau` nguon 'người', Thùy "gán thẳng đi"); 20 câu dạng chờ `T107000000`. Chưa câu nào `da_duyet`. Danh sách mã: `ti-le-thuc-k7/out/nhap-kho-ket-qua.json` (`ma_cau_list` ↔ `out/nhap-kho.json` cùng thứ tự).
- **Lý thuyết** 6/10 nhóm, **ví dụ** 26/27 dạng ghi vào `dai_bdm_nhom/dai_bdm_dang_bai` (chỉ ô trống; nguồn BTTL/SGK/giáo trình). Trống: lý thuyết nhóm 02348/02350/02351/02352; ví dụ NDB03727. Trạm lý thuyết chưa đọc SGK tr.18–24.
- **50 câu tỉ lệ thức trong 17 tệp soạn đề K7** đã đổi `dang=NDB037xx` (commit 1e88e668) — **CHƯA ghi DB** (xem dưới).

## Quyết định của Thùy (30/11)
1. Dạng **"tích" / "thương"** (03727/03728/03729): tích = `2x=3y=5z`, thương = `x/2=y/3` — các trạm hiểu ĐÚNG.
2. **Bài lời văn "chia theo tỉ lệ" = tỉ lệ thuận ⇒ NDB03741** (đã đổi 6 câu SGK: 21 Vận dụng, 6.9, 6.10, 6.14, 6.29, 6.37). Bài thuần "Tìm x,y biết x/a=y/b và tổng/hiệu" ở NDB03726.
3. **Câu phân vân (đề in nghi sai) KHÔNG đưa vào kho nữa** — đã bỏ: GT-gm3, GT-b13, GT-b76, GT-b78, GT-b30/32, BTTL-b4-d1-b1, BTTL-b1-d3-vd, BTTL-b4-d2-23b, BTTL-b3-d2-vd3.
4. Tên NDB03738/03739 (ghi "tỉ lệ thuận" trong nhóm Tỉ lệ nghịch) — Thùy tự sửa.

## CHƯA làm
1. **Ghi các tệp soạn đề K7 đã gán dạng** (B019-01/04/07/08/11/14, B022-07, B023-09, B073-01, B076-01/04/07/10, B079-01/04, B080-01/05): `bash kho-rules/dai/lo/toanmath/ghi-batch.sh <B> 7` (ROLLBACK) rồi `--ghi`, một lượt một lô, tạo `C:\Users\Admin\bk-kho-lam-viec\ghi.lock` (cờ `wx`). B073-01 thiếu ảnh `img/B073-01_cau16.png` (lỗi có từ trước, chặn cổng). **Cổng + `ghi.mjs` chưa chắc đọc `dang=` — kiểm trước (§C10 mục 11).** Chờ Thùy nói "ghi".
2. **66 ví dụ/giải mẫu** của tài liệu (`loai_nguon` vi_du/giai_mau trong `out/*.v2.json`) mới nằm ở ô ví dụ của dạng, chưa thành câu trong kho. Đại chưa có đường nhập kho trên lớp — chờ Thùy quyết có nhập như câu thường không.
3. **10 bài ngoài tỉ lệ thức** (giáo trình Bài 72–82, 87: bất đẳng thức, chữ số, biến đổi biểu thức…) chưa nhập — chờ Thùy.
4. **Dạng thiếu trong bản đồ:** "tính giá trị biểu thức từ dãy tỉ số" (~8 bài, vd giáo trình Bài 5, 14) và "đổi tỉ số về tỉ số số nguyên" (SGK 6.1, BTTL 3 mục) — đang để dạng gần nhất hoặc chờ; Thùy quyết thêm dạng hay không.
5. **Duyệt:** 167 câu chờ trưởng khối duyệt (`fn_kho_duyet_cau*`).
6. Việc cũ K7 còn treo: bản đồ K7 HK2 (Thùy "không đạt", hướng sửa chưa có) · bộ sách 12 đề cương treo (B079-02/03, B080-03/06/07/09/10, B023-01/05/07/08, B022-06) · luật Hình 7 theo mốc (spec-giai-bai.md Khối 7).

## Lưu ý
- Nguồn PDF ở `C:\Users\Admin\Downloads`: `Giáo trình 7T_Tỉ lệ thức.pdf`, `Tỉ lệ thức_…_BTTL.pdf`, `sach-giao-khoa-toan-7-tap-2-…pdf` (không commit; chép sang `bk-kho-lam-viec\tlt\nguon\` nếu cần chạy lại).
- Quy trình đã dùng: trạm Sonnet trích + giải + phân dạng (`_giao.md`) → Opus giải mù (`_giao-kiem.md`) → sửa trình bày (`*.v2.json`) → `script/gop-nhap-kho.mjs` → `node scripts/nhap_kho.mjs insert --subject dai --json … [--thu]` → `_bdm_nguoi_gan_cau` cho 147 đề xuất → `script/ghi-ly-thuyet.mjs`.
