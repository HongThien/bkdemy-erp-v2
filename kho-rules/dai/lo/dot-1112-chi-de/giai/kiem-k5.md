# Việc của trạm KIỂM (Opus) — bước 3 khối 5, đợt 11/12

Luật: `brief-soat.md` cùng thư mục (Phần A + khối 5 + 5T + Phần C; phần "Việc của trạm GIẢI" ở đầu nói khuôn tệp giải). Không ghi DB.

## Pha 1 — giải MÙ (§C5) trước khi mở tệp giải
Với mỗi đề được giao: đọc TỆP CHỈ-ĐỀ `kho-rules/dai/lo/dot-1112-chi-de/<NHOM>/<MA>.soan.md` (+ hình ở `C:\Users\WBPC\bk-kho-lam-viec\de-thi\_dot-1112\<NHOM>\<MA>\img\`), tự tính đáp án từng câu (trắc nghiệm: chữ cái; tự luận: kết quả mỗi ý). Ghi ra `giai/<NHOM>/<MA>.mu.md` (mỗi câu một dòng `nhãn: đáp án`) TRƯỚC khi mở tệp giải. Tính số bằng `node -e`.

## Pha 2 — đối chiếu tệp giải `giai/<NHOM>/<MA>.soan.md`
- So đáp án mù ↔ `dap_an=` và kết quả trong Phần 2 từng câu (cả từng ý câu nhiều ý). Lệch ⇒ tính lại cẩn thận xem ai sai; tệp giải sai ⇒ SỬA lời giải + `dap_an=`.
- Đúng chương trình lớp 5: không gọi ẩn / lập phương trình / chuyển vế, không số âm, không `⇒ ⇔ ∈ ≤ ≥`, tìm $x$ theo quy tắc thành phần chưa biết, toán điển hình theo "số phần bằng nhau", lời văn có câu lời giải + đơn vị + `Đáp số:`. Vi phạm ⇒ viết lại theo cách lớp 5.
- Không Phần 1 Hướng dẫn. Chia `**Bước N:**` CHỈ ở bài nâng cao (bài cuối đề kiểm tra / bài "nâng cao" của đề cương) và bài đó đủ dài; bài ngắn có Bước ⇒ bỏ Bước.
- Phần đề phải Y NGUYÊN tệp chỉ-đề (so bằng mắt các dòng `**Đề:**`, phương án; hoặc `diff` sau khi bỏ dòng `dap_an=` và khối Phần 2). Lệch ⇒ trả về đúng như tệp chỉ-đề.
- Trắc nghiệm dòng cuối `Chọn X.` khớp `dap_an=X`; đúng một phương án đúng.
- Định dạng: `\times`, `:`, phẩy thập phân, số liền, KaTeX ổn (cổng bắt).

## Sau khi sửa
- Cổng: `node scripts/kho/de-thi/dung-de-tu-soan.mjs "<tệp giải>" --lam-viec "C:\Users\WBPC\bk-kho-lam-viec\de-thi\_dot-1112\<NHOM>\<MA>" --khoi 5 --chi-kiem` ⇒ ✔.
- Chạy thử: `node kho-rules/dai/lo/dot-1112-chi-de/ghi-loi-giai.mjs <NHOM> <MA>` (KHÔNG `--ghi`) ⇒ không có dòng `?`, lỗi 0.
- Biên bản `giai/<NHOM>/<MA>.kiem.md`: số câu lệch đáp án mù (liệt kê: câu · mù · tệp giải · ai đúng · đã sửa gì) · chỗ sửa chương trình lớp 5 / Bước / định dạng · dòng cuối `KẾT LUẬN: ĐẠT` (đã sửa hết) hoặc `KẾT LUẬN: CHƯA ĐẠT — <lý do>`.

## Báo lại (ngắn)
Mỗi đề: lệch đáp án bao nhiêu câu (ai sai) · sửa gì · KẾT LUẬN.
