# Trạm LẬP DANH SÁCH ĐỀ trong tuyển tập (không gõ, không ghi DB, không commit)
Tuyển tập PDF gồm nhiều đề ghép lại, chen ma trận, bảng đặc tả, hướng dẫn chấm. Việc: liệt kê MỌI đề có trong trang được giao, đúng trang đề.
1. `bang.json` cùng thư mục là bản cắt TỰ ĐỘNG, có sai: gộp nhầm, sót đề nằm sau ma trận, nhận nhầm trang đáp án là đề (đầu trang toàn dòng lời giải), đề bắt đầu giữa trang. Dùng làm gợi ý, không tin.
2. Đọc lớp chữ: `pdftotext -enc UTF-8 -layout -f <a> -l <b> <pdf> -`. Viết script nhỏ trong scratchpad in 6–8 dòng đầu + dòng có "Câu 1/Bài 1/ĐỀ/HẾT" từng trang cho nhanh; chỗ nào lớp chữ hỏng hoặc không rõ thì `pdftoppm -r 60 -png` trang đó ra xem.
3. Mỗi đề một dòng JSON trong tệp ra (mảng): 
   {"ma":"<số tuyển tập>-<2 chữ số theo thứ tự trang>","k":"7|8","ki":"gk2|ck2|hsg|de_cuong","trang":[a,b],"truong":"THCS …, quận/huyện, tỉnh (đúng như in; không in thì null)","nam":"2023-2024|…|null","de_so":"đề 1 / mã đề 101 / null","bo_sach":"kntt|canh_dieu|ctst|khong_ro","noi_dung":"các mảng kiến thức chính, ≤12 từ","so_cau":"ước lượng số câu lớn","bo":null | "<lý do loại>","ghi":"…"}
   `trang` CHỈ gồm trang có đề bài (không ma trận, không đáp án). Đề bắt đầu / kết thúc giữa trang có lẫn đáp án ⇒ vẫn lấy trang đó, nêu ở `ghi`.
4. Điền `bo` (loại) khi:
   - Cùng một đề in hai lần, kể cả ở tuyển tập khác trong nhóm ⇒ "trùng <mã giữ lại>".
   - Mã đề ĐẢO CÂU (cùng câu, chỉ đảo thứ tự / đảo đáp án) ⇒ giữ mã đầu, các mã sau "đảo câu của <mã>". Đề 1 / đề 2 khác SỐ hoặc khác câu ⇒ giữ cả hai.
   - Chỉ có đáp án, không có đề bài ⇒ "chỉ có đáp án".
   - Lớp 7: năm 2022–2023 trở về trước ⇒ "năm cũ".
   - Lớp 7 KHÔNG khớp chương trình Kết nối tri thức học kì 2 ⇒ "không khớp KNTT". KNTT lớp 7 học kì 2 gồm: tỉ lệ thức, dãy tỉ số bằng nhau, đại lượng tỉ lệ thuận / nghịch · biểu thức đại số, đa thức một biến · biến cố, xác suất của biến cố · quan hệ góc – cạnh, đường vuông góc – đường xiên, bất đẳng thức tam giác, trung tuyến / phân giác / trung trực / đường cao · hình hộp chữ nhật, lập phương, lăng trụ đứng. Dấu hiệu không khớp: in chữ "Cánh Diều" / "Chân trời"; đề giữa kì 2 có phần thu thập dữ liệu, biểu đồ, tần số; xác suất kiểu "trò chơi gieo xúc xắc" ở giữa kì đi cùng thống kê; các trường hợp bằng nhau của tam giác, tam giác cân là trọng tâm mà không có tỉ lệ thức / đại lượng tỉ lệ / đa thức. Một câu chứng minh tam giác bằng nhau trong bài Hình tổng hợp là bình thường, không phải dấu hiệu loại.
   - Lớp 8: KHÔNG loại theo bộ sách, chỉ điền `bo_sach`.
   Không chắc ⇒ để `bo: null` và nêu ở `ghi`.
5. Tự soát: đếm số dòng "ĐỀ KIỂM TRA / KHẢO SÁT / ĐỀ SỐ" trong lớp chữ khớp số đề; mỗi đề trang đầu phải có Câu 1 / Bài 1, trang cuối là chỗ hết đề.
6. Báo lại ngắn: mỗi tuyển tập bao nhiêu đề, giữ bao nhiêu, loại bao nhiêu theo lý do, chỗ chưa chắc. Không giao lại agent khác. Tệp tạm để ở scratchpad.
