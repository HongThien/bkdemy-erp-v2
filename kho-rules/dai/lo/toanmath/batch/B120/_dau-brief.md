# ĐẦU RIÊNG BATCH B120 — K9 SÁCH BÀI TẬP CHƯƠNG 6 (KNTT): HÀM SỐ y=ax² VÀ PHƯƠNG TRÌNH BẬC HAI (Word, có lời giải) — chỉ đường dẫn + bảng; LUẬT ở spec-giai-bai.md, brief này không viết luật

- **Nguồn**: sách Word do giáo viên soạn (không phải đề thi), thư mục `E:\BK ACADEMY\Năm học 2025 - 2026\Tài liệu tham khảo\Lớp 9\Chương 6_…`: mỗi bài có một tệp "Đề bài" và một tệp "Lời giải". Công thức MathType đã đổi sang LaTeX (`mathtype-thu/doc-docx.mjs`) — đọc bằng chữ, KHÔNG có ảnh trang để đối chiếu; chỗ nghi chữ/số in sai ⇒ `**Chưa chắc:**` nêu nguyên văn.
- **Lô mẫu của nguồn "sách Word K9"**: luật tách ý, mã nhãn, phân dạng áp như Phần A + mục Khối 9. Chỗ luật chưa phủ mà phải chọn quy ước ⇒ ghi vào "## GHI CHÚ CHO NGƯỜI DUYỆT" (điều phối rút luật).
- `<MA>` = `B120-NN` — bảng đề ở dưới. `<LV>` = `C:\Users\WBPC\bk-kho-lam-viec\de-thi\toanmath\B120\<MA>` gồm: `de-trich.txt` (đề — nguồn chép) · `loi-giai-trich.txt` (lời giải in kèm: NHÂN CHỨNG, không phải nguồn chép; tự giải trước rồi mới so) · `img-de\` và `img-lg\` (ảnh nhúng trong Word, tên đúng `imageN` ở dấu `[[img:imageN.ext]]` trong tệp trích) · `img\` (nơi đặt hình của tệp soạn) · `tam\` (script) · `de.boc.json`.
- Tệp soạn: `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2\kho-rules\dai\lo\toanmath\batch\B120\<MA>.soan.md`. Dòng đầu `luat: <mã>` chép từ dòng đầu của brief. **Không ghi dòng `nam:`** (sách không có năm thi). `bo_sach: KNTT`.
- **Tên đề** (đúng từng chữ ở cột cuối của bảng): `# ĐỀ | <tên đề>`. Tên này thành `ten_de_goc` của mọi câu — đừng đổi.
- **Nhãn câu** (`### <nhãn> | kho=… | loai=… | dap_an=… | dang=… | chac=…`): trắc nghiệm / tự luyện dùng đúng nhãn in trong sách: `Câu 5`, ý con `Câu 5a`. Ví dụ theo dạng: `Dạng 2 Ví dụ 3` (số ví dụ đánh lại từ 1 ở mỗi dạng; ý con `Dạng 2 Ví dụ 3a`). Nhãn không được trùng trong cùng một tệp.
- **Phần**: mỗi tệp một phần `## PHẦN 1 | <tên phần> | <trac_nghiem | tu_luan>`; phần Ví dụ và Tự luyện là `tu_luan` (câu trả lời ngắn / trắc nghiệm chỉ khi ĐỀ in 4 phương án A–D).
- Cổng (chạy ở Repo, sửa tới khi "✔ đạt cổng"): `node scripts/kho/de-thi/dung-de-tu-soan.mjs kho-rules/dai/lo/toanmath/batch/B120/<MA>.soan.md --lam-viec "C:/Users/WBPC/bk-kho-lam-viec/de-thi/toanmath/B120/<MA>" --khoi 9 --chi-kiem`
- Hình đề (đồ thị, bảng ảnh…) lấy từ `img-de\`: chép (Copy) sang `img\` rồi ghi `**Hình:** <tệp> | nguon=goc`; MỞ ẢNH xem đúng bài. Hình trong lời giải sách (đồ thị minh hoạ): máy vẽ lại bằng code nếu cần `**Hình giải:**` (§A8), không bắt buộc. Hình vẽ lại xong ⇒ **người điều phối** đẩy kho. Trạm không tự đẩy.

## ⭐ Bản đồ K9 — PHÂN DẠNG TRƯỚC KHI GIẢI (spec §A3; truy vấn từ DB lúc 2026-12-01 21:23 giờ VN)

- Danh mục dạng: `C:\Users\WBPC\bk-kho-lam-viec\de-thi\toanmath\_ban-do-k9\ban-do-k9-muc-luc.md` (chủ đề 4 "Hàm số bậc hai - Định lý Viette": hàm số y=ax² · đồ thị · parabol – đường thẳng · phương trình bậc hai · Viète). Lý thuyết + mô tả + ví dụ đầy đủ từng dạng: `C:\Users\WBPC\bk-kho-lam-viec\de-thi\toanmath\_ban-do-k9\ban-do-k9-chi-tiet.txt` (tìm theo mã `[NDB…]`; đọc ĐỦ mô tả + lý thuyết + ví dụ của dạng ứng viên rồi mới gán).
- Câu **không khớp rõ dạng nào** ⇒ `dang=—` + `chac=—` + MỘT dòng lí do mở bằng đúng một nhãn `THIẾU DẠNG: <tên nên có> (nhóm NNB… gần nhất)` | `KHÔNG THUỘC CHỦ ĐỀ: …` | `THIẾU HÌNH: …` | `ĐỀ LỖI: …`. **Không tự thêm dạng vào bản đồ.** Bài giải bất phương trình / biện luận nghiệm bằng đồ thị, mệnh đề trắc nghiệm lý thuyết thuần: có dạng thì gán, không thì nhãn THIẾU DẠNG.
- Phân kho: hàm số, phương trình, parabol, đường thẳng ⇒ `kho=dai`.
- ⚠️ **Mốc kiến thức theo từng bài sách** (lời giải phải nằm trong phạm vi tới hết bài ấy; sách là nhân chứng, nhưng nếu cách sách dùng kiến thức học sau bài đó thì giải cách khác trong phạm vi + `**Chưa chắc:**` nếu không có cách nào):
  - **Bài 18** (hàm số y=ax²): lớp 6–8 + Chương 1–5 lớp 9 (hệ phương trình, bất phương trình, căn thức) + Bài 18. CHƯA học công thức nghiệm phương trình bậc hai (Bài 19), Viète (Bài 20). Phương trình dạng ax²=c, tích bằng 0, phân tích nhân tử thì được dùng.
  - **Bài 19** (phương trình bậc hai một ẩn): thêm Bài 19 — biệt thức Δ, Δ', công thức nghiệm, điều kiện số nghiệm. CHƯA học Viète (Bài 20).
  - Vẫn CẤM mọi mục "Đã bỏ khỏi chương trình 2018" của spec.
- Tên dạng và mã dạng của chủ đề này: tra mục lục; không đoán mã từ trí nhớ.
- **Nguồn sách có thể in sai** (đề thiếu điều kiện, phương án trùng nhau — vd Bài 18 Câu 32 phương án C và D cùng "1"): chép đúng như in, soạn lời giải theo ý đề hợp lý nhất, nêu rõ ở `**Chưa chắc:**` (nguyên văn chỗ in + vì sao nghi). Câu có `**Chưa chắc:**` không tự vào kho. Đừng sửa đề im lặng.
- **Đáp án in trong "Lời giải"**: nhân chứng. Lệch đáp số tự giải ⇒ kiểm bằng máy (script viết từ ĐỀ) rồi ghi rõ ai sai ở `**Chưa chắc:**` hoặc "## GHI CHÚ CHO NGƯỜI DUYỆT".

## Bảng đề

| MA | Bài | Phần | Phạm vi trong sách | Tên đề (đúng từng chữ) |
|---|---|---|---|---|
| B120-01 | Bài 18 | Ví dụ theo dạng | Dạng 1–6 của Bài 18 (ví dụ có lời giải; KHÔNG gồm 3 ví dụ nằm trong phần A Kiến thức cơ bản) | `Sách Toán 9 KNTT Chương 6 — Bài 18 — Ví dụ theo dạng` |
| B120-02 | Bài 18 | Bài tập trắc nghiệm | Câu 1–32 (phần C) | `Sách Toán 9 KNTT Chương 6 — Bài 18 — Bài tập trắc nghiệm` |
| B120-03 | Bài 18 | Bài tập tự luyện | Câu 1–26 (phần D, tự luận) | `Sách Toán 9 KNTT Chương 6 — Bài 18 — Bài tập tự luyện` |
| B120-04 | Bài 19 | Ví dụ theo dạng | Dạng 1–6 của Bài 19 (ví dụ có lời giải; KHÔNG gồm ví dụ nằm trong phần A) | `Sách Toán 9 KNTT Chương 6 — Bài 19 — Ví dụ theo dạng` |
| B120-05 | Bài 19 | Bài tập trắc nghiệm | phần C | `Sách Toán 9 KNTT Chương 6 — Bài 19 — Bài tập trắc nghiệm` |
| B120-06 | Bài 19 | Bài tập tự luyện | phần D (tự luận) | `Sách Toán 9 KNTT Chương 6 — Bài 19 — Bài tập tự luyện` |
