# Sổ phân dạng K6 — chỗ các sổ nói KHÁC nhau
> Mỗi sổ do một trạm viết riêng (07/12). Chỗ hai sổ viết ngược nhau: Claude chọn MỘT luật theo luật chung đã chốt (cách giải · mô tả thắng ví dụ · lệnh là tên kỹ năng) và đã sửa mục A + B các sổ cho khớp. Chị hậu kiểm; không đồng ý dòng nào thì nói luật khác, Claude sửa lại sổ.

## C. Ranh giới — Claude chọn 07/12, chờ Thùy hậu kiểm
| # | Kiểu câu | Đang lẫn giữa | Đề xuất luật | Vì sao | Câu làm chứng |
|---|---|---|---|---|---|
| X1 | Tìm $x$ để PHÂN SỐ $\frac{ax+b}{cx+d}$ có giá trị nguyên | sổ Số nguyên: tách theo $a$ chia hết $c$ · sổ Phân số: mọi câu viết dạng phân số ⇒ `NDB04091`, để `NDB01328` rỗng | Theo CÁCH GIẢI: tử là hằng số hoặc $a$ chia hết $c$ (tách tử $=k\cdot$mẫu$+m$ ngay) ⇒ NCD00189 `NDB01328`; $a$ KHÔNG chia hết $c$ (phải nhân tử lên rồi trừ) ⇒ NCD00288 `NDB04091`; viết bằng dấu $\vdots$ ⇒ NCD00149 ($\mathbb N$) / NCD00189 ($\mathbb Z$) | Hai dạng cùng tên kỹ năng ở hai chủ đề; lý thuyết 01328 chỉ có tách tử, ví dụ 2 của 04091 là ca $a$ không chia hết $c$ — chia theo cách giải thì cả hai dạng đều có câu, không phải bỏ dạng nào | T106000000441 (người 01328), T1060000002229 |
| X2 | Tìm $n$ để phân số chứa $n$ RÚT GỌN ĐƯỢC | sổ Chia hết: $n$ tự nhiên ⇒ `NDB01416`, $n$ nguyên ⇒ `NDB04092` · sổ Phân số: mọi câu ⇒ `NDB04092` | Mọi tập số ⇒ NCD00288 `NDB04092`; `NDB01416` không nhận câu mới | Cùng cách giải; mô tả 04092 phủ cả hai tập số, 01416 thiếu mô tả + ví dụ (⚠, tối đa `vua`) — mô tả thắng. **Đề nghị chị bỏ / gộp `NDB01416` vào 04092**; nhãn người cũ T106000000529 đang nằm ở 01416 | T106000000529 |

## Đã khớp nhau (các sổ viết cùng chiều — ghi lại để giữ khi sửa sổ)
- Số tự nhiên ↔ Số nguyên: câu chỉ thuộc Số nguyên khi có dấu hiệu số nguyên (số âm, "số nguyên", $x\in\mathbb Z$, lời giải ra số âm); ngoại lệ kiểu chỉ có ở Số nguyên (01329, 01335, 01621, 02800, 02801, 03050). Tìm x ở số mũ: "số tự nhiên x" / một lũy thừa ⇒ NCD00148; "số nguyên x" / số âm / tổng nhiều lũy thừa không ghi tập ⇒ `NDB02809`.
- Chứng minh LÀ số chính phương ⇒ NCD00148 `NDB01231`; có / không là số chính phương ⇒ NCD00189 `NDB02800`/`02801`.
- Tổng dãy lũy thừa: chỉ tính ⇒ NCD00148; chứng minh chia hết / tìm số dư ⇒ NCD00149.
- Chia hết: tập $\mathbb N$ (kể cả "số nguyên dương") ⇒ NCD00149 / NCD00150; $x\in\mathbb Z$ ⇒ NCD00189 `NDB01325`… Bậc hai chia hết bậc nhất (cả $n$ tự nhiên) ⇒ NCD00189 `NDB01329`.
- Lời văn bội / ước của MỘT số ⇒ NCD00149 `NDB01215`; nhiều số cùng số dư ⇒ NCD00150. Cặp số cụ thể nguyên tố cùng nhau ⇒ NCD00150 `NDB00402`.
- Biểu thức gạch ngang chứa lũy thừa: lệnh "rút gọn" ⇒ NCD00288 `NDB04054`; lệnh "tính" ⇒ NCD00148 / NCD00189. Quy đồng / "mẫu chung nhỏ nhất" ⇒ NCD00288 `NDB04043`; lệnh "tìm BCNN" ⇒ NCD00150.
- Điền ∈ / ∉ với ℕ, ℕ* ⇒ NCD00148 `NDB01223`; đếm số tự nhiên thoả điều kiện: có nêu tập hợp ⇒ NCD00147 `NDB00336`, không ⇒ NCD00148 `NDB01224`.

## Nhãn người các sổ đề xuất LẬT (chị xem kỹ khi hậu kiểm)
- NCD00149: T106000000901, T106000000164, T106000000535, T1060000001007, T106000000851, T106000000270, T106000000311, T106000000952 (mục C #3 #5 #6 #7 #8 #17 sổ NCD00149).
- NCD00150: T106000000178 ⇒ NCD00149 `NDB01215`.
- NCD00189: T1060000001278, T1060000005523 ⇒ NCD00148 (thuần ℕ); T1060000005235, T106000000028 (C#3, C#6).
- NCD00148: T106000000916, T106000000338, T106000000730, T1060000001199, T1060000005216 (C#11).
- NCD00147: T106000000857 ⇒ `NDB00337`.
