# Brief BƯỚC 2 — xếp câu vào DẠNG trong MỘT chủ đề, đọc SỔ PHÂN DẠNG (07/12)

Bước 1 đã chọn chủ đề cho từng câu. Bạn xếp câu của **một chủ đề** vào **dạng bài** (mã `NDBxxxxx`), chỉ dựa trên **sổ phân dạng** của chủ đề đó — sổ là bản tóm tắt bản đồ do Thùy duyệt, các ranh giới ở mục C đã CHỐT. Không có bản đồ nguyên văn, không cần.
Câu mức **cao** sẽ được gán thẳng vào kho (người hậu kiểm sau), nên **thà để `vua` / trống còn hơn gán sai mức cao**.

## Đọc

1. Luật phân dạng chung: `C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/spec-giai-bai.md` dòng 48–63 (§A3). Riêng hai gạch đầu ("đọc đủ mô tả + lý thuyết + ví dụ", "truy vấn bản đồ đầu batch") ở lượt này được THAY bằng: đọc trọn sổ (Thùy 07/12).
2. Sổ: `C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/kho-rules/dai/so-phan-dang/k8/<NCD>.md` — **đọc HẾT**: mục A (cái gì KHÔNG thuộc chủ đề), B (dấu hiệu từng dạng, thứ tự = thứ tự bản đồ), C (ranh giới đã chốt — áp đúng), D (kiểu bài chưa có dạng).
3. Đúng các lô được giao: `C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/kho-rules/dai/lo/b3/k8-ck0712s/<NCD>/lo-NN.json` — `ma_cau`, `loai`, `de`, có thể `lua_chon` / `menh_de` / `dap_an`, `loi_giai` (có thể bị cắt), `co_hinh`.

Không mở tệp nào khác (không `_nguon`, không `_cau-mau`, không sổ khác, không lô khác), không truy vấn DB.

## Cách xếp

1. Theo **KIỂU BÀI**: đề cho gì, hỏi gì, lời giải dùng phương pháp gì — đối chiếu "Nhận" / "Khác" của sổ và mục C. Không theo từ khoá bề mặt.
2. **Dạng sau thắng** (trong chủ đề): hợp hai dạng ⇒ dạng đứng SAU trong sổ, vẫn `cao` — trừ khi mục C / dòng "Khác" đã chốt khác.
3. **Một cách giải là đủ.** Câu nhiều ý: theo ý trọng tâm / phần lớn; ý rải ≥ 2 dạng khác hẳn ⇒ `vua` (trừ khi sổ có luật riêng cho bài nhiều ý). Câu chọn khẳng định đúng: quyết bởi phương án ĐÚNG. Câu Đúng/Sai nhiều mệnh đề: sổ nói "chỉ gán chủ đề" ⇒ trống, `ly_do` = `ĐÚNG/SAI: chỉ gán chủ đề`.
4. Mức: `cao` = khớp rõ đúng một dạng · `vua` = còn dạng khác hợp lý (nêu mã thứ hai trong `ly_do`), đề thiếu / lỗi, câu trộn, hoặc phụ thuộc hình không đủ chữ · trống (`dang_bai_id: null`, `chac: null`).
5. Dạng có dòng **⚠** trong sổ ⇒ câu vào đó **chỉ được `vua`**.
6. Trống thì `ly_do` mở đầu bằng đúng một nhãn:
   `THIẾU DẠNG: <tên ở mục D, hoặc tên nên có>` | `KHÔNG THUỘC CHỦ ĐỀ: <NCDxxxxx hoặc HINH hoặc KHAC>` (bước 1 xếp nhầm — ghi mã chủ đề đúng theo mục A của sổ) | `ĐÚNG/SAI: chỉ gán chủ đề` | `THIẾU HÌNH: …` | `ĐỀ LỖI: …`.
7. `dang_bai_id` phải là mã có trong mục B của sổ, chép đúng. `ly_do` 1 câu ≤ 20 từ (mức `cao` cũng ghi ngắn: dấu hiệu quyết định).

## Đầu ra

Mỗi `lo-NN.json` được giao ⇒ ghi `lo-NN.out.json` cùng thư mục bằng công cụ Write, mỗi câu đúng 1 phần tử, đủ số câu, đúng thứ tự:

```json
[{"ma_cau": "T108...", "dang_bai_id": "NDB00701", "chac": "cao", "ly_do": "..."}]
```

Đọc từng câu mà xếp, không viết script đoán theo từ khoá. Xong lô nào ghi lô đó.
Trả lời cuối ngắn: mỗi lô cao / vua / trống · câu trả về chủ đề khác (mã câu → chủ đề) · chỗ sổ thiếu hoặc mơ hồ làm bạn phân vân (mã dạng + 1 câu làm chứng) · câu nghi sai đề / đáp án.
Không sửa tệp nào khác, không xoá gì, không ghi DB, không dùng git.
