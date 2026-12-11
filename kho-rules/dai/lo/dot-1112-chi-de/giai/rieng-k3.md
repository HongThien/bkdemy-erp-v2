@@TEP
mỗi đề MỘT tệp, không chia khúc — đầu vào `L/K3/<MA>.soan.md`, đầu ra `L/giai/K3/<MA>.soan.md` (9 đề: K3-01 … K3-05, K3-C1, K3-C2, K3-T6, K3-TP; `<NHOM>` = `K3`).
@@PHAM_VI
- Đề kiểm tra / đề cương CUỐI HỌC KÌ I Toán 3 (Kết nối tri thức) ⇒ chỉ chương trình lớp 3 học kì I + lớp 1–2 (mục "Khối 3" bên dưới, bảng CẤM tiểu học ở Khối 4T). Không gọi ẩn, không lập phương trình, không "chuyển vế", không `⇒ ⇔`, không số thập phân, không phân số ngoài "một phần mấy".
- Khuôn Phần 2 lấy đúng mục "Khối 3 › (b) Trình bày riêng" — CHỈ phần "Phần 2. Trình bày" và cột "Khuôn Phần 2" của bảng chuyên đề: bài lời văn `Bài giải` → câu lời giải + phép tính + đơn vị trong ngoặc → `Đáp số: …`; tính giá trị biểu thức mỗi dòng một bước; tìm thành phần chưa biết theo quy tắc; chia có dư `$37 : 5 = 7$ (dư $2$)`. Nhân `\times`, chia `:`.
- Trắc nghiệm: nêu phép tính / lí do loại bỏ ngắn gọn rồi dòng cuối `Chọn X.`.
- Câu "Đặt tính rồi tính": ghi kết quả từng phép tính (mỗi phép một dòng), `dap_an=—` nếu nhiều phép.
- Câu yêu cầu vẽ / tô màu / nối / khoanh trên hình: mô tả từng bước làm bằng chữ, `dap_an=—`.
@@HINH
## Câu có hình
- Lớp 3: điểm, đoạn thẳng, trung điểm, góc vuông, hình tròn (tâm, bán kính, đường kính), khối hộp, đường gấp khúc, đồng hồ, cân, nhiệt kế, ca / bình đo dung tích. Mở ảnh đề trước khi giải; số đọc từ hình thì ghi rõ trong lời giải ("Theo hình, …"). Hình mờ / không đọc chắc được số ⇒ `**Chưa chắc:**`.
- Không cần dòng `**Hình giải:**`.
- Không chia Bước ở khối 3 trừ khi một bài "nâng cao" cuối đề thật sự dài (hiếm).
@@KIEM_DE
Chạy thử ghi (KHÔNG `--ghi`): `node kho-rules/dai/lo/dot-1112-chi-de/ghi-loi-giai.mjs K3 <MA>` ⇒ không có dòng bắt đầu bằng `?`, "lỗi 0" (dòng `?` = phần đề bị lệch so với kho ⇒ trả đề về đúng nguyên văn).
@@BAO
 · chạy thử ghi: số câu khớp / số dòng `?`.
