# LỜI GIAO TRẠM SOÁT — lý thuyết + ví dụ bản đồ mới KHỐI 7 học kì II (01/12/2026)

> Tệp này chỉ có ĐƯỜNG DẪN + chỗ riêng của khối 7. LUẬT nằm ở spec và brief.
> Repo = `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2` · `<LV>` = `C:\Users\WBPC\bk-kho-lam-viec\bdm\k7` · `<NHOM>` = mã lượt (D1…D5, X1, X2, T1).

## Đọc theo thứ tự

1. **Brief trạm soát:** `Repo\kho-rules\dai\lo\k9\ban-do\brief-soat.md` — làm đúng §2, §3, §4 (chép bản gốc sang `<LV>\ra\<NHOM>.goc.txt` trước khi sửa; biên bản `<LV>\ra\<NHOM>.soat.md`, dòng đầu `KẾT LUẬN: ĐẠT` hoặc `KẾT LUẬN: CHƯA ĐẠT — <vì sao>`).
   Brief đó viết cho khối 9: đường dẫn, phạm vi kiến thức, dấu nhân, lệnh máy kiểm thay bằng lời giao khối 7 (mục 2 dưới đây).
2. **Lời giao trạm soạn của lượt này** (nguồn, luật KHÔNG BỊA, chỗ riêng của khối 7, danh sách dạng từng lượt): `Repo\kho-rules\dai\lo\toanmath\k7-hk2\ban-do\_giao-soan.md`, và brief trạm soạn nó trỏ tới.
3. **Luật (nguồn duy nhất):** `Repo\spec-giai-bai.md`, mục `## Khối 7` — `### Phạm vi kiến thức` (gạch đầu dòng "Giữa kì II" và dòng CẤM), `### Đại` (a)(b)(c), `### Theo loại nguồn` › "Bản đồ kiến thức K7 phần Đại"; Phần A §A5; thẻ ở `Repo\spec-ban-do-toan.md` §8.2.
4. Hồ sơ từng dạng `<LV>\<mã dạng>.md` (mô tả = đích; dạng anh em; câu đề thật). Tệp soạn `<LV>\ra\<NHOM>.txt`.

## Chỗ riêng của lượt này

- **Truy nguồn:** bảng nguồn ở mục `## GHI CHÚ CHO CEO` của tệp soạn. Ví dụ từ đề thi thật: đối chiếu số liệu đề và đáp số với câu gốc trong hồ sơ — lệch số liệu là lỗi (trừ vài chữ thêm để tả hình). Ví dụ từ sách: mở đúng trang `<LV>\sach\hk2.pdf` / `<LV>\sach\nang-cao.pdf` (công cụ Read với `pages`) để đối chiếu đề. Ví dụ / ý lý thuyết không truy được về nguồn nào ⇒ lỗi "bịa": tìm nguồn thay thế đúng dạng; không có thì bỏ và ghi `THIẾU NGUỒN` vào biên bản.
- Mọi ví dụ vẫn phải **tự giải lại bằng máy** (script ở `<LV>\tam\soat-<NHOM>\`), không tin đáp số của nguồn: đa thức kiểm từng dòng biến đổi bằng ≥ 3 giá trị của biến (phân số chính xác), phép chia kiểm $A=B.Q+R$ và bậc của dư, nghiệm thay lại vào đa thức, xác suất đếm lại bằng liệt kê.
- **Phạm vi lớp 7** (lời giao soạn, mục "Chỗ riêng của khối 7"): soát từng dòng lời giải xem có lọt hằng đẳng thức, Δ, phân tích nhân tử kiểu lớp 8, quy tắc cộng / nhân xác suất, tổ hợp — máy kiểm đáp số không bắt được lỗi này.
- **Đúng dạng:** hai ví dụ của một dạng và ví dụ của các dạng anh em cùng nhóm không trùng nhau, không lạc dạng (đối chiếu mô tả từng dạng trong nhóm ở hồ sơ). Lý thuyết các dạng cùng nhóm không chép nguyên một khối giống nhau.
- **Mô tả (lượt T1):** mỗi `@mo_ta:` phải đúng với lý thuyết + ví dụ đang có của dạng và với các câu đề thật đã xếp vào dạng (hồ sơ), tách được khỏi dạng anh em, khớp luật gán Tỉ lệ thức chốt 30/11 (spec, "Giữa kì II"). Mô tả là ĐỀ XUẤT cho trưởng khối — chỗ nào hai cách hiểu thì ghi vào "Cần CEO xem", không tự chốt.
- Dạng bị đánh nhãn `CẦN HÌNH`: đề đã tự đủ bằng lời / bảng chưa (đọc đề không cần hình vẫn giải được).
- Khuôn khối 7: nhãn `Bài giải:` · dấu nhân là dấu chấm · thập phân `0,25` · 1–3 ví dụ.
- KHÔNG ghi DB. KHÔNG sửa / tạo tệp nào trong Repo. Sửa thẳng `<LV>\ra\<NHOM>.txt`; biên bản `<LV>\ra\<NHOM>.soat.md`.
- Máy kiểm khuôn (chạy từ thư mục Repo, tới khi lỗi 0):
  `node kho-rules/dai/lo/toanmath/k7-hk2/ban-do/kiem.mjs "C:/Users/WBPC/bk-kho-lam-viec/bdm/k7/ra/<NHOM>.txt" <danh sách mã dạng của lượt>`
