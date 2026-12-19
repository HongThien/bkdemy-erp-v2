# Trạm sách bài tập Hình 9 HK2 — gõ đề, vẽ hình đề, gắn câu sổ tay

Bạn phụ trách phần `<P>` (p1…p7). Thư mục `T = kho-rules/hinh/lo/k9-hk2-sach-bai-tap/`. Đọc trước: **`kho-rules/hinh/lo/k9-hk2-vao-kho-2/brief.md`** (luật gõ đề §1, luật vẽ hình §2, kiểm §3 — làm đúng theo), 12 dòng đầu + các hàm xuất của `kho-rules/hinh/lo/k9-hk2-vao-kho-2/may.mjs`, và xem một mẫu đã xong: 40 dòng đầu của `k9-hk2-vao-kho-2/de/p3.md` và `hinh/p3.mjs`.
Khác với brief cũ ở các điểm sau:

1. Tệp làm việc ở `T`: vào `T/tho/<P>.txt`; ra `T/de/<P>.md` và `T/hinh/<P>.mjs`. Trong `hinh/<P>.mjs` import từ `'../../k9-hk2-vao-kho-2/may.mjs'`. `##` lấy mã nhóm của bài ghi trong `#####`.
2. **Mỗi ý kết bằng nhãn câu sổ tay trong ngoặc nhọn**, sau dấu chấm: `a) Chứng minh $MAOB$ nội tiếp. {C1.1}`. Danh sách câu: `T/cau/<mô hình>.txt` (A…F; đọc mô hình của phần mình, cần thì tra mô hình khác — ý kiểu trực tâm nằm ở A).
   - `{C1.2}` = ý hỏi ĐÚNG điều câu đó chứng minh (có thể đổi tên điểm, đổi vai A/B, hay phát biểu tương đương một bước như "bốn điểm cùng thuộc đường tròn" ↔ "nội tiếp"; câu sổ tay có mấy kết luận thì ý hỏi một trong đó cũng tính). Nhiều câu: `{C1.1,C1.3}`.
   - `{~C1.4}` = không có sẵn trong sổ tay nhưng làm được ngay từ câu đó (một, hai bước nữa).
   - `{-}` = ngoài chuỗi. Phải đúng thật, không gán cho có: so cấu hình đề với ĐỀ của bài toán rồi mới so câu. Không chắc ⇒ `~` hoặc `-`.
3. Nguồn: rút gọn một dòng, có tên trường / phòng và năm học nếu tệp thô có (`Cuối HK2, THCS Trưng Vương 2025–2026` · `Đề cương giữa HK2, THCS Đa Tốn 2024–2025` · `Thi thử vào 10, THCS Cát Linh` · `Tuyển sinh 10 Hà Nội 2018–2019`). Nhiều nguồn ⇒ lấy một nguồn, ưu tiên đề thi và năm mới nhất. Không ghi số câu / số bài. Không có năm thì không bịa.
4. Đề sai khi thử số: sửa tối thiểu, ghi `> đã sửa: …`. Đề cho số thập phân kiểu lớp 9 "làm tròn…" giữ nguyên. Bài có ý không phải Hình (xe đạp…) thì bỏ ý đó.
5. Hai bài trong phần giống hệt nhau (cùng đề, cùng các ý) ⇒ giữ một, báo lại. Chỉ gần giống thì giữ cả hai.
6. **Việc thứ hai — gắn câu cho bài đã có đề chuẩn:** `T/tho/<P>-nhan.txt`. Ra `T/nhan/<P>.txt`, mỗi bài một dòng, đủ mọi ý: `t19764 a=B1.1 b=B1.2 c=~B2.7` (nhiều câu nối bằng dấu phẩy; ngoài chuỗi ghi `c=-`). Không sửa đề.

Kiểm: từ gốc repo `node kho-rules/hinh/lo/k9-hk2-sach-bai-tap/kiem.mjs <P> --bang <thư mục nháp>/st9-<P>` rồi mở từng `bang-*.png` xem bằng mắt, sửa tới khi sạch. Không git, không DB, không mạng, không đụng tệp ngoài ba tệp của mình. Máy không có Python, dùng node.
Báo cáo cuối thật ngắn: số bài, số ý, bài đã sửa khác đề thô (id + sửa gì), bài trùng đã bỏ, bài còn nghi ngờ.
