# Chọn câu cho SÁCH BÀI TẬP ĐẠI SỐ 9 HỌC KÌ 2
Repo: C:/Users/Admin/Desktop/BKERP/bkdemy-erp-v2 (mọi lệnh chạy từ gốc repo). CHỈ ĐỌC repo và DB; chỉ được tạo đúng các tệp ra ghi dưới đây, trong `kho-rules/dai/lo/k9-hk2-sach-bai-tap/`. Không git, không gọi trạm con, không in nội dung .env. Tệp tạm đặt trong thư mục nháp hệ thống, xong thì xoá.

Đọc MỌI câu trong tệp ứng viên được giao (`ung-vien-<phần>.txt`, đọc từng khúc), bằng mắt, không viết script đoán. Mỗi câu ghi: mã, dạng của từng ý trong [ ], đề nào hỏi, link ảnh (nếu có), đề, phương án. Câu đã được xếp sẵn vào dạng học sau cùng của nó.

## Chọn
- Mỗi DẠNG 4–12 câu; mỗi NHÓM khoảng 30 câu nếu đủ câu (một buổi cần 10–15 câu trên lớp và 10–15 câu về nhà). Nhóm chỉ có một dạng thì dạng đó được tới 25 câu. Dạng ít câu thì lấy hết câu dùng được.
- Xếp trong dạng: trắc nghiệm, trả lời ngắn trước; rồi dễ trước khó sau. Sách cho lớp giỏi trước nên lấy đủ cả câu khó.
- Câu cùng khuôn chỉ khác số: KHÔNG quá hai câu trong một dạng. Hai câu gần như trùng nguyên văn thì chỉ lấy một. Ưu tiên câu có trong nhiều đề, đề thi hơn đề cương.
- Câu cần hình vẽ, biểu đồ: vẫn lấy nếu hay, nhưng ưu tiên câu đủ dữ kiện bằng chữ. Phải mở ảnh ra xem (tải bằng curl về thư mục nháp rồi dùng công cụ Read), không đoán số liệu.
- BỎ, ghi lý do: đề sai hoặc mâu thuẫn (số liệu không cộng ra đúng, đáp số lẻ vô lí, không có phương án đúng), thiếu dữ kiện, câu không thuộc phần này, nội dung ngoài học kì 2.
- Cuối phần có mục TỔNG HỢP 4–10 câu: câu kéo qua nhiều dạng hoặc câu khó cuối đề. Câu đã ở đó thì không để ở dạng nữa.

## Với MỖI câu được chọn
1. Tự giải tới đáp số, ghi ngắn vào `dap_an` (bài nhiều ý: "a) …; b) …"). Bài chứng minh ghi "CM". Không ghi lời giải.
2. Viết phép thử bằng máy ĐỘC LẬP với cách giải tay: giải số phương trình lấy từ ĐỀ, thay ngược vào đề, quét tham số, liệt kê hết kết quả của phép thử, quét lưới tìm cực trị, cộng bảng số liệu… rồi so với đáp số. Không được chỉ so đáp số với chính nó. Câu thử không khớp thì tìm nguyên nhân: giải sai thì sửa, đề sai thì bỏ câu.
3. Soát chữ của đề. Sửa lỗi gõ, chữ ngoài công thức (chữ số của biến phải nằm trong $…$), điểm "(1,5 điểm)", "Câu 3.", câu dẫn thừa, "như hình vẽ" khi không cần hình. Không đổi số liệu, không đổi ý hỏi. Các ý viết mỗi ý một dòng, bắt đầu "a) ", "b) "… Ý không thuộc học kì 2 hoặc không thuộc Đại trong một bài nhiều ý thì cắt đi và đánh lại chữ ý.
   Bảng số liệu viết kiểu `| ô | ô |` mỗi hàng một dòng (không cần hàng gạch), công thức trong ô đặt trong $…$. Câu có bảng bằng \begin{array} thì viết lại thành kiểu này. Số thập phân dùng dấu phẩy, trong công thức viết 2{,}5.
4. Biểu đồ: thay ảnh bằng hình vẽ code. Trong đề đặt một dòng riêng `[[BD]]` đúng chỗ, và ghi hình vào `ve-<tên>.mjs`.

## Tệp ra (tên `<T>` được giao)
- `chon-<T>.json`: `{"chon":{"1.1.1":["2450","dc10.30",…],…},"tong":{"1":["…"]},"de":{"<mã>":"đề viết lại trọn vẹn (chỉ câu có sửa)"},"lua_chon":{"<mã>":["…","…","…","…"]},"dap_an":{"<mã>":"…"},"bo":{"<mã>":"lý do"},"doi_dang":{"<mã>":["1.7.3"]},"ghi":["điều cần báo"]}`. Mã viết như trong tệp ứng viên (phần sau @). `lua_chon` chỉ ghi khi có sửa. `doi_dang` chỉ ghi khi dạng xếp sẵn rõ ràng sai (ghi đủ các dạng của mọi ý).
- `thu-<T>.mjs`: chạy `node …/thu-<T>.mjs` in số câu đạt / tổng số câu chọn và danh sách câu hỏng. Mọi câu có đáp số phải có phép thử; câu chỉ vẽ hoặc chứng minh thì thử bằng số được chừng nào hay chừng ấy, không thử được thì liệt kê riêng.
- `ve-<T>.mjs`: `export const VE = { '<mã>': '<svg…>' , … }`. Biểu đồ dùng `cot`, `duong`, `quat` từ `./ve.mjs` (mẫu gọi: cuối tệp `../k9-hk2-so-tay/bieu-do.mjs`); ghép nhóm dùng `lien: 1`. Hình khác tự viết SVG: viewBox rộng 360–560, chữ 'Times New Roman' 15–16, nét #33404d, không chữ đè nét, trong SVG không dùng dấu $. Không có hình thì không cần tệp.
JSON phải ghi bằng công cụ Write (không heredoc, kẻo mất dấu \\), xong chạy thử `JSON.parse`. Câu dài nhiều thì ghi nhiều đợt: được tách `de` sang `de-<T>.json` (cùng kiểu mã → đề).

Chuyên đề Viète: không dùng chữ S, P cho tổng và tích hai nghiệm.

Xong, tự đọc lại 20 câu rải đều trong tệp ra như người học. Báo lại ≤15 dòng: số câu từng nhóm, số câu bỏ vì đề sai (kèm mã), dạng nào dưới 3 câu, kết quả tệp thử, chỗ chưa chắc.
