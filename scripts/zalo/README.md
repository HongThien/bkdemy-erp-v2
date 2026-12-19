# Máy nghe nhóm Zalo phụ huynh — bản thử CHỈ ĐỌC

Luật và lý do: `spec-cham-soc-ph.md` (đọc §3 trước khi sửa). Không có đường gửi tin; `kiem/chi-doc.test.mjs` gác luật này.

## Chuẩn bị (người làm)
1. Một SIM và nick Zalo riêng, tên kiểu "BK Academy – Trợ lý". Dùng như nick thường trên điện thoại.
2. Người của BK thêm nick vào 3–5 nhóm, rải ra vài ngày. Không cho nick làm trưởng / phó nhóm. Báo phụ huynh trong nhóm.
3. Máy luôn bật, tắt chế độ ngủ. `.env.local` ở gốc repo có `VITE_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE` (như các bot khác).
4. Claude Code trên máy đã đăng nhập: mở terminal, gõ `claude`, rồi `/login`.

## Chạy
```powershell
npm --prefix scripts/zalo ci --ignore-scripts
npm --prefix scripts/zalo run dang-nhap
npm --prefix scripts/zalo run chay
```
`dang-nhap` mở ảnh QR để quét bằng điện thoại của nick phụ. `chay` bật cả máy nghe, máy đọc và trang http://127.0.0.1:5199.
Ở trang đó: **bật theo dõi** từng nhóm (mặc định tắt, tắt thì không ghi tin nào) → gắn vai cho người của trung tâm → chấm Đúng / Sai mỗi ngày.

Tự chạy khi đăng nhập máy (sau khi đã chạy tay ổn):
```
schtasks /create /tn "BKdemy Nghe Zalo" /sc onlogon /tr "cmd /c cd /d C:\path\to\bkdemy-erp-v2 && npm --prefix scripts\zalo run chay >> scripts\zalo\zalo.log 2>&1"
```

## Khi có chuyện
| Trang hiện | Nghĩa | Làm gì |
|---|---|---|
| Máy nghe: cần quét lại QR | phiên Zalo hỏng hoặc nick bị hạn chế | mở nick trên điện thoại xem có bị khoá không; chạy `dang-nhap`, rồi `chay` lại |
| Máy nghe: mất kết nối (có người mở Zalo Web…) | nick đang mở ở trình duyệt khác | đóng Zalo Web; máy tự nối lại sau 10 phút |
| Claude đọc: đang lỗi (chưa đăng nhập) | login Claude Code hết hạn | `claude` → `/login`; tin vẫn được ghi, Claude đọc bù |
| không chạy | máy tắt hoặc tiến trình chết | chạy lại `chay` |

## Biến tuỳ chọn (`.env.local`)
`ZALO_MODEL` (mặc định `claude-sonnet-5-5`) · `ZALO_CONG` (5199) · `ZALO_THU_MUC` (nơi giữ phiên Zalo, mặc định `~/.bk-zalo`) · `ZALO_DUNG_API=1` (dùng `ANTHROPIC_API_KEY` trả tiền thay gói đăng nhập — mặc định tắt).

## Kiểm
```powershell
npm --prefix scripts/zalo run kiem
node --env-file=.env scripts/zalo/kiem/db-thu.mjs
```
Lệnh thứ hai thử hàm DB bằng dữ liệu giả trong một giao dịch rồi hoàn tác.

## Giới hạn đã biết
- Đứt kết nối: lúc nối lại máy xin Zalo tin cũ gần nhất, **không bảo đảm đủ**.
- Máy nghe chết đúng lúc DB đang lỗi thì mất các tin còn trong bộ nhớ.
- `zca-js` ghim bản 2.4.0. Zalo đổi giao thức là có thể hỏng; nâng bản thì chạy lại `kiem` và đọc lại `zalo.mjs`.
