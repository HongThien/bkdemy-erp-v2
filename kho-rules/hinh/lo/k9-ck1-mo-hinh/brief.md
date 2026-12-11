# Brief — đề xuất MÔ HÌNH Hình luyện cho câu Hình K9 (đề thi + đề cương Cuối kì I)

Thùy 11/12. Bạn là trạm đề xuất. CHỈ đề xuất — người duyệt sẽ bấm chọn. Thà để trống còn hơn đề xuất sai (CLAUDE.md §1.5).

## Đầu vào
- `mo-hinh-k9.md`: 7 mô hình luyện khối 9, mỗi mô hình = một CẤU HÌNH GIẢ THIẾT GỐC.
- `lo-N.md`: các câu (### mã câu, đề, vài dòng đầu lời giải).

## Luật khớp
Câu khớp mô hình X khi giả thiết của câu CHỨA cấu hình giả thiết gốc của X (đổi tên điểm được, câu có thể thêm điểm / giả thiết khác), và các ý chính của bài xoay quanh cấu hình đó. Đọc cả đề lẫn lời giải.
- MH.124 tam giác vuông + đường cao + trung tuyến (trung điểm cạnh huyền) · MH.125 tam giác vuông có đường cao + điểm D trên cạnh góc vuông, kẻ đường vuông góc xuống BD (hai tam giác vuông chung đỉnh)
- MH.128 hai tiếp tuyến MA, MB từ một điểm ngoài · MH.129 đường kính AB + hai tiếp tuyến tại A, B + tiếp tuyến tại C cắt hai tiếp tuyến kia
- MH.307 tam giác có ba đường cao cắt nhau tại trực tâm (thường nội tiếp đường tròn, tứ giác nội tiếp từ chân đường cao)
- MH.308 hai tiếp tuyến MA, MB + từ điểm N trên AB kẻ thêm hai tiếp tuyến · MH.309 một tiếp tuyến MA + cát tuyến MBC từ điểm ngoài
- MH.129 là trường hợp riêng có đường kính + ba tiếp tuyến: có đủ cấu hình đó thì chọn MH.129, không chọn MH.128. Tương tự MH.308 vs MH.128.
- Bài có cả hai tiếp tuyến MA, MB VÀ cát tuyến MCD: chọn theo phần lớn các ý; nếu ngang nhau ⇒ phân vân (MH.128 + MH.309).

## Mức
- `cao`: chắc một mô hình.
- `vua`: phân vân đúng HAI mô hình (ghi cả hai).
- Không khớp mô hình nào (vd hình trụ/nón/cầu, bài thực tế tính khoảng cách/chiều cao, tỉ số lượng giác đơn thuần, tam giác thường không đủ cấu hình, đường tròn không có tiếp tuyến/trực tâm…) ⇒ KHÔNG ghi câu đó.

## Đầu ra — ghi file `kq-N.json` (N = số lô), mảng JSON, không gì khác:
[{"ma_cau":"HHC…","mo_hinh":"MH.128","mo_hinh_2":null,"chac":"cao","ly_do":"≤ 12 từ, vì sao khớp"}]
- `chac:"vua"` ⇒ `mo_hinh_2` bắt buộc khác `mo_hinh`; `chac:"cao"` ⇒ `mo_hinh_2: null`.
- Chỉ dùng mã MH.124 · MH.125 · MH.128 · MH.129 · MH.307 · MH.308 · MH.309.
- Cuối cùng trả lời ngắn: số câu đã đọc, số cao, số vừa, số để trống, và 3 câu bạn kém chắc nhất.
