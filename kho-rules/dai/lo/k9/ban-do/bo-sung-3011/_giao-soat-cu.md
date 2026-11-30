# LỜI GIAO TRẠM SOÁT — lý thuyết + ví dụ 32 dạng CŨ còn thiếu của bản đồ mới khối 9 (30/11/2026, lượt C1–C3)

> Tệp này chỉ có ĐƯỜNG DẪN + chỗ khác với lượt 14/10. LUẬT nằm ở spec và brief.
> Repo = `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2` · `<LV>` = `C:\Users\WBPC\bk-kho-lam-viec\bdm\k9` · `<NHOM>` = mã lượt (C1, C2, C3).

## Đọc theo thứ tự

1. **Brief trạm soát:** `Repo\kho-rules\dai\lo\k9\ban-do\brief-soat.md` — làm đúng §2, §3, §4 (chép bản gốc sang `<NHOM>.goc.txt` trước khi sửa; biên bản `<NHOM>.soat.md`, dòng đầu `KẾT LUẬN: ĐẠT` hoặc `KẾT LUẬN: CHƯA ĐẠT — <vì sao>`).
   Dòng "Đúng phạm vi" ở §2 của brief đó viết ngày 14/10; từ 15/11 luật duy nhất là spec ⇒ chỗ nào khác spec thì spec thắng.
2. **Lời giao trạm soạn của lượt này** (nguồn, thứ tự ưu tiên ví dụ, chỗ riêng, danh sách dạng từng lượt): `C:\Users\WBPC\bk-kho-lam-viec\bdm\k9hk2\_giao-soan-cu.md`, và brief trạm soạn nó trỏ tới.
3. **Luật (nguồn duy nhất):** `Repo\spec-giai-bai.md`, mục `## Khối 9` — `### Phạm vi kiến thức`, `### Đại` (a)(b)(c), `**Bản đồ K9 (lý thuyết + ví dụ dạng)**`; Phần A §A5; thẻ ở `Repo\spec-ban-do-toan.md` §8.2.
4. Hồ sơ từng dạng `<LV>\<mã dạng>.md` (mô tả = đích; cuối tệp là mục "NGUỒN THẬT cho ví dụ" và dòng "Cần soạn: …"); lý thuyết nhóm `<LV>\nhom-<mã nhóm>.md` nếu có. Tệp soạn `<LV>\ra\<NHOM>.txt`.

## Chỗ riêng của lượt này

- Ví dụ lấy từ đề thi / câu trong kho (bảng nguồn ở mục `## GHI CHÚ CHO CEO` của tệp soạn): đối chiếu số liệu đề với câu gốc trong hồ sơ — lệch số liệu là lỗi. Đáp số của câu trong kho KHÔNG phải nhân chứng (có thể sai): tự giải lại.
- Mọi ví dụ phải **tự giải lại bằng máy** (script ở `<LV>\tam\soat-<NHOM>\`): GTLN – GTNN quét số trên miền điều kiện và kiểm điểm đạt dấu "="; bất đẳng thức thử ngẫu nhiên nhiều bộ giá trị thoả điều kiện để tìm phản ví dụ; bài thực tế tính lại từ đề.
- Lý thuyết dạng không chép lại lý thuyết nhóm (dạng có tệp nhóm); dạng mà nhóm chưa có lý thuyết thì lý thuyết dạng phải tự đủ.
- Hai ví dụ của một dạng và ví dụ của các dạng anh em cùng nhóm không trùng nhau, không lạc dạng (đối chiếu mô tả từng dạng trong nhóm).
- KHÔNG ghi DB. KHÔNG sửa / tạo tệp nào trong Repo, không chạy git. Sửa thẳng `<LV>\ra\<NHOM>.txt`; biên bản `<LV>\ra\<NHOM>.soat.md`.
- Máy kiểm khuôn (chạy từ thư mục Repo, tới khi lỗi 0):
  `node kho-rules/dai/lo/k9/ban-do/kiem.mjs "C:/Users/WBPC/bk-kho-lam-viec/bdm/k9/ra/<NHOM>.txt" <danh sách mã dạng của lượt>`
