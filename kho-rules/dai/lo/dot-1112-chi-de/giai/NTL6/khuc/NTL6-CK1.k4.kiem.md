# Biên bản kiểm — NTL6-CK1 khúc k4 (Opus, đợt 11/12)

- Số câu: 38 (16 trắc nghiệm · 22 tự luận). Mã luật `84f98d975c3b` = mã hiện hành.
- Giải mù: 38/38 câu (tệp `NTL6-CK1.k4.mu.md`, thử máy `LV\tam-k4-kiem\mu.mjs`: tính lại mọi số, vét cạn Đề 2 Bài 3, ĐG Bài 5 Câu 1, ĐG Bài 5 Câu 2, kiểm Đề 2 Bài 5 Câu 1 với mọi cặp nguyên tố cùng nhau a, b < 200 — 0 phản ví dụ).
- Lệch đáp án mù ↔ tệp giải: 0 câu.

## Đã sửa
- Lập luận / phạm vi:
  - ĐG Bài 5 Câu 1: lời giải cũ dùng $\text{BCNN}(a,b)=d.m.n$ (tương đương $\text{ƯCLN}.\text{BCNN}=a.b$ — CẤM như quy tắc ở K6). Viết lại bằng định nghĩa: $c\vdots a\vdots d$ ⇒ $15\vdots d$ ⇒ $d\in\{1;3;5\}$ ⇒ $a$, $b$ là ước của $c$, xét các cặp. Đáp số giữ nguyên (8 cặp). Bổ sung dòng "$a$, $b$ khác 0 vì BCNN có nghĩa" trong lời giải.
  - Đề 2 Bài 5 Câu 1: bước "ƯCLN$(p,19)=1$ nên $a\vdots p$" đổi thành lập luận theo phân tích ra thừa số nguyên tố (lớp 6); viết đủ các dòng khai triển $5(11a+2b)-2(18a+5b)=19a$, $11(18a+5b)-18(11a+2b)=19b$; bỏ "Bước 3: Kết luận…" (bước kết luận rỗng), gộp hai trường hợp thành các dòng kết sau Bước 2.
- Chia Bước (§A6c):
  - Đề 2 Bài 5 Câu 2: BỎ chia Bước — lời giải chỉ một chặng (tổng chữ số 45 ⇒ chia hết cho 9 ⇒ hợp số), ứng đúng nghi ngờ của trạm giải; giờ là lời giải thường.
  - ĐG Bài 5 Câu 2: gộp Bước 2 (chỉ một dòng liệt kê) vào Bước 1 ⇒ còn 2 bước thật.
  - Đề 2 Bài 5 Câu 1, ĐG Bài 5 Câu 1: giữ chia Bước (bài nâng cao cuối đề, ≥ 2 chặng thật).
- Trình bày: Đề 2 Câu 1, ĐG Câu 5 tách hai câu chung một dòng (§A18); Đề 2 Câu 6 sửa "chỉ có hai cạnh đối bằng nhau" ⇒ "có các cạnh đối bằng nhau nhưng…"; ĐG Bài 4b bỏ phép chia ra số thập phân $625:10=62,5$, viết $625=62.10+5$ ⇒ $62+1=63$ (hộp).

## Hai chỗ hiểu đề (tự phán đoán ở Pha 1, khớp trạm giải)
- Đề 2 Bài 3: chỉ một cách hiểu — số dư 10 phải nhỏ hơn số chia ⇒ số hàng > 10 ⇒ 21 hàng (vét cạn cũng chỉ ra 21). Ghi chú của trạm giải giữ nguyên.
- Đề 2 Bài 4 ý b: lưới căng ngang qua chiều rộng sân (đúng hình sân tennis), mỗi cọc ngoài mép sân 1 m ⇒ 13 m ⇒ 2600000 đồng; một cách hiểu hợp lí, không treo Chưa chắc.

## Phạm vi (từng câu)
- phạm vi: đạt — cả 38 câu (sau khi sửa ĐG Bài 5 Câu 1 và Đề 2 Bài 5 Câu 1). Không dùng chuyển vế, giá trị tuyệt đối, hằng đẳng thức, số đo góc.

## Câu còn `**Chưa chắc:**`
- Không có.

## Cổng
- `khuc.mjs kiem NTL6 NTL6-CK1 k4` ⇒ ✔ (38 câu, phần đề y nguyên).
- `dung-de-tu-soan.mjs … --khoi 6 --buoc-3 --chi-kiem` ⇒ ✔ đạt cổng.

KẾT LUẬN: ĐẠT
