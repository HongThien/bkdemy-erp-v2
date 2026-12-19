# Xếp câu đề cương Đại 9 học kì 2 vào dạng
Repo: C:/Users/Admin/Desktop/BKERP/bkdemy-erp-v2. CHỈ ĐỌC repo, không đụng DB, không sửa tệp nào ngoài tệp ra của mình. Đọc bằng mắt từng câu, không viết script đoán dạng theo từ khoá. Không gọi trạm con.

Đọc trọn mục A, B, C, D các sổ phân dạng được giao (`kho-rules/dai/so-phan-dang/k9/<NCD>.md`), rồi đọc từng câu trong tệp vào.

**Khác luật sổ ở một chỗ:** đề cương là bài nhiều ý, nên ghi MỌI dạng mà các ý hỏi tới (kể cả ý dẫn như vẽ đồ thị, chứng minh luôn có hai nghiệm, giải với $m$ cụ thể). Dạng đứng đầu là dạng trọng tâm theo luật sổ (thường ý cuối). Không lặp mã.

Bản đồ đang được đề nghị thêm một số dạng MỚI (mã M…). Ý nào thuộc kiểu M thì ghi mã M, KHÔNG gán ép vào dạng cũ gần giống:
- M01 tính giá trị biểu thức KHÔNG đối xứng của hai nghiệm, phương trình không tham số (như $x_1^2+3x_2$: thay $x_1^2$ theo $x_1$)
- M02 tìm $m$ để biểu thức của hai nghiệm (hoặc hai hoành độ giao điểm) lớn nhất, nhỏ nhất
- M03 phương trình chứa $m$ có $\Delta$ là bình phương: tính được hai nghiệm theo $m$ rồi mới xét điều kiện
- M04 tìm $m$ (nguyên) để nghiệm nguyên
- M05 hai nghiệm so với một số khác 0, hoặc so giá trị tuyệt đối ($x_1<1<x_2$, $|x_1|>|x_2|$)
- M06 hai nghiệm là độ dài hai cạnh tam giác, hình chữ nhật
- M07 parabol và đường thẳng: diện tích tam giác, khoảng cách, độ dài $AB$
- M11 chuyển động đổi vận tốc giữa đường, có thể có nghỉ
- M12 đã biết cả hai vận tốc hoặc cả hai năng suất, phương trình lập ra là bậc nhất
- M21 đường đi ngắn nhất, nhanh nhất, nối dây rẻ nhất
- M22 gấp, gò tấm tôn/bạt thành hộp, máng, lều (không phải cắt bốn góc)
- M23 hình chữ nhật nằm trong tam giác, diện tích lớn nhất
- M24 hình chữ nhật nằm trong nửa hình tròn / có đường chéo, bán kính cố định
- M25 cửa sổ vòm, hình chữ nhật ghép hoặc nằm trong cả hình tròn
- M26 hình chữ nhật có lề hoặc lối đi quanh, tối ưu diện tích
- M27 TĂNG giá, tìm doanh thu lớn nhất (giảm giá là NDB01203)
- M28 có giá vốn, tìm LỢI NHUẬN lớn nhất
- M29 hình trụ tốn ít vật liệu nhất
- M31 biết số liệu và tỉ lệ của một nhóm, tìm tổng số (cỡ mẫu)
- M32 chọn ngẫu nhiên một người/vật từ bảng hoặc biểu đồ thống kê, tính xác suất
- M33 phép thử từ ba hành động trở lên
- M34 biết xác suất, tìm số vật trong hộp
Ý không thuộc cả dạng cũ lẫn M: để ngoài `dang`, tả ngắn ở `ghi` bắt đầu bằng "THIẾU: " (ví dụ "THIẾU: cực trị ba biến"). Không chắc thì ghi "PHÂN VÂN: …". Ý thuộc học kì 1 (hệ phương trình, rút gọn căn…) ghi "HK1: …".

Tệp ra: mỗi dòng một câu, đúng thứ tự tệp vào, đủ mọi câu:
`dc04.5 | NDB03697 NDB03688 M02 | ghi (có thể trống)`
Dùng công cụ Write (ghi từng đợt cũng được). Xong thì đọc lại 15 câu rải đều từ tệp vào, đối chiếu với sổ, sửa nếu sai. Báo lại ≤12 dòng: số câu đã xếp, số câu THIẾU (gom theo kiểu), số PHÂN VÂN, chỗ sổ không rõ, và số câu sửa khi đọc lại.
