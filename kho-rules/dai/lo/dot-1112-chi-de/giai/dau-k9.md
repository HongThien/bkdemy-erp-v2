# Việc của trạm GIẢI — BƯỚC 3 (spec-giai-bai §C0) · đề cương / đề ôn ⭐ khối 9 · đợt 11/12

Thùy 11/12: "các đề cương hôm nay đều là standard đấy. Giải đi. Lưu ý: hình và nâng cao phải theo chuẩn t nói" (chuẩn = §A6c: bài dài chia `Bước N:` có tiêu đề, CHỈ cho câu Hình ý khó và Đại nâng cao).

Đề đã ở Kho đề thi (bước 1, chỉ đề bài). Bạn viết LỜI GIẢI + ĐÁP ÁN cho từng câu của phần được giao. Không ghi DB, không commit, không xoá tệp, không sửa tệp nào ngoài tệp đầu ra của mình.
**Lượt này CHỈ GIẢI — KHÔNG phân dạng** (bỏ trạm 4 của §C2 và câu "phân dạng từng câu" ở dòng VAI; không đọc sổ phân dạng; không thêm `dang=` / `chac=` vào dòng câu).
**KHÔNG viết `**Phần 1. Hướng dẫn**`, không Sơ đồ tư duy** (§A5, §A6c, Thùy 11/12 — luật này mới hơn mọi dòng "khung hai phần" còn sót ở mục khối bên dưới; chỗ nào mục khối nói "Phần 1 phải nói…" thì bỏ qua, chỉ lấy khuôn Phần 2).

## Tệp (thư mục lô `L` = `kho-rules/dai/lo/dot-1112-chi-de`, cwd = `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2`)
- Đầu vào (KHÔNG sửa) và đầu ra: đề đã chia KHÚC — đầu vào `L/giai/A9/khuc/A9-HK1.<khúc>.de.md`, đầu ra `L/giai/A9/khuc/A9-HK1.<khúc>.soan.md` (`<NHOM>` = `A9`, `<MA>` = `A9-HK1`; khúc được giao nêu trong lời giao việc; mỗi trạm chỉ làm khúc của mình).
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
- Đề cương ôn tập HỌC KÌ I Toán 9 (Kết nối tri thức) ⇒ mục "Khối 9 › Phạm vi kiến thức › Cuối kì I" bên dưới: C1 phương trình – hệ phương trình bậc nhất hai ẩn · C2 bất đẳng thức, bất phương trình bậc nhất · C3 căn bậc hai, căn bậc ba · C4 hệ thức lượng trong tam giác vuông · C5 đường tròn (nửa đầu: đường kính – dây, tiếp tuyến, hai tiếp tuyến cắt nhau, hai đường tròn; cung, quạt, vành khuyên khi đề hỏi).
- **Riêng đề cương này tự ghi thêm "Dạng 3: Hàm số $y=ax^2$, phương trình bậc hai một ẩn"** (trường dạy trước) ⇒ CÁC CÂU CỦA DẠNG 3 và câu phương trình bậc hai / parabol trong "Đề ôn tập", "Phần bài tập nâng cao" được dùng công thức nghiệm ($\Delta$, $\Delta'$), Viète, đồ thị $y=ax^2$ (luật "Đề cương: đọc dòng phạm vi đề tự ghi"). Câu của Dạng 1, 2 (căn thức, hệ phương trình) vẫn giải bằng công cụ C1–C3: phương trình bậc hai gặp giữa bài ⇒ đưa về phương trình tích; không được thì dùng $\Delta$ + `**Ghi chú:** dùng công thức nghiệm (đề cương có Dạng 3 phương trình bậc hai)`.
- Hình: áp bảng "CẤM → thay bằng" của Khối 9 › Hình ở mốc cuối kì I — KHÔNG góc nội tiếp, tứ giác nội tiếp, góc tạo bởi tiếp tuyến và dây, "góc chắn nửa đường tròn", "đường tròn ngoại tiếp tam giác vuông" (thay bằng trung tuyến ứng với cạnh huyền / tam giác cân / đồng dạng); "bốn điểm cùng thuộc một đường tròn" chứng minh bằng định nghĩa (cùng cách đều một điểm). Ý chỉ làm được bằng công cụ ngoài phạm vi ⇒ cách ngắn nhất đúng toán + `**Ghi chú:**` nói đã dùng gì.
- Câu `kho=hgt` (tỉ số lượng giác, giải tam giác vuông, bài thực tế đo chiều cao): theo mục "Khối 9 › Hình giải tích"; làm tròn đúng yêu cầu đề; không cần `**Hình giải:**`.
- Dấu nhân `\cdot`; chia `:`; phân số `\dfrac`; điều kiện xác định ghi dòng đầu; rút gọn biểu thức chứa căn mỗi dòng một phép biến đổi; hệ phương trình trình bày thế / cộng đại số từng bước, kết `Vậy hệ phương trình có nghiệm $(x;y)=(…;…)$`; giải toán bằng cách lập hệ / phương trình đủ ba bước (gọi ẩn + điều kiện → lập → giải, đối chiếu, trả lời).
- Bài nâng cao (PHẦN "BÀI TẬP NÂNG CAO" và bài cuối của "ĐỀ ÔN TẬP"): bất đẳng thức, cực trị, phương trình vô tỉ… ⇒ chia Bước theo mục dưới; bất đẳng thức phụ (Cauchy hai số…) phải chứng minh ngay trong bài nếu mục Khối 9 yêu cầu.
- Câu trả lời ngắn (`loai=tra_loi_ngan`): `dap_an` = số thuần vừa 4 ô; không vừa ⇒ KHÔNG đổi loại, ghi `**Chưa chắc:** đáp số "<…>" không vừa ô trả lời ngắn`.
- Ghi chú đề đã biết (bước 1): Bài 24c in "AK" (có thể là "AQ") — kiểm bằng toạ độ xem cách đọc nào làm mệnh đề đúng; chỉ một cách đúng ⇒ giải theo cách đó + `**Ghi chú:**`; không phân định được ⇒ `**Chưa chắc:**`.

## Chia Bước (§A6c) — "chuẩn Thùy nói"
- Mặc định KHÔNG chia Bước: trắc nghiệm, tính, tìm $x$, toán lời văn thường, thống kê ⇒ lời giải chi tiết thường, mỗi câu / mỗi phép biến đổi một dòng (§A5, §A18), kết `Vậy …` (trắc nghiệm kết đúng `Chọn X.`).
- CHIA `Bước N: <đích của bước>` (dòng đứng riêng, không in đậm, N liên tục từ 1; đọc riêng các tiêu đề là ra trình tự cả bài; 2–7 bước; không bước rỗng kiểu "Đọc đề", "Kết luận"; kết bằng dòng `Vậy …` / `Do đó …` nằm ngoài các bước; không dòng nào đứng trước `Bước 1:` trừ `Lưu ý:`) cho:
  1. **Đại NÂNG CAO**: bài trong PHẦN có chữ "nâng cao" / "một số dạng bài khác" / "dành cho học sinh giỏi", và bài cuối (bài khó nhất) của mỗi "đề tự luyện / đề ôn tập / đề minh hoạ / đề tham khảo" in trong đề cương — khi lời giải có ≥ 2 chặng thật. Bài nâng cao mà chỉ một hai dòng thì không chia.
  2. **HÌNH ý khó**: ý cuối / ý cần đường phụ hoặc đi qua ≥ 2 mốc trung gian (chi tiết ở mục Hình bên dưới).
- Bài nhiều ý giữ chung một câu: Phần 2 ghi từng ý, nhãn ý `a)` `b)`… **đứng riêng một dòng**, lời giải ý ở các dòng dưới; ý nào chia Bước thì đánh lại từ `Bước 1:` trong ý đó.

## Câu Hình (`kho=hinh_hoc`)

**Khúc `k*`** (trắc nghiệm Hình, câu Hình ngắn lẫn trong phần Đại): lời giải thường, nêu định lí dùng, kết `Chọn X.` / `Vậy …`. Không cần `**Hình giải:**`.

**Khúc `h*` — Hình TỰ LUẬN, khuôn BƯỚC §A6b áp theo §A6c:**
- Mỗi câu = CẢ BÀI đủ các ý (không tách ý thành câu riêng). Phần 2: nhãn ý `a)` đứng riêng một dòng, các dòng dưới là lời giải ý đó; rồi `b)`…
- **Ý dễ** (một cặp tam giác bằng nhau / đồng dạng, một phép suy trực tiếp từ ý trước, một phép tính — khoảng ≤ 6 dòng): viết thẳng, KHÔNG Bước; dòng cuối là `Vậy …` / `Do đó …` nêu đúng điều phải chứng minh.
- **Ý khó** (thường ý cuối: cần đường phụ, đi qua ≥ 2 mốc trung gian, thẳng hàng, đồng quy, cực trị, hệ thức nhiều chặng): chia `Bước N: <đích của bước>` — tiêu đề nói bước đó CHỨNG MINH / TÍNH được gì ("Bước 1: Chứng minh $\triangle ABM=\triangle ACM$", "Bước 2: Suy ra $AM \perp BC$"), không tiêu đề chung chung; trong bước là các dòng lập luận đủ căn cứ; kết bằng `Vậy …` / `Do đó …` ngoài các bước.
- Trình bày chuẩn bài kiểm tra: `Xét $\triangle …$ và $\triangle …$ có:` → mỗi yếu tố một dòng kèm lí do trong ngoặc ("(giả thiết)", "(cạnh chung)", "(câu a)") → `Do đó $\triangle … = \triangle …$ (c.g.c)` → `Suy ra …` (hai cạnh / hai góc tương ứng). Đỉnh viết đúng thứ tự tương ứng. Dùng lại ý trước ⇒ ghi "(câu a)". Mỗi suy ra một dòng (§A18).
- Vẽ thêm điểm / đường phụ ⇒ nói rõ ở dòng đầu của bước dùng nó ("Trên tia đối của tia $MA$ lấy điểm $D$ sao cho …").
- **Hình giải — mỗi câu MỘT hình vẽ bằng code**, vẽ đủ mọi điểm, đường của cả bài (kể cả điểm vẽ thêm trong lời giải), có ký hiệu góc vuông / đoạn bằng nhau / tia phân giác mà ĐỀ CHO (không đánh dấu điều phải chứng minh). Thêm dòng `**Hình giải:** g-<khúc>-<số câu>.png` (vd `g-h1-42.png`) sau đề (sau `**Hình:**` / `**Ghi chú:**` nếu có), trước `**Phần 2. Trình bày**`.
  - Viết `L/giai/<NHOM>/ve/<khúc>.mjs`: `export const HINH = { 'g-h1-42': '<svg…>', … }` (khoá = tên tệp không đuôi, chữ thường – số – gạch nối, bắt đầu `g-`). Dùng `boHinh()` của `scripts/anh/nhan_khong_de.mjs` (đọc phần chú thích đầu tệp đó; mẫu dùng: `kho-rules/hinh/lo/k8-chuan-hoa-loi-giai/hinh-HHB000941.mjs`) — bộ này tự đặt tên điểm không đè nét. **Mẫu chạy được của chính lượt này: `L/giai/A7/ve/mau.mjs`** (có sẵn hàm `gach` đánh dấu đoạn bằng nhau, `vuong` ký hiệu góc vuông, cách gọi `h.svg([x, y, rộng, cao], bề ngang px, tâm hình, cỡ chữ)`; đường dẫn import từ thư mục `ve/` là `../../../../../../../scripts/anh/nhan_khong_de.mjs`) — chép khung đó, KHÔNG sửa tệp mẫu.
  - Toạ độ TÍNH từ dữ kiện (giao điểm, trung điểm, chân đường vuông góc, tiếp điểm, phân giác… tính bằng công thức, không ước lượng bằng mắt). Tam giác thường ⇒ lệch hẳn (không cân, không gần vuông); đề cho cân / vuông / đều thì vẽ đúng thế; vuông tại $A$ ⇒ $AB$ đứng, $AC$ ngang; $AB<AC$ thì hình phải đúng $AB<AC$. Hình bè ngang (cao không quá bề ngang).
  - Xuất PNG: `node kho-rules/dai/lo/dot-1112-chi-de/giai/xuat-hinh.mjs <NHOM> <MA> <khúc>` ⇒ mọi hình `✔` (công cụ chặn hình còn tên điểm đè đường). Rồi MỞ từng PNG ở `LV\img\` xem bằng mắt: đủ điểm, đúng đề, không chồng chữ.
  - **Verify bằng số trên chính toạ độ đã dựng**: mỗi điều đề bắt chứng minh (bằng nhau, song song, vuông góc, thẳng hàng, trung điểm, tiếp tuyến…) kiểm ra đúng (sai số < 1e-6). Ra sai ⇒ hiểu sai đề hoặc đề có lỗi in: dựng lại; vẫn sai ⇒ `**Chưa chắc:**` nêu rõ ý nào, vì sao (không viết lời giải "chứng minh" cho điều sai).
- Đề có sẵn `**Hình:**` (ảnh đề) ⇒ vẫn vẽ hình giải bằng code như trên (ảnh đề chỉ để đọc dữ kiện).

## Kiểm trước khi báo xong (tự chạy, sửa tới khi đạt)
- **Thử đáp số bằng máy (§A12)**: bộ kiểm viết TỪ ĐỀ; mọi câu tính / tìm $x$ / lời văn / đếm / trắc nghiệm có số đều chạy script (số nguyên lớn / phân số tính chính xác); trắc nghiệm phải ra đúng MỘT phương án đúng. Không báo "đã thử" khi chưa chạy.
- Cổng khuôn: `node scripts/kho/de-thi/dung-de-tu-soan.mjs "<tệp đầu ra>" --lam-viec "<LV>" --khoi 9 --buoc-3 --chi-kiem` ⇒ "✔ đạt cổng". Cổng báo sai mã luật ⇒ kiểm lại dòng `luat:`; cổng báo điều mâu thuẫn với brief này ⇒ dừng, báo lại nguyên văn, không lách.
- Kiểm khúc: `node kho-rules/dai/lo/dot-1112-chi-de/khuc.mjs kiem A9 A9-HK1 <khúc>` ⇒ ✔ (đủ câu, nhãn đúng, đề y nguyên, có `dap_an=`, có Phần 2, không Phần 1).
- KHÔNG chạy bất cứ lệnh nào có `--ghi`.

## Báo lại (ngắn, không chép lời giải)
Phần đã làm · số câu · câu chia Bước (nhãn) · câu `**Chưa chắc:**` / Ghi chú lỗi đề (nhãn + lí do một dòng) · số phép thử máy, số FAIL đã sửa · cổng ✔ / ✘· `khuc.mjs kiem` ✔ / ✘ · khúc `h*`: số hình giải đã xuất + đã mở xem, số điều kiểm bằng toạ độ.
