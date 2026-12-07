# Sổ phân dạng K10 — chỗ các sổ nói KHÁC nhau
> Mỗi sổ do một trạm viết riêng (07/12; 6 chủ đề, gồm Véc tơ NCD00176 nhánh HGT). Chỗ hai sổ viết lệch nhau: Claude chọn MỘT luật theo luật chung đã chốt (cách giải · phương pháp tạo kết quả chính đầu tiên · mô tả thắng ví dụ · lệnh là tên kỹ năng) và đã sửa các sổ cho khớp. Chị hậu kiểm; không đồng ý dòng nào thì nói luật khác, Claude sửa lại sổ.

## C. Ranh giới — Claude chọn 07/12, chờ Thùy hậu kiểm
| # | Kiểu câu | Đang lẫn giữa | Đề xuất luật | Vì sao | Câu làm chứng |
|---|---|---|---|---|---|
| X1 | Hai vật chuyển động (tàu, xe, chất điểm), hỏi thời điểm / khoảng cách NHỎ NHẤT theo $t$ | sổ Hàm số ⇒ NCD00234 `NDB02648` · sổ Hệ thức lượng: "khoảng cách hai tàu sau $t$ giờ" ⇒ NCD00089 · sổ Véc tơ: chuyển động thẳng đều trên $Oxy$ ⇒ `NDB00920` | Hỏi NHỎ NHẤT (lập khoảng cách$^2$ là hàm bậc hai theo $t$, lấy đỉnh) ⇒ NCD00234 `NDB02648`, kể cả có tọa độ; khoảng cách tại MỘT thời điểm ⇒ NCD00089 `NDB00767`; vị trí sau $t$ giờ trên $Oxy$ ⇒ NCD00176 `NDB00920` | Luật chung 2: kết quả chính (giá trị nhỏ nhất) do bước lấy đỉnh hàm bậc hai tạo ra; tọa độ / côsin chỉ là bước dựng hàm. Ba sổ vốn không nói ngược nhau, chỉ thiếu dòng nhận ca "nhỏ nhất" ở sổ 089 và 176 — đã thêm | T1100000003202 |

## Đã khớp nhau (các sổ viết cùng chiều)
- Tập nghiệm BPT / hệ BPT bậc hai, tập xác định (kể cả đáp án viết dạng khoảng) ⇒ NCD00234; phép toán giao / hợp / hiệu / bù trên tập cho bằng BPT, tập chứa tham số ⇒ NCD00087 (`NDB00519`–`00522`, `00535`–`00537`, `01595`).
- Tham số phát biểu bằng mệnh đề ∀/∃ ⇒ NCD00087 `NDB01378`; "BPT nghiệm đúng ∀x / tam thức luôn dương" ⇒ NCD00234 `NDB02653`. "Mệnh đề nào đúng" mà nội dung là chủ đề khác ⇒ chủ đề của nội dung.
- BPT / hệ BPT bậc nhất HAI ẩn, miền nghiệm, min–max $F=ax+by$ ⇒ NCD00088; thực tế lập BPT bậc nhất MỘT ẩn ("tối đa bao nhiêu để không vượt quá") ⇒ NCD00088 `NDB01404`, không vào `NDB02638`.
- BPT tích / thương hỏi số nghiệm nguyên ⇒ NCD00234 (tích hai nhị thức `NDB02652`; bậc ≥ 3 / mẫu chứa $x$ `NDB02651`).
- Hệ thức lượng ↔ Véc tơ theo cách giải: đề có đại lượng VECTƠ hoặc tọa độ $Oxy$ ⇒ NCD00176 (kể cả khi một bước dùng côsin); chỉ cạnh, góc, $S$, $R$, $r$ ⇒ NCD00089 (kể cả giải được bằng vectơ). Lực, vận tốc tổng hợp, công ⇒ NCD00176; đo đạc khoảng cách / chiều cao ⇒ NCD00089 (`NDB00767` / `00771`). GTLG góc $0^\circ$–$180^\circ$ luôn ở NCD00089.
- Tính thẳng cạnh / góc bằng côsin / sin ⇒ NCD00089; đặt ẩn độ dài ra PT chứa căn ⇒ NCD00234 `NDB02661`.
- Điểm thuộc đồ thị, đọc tọa độ trên parabol ⇒ NCD00234 (`NDB02635`, `02636`); tọa độ điểm / vectơ trên hệ trục không có hàm ⇒ NCD00176 `NDB00919`.
- Không có chủ đề K10 (để trống `KHÔNG THUỘC CHỦ ĐỀ`): hệ phương trình bậc nhất hai ẩn thuần · phương trình đường thẳng / đường tròn · lượng giác lớp 11 · mẫu số liệu ghép nhóm · số học "tìm $n$ để phân thức nguyên".

## Bản đồ cần dọn (sổ đã ghi, KHÔNG sửa bản đồ khi chưa có lệnh)
- NCD00087: ví dụ 3 `NDB00829` (tìm $m$ để $B\subset A$) thuộc `NDB00535`; ví dụ 2 `NDB01595` ($A\subset B$ hỏi thẳng) lệch mô tả.
- NCD00088: mô tả `NDB00539` có chữ "của hệ", trùng `NDB00885`; ví dụ 3 `NDB00538` là bài hỏi điểm (kiểu `NDB00539`); tên `NDB00538` ghi "hệ" mà mô tả là một BPT; tên + mô tả `NDB01404` ghi "1 ẩn" nhưng 3 nhãn người dùng cho BPT 2 ẩn (đề xuất đổi tên "lập BPT bậc nhất (1 hoặc 2 ẩn)").
- NCD00089: ví dụ 2 `NDB00553` / `NDB00552` lệch mô tả; ví dụ 2 `NDB00768` (tấm bìa) là kiểu `NDB00771`; `NDB00563` là dạng vét.
- NCD00176: mô tả `NDB00914` nhận "tính công" trùng `NDB04120`; ví dụ 3 `NDB00916` = ví dụ 2 `NDB01425`; ví dụ 2, 3 `NDB00901` là bài tính độ dài (`NDB00906`); ví dụ 3c `NDB00906` là `NDB00912`; ví dụ 3 `NDB00918` là tìm tham số (`NDB01422`).
- NCD00234: hai ví dụ `NDB02640` cho sẵn BBT / đồ thị (kiểu `NDB02805` / `02636`); ví dụ 2 `NDB02635` tìm $m$ (trái "không chứa m"); ví dụ 2 `NDB02647` thuộc `NDB02644`; mô tả `NDB02645` "có thể kèm tham số" trái tên nhóm; mô tả `NDB02637` "không chứa m" mà lý thuyết có tìm $m$; ví dụ 2 `NDB02648` là BPT (kiểu `NDB02655`); ví dụ 2 `NDB02651` là tam thức viết dạng tích.
- NCD00263: chỉ 2 dạng, mô tả dạng chỉ là tên dạng.

## Nhãn người các sổ đề xuất LẬT
- NCD00087: T110010201001 `NDB00828` ⇒ `NDB00829` (C#3) · T110010201049 `NDB00828` ⇒ `NDB01399` (C#4).
- NCD00088: T110020102107, T110020102061 (người `NDB00540`) · T110020202099 (người `NDB00544`) — nhãn người ngược nhau trên câu cùng khuôn "chọn hệ từ hình"; luật C#3 của sổ (theo chữ mô tả: mọi phương án cùng một đường bờ ⇒ 00540 / 00544, có đường bờ khác ⇒ 00884 / 00886) lệch 3 nhãn này.
- NCD00176 (mã câu kho HGT): T3100000001002 `NDB00903` ⇒ `NDB00901` · T3100000001082 `NDB00909` ⇒ `NDB00905` · T310000000567 `NDB00909` ⇒ `NDB02785` · T3100000001066 `NDB00926` ⇒ `NDB01421` (đề không có tọa độ).
- Máy gán mức cao các sổ cho là sai (không phải nhãn người): T1100000003451, T1100000003409 ⇒ `NDB02805` · T1100000004503 ⇒ `NDB02652` · T1100000003442 ⇒ `NDB01596` · T110030107008 ⇒ `NDB01367` · T1100000003012 ⇒ `NDB00560` · T1100000002917 ⇒ `NDB00890` · T3100000001372 ⇒ NCD00089 `NDB00771`.
