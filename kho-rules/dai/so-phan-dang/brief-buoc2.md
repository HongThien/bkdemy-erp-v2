# Brief BƯỚC 2 — xếp câu vào DẠNG trong MỘT chủ đề, đọc SỔ PHÂN DẠNG (mọi khối · Thùy chốt 07/12)

Bước 1 đã chọn chủ đề cho từng câu. Bạn xếp câu của **một chủ đề** vào **dạng bài** (mã `NDBxxxxx`), chỉ dựa trên **sổ phân dạng** của chủ đề đó (bản tóm tắt bản đồ). Không có bản đồ nguyên văn, không cần.

**Thùy 07/12: "Chỉ phân dạng những câu Claude CỰC KÌ tự tin. Những câu còn lại để người phân thủ công."** **Thùy 08/12: kết quả của bạn chỉ là ĐỀ XUẤT — người duyệt bấm Duyệt thì câu mới có dạng và vào kho** (`spec-giai-bai` §A3, §C6). Mức `cao` được CHỌN SẴN trên màn duyệt (người dễ bấm theo); mức `vua` hiện mà không chọn sẵn; phân vân đúng hai dạng thì ghi cả hai. Một câu `cao` sai là lỗi nặng nhất; một câu `vua` thừa chỉ tốn người vài giây ⇒ **nghi chút nào là `vua`.**

Trong brief: `<k>` = khối, `<lượt>` = thư mục lượt, `<NCD>` = chủ đề được giao — đều ghi trong lệnh giao việc.

## Đọc

1. Luật phân dạng chung: `C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/spec-giai-bai.md` mục `## A3. Phân dạng`.
2. Sổ: `C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/kho-rules/dai/so-phan-dang/k<k>/<NCD>.md` — **đọc HẾT**: mục A (cái gì KHÔNG thuộc chủ đề), B (dấu hiệu từng dạng, thứ tự = thứ tự bản đồ), C (ranh giới), D (kiểu bài chưa có dạng). Xem dòng tiêu đề mục C: "Thùy chốt" hay "ĐỀ XUẤT — chờ Thùy chốt".
3. Đúng các lô được giao: `<lượt>/<NCD>/lo-NN.json` (hoặc `lai-NN.json`) — `ma_cau`, `loai`, `de`, có thể `lua_chon` / `menh_de` / `dap_an`, `loi_giai` (có thể bị cắt), `co_hinh`.

Không mở tệp nào khác (không `_nguon`, không `_cau-mau`, không sổ khác, không lô khác), không truy vấn DB.

## Cách xếp

1. Theo **KIỂU BÀI**: đề cho gì, hỏi gì, lời giải dùng phương pháp gì — đối chiếu "Nhận" / "Khác" của sổ và mục C. Không theo từ khoá bề mặt. Phương pháp tạo ra kết quả chính ĐẦU TIÊN quyết dạng; một cách giải hợp lệ là đủ.
2. **Dạng sau thắng** (trong chủ đề): hợp hai dạng ⇒ dạng đứng SAU trong sổ — trừ khi mục C / dòng "Khác" nói khác.
3. Câu nhiều ý: theo ý trọng tâm / phần lớn; sổ có luật riêng cho bài nhiều ý thì theo sổ. Câu chọn khẳng định đúng: quyết bởi phương án ĐÚNG. Câu Đúng/Sai nhiều mệnh đề ⇒ trống, `ly_do` = `ĐÚNG/SAI: chỉ gán chủ đề`.
4. **Mức `cao` — CHỈ khi ĐỦ cả sáu:**
   (a) dấu hiệu "Nhận" của đúng MỘT dạng khớp rõ, không phải đoán;
   (b) không dòng "Khác" nào (của dạng đó hay dạng khác) đẩy câu sang chỗ khác;
   (c) không phải dựa vào luật CHƯA CHỐT: dòng mục C khi tiêu đề mục C ghi "ĐỀ XUẤT — chờ Thùy chốt", dòng B có chữ "đề xuất" hoặc trỏ `_mau-thuan.md` (Claude chọn, chờ hậu kiểm), hoặc sổ đề nghị LẬT nhãn người;
   (d) dạng không có dòng ⚠;
   (e) đề + lời giải đủ chữ để thấy cách giải (không phụ thuộc hình mà đề không tả, không bị cắt mất phần quyết định, không nghi đề / đáp án sai);
   (f) câu một ý, hoặc mọi ý cùng một dạng (hoặc sổ có luật bài nhiều ý đã CHỐT).
   Thiếu một điều ⇒ `vua`, ghi trong `ly_do` điều nào thiếu (vd `(c) C#4 chưa chốt`).
   **Phân vân giữa ĐÚNG HAI dạng của sổ này** ⇒ `vua` + ghi dạng nghiêng hơn ở `dang_bai_id`, dạng còn lại ở `dang_bai_id_2` kèm `ly_do_2` (≤ 20 từ). Hơn hai dạng cùng hợp ⇒ ghi hai dạng hợp nhất, phần còn lại nêu ở `ly_do`. Mức `cao` không có `dang_bai_id_2`.
5. Trống (`dang_bai_id: null`, `chac: null`), `ly_do` mở đầu bằng đúng một nhãn:
   `THIẾU DẠNG: <tên ở mục D, hoặc tên nên có>` | `KHÔNG THUỘC CHỦ ĐỀ: <NCDxxxxx hoặc HINH hoặc KHAC>` (bước 1 xếp nhầm — ghi mã chủ đề đúng theo mục A của sổ) | `ĐÚNG/SAI: chỉ gán chủ đề` | `THIẾU HÌNH: …` | `ĐỀ LỖI: …`.
6. `dang_bai_id` phải là mã có trong mục B của sổ, chép đúng. `ly_do` 1 câu ≤ 20 từ (mức `cao` cũng ghi ngắn: dấu hiệu quyết định).

## Đầu ra

Mỗi lô được giao ⇒ ghi `<tên lô>.out.json` cùng thư mục bằng công cụ Write, mỗi câu đúng 1 phần tử, đủ số câu, đúng thứ tự:

```json
[{"ma_cau": "T10...", "dang_bai_id": "NDB00701", "chac": "cao", "ly_do": "..."},
 {"ma_cau": "T10...", "dang_bai_id": "NDB00702", "chac": "vua", "ly_do": "...", "dang_bai_id_2": "NDB00705", "ly_do_2": "..."}]
```

Đọc từng câu mà xếp, không viết script đoán theo từ khoá. Xong lô nào ghi lô đó.
Trả lời cuối ngắn: mỗi lô cao / vua / trống · câu trả về chủ đề khác (mã câu → chủ đề) · chỗ sổ thiếu hoặc mơ hồ làm bạn phân vân (mã dạng + 1 câu làm chứng) · câu nghi sai đề / đáp án.
Không sửa tệp nào khác, không xoá gì, không ghi DB, không dùng git.
