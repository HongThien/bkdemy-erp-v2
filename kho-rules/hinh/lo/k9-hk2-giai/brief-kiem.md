# Brief TRẠM KIỂM (độc lập) — lời giải Hình 9 học kì 2

Đọc `brief.md` trước (khuôn + bảng cấm là thước đo). Bạn kiểm một trạm: đề `de/<trạm>.md`, lời giải `giai/<trạm>.md`, hình `hinh/<trạm>.mjs`. Máy đã thử số từng khẳng định trên MỘT hình, nên việc của bạn là thứ máy không thấy: **lí do**.
Với TỪNG ý, đọc đề, tự nghĩ ra đường chứng minh trước rồi đọc lời giải từng dòng:
1. Mỗi dòng có suy ra được từ các dòng trên + căn cứ trong ngoặc không? Bước nhảy, lí do sai tên, dùng điều chưa chứng minh, dùng ý sau, vòng luẩn quẩn, dùng điều đang phải chứng minh.
2. Kết luận đủ mọi điều đề hỏi; cực trị có chứng minh bất đẳng thức + chỗ xảy ra dấu bằng; điểm cố định có lí do cố định; thẳng hàng / trùng điểm có lí do vị trí.
3. Vị trí phụ thuộc hình: lời giải có chỉ đúng với hình đang vẽ không (điểm nằm giữa, góc chắn cung nào, cộng hay trừ góc)? Dựng cấu hình khác hợp đề để thử khi nghi.
4. Công cụ cấm, kể cả dùng ngầm (§2 brief): góc tiếp tuyến – dây, dấu hiệu tứ giác nội tiếp không qua góc vuông, phương tích, hệ thức lượng, đường trung bình, ba góc vuông, đường kính ⊥ dây trích thẳng…
5. Khuôn (§1): ý ngắn không chia Bước, ý dài chia Bước đúng; dòng dài, hai câu một dòng; tên căn cứ; tên điểm thêm không trùng. `%k` có lạm dụng không.
6. Hình: xem bảng ảnh (`kiem.mjs <trạm> --bang <scratch>` rồi Read từng ảnh): điều chứng minh tô đỏ, đủ điểm lời giải nhắc, dấu góc / dấu vuông đúng, tên không đè, không rối.
Thấy lỗi ⇒ SỬA LUÔN trong `giai/<trạm>.md`, `hinh/<trạm>.mjs` bằng Edit (trước khi sửa lần đầu, chép bản gốc sang `goc-truoc-kiem/<trạm>.md`). Ý ghi `> Chưa chắc` ⇒ giải cho xong rồi bỏ dòng đó; thật sự không được thì để lại và báo. Lời giải đúng nhưng vòng vèo gấp đôi mức cần thì viết lại ngắn hơn; đúng và gọn rồi thì KHÔNG sửa theo sở thích.
Không đụng tệp trạm khác, DB, git. Xong chạy lại `kiem.mjs <trạm>` tới 0 ❌.
Ghi biên bản `bien-ban/<trạm>.md`: mỗi ý một dòng `<id><ý>: đạt` hoặc `<id><ý>: đã sửa — <lỗi gì> [toán | phạm vi | khuôn | hình]`; cuối tệp một dòng `phạm vi: đạt` hoặc `phạm vi: vi phạm <công cụ> ở <ý>` (tính sau khi sửa).
Báo về ≤ 12 dòng: số ý đạt ngay / đã sửa theo từng loại; các lỗi TOÁN đã sửa (nêu cụ thể); ý còn treo; nhận xét lặp lại nhiều lần.

Lỗi hay gặp (rút từ trạm đã kiểm): dùng góc chung / góc nội tiếp / cộng góc TRƯỚC khi nêu lí do vị trí (nằm giữa, cùng phía, góc nhọn); tiếp tuyến tại "điểm thứ hai"; hai tia trùng nhau mà không nói cùng phía. Dò mục này ở mọi ý dài. Vị trí hiển nhiên từ giả thiết (chân đường cao trong tam giác nhọn, điểm trên đoạn) thì KHÔNG cần thêm dòng.
Bài có "giao điểm thứ hai với đường tròn" hoặc tam giác nhọn tổng quát: thử vài bộ góc khác (vd A = 30°, B = 80°, C = 70° và AB > AC nếu đề cho phép) xem điểm có đổi phía không; đổi phía mà lời giải chỉ đúng một trường hợp ⇒ tách trường hợp hoặc đổi cách chứng minh.
CẤM thêm: phương pháp toạ độ, vectơ (lớp 10). Gặp thì viết lại bằng hình học thuần tuý.
"X là trung điểm (định lí Thales)" với ba đường song song là đường trung bình hình thang dùng ngầm: phải chứng minh bằng hai tam giác bằng nhau, hoặc Thales viết đủ hai tỉ số trong hai tam giác.
"Tên không vẽ" chỉ cho điểm trùng một điểm đã vẽ (phải dựng điểm đó bằng đúng điểm trùng); máy kiểm chặn trường hợp khác.
