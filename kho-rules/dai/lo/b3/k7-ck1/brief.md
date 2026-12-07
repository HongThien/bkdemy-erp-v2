# Brief B3 — xếp câu vào DẠNG BÀI của bản đồ mới KHỐI 7 (07/12 — đề thi + đề cương CUỐI KÌ 1)

Bạn xếp câu hỏi Toán 7 (Đại số) vào **dạng bài** của bản đồ kiến thức mới. Câu mức **cao** sẽ được gán thẳng vào kho (người chỉ hậu kiểm mẫu), nên
**thà để `vua` / trống còn hơn gán sai** — gán sai ở mức `cao` là lỗi nặng nhất.

Luật gốc: `spec-giai-bai.md` mục `## A3. Phân dạng` (ở gốc repo, khoảng dòng 48–63) — đọc trước. Thêm: gạch đầu dòng "Giữa kì II" của mục `## Khối 7` (khoảng dòng 1083) có **luật gán Tỉ lệ thức** đã chốt.

## Đầu vào (cùng thư mục với brief này)
- `dich.md` — bảng đích: mọi dạng bài khối 7 (mã `NDBxxxxx`) theo Chủ đề › Chuyên đề › Nhóm, kèm mô tả, lý thuyết, ví dụ. **ĐỌC HẾT** (tệp dài, đọc theo nhiều đoạn) trước khi làm lô đầu. Chỉ đọc tên dạng mà gán = sai luật.
- `lo-NN.json` — mảng câu: `ma_cau`, `loai`, `de`, có thể có `lua_chon`, `dap_an`, `loi_giai` (bị cắt ngắn), `co_hinh` (đề có hình bạn không thấy), `nhan_cu` (nhãn bản đồ cũ — bỏ qua, đều "Chưa phân dạng").

Chỉ đọc `brief.md`, `dich.md`, hai mục spec nêu trên và **đúng các lô được giao**. Không mở thư mục khác, không truy vấn DB.

## Cách xếp
1. Theo **KIỂU BÀI**: đề cho gì, hỏi gì, giải bằng phương pháp gì (xem lời giải) — đối chiếu mô tả + ví dụ. Không xếp theo từ khoá bề mặt.
2. **Dạng sau thắng:** câu hợp hai dạng ⇒ dạng đứng SAU trong bản đồ, vẫn mức `cao`.
3. Câu nhiều ý: theo ý trọng tâm / phần lớn các ý; các ý rải ≥ 2 dạng khác hẳn ⇒ `vua`. Câu chọn khẳng định đúng: dạng quyết bởi phương án ĐÚNG.
4. Mức: `cao` = khớp rõ đúng một dạng · `vua` = còn dạng khác hợp lý, đề thiếu / lỗi, câu trộn, hoặc phụ thuộc hình mà bạn không thấy và đề không đủ chữ · trống (`dang_bai_id: null`, `chac: null`) = không dạng nào khớp.
5. Trống thì `ly_do` mở đầu bằng đúng một nhãn: `THIẾU DẠNG: <tên nên có>` | `KHÔNG THUỘC CHỦ ĐỀ: <chủ đề thật, vd Hình học / Thống kê>` | `THIẾU HÌNH: …` | `ĐỀ LỖI: …`.
6. Câu hình học (góc, song song, tam giác bằng nhau…) ⇒ trống, `KHÔNG THUỘC CHỦ ĐỀ: Hình học`.
7. `dang_bai_id` phải có trong `dich.md`, chép đúng. `ly_do` 1 câu tiếng Việt ≤ 25 từ.

## Đầu ra
Với mỗi `lo-NN.json`, ghi `lo-NN.out.json` cùng thư mục: mảng JSON, **mỗi câu đầu vào đúng 1 phần tử, đủ số câu, đúng thứ tự**:
```json
[{"ma_cau": "T107...", "dang_bai_id": "NDB00701", "chac": "cao", "ly_do": "..."}]
```
Ghi bằng công cụ Write. Xong lô nào ghi lô đó rồi mới sang lô sau. Phân dạng bằng cách ĐỌC từng câu — không viết script đoán dạng theo từ khoá.
Trả lời cuối ngắn: mỗi lô bao nhiêu câu cao / vua / trống, và các dạng bản đồ đang thiếu thấy lặp lại. Không sửa tệp nào khác, không ghi DB, không dùng git.

## Riêng đợt này (07/12)
- Câu lấy từ đề thi / đề cương **cuối kì 1** Toán 7 (Ch I–V KNTT). Bảng đích có cả dạng kì 2 (Tỉ lệ thức, đa thức, xác suất) — câu thật sự thuộc kì 2 thì vẫn xếp theo kiểu bài.
- **Thống kê (Ch V: phân loại dữ liệu, bảng thống kê, biểu đồ đoạn thẳng / hình quạt) CHƯA có dạng trong bản đồ** ⇒ trống, `THIẾU DẠNG: <tên>`.
- Câu Đúng/Sai nhiều mệnh đề (ghi `loai: tu_luan`): dạng theo mệnh đề trọng tâm / phần lớn; rải ≥ 2 dạng khác hẳn ⇒ `vua`.
