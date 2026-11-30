# LỜI GIAO TRẠM SOẠN — lý thuyết + ví dụ cho 43 dạng HỌC KÌ II bản đồ mới khối 9 (30/11/2026)

> Tệp này chỉ có ĐƯỜNG DẪN + DANH SÁCH + chỗ khác với lượt 14/10. LUẬT nằm ở spec và brief, tệp này không viết luật.
> Repo = `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2` · `<LV>` = `C:\Users\WBPC\bk-kho-lam-viec\bdm\k9` · `<NHOM>` = mã lượt (H1…H4).

## Đọc theo thứ tự

1. **Brief trạm soạn (khuôn tệp ra, cách viết, thử máy, mục cuối tệp):** `Repo\kho-rules\dai\lo\k9\ban-do\brief-soan.md` — làm đúng §2, §4, §5, §6.
   Hai chỗ của brief đó viết cho dạng học kì I, lượt này THAY như sau:
   - §1 mục 2 (sách) và mục 3 (`k9.md`): hai nguồn đó không còn ở máy này ⇒ dùng mục "Nguồn" bên dưới; luật trình bày khối 9 đọc ở spec (mục 2 dưới đây).
   - §3 dòng "Phạm vi … không dùng Δ / công thức nghiệm / Viète": dòng đó chỉ đúng cho dạng học kì I. Phạm vi của dạng học kì II đọc ở spec (mục 2 dưới đây).
2. **Luật (nguồn duy nhất):** `Repo\spec-giai-bai.md`, mục `## Khối 9` (bắt đầu khoảng dòng 1623):
   - `### Phạm vi kiến thức` — đọc hết, nhất là gạch đầu dòng **"Giữa kì II"** và các quy ước con của nó (phương trình bậc hai, Viète, thống kê, xác suất, hình trụ, cực trị thực tế, làm tròn, $\pi$).
   - `### Đại` — (a) Công cụ được phép / cấm · (b) Trình bày riêng · (c) Sai lầm cần tránh.
   - `**Bản đồ K9 (lý thuyết + ví dụ dạng)**` (cuối mục `### Theo loại nguồn`).
   - Phần A: §A5 dòng "Lý thuyết / ví dụ ghi vào bản đồ" và dòng "LaTeX"; dấu nhân của khối 9 theo mục Khối 9.
   - Thẻ: `Repo\spec-ban-do-toan.md` §8.2.
3. **Hồ sơ từng dạng:** `<LV>\<mã dạng>.md` — mô tả dạng (ĐÍCH), và ở cuối tệp là mục **"CÂU ĐỀ THI THẬT đã giải và kiểm"** (nếu có).

## Nguồn (thay §1 mục 2 của brief)

- **Câu đề thi thật** ở cuối hồ sơ dạng: đề giữa kì II Hà Nội 2024–2026 đã giải và được trạm kiểm giải mù khớp đáp số.
- **Sách dạy thêm Toán 9 kì 2:** bản chữ `C:\Users\WBPC\bk-kho-lam-viec\bdm\k9hk2\sach-hk2.txt` (trích bằng máy, ký hiệu toán bị rơi — chỉ dùng để tìm bài bằng Grep), bản gốc `C:\Users\WBPC\bk-kho-lam-viec\bdm\k9hk2\sach-hk2.pdf` (143 trang; mở đúng trang bằng công cụ Read với `pages` để đọc đề chính xác).
- **Lý thuyết bản đồ cũ khối 9:** `<LV>\lt-cu-k9.md` (hầu hết là học kì I; có thì tham khảo cách diễn đạt).
- Ví dụ nêu ngay trong mô tả dạng (mô tả trích từ SGK Kết nối tri thức 9 tập 2 và từ đề thi).

Thứ tự ưu tiên khi chọn VÍ DỤ (người dùng 30/11: bản đồ học kì II chỉ giữ dạng CÓ TRONG ĐỀ THI): (1) câu đề thi thật trong hồ sơ — giữ nguyên số liệu của đề, viết lại lời giải theo khuôn ví dụ của brief; (2) bài trong sách kì 2 / ví dụ nêu trong mô tả; (3) tự đặt đề — chỉ khi (1), (2) không có bài đúng dạng.
Ở mục `## GHI CHÚ CHO CEO` cuối tệp ra, thêm bảng **nguồn của từng ví dụ**: `| Dạng | Ví dụ 1 | Ví dụ 2 |` với giá trị `đề thi <mã đề + nhãn câu>` / `sách kì 2 tr.<trang> bài <số>` / `mô tả dạng` / `tự đặt`. Không ghi nguồn vào trong ô ví dụ.

## Chỗ riêng của lượt này

- Ô ví dụ của bản đồ **chỉ chứa chữ + công thức**, dây chuyền này chưa có đường gắn hình. Dạng mà đề thường kèm hình (vẽ / đọc đồ thị parabol, biểu đồ tần số, nhận biết yếu tố hình trụ – nón – cầu): viết đề **tự đủ bằng lời hoặc bảng** (bảng: `$\begin{array}{|c|c|}\hline … \\ \hline\end{array}$` trên MỘT dòng), lời giải nêu rõ cách vẽ / cách đọc bằng lời; và ghi dạng đó vào `## GHI CHÚ CHO CEO` dưới nhãn `CẦN HÌNH`.
- Câu đề thi thật có hình: chỉ lấy khi đề hiểu được trọn vẹn không cần hình (được thêm vài chữ mô tả hình, không đổi số liệu).
- Lý thuyết của NHÓM các nhóm học kì II đang trống ⇒ lý thuyết dạng phải tự đủ kiến thức cần dùng (`##TC`), vẫn giữ là phần riêng của dạng.
- KHÔNG ghi DB. KHÔNG sửa / tạo tệp nào trong Repo. Chỉ ghi `<LV>\ra\<NHOM>.txt` và script nháp ở `<LV>\tam\<NHOM>\`. Ghi tệp bằng công cụ Write / Edit.
- Máy kiểm khuôn (chạy từ thư mục Repo, tới khi lỗi 0):
  `node kho-rules/dai/lo/k9/ban-do/kiem.mjs "C:/Users/WBPC/bk-kho-lam-viec/bdm/k9/ra/<NHOM>.txt" <danh sách mã dạng của lượt, cách nhau dấu phẩy>`

## Bốn lượt

| Lượt | Phần | Mã dạng (đúng thứ tự này trong tệp ra) |
|---|---|---|
| H1 | Hàm số $y=ax^2$ · đồ thị · parabol và đường thẳng | NDB03670, NDB03671, NDB03672, NDB03673, NDB03674, NDB03675, NDB03676, NDB03677, NDB03678, NDB03679 |
| H2 | Phương trình bậc hai · Viète | NDB03684, NDB03687, NDB03688, NDB03689, NDB03692, NDB03693, NDB03695, NDB03696, NDB03697, NDB03698, NDB03699, NDB03700 |
| H3 | Tần số · tần số ghép nhóm · xác suất | NDB03701, NDB03702, NDB03703, NDB03704, NDB03705, NDB03706, NDB03707, NDB03708, NDB03709 |
| H4 | Hình trụ · hình nón · hình cầu | NDB03710, NDB03711, NDB03712, NDB03713, NDB03714, NDB03715, NDB03716, NDB03717, NDB03718, NDB03719, NDB03720, NDB03721 |

Mọi dạng của cả bốn lượt đang TRỐNG lý thuyết và TRỐNG ví dụ ⇒ dạng nào cũng soạn cả `@ly_thuyet:` và `@vi_du:`.
