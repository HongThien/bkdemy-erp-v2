# Brief — viết SỔ PHÂN DẠNG cho một chủ đề (mọi khối · Thùy chốt 07/12)

**Vì sao có sổ:** trước đây mỗi trạm phân dạng đọc nguyên văn bản đồ (mô tả + lý thuyết + ví dụ của mọi dạng, cả khối 300–550 KB). Tốn token mà trạm không đọc hết, mỗi trạm hiểu ranh giới một kiểu (K8 07/12: mức cao chỉ đúng 82%). Thùy: *bản đồ chỉ đọc trọn MỘT lần, tóm lại những gì CẦN để phân dạng*. Bạn là người đọc trọn lần đó. Từ nay phân dạng làm 2 bước: (1) trạm đọc mục A của MỌI sổ để chọn chủ đề; (2) trạm đọc trọn MỘT sổ (mục A–D) để chọn dạng — sổ thiếu dấu hiệu nào thì trạm xếp sai đúng chỗ đó. (K8 làm theo cách này: kiểm mù 80/80.)

Trong brief, `<k>` = số khối được giao (vd `6`), `<NCD>` = mã chủ đề được giao. Thư mục gốc: `C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/kho-rules/dai/so-phan-dang/k<k>/`.

## Đọc

1. `_nguon/<NCD>.md` — nguyên văn bản đồ của chủ đề được giao. **Đọc HẾT, từng dạng**, cả lý thuyết và ví dụ (tệp dài thì đọc nhiều đoạn).
2. `_cau-mau/<NCD>.md` (nếu có) — câu THẬT trong kho thuộc chủ đề này. `[NGƯỜI GÁN …]` là nhãn người (tin được); `[máy …]` CÓ THỂ SAI; `[máy vừa …]` kèm lý do trạm = chỗ hay lẫn; `[trống]` = kiểu bài chưa có dạng. Dùng để biết đề thật ra kiểu gì, chỗ nào hay lẫn, kiểu nào chưa có dạng.
3. Luật phân dạng chung: `C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/spec-giai-bai.md` mục `## A3. Phân dạng` — đặc biệt "dạng sau thắng", "một cách giải là đủ", câu chọn khẳng định đúng, câu Đúng/Sai.
4. Mẫu một sổ đã duyệt (xem KHUÔN và độ chi tiết, KHÔNG chép nội dung): `C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/kho-rules/dai/so-phan-dang/k8/NCD00155.md`.
5. Tên + mã mọi dạng của các chủ đề khác CÙNG khối: `grep "^### NDB" _nguon/*.md` — để viết mục A ("không thuộc ⇒ chủ đề nào") và các dòng "Khác" sang chủ đề khác. Cần thì đọc thêm dòng `Mô tả` của vài dạng chủ đề khác ở chỗ giáp ranh, không đọc hết chủ đề khác.

## Viết `<NCD>.md` (cùng thư mục `k<k>/`, KHÔNG đặt trong `_nguon`) — đúng khuôn này

```markdown
# Sổ phân dạng K<k> — <tên chủ đề> (<NCD>)
> Vân tay bản đồ: <lấy trong van-tay.json> · viết <dd/mm> · trạm phân dạng đọc sổ này THAY bản đồ

## A. Nhận biết chủ đề  (bước 1 — gán chủ đề — chỉ đọc mục này của mọi sổ)
- Thuộc khi: <đề cho gì / hỏi gì / lời giải dùng gì — ≤ 3 dòng>
- Không thuộc: <kiểu dễ nhầm> ⇒ <NCD khác> (`NDB…` nếu biết)   (mỗi dòng một kiểu)

## B. Dạng
### <Chuyên đề> › <Nhóm>
- **NDBxxxxx** · <tên dạng>
  - Nhận: <đề cho gì · hỏi gì · cách giải quyết định — 1–2 dòng>
  - Khác: <NDByyyyy> khi <…>   (chỉ khi có dạng dễ lẫn; được nhiều dòng)
  - Mẫu: <một đề ngắn tiêu biểu, ≤ 1 dòng, KHÔNG lời giải>
  - ⚠ Bản đồ thiếu <…> — tối đa `vua`   (chỉ khi `_nguon` ghi ⚠)

## C. Ranh giới ĐỀ XUẤT — chờ Thùy chốt
| # | Kiểu câu | Đang lẫn giữa | Đề xuất luật | Vì sao | Câu làm chứng |

## D. Kiểu bài thật CHƯA có dạng
| Tên nên có | Dấu hiệu | Câu làm chứng | Dạng gần nhất hiện có |
```

## Luật viết

- **Đủ mọi dạng** của chủ đề, đúng mã, đúng thứ tự bản đồ (thứ tự quyết "dạng sau thắng"). Không bịa mã, không thêm dạng vào mục B.
- **Gọn:** mỗi dạng ≤ ~350 ký tự cho Nhận + Khác + Mẫu. Cả sổ thường 20–45% dung lượng `_nguon`. Không chép lý thuyết / công thức / lời giải — chỉ giữ cái giúp PHÂN BIỆT dạng.
- **Giữ nguyên mọi "Lưu ý" / ranh giới Thùy đã ghi trong mô tả** (viết lại gọn, không bỏ). Mô tả mâu thuẫn ví dụ ⇒ theo mô tả, ghi vào mục C.
- Dấu hiệu đọc được từ ĐỀ (và lời giải nếu cần), theo KIỂU BÀI, không theo từ khoá bề mặt.
- Hai dạng chồng nhau mà bản đồ không nói rõ ⇒ ở mục B ghi luật bạn ĐỀ XUẤT kèm "(đề xuất, mục C #n)"; mục C nêu đủ để Thùy chốt một lần. **Tự quyết MỘT luật cụ thể**, không đưa nhiều phương án. Mục D chỉ ghi kiểu có câu làm chứng thật trong `_cau-mau`.
- **Mỗi chủ đề phải có mã NCD đích** ở mọi dòng "Không thuộc" / "Khác" sang chủ đề khác (trạm bước 2 cần mã đó để trả câu về đúng chỗ).

## Luật chung đã chốt (K8, 07/12) — áp cho mọi khối, đừng đề xuất ngược lại

1. **Chủ đề / dạng theo CÁCH GIẢI** (khâu quyết định của lời giải), không theo chữ trong đề ("tìm x" hay "giải phương trình", "tính" hay "rút gọn"). Một kiểu bài đi qua nhiều chủ đề (vd "tìm x" ở số học, đa thức, phương trình) ⇒ mục A của mỗi sổ nêu rõ CÁCH GIẢI nào thuộc chủ đề nào.
2. **Phương pháp tạo ra kết quả chính ĐẦU TIÊN quyết dạng**; bước sau chỉ làm gọn thêm (vd phân tích tiếp ngoặc còn lại bằng một hằng đẳng thức hiển nhiên) không đổi dạng.
3. **Một cách giải hợp lệ là đủ**: câu thay số tính thẳng được, nhưng biểu thức là một hằng đẳng thức đã khai triển ⇒ vào dạng "tính nhanh bằng hằng đẳng thức" (dạng sau).
4. **Mô tả thắng ví dụ**; ví dụ lệch mô tả ⇒ ghi mục C.
5. **Lệnh là TÊN KỸ NĂNG** thì lệnh quyết khi hai chủ đề cùng làm được: "phân tích thành nhân tử" ⇒ chủ đề Phân tích nhân tử, kể cả khi chỉ dùng một hằng đẳng thức; "viết dưới dạng tích / bình phương" ⇒ chủ đề Hằng đẳng thức. Áp tương tự cho các cặp kỹ năng khác của khối bạn (nêu ra ở mục C nếu có).
6. **Bài nhiều ý có ý rút gọn / biến đổi chính** ⇒ dạng của khâu chính (dạng "bài tổng hợp" nếu bản đồ có); chỉ hạ `vua` khi các ý rải ≥ 2 dạng khác hẳn.
7. **Câu Đúng/Sai nhiều mệnh đề** ⇒ chỉ gán chủ đề, không gán dạng.
8. **Không áp "dạng sau thắng" xuyên chủ đề** — giữa hai chủ đề thì quyết bằng mục A (cách giải).

## Trả lời cuối (ngắn)

Mỗi sổ: số dạng đã viết / tổng dạng · dung lượng sổ so với `_nguon` · số mục C, số mục D · chỗ bản đồ tự mâu thuẫn (nếu có) · chỗ giáp ranh với chủ đề khác mà bạn thấy dễ hai sổ viết ngược nhau.
Không sửa tệp nào khác, không xoá gì (kể cả nháp), không ghi DB, không dùng git.
