# GIAO VIỆC — K7 TỈ LỆ THỨC (Thùy chốt 30/11: "bản đồ tao tự làm; mày check bài từ đây, lấy từ đề thi + SGK; fill lý thuyết ví dụ; đẩy bài vào kho")

Repo: `C:\Users\Admin\Desktop\BKERP\bkdemy-erp-v2` (gọi `<REPO>`). Thư mục làm việc: `C:\Users\Admin\bk-kho-lam-viec\tlt\` (gọi `<T>`).
Nguồn đã chép sang `<T>\nguon\`: `giao-trinh-7T-ti-le-thuc.pdf` (46 trang, giáo trình của Thùy — phiếu bài + giải mẫu), `bttl-ti-le.pdf` (19 trang, tóm tắt lý thuyết + dạng + ví dụ + bài tập áp dụng), `sgk7-tap2.pdf` (SGK KNTT Toán 7 tập 2, Chương VI Tỉ lệ thức và đại lượng tỉ lệ — bản scan, đọc bằng ảnh `pdftoppm -r 80 -png -f A -l B`, mở bằng Read; Read PDF tối đa 20 trang/lần).
Bản đồ (Thùy dựng, KHÔNG sửa): `<T>\ban-do.md` — 3 chuyên đề, 10 nhóm, 24 dạng, mã `NDB037xx`. Tên 2 dạng NDB03738/03739 trong nhóm Tỉ lệ nghịch đang ghi chữ "tỉ lệ thuận" (có thể Thùy gõ nhầm) — hiểu theo nhóm là tỉ lệ nghịch, báo lại trong báo cáo, không sửa.

## Luật cứng
- Chỉ ghi vào `<T>\out\` (và `<T>\tam\` cho script/ảnh tạm). KHÔNG ghi DB, KHÔNG git, KHÔNG xoá tệp, KHÔNG sửa spec / bản đồ / tệp ngoài `<T>`.
- Luật giải + trình bày: `<REPO>\spec-giai-bai.md` — đọc Phần A và mục "Khối 7" (phạm vi kiến thức, khuôn trình bày, định dạng: dấu nhân = dấu chấm `.`, thập phân `0,25`, `\dfrac`, `\mathbb{R}`…). Lời giải viết như HS lớp 7. Bài nâng cao của giáo trình (đặt ẩn phụ, tính chất dãy tỉ số, biến đổi) làm bằng công cụ SGK 7 + đại số lớp 6–7; KHÔNG hằng đẳng thức nâng cao ngoài những gì nguồn dùng; nếu bài buộc dùng kiến thức ngoài lớp 7 ⇒ vẫn giải bằng công cụ nguồn dùng, thêm `ghi_chu: "kiến thức ngoài lớp 7: …"`.
- **Thà bỏ trống còn hơn đánh sai** (CLAUDE.md §1.5): không chắc dạng ⇒ `dang_bai: null`, ghi lí do. Không bịa lý thuyết / ví dụ: mỗi câu truy được về nguồn thật, ghi `nguon`.
- Mọi lời giải + đáp số PHẢI tự giải trước rồi so với đáp án in trong nguồn (nếu có); kiểm bằng script Node (Write file `.mjs` vào `<T>\tam\`, phân số dùng BigInt; không heredoc có `\`; không có Python). Số liệu đọc từ ảnh: phóng to (`pdftoppm -r 150`) cho chỗ nhỏ (số mũ, dấu trừ, chỉ số dưới).
- Mỗi bài chép ĐỦ đề, đúng nguyên văn (LaTeX `$...$`). Bài có ý a), b)… = MỘT câu, ý đánh `a)`, `b)` trong `noi_dung` và `loi_giai` (câu nhiều ý của tự luận giữ một câu).
- Ảnh/hình trong đề: bài tỉ lệ thức hầu như không có hình; gặp hình ⇒ bỏ bài, ghi vào `bo_qua`.

## Định dạng JSON bài (một mục / bài) — tệp `<T>\out\<ten>.json` = `{ "nguon_tep": "...", "items": [...], "bo_qua": [{"nguon":"..","li_do":".."}], "bao_cao": "..." }`
```
{ "id": "GT-b12", "nguon": "Giáo trình 7T tr.6 Bài 12", "loai_nguon": "bai_tap" | "vi_du" | "giai_mau",
  "loai_cau": "tu_luan", "noi_dung": "Tìm $x,y$ biết …", "dap_an": "ngắn: $x=2;\ y=3$ hoặc 'Chứng minh xong'",
  "loi_giai": "… từng dòng, kết `Vậy …`", "dang_bai": "NDB037xx" | null, "dang_bai_chac": "cao|trung|thap",
  "dang_bai_ly_do": "1 câu: vì sao dạng này (dựa mô tả dạng trong ban-do.md)", "kiem_may": "đã kiểm bằng script nào / cách nào",
  "ghi_chu": "" }
```
- `loai_nguon`: `bai_tap` = "Bài tập / Bài tập áp dụng" (đích: kho về nhà) · `vi_du` / `giai_mau` = ví dụ có lời giải của tài liệu (đích: ô ví dụ của dạng + kho trên lớp). Đề có ý trong bài tập cũng thế.
- Hai bài giống hệt nhau (trong nguồn hoặc giữa nguồn) ⇒ giữ một, ghi `trung_voi`.
- Báo cáo cuối ≤ 12 dòng: số bài, số theo dạng (đếm NDB), số `dang_bai:null` + lí do, bài bỏ, chỗ đề in nghi sai/đáp án nguồn khác đáp số máy.
