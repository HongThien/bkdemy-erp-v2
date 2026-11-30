# LỜI GIAO TRẠM SOÁT — lý thuyết + ví dụ 43 dạng HỌC KÌ II bản đồ mới khối 9 (30/11/2026)

> Tệp này chỉ có ĐƯỜNG DẪN + chỗ khác với lượt 14/10. LUẬT nằm ở spec và brief.
> Repo = `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2` · `<LV>` = `C:\Users\WBPC\bk-kho-lam-viec\bdm\k9` · `<NHOM>` = mã lượt (H1…H4).

## Đọc theo thứ tự

1. **Brief trạm soát:** `Repo\kho-rules\dai\lo\k9\ban-do\brief-soat.md` — làm đúng §2, §3, §4 (chép bản gốc sang `<NHOM>.goc.txt` trước khi sửa; biên bản `<NHOM>.soat.md`, dòng đầu `KẾT LUẬN: ĐẠT` hoặc `KẾT LUẬN: CHƯA ĐẠT — <vì sao>`).
   Dòng "Đúng phạm vi: không Δ / công thức nghiệm / Viète…" ở §2 của brief đó chỉ đúng cho dạng học kì I; phạm vi dạng học kì II theo spec (mục 3 dưới đây).
2. **Lời giao trạm soạn của lượt này** (nguồn, thứ tự ưu tiên ví dụ, chỗ riêng, danh sách dạng từng lượt): `C:\Users\WBPC\bk-kho-lam-viec\bdm\k9hk2\_giao-soan.md`, và brief trạm soạn nó trỏ tới.
3. **Luật (nguồn duy nhất):** `Repo\spec-giai-bai.md`, mục `## Khối 9` — `### Phạm vi kiến thức` (nhất là "Giữa kì II" và các quy ước con), `### Đại` (a)(b)(c), `**Bản đồ K9 (lý thuyết + ví dụ dạng)**`; Phần A §A5; thẻ ở `Repo\spec-ban-do-toan.md` §8.2.
4. Hồ sơ từng dạng `<LV>\<mã dạng>.md` (mô tả = đích; cuối tệp có câu đề thi thật nếu có). Tệp soạn `<LV>\ra\<NHOM>.txt`.

## Chỗ riêng của lượt này

- Ví dụ lấy từ **đề thi thật** (bảng nguồn ở mục `## GHI CHÚ CHO CEO` của tệp soạn): đối chiếu số liệu đề và đáp số với câu gốc trong hồ sơ — lệch số liệu là lỗi (trừ vài chữ thêm để mô tả hình). Ví dụ từ sách kì 2: mở đúng trang `C:\Users\WBPC\bk-kho-lam-viec\bdm\k9hk2\sach-hk2.pdf` để đối chiếu đề.
- Mọi ví dụ vẫn phải **tự giải lại bằng máy** (script ở `<LV>\tam\soat-<NHOM>\`), không tin đáp số của nguồn.
- Kiểm thêm: dạng nào bị trạm soạn đánh nhãn `CẦN HÌNH` thì đề đã tự đủ bằng lời / bảng chưa (đọc đề mà không cần hình vẫn giải được).
- Hai ví dụ của một dạng và ví dụ của các dạng anh em cùng nhóm không được trùng nhau, không lạc dạng (đối chiếu mô tả từng dạng trong nhóm).
- KHÔNG ghi DB. KHÔNG sửa / tạo tệp nào trong Repo. Sửa thẳng `<LV>\ra\<NHOM>.txt`; biên bản `<LV>\ra\<NHOM>.soat.md`.
- Máy kiểm khuôn (chạy từ thư mục Repo, tới khi lỗi 0):
  `node kho-rules/dai/lo/k9/ban-do/kiem.mjs "C:/Users/WBPC/bk-kho-lam-viec/bdm/k9/ra/<NHOM>.txt" <danh sách mã dạng của lượt>`
