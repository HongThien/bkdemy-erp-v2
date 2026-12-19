# Phần thêm cho lượt "dò bản đồ Đại 7 học kì 2" (đọc kèm `kho-rules/dai/so-phan-dang/brief-buoc2.md`)

- Đường dẫn máy `C:/Users/WBPC/...` trong brief nay là `C:/Users/Admin/...`. `<k>` = 7. `<lượt>` = `C:/Users/Admin/Desktop/BKERP/bkdemy-erp-v2/kho-rules/dai/lo/k7-hk2-ban-do/`.
- Mã câu có thể là `nt25-014`, `nt-gk24-Câu1`…: chép nguyên văn, giữ dấu tiếng Việt.
- Lượt này dùng để ĐẾM đề hay hỏi dạng nào, nên cần thêm một trường `y` cho câu có từ 2 ý trở lên (a, b, c… hoặc một câu hỏi hai việc rõ rệt): mảng mã dạng của TỪNG ý, đúng thứ tự ý; ý không có dạng thì ghi `null`; ý thuộc chủ đề khác mà bạn biết mã thì ghi mã đó (mã có nhắc trong sổ). Ví dụ `"y": ["NDB03985","NDB03996","NDB03991"]`. Câu một ý không cần `y`. Câu Đúng/Sai nhiều mệnh đề cũng ghi `y` theo mệnh đề.
- `dang_bai_id` vẫn chọn theo luật của sổ.
- Trống vì `THIẾU DẠNG`: ghi rõ trong `ly_do` kiểu bài là gì và cách giải (≤ 25 từ). Đây là thông tin quan trọng nhất của lượt này. Đừng ép vào dạng gần giống.
- Lời giải (`loi_giai`) có thể rỗng: tự nghĩ cách giải.
- Ghi kết quả bằng Write (hoặc script node ghi đúng những gì bạn đã chọn khi đọc từng câu). Xong mỗi lô kiểm JSON đọc được, đủ câu, đúng thứ tự.
- Không tạo trạm con, không git, không DB.
- Trả lời cuối thêm mục **"Bản đồ nên sửa gì"**: dạng nào gom hai cách giải khác hẳn, hai dạng nào cùng một cách giải nên khó phân biệt, mô tả nào làm bạn phân vân, kiểu bài nào lặp lại mà không có dạng. Mỗi điều kèm mã 2–4 câu làm chứng.
