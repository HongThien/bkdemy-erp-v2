# Brief B3 — xếp câu vào DẠNG BÀI của bản đồ mới KHỐI 8 · đề thi + đề cương CUỐI KÌ I (07/12)

Bạn xếp câu hỏi Toán 8 (phần Đại số / thống kê, lấy từ đề thi và đề cương cuối học kì I) vào **dạng bài** của bản đồ kiến thức mới.
Câu mức **cao** sẽ được đề nghị gán thẳng vào kho, nên **thà để `vua` / trống còn hơn gán sai** — gán sai ở mức `cao` là lỗi nặng nhất.

Luật gốc: `C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/spec-giai-bai.md` mục `## A3. Phân dạng` (dòng 48–63) — đọc trước.

## Đầu vào (thư mục `C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/kho-rules/dai/lo/b3/k8-ck0712m/`)

- `dich.md` — bảng đích: 150 dạng bài khối 8 (mã `NDBxxxxx`) theo Chủ đề › Chuyên đề › Nhóm, kèm mô tả, lý thuyết, ví dụ. **ĐỌC HẾT** (688 dòng, dài — đọc theo nhiều đoạn) trước khi làm lô đầu. Chỉ đọc tên dạng mà gán = sai luật. Đọc kỹ dòng "Lưu ý" trong mô tả.
- `lo-NN.json` — mảng câu: `ma_cau`, `loai`, `de`, có thể có `lua_chon`, `dap_an`, `loi_giai` (bị cắt ngắn), `co_hinh` (đề có hình bạn không thấy), `nhan_cu` (bỏ qua, đều "Chưa phân dạng").

Chỉ đọc: brief này, mục A3 của spec, `dich.md`, và **đúng các lô được giao**. Không mở thư mục nào khác (kể cả `_mau`), không mở lô của trạm khác, không truy vấn DB.

## Cách xếp

1. Theo **KIỂU BÀI**: đề cho gì, hỏi gì, giải bằng phương pháp gì (xem lời giải) — đối chiếu mô tả + ví dụ + "Lưu ý". Không xếp theo từ khoá bề mặt.
2. **Dạng sau thắng:** câu hợp hai dạng ⇒ dạng đứng SAU trong bản đồ, vẫn mức `cao`.
3. **Một cách giải là đủ:** chỉ cần một cách giải hợp lệ thuộc một dạng là câu vào được dạng đó.
4. Câu nhiều ý: theo ý trọng tâm / phần lớn các ý; các ý rải ≥ 2 dạng khác hẳn ⇒ `vua`. Câu chọn khẳng định đúng: dạng quyết bởi phương án ĐÚNG.
5. Mức: `cao` = khớp rõ đúng một dạng · `vua` = còn dạng khác hợp lý (nêu dạng thứ hai trong `ly_do`), đề thiếu / lỗi, câu trộn, hoặc phụ thuộc hình mà bạn không thấy và đề + lời giải không đủ chữ · trống (`dang_bai_id: null`, `chac: null`) = không dạng nào khớp.
6. Dạng có dòng **"⚠ THIẾU … tối đa mức vua"** trong `dich.md` ⇒ câu xếp vào đó **chỉ được `vua`**.
7. Trống thì `ly_do` mở đầu bằng đúng một nhãn: `THIẾU DẠNG: <tên nên có>` | `KHÔNG THUỘC CHỦ ĐỀ: <chủ đề thật, vd Hình học / Tứ giác / Định lý Thales>` | `THIẾU HÌNH: …` | `ĐỀ LỖI: …`.
   Câu hình học phẳng (tứ giác, Thalès, đường trung bình, phân giác, góc…) ⇒ trống, `KHÔNG THUỘC CHỦ ĐỀ: Hình học`.
8. `dang_bai_id` phải có trong `dich.md`, chép đúng. `ly_do` 1 câu tiếng Việt ≤ 25 từ.
9. Thấy đề hoặc đáp án có vẻ sai thì vẫn phân dạng, và liệt kê mã câu đó trong câu trả lời cuối.

## Đầu ra

Với mỗi `lo-NN.json` được giao, ghi `lo-NN.out.json` cùng thư mục: mảng JSON, **mỗi câu đầu vào đúng 1 phần tử, đủ số câu, đúng thứ tự**:

```json
[{"ma_cau": "T108...", "dang_bai_id": "NDB00701", "chac": "cao", "ly_do": "..."}]
```

Ghi bằng công cụ Write. Xong lô nào ghi lô đó rồi mới sang lô sau. Phân dạng bằng cách ĐỌC từng câu — không viết script đoán dạng theo từ khoá.
Trả lời cuối ngắn: mỗi lô bao nhiêu câu cao / vua / trống, các dạng bản đồ đang thiếu thấy lặp lại (tên nên có + 1–2 mã câu làm chứng), câu nghi sai đề / đáp án.
Không sửa tệp nào khác, không xoá gì (kể cả nháp), không ghi DB, không dùng git.
