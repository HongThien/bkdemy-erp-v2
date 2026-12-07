# Brief — viết SỔ PHÂN DẠNG cho một chủ đề (Thùy chốt 07/12)

**Vì sao có sổ:** trước đây mỗi trạm phân dạng đọc nguyên văn bản đồ (mô tả + lý thuyết + ví dụ của mọi dạng — K8 là 303 KB). Tốn token mà trạm không đọc hết, xếp lệch nhau. Thùy: *bản đồ chỉ đọc trọn MỘT lần, tóm lại những gì CẦN để phân dạng*. Bạn là người đọc trọn lần đó. Từ nay trạm phân dạng chỉ đọc sổ bạn viết — sổ thiếu dấu hiệu nào thì trạm sẽ xếp sai đúng chỗ đó.

## Đọc (thư mục `C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/kho-rules/dai/so-phan-dang/k8/`)

1. `_nguon/<NCD>.md` — nguyên văn bản đồ của chủ đề được giao. **Đọc HẾT, từng dạng**, cả lý thuyết và ví dụ.
2. `_cau-mau/<NCD>.md` (nếu có) — câu đề thi / đề cương cuối kì I THẬT đã rơi vào chủ đề này ở lượt trước. Nhãn `[máy …]` CÓ THỂ SAI; `[NGƯỜI GÁN …]` là nhãn người. Dùng để biết đề thật ra kiểu gì, chỗ nào hay lẫn, kiểu nào chưa có dạng. `_cau-mau/_trong.md` = câu trạm cũ để trống (xem câu nào thuộc chủ đề bạn).
3. Luật phân dạng chung: `C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/spec-giai-bai.md` dòng 48–63 (§A3) — đặc biệt "dạng sau thắng", "một cách giải là đủ", câu chọn khẳng định đúng.
4. Tên + mã mọi dạng của các chủ đề khác: `grep "^### NDB" _nguon/*.md` (chỉ để viết ranh giới sang chủ đề khác — KHÔNG đọc nội dung chủ đề khác).

## Viết `<NCD>.md` (cùng thư mục `k8/`, KHÔNG đặt trong `_nguon`) — đúng khuôn này

```markdown
# Sổ phân dạng K8 — <tên chủ đề> (<NCD>)
> Vân tay bản đồ: <lấy trong van-tay.json> · viết 07/12 · trạm phân dạng đọc sổ này THAY bản đồ

## A. Nhận biết chủ đề  (bước 1 — gán chủ đề — chỉ đọc mục này của mọi sổ)
- Thuộc khi: <đề cho gì / hỏi gì — ≤ 3 dòng>
- Không thuộc: <kiểu dễ nhầm> ⇒ <chủ đề khác>   (mỗi dòng một kiểu)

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
- **Ngắn:** mỗi dạng ≤ ~350 ký tự cho Nhận + Khác + Mẫu. Cả sổ nên ≤ ~15% dung lượng `_nguon`. Không chép lý thuyết / công thức / lời giải — chỉ giữ cái giúp PHÂN BIỆT dạng.
- **Giữ nguyên mọi "Lưu ý" / ranh giới Thùy đã ghi trong mô tả** (viết lại gọn, không bỏ). Mô tả mâu thuẫn ví dụ ⇒ theo mô tả, ghi vào mục C.
- Dấu hiệu phải đọc được từ ĐỀ (và lời giải nếu cần), theo KIỂU BÀI, không theo từ khoá bề mặt.
- Hai dạng chồng nhau mà bản đồ không nói rõ ⇒ ở mục B ghi luật bạn ĐỀ XUẤT kèm "(đề xuất, mục C #n)"; mục C nêu đủ để Thùy chốt một lần. Tự quyết đề xuất cụ thể (một luật), không đưa nhiều phương án.
- Mục C ưu tiên những chỗ ĐÃ lẫn ở lượt 07/12 (bên dưới) + chỗ bạn thấy khi đọc. Mục D chỉ ghi kiểu có câu làm chứng thật trong `_cau-mau`.
- Viết tiếng Việt, câu ngắn, công thức LaTeX `$…$`.

## Chỗ đã lẫn ở lượt 07/12 (nhãn người vs máy, hoặc hai trạm xử khác nhau)

- **Đơn thức – đa thức:** rút gọn chỉ cần cộng trừ đơn thức đồng dạng / cộng hai đa thức — người gán `NDB00671` / `NDB00672`, máy (dạng sau thắng) `NDB00681` (T108000000104, 278, 279, 380) · tìm x thu gọn ra bậc hai rồi rút nhân tử chung — người `NDB00687`, máy `NDB00979` (T108000000307) · tìm x khai triển ra bậc nhất: `NDB00686` vs `NDB03857` (chủ đề Phương trình) (T1080000001241, 1847, 2333).
- **Hằng đẳng thức:** tính nhanh $28^2+72^2+28\cdot144$ — người `NDB00688`, máy `NDB00971` (T108000000207) · tìm x kiểu $(ax+b)^2=k$, $A^2-B^2=0$: trạm A xếp `NDB00980` cao, trạm B `NDB00975` vừa (T1080000001604, 1144, 2335, 1784) · tìm x ra $7x^2-25x+12=0$ phải tách hạng tử — người `NDB00981`, máy `NDB00975` (T108000000624) · $a+b+c=1$, $a^3+b^3+c^3=4$ tính phân thức — người `NDB00469`, máy `NDB03852` (T108050202003) · tính giá trị biết $a+b$, $x+\frac1x$ (`NDB01424` thiếu lý thuyết) · $a+b+c=0$ / $\frac1a+\frac1b+\frac1c=0$ (`NDB00466`, `NDB00468`, `NDB01423` thiếu nội dung).
- **Phân tích nhân tử:** $xy^2-2xy+x$ — người `NDB00470`, máy `NDB00977` (T108000000192) · thêm bớt hạng tử ($x^4+4$, $x^8+x+1$) chưa có dạng · tìm x: `NDB00979` vs `NDB00980` (đặt nhân tử chung rồi hiệu hai bình phương).
- **Phân thức:** phân thức đối / nghịch đảo chưa có dạng (đang về `NDB03842` / `NDB03847`) · bài nhiều ý (rút gọn → tính giá trị → tìm x nguyên) — trạm xếp theo ý cuối mức cao hoặc `vua` không thống nhất (`NDB03848`/`03849`/`03850`).
- **Đa thức nâng cao:** tìm tham số để chia hết cho $x-a$ / số dư (`NDB01419` thiếu lý thuyết vs `NDB00678`) · đồng nhất hệ số · GTLN/GTNN hai biến `NDB00698` vs `NDB00699` mô tả gần trùng · GTLN thực tế (`NDB01356` thiếu lý thuyết).
- **Dữ liệu:** bài nhiều ý trộn lập bảng – đọc – vẽ (`NDB03835`/`03836`/`03837`) · phương pháp thu thập dữ liệu chưa có dạng.

## Trả lời cuối (ngắn)

Số dạng đã viết / tổng dạng · dung lượng sổ so với `_nguon` · số mục C, số mục D · chỗ bản đồ tự mâu thuẫn (nếu có).
Không sửa tệp nào khác, không xoá gì (kể cả nháp), không ghi DB, không dùng git.
