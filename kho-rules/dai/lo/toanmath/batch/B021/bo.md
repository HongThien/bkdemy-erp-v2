# B021 — bài BỎ khỏi batch (13/11/2026)

B021 = 9 bài, cả 9 là `Đề cương/CKI` (không có bài CKII). **Còn làm 7 đề cương** (B021-01…07, `ds-de.json`). **Bỏ 2 bài** — KHÔNG bài nào bỏ vì trùng kho:
lý do là **luật bộ sách khối 7** (`k7.md` §7 Q6, CEO 10/10: *"Sách hiện tại dùng là KNTT — cái nào ko phải KNTT thì bỏ"*; nhật ký 20/10 "đề/câu không phải KNTT HK1 thì bỏ";
cùng luật đã bỏ 12 bài ở B017). KNTT Toán 7 tập 1 = Chương I–V; **tỉ lệ thức – dãy tỉ số – đại lượng tỉ lệ (Ch. VI) và hình khối (Ch. X) là tập 2** ⇒ đề cương HK1 mà phần
"phạm vi kiến thức" của trường liệt kê các nội dung này = theo bộ Chân trời sáng tạo, không phải KNTT HK1.

**Đo trùng kho (2 nhân chứng):** `do-trung.json` (13/11) = `khac` (6 bài, điểm ≤ 0,12) / `khong_doc` (3 bài scan: Everest, Thọ Lộc 2025-26, Thọ Lộc 2024-25). Nhân chứng tên:
kho khối 7 có 9 đề cương, **tất cả là đề cương GIỮA kì 1** (Ngôi Sao Hoàng Mai, Tây Mỗ, Thành Công, Cao Bá Quát, Nguyễn Trường Tộ, Ngô Quyền, Giảng Võ 2, Ngọc Thụy, Nam Từ Liêm —
`select … from tai_lieu where loai='de_thi' and khoi='7' and (ten ilike '%cương%' or cau_hinh::text ilike '%de_cuong%')`), **không có đề cương cuối kì 1 nào** ⇒ không bài nào trùng
(Ngôi Sao Hoàng Mai, Thành Công trong kho là bản GIỮA kì 2026-27, khác tài liệu) — không cần so câu đầu.

| Bài (toanmath) | Lý do bỏ | Bằng chứng (chữ trang / ảnh trang) |
|---|---|---|
| `de-cuong-cuoi-hoc-ki-1-toan-7-nam-2025-2026-truong-thcs-thanh-am-ha-noi` (3 tr., có chữ) | Chân trời sáng tạo: hình khối + tỉ lệ thức / đại lượng tỉ lệ ở HK1 | p1 "I. Phạm vi kiến thức": "Tỉ lệ thức, dãy tỉ số bằng nhau, đại lượng tỉ lệ thuận" · "Hình học trực quan: hình hộp chữ nhật, hình lập phương, lăng trụ đứng"; p1 Câu 3 $\frac{x}{21}=\frac13$, Câu 7 tỉ lệ thuận, Câu 8 nước biển – muối; p2 Bài 3, 4 chia tỉ lệ; p3 Bài 1 "bể nước hình hộp chữ nhật … thể tích", Bài 2 "cuốn lịch … hình lăng trụ đứng tam giác … xung quanh" |
| `de-cuong-cuoi-ki-1-toan-7-nam-2024-2025-truong-thcs-nguyen-binh-khiem-ha-noi` (6 tr., có chữ) | Chân trời sáng tạo: tỉ lệ thức / đại lượng tỉ lệ + hình khối ở HK1 | p1 phần lý thuyết: "5. Tỉ lệ thức, dãy tỉ số bằng nhau · 6. Tỉ lệ thuận · B.1 Các hình khối trong thực tiễn"; p1 Câu 1 "giá trị của x trong tỉ lệ thức", p2 Câu 8 lập tỉ lệ thức từ $a.d=b.c$; p3 Bài 3 cạnh tam giác tỉ lệ 3;5;7, Bài 4 chia tỉ lệ 3;4;5; p4 Bài 5 máy cày (tỉ lệ nghịch), Bài 7 dãy tỉ số. (Bản 2025-26 của cùng trường ở B022 gần như y hệt — cũng bỏ) |

Ghi chú khác (không bỏ, chỉ để biết):
- Trong 7 đề cương giữ có nhiều cặp **cùng trường, khác năm, nội dung trùng phần lớn**: Thọ Lộc 2024-25 (B021-07) ↔ 2025-26 (B021-02) (cùng khung, khác số) ·
  Thăng Long 2024-25 (B021-06) ↔ 2025-26 (B022-04) (phần Hình gần y hệt) · Ngôi Sao Hoàng Mai 2024-25 (B021-04) ↔ 2025-26 (B022-02) (trắc nghiệm Câu 1–25 và phần nâng cao gần y hệt,
  đánh số lại) · Thành Công 2025-26 (B021-03) ↔ "on-tap" 2024-25 (B022-05) (một vài bài nâng cao giống). Theo tiền lệ B031-01 (75% trùng vẫn giữ): **vẫn soạn đủ, máy gom câu trùng
  khi ghi** — chờ Thùy nếu muốn chỉ giữ một bản mỗi trường.

**07/12 — Thùy: "đề nào ko chuẩn bỏ qua. xóa khỏi kho luôn"** ⇒ file gốc của các bài CKI bỏ ở trên đã XOÁ khỏi `E:/BK ACADEMY/Tài liệu tham khảo/K7/Đề cương/CKI/` (không có trong DB nên không xoá gì trên kho). Lê Quý Đôn: bỏ hẳn, không còn chờ quyết.
