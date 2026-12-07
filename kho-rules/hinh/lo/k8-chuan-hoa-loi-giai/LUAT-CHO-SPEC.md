# Luật Thùy chốt trong đợt chuẩn hoá lời giải kho Hình K8 — **ĐÃ GỘP 07/12 vào `spec-giai-bai.md`** (§A6b khuôn Bước + hình bên phải + chỉ-Phần-2 · [K8-15b] phạm vi Thales · nợ code §C10 #21–22). File này chỉ còn là lịch sử, KHÔNG làm theo khi lệch spec.

> Gom sửa spec MỘT lượt (đổi mã `luat:` một lần), không sửa lắt nhắt. Khi gộp xong ⇒ ghi "ĐÃ GỘP <ngày>" ở đầu file này.

## L1. Khuôn Bước cho lời giải Hình (07/12)
- Phần 2 chia bước: dòng `Bước N: <đích của bước>` = tiêu đề; các dòng dưới = chi tiết; từ dòng `Vậy …` = kết luận.
  Đọc các tiêu đề là hiểu trình tự bài; chi tiết mới đọc bên trong. Mẫu: `HHB000941.md`.
- Trái §A6 hiện hành ("bỏ các tiêu đề con kiểu Bước 1: chứng minh…") ⇒ sửa §A6.
- Hiển thị như sổ tay K9: đề bài trong khung tông nhạt, mỗi ý một khung + **hình riêng** góc trên phải lời giải
  (điều vừa chứng minh tô đỏ, đường phụ đỏ nét đứt), công thức **cùng cỡ** chữ thường, chữ cái + số trong công thức dùng Times.

## L2. Phạm vi công cụ — chủ đề "Định lý Thales" K8 (NCD00209) (07/12)
- **3 bài đầu = lý thuyết cơ bản**, giữ whitelist bài học: HH00142 Định lý Thales · HH00143 Đường trung bình của tam giác · HH00144 Tính chất đường phân giác.
- **Từ bài 4 trở đi được dùng FULL công cụ của chủ đề**: HH00151 · HH00173 · HH00174 · HH00175 · HH00176 · HH00183 · HH00184 · HH00185 · HH00186 · HH00187 · HH00188.
  Đọc "full" = mọi kiến thức của chủ đề Thales (Thales thuận + đảo + hệ quả, đường trung bình tam giác + chiều đảo, tính chất phân giác trong / ngoài)
  cộng mọi thứ đã học trước (chương Tứ giác, lớp 7). Vẫn ngoài chủ đề: đồng dạng, Pythagore, đường trung bình hình thang (chương sau / luôn cấm theo [K8-15]).
- Hệ quả: lời giải các bài này KHÔNG được ghi chú kiểu "chưa dùng đường trung bình", không vòng qua hình bình hành / Thalès đảo chỉ để né đường trung bình.
- Nhân chứng DB 07/12 (11 bài, 677 câu): 10 câu có ghi chú né đường trung bình (HH00173: 2 · HH00175: 4 · HH00176: 4); 45 câu dùng Thalès đảo (một phần là đúng chỗ, phải xét từng câu).

## L3. Chỉ sửa Phần 2; hình bên phải (07/12 tối)
- **Chỉ sửa Phần 2 (lời giải)**, Phần 1 (Hướng dẫn) giữ nguyên trên ERP — `ghi.mjs` ghép Phần 1 CŨ (lấy từ DB) + Phần 2 mới. (HH00173 · HH00151 · HH00174 đã ghi trước luật này: Phần 1 đã bị viết lại, bản cũ ở `bien-ban/`; chờ Thùy quyết khôi phục.)
- **Soạn bằng Sonnet**, không Opus; người hậu kiểm sau (Thùy 07/12).
- **Hình lời giải hiện bên PHẢI, lời giải bên trái** ở mọi nơi xem (duyệt, kho đề, test, trên lớp, TA, app HS, ôn thi, bản in): `MathText`/`ChuMon` nhận `hinh`; kiểu cũ (không có Bước) ảnh vẫn dưới.

## Trạng thái ERP (07/12 tối)
- Trình hiển thị chung đã hiểu khuôn Bước: `src/screens/kho/ui.tsx` `htmlKhuonBuoc` (qua `tach2Phan` › Phần 2 và `MathText` — kể cả bản in dùng `loiGiaiBanIn`), CSS `.lgb*` ở `src/index.css`
  (Times cho chữ + chữ cái / số trong công thức, cùng cỡ). Lời giải không có dòng `Bước N:` hiện y như cũ.
- `LoiGiaiXem` nhận `hinh` (anh_dap_an): khuôn Bước ⇒ hình góc trên phải lời giải; kiểu cũ ⇒ dưới lời giải. Đang truyền ở màn kho BanDoMoi (thẻ câu + thẻ bài nhiều ý).
  CHƯA: bản in (tài liệu / đề thi) và app HS vẫn đặt ảnh lời giải dưới lời giải.
- Công cụ một bài: `xuat-nguon.mjs <dạng>` (nguồn hiện tại → `nguon/`) → `<BAI>.md` + `hinh-<BAI>.mjs` (vẽ) → `xuat-anh.mjs` (PNG, kiemSvg) → `node --env-file=.env scripts/anh/gan_hinh.mjs anh/<BAI> --thay --ghi` (anh_dap_an) → `ghi.mjs <BAI> --ghi` (loi_giai các ý + câu gốc GHÉP tự động từ các ý; biên bản cũ ở `bien-ban/`).
- **07/12 đêm: XONG TRỌN 11 chuyên đề Thales (595 câu)** — HH00151 · 173 · 174 · 175 · 176 · 183 · 184 · 185 · 186 · 187 · 188. Mỗi câu có dòng `Bước 1:`; hình lời giải riêng từng ý.
- Câu ĐƠN (không thuộc bài nhiều ý, không phải gốc) = lô `DON-<dạng>` (`DON-<dạng>.md`, `hinh-DON-<dạng>.mjs`, `ghi.mjs DON-<dạng>`).
- Câu gốc: lời giải = ghép các ý (dòng nhãn `a)` / `1)` đứng một mình); `anh_dap_an` câu gốc giữ ảnh đề.
