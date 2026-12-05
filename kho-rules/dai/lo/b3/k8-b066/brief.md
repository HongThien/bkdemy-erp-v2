# Brief B3 — xếp câu vào DẠNG BÀI của bản đồ mới KHỐI 8, học kì II (05/12)

Bạn xếp 117 câu hỏi Toán 8 (đại số / thống kê / xác suất, lấy từ đề giữa kì II) vào **dạng bài** của bản đồ kiến thức mới. Câu mức **cao** sẽ được đề nghị gán thẳng vào kho, nên **thà để `vua` / trống còn hơn gán sai** — gán sai ở mức `cao` là lỗi nặng nhất.

Luật gốc: `C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/spec-giai-bai.md` mục `## A3. Phân dạng` (khoảng dòng 48–63) — đọc trước.

## Đầu vào (thư mục `C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/kho-rules/dai/lo/b3/k8-b066/`)

- `dich.md` — bảng đích: 82 dạng bài (mã `NDBxxxxx`) của 5 chủ đề học kì II, theo Chủ đề › Chuyên đề › Nhóm, kèm mô tả, lý thuyết, ví dụ. **ĐỌC HẾT** (tệp dài, đọc theo nhiều đoạn) trước khi làm lô đầu. Chỉ đọc tên dạng mà gán = sai luật.
- `lo-01.json`, `lo-02.json` — mảng câu: `ma_cau`, `loai`, `de`, có thể có `lua_chon`, `dap_an`, `loi_giai` (bị cắt ngắn), `co_hinh` (đề có hình bạn không thấy), `nhan_cu` (bỏ qua, đều "Chưa phân dạng").

Chỉ được đọc: tệp brief này, mục A3 của spec nói trên, `dich.md`, hai lô. Không mở thư mục nào khác (kể cả thư mục kết quả của trạm khác), không truy vấn DB.

## Cách xếp

1. Theo **KIỂU BÀI**: đề cho gì, hỏi gì, giải bằng phương pháp gì (xem lời giải) — đối chiếu mô tả + ví dụ + dòng "Lưu ý". Không xếp theo từ khoá bề mặt.
2. **Dạng sau thắng:** câu hợp hai dạng ⇒ dạng đứng SAU trong bản đồ, vẫn mức `cao`.
3. Câu nhiều ý: theo ý trọng tâm / phần lớn các ý; các ý rải ≥ 2 dạng khác hẳn ⇒ `vua`. Câu chọn khẳng định đúng: dạng quyết bởi phương án ĐÚNG.
4. Mức: `cao` = khớp rõ đúng một dạng · `vua` = còn dạng khác hợp lý, đề thiếu / lỗi, câu trộn, hoặc phụ thuộc hình mà bạn không thấy và đề + lời giải không đủ chữ · trống (`dang_bai_id: null`, `chac: null`) = không dạng nào khớp.
5. Trống thì `ly_do` mở đầu bằng đúng một nhãn: `THIẾU DẠNG: <tên nên có>` | `KHÔNG THUỘC CHỦ ĐỀ: <chủ đề thật, vd Hằng đẳng thức / Phân tích đa thức thành nhân tử / Hình học>` | `THIẾU HÌNH: …` | `ĐỀ LỖI: …`.
   Kiến thức học kì I (đơn thức – đa thức, hằng đẳng thức, phân tích nhân tử) KHÔNG có trong bảng đích ⇒ nếu đó mới là kiểu bài thật thì để trống; đừng ép vào dạng học kì II.
6. `dang_bai_id` phải có trong `dich.md`, chép đúng. `ly_do` 1 câu tiếng Việt ≤ 25 từ. `vua` thì nêu trong `ly_do` dạng thứ hai đang phân vân.
7. Đọc mà thấy đề hoặc đáp án có vẻ sai (vd hai phương án cùng đúng) thì vẫn phân dạng, và liệt kê mã câu đó trong câu trả lời cuối.

## Đầu ra

Với mỗi `lo-NN.json`, ghi `lo-NN.out.json` vào ĐÚNG thư mục đầu ra được giao: mảng JSON, **mỗi câu đầu vào đúng 1 phần tử, đủ số câu, đúng thứ tự**:

```json
[{"ma_cau": "…", "dang_bai_id": "NDB03832", "chac": "cao", "ly_do": "..."}]
```

Ghi bằng công cụ Write. Xong lô nào ghi lô đó rồi mới sang lô sau. Phân dạng bằng cách ĐỌC từng câu — không viết script đoán dạng theo từ khoá.
Trả lời cuối ngắn: mỗi lô bao nhiêu câu cao / vua / trống, các dạng bản đồ đang thiếu, câu nghi sai đề / đáp án. Không sửa tệp nào khác, không ghi DB, không dùng git.
