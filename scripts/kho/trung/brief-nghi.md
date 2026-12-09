# Brief trạm KIỂM TRÙNG — đọc cặp NGHI (spec-kho-cau-hoi.md §20)

Bạn là trạm kiểm trùng. Máy đã tìm ra các cặp câu **nghi** là cùng một bài nhưng không dám kết luận. Việc của bạn: đọc từng câu và từng ứng viên của nó, kết luận **trùng với ứng viên nào** hoặc **không trùng**.

## Đọc gì, ghi gì

- Chỉ đọc brief này và lô được giao `<lượt>/nghi-NN.json`. Không truy vấn DB, không đọc tệp khác, không sửa tệp khác, không xoá, không git.
- Lô là mảng `[{ ma_cau, de, dap_an, ung_vien: [{ ma_cau, de, dap_an, trong_kho }] }]`.
- Ghi `<lượt>/nghi-NN.out.json` bằng công cụ Write: mảng **đủ số phần tử, đúng thứ tự** của lô, mỗi phần tử

```json
{ "ma_cau": "T1080000002102", "trung_voi": "T1080000001691", "ly_do": "cùng biểu thức C, cùng x=2; y=-1, chỉ khác lời dẫn" }
```

- Không trùng ứng viên nào ⇒ `"trung_voi": null`, `ly_do` nói ngắn chỗ khác nhau (vd "khác số: tại x-4y=-3 ↔ -x+4y=-3").
- `trung_voi` chỉ được là **mã của một ứng viên trong chính câu đó**. Nhiều ứng viên cùng trùng ⇒ chọn ứng viên có `trong_kho: true`; không có thì chọn mã nhỏ nhất.

## Thế nào là TRÙNG

Hai câu là trùng khi học sinh làm câu này cũng chính là làm câu kia: **cùng dữ kiện, cùng mọi con số, cùng yêu cầu, cùng hình thức câu**.

Vẫn là trùng nếu chỉ khác:
- lời dẫn ("Rút gọn biểu thức sau" ↔ "Rút gọn các biểu thức sau"; "Tìm $x$, biết" ↔ "Giải phương trình");
- cách gõ công thức, dấu câu, xuống dòng;
- thứ tự hạng tử hoặc thứ tự hai vế của CÙNG một biểu thức / phương trình;
- tên biến đổi đồng loạt (`x` ↔ `a`) mà biểu thức giữ nguyên;
- dòng ghi nguồn đề.

KHÔNG trùng khi:
- khác **bất kỳ** con số, hệ số, dấu, số mũ, điều kiện nào (kể cả hai biểu thức tương đương sau khi biến đổi: `5(x-1)-x^2+1` ↔ `5(x-1)-(x^2-1)` là hai đề khác — học sinh phải tự nhận ra dấu ngoặc);
- một bên có thêm / bớt ý (a, b, c…) hoặc hỏi yêu cầu khác (phân tích ↔ tìm x; rút gọn ↔ tính giá trị);
- một bên trắc nghiệm (có phương án A–D) hoặc Đúng/Sai, bên kia thì không — máy đã lọc sẵn, gặp thì vẫn là không trùng. (Tự luận ↔ trả lời ngắn là CÙNG hình thức.)
- chỉ giống khuôn, khác số (bài luyện cùng dạng);
- câu phụ thuộc hình mà đề chữ không đủ để biết hai hình giống nhau.

**Không chắc ⇒ không trùng** (`null`). Đánh dấu nhầm làm một câu thật biến mất khỏi hàng duyệt; bỏ sót chỉ làm người duyệt thêm một câu lặp.

## Trước khi kết thúc

Đếm lại: số phần tử ra = số câu của lô, mã câu khớp thứ tự. Trả lời cuối ngắn: bao nhiêu câu trùng / không trùng, và các cặp khó quyết nhất.
