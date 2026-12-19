# Việc: chép câu Đại của đề và đề cương năm học 2023–2024 (31 tệp người tải 19/12)

Đọc và theo đúng `brief-chep.md` cùng thư mục. Mục này chỉ ghi thêm cho đề thi và cho việc nhận ra bộ sách.

- Ảnh trang: `C:/Users/Admin/AppData/Local/Temp/claude/s/912630064506/scratchpad/k7/<mã>/p-*.png`. Đọc nhiều trang cùng lúc.
- Đề thi thường kèm đáp án, hướng dẫn chấm, ma trận, bản đặc tả: KHÔNG chép, nhưng lướt qua để lấy tên chương cho phần bộ sách.
- Một tệp có nhiều mã đề: chép hết mã đầu. Mã sau chỉ đảo thứ tự hoặc đảo phương án thì bỏ; câu nào khác số hay khác nội dung thì chép thêm, `so` = "Mã 702 - Câu 5".
- Bài nhiều ý giữ chung một phần tử (không tách) khi các ý dùng chung đề dẫn.

## Nhận ra bộ sách (quan trọng, Thùy yêu cầu phân biệt)
Thêm một tệp `chep/<mã>.sach.json` cho mỗi tài liệu:
`{"ghi_ro":"nguyên văn nếu tài liệu ghi tên bộ sách hoặc tên chương, không có thì bỏ trống","chuong":["tên chương, bài có trong ma trận hoặc đề cương"],"hinh":{"tam_giac_bang_nhau":0,"tam_giac_can":0,"quan_he_canh_goc":0,"duong_dong_quy":0,"tong_ba_goc":0,"hinh_khoi":0},"ghi_chu":"điều gì khác giúp đoán"}`
`hinh` = số câu Hình theo từng loại đếm được trong tài liệu (đếm câu, không đếm ý; chỉ mã đề đầu).
Không tự kết luận bộ sách trong tệp này; ghi chứng cứ. Tin trả lời cuối: mỗi mã một dòng: số câu Đại · số câu Hình · có thống kê không · có tỉ lệ thức không · có hình khối không.
