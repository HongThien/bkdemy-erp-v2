# ĐẦU RIÊNG — Toán 12 CUỐI KÌ I · bộ "Đề ôn tập HK1 Toán 12" của Noctorium (10 đề, nhập 02/12)

**Nguồn:** file Word của Noctorium (đề HS + bản GV có đáp án tô vàng + lời giải chi tiết). Đã bóc bằng MathType → LaTeX (công cụ `scripts/kho/mathtype-thu/doc-docx.mjs`).
Thùy giao làm 02/12: (1) nhập đề 04 và 08 (cả đề); (2) nhập PHẦN IV Tự luận của 8 đề còn lại (01 02 03 05 06 07 09 10) — phần I–III của 8 đề này ĐÃ có trong kho (đề gốc của trường/sở), KHÔNG soạn lại.

## Thư mục làm việc (mỗi đề)
`C:\Users\WBPC\bk-kho-lam-viec\de-thi\noctorium-hk1-toan12\NO<nn>\` (nn = 01…10) gồm:
- `hs.txt` = bản đề HS (LaTeX, không có đáp án) · `gv.txt` = bản GV: đề + đáp án (ô tô vàng `[[nen:yellow]]`/gạch chân `[[u]]`) + lời giải của tác giả.
  Ký hiệu: `[[img:imageN.png]]` = hình ở `img\imageN.png` (đồ thị, bảng biến thiên, hình không gian, bảng số liệu dạng ảnh). Công thức đã là `$…$`.
- `img\` = ảnh trích từ file GV. Mỗi hình dùng ở đề: copy/đổi tên theo quy ước `de_P<phần>C<câu>.png` (giống đề B052) và khai `**Hình:** <tệp> | nguon=goc`. **MỞ ẢNH KIỂM từng hình** (đúng câu, đủ nét).
  Hình nằm trong lời giải của tác giả (bảng biến thiên của lời giải…) KHÔNG dùng làm hình đề; muốn đưa vào lời giải thì `**Hình giải:**`.
- `tam\` = nơi để script thử máy.

## Luật riêng của lô này
1. **Lời giải của tác giả chỉ là NHÂN CHỨNG, không được chép.** Tự giải lại, tự viết `Phần 1. Hướng dẫn` + `Phần 2. Trình bày` theo luật Khối 12 (card 3–6 bước…). Đáp án tác giả CÓ THỂ SAI (đã thấy: đề 10 câu 4 tô A trong khi tự tính ra (30;40); đề 07 TLN câu 4 đáp số 2° sai; đề 06 TLN câu 5 ghi 0,33 trong khi phép tính ra 0,53) ⇒ ĐÁP SỐ DO BẠN TỰ GIẢI + THỬ MÁY QUYẾT ĐỊNH; lệch tác giả ⇒ ghi `**Chưa chắc:** tác giả đáp … , tự tính …` và nêu ở báo cáo cuối.
2. Phần I–III đề 04/08: khuôn Bộ 3 phần (12 TN · 4 Đ/S · 6 TLN) + `## PHẦN 4 | Tự luận | tu_luan` nếu đề có. Nhãn câu giữ đúng cách đánh số bản in (mỗi phần đánh lại từ "Câu 1").
3. **Đề 04, 08**: tên đề `# ĐỀ | Đề ôn tập cuối học kì 1 Toán 12 năm 2025–2026 — Noctorium (Đề số 04, Mã đề 0104)` (08 ⇒ `Đề số 08, Mã đề 0108`; xem dòng "MÃ ĐỀ" trong hs.txt), `nam: 2025`, `bo_sach: KNTT`, `thoi_gian_phut: 90`.
4. **8 tệp chỉ có tự luận** (NO01 NO02 NO03 NO05 NO06 NO07 NO09 NO10): tên đề `# ĐỀ | Đề ôn tập cuối học kì 1 Toán 12 năm 2025–2026 — Noctorium (Đề số 01, Mã đề 0101) — phần Tự luận`; chỉ MỘT phần `## PHẦN 1 | Tự luận | tu_luan` gồm các câu của "PHẦN IV. Tự luận" trong gv.txt, nhãn `Câu 1…`. Không soạn phần I–III.
5. **Phân dạng:** K12 chưa có bản đồ dạng chạy (xem B052: câu K12 ghi không có `dang=`/`chac=`) ⇒ KHÔNG gán `dang`; bỏ hai trường đó như tệp B052. Vẫn phải chọn `kho=` (dai/hgt) đúng mục "Phân kho" Khối 12. Hình không gian thuần ⇒ ghi `kho=hgt` + Ghi chú như luật.
6. Tự luận có đáp số gọn ⇒ `dap_an=` điền; chứng minh / nhiều ý ⇒ theo §A7 (chỉ tách ý khi độc lập).
7. Trích dẫn khoảng làm tròn: theo đề; thập phân dùng DẤU PHẨY; dấu nhân `\cdot`.
8. Đề có chữ "hình vẽ bên" mà ảnh không đủ để đọc dữ kiện ⇒ `**Chưa chắc:** cần hình`, `dap_an=—`, không đoán.

## Cổng
`node scripts/kho/de-thi/dung-de-tu-soan.mjs kho-rules/dai/lo/k12-de/noctorium/NO<nn>.soan.md --lam-viec "C:/Users/WBPC/bk-kho-lam-viec/de-thi/noctorium-hk1-toan12/NO<nn>" --khoi 12 --chi-kiem` — sửa tới "✔ đạt cổng". Tệp soạn đặt ở `kho-rules/dai/lo/k12-de/noctorium/NO<nn>.soan.md`.
