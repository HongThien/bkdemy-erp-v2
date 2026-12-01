# LỜI GIAO TRẠM SOẠN — lý thuyết + ví dụ cho bản đồ mới KHỐI 7 học kì II (01/12/2026)

> Tệp này chỉ có ĐƯỜNG DẪN + DANH SÁCH + chỗ riêng của khối 7. LUẬT nằm ở spec và brief, tệp này không viết luật mới.
> Repo = `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2` · `<LV>` = `C:\Users\WBPC\bk-kho-lam-viec\bdm\k7` · `<NHOM>` = mã lượt (D1…D5, X1, X2, T1).

## Đọc theo thứ tự

1. **Brief trạm soạn (khuôn tệp ra, cách viết, thử máy, mục cuối tệp):** `Repo\kho-rules\dai\lo\k9\ban-do\brief-soan.md` — brief viết cho khối 9, lượt này dùng lại §2 (khuôn), §4 (thử lại bằng máy), §5, §6.
   Những chỗ của brief đó viết riêng cho khối 9, lượt này THAY bằng mục "Chỗ riêng của khối 7" bên dưới: đường dẫn `<LV>`, §1 (nguồn), §3 (phạm vi), dấu nhân, số thập phân, số ví dụ, lệnh máy kiểm.
2. **Luật (nguồn duy nhất):** `Repo\spec-giai-bai.md`, mục `## Khối 7` (khoảng dòng 1074–1250):
   - `### Phạm vi kiến thức` — đọc hết, nhất là gạch đầu dòng **"Giữa kì II"** (Ch VI tỉ lệ thức · Ch VII biểu thức đại số, đa thức một biến · Ch VIII biến cố, xác suất) và dòng **CẤM** (hằng đẳng thức, phương trình bậc hai, Pytago… là lớp 8+).
   - `### Đại` — (a) Công cụ được phép · (b) Trình bày riêng (dòng **Định dạng**) · (c) Sai lầm cần tránh.
   - `### Theo loại nguồn` › **"Bản đồ kiến thức K7 phần Đại (lý thuyết + ví dụ dạng)"** — luật KHÔNG BỊA, thứ tự nguồn.
   - Phần A: §A5 dòng "Lý thuyết / ví dụ ghi vào bản đồ". Thẻ: `Repo\spec-ban-do-toan.md` §8.1, §8.2.
3. **Hồ sơ từng dạng:** `<LV>\<mã dạng>.md` — mô tả dạng (ĐÍCH), ô nào cần soạn, các dạng anh em cùng nhóm (để khỏi lạc dạng), và mục **"CÂU ĐỀ THI THẬT đã giải và kiểm"**.
   Lý thuyết nhóm đang có (không sửa, không chép lại): `<LV>\nhom-<mã nhóm>.md` nếu có tệp. Cả cây khối 7: `<LV>\dang.json`.

## Nguồn (thay §1 của brief)

- **Câu đề thi thật** ở cuối hồ sơ dạng: đề và đề cương giữa kì II, cuối kì II Hà Nội 2024–2026 đã giải và đã qua trạm soát.
- **Sách dạy thêm Toán 7 KNTT học kì 2** (lý thuyết từng bài + bài tập phân dạng, Ch VI–VIII): bản gốc `<LV>\sach\hk2.pdf` (90 trang), bản chữ `<LV>\sach\hk2.txt`.
- **Chuyên đề nâng cao Đại số 7** (cho các nhóm nâng cao): `<LV>\sach\nang-cao.pdf` (32 trang), bản chữ `<LV>\sach\nang-cao.txt`.
  Bản chữ trích bằng máy, **ký hiệu toán bị rơi** — chỉ dùng để TÌM bằng Grep; mỗi trang mở đầu bằng dòng `=================== TRANG n ===================`. Đề và công thức phải đọc ở bản gốc: công cụ Read với `pages: "n"`.
- Ví dụ nêu ngay trong mô tả dạng (mô tả trích từ đề thi và SGK Kết nối tri thức 7 tập 2).

**Luật KHÔNG BỊA của khối 7** (spec, mục "Bản đồ kiến thức K7"): mọi ý lý thuyết và mọi ví dụ phải truy được về một trong các nguồn trên.
- Thứ tự chọn VÍ DỤ: (1) câu đề thi thật trong hồ sơ — giữ nguyên số liệu của đề, viết lại lời giải theo khuôn ví dụ; (2) bài trong hai quyển sách / ví dụ nêu trong mô tả — giải lại đầy đủ. KHÔNG tự đặt đề.
- Mỗi dạng **2 ví dụ** (ví dụ 1 cơ bản đúng dạng, ví dụ 2 khó hơn một bậc vẫn đúng dạng); nguồn chỉ đủ một ví dụ đúng dạng ⇒ viết MỘT ví dụ và ghi dạng đó vào mục `THIẾU NGUỒN` ở cuối tệp; không có nguồn nào ⇒ bỏ hẳn `@vi_du:` của dạng đó, ghi `THIẾU NGUỒN`, và báo trong trả lời cuối. Tối đa 3 ví dụ.
- Lý thuyết: `##TC` lấy từ phần lý thuyết của sách kì 2 (đúng bài của dạng); `##PP` rút từ cách giải của chính các câu đề thật / bài sách thuộc dạng; `##CY` là bẫy thấy được trong nguồn. Ý nào không có trong nguồn thì không viết.
- Cuối tệp, mục `## GHI CHÚ CHO CEO` có bảng **nguồn**: `| Dạng | Lý thuyết | Ví dụ 1 | Ví dụ 2 |` với giá trị `đề thi <mã đề + nhãn câu>` / `sách kì 2 tr.<trang> bài <số>` / `nâng cao tr.<trang>` / `mô tả dạng`. Không ghi nguồn vào trong ô lý thuyết / ví dụ.

## Chỗ riêng của khối 7

- **Ô nào được soạn** ghi ở đầu hồ sơ từng dạng và ở cột "Soạn" của bảng lượt bên dưới. Ô đã có nội dung thì KHÔNG viết lại (máy kiểm chặn).
  Dạng mà NHÓM đã có lý thuyết thì không soạn `@ly_thuyet:` (cổng chấp nhận lý thuyết nhóm).
- **Mô tả** (chỉ lượt T1): thêm khối `@mo_ta:` đứng TRƯỚC `@ly_thuyet:` / `@vi_du:` — một đoạn 1–3 dòng, ≤ 420 chữ, không thẻ `##`: nói bài thuộc dạng trông thế nào để người phân dạng nhận ra (dấu hiệu của đề + một mẫu đề ngắn + chỗ khác với dạng anh em), giọng như các mô tả đang có (xem mô tả các dạng `NDB03743–NDB03749` và các dạng đa thức trong `dang.json`). Mô tả do máy đề xuất — trưởng khối sẽ duyệt lại từng câu.
  Dạng chỉ cần mô tả thì khối của dạng đó chỉ có `@mo_ta:`.
- **Nhãn lời giải là `Bài giải:`** đúng khuôn §2 của brief (đề trong khung `##VD`, một dòng trống, `Bài giải:`, lời giải liền dòng, kết `Vậy …`). Không dùng "Hướng dẫn giải" (app không tách được nhãn đó). Không ghi "Ví dụ 1:" ở đầu đề (app tự đánh số).
- **Dấu nhân là dấu chấm** `.` (`$2x.(3x-4)$`, `$\dfrac{1}{2}.x^2$`) — cấm `\cdot`, `\times`. **Số thập phân** viết `0,25` (không `{,}`). Phân số `\dfrac`. Phần trăm `$12\%$`.
- **Phạm vi lớp 7:** không hằng đẳng thức đáng nhớ (bình phương của tổng / hiệu, hiệu hai bình phương phải nhân ra bằng phép nhân đa thức), không phương trình bậc hai tổng quát / Δ, không phân tích đa thức thành nhân tử như một phương pháp lớp 8 (chỉ đặt thừa số chung nhờ tính chất phân phối, và $A.B=0$ thì $A=0$ hoặc $B=0$), không định lý Bézout / lược đồ Horner trừ khi chính mô tả dạng đòi (nhóm nâng cao: làm đúng cách các câu đề thật trong hồ sơ đã làm). Xác suất: chỉ mức SGK 7 — biến cố chắc chắn (xác suất 1), không thể (xác suất 0), các kết quả đồng khả năng ⇒ xác suất = số kết quả thuận lợi : số kết quả có thể; không quy tắc cộng / nhân xác suất, không tổ hợp.
- **Chia đa thức cho đa thức:** ô lý thuyết / ví dụ chỉ chứa chữ + công thức ⇒ trình bày phép chia theo từng lượt bằng lời như các câu đề thật trong hồ sơ `NDB04005` (chia hạng tử bậc cao nhất → nhân → trừ → lặp lại), không dựng bảng đặt tính.
- Dạng mà đề thường kèm hình / bảng / biểu đồ (vd `NDB04034`): viết đề **tự đủ bằng lời hoặc bảng** (bảng: `$\begin{array}{|c|c|}\hline … \\ \hline\end{array}$` trên MỘT dòng), ghi dạng đó dưới nhãn `CẦN HÌNH` ở cuối tệp. Câu đề thật có hình: chỉ lấy khi đề hiểu được trọn vẹn không cần hình (được thêm vài chữ tả hình, không đổi số liệu).
- Lý thuyết là **của dạng**: ngắn, đúng thứ dùng để làm dạng đó; các dạng cùng nhóm không chép lại nguyên một khối `##TC` giống nhau (ý chung chỉ nêu một dòng, phần còn lại là chỗ riêng của dạng).
- KHÔNG ghi DB. KHÔNG sửa / tạo tệp nào trong Repo. Chỉ ghi `<LV>\ra\<NHOM>.txt` và script nháp ở `<LV>\tam\<NHOM>\`. Ghi tệp bằng công cụ Write / Edit.
- Máy kiểm khuôn (chạy từ thư mục Repo, tới khi lỗi 0):
  `node kho-rules/dai/lo/toanmath/k7-hk2/ban-do/kiem.mjs "C:/Users/WBPC/bk-kho-lam-viec/bdm/k7/ra/<NHOM>.txt" <danh sách mã dạng của lượt, cách nhau dấu phẩy>`
- Thử lại bằng máy (brief §4): script node ở `<LV>\tam\<NHOM>\thu.mjs` — thay số vào đề, kiểm từng dòng biến đổi đa thức bằng ≥ 3 giá trị của biến (phân số chính xác / BigInt), kiểm thương và dư bằng $A=B.Q+R$, đếm lại kết quả có thể / thuận lợi bằng liệt kê.

## Các lượt

| Lượt | Phần | Soạn | Mã dạng (đúng thứ tự này trong tệp ra) |
|---|---|---|---|
| D1 | Biểu thức đại số · đơn thức một biến | lý thuyết + ví dụ | NDB03977, NDB03978, NDB03979, NDB03980, NDB03981, NDB03982, NDB03983 |
| D2 | Thu gọn, sắp xếp, bậc, hệ số · cộng trừ đa thức | lý thuyết + ví dụ | NDB03984, NDB03985, NDB03986, NDB03987, NDB03988, NDB03989, NDB03995, NDB03996, NDB03997 |
| D3 | Nghiệm của đa thức · xác định hệ số | lý thuyết + ví dụ | NDB03990, NDB03991, NDB03992, NDB03993, NDB03994, NDB04009, NDB04010, NDB04011, NDB04012 |
| D4 | Nhân, chia đa thức · bài toán thực tế | lý thuyết + ví dụ | NDB03998, NDB03999, NDB04000, NDB04001, NDB04002, NDB04003, NDB04004, NDB04005, NDB04006, NDB04007, NDB04008 |
| D5 | Đa thức nâng cao: giá trị · hệ thức · chia hết | lý thuyết + ví dụ | NDB04013, NDB04014, NDB04015, NDB04016, NDB04017, NDB04018, NDB04019, NDB04020, NDB04021, NDB04022 |
| X1 | Kết quả có thể, thuận lợi · phân loại biến cố | lý thuyết + ví dụ | NDB04023, NDB04024, NDB04025, NDB04026, NDB04027, NDB04028, NDB04029, NDB04030 |
| X2 | Tính xác suất | lý thuyết + ví dụ | NDB04031, NDB04032, NDB04033, NDB04034, NDB04035, NDB04036, NDB04037, NDB04038, NDB04039 |
| T1 | Tỉ lệ thức: mô tả 20 dạng + ô còn trống | theo hồ sơ từng dạng | NDB03723, NDB03724, NDB03725, NDB03726, NDB03729, NDB03727, NDB03728, NDB03730, NDB03731, NDB03732, NDB03733, NDB03734, NDB03735, NDB03736, NDB03737, NDB03738, NDB03739, NDB03740, NDB03741, NDB03742, NDB03747, NDB03749 |

Lượt T1: 20 dạng đầu cần `@mo_ta:`; thêm `NDB03727` cần ví dụ, `NDB03740` cần lý thuyết, `NDB03747` và `NDB03749` chỉ cần lý thuyết (đã có mô tả). Luật gán Tỉ lệ thức đã chốt 30/11 (spec, gạch đầu dòng "Giữa kì II": dạng "tích" = `2x=3y=5z`, "thương" = `x/2=y/3`; lời văn "chia theo tỉ lệ" ⇒ `NDB03741`; thuần "tìm x, y biết dãy tỉ số và tổng / hiệu" ⇒ `NDB03726`) — mô tả phải khớp các luật đó.
