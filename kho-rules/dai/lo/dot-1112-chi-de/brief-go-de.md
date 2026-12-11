# Brief trạm GÕ ĐỀ — BƯỚC 1 "chỉ đưa đề bài vào Kho đề thi" (Thùy 11/12)

Luật: `spec-giai-bai.md` §C0 (bước 1) + §A7 (tách ý) + §A10 (khuôn tệp soạn) + §A11 (đọc đề từ ảnh). Brief này chỉ tóm phần cần cho trạm gõ.

## Việc
Gõ lại ĐỀ BÀI từng câu thành tệp soạn khuôn **chỉ-đề**. **KHÔNG giải, KHÔNG ghi đáp án, KHÔNG phân dạng, KHÔNG lời giải.** Không ghi DB, không chạy `ghi.mjs`.

## Khuôn tệp (mỗi đề một tệp `<MA>.soan.md`)
```
luat: chi-de-11-12
# ĐỀ | <tên đề>
nam: <năm đầu năm học, vd 2026>
bo_sach: <KNTT | Cánh Diều | CTST — đoán theo nội dung; không chắc ⇒ KNTT + ghi ở cuối tệp>
thoi_gian_phut: <số phút>          ← chỉ đề thi
kieu: de_cuong                     ← chỉ đề cương / phiếu / đề ôn

## PHẦN 1 | <tên phần như in> | <trac_nghiem | tu_luan | tra_loi_ngan>

### Câu 1 | kho=dai | loai=trac_nghiem
**Đề:** <nguyên văn>
A. …
B. …
C. …
D. …
**Hình:** <tệp>.png | nguon=goc        ← chỉ khi câu có hình
**Ghi chú:** …                          ← tuỳ chọn
**Chưa chắc:** …                        ← không đọc chắc

## GHI CHÚ CHO NGƯỜI DUYỆT
<câu bỏ + vì sao, bộ sách đoán, chỗ nghi; không có ⇒ Không>
```
- Dòng câu CHỈ có `nhãn | kho= | loai=` — không có `dap_an=`, `dang=`, `chac=`. Không có `**Phần 2. Trình bày**`.
- Nhãn giữ đúng cách đánh số bản in (`Câu 3`, `Bài 2a`); duy nhất trong tệp. Mỗi vùng in riêng (phần, dạng, chương) = một `## PHẦN`.
- `loai`: trắc nghiệm đủ 4 phương án ⇒ `trac_nghiem` (có 2–3 phương án ⇒ `tu_luan`, chép nguyên phương án vào đề + Ghi chú). **Đúng/Sai ("Đúng ghi Đ, sai ghi S") ⇒ `tu_luan`**, các ý a) b)… để trong `**Đề:**`, mỗi ý một dòng, ô trống viết `…`. Điền chỗ chấm, nối, tự luận ⇒ `tu_luan`. `tra_loi_ngan` chỉ khi đề in đúng phần "trả lời ngắn".
- **Tách ý (§A7)**: chỉ tách bài **"Tính / thực hiện phép tính / đặt tính rồi tính / tính bằng cách thuận tiện"** và **"Tìm $x$"** nhiều ý ⇒ mỗi ý một câu, nhãn `Bài 2a`, `Bài 2b`…, đề = lời dẫn + đúng ý đó (tự đủ nghĩa). Mọi bài khác (toán lời văn a) b), điền chỗ chấm a) b), Đúng/Sai, bài Hình nhiều ý) **giữ MỘT câu**, các ý để trong `**Đề:**` mỗi ý một dòng.
- `kho`: **Khối 5: mọi câu `dai`.** Khối 6, 7: số học / đại số / thống kê / xác suất ⇒ `dai`; câu HÌNH (điểm, đường thẳng, đoạn thẳng, góc, song song, tam giác, hình học trực quan, trục / tâm đối xứng, tam giác bằng nhau) ⇒ `hinh_hoc`. Câu Đại chỉ có hình minh hoạ (trục số, biểu đồ) ⇒ vẫn `dai` + hình.

## Chép đề
- Ảnh trang / tệp gốc là nguồn. **Gõ đúng như in**, không sửa đề; lỗi in hiển nhiên ⇒ gõ như in + `**Ghi chú:**`. Không đọc chắc ⇒ phóng to (crop ảnh ở độ phân giải cao hơn: `pdftoppm -r 300 -f <tr> -l <tr> -png -singlefile goc.pdf <ra>`), vẫn không chắc ⇒ `**Chưa chắc:**`.
- **Bỏ**: (M1)/(M2), điểm "(0,5 điểm)", ô họ tên, khung điểm, dòng chấm để làm bài, khung "Bài giải", hướng dẫn chấm / đáp án in kèm, **mọi vết viết tay / khoanh / tick của học sinh** (KHÔNG chép đáp án học sinh đã khoanh).
- LaTeX: mọi số, biểu thức, phép tính trong `$…$` (mỗi công thức một cặp `$` riêng); phân số `\dfrac{a}{b}`; hỗn số `$3\dfrac{5}{8}$`; chia `:`; số viết liền không dấu cách hàng nghìn (`$85200$`); thập phân dấu phẩy `$12,75$`; góc `\widehat{ABC}`, `\perp`, `\parallel`, `^\circ`; đơn vị có mũ `$cm^2$`, đơn vị thường để chữ ngoài công thức hoặc `$5\ m\ 6\ cm$`.
  **Dấu nhân: khối 5 dùng `\times`; khối 6 và 7 dùng dấu chấm `.` như SGK (KHÔNG `\times`, KHÔNG `\cdot`).**
  Không chữ tiếng Việt trong `$…$` (cần thì `\text{…}`). Không bảng Markdown, không emoji, không in nghiêng `*…*`, không `\(…\)`.
- Câu nhiều dòng: xuống dòng đơn trong `**Đề:**`. Không dòng trống trong đề (trừ trước phương án).
- Bảng số liệu / biểu đồ / hình vẽ ⇒ cắt ảnh thành hình của câu.

## Hình
- Cắt từ ảnh trang (python: `python -I -c "from PIL import Image; …"` crop rồi save) hoặc lấy ảnh nhúng của Word (`md/<đề>/media/…`) — chỉ ảnh THẬT của đề (hình vẽ, bảng, biểu đồ); bỏ ảnh là dòng chấm / khung làm bài.
- Lưu vào `img/` của THƯ MỤC LÀM VIỆC của đề, tên `<nhãn gọn>.png` (vd `c8.png`, `b4.png`), chỉ ASCII. Một câu tối đa MỘT hình (hình chung của bài nhiều ý gắn vào câu đầu tiên của bài và ghi chú cho các ý sau). Mở lại ảnh đã cắt xem đủ, không cắt mất nhãn / số đo, không dính chữ câu khác, không dính vết viết tay nếu tránh được.
- Dòng: `**Hình:** c8.png | nguon=goc`.

## Cổng (bắt buộc ✔ trước khi báo xong)
```
cd C:\Users\WBPC\Desktop\BKERP\bkdemy-erp-v2
node scripts/kho/de-thi/dung-de-tu-soan.mjs "<tệp soạn>" --lam-viec "<thư mục làm việc của đề>" --khoi <5|6|7> --chi-de --chi-kiem
```
Sửa tới khi "✔ đạt cổng". Viết tệp có LaTeX bằng công cụ Write/Edit (không heredoc, không `node -e`).

## Báo lại (ngắn)
Mỗi đề: mã · tên · số câu (TN / tự luận) · số hình · chỗ Chưa chắc / Ghi chú · cổng ✔. Không tóm tắt nội dung câu.

## Phụ lục lượt 2 (11/12 tối) — khối 3 và khối 9
- **Khối 3 (tiểu học):** như khối 5 — mọi câu `kho=dai`, dấu nhân `\times`, chia `:`. `--khoi 3` khi chạy cổng.
- **Khối 9:** dấu nhân `\cdot` (KHÔNG `\times`, KHÔNG dấu chấm làm dấu nhân). `kho`: đại số, căn thức, phương trình, hệ, bất phương trình, hàm số $y=ax^2$, bài toán lời văn / thực tế không hình ⇒ `dai`; **chu vi / diện tích hình tròn, độ dài cung, diện tích hình quạt / hình viên phân / hình vành khuyên** ⇒ `hgt`; các câu Hình khác (đường tròn, tiếp tuyến, góc ở tâm, góc nội tiếp, tứ giác nội tiếp, đường tròn ngoại tiếp / nội tiếp tam giác, tỉ số lượng giác, hệ thức cạnh – góc) ⇒ `hinh_hoc`. Bài Hình nhiều ý a) b) c) **giữ MỘT câu** (bước 1). `--khoi 9` khi chạy cổng.
- Ảnh chụp có vết khoanh đáp án của học sinh: KHÔNG chép, KHÔNG ghi đáp án đã khoanh.
- Máy này PIL hỏng: cắt hình bằng `pdftoppm -r 200 -f <tr> -l <tr> -x <x> -y <y> -W <w> -H <h> -png -singlefile goc.pdf img/<tên>` (toạ độ theo ảnh 200 dpi).
