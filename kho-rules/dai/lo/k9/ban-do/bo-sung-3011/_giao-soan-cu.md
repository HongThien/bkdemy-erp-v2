# LỜI GIAO TRẠM SOẠN — lý thuyết + ví dụ cho 32 dạng CŨ còn thiếu của bản đồ mới khối 9 (30/11/2026, lượt C1–C3)

> Tệp này chỉ có ĐƯỜNG DẪN + DANH SÁCH + chỗ khác với lượt 14/10. LUẬT nằm ở spec và brief, tệp này không viết luật.
> Repo = `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2` · `<LV>` = `C:\Users\WBPC\bk-kho-lam-viec\bdm\k9` · `<NHOM>` = mã lượt (C1, C2, C3).

## Đọc theo thứ tự

1. **Brief trạm soạn (khuôn tệp ra, cách viết, thử máy, mục cuối tệp):** `Repo\kho-rules\dai\lo\k9\ban-do\brief-soan.md` — làm đúng §2, §4, §5, §6.
   - §1 mục 2 (sách đã trích) và mục 3 (`k9.md`): hai nguồn đó không còn ở máy này ⇒ dùng mục "Nguồn" bên dưới; luật trình bày khối 9 đọc ở spec (mục 2 dưới đây).
   - §3 (phạm vi kiến thức) viết ngày 14/10; từ 15/11 luật duy nhất là spec ⇒ chỗ nào §3 khác spec thì **spec thắng**.
2. **Luật (nguồn duy nhất):** `Repo\spec-giai-bai.md`, mục `## Khối 9` (bắt đầu khoảng dòng 1623):
   - `### Phạm vi kiến thức` — đọc hết (thứ tự chương, "không dùng kiến thức của bài sau", các quy ước về cực trị bài thực tế và Cô-si, các ghi chú riêng về mô tả dạng NDB01209, NDB01203…).
   - `### Đại` — (a) Công cụ được phép / cấm · (b) Trình bày riêng · (c) Sai lầm cần tránh.
   - `**Bản đồ K9 (lý thuyết + ví dụ dạng)**` (cuối mục `### Theo loại nguồn`).
   - Phần A: §A5 dòng "Lý thuyết / ví dụ ghi vào bản đồ" và dòng "LaTeX"; dấu nhân của khối 9 theo mục Khối 9.
   - Thẻ: `Repo\spec-ban-do-toan.md` §8.2.
3. **Hồ sơ từng dạng:** `<LV>\<mã dạng>.md` — mô tả dạng (ĐÍCH); lý thuyết dạng đang có hay trống; dạng bản đồ cũ tương ứng (nếu có); và ở cuối tệp mục **"NGUỒN THẬT cho ví dụ"**: dòng "Cần soạn: …" nói rõ dạng này phải soạn LÝ THUYẾT, VÍ DỤ hay cả hai, rồi (a) câu trong kho đang gán vào dạng, (b) câu đề thi / đề cương đã giải và kiểm.
   Lý thuyết của NHÓM (đã có, KHÔNG sửa, không chép lại): `<LV>\nhom-<mã nhóm>.md` nếu có tệp — mã nhóm ghi ở dòng thứ hai của hồ sơ.

## Nguồn (thay §1 mục 2 của brief)

- Mục "NGUỒN THẬT cho ví dụ" ở cuối hồ sơ dạng.
- Lý thuyết bản đồ cũ khối 9: `<LV>\lt-cu-k9.md` (Grep theo tên dạng / từ khoá).
- Sách khối 9 trên ổ E (đọc bằng công cụ Read với `pages`, khi cần): `E:\BK ACADEMY\Tài liệu tham khảo\K9\ly-thuyet-va-phan-dang-bai-tap-toan-9-hoc-ki-1-ngo-duc-tai.pdf`, `E:\BK ACADEMY\Tài liệu tham khảo\K9\tai-lieu-hoc-tap-mon-toan-9-hoc-ki-1-nam-hoc-2025-2026.pdf`. Sách kì 2 (bản chữ để Grep, ký hiệu toán bị rơi): `C:\Users\WBPC\bk-kho-lam-viec\bdm\k9hk2\sach-hk2.txt`, bản gốc `…\k9hk2\sach-hk2.pdf`.

Thứ tự ưu tiên khi chọn VÍ DỤ: (1) câu đề thi / đề cương ở mục (b) của hồ sơ — giữ nguyên số liệu của đề, viết lại lời giải theo khuôn ví dụ của brief; (2) câu trong kho ở mục (a) — giữ số liệu, TỰ GIẢI LẠI (lời giải trong kho chỉ để tham khảo, có thể sai hoặc trái luật khối 9 hiện hành); (3) bài trong sách; (4) tự đặt đề — khi (1)–(3) không có bài đúng dạng.
Ở mục `## GHI CHÚ CHO CEO` cuối tệp ra, thêm bảng **nguồn của từng ví dụ**: `| Dạng | Ví dụ 1 | Ví dụ 2 |` với giá trị `đề thi <mã đề + nhãn câu>` / `kho <mã câu>` / `sách <tên ngắn> tr.<trang>` / `tự đặt`. Không ghi nguồn vào trong ô ví dụ.

## Chỗ riêng của lượt này

- Dạng nào hồ sơ ghi "KHÔNG soạn lý thuyết (dạng đã có)" thì bỏ hẳn phần `@ly_thuyet:`; dạng nào ghi "LÝ THUYẾT dạng (ô đang trống…)" thì phải có `@ly_thuyet:` — kể cả khi nhóm đã có lý thuyết (khi đó lý thuyết dạng chỉ viết phần RIÊNG của dạng, không chép lại phần chung của nhóm). Máy kiểm khuôn sẽ bắt đúng điều này.
- Mọi dạng của ba lượt đều đang TRỐNG ví dụ ⇒ dạng nào cũng soạn `@vi_du:`.
- Ô ví dụ chỉ chứa chữ + công thức (chưa có đường gắn hình). Dạng mà đề thường kèm hình: viết đề tự đủ bằng lời; ghi dạng đó vào `## GHI CHÚ CHO CEO` dưới nhãn `CẦN HÌNH`.
- Mô tả dạng trái với luật khối 9 ở spec (spec đã nêu sẵn vài ca, ví dụ mô tả ghi "dùng Cauchy" cho bài thực tế): làm theo cách spec chỉ định cho ca đó, và ghi vào `## GHI CHÚ CHO CEO`. Không tự đổi mô tả.
- KHÔNG ghi DB. KHÔNG sửa / tạo tệp nào trong Repo. Chỉ ghi `<LV>\ra\<NHOM>.txt` và script nháp ở `<LV>\tam\<NHOM>\`. Ghi tệp bằng công cụ Write / Edit.
- Máy kiểm khuôn (chạy từ thư mục Repo, tới khi lỗi 0):
  `node kho-rules/dai/lo/k9/ban-do/kiem.mjs "C:/Users/WBPC/bk-kho-lam-viec/bdm/k9/ra/<NHOM>.txt" <danh sách mã dạng của lượt, cách nhau dấu phẩy>`

## Ba lượt

| Lượt | Phần | Mã dạng (đúng thứ tự này trong tệp ra) |
|---|---|---|
| C1 | Bài toán cổ điển · gửi tiết kiệm · các mô hình toán thực tế nâng cao (tối ưu doanh thu, chi phí, chu vi – diện tích, thể tích, hình nội tiếp) | NDB01338, NDB01635, NDB01203, NDB01204, NDB01205, NDB01207, NDB01208, NDB01209, NDB01210, NDB01211, NDB01212, NDB01630 |
| C2 | Bất đẳng thức một biến · hai biến đối xứng (GTLN – GTNN) | NDB01380, NDB01381, NDB01382, NDB01383, NDB01384, NDB01385, NDB01386, NDB01387, NDB01388, NDB01389 |
| C3 | Dồn biến · biểu thức bậc nhất hai biến · tính chất và chứng minh bất đẳng thức | NDB01390, NDB01391, NDB01392, NDB01393, NDB01394, NDB01629, NDB01395, NDB01396, NDB01397, NDB01398 |
