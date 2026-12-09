# Vật lí 10 — bản đồ kiến thức chủ đề 0 · 1 · 2 (ĐÃ GHI DB 09/12)

Thùy 09/12/2026: "Đọc sgk và tài liệu tham khảo trong folder này. Xây dựng bản đồ kiến thức cho chủ đề 0 1 2. Xuất ra định dạng html để t duyệt."

**Trạng thái: ĐÃ GHI DB 09/12/2026** (Thùy: "ghi thẳng vào DB đi rồi giáo viên sửa trên DB") — `cong-cu/ghi-ban-do.mjs --ghi`, bản đồ mới môn Vật lý khối 10 (`vatly_bdm_*`): chủ đề `LCD00012` Mở đầu · `LCD00013` Động học · `LCD00014` Động lực học; 14 chuyên đề · 39 nhóm · 114 dạng (tên + mô tả, chưa có lý thuyết / ví dụ, chưa gắn câu). Bảng mã tạm → mã gốc: `so-lieu/ma-goc.json`. **Từ đây sửa trên màn Kho › Bản đồ mới; `cay-v1*.md` và trang HTML chỉ còn là bản gốc lúc ghi.** Script từ chối chạy lại khi khối 10 đã có chủ đề — chủ đề 3–8 làm sau phải viết đường ghi thêm (không dùng lại script này nguyên xi).

Lúc ghi: nhãn `[ngoài SGK]` · `[nâng cao]` của dạng giữ ở đầu mô tả; `[thí nghiệm]` · `[chưa có câu]` và nhãn của nhóm thì bỏ. Sáu chỗ còn mở (mục "Việc chờ" bên dưới) ghi theo đề xuất, riêng Thuỷ triều và Hệ vật chồng lên nhau vẫn ghi để người duyệt tự bỏ.

Quyền sửa trên app (đo 09/12): bản đồ khoá với người dùng thường (mig 202611231711); sửa được = quản trị hệ thống, hoặc người có phân công phạm vi khi công tắc `phien_claude_truong_khoi` bật. `phan_cong_quan_ly_khoi` CHƯA có dòng nào cho môn Vật lý.

## Phạm vi

Chủ đề 0 Mở đầu · chủ đề 1 Động học · chủ đề 2 Động lực học (theo cách chia folder của thầy Nguyễn Thành Nam). Chủ đề 3–8 và chuyên đề 9 chưa làm.

## Nguồn đã đọc

| Nguồn | Chỗ để | Ghi chú |
|---|---|---|
| SGK Vật lí 10, Kết nối tri thức | `C:\Users\WBPC\Downloads\SGK Vật lí 10-mau.pdf` | Bản mẫu 72 trang, ảnh quét. Bài 1 → Bài 17 (hết mục Lực căng). **Thiếu Bài 18–22.** |
| Bài giảng + đề thầy Nguyễn Thành Nam | `C:\Users\WBPC\Downloads\2. NGUYEN THANH NAM\CHỦ ĐỀ 0…2` | 101 file PDF: 35 slide bài giảng (TLBG, 1 bộ trùng), 38 đề (DE, 1 đề trùng), 28 đáp án (DA — chưa đọc). |

Số ba chữ số trong tham chiếu (`002`, `051`…) là thứ tự file khi xếp theo đường dẫn; bảng đổi sang tên bài nằm trong `cong-cu/dung.cjs` (`DE`).

## File

| File | Là gì |
|---|---|
| `de-xuat-ban-do-vl10-cd012.html` | **Trang cho Thùy duyệt.** Sinh ra từ máy, không sửa tay. |
| `cay-v1.nguon.md` | **Nguồn của cây** — sửa ở đây. Mỗi dạng một dòng: `- <mã tạm> <tên> [nhãn] — <mô tả> @ <đề>:<câu>,…` |
| `cay-v1.md` | Cây sạch (không tham chiếu câu), đúng cú pháp `k12/cong-cu/ghi-ban-do.mjs` đọc. Sinh ra từ máy. |
| `so-lieu/cau-de.json` | 904 câu đề đã đọc: loại · tóm tắt đề · việc phải làm. Khoá `"<đề>:<câu>"`. |
| `so-lieu/bao-cao-doc/A*.md` | 8 báo cáo đọc tài liệu (trạm Sonnet): nội dung từng bài giảng, từng câu đề, chỗ bài giảng khác SGK. |
| `cong-cu/brief-doc.md` | Brief đã phát cho trạm đọc. |
| `cong-cu/gom-cau.py` | Gom các dòng câu trong báo cáo thành `cau-de.json`. |
| `cong-cu/ghi-ban-do.mjs` | Ghi `cay-v1.md` vào `vatly_bdm_*` khối 10 (không cờ = chạy thử trong ROLLBACK; `--ghi` = ghi thật; khối 10 đã có chủ đề ⇒ từ chối). Đã chạy 09/12. |
| `so-lieu/ma-goc.json` | Mã tạm → mã gốc DB cấp lúc ghi (170 nút). |
| `cong-cu/dung.cjs` · `cong-cu/khung.html` | Dựng `cay-v1.md` + trang HTML. Phần chữ quanh cây (đã đọc gì, chờ quyết, giới hạn) nằm trong `khung.html`. |

## Dựng lại

```
node kho-rules/vatly/k10/cong-cu/dung.cjs
```

Script dừng và báo lỗi nếu có câu cần gắn mà chưa nằm ở dạng nào, câu nằm ở hai dạng, hoặc tham chiếu tới câu không có trong `cau-de.json`. Sửa số liệu trong phần chữ của `khung.html` bằng tay khi cây đổi (số dạng ngoài SGK, số câu của L5…).

## Cách đếm

- Cần gắn: 813 câu = 694 câu của 32 đề theo bài + 119 câu của 2 đề ôn tập (đề ôn tập chủ đề 1 câu 22 mất phần đề).
- Không cộng: 3 đề cuối kì I (90 câu, phần lớn lặp câu đề ôn tập) và đề "Bài 11" chủ đề 2 (trùng nguyên đề "Bài 10").
- Nhãn: `[ngoài SGK]` thầy Nam dạy, SGK KNTT lớp 10 không có · `[nâng cao]` · `[thí nghiệm]` · `[chưa có câu]`.

## Bản v1 (09/12/2026)

3 chủ đề · 14 chuyên đề · 39 nhóm bài · 114 dạng bài (16 ngoài SGK · 8 nâng cao · 7 thí nghiệm · 3 chưa có câu).

| Chủ đề | Chuyên đề | Nhóm | Dạng | Câu |
|---|---|---|---|---|
| M Mở đầu | 3 | 5 | 16 | 93 |
| D Động học | 6 | 14 | 45 | 265 |
| L Động lực học | 5 | 20 | 53 | 455 |

## Sáu chỗ còn mở (đã nêu trong trang HTML — người duyệt quyết khi sửa trên bản đồ)

1. 16 dạng ngoài SGK — giữ hay bỏ; riêng Thuỷ triều đề xuất chuyển sang chuyên đề Trái Đất và bầu trời.
2. Lực đẩy Archimedes để ở Động lực học (như thầy Nam) hay chương VII (như SGK).
3. Tách riêng chuyên đề "Bài toán động lực học".
4. Moment lực + cân bằng vật rắn để trong Động lực học hay thành chủ đề riêng.
5. Ba dạng chưa có câu.
6. Mở đầu 16 dạng có cần gọn lại.

## Giới hạn đã biết

- SGK thiếu Bài 18–22 ⇒ các nhóm ma sát, lực cản – lực nâng, bài toán động lực học, moment, thực hành tổng hợp lực chưa đối chiếu được với sách.
- Chỉ một nguồn câu (thầy Nam), chưa có đề thi của các trường như bản đồ lớp 12.
- Chưa đọc file đáp án; "việc phải làm" của từng câu là do trạm đọc suy ra.
- Tóm tắt đề do máy đọc từ ảnh — vài câu ở ranh giới hai dạng có thể đổi chỗ khi soát bằng đề gốc. Danh sách câu không chắc nằm ở mục Ghi chú cuối mỗi báo cáo đọc.
