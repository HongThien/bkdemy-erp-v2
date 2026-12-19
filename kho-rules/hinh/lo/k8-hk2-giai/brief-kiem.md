# Brief TRẠM KIỂM (độc lập) — lời giải Hình 8 học kì 2

Đọc `brief.md` (khuôn + bảng cấm là thước đo) và `giai/mau.md` (mẫu Thùy đã duyệt). Bạn kiểm một trạm: đề `de/<trạm>.md`, lời giải `giai/<trạm>.md`, hình `hinh/<trạm>.mjs`, dựng hình `dung/<trạm>.mjs`. Máy đã thử số từng khẳng định, nên việc của bạn là thứ máy không thấy: **lí do**.
Với TỪNG ý, đọc đề, tự nghĩ ra đường chứng minh trước rồi đọc lời giải từng dòng:
1. Mỗi dòng có suy ra được từ các dòng trên + căn cứ trong ngoặc không? Bước nhảy, lí do sai tên, dùng điều chưa chứng minh, dùng ý sau, vòng luẩn quẩn, (c.g.c) mà góc không xen giữa.
2. Kết luận đủ mọi điều đề hỏi; cực trị có bất đẳng thức + chỗ xảy ra dấu bằng; thẳng hàng / trùng điểm có lí do vị trí.
3. Lời giải có chỉ đúng với hình đang vẽ không (điểm nằm giữa, so le trong hay đồng vị, cộng hay trừ góc)? Xem các bộ `ts` đã đủ khác dáng chưa (AB < AC và AB > AC nếu đề cho phép); thiếu thì thêm rồi chạy lại máy.
4. Công cụ cấm, kể cả dùng ngầm (§2 brief): hệ thức lượng trích thẳng, tỉ số diện tích, đường trung bình hình thang, hệ quả Thalès…
5. Ý có trong sổ tay (nhãn `← E1.2`) thì phải theo cách sổ tay, trừ khi cách khác ngắn hơn hẳn.
6. Khuôn (§1): ý ngắn không chia Bước, ý dài chia Bước đúng, đích là điều đạt được; tên căn cứ; căn cứ đúng nguồn.
7. Hình: xuất bảng ảnh (`kiem.mjs <trạm> --bang <scratch>/<trạm>` rồi Read TỪNG ảnh): điều chứng minh tô đỏ hoặc tô nền đúng hai tam giác, đủ điểm lời giải nhắc, dấu góc vuông / bằng nhau đúng và đủ, tên không đè nét, không rối.
Thấy lỗi ⇒ SỬA LUÔN bằng Edit (trước khi sửa lần đầu, chép bản gốc sang `goc-truoc-kiem/<trạm>.md`). Ý ghi `> Chưa chắc` ⇒ giải cho xong rồi bỏ dòng đó; không được thì để lại và báo. Đúng và gọn rồi thì KHÔNG sửa theo sở thích.
Không đụng tệp trạm khác, DB, git; không gọi agent khác. Xong chạy lại `kiem.mjs <trạm>` tới 0 ❌.
Ghi `bien-ban/<trạm>.md`: mỗi ý một dòng `<id>.<ý>: đạt` hoặc `<id>.<ý>: đã sửa — <lỗi gì> [toán | phạm vi | khuôn | hình]`.
Báo về ≤ 12 dòng: số ý đạt ngay / đã sửa theo từng loại; các lỗi TOÁN đã sửa (nêu cụ thể); ý còn treo; nhận xét lặp lại nhiều lần.
