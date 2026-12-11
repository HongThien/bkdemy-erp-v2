# Việc của trạm GIẢI — BƯỚC 3 (spec-giai-bai §C0) · đề cương / đề ôn ⭐ khối 3 · đợt 11/12

Thùy 11/12: "các đề cương hôm nay đều là standard đấy. Giải đi. Lưu ý: hình và nâng cao phải theo chuẩn t nói" (chuẩn = §A6c: bài dài chia `Bước N:` có tiêu đề, CHỈ cho câu Hình ý khó và Đại nâng cao).

Đề đã ở Kho đề thi (bước 1, chỉ đề bài). Bạn viết LỜI GIẢI + ĐÁP ÁN cho từng câu của phần được giao. Không ghi DB, không commit, không xoá tệp, không sửa tệp nào ngoài tệp đầu ra của mình.
**Lượt này CHỈ GIẢI — KHÔNG phân dạng** (bỏ trạm 4 của §C2 và câu "phân dạng từng câu" ở dòng VAI; không đọc sổ phân dạng; không thêm `dang=` / `chac=` vào dòng câu).
**KHÔNG viết `**Phần 1. Hướng dẫn**`, không Sơ đồ tư duy** (§A5, §A6c, Thùy 11/12 — luật này mới hơn mọi dòng "khung hai phần" còn sót ở mục khối bên dưới; chỗ nào mục khối nói "Phần 1 phải nói…" thì bỏ qua, chỉ lấy khuôn Phần 2).

## Tệp (thư mục lô `L` = `kho-rules/dai/lo/dot-1112-chi-de`, cwd = `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2`)
- Đầu vào (KHÔNG sửa) và đầu ra: mỗi đề MỘT tệp, không chia khúc — đầu vào `L/K3/<MA>.soan.md`, đầu ra `L/giai/K3/<MA>.soan.md` (9 đề: K3-01 … K3-05, K3-C1, K3-C2, K3-T6, K3-TP; `<NHOM>` = `K3`).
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
- Đề kiểm tra / đề cương CUỐI HỌC KÌ I Toán 3 (Kết nối tri thức) ⇒ chỉ chương trình lớp 3 học kì I + lớp 1–2 (mục "Khối 3" bên dưới, bảng CẤM tiểu học ở Khối 4T). Không gọi ẩn, không lập phương trình, không "chuyển vế", không `⇒ ⇔`, không số thập phân, không phân số ngoài "một phần mấy".
- Khuôn Phần 2 lấy đúng mục "Khối 3 › (b) Trình bày riêng" — CHỈ phần "Phần 2. Trình bày" và cột "Khuôn Phần 2" của bảng chuyên đề: bài lời văn `Bài giải` → câu lời giải + phép tính + đơn vị trong ngoặc → `Đáp số: …`; tính giá trị biểu thức mỗi dòng một bước; tìm thành phần chưa biết theo quy tắc; chia có dư `$37 : 5 = 7$ (dư $2$)`. Nhân `\times`, chia `:`.
- Trắc nghiệm: nêu phép tính / lí do loại bỏ ngắn gọn rồi dòng cuối `Chọn X.`.
- Câu "Đặt tính rồi tính": ghi kết quả từng phép tính (mỗi phép một dòng), `dap_an=—` nếu nhiều phép.
- Câu yêu cầu vẽ / tô màu / nối / khoanh trên hình: mô tả từng bước làm bằng chữ, `dap_an=—`.

## Chia Bước (§A6c) — "chuẩn Thùy nói"
- Mặc định KHÔNG chia Bước: trắc nghiệm, tính, tìm $x$, toán lời văn thường, thống kê ⇒ lời giải chi tiết thường, mỗi câu / mỗi phép biến đổi một dòng (§A5, §A18), kết `Vậy …` (trắc nghiệm kết đúng `Chọn X.`).
- CHIA `Bước N: <đích của bước>` (dòng đứng riêng, không in đậm, N liên tục từ 1; đọc riêng các tiêu đề là ra trình tự cả bài; 2–7 bước; không bước rỗng kiểu "Đọc đề", "Kết luận"; kết bằng dòng `Vậy …` / `Do đó …` nằm ngoài các bước; không dòng nào đứng trước `Bước 1:` trừ `Lưu ý:`) cho:
  1. **Đại NÂNG CAO**: bài trong PHẦN có chữ "nâng cao" / "một số dạng bài khác" / "dành cho học sinh giỏi", và bài cuối (bài khó nhất) của mỗi "đề tự luyện / đề ôn tập / đề minh hoạ / đề tham khảo" in trong đề cương — khi lời giải có ≥ 2 chặng thật. Bài nâng cao mà chỉ một hai dòng thì không chia.
  2. **HÌNH ý khó**: ý cuối / ý cần đường phụ hoặc đi qua ≥ 2 mốc trung gian (chi tiết ở mục Hình bên dưới).
- Bài nhiều ý giữ chung một câu: Phần 2 ghi từng ý, nhãn ý `a)` `b)`… **đứng riêng một dòng**, lời giải ý ở các dòng dưới; ý nào chia Bước thì đánh lại từ `Bước 1:` trong ý đó.

## Câu có hình
- Lớp 3: điểm, đoạn thẳng, trung điểm, góc vuông, hình tròn (tâm, bán kính, đường kính), khối hộp, đường gấp khúc, đồng hồ, cân, nhiệt kế, ca / bình đo dung tích. Mở ảnh đề trước khi giải; số đọc từ hình thì ghi rõ trong lời giải ("Theo hình, …"). Hình mờ / không đọc chắc được số ⇒ `**Chưa chắc:**`.
- Không cần dòng `**Hình giải:**`.
- Không chia Bước ở khối 3 trừ khi một bài "nâng cao" cuối đề thật sự dài (hiếm).

## Kiểm trước khi báo xong (tự chạy, sửa tới khi đạt)
- **Thử đáp số bằng máy (§A12)**: bộ kiểm viết TỪ ĐỀ; mọi câu tính / tìm $x$ / lời văn / đếm / trắc nghiệm có số đều chạy script (số nguyên lớn / phân số tính chính xác); trắc nghiệm phải ra đúng MỘT phương án đúng. Không báo "đã thử" khi chưa chạy.
- Cổng khuôn: `node scripts/kho/de-thi/dung-de-tu-soan.mjs "<tệp đầu ra>" --lam-viec "<LV>" --khoi 3 --buoc-3 --chi-kiem` ⇒ "✔ đạt cổng". Cổng báo sai mã luật ⇒ kiểm lại dòng `luat:`; cổng báo điều mâu thuẫn với brief này ⇒ dừng, báo lại nguyên văn, không lách.
- Chạy thử ghi (KHÔNG `--ghi`): `node kho-rules/dai/lo/dot-1112-chi-de/ghi-loi-giai.mjs K3 <MA>` ⇒ không có dòng bắt đầu bằng `?`, "lỗi 0" (dòng `?` = phần đề bị lệch so với kho ⇒ trả đề về đúng nguyên văn).
- KHÔNG chạy bất cứ lệnh nào có `--ghi`.

## Báo lại (ngắn, không chép lời giải)
Phần đã làm · số câu · câu chia Bước (nhãn) · câu `**Chưa chắc:**` / Ghi chú lỗi đề (nhãn + lí do một dòng) · số phép thử máy, số FAIL đã sửa · cổng ✔ / ✘· chạy thử ghi: số câu khớp / số dòng `?`.
