# Việc của trạm GIẢI — BƯỚC 3 (spec-giai-bai §C0) · đề ⭐ khối 5 · Thùy 11/12: "giải đi, nhớ tuân thủ chương trình lớp 5"

Đề đã ở Kho đề thi (bước 1, chỉ đề bài). Bạn viết LỜI GIẢI + ĐÁP ÁN cho từng câu. Không ghi DB.

## Tệp
- Đầu vào: tệp chỉ-đề `kho-rules/dai/lo/dot-1112-chi-de/<NHOM>/<MA>.soan.md`.
- Đầu ra: `kho-rules/dai/lo/dot-1112-chi-de/giai/<NHOM>/<MA>.soan.md` = CHÉP tệp chỉ-đề rồi:
  1. Dòng đầu `luat: chi-de-11-12` ⇒ `luat: <mã ở dòng đầu brief này>`.
  2. Dòng câu thêm `dap_an=`: trắc nghiệm ⇒ chữ cái; câu có MỘT kết quả gọn ⇒ kết quả (`dap_an=600`, `dap_an=12,5`); câu nhiều ý / Đúng-Sai / không có kết quả gọn ⇒ `dap_an=—`. **Không** thêm `dang=` (khối 5 chưa có sổ phân dạng), không thêm `chac=`.
  3. Sau phần đề của mỗi câu thêm `**Phần 2. Trình bày**` + lời giải. **KHÔNG viết Phần 1 Hướng dẫn, không Sơ đồ tư duy** (§A5).
- **GIỮ NGUYÊN TỪNG CHỮ phần đề** (`**Đề:**`, phương án, `**Hình:**`, nhãn, phần): công cụ ghi nối câu với kho bằng NỘI DUNG đề — đổi một chữ là câu đó không ghi được. Lỗi in của đề ⇒ không sửa đề, ghi `**Ghi chú:**` và giải theo ý đúng hiển nhiên; đề sai không giải được ⇒ `**Chưa chắc:**` nói rõ. Được thêm `**Ghi chú:**` / `**Chưa chắc:**`.
- Đề có hình ⇒ mở hình ở thư mục làm việc `C:\Users\WBPC\bk-kho-lam-viec\de-thi\_dot-1112\<NHOM>\<MA>\img\` (và ảnh trang gốc nếu cần) rồi mới giải. Không thêm hình giải.

## Chương trình lớp 5 (bắt buộc — Thùy nhắc riêng)
- Chỉ kiến thức Toán 1–5 (KNTT 5). **CẤM**: gọi ẩn / đặt $x$ rồi lập phương trình, chuyển vế, số âm, lũy thừa, phân số tối giản kiểu lớp 6 bằng ƯCLN (rút gọn bằng chia cả tử và mẫu cho cùng một số thì được), `⇒ ⇔ ∈ ≤ ≥` trong lập luận, `\widehat`, `\angle`, kí hiệu tập hợp, công thức tổng quát chữ kiểu đại số.
- "Tìm $x$" (đề có sẵn chữ $x$/$y$) ⇒ giải bằng **quy tắc tìm thành phần chưa biết** (số bị trừ = hiệu + số trừ; thừa số = tích : thừa số kia…), mỗi bước một dòng, có lời "$x$ là số bị chia nên…" ngắn hoặc chỉ phép tính như vở HS lớp 5.
- Toán điển hình lớp 4–5: tổng–hiệu, tổng–tỉ, hiệu–tỉ (giải theo "tổng số phần bằng nhau", mô tả số phần bằng lời, không vẽ sơ đồ), trung bình cộng, rút về đơn vị / tỉ số, tỉ số phần trăm (HK1 thường chưa có — chỉ dùng khi đề hỏi), chu vi / diện tích tam giác – hình thang – hình tròn (dùng $3,14$), chuyển động, đổi đơn vị.
- Lời văn có câu lời giải + phép tính + đơn vị như vở: `Chiều rộng mảnh vườn là:` / `$48 : 3 = 16\ (m)$` … `Đáp số: …`.
- Dấu nhân `\times`, chia `:`, phẩy thập phân, số liền không dấu cách hàng nghìn.

## Chia Bước (§A6c)
- Mặc định KHÔNG chia Bước. Chỉ chia `**Bước N:** <tiêu đề việc của bước>` cho bài NÂNG CAO: **bài cuối cùng của đề kiểm tra** (thường là bài khó / tính thuận tiện phức tạp / toán điển hình nhiều tầng) và **bài ghi rõ "nâng cao"** trong đề cương. Bài ngắn (một – hai phép tính) dù đứng cuối thì không chia.

## Kiểm trước khi báo xong
- Thử đáp số bằng máy (§A12): mọi phép tính số thập phân / phân số / đổi đơn vị kiểm lại bằng `node -e` (in kết quả). Trắc nghiệm: đúng MỘT phương án đúng — không có / có hai ⇒ `**Chưa chắc:**` + Ghi chú.
- Cổng từng tệp (cwd `C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2`):
  `node scripts/kho/de-thi/dung-de-tu-soan.mjs "<tệp giải>" --lam-viec "C:\Users\WBPC\bk-kho-lam-viec\de-thi\_dot-1112\<NHOM>\<MA>" --khoi 5 --chi-kiem` ⇒ "✔ đạt cổng".
- Chạy thử ghi (ROLLBACK, không ghi thật): `node kho-rules/dai/lo/dot-1112-chi-de/ghi-loi-giai.mjs <NHOM> <MA>` ⇒ không có dòng `?` (dòng `?` = đề bị đổi chữ — sửa lại cho y nguyên tệp chỉ-đề). KHÔNG chạy với `--ghi`.

## Báo lại (ngắn)
Mỗi đề: mã · số câu · câu chia Bước · câu Chưa chắc / Ghi chú lỗi đề · cổng ✔ · chạy thử "ghi lời giải N câu · bỏ qua M".
