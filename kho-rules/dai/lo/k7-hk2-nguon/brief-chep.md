# Việc: chép câu ĐẠI học kì 2 trong đề cương Toán 7 (Hà Nội)

Mỗi đề cương là một thư mục ảnh trang `p-*.png`. Đọc ảnh TỪNG trang bằng công cụ Read, chép lại câu hỏi phần Đại của học kì 2.

## Lấy gì
- Lấy MỌI câu có yêu cầu làm bài (trắc nghiệm, đúng sai, trả lời ngắn, tự luận, kể cả trong "đề minh hoạ" ở cuối) thuộc: tỉ lệ thức, dãy tỉ số bằng nhau, đại lượng tỉ lệ thuận / nghịch và bài lời văn · biểu thức đại số, đơn thức, đa thức một biến, nghiệm · biến cố, xác suất · dữ liệu, biểu đồ, thống kê · bài nâng cao của các phần đó.
- KHÔNG lấy: câu Hình (tam giác, đường trung tuyến, hình hộp, lăng trụ…), câu lí thuyết "nêu định nghĩa / phát biểu tính chất", phần lời giải hay đáp án.
- Câu Đại của học kì 1 (tính toán số hữu tỉ, căn, giá trị tuyệt đối, tìm x chỉ có số): vẫn chép, ghi `"hk1": true`.
- Số câu Hình phẳng và số câu hình khối (hộp, lăng trụ): chỉ đếm, ghi vào tin trả lời.

## Chép thế nào
- Đúng nguyên văn, đúng số, đúng dấu. Công thức viết LaTeX trong `$…$`: `$\dfrac{x}{3}=\dfrac{y}{5}$`, số thập phân dấu phẩy `0{,}5`.
- Bài nhiều ý a), b), c) hỏi CHUNG một đề dẫn: một phần tử, xuống dòng `\n` trước mỗi ý.
- Bài chỉ là một danh sách ý độc lập ("Tìm x biết: a) … b) … c) …", "Thực hiện phép tính"): TÁCH mỗi ý một phần tử, đề = lời dẫn + ý đó, `so` = "Bài 3a".
- Trắc nghiệm: `de` chỉ có câu hỏi; `lua_chon` là mảng 4 phương án, bỏ chữ A. B. C. D.
- Bảng số liệu: viết bảng markdown. Biểu đồ là hình: `"co_hinh": true` và thêm vào `de` một dòng `[Hình: …]` ghi đủ số liệu đọc được trên biểu đồ.
- Không đọc rõ chỗ nào ghi `[?]` đúng chỗ đó, không đoán. Không tự sửa đề sai; nghi sai thì ghi `"nghi": "…"`.
- Câu lặp lại y hệt trong cùng đề cương: chép một lần.

## Ghi ra
Tệp `C:/Users/Admin/Desktop/BKERP/bkdemy-erp-v2/kho-rules/dai/lo/k7-hk2-nguon/chep/<mã>.json` bằng công cụ Write, mỗi đề cương một tệp:
`[{"so":"Câu 5","trang":2,"loai":"trac_nghiem|dung_sai|tra_loi_ngan|tu_luan","de":"…","lua_chon":["…"],"hk1":true,"co_hinh":true,"nghi":"…"}]` (khoá nào không có thì bỏ).
Trong JSON mỗi dấu `\` của LaTeX phải viết `\\`. Ghi xong chạy `node -e "JSON.parse(require('fs').readFileSync('<tệp>','utf8'))"` để chắc tệp đọc được.

Không sửa tệp khác, không truy vấn DB, không git, không gọi trạm con. Trả lời cuối ngắn: mỗi mã bao nhiêu câu · bao nhiêu câu Hình phẳng, hình khối bị bỏ · câu nghi · đề cương ghi hay lộ ra theo bộ sách nào (Kết nối, Cánh Diều, Chân trời) và căn cứ.
