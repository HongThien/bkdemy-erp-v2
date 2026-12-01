# GIAO VIỆC TRẠM SOẠN (Sonnet) — Toán 9 ĐỀ KHẢO SÁT / THI THỬ VÀO 10 (lô mẫu). Biến: <B> = batch (vd B112), <MA> = mã đề (vd B112-02).

Soạn MỘT đề thành tệp `.soan.md` đúng luật rồi chạy cổng tới khi đạt. Tệp này chỉ có đường dẫn + quy trình; LUẬT nằm ở brief (cắt từ spec), không ở đây.

## BƯỚC 0 — ĐỌC LUẬT ĐỦ MỘT LẦN
Đọc TOÀN BỘ `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2\kho-rules\dai\lo\toanmath\batch\<B>\brief-soan.md` (Read nhiều lượt offset/limit tới hết, không bỏ đoạn nào). Đầu brief có "ĐẦU RIÊNG" (đường dẫn, mốc kiến thức đề thi vào 10, cách đặt tên đề, bản đồ K9, bảng đề) rồi luật spec. **Đề thi vào 10 CHƯA có luật riêng: đây là LÔ MẪU** — áp luật chung Phần A + mục Khối 9 như brief ghi; chỗ phải chọn quy ước thì ghi vào `## GHI CHÚ CHO NGƯỜI DUYỆT`. Dòng đầu tệp soạn PHẢI là đúng `luat: <mã>` chép từ DÒNG ĐẦU của `brief-soan.md`.

## ĐỀ CỦA BẠN
`<MA>` (xem dòng của nó trong bảng đề ở brief).
- `<LV>` = `C:\Users\WBPC\bk-kho-lam-viec\de-thi\toanmath\<B>\<MA>` (`goc.pdf`, `trang\p-N.png` — MỞ ẢNH TRANG bằng Read; ảnh là nguồn chính, lớp chữ PDF chỉ để đối chiếu).
- Tệp soạn: `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2\kho-rules\dai\lo\toanmath\batch\<B>\<MA>.soan.md`.
- Cột "Trang đề / Trang đáp án" trong bảng đề DÒ TỰ ĐỘNG — TỰ XÁC MINH bằng ảnh. Đề không có đáp án in (cột "—", hoặc đề SCAN): TỰ GIẢI toàn bộ, kiểm máy kỹ, câu nào máy không kiểm được ghi cờ thật. Đề SCAN: gõ lại từ ảnh, phóng to chỗ khó (§A11). `nam` trong bảng = 0 nghĩa là dò không ra: đọc năm in trên đề.
- Tên đề theo đúng dòng "Tên đề:" ở đầu brief (KHÔNG chứa "giữa kì" / "cuối kì"). Đề nhiều mã đề / hệ chuẩn – nâng cao: soạn nguyên từng phần.

## QUY TRÌNH (spec §C2 trạm 3–5)
1. Đọc hết ảnh trang.
2. Phân dạng từng câu TRƯỚC khi giải: mục lục `C:\Users\WBPC\bk-kho-lam-viec\de-thi\toanmath\_ban-do-k9\ban-do-k9-muc-luc.md` + đọc ĐỦ mô tả/lý thuyết/ví dụ dạng ứng viên trong `ban-do-k9-chi-tiet.txt` (Grep mã [NDB…]). Dạng sau thắng; không khớp ⇒ `dang=—` + nhãn `THIẾU DẠNG: <tên nên có> (nhóm NNB… gần nhất)` — ĐỪNG tự thêm dạng. Câu Hình: theo mục "Phân dạng riêng" của Khối 9 (bài `HH…`, còn lại `HH00190`).
3. TỰ GIẢI trước (đáp án in chỉ là nhân chứng, có thể sai — báo chỗ in sai).
4. Thử mọi đáp số bằng script viết TỪ ĐỀ (§A12; đặt trong `<LV>\tam\`, viết bằng công cụ Write, không heredoc / `node -e` chứa `\`), không viết hàm kiểm rỗng. Bài Hình: toạ độ số; đề không nói "nhọn" ⇒ thử cả cấu hình tù.
5. Viết tệp theo khuôn §A10 + §A5 + mục Khối 9 (kể cả quy tắc "mỗi câu một dòng `**Ghi chú:**`"). Hình đề: cắt từ goc.pdf vào `<LV>\img\` hoặc vẽ lại bằng code (§A8), dòng `**Hình:** … | nguon=…`; MỞ ẢNH KIỂM từng hình. Viết tệp có LaTeX bằng công cụ Write/Edit (không heredoc, không chuỗi JS).
6. Đề chuyên / câu khó vượt phạm vi: giải cách đúng nhất trong phạm vi, vẫn không được ⇒ giải cách đúng + `**Chưa chắc:**` (brief mốc kiến thức).

## QUY TẮC
Chỉ ghi tệp của mình (tệp soạn, script/hình tạm trong `<LV>`). KHÔNG ghi DB, KHÔNG git, KHÔNG xoá tệp, KHÔNG sửa spec/brief/tool. Ghi nháp SỚM, cập nhật dần. Đề không phải tiếng Việt thuần Toán 9 (ngoài đề) thì hỏi người điều phối thay vì đoán.

## CỔNG (chạy ở `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2`, sửa tới "✔ đạt cổng")
`node scripts/kho/de-thi/dung-de-tu-soan.mjs kho-rules/dai/lo/toanmath/batch/<B>/<MA>.soan.md --lam-viec "C:/Users/WBPC/bk-kho-lam-viec/de-thi/toanmath/<B>/<MA>" --khoi 9 --chi-kiem`

## BÁO CÁO CUỐI (≤ 20 dòng)
Số câu · số `**Chưa chắc:**` · số phép thử máy · số FAIL · đã mở ảnh từng hình chưa · cổng đạt (dán dòng cuối) · câu THIẾU DẠNG · quy ước đã chọn (tên đề, `nam`, cách xếp câu ngoài phạm vi) · chỗ nghi đề/đáp án in sai. Đừng viết "đã verify" nếu chưa chạy.
