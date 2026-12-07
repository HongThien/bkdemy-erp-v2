# Sổ phân dạng K7 — chỗ các sổ nói KHÁC nhau
> Mỗi sổ do một trạm viết riêng (07/12). Chỗ hai sổ viết ngược nhau: Claude chọn MỘT luật theo luật chung đã chốt (cách giải · phương pháp tạo kết quả chính đầu tiên · mô tả thắng ví dụ) và đã sửa các sổ cho khớp. Chị hậu kiểm; không đồng ý dòng nào thì nói luật khác, Claude sửa lại sổ.

## C. Ranh giới — Claude chọn 07/12, chờ Thùy hậu kiểm
| # | Kiểu câu | Đang lẫn giữa | Đề xuất luật | Vì sao | Câu làm chứng |
|---|---|---|---|---|---|
| X1 | Tìm x ở SỐ MŨ / CƠ SỐ luỹ thừa mà đề có $\sqrt{\text{số}}$ | sổ Số hữu tỉ ⇒ NCD00152 `NDB01337` (cứ có căn là sang Số thực) · sổ Số thực ⇒ NCD00151 `NDB01235`/`00795`/`00796` | ⇒ NCD00151 (`NDB01235` số mũ, `00795`/`00796` cơ số); căn của một số chỉ là bước tính | Phương pháp quyết dạng là đưa về cùng cơ số / mũ chẵn lẻ (luật chung 2); mô tả 01337 là $x$ bậc nhất ngoài căn ($\sqrt{49}-4x=15$). Các câu tính biểu thức có căn / GTTĐ / STP tuần hoàn vẫn sang NCD00152 như sổ Số hữu tỉ C#13 | T1070000001267, T1070000001469 |
| X2 | $x^2=k$ với $k$ không chính phương ($x^2=7$ ⇒ $\pm\sqrt7$) | sổ Số hữu tỉ ⇒ NCD00152 · sổ Số thực + sổ Đa thức ⇒ NCD00151 `NDB00796` | ⇒ NCD00151 `NDB00796` | Khâu quyết định là mũ chẵn (hai nghiệm đối nhau); căn chỉ là cách viết kết quả. Hai sổ cùng chiều, một sổ ngược | T1070000003548 |
| X3 | Lời văn hai tình huống, giữ nguyên một đại lượng (cùng quãng đường, cùng số tiền), tính thẳng được | sổ Số hữu tỉ: đủ số liệu tính thẳng ⇒ `NDB00891` · sổ Tỉ lệ thức ⇒ `NDB03742` | Đề KHÔNG bắt tính đại lượng trung gian ⇒ NCD00273 `NDB03742`; đề có ý riêng "tính quãng đường / tổng tiền" trước ⇒ NCD00151 `NDB00891` | Nhãn người T1070000002558 (chai lớn giá 125 %, tính thẳng được) gán 03742; đọc được thẳng từ đề, không cần trạm đoán "tính thẳng được không" | T1070000002558 (người), T1070000001618 ⇒ 03742, T1070000001116 ⇒ 00891 |

## Đã khớp nhau (các sổ viết cùng chiều)
- Biểu thức có căn / GTTĐ / STP vô hạn tuần hoàn / số vô tỉ phải tính ⇒ NCD00152. Tìm x dạng tích có sẵn $=0$ ⇒ NCD00152 `NDB01222`. Câu chỉ hỏi làm tròn ⇒ NCD00152 `NDB00801`/`00802`. GTNN biểu thức một loại ⇒ NCD00152 `NDB00461`.
- $\frac{\sqrt x-3}{\sqrt x+2}$ nguyên ⇒ NCD00152 `NDB01340`.
- Tìm x trong tỉ lệ thức hai vế là tỉ số ⇒ NCD00273 `NDB03725`; $x:a=b$ ⇒ NCD00151 `NDB00429`. Điều kiện cho bằng dãy tỉ số rồi tính ⇒ NCD00273 `NDB03747`.
- Lệnh "tìm nghiệm của đa thức", "tính giá trị biểu thức tại x" ⇒ NCD00286; "tìm x" chỉ số và $x$ (chuyển vế, $x^2=k$) ⇒ NCD00151.
- Câu hỏi xác suất từ bảng / biểu đồ ⇒ NCD00287 `NDB04034`; chỉ đọc số liệu, tính % ⇒ NCD00151 `NDB01349`.

## Bản đồ cần dọn (sổ đã ghi, KHÔNG sửa bản đồ khi chưa có lệnh)
- NCD00151: nhóm "Dãy hiệu – tích" có 3 bản Ví dụ 5 chép đè + ghi chú lời giải sai; mô tả `NDB01346` bị cụt; ví dụ `NDB00798` thuộc kiểu `NDB01336`.
- NCD00152: ví dụ 1–2 của `NDB00933` thuộc `NDB01037`; ví dụ 2 `NDB00808` chỉ một loại.
- NCD00273: một bài vừa là VD2 `NDB03745` vừa VD1 `NDB03746`.

## Nhãn người các sổ đề xuất LẬT
- NCD00151: T107000000134, T107000000149, T107000000342, T107000000181, T107010508008, T107010203061.
- NCD00152: T107000000446, T107000000974, T107000000962, T107000000975, T107000000488.
- NCD00273: 4 câu "điền bảng" đang ở 03733/03737 ⇒ 03734/03738 (C#7).
