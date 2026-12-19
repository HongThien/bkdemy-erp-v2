# Chép bài Hình 8 học kì 2 từ ảnh đề — việc của trạm

Mở từng ảnh trang được giao bằng Read (nhiều ảnh trong một lượt được), chép MỌI bài Hình phẳng tự luận trong ĐỀ ra một tệp markdown. Chỉ ghi đúng một tệp ra của mình. Không đụng DB, không chạy git, không sửa tệp khác.

**Chép:** mọi bài tự luận về tam giác, tứ giác có ý chứng minh, hoặc tính độ dài / góc / tỉ số / diện tích trên một hình có tên điểm. Cả câu "Thalès, phân giác, đường trung bình, Pythagore, đồng dạng". Bài nâng cao (đánh dấu *) cũng chép.
**Không chép, chỉ đếm ở cuối tệp:** trắc nghiệm · đúng / sai · trả lời ngắn một dòng · hình chóp, hình khối · bài thực tế (đo cây, bóng nắng, sông, thang) · Đại số.
**Bỏ qua:** trang đáp án, hướng dẫn chấm, lời giải (bài trong đó là bài đã chép ở trang đề). Chỉ khi đề không có ở trang nào khác mới chép từ phần giải, ghi rõ ở GHI.

**Luật chép — đúng nguyên đề:**
- Giữ nguyên tên điểm, số liệu, thứ tự ý. Không tự sửa đề, kể cả khi thấy sai: chép như in rồi ghi nghi ngờ ở GHI. Không giải.
- Chữ / số không đọc chắc ⇒ ghi `[?]`, không đoán. Trang mờ thì mở lại một lần nữa trước khi ghi `[?]`.
- Công thức viết LaTeX trong `$…$`: `$\triangle ABC\backsim\triangle HBA$`, `$\widehat{ABC}$`, `$AB\cdot AC$`, `$AB^2$`, `$\dfrac{AB}{AC}$`, `$\perp$`, `$\parallel$`, `$90^\circ$`.
- Bài bị cắt sang trang không có trong danh sách ⇒ mở thêm ảnh trang liền trước / liền sau (cùng thư mục, đủ mọi trang).
- Giả thiết in xen giữa các ý ("Gọi K là…") thì để nguyên trong ý đó.

**Khuôn mỗi bài** (một dòng trống giữa các bài; mỗi ý một dòng, bắt đầu `a) `, `b) `…; bài không chia ý ⇒ một dòng `a) `):

```
### c18 | trang 1 | Bài 4
DE: THCS Lương Thế Vinh, 2025-2026
GT: Cho tam giác $ABC$ vuông tại $A$…
a) Chứng minh …
b) …
GHI: (bỏ dòng này nếu không có gì; ghi "có hình in sẵn", "nâng cao", "đề in nghi sai: …")
```
- Dòng `DE:` chỉ cần khi một tệp chứa NHIỀU đề (mã t01, t02, t03, hoặc đề cương có đề minh hoạ): ghi trường / phòng + tỉnh + năm học in trên đầu đề đó. Tệp một đề thì bỏ dòng này.
- Trong một tệp, bài chép lại y nguyên ở nhiều mã đề ⇒ chép một lần.

Cuối tệp thêm:
```
## TONG
c18: 1 bài chép · 0 thực tế · 0 chóp
```
một dòng cho MỖI mã được giao, kể cả mã không có bài nào (ghi lí do). Tệp t01, t02, t03: thêm danh sách tên từng đề đã gặp.

Xong, tự rà: đếm lại số `###`, mở lại ảnh của 3 bài bất kì so từng chữ. Trả lời cuối: số bài chép, số chỗ `[?]`, bài nghi đề in sai. Không chép lại nội dung.
