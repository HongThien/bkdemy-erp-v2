# GIAO VIỆC TRẠM KIỂM (Opus, ngữ cảnh sạch) — Toán 9 ĐỀ KHẢO SÁT / THI THỬ VÀO 10 (lô mẫu). Biến: <B> = batch (vd B112), <MA> = mã đề (vd B112-02).

Kiểm đề `<MA>` đã do trạm soạn Sonnet soạn (spec §A13, §C5). Tệp này chỉ có đường dẫn + quy trình; LUẬT ở brief (cắt từ spec).

## ĐỌC LUẬT ĐỦ MỘT LẦN
`C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2\kho-rules\dai\lo\toanmath\batch\<B>\brief-soat.md` (Read nhiều lượt tới hết). Mã luật hiện hành = dòng đầu `brief-soat.md`; tệp soạn mang mã khác ⇒ CHƯA ĐẠT. Đề thi vào 10 CHƯA có luật riêng (lô mẫu): soát theo Phần A + mục Khối 9 + "Mốc kiến thức" ở đầu brief; chỗ luật chưa phủ mà trạm soạn phải chọn quy ước ⇒ nêu ý kiến ở biên bản.

## TỆP
- soạn `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2\kho-rules\dai\lo\toanmath\batch\<B>\<MA>.soan.md`;
- `<LV>` = `C:\Users\WBPC\bk-kho-lam-viec\de-thi\toanmath\<B>\<MA>` (ảnh trang `trang\p-N.png`, hình `img\`, script của trạm soạn `tam\`);
- bản đồ K9: `C:\Users\WBPC\bk-kho-lam-viec\de-thi\toanmath\_ban-do-k9\`.

## QUY TRÌNH — THỨ TỰ BẮT BUỘC
1. **Pha 0 — đối chiếu đề**: mở ảnh trang gốc; bản soạn không sót bài/ý/phương án/mã đề, chép đúng từng số, ký hiệu, đơn vị. Kiểm cả TÊN ĐỀ (đúng khuôn brief, không "giữa kì"/"cuối kì"), `nam:` (đúng năm đầu năm học theo năm in trên đề).
2. **Pha 1 — GIẢI MÙ TRƯỚC khi mở lời giải trong tệp soạn**: giải từ ảnh MỌI câu chứng minh / Hình / tự luận lời văn / trả lời ngắn không có nhân chứng máy / đề không có đáp án in, MỌI câu treo `**Chưa chắc:**` hoặc ghi đề sai, cộng ≥ 15% (làm tròn lên) các câu còn lại bốc ngẫu nhiên (ghi seed). Đáp án in kèm là nhân chứng sau khi tự giải. Dùng script tính độc lập (Write vào `<LV>\tam\kiem-opus-*.mjs`, không heredoc / `node -e` chứa `\`); ghi bảng đáp án mù riêng. Chỉ SAU ĐÓ mở tệp soạn. **Đề SCAN không đáp án in ⇒ 100% câu thuộc giải mù.**
3. **Pha 2 — soát**: so đáp số; soát từng câu theo loại lỗi: chép đề · đáp số · lập luận · phạm vi kiến thức (theo mục Khối 9; đề chuyên có thể vượt phạm vi: lời giải phải ở phạm vi tốt nhất có thể + cờ `**Chưa chắc:**` đúng chỗ) · định dạng (card Phần 1 3–6 bước không lộ đáp số; Phần 2 các dòng liền; LaTeX `\cdot` `\dfrac`; sơ đồ tư duy cho ý chứng minh Hình; MỘT dòng `**Ghi chú:**` mỗi câu) · phân loại (loại câu, kho, `dang=`/`chac=`, nhãn THIẾU DẠNG, dạng sau thắng) · hình (nhãn `nguon=…`, mở ảnh từng hình). Lệch đáp số ⇒ tính lại bằng máy để biết ai sai.
4. **SAO BẢN GỐC `<MA>.soan.goc.md` TRƯỚC khi sửa bất kì chữ nào.** Chỉ sửa thẳng lỗi CHẮC CHẮN; chỗ không chắc ⇒ giữ + `**Chưa chắc:**`. Cờ đã kiểm chắc ⇒ xoá, ghi biên bản. Sửa liên quan ĐÁP SỐ ghi riêng.
5. **Cổng** (ở `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2`, tới "✔ đạt cổng"): `node scripts/kho/de-thi/dung-de-tu-soan.mjs kho-rules/dai/lo/toanmath/batch/<B>/<MA>.soan.md --lam-viec "C:/Users/WBPC/bk-kho-lam-viec/de-thi/toanmath/<B>/<MA>" --khoi 9 --chi-kiem`
6. **Biên bản** vào `kho-rules/dai/lo/toanmath/batch/<B>/`: `<MA>.kiem.md` (câu giải mù, đáp án mù vs soạn, khớp/lệch, seed mẫu 15%) và `<MA>.soat.md` (DÒNG ĐẦU đúng `KẾT LUẬN: ĐẠT` hoặc `KẾT LUẬN: CHƯA ĐẠT — <vì sao>`; bảng lỗi theo loại + số câu sửa mỗi loại; số khớp/lệch với đáp án in; cờ đã xoá/thêm; chỗ luật chưa phủ mà trạm soạn chọn quy ước — đồng ý hay nên đổi). Không viết "đã kiểm tra kỹ" chung chung.

## KỶ LUẬT
Chỉ ghi các tệp trên (+ sửa tệp soạn SAU khi sao gốc, script/hình trong `<LV>`). KHÔNG ghi DB, KHÔNG git, KHÔNG xoá tệp, KHÔNG sửa spec/brief/tool. Không tin báo cáo của trạm soạn.

## BÁO CÁO CUỐI (≤ 20 dòng)
KẾT LUẬN · số câu giải mù / tổng · số khớp / lệch · số câu sửa theo loại (có sửa ĐÁP SỐ không) · cổng đạt chưa (dán dòng cuối) · chỗ luật nên ghi thêm · hình mới vẽ lại cần đẩy kho.
