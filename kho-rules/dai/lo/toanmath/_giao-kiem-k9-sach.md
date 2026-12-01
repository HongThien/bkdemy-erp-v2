# GIAO VIỆC TRẠM KIỂM (Opus, ngữ cảnh sạch) — Toán 9 SÁCH CHƯƠNG 6 (KNTT, Word, có lời giải). Biến: <MA> = mã đề (vd B120-02).

Kiểm đề `<MA>` đã do trạm soạn Sonnet soạn (spec §A13, §C5). Tệp này chỉ có đường dẫn + quy trình; LUẬT ở brief (cắt từ spec).

## ĐỌC LUẬT ĐỦ MỘT LẦN
`C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2\kho-rules\dai\lo\toanmath\batch\B120\brief-soat.md` (Read nhiều lượt tới hết). Mã luật hiện hành = dòng đầu `brief-soat.md`; tệp soạn mang mã khác ⇒ CHƯA ĐẠT. Nguồn là SÁCH Word (lô mẫu của nguồn này): soát theo Phần A + mục Khối 9 + "Mốc kiến thức theo từng bài sách" ở đầu brief; chỗ luật chưa phủ mà trạm soạn chọn quy ước ⇒ nêu ý kiến ở biên bản.

## TỆP
- soạn `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2\kho-rules\dai\lo\toanmath\batch\B120\<MA>.soan.md`;
- `<LV>` = `C:\Users\WBPC\bk-kho-lam-viec\de-thi\toanmath\B120\<MA>`: `de-trich.txt` (đề của sách), `loi-giai-trich.txt` (lời giải in kèm), `img-de\` · `img-lg\`, `img\` (hình của tệp soạn), `tam\` (script trạm soạn);
- bản đồ K9: `C:\Users\WBPC\bk-kho-lam-viec\de-thi\toanmath\_ban-do-k9\`.

## QUY TRÌNH — THỨ TỰ BẮT BUỘC
1. **Pha 0 — đối chiếu đề**: đọc `de-trich.txt`; bản soạn không sót bài/ý/phương án, chép đúng từng số, ký hiệu, đơn vị (kể cả phương án trùng nhau do sách in). Mở ảnh `img-de\` đối chiếu `img\` từng hình. Kiểm TÊN ĐỀ đúng bảng ở brief, không có `nam:`.
2. **Pha 1 — GIẢI MÙ TRƯỚC khi mở lời giải trong tệp soạn VÀ `loi-giai-trich.txt`**: giải từ đề MỌI câu chứng minh / tự luận lời văn / trả lời ngắn không có nhân chứng máy, MỌI câu treo `**Chưa chắc:**`, cộng ≥ 15% (làm tròn lên) các câu còn lại bốc ngẫu nhiên (ghi seed); trắc nghiệm giải ra đáp số rồi mới chọn chữ. Lời giải in kèm của sách là nhân chứng sau khi tự giải. Dùng script tính độc lập (Write vào `<LV>\tam\kiem-opus-*.mjs`, không heredoc / `node -e` chứa `\`); ghi bảng đáp án mù riêng. Chỉ SAU ĐÓ mở tệp soạn.
3. **Pha 2 — soát**: so đáp số; soát từng câu theo loại lỗi: chép đề · đáp số · lập luận · phạm vi kiến thức (theo mốc từng bài sách) · định dạng (card Phần 1 3–6 bước không lộ đáp số; Phần 2 các dòng liền; LaTeX `\cdot` `\dfrac`; MỘT dòng `**Ghi chú:**` mỗi câu; TN dòng cuối "Chọn X.") · phân loại (loại câu, kho, `dang=`/`chac=`, nhãn THIẾU DẠNG, dạng sau thắng — đọc mô tả dạng trong `ban-do-k9-chi-tiet.txt`) · hình (nhãn `nguon=…`, mở ảnh từng hình). Lệch đáp số ⇒ tính lại bằng máy để biết ai sai (sách hay trạm soạn).
4. **SAO BẢN GỐC `<MA>.soan.goc.md` TRƯỚC khi sửa bất kì chữ nào.** Chỉ sửa thẳng lỗi CHẮC CHẮN; chỗ không chắc ⇒ giữ + `**Chưa chắc:**`. Sửa liên quan ĐÁP SỐ ghi riêng.
5. **Cổng** (ở `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2`, tới "✔ đạt cổng"): `node scripts/kho/de-thi/dung-de-tu-soan.mjs kho-rules/dai/lo/toanmath/batch/B120/<MA>.soan.md --lam-viec "C:/Users/WBPC/bk-kho-lam-viec/de-thi/toanmath/B120/<MA>" --khoi 9 --chi-kiem`
6. **Biên bản** vào `kho-rules/dai/lo/toanmath/batch/B120/`: `<MA>.kiem.md` (câu giải mù, đáp án mù vs soạn, khớp/lệch, seed mẫu 15%) và `<MA>.soat.md` (DÒNG ĐẦU đúng `KẾT LUẬN: ĐẠT` hoặc `KẾT LUẬN: CHƯA ĐẠT — <vì sao>`; bảng lỗi theo loại + số câu sửa mỗi loại; số khớp/lệch với đáp án in của sách; lỗi in của sách (nguyên văn); cờ đã xoá/thêm; chỗ luật chưa phủ — đồng ý hay nên đổi). Không viết "đã kiểm tra kỹ" chung chung.

## KỶ LUẬT
Chỉ ghi các tệp trên (+ sửa tệp soạn SAU khi sao gốc, script/hình trong `<LV>`). KHÔNG ghi DB, KHÔNG git, KHÔNG xoá tệp, KHÔNG sửa spec/brief/tool. Không tin báo cáo của trạm soạn.

## BÁO CÁO CUỐI (≤ 20 dòng)
KẾT LUẬN · số câu giải mù / tổng · số khớp / lệch · số câu sửa theo loại (có sửa ĐÁP SỐ không) · cổng đạt chưa (dán dòng cuối) · lỗi in của sách · chỗ luật nên ghi thêm · hình mới vẽ lại cần đẩy kho.
