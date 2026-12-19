# Xếp câu THỐNG KÊ và câu kiến thức học kì 1 (thay brief bước 2 cho thư mục `NCD00151`)

Lô: `C:/Users/Admin/Desktop/BKERP/bkdemy-erp-v2/kho-rules/dai/lo/k7-hk2-ban-do/NCD00151/lo-NN.json`. Mỗi phần tử: `ma_cau`, `loai`, `de`, `lua_chon`, `dap_an`, `loi_giai`, `co_hinh`. Đọc thêm (chỉ để tra mã): mục B của `C:/Users/Admin/Desktop/BKERP/bkdemy-erp-v2/kho-rules/dai/so-phan-dang/k7/NCD00151.md` và `.../NCD00152.md`.

Mỗi câu chọn `dang`:

| Mã | Khi nào |
|---|---|
| `TK1` | Phân loại dữ liệu: dữ liệu là số liệu hay không, dữ liệu nào không phải là số |
| `TK2` | Dữ liệu có hợp lí không, có đại diện không (số nào ghi nhầm, cách khảo sát) |
| `TK3` | Chọn loại biểu đồ phù hợp, nhận ra loại biểu đồ |
| `TK4Q` | Đọc biểu đồ hình QUẠT TRÒN rồi trả lời, tính |
| `TK4D` | Đọc biểu đồ ĐOẠN THẲNG rồi trả lời, tính |
| `TK4C` | Đọc biểu đồ CỘT, cột kép, tranh, hoặc BẢNG số liệu rồi trả lời, tính |
| `TK5` | Lập bảng thống kê từ biểu đồ hoặc từ dãy số liệu |
| `TK6` | Vẽ, hoàn thiện biểu đồ |
| `TK7` | Nêu đối tượng thống kê, tiêu chí thống kê |
| `NDB…` | Câu số hữu tỉ, số thực: ghi mã đúng ở mục B hai sổ trên |
| `NCD00273` / `NCD00286` / `NCD00287` | Câu bị xếp nhầm, đúng ra thuộc Tỉ lệ thức / Đa thức / Xác suất |
| `THIEU` | Không mã nào hợp, ghi rõ kiểu bài và cách giải ở `ly_do` |

Câu nhiều ý: `dang` = việc chính (nhiều ý nhất, hoà thì ý tính toán); thêm `y` = mảng mã của từng ý theo thứ tự (ý tính xác suất ghi `NCD00287`). `chac`: `cao` / `vua`. `ly_do` ≤ 20 từ, mức cao để `""` được. Chú ý: câu có biểu đồ mà hỏi "chọn ngẫu nhiên, tính xác suất" ở mọi ý thì là `NCD00287`.

Ra `lo-NN.out.json` cùng thư mục: `[{"ma_cau":"…","dang":"TK4Q","chac":"cao","ly_do":"","y":["TK4Q","TK5"]}]`, đủ câu, đúng thứ tự. Tự đọc từng câu mà chọn, không viết script đoán theo từ khoá. Kiểm JSON đọc được, đủ câu. Không trạm con, không git, không DB, không sửa tệp khác.

Trả lời cuối: mỗi mã bao nhiêu câu; kiểu câu `THIEU`; câu phần trăm, giảm giá lặp lại nhiều thì nêu mã câu; điều gì ở phần thống kê đề Hà Nội hay hỏi nhất.
