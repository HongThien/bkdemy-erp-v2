# Brief BƯỚC 1 — gán CHỦ ĐỀ cho câu Toán 8 (đề thi + đề cương cuối kì I) · 07/12

Phân dạng làm hai bước. Bước này CHỈ chọn **chủ đề** cho mỗi câu. Bước sau mới chọn dạng, và trạm bước sau chỉ đọc sổ của chủ đề bạn chọn. Chọn sai chủ đề thì câu chắc chắn vào sai dạng.

## Đọc (thư mục `C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/kho-rules/dai/lo/b3/k8-ck0712s/`)

1. `chu-de.md` — dấu hiệu nhận biết 8 chủ đề (đọc HẾT, kỹ phần "Không thuộc" và luật **tìm x theo CÁCH GIẢI**).
2. Đúng các lô `b1-NN.json` được giao: `ma_cau`, `loai`, `de`, có thể `lua_chon` / `menh_de` / `dap_an`, `moc` (mấu chốt lời giải — cho biết cách giải), `co_hinh`.

Không mở tệp nào khác, không truy vấn DB.

## Cách chọn

- `cd` là một trong: `NCD00153` · `NCD00154` · `NCD00155` · `NCD00279` · `NCD00280` · `NCD00281` · `NCD00282` · `NCD00283` · `HINH` (hình học phẳng: tứ giác, Thalès, đường trung bình, phân giác, Pythagore trên hình phẳng… — bản đồ Đại không có) · `KHAC` (không thuộc chủ đề nào kể trên, vd hình hộp / lăng trụ, kiến thức lớp khác).
- Chọn theo **khâu quyết định của lời giải** (xem `moc`), không theo chữ trong đề. "Tìm x" / "giải phương trình" ⇒ theo đúng luật tìm x trong `chu-de.md`.
- Câu nhiều ý: chủ đề của ý trọng tâm / phần lớn các ý. Câu trắc nghiệm chọn khẳng định đúng: chủ đề của phương án đúng.
- `chac`: `cao` = rõ đúng một chủ đề · `vua` = còn chủ đề khác hợp lý (ghi chủ đề thứ hai trong `ly_do`) hoặc câu trộn nhiều chủ đề.
- `ly_do`: bắt buộc khi `vua`, `HINH`, `KHAC` — 1 câu ≤ 15 từ. Mức `cao` thì để `""`.

## Đầu ra

Mỗi `b1-NN.json` được giao ⇒ ghi `b1-NN.out.json` cùng thư mục bằng công cụ Write, đủ số câu, đúng thứ tự:

```json
[{"ma_cau": "T108...", "cd": "NCD00154", "chac": "cao", "ly_do": ""}]
```

Đọc từng câu mà chọn, không viết script đoán theo từ khoá. Xong lô nào ghi lô đó.
Trả lời cuối ngắn: mỗi lô bao nhiêu câu mỗi chủ đề, số `vua`, kiểu câu bạn thấy khó chia chủ đề nhất (1–3 dòng).
Không sửa tệp nào khác, không xoá gì, không ghi DB, không dùng git.
