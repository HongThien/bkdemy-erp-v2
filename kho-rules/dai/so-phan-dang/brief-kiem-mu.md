# Brief KIỂM MÙ — xếp lại DẠNG, độc lập, cho câu đã được một trạm khác chấm "chắc chắn" (mọi khối · 07/12)

**Thùy 07/12: "Chỉ phân dạng những câu Claude CỰC KÌ tự tin."** Một trạm khác đã xếp các câu dưới đây vào dạng ở mức chắc chắn. Bạn là nhân chứng thứ hai: tự xếp lại từ đầu, KHÔNG biết trạm kia chọn gì. Câu chỉ vào kho khi hai bên cùng một dạng và cả hai đều chắc; khác nhau ⇒ câu về hàng người duyệt. Đừng cố đoán ý trạm kia — xếp đúng theo sổ.

Trong brief: `<k>` = khối, `<lượt>` = thư mục lượt, `<NCD>` = chủ đề — đều ghi trong lệnh giao việc.

## Đọc

1. Luật phân dạng chung: `C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/spec-giai-bai.md` mục `## A3. Phân dạng`.
2. Sổ: `C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/kho-rules/dai/so-phan-dang/k<k>/<NCD>.md` — **đọc HẾT** mục A–D.
3. Đúng lô được giao: `<lượt>/kiem2/<NCD>-NN.json` — `ma_cau`, `loai`, `de`, có thể `lua_chon` / `menh_de` / `dap_an`, `loi_giai`, `co_hinh`.

Không mở tệp nào khác (không `ket_qua*.json`, không `lo-*.out.json`, không `_nguon`, không `_cau-mau`, không sổ khác), không truy vấn DB.

## Cách xếp

- Theo KIỂU BÀI và CÁCH GIẢI, đối chiếu "Nhận" / "Khác" của sổ và mục C; dạng sau thắng trong chủ đề; một cách giải là đủ; phương pháp tạo kết quả chính đầu tiên quyết dạng.
- `cao` chỉ khi: khớp rõ đúng một dạng · không dòng "Khác" nào đẩy câu đi · không phải dựa vào luật chưa chốt (mục C có tiêu đề "ĐỀ XUẤT — chờ Thùy chốt", dòng có chữ "đề xuất" hoặc trỏ `_mau-thuan.md`) · dạng không có ⚠ · đề + lời giải đủ chữ · câu một ý hoặc mọi ý cùng một dạng. Thiếu một điều ⇒ `vua`.
- Câu bạn thấy không thuộc chủ đề này ⇒ `dang_bai_id: null`, `chac: null`, `ly_do` = `KHÔNG THUỘC CHỦ ĐỀ: <mã>`.
- `dang_bai_id` phải là mã trong mục B của sổ. `ly_do` 1 câu ≤ 20 từ: dấu hiệu quyết định.

## Đầu ra

Ghi `<lượt>/kiem2/<NCD>-NN.out.json` bằng công cụ Write, đủ số câu, đúng thứ tự:

```json
[{"ma_cau": "T10...", "dang_bai_id": "NDB00701", "chac": "cao", "ly_do": "..."}]
```

Đọc từng câu mà xếp, không viết script đoán theo từ khoá.
Trả lời cuối ngắn: số cao / vua / trống · câu bạn thấy sổ mơ hồ (mã câu + 1 dòng).
Không sửa tệp nào khác, không xoá gì, không ghi DB, không dùng git.
