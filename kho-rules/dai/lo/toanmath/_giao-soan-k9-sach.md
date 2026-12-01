# GIAO VIỆC TRẠM SOẠN (Sonnet) — Toán 9 SÁCH CHƯƠNG 6 (KNTT, Word, có lời giải). Biến: <MA> = mã đề (vd B120-02).

Soạn MỘT đề `<MA>` thành tệp `.soan.md` đúng luật rồi chạy cổng tới khi đạt. Tệp này chỉ có đường dẫn + quy trình; LUẬT nằm ở brief (cắt từ spec), không ở đây.

## BƯỚC 0 — ĐỌC LUẬT ĐỦ MỘT LẦN
Đọc TOÀN BỘ `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2\kho-rules\dai\lo\toanmath\batch\B120\brief-soan.md` (Read nhiều lượt offset/limit tới hết, không bỏ đoạn nào). Đầu brief có "ĐẦU RIÊNG" (nguồn, nhãn câu, tên đề, mốc kiến thức theo bài, bảng đề) rồi luật spec. Dòng đầu tệp soạn PHẢI là đúng `luat: <mã>` chép từ DÒNG ĐẦU của `brief-soan.md`. Đây là nguồn SÁCH Word (không phải đề thi): lô mẫu của nguồn này; chỗ phải chọn quy ước ⇒ ghi `## GHI CHÚ CHO NGƯỜI DUYỆT`.

## ĐỀ CỦA BẠN
`<MA>` (xem dòng của nó trong bảng đề ở brief: tên đề, bài, phần).
- `<LV>` = `C:\Users\WBPC\bk-kho-lam-viec\de-thi\toanmath\B120\<MA>`: `de-trich.txt` (ĐỀ — nguồn chép; đã là LaTeX), `loi-giai-trich.txt` (lời giải in kèm — nhân chứng), `img-de\` · `img-lg\` (ảnh nhúng; tên `imageN` khớp `[[img:imageN.ext]]` trong tệp trích), `img\` (hình dùng cho tệp soạn), `tam\`.
- Tệp soạn: `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2\kho-rules\dai\lo\toanmath\batch\B120\<MA>.soan.md`.
- Tên đề đúng từng chữ như cột cuối bảng đề ở brief. Không có dòng `nam:`.
- Đề chép từ `de-trich.txt`: đủ MỌI bài/ý/phương án trong phạm vi của đề. Chỗ máy trích hỏng (`⟦…⟧`, `[[img:…]]` không có ảnh, công thức lạ) ⇒ mở ảnh trong `img-de\` / suy từ lời giải và ghi `**Chưa chắc:**`. Mọi `[[b]]`, `[[mau:…]]` là định dạng Word — bỏ.

## QUY TRÌNH (spec §C2 trạm 3–5)
1. Đọc hết `de-trich.txt`. Đếm số câu/ý ngay từ đầu và ghi vào "GHI CHÚ CHO NGƯỜI DUYỆT" cuối tệp (đề có N bài, tách thành M câu).
2. Phân dạng từng câu TRƯỚC khi giải: mục lục `C:\Users\WBPC\bk-kho-lam-viec\de-thi\toanmath\_ban-do-k9\ban-do-k9-muc-luc.md` + đọc ĐỦ mô tả/lý thuyết/ví dụ dạng ứng viên trong `ban-do-k9-chi-tiet.txt` (Grep mã `[NDB…]`). Dạng sau thắng; không khớp ⇒ `dang=—` + nhãn `THIẾU DẠNG: …`. ĐỪNG tự thêm dạng.
3. TỰ GIẢI trước (lời giải in kèm chỉ là nhân chứng, có thể sai — báo chỗ in sai); rồi mở `loi-giai-trich.txt` so đáp số.
4. Thử mọi đáp số bằng script viết TỪ ĐỀ (§A12; đặt trong `<LV>\tam\`, viết bằng công cụ Write, không heredoc / `node -e` chứa `\`), không viết hàm kiểm rỗng. Trắc nghiệm: kiểm cả bốn phương án.
5. Viết tệp theo khuôn §A10 + §A5 + mục Khối 9 (kể cả "mỗi câu một dòng `**Ghi chú:**`"). Hình đề: sao chép ảnh từ `img-de\` vào `img\`, dòng `**Hình:** … | nguon=goc`; MỞ ẢNH KIỂM từng hình đúng bài.
6. Bài ngoài mốc kiến thức của bài sách (xem brief): giải cách đúng nhất trong phạm vi + `**Chưa chắc:**`.

## QUY TẮC
Chỉ ghi tệp của mình (tệp soạn, script/hình trong `<LV>`). KHÔNG ghi DB, KHÔNG git, KHÔNG xoá tệp, KHÔNG sửa spec/brief/tool. Ghi nháp SỚM, cập nhật dần. Hỏi người điều phối thay vì đoán khi đề không rõ.

## CỔNG (chạy ở `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2`, sửa tới "✔ đạt cổng")
`node scripts/kho/de-thi/dung-de-tu-soan.mjs kho-rules/dai/lo/toanmath/batch/B120/<MA>.soan.md --lam-viec "C:/Users/WBPC/bk-kho-lam-viec/de-thi/toanmath/B120/<MA>" --khoi 9 --chi-kiem`

## BÁO CÁO CUỐI (≤ 20 dòng)
Số bài / số câu · số `**Chưa chắc:**` · số phép thử máy · số FAIL · đã mở ảnh từng hình chưa · cổng đạt (dán dòng cuối) · câu THIẾU DẠNG · quy ước đã chọn (nhãn, tách ý) · chỗ nghi đề/đáp án in sai. Đừng viết "đã verify" nếu chưa chạy.
