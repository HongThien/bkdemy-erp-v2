# Sổ phân dạng K9 — chỗ các sổ nói KHÁC nhau
> Mỗi sổ do một trạm viết riêng (07/12). Chỗ hai sổ viết lệch nhau: Claude chọn MỘT luật theo luật chung đã chốt và đã sửa các sổ cho khớp. Chị hậu kiểm; không đồng ý dòng nào thì nói luật khác, Claude sửa lại sổ.

## C. Ranh giới — Claude chọn 07/12, chờ Thùy hậu kiểm
| # | Kiểu câu | Đang lẫn giữa | Đề xuất luật | Vì sao | Câu làm chứng |
|---|---|---|---|---|---|
| X1 | Bài lời văn mà lệnh CHỈ ghi "lập hệ phương trình" hoặc CHỈ ghi "lập phương trình" | sổ Hệ PT: cách giải quyết, lệnh không quyết · sổ PT–BPT: lệnh quyết | Lệnh chỉ "lập hệ" ⇒ NCD00158; lệnh chỉ "lập phương trình" ⇒ NCD00159; lệnh "phương trình hoặc hệ" / không nêu ⇒ theo cách giải (một ẩn ⇒ NCD00159, hai ẩn hai điều kiện bậc nhất ⇒ NCD00158) | Luật chung 5: lệnh là TÊN KỸ NĂNG thì lệnh quyết. Sổ Hệ PT đẩy 5 câu người gán ở NCD00158 sang NCD00159 — chỉ đúng khi lệnh không nêu hệ | 5 câu ở sổ NCD00158 C#7 C#8 C#9 C#16 |
| X2 | Nghiệm nguyên $ax+by=c$ / hai bất đẳng thức điều kiện để tìm GTLN–GTNN | sổ Hệ PT ⇒ NCD00192 · sổ Thực tế–Nâng cao: có lời văn ⇒ NCD00165 | Thuần ký hiệu ⇒ NCD00192 (`NDB01392`/`01393`); có lời văn thực tế, tự đặt ẩn ⇒ NCD00165 | Luật NCD00165 ↔ NCD00192 đã chốt trong cả hai sổ (lời văn ⇒ 165) | — |

## Đã khớp nhau (các sổ viết cùng chiều)
- PT bậc hai không tham số: đã gọn / khuyết / $A^2=k$ ($k$ số) / khai triển ra tam thức ⇒ NCD00161 `NDB03684`; tích có sẵn $=0$ ⇒ NCD00159 `NDB00722`; nhân tử chung giữa biểu thức, $A^2=B^2$ ($B$ chứa x), bậc ≥ 3 ⇒ NCD00159 `NDB00726` (khớp K8 X3). Trạm máy đang để T1090000002849, 2850, 2851 ở 03684 — theo luật sang 00726.
- Tìm hai số biết đúng tổng và tích ⇒ NCD00161 `NDB03693`; tìm số khác phải giải PT bậc hai ⇒ NCD00159 `NDB04116`.
- Bài nhiều ý thi vào 10 (vẽ → giao điểm → tham số; "giải khi $m=\dots$" → Viète) ⇒ ý tham số / Viète quyết, NCD00161.
- Biểu thức chứa $\sqrt x$ rút gọn rồi hỏi tiếp (P nguyên, GTLN–GTNN, chứng minh $P>k$) ⇒ NCD00160; GTLN–GTNN biểu thức không căn, BĐT chữ tổng quát ⇒ NCD00192; tối ưu thực tế ⇒ NCD00165.
- PT chứa căn đặt ẩn phụ ($x-5\sqrt x+6=0$), $\sqrt A=B$ với $B$ chứa x ⇒ NCD00160, để TRỐNG (thiếu dạng, sổ NCD00160 mục D); sổ NCD00159 trả mọi PT chứa căn về NCD00160, không nhận vào `NDB00724`.
- Tần số tương đối dùng ước lượng xác suất ⇒ NCD00162 `NDB03702`; xác suất cổ điển (kể cả đếm từ bảng tần số) ⇒ NCD00163.
- Lời văn hỏi lớn nhất / nhỏ nhất, tự đặt ẩn ⇒ NCD00165; ký hiệu cho sẵn ⇒ NCD00192; "nhiều nhất / ít nhất" giải bằng một BPT bậc nhất ⇒ NCD00159 `NDB00936`/`00937`.

## Bản đồ cần dọn (sổ đã ghi, KHÔNG sửa bản đồ khi chưa có lệnh)
- NCD00158: mô tả `NDB01338` và `NDB00719` cùng nhận "chuyển đồ qua lại"; ví dụ `NDB00720` đúng kiểu `NDB00736`.
- NCD00159: ví dụ `NDB00722` thuộc `NDB00726`; ví dụ 2 `NDB01635` là BPT; ví dụ `NDB00723` ghi ĐKXĐ $x\ne5$ (đúng $x\ne-5$); ví dụ `NDB00731` ghi $-\frac{15}{4}$ (đúng $-\frac4{15}$).
- NCD00160: `NDB00484` / `NDB00485` đề giống hệt, chỉ khác phương pháp; ví dụ 2 `NDB00509` đúng kiểu `NDB00510`.
- NCD00161: mô tả `NDB03689` ghi "(hoặc dùng Viète)" chồng `NDB03692`.

## Nhãn người các sổ đề xuất LẬT
- NCD00158: hai câu bán vé 518 ↔ 529 (C#10); 5 câu lời văn sang NCD00159 (xem X1).
- NCD00159: T109020306001 ⇒ `NDB04115`, T109000000054 ⇒ `NDB04113`.
- NCD00160: T1090000001698, 1901, 2458 (máy cao) ⇒ 00505/00506; 9 câu máy 00480/00481 ⇒ 00482.
