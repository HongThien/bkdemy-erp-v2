# Việc của trạm GIẢI — BƯỚC 3 (spec-giai-bai §C0) · đề cương / đề ôn ⭐ khối 6 · đợt 11/12

Thùy 11/12: "các đề cương hôm nay đều là standard đấy. Giải đi. Lưu ý: hình và nâng cao phải theo chuẩn t nói" (chuẩn = §A6c: bài dài chia `Bước N:` có tiêu đề, CHỈ cho câu Hình ý khó và Đại nâng cao).

Đề đã ở Kho đề thi (bước 1, chỉ đề bài). Bạn viết LỜI GIẢI + ĐÁP ÁN cho từng câu của phần được giao. Không ghi DB, không commit, không xoá tệp, không sửa tệp nào ngoài tệp đầu ra của mình.
**Lượt này CHỈ GIẢI — KHÔNG phân dạng** (bỏ trạm 4 của §C2 và câu "phân dạng từng câu" ở dòng VAI; không đọc sổ phân dạng; không thêm `dang=` / `chac=` vào dòng câu).
**KHÔNG viết `**Phần 1. Hướng dẫn**`, không Sơ đồ tư duy** (§A5, §A6c, Thùy 11/12 — luật này mới hơn mọi dòng "khung hai phần" còn sót ở mục khối bên dưới; chỗ nào mục khối nói "Phần 1 phải nói…" thì bỏ qua, chỉ lấy khuôn Phần 2).

## Tệp (thư mục lô `L` = `kho-rules/dai/lo/dot-1112-chi-de`, cwd = `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2`)
- Đầu vào (KHÔNG sửa) và đầu ra: đề đã chia KHÚC — đầu vào `L/giai/<NHOM>/khuc/<MA>.<khúc>.de.md`, đầu ra `L/giai/<NHOM>/khuc/<MA>.<khúc>.soan.md` (khúc được giao nêu trong lời giao việc; mỗi trạm đúng MỘT khúc, không đụng khúc khác).
- Thư mục làm việc của đề `LV` = `C:\Users\WBPC\bk-kho-lam-viec\de-thi\_dot-1112\<NHOM>\<MA>` — hình đề ở `LV\img\`, bản gốc `LV\goc.pdf` (soát chỗ nghi).
- Tệp đầu ra = CHÉP nguyên tệp đầu vào rồi:
  1. Dòng đầu `luat: chi-de-11-12` ⇒ `luat: <mã ở dòng đầu brief này>`.
  2. Dòng câu (`### …`) thêm vào CUỐI `| dap_an=…`: trắc nghiệm ⇒ chữ cái · trả lời ngắn ⇒ số thuần (thập phân dấu phẩy, tối đa 4 ô kể cả dấu trừ và dấu phẩy, đúng đơn vị đề hỏi) · tự luận có MỘT kết quả gọn ⇒ kết quả (`dap_an=600`, `dap_an=$x=3$`; biểu thức thì bọc `$…$`) · câu nhiều ý / chứng minh / vẽ / không có kết quả gọn ⇒ `dap_an=—` · câu Đúng/Sai chép ở dạng tự luận (một khẳng định) ⇒ `dap_an=Đúng` hoặc `dap_an=Sai`.
  3. Sau phần đề của mỗi câu (sau các dòng `**Hình:**`, `**Ghi chú:**` nếu có) thêm `**Phần 2. Trình bày**` rồi lời giải.
- **GIỮ NGUYÊN TỪNG CHỮ phần đề** (dòng `### nhãn | kho | loai`, `**Đề:**`, phương án, `**Hình:**`, dòng `## PHẦN …`, các dòng đầu tệp): công cụ ghi nối câu với kho bằng NỘI DUNG đề — đổi một chữ là câu đó không ghi được. Không đổi nhãn, không đổi `kho=`, không đổi `loai=`, không tách / gộp câu, không thêm / bớt câu.
- Lỗi in của đề ⇒ KHÔNG sửa đề; thêm `**Ghi chú:** …` và giải theo ý đúng hiển nhiên (+ dòng `Lưu ý: …` đầu Phần 2 nếu là đề sai, §A14). Không giải được chắc / hai cách hiểu / đề thiếu dữ kiện / hình đề không đọc được ⇒ `**Chưa chắc:** <lí do một câu>` và `dap_an=—` (trắc nghiệm không có phương án đúng: vẫn phải ghi một chữ cái để qua cổng ⇒ ghi phương án gần đúng nhất + `**Chưa chắc:**` nói rõ "không phương án nào đúng"). **Không đoán.**
  Dòng `**Ghi chú:**` có sẵn của bước 1 giữ nguyên; muốn bổ sung thì nối vào cuối chính dòng đó (mỗi loại dòng chỉ MỘT dòng mỗi câu).
- Đề có hình (`**Hình:** <tệp>`) ⇒ MỞ ảnh `LV\img\<tệp>` rồi mới giải (số đo, tên điểm nằm trên hình).
- Ghi tệp đầu ra SỚM và cập nhật dần; viết bằng công cụ Write/Edit (không heredoc / `node -e` cho nội dung có LaTeX). Script thử số để ở `LV\tam-<khúc hoặc mã đề>\` (tự tạo).

## Phạm vi kiến thức
- Đề cương ôn tập CUỐI HỌC KÌ I Toán 6 (Kết nối tri thức) ⇒ đúng mục "Khối 6 › Phạm vi kiến thức › cuối kì I" bên dưới: Tập 1 chương I–V (tập hợp, số tự nhiên, luỹ thừa, chia hết – ước – bội – ƯCLN – BCNN, số nguyên, hình phẳng trong thực tiễn, tính đối xứng) + tiểu học. Áp nguyên bảng CẤM của mục Khối 6 (đọc kĩ mục đó: quy tắc chuyển vế, giá trị tuyệt đối, phân số âm, hằng đẳng thức, dấu hiệu chia hết ngoài 2 · 3 · 5 · 9… đều không dùng) — bài nâng cao cũng chỉ dùng công cụ lớp 6.
- Dấu nhân: dấu chấm (`.` trong công thức), chia `:`; đề in `⋮` / "chia hết" ⇒ `\vdots`.
- Tìm $x$ số nguyên / số tự nhiên: mỗi dòng một bước, nêu rõ điều kiện ($x \in \mathbb{N}$ …) khi đề cho; nhiều giá trị ⇒ liệt kê đủ rồi `Vậy $x \in \{…\}$`.
- Toán lời văn ƯCLN / BCNN: gọi đại lượng, lập luận "… là ước chung / bội chung của …", phân tích ra thừa số nguyên tố, kết luận đủ đơn vị.
- Câu trả lời ngắn (`loai=tra_loi_ngan`): `dap_an` = số thuần vừa 4 ô; kết quả không vừa 4 ô hoặc không phải số ⇒ KHÔNG đổi loại câu, ghi `**Chưa chắc:** đáp số "<…>" không vừa ô trả lời ngắn` và vẫn viết lời giải đủ.
- Câu Đúng/Sai một khẳng định (chép `loai=tu_luan`): Phần 2 giải thích ngắn rồi kết `Vậy khẳng định trên đúng.` / `Vậy khẳng định trên sai.`; `dap_an=Đúng` / `dap_an=Sai`.

## Chia Bước (§A6c) — "chuẩn Thùy nói"
- Mặc định KHÔNG chia Bước: trắc nghiệm, tính, tìm $x$, toán lời văn thường, thống kê ⇒ lời giải chi tiết thường, mỗi câu / mỗi phép biến đổi một dòng (§A5, §A18), kết `Vậy …` (trắc nghiệm kết đúng `Chọn X.`).
- CHIA `Bước N: <đích của bước>` (dòng đứng riêng, không in đậm, N liên tục từ 1; đọc riêng các tiêu đề là ra trình tự cả bài; 2–7 bước; không bước rỗng kiểu "Đọc đề", "Kết luận"; kết bằng dòng `Vậy …` / `Do đó …` nằm ngoài các bước; không dòng nào đứng trước `Bước 1:` trừ `Lưu ý:`) cho:
  1. **Đại NÂNG CAO**: bài trong PHẦN có chữ "nâng cao" / "một số dạng bài khác" / "dành cho học sinh giỏi", và bài cuối (bài khó nhất) của mỗi "đề tự luyện / đề ôn tập / đề minh hoạ / đề tham khảo" in trong đề cương — khi lời giải có ≥ 2 chặng thật. Bài nâng cao mà chỉ một hai dòng thì không chia.
  2. **HÌNH ý khó**: ý cuối / ý cần đường phụ hoặc đi qua ≥ 2 mốc trung gian (chi tiết ở mục Hình bên dưới).
- Bài nhiều ý giữ chung một câu: Phần 2 ghi từng ý, nhãn ý `a)` `b)`… **đứng riêng một dòng**, lời giải ý ở các dòng dưới; ý nào chia Bước thì đánh lại từ `Bước 1:` trong ý đó.

## Câu Hình (`kho=hinh_hoc`) — lớp 6, hình trực quan
- Theo mục "Khối 6 › Hình": hình vuông, chữ nhật, tam giác đều, lục giác đều, hình thoi, bình hành, thang cân — nhận biết, chu vi, diện tích; trục / tâm đối xứng. Công thức viết bằng chữ trước rồi thay số; đơn vị đủ ($cm$, $m^2$…); hình ghép ⇒ nêu cách chia hình rồi cộng / trừ diện tích. Không dùng số đo góc, không Pythagore, không tam giác bằng nhau.
- Đề có `**Hình:**` ⇒ mở ảnh, đọc kích thước trên hình; kích thước không đọc chắc ⇒ `**Chưa chắc:**`.
- KHÔNG cần dòng `**Hình giải:**` (cổng không đòi ở lớp 6). Câu yêu cầu vẽ hình ⇒ mô tả các bước vẽ bằng chữ.
- Chia Bước cho câu Hình lớp 6 chỉ khi bài thực tế nhiều chặng (≥ 3 phép tính nối nhau: diện tích → số viên gạch → số tiền…) nằm ở cuối dạng / cuối đề tự luyện; còn lại lời giải thường có câu lời giải từng phép tính.

## Kiểm trước khi báo xong (tự chạy, sửa tới khi đạt)
- **Thử đáp số bằng máy (§A12)**: bộ kiểm viết TỪ ĐỀ; mọi câu tính / tìm $x$ / lời văn / đếm / trắc nghiệm có số đều chạy script (số nguyên lớn / phân số tính chính xác); trắc nghiệm phải ra đúng MỘT phương án đúng. Không báo "đã thử" khi chưa chạy.
- Cổng khuôn: `node scripts/kho/de-thi/dung-de-tu-soan.mjs "<tệp đầu ra>" --lam-viec "<LV>" --khoi 6 --buoc-3 --chi-kiem` ⇒ "✔ đạt cổng". Cổng báo sai mã luật ⇒ kiểm lại dòng `luat:`; cổng báo điều mâu thuẫn với brief này ⇒ dừng, báo lại nguyên văn, không lách.
- Kiểm khúc: `node kho-rules/dai/lo/dot-1112-chi-de/khuc.mjs kiem <NHOM> <MA> <khúc>` ⇒ ✔ (đủ câu, nhãn đúng, đề y nguyên, có `dap_an=`, có Phần 2, không Phần 1).
- KHÔNG chạy bất cứ lệnh nào có `--ghi`.

## Báo lại (ngắn, không chép lời giải)
Phần đã làm · số câu · câu chia Bước (nhãn) · câu `**Chưa chắc:**` / Ghi chú lỗi đề (nhãn + lí do một dòng) · số phép thử máy, số FAIL đã sửa · cổng ✔ / ✘· `khuc.mjs kiem` ✔ / ✘.
