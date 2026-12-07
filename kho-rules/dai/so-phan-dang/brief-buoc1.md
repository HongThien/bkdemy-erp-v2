# Brief BƯỚC 1 — gán CHỦ ĐỀ (mọi khối · Thùy chốt 07/12)

Phân dạng làm hai bước. Bước này CHỈ chọn **chủ đề** cho mỗi câu. Bước sau mới chọn dạng, và trạm bước sau chỉ đọc sổ của chủ đề bạn chọn. Chọn sai chủ đề thì câu chắc chắn vào sai dạng.

Trong brief: `<lượt>` = thư mục lượt được giao (vd `C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/kho-rules/dai/lo/b3/k6-dt0712/`).

## Đọc

1. `<lượt>/chu-de.md` — dấu hiệu nhận biết mọi chủ đề của khối (đọc HẾT, kỹ phần "Không thuộc" — chủ đề quyết theo CÁCH GIẢI) và danh sách mã hợp lệ ở dòng đầu.
2. Đúng các lô `<lượt>/b1-NN.json` được giao: `ma_cau`, `loai`, `de`, có thể `lua_chon` / `menh_de` / `dap_an`, `moc` (mấu chốt lời giải — cho biết cách giải), `co_hinh`.

Không mở tệp nào khác, không truy vấn DB.

## Cách chọn

- `cd` là một mã có trong dòng đầu `chu-de.md`, hoặc `HINH` (hình học phẳng — kho Hình), hoặc `KHAC` (ngoài mọi chủ đề, vd kiến thức lớp khác, hình không gian).
- Chọn theo **khâu quyết định của lời giải** (xem `moc`), không theo chữ trong đề ("tìm x" hay "giải phương trình", "tính" hay "rút gọn"). Lệnh là TÊN KỸ NĂNG ("phân tích thành nhân tử", "lập hệ phương trình") thì lệnh quyết khi hai chủ đề cùng làm được.
- Câu nhiều ý: chủ đề của ý trọng tâm / phần lớn các ý. Câu trắc nghiệm chọn khẳng định đúng: chủ đề của phương án đúng.
- `chac`: `cao` = rõ đúng một chủ đề · `vua` = còn chủ đề khác hợp lý (ghi chủ đề thứ hai trong `ly_do`) hoặc câu trộn nhiều chủ đề.
- `ly_do`: bắt buộc khi `vua`, `HINH`, `KHAC` — 1 câu ≤ 15 từ. Mức `cao` thì để `""`.

## Đầu ra

Mỗi `b1-NN.json` được giao ⇒ ghi `b1-NN.out.json` cùng thư mục bằng công cụ Write, đủ số câu, đúng thứ tự:

```json
[{"ma_cau": "T10...", "cd": "NCD00150", "chac": "cao", "ly_do": ""}]
```

Đọc từng câu mà chọn, không viết script đoán theo từ khoá. Xong lô nào ghi lô đó.
Trả lời cuối ngắn: mỗi lô bao nhiêu câu mỗi chủ đề, số `vua`, kiểu câu khó chia chủ đề nhất (1–3 dòng).
Không sửa tệp nào khác, không xoá gì, không ghi DB, không dùng git.
