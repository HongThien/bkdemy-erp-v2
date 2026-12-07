# Sổ phân dạng K11 — chỗ các sổ nói KHÁC nhau
> Mỗi sổ do một trạm viết riêng (07/12; 4 chủ đề Đại — chủ đề Hình NCD00208 "Quan hệ song song trong không gian" thuộc nhánh Hình, không viết sổ ở lượt này). Hai sổ Dãy số ↔ Giới hạn do cùng một trạm viết, đã chốt chung một luật. Ba sổ còn lại không nói ngược nhau; Claude chỉ thêm một dòng cho khớp. Chị hậu kiểm; không đồng ý dòng nào thì nói luật khác, Claude sửa lại sổ.

## C. Ranh giới — Claude chọn 07/12, chờ Thùy hậu kiểm
| # | Kiểu câu | Đang lẫn giữa | Đề xuất luật | Vì sao | Câu làm chứng |
|---|---|---|---|---|---|
| X1 | Dãy số có số hạng lượng giác ($u_n=\cos n$, $u_n=\sin\frac{n\pi}{2}$): tính số hạng, tăng / giảm, bị chặn | sổ Lượng giác ⇒ NCD00093 · sổ Dãy số: mục A chỉ ghi "giá trị lượng giác ⇒ NCD00090" (dễ đọc ngược) | ⇒ NCD00093 (`NDB00593`, `NDB00600`, `NDB01020`); có lấy giới hạn (kẹp $\lvert \sin n\rvert \le1$) ⇒ NCD00186 `NDB01149` | Khâu quyết định là kỹ năng dãy số; giá trị lượng giác chỉ là bước tính số hạng. Đã thêm dòng vào mục A sổ Dãy số | (máy để vừa ở `NDB01020`) |

## Đã khớp nhau (các sổ viết cùng chiều)
- Dãy số ↔ Giới hạn theo CÁCH GIẢI: lời giải có bước LẤY GIỚI HẠN hoặc tổng VÔ HẠN (CSN lùi vô hạn, số thập phân vô hạn tuần hoàn, "vô hạn lần / đến khi dừng hẳn") ⇒ NCD00186, kể cả khi phải tìm $u_1,d,q$ trước (`NDB01156`, `01163`–`01167`, `01860`, `01861`); tổng có số số hạng XÁC ĐỊNH, truy hồi hỏi số hạng, tăng / giảm / bị chặn không hỏi giới hạn ⇒ NCD00093.
- Giới hạn có $\sin,\cos,\tan$ ⇒ NCD00186 (`NDB01862`, `01149`); hàm lượng giác liên tục / khoảng liên tục của $\tan x$ ⇒ NCD00186 (`NDB01195`, `01190`); chỉ tập xác định, phương trình, giá trị lượng giác ⇒ NCD00090.
- Chứng minh phương trình có nghiệm bằng $f(a)f(b)<0$ ⇒ NCD00186 (`NDB01199`–`01201`); tìm $m$ để phương trình lượng giác có nghiệm bằng điều kiện $|m|\le1$, $a^2+b^2\ge c^2$ ⇒ NCD00090 `NDB01008`.
- Góc của tam giác / tứ giác lập cấp số nhân ⇒ NCD00093 `NDB01353`; lập cấp số cộng ⇒ NCD00093 theo cách giải.
- "Dãy số liệu" thống kê ⇒ NCD00190; dãy số học ⇒ NCD00093.
- Không có chủ đề K11 (để trống `KHÔNG THUỘC CHỦ ĐỀ`): đạo hàm / vận tốc tức thời / tiếp tuyến · xác suất, tổ hợp.

## Bản đồ cần dọn (sổ đã ghi, KHÔNG sửa bản đồ khi chưa có lệnh)
- NCD00090: mô tả `NDB00569` ("cho sẵn điểm, hỏi góc ⇒ `NDB00565`") ngược cả hai ví dụ của chính nó · ví dụ 1 `NDB00954` là biểu thức bấm máy được (mô tả `NDB01618`) · ví dụ 2 `NDB01007` ($\cos u=\sin v$) thuộc `NDB01014` · lưu ý nhóm Nhận dạng chồng mô tả `NDB01618` (sổ tách: ra SỐ ⇒ 01618, ra BIỂU THỨC ⇒ nhóm Nhận dạng) · `NDB01631`, `01618`, `01633`, `01632`, `01634` thiếu lý thuyết / ví dụ, `01634` thiếu cả mô tả.
- NCD00093: kiểu "thực tế cấp số cộng" nằm ở cả `NDB00614`, `00615`, `00616`, `01024` · ba số hạng liên tiếp CSC không tham số chưa có chỗ rõ (sổ đề xuất `NDB01616`).
- NCD00186: mô tả `NDB01860` nhận "tổng có số hạng cho bằng truy hồi" mà loại CSN lùi vô hạn · ví dụ 1 `NDB01197` là hàm hai nhánh một điểm chia · ví dụ `NDB01190` là hàm nhiều nhánh · `NDB01174` chồng `NDB01177` khi tham số ở nhánh $\frac00$.
- NCD00190: chủ đề chỉ có 1 dạng `NDB01354`, bản đồ gần trống nội dung; số trung bình / trung vị / tứ phân vị / mốt chưa có dạng (mục D của sổ).

## Nhãn người các sổ đề xuất LẬT
- NCD00090: T111000000075 (người theo ví dụ `NDB00569`) — trái mô tả `NDB00569` (sổ C#1).
- Máy gán mức cao các sổ cho là sai: T1110000001127 (số đặc trưng, máy cao `NDB01354`) ⇒ trống `THIẾU DẠNG` (NCD00190 C#1); các câu chọn mệnh đề về tam giác máy để `NDB00951` ⇒ `NDB00952` (NCD00090 C#4).
