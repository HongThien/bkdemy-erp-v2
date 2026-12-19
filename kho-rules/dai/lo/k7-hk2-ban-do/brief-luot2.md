# Xếp dạng câu mới (31 tài liệu Hà Nội năm học 2023–2024)

Đọc trước, đúng thứ tự (gốc `C:/Users/Admin/Desktop/BKERP/bkdemy-erp-v2/`):
1. `kho-rules/dai/so-phan-dang/brief-buoc2.md` (cách chọn dạng), `kho-rules/dai/lo/k7-hk2-ban-do/brief-them.md` (trường `y`).
2. `kho-rules/dai/lo/k7-hk2-ban-do/chu-de.md` (ranh giới chủ đề).
3. Sổ theo lô: `TL-*` đọc `kho-rules/dai/so-phan-dang/k7/NCD00273.md` · `DT-*` đọc `…/NCD00286.md` · `XS-*` đọc `…/NCD00287.md` và bảng mã `TK…` trong `kho-rules/dai/lo/k7-hk2-ban-do/brief-151.md`. Câu nằm nhầm lô thì mở sổ đúng chủ đề mà chọn, không trả về.

Khác brief cũ:
- Lô: `kho-rules/dai/lo/k7-hk2-ban-do/them/<tên>.json`. Ra `them/<tên>.out.json`: `[{"ma_cau":"…","dang":"NDB03996","chac":"cao","ly_do":"","y":["NDB03985","NDB03996"]}]`, đủ câu, đúng thứ tự.
- Trường tên là `dang` (không phải `dang_bai_id`), nhận cả `NDB…` và `TK…`. Không có dạng hợp thì `null` và `ly_do` bắt đầu bằng `THIẾU DẠNG: kiểu bài, cách giải`.
- Câu kiến thức học kì 1 (tính toán số hữu tỉ, căn, giá trị tuyệt đối, tìm x chỉ có số, tìm số nguyên để phân số nguyên) hoặc câu Hình, số học ngoài chương trình: `dang: null`, `ly_do` bắt đầu bằng `NGOAI: …`.
- `y` BẮT BUỘC với câu có từ 2 ý hoặc một câu hỏi hai việc. Ý hỏi cả tổng lẫn hiệu ghi dạng trừ là đủ. Câu Đúng/Sai: `y` theo mệnh đề, `dang` = mã đầu tiên trong `y`.

Ranh giới đã chốt, theo đúng:
- a/b = c/d rồi chứng minh: đẳng thức bậc hai trở lên hoặc tính giá trị biểu thức là NDB03743; chứng minh tỉ lệ thức bậc nhất là NDB03745; mỗi tỉ số đã cho có từ hai chữ trở lên là NDB03746.
- Bảng hai đại lượng: nhiều ô trống là NDB03734 (thuận) / NDB03738 (nghịch); chỉ hỏi hệ số, công thức, một giá trị là NDB03733 / NDB03737.
- Lời văn: tích bằng nhau là NDB03742; thương bằng nhau hoặc "tỉ lệ với" là NDB03741. 2x = 3y hai ẩn vẫn là NDB03729.
- Đề viết "đa thức" hoặc P(x) mà thay số là NDB03989; biểu thức khác là NDB03979.
- Cho sẵn các số để thử là NDB03990; hỏi nghiệm là NDB03991 đến NDB03993. x² = k, x³ = k là NDB03992. Tam thức phải tách hạng tử là NDB03993.
- Viết biểu thức: nhân hai biểu thức có chữ hoặc phải thu gọn là NDB04007; chỉ cộng các khoản tiền, quãng đường là NDB03980.
- Mọi biến cố được hỏi có xác suất 0 hoặc 1 là NDB04030; có biến cố khác 0 và 1 thì xếp theo trò chơi.
- "a, b, c tỉ lệ với 2; 5; 3 thì viết dãy tỉ số nào", "tính chất nào đúng": `dang: null`, `ly_do: "THIẾU DẠNG: viết dãy tỉ số, nhận ra tính chất"`.

Tự đọc từng câu mà chọn, không viết script đoán theo từ khoá. Kiểm JSON đọc được, đủ câu. Không trạm con, không git, không DB, không sửa tệp khác.
Trả lời cuối: số câu mỗi lô, câu THIẾU DẠNG (mã + kiểu bài), câu NGOAI, câu nghi đề sai, kiểu bài nào mới lặp lại từ 3 câu trở lên mà bản đồ chưa có.
