# Brief — xếp câu HÌNH khối 8 (đề thi + đề cương CUỐI KÌ I) vào BÀI ĐÍCH Hình–Học (07/12)

Bạn xếp câu Hình học 8 đang ở "Chưa phân dạng — Hình học 8" vào **bài đích** (mã `HH00xxx`). Đây là ĐỀ XUẤT cho người duyệt, chưa ghi kho.
Câu mức **cao** có thể được dời thẳng, nên **thà để `vua` / trống còn hơn xếp sai**.

Luật gốc (đọc trước): `C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/spec-giai-bai.md` dòng 289–333 (mục "Hình — luật chung mọi khối", đặc biệt gạch "Xếp bài vào bài đích") và dòng 1386–1392 (Khối 8 › Phân dạng riêng).

## Đầu vào (thư mục `C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/kho-rules/hinh/lo/k8-ck0712/`)

- `dich.md` — 22 bài đích theo thứ tự học (Tứ giác: HH00058 → … → HH00065; Định lý Thales: HH00142 → HH00143 → HH00144 → HH00151; rồi 10 bài CHUYÊN ĐỀ HH00173–HH00188). ĐỌC HẾT.
- `lo-NN.json` — mảng câu: `ma_cau`, `loai` (trac_nghiem / tra_loi_ngan / tu_luan), `nguon` (tên đề), `de`, có thể `lua_chon`, `dap_an`, `loi_giai` (có thể bị cắt), `co_hinh`.

Chỉ đọc: brief này, hai đoạn spec nêu trên, `dich.md`, và đúng các lô được giao. Không mở thư mục khác, không truy vấn DB.

## Cách xếp

1. **Câu trắc nghiệm / trả lời ngắn / tự luận MỘT yêu cầu** ⇒ bài KIẾN THỨC (HH00058–HH00065, HH00142–HH00151): mã của kiến thức đứng **SAU CÙNG** mà lời giải **thật sự cần** (xem lời giải, không xem từ khoá). Vd câu nhận biết hình thoi ⇒ HH00063; câu tính độ dài bằng đường trung bình ⇒ HH00143; lời giải chỉ cần hệ quả Thalès dù đề nhắc phân giác ⇒ HH00142.
   - Câu chọn khẳng định đúng: quyết bởi phương án ĐÚNG.
   - Câu lý thuyết trộn nhiều hình (vd "khẳng định nào sai" rải nhiều loại tứ giác) ⇒ bài muộn nhất mà phương án đúng cần, mức `vua` nếu rải.
2. **Câu tự luận NHIỀU Ý (bài chứng minh / tính toán có a, b, c…)** ⇒ 10 bài CHUYÊN ĐỀ HH00173–HH00188 theo **ĐÍCH CUỐI CÙNG** = yêu cầu của **ý cuối** (luật Thùy chốt 23/11): chứng minh vuông góc ⇒ 173 · song song ⇒ 174 · thẳng hàng / đồng quy ⇒ 175 · hệ thức (tích / thương / tổng đoạn) ⇒ 176 · chứng minh tứ giác đặc biệt ⇒ 183 · tìm điều kiện để thành hình đặc biệt ⇒ 184 · chứng minh trung điểm ⇒ 185 · phân giác / tam giác cân / trọng tâm / trực tâm ⇒ 186 · tính độ dài, tỉ số, diện tích ⇒ 187 · ý cuối là tình huống thực tế ⇒ 188.
   Chỉ `cao` khi ý cuối rõ thuộc đúng một chuyên đề. Ý cuối hỏi hai việc khác loại, hoặc đề bị cắt không thấy ý cuối ⇒ `vua`.
3. Tự luận một yêu cầu mà là bài thực tế (đo chiều cao, khoảng cách…) ⇒ bài kiến thức mà lời giải cần (thường HH00142 / HH00143); chỉ bài nhiều ý mới đi chuyên đề 188.
4. Mức: `cao` = rõ đúng một bài · `vua` = còn bài khác hợp lý (nêu bài thứ hai trong `ly_do`), câu trộn, phụ thuộc hình mà đề + lời giải không đủ chữ · trống (`ma_bai: null`, `chac: null`) = không bài nào khớp.
5. Trống thì `ly_do` mở đầu bằng đúng một nhãn: `THIẾU BÀI: <tên nên có>` | `KHÔNG THUỘC HÌNH PHẲNG HK1: <thực ra là gì — vd Pythagore, hình chóp, đồng dạng, thống kê>` | `THIẾU HÌNH: …` | `ĐỀ LỖI: …`.
6. `ma_bai` phải có trong `dich.md`, chép đúng. `ly_do` 1 câu tiếng Việt ≤ 25 từ, nêu kiến thức quyết định (hoặc ý cuối).

## Đầu ra

Với mỗi `lo-NN.json` được giao, ghi `lo-NN.out.json` cùng thư mục: mảng JSON, mỗi câu đầu vào đúng 1 phần tử, đủ số câu, đúng thứ tự:

```json
[{"ma_cau": "HHC0…", "ma_bai": "HH00062", "chac": "cao", "ly_do": "..."}]
```

Ghi bằng công cụ Write, xong lô nào ghi lô đó. Phân loại bằng cách ĐỌC từng câu — không viết script đoán theo từ khoá.
Trả lời cuối ngắn: mỗi lô bao nhiêu cao / vua / trống, bài đích còn thiếu thấy lặp lại (tên + mã câu làm chứng), câu nghi sai đề / đáp án.
Không sửa tệp nào khác, không xoá gì (kể cả nháp), không ghi DB, không dùng git.
