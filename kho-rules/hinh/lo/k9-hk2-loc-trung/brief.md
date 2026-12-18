# Lọc trùng bài Hình 9 học kì 2 — việc của trạm

Đọc TRỌN tệp `vao/<trạm>.md` được giao (tệp dài thì đọc nhiều lượt, không bỏ đoạn nào). Gom những bài là CÙNG MỘT BÀI. Không sửa tệp nào khác, không đụng DB, không chạy git.

Hai mức, xét sau khi ĐỔI TÊN ĐIỂM cho khớp nhau (△ABC đường cao AD ≡ △MNE đường cao MA; đổi vai hai bên đối xứng B ↔ C, hai tiếp điểm, hai đầu đường kính cũng là đổi tên):

- **T (trùng):** cùng giả thiết và MỌI ý hỏi cùng một điều. Chấp nhận khác: lời văn, tên điểm, thứ tự ý, cách nói ("bốn điểm cùng thuộc đường tròn" = "tứ giác nội tiếp"), điều kiện phụ không đổi bài (AB < AC, "cố định", "bất kì").
- **G (gần trùng):** cùng giả thiết gốc, có chung ý KHÓ (ý cuối, hoặc ý không phải thủ tục) nhưng thêm / bớt / đổi một vài ý khác. Điểm dựng thêm ngay trong một ý không làm đổi giả thiết gốc.

KHÔNG gom: chỉ chung giả thiết và ý a thủ tục (bốn điểm cùng đường tròn) mà các ý sau khác nhau · giả thiết khác (nửa đường tròn với tam giác nhọn, có / không có đường tròn ngoại tiếp cho trước nếu ý sau cần nó) · cùng kĩ thuật nhưng khác điều phải chứng minh · khác số liệu trong bài tính toán / thực tế. **Không chắc ⇒ không gom, ghi vào `nghi`.**

Cẩn thận: nhiều cặp trùng chỉ đổi tên điểm nên nhìn qua tưởng khác — với mỗi bài hãy tự hỏi "cấu hình gì + ý cuối hỏi gì", rồi so với mọi bài cùng cấu hình. Bài Phần II (mã `d…`) chỉ cần so với bài Phần I, không cần so `d` với `d`.

Ghi `ra/<trạm>.json` (UTF-8):
{"nhom":[{"ids":["g42","k193"],"muc":"T","doi_ten":"cùng tên điểm","ly_do":"△ABC, BE, hình chiếu H K của E; ý c: H, I, K thẳng hàng","khac":""}],
 "nghi":[{"ids":["…","…"],"ly_do":"…"}]}

- Một bài nằm trong tối đa MỘT nhóm. Nhóm có cả T lẫn G ⇒ `muc":"G"` và thêm `"trung":[["id1","id2"],…]` liệt kê các cụm trùng hẳn bên trong.
- `khac`: với nhóm G ghi rõ bài nào có thêm / khác ý gì.
- Đọc xong, rà lượt hai: đi lại từng bài chưa vào nhóm nào, tìm bạn của nó lần nữa.

Trả lời cuối: số nhóm T, số nhóm G, số bài chưa vào nhóm, chỗ phân vân. Không chép lại danh sách.
