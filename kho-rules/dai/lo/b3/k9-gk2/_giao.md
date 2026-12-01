# LỜI GIAO TRẠM PHÂN DẠNG (B3) — khối 9, đợt `gk2` (01/12/2026): 212 câu Đại của 38 đề giữa kì II + 90 câu mẫu trộn lẫn

> Tệp này chỉ có ĐƯỜNG DẪN + KHUÔN TỆP RA. LUẬT phân dạng nằm ở spec, tệp này không viết luật.
> Repo = `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2` · thư mục đợt `<D>` = `Repo\kho-rules\dai\lo\b3\k9-gk2`.

## Đọc theo thứ tự

1. **Luật (nguồn duy nhất):** `Repo\spec-giai-bai.md`
   - `## A3. Phân dạng (làm trước khi giải)` (khoảng dòng 48–64) — đọc HẾT, làm đúng từng gạch đầu dòng (đọc đủ mô tả + lý thuyết + ví dụ của dạng ứng viên · xếp theo kiểu bài · dạng sau thắng · mức chắc `cao` / `vua` / trống · bốn nhãn lí do khi để trống · không bịa mã).
   - mục `## Khối 9` (khoảng dòng 1623 trở đi): `### Phân kho`, gạch đầu dòng **"Giữa kì II"** của `### Phạm vi kiến thức` (có ý "Phân dạng" và các ghi chú về mô tả từng dạng), và `### Phân dạng riêng`.
2. **Bảng đích** (truy vấn từ DB ngày 01/12, 141 dạng bài nhánh Toán của khối 9):
   - `<D>\muc-luc.md` — TÊN + MÔ TẢ của cả 141 dạng, theo đúng thứ tự bản đồ. Đọc HẾT một lần trước khi làm.
   - `<D>\dich.md` — đầy đủ MÔ TẢ + LÝ THUYẾT + VÍ DỤ của từng dạng (tệp rất dài). Với mỗi câu: chọn các dạng ứng viên từ mục lục, rồi mở `dich.md` đọc ĐỦ lý thuyết + ví dụ của TỪNG dạng ứng viên (Grep `\*\*NDBxxxxx\*\*` để lấy số dòng, Read đoạn đó) trước khi gán. Dạng đã đọc rồi thì không cần đọc lại.
   - Dạng ghi `⚠ THIẾU …` trong bảng đích: câu xếp vào đó tối đa mức `vua`.
   - Dòng đầu `dich.md` liệt kê các chủ đề KHÔNG nằm trong bảng đích (nhánh khác). Câu thuộc các chủ đề đó ⇒ để trống, lí do theo nhãn của §A3.
3. **Lô của bạn:** `<D>\lo-NN.json` — mảng câu: `ma_cau`, `loai`, `de`, có thể có `dap_an`, `loi_giai` (bị cắt ngắn), `co_hinh` (đề có hình mà bạn không thấy), `nhan_cu` (nhãn bản đồ CŨ — chỉ tham khảo, thường là "Chưa phân dạng").

## Khuôn tệp ra

Ghi `<D>\lo-NN.out.json` (cùng số NN với lô của bạn) bằng công cụ Write: MỘT mảng JSON hợp lệ, mỗi câu đầu vào đúng MỘT phần tử, đủ số câu, đúng thứ tự của tệp vào:

```json
[{"ma_cau": "T109…", "dang_bai_id": "NDB00701", "chac": "cao", "ly_do": "…"},
 {"ma_cau": "T109…", "dang_bai_id": null, "chac": null, "ly_do": "THIẾU DẠNG: …"}]
```

- `dang_bai_id`: mã có trong `dich.md` (chép đúng) hoặc `null`. `chac`: `"cao"` | `"vua"` | `null` (chỉ `null` khi `dang_bai_id` là `null`). `ly_do`: một dòng tiếng Việt như §A3 quy định.
- Trong chuỗi JSON, dấu `\` của LaTeX phải viết `\\`; tốt nhất `ly_do` không chứa công thức.

## Ràng buộc

- KHÔNG ghi DB, không chạy script nào đụng DB, không chạy git.
- Chỉ ghi đúng MỘT tệp `<D>\lo-NN.out.json`. Không sửa / tạo tệp nào khác trong Repo.
- KHÔNG mở các thư mục `Repo\kho-rules\dai\lo\b3\_mau`, `…\b3\_ds`, các thư mục đợt khác trong `…\b3\`, các tệp `*.out.json` của lô khác, và các tệp soạn đề `Repo\kho-rules\dai\lo\toanmath\batch\` — kết quả của bạn phải độc lập.
- Trả lời cuối (≤ 100 từ): số câu `cao` / `vua` / trống của lô; các kiểu bài lặp lại mà bản đồ thiếu dạng (tên gợi ý + số câu); điều gì chưa làm được.
