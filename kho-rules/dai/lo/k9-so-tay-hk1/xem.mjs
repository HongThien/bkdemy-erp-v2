// Dựng bản XEM THỬ sổ tay K9 — cấu hình của cuốn này; logic dựng ở công cụ chung scripts/so-tay/xem.mjs (spec-so-tay-kien-thuc.md §6).
// Chỉ đọc file, không đụng DB. Chạy từ gốc repo: node kho-rules/dai/lo/k9-so-tay-hk1/xem.mjs
// Tham số tuỳ chọn: <file nguồn .md trong thư mục này, nhiều file nối bằng dấu phẩy> <tên file ở reports/> — mặc định là sổ tay HK1 (4 phần cơ bản).
// Vd phần nâng cao: node kho-rules/dai/lo/k9-so-tay-hk1/xem.mjs nang-cao-dai.md so-tay-nang-cao-dai-k9.html
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dungSoTay } from '../../../../scripts/so-tay/xem.mjs'
import { HINH } from './hinh.mjs'

dungSoTay({
  thuMuc: dirname(fileURLToPath(import.meta.url)),
  nguon: (process.argv[2] ?? 'so-tay-hk1.md').split(','),
  ra: process.argv[3] ?? 'so-tay-hk1-k9.html',
  title: 'Sổ tay kiến thức học kì 1 — Toán 9 (bản xem thử)',
  biaTieuDe: 'SỔ TAY KIẾN THỨC HỌC KÌ 1',
  biaPhu: 'Toán 9 · bản xem thử (chưa ghi vào hệ thống)',
  hinh: HINH,
  // Phần 4 (công thức hình tròn) gọn 2 trang (Thùy 06/12): hình nhỏ lại, trang 1 = 4.1–4.3, trang 2 = 4.4 Vành khăn + 4.5 Viên phân.
  phanGon: (tenPhan) => /^PHẦN 4./.test(tenPhan),
  sangTrang: (tenMuc) => /^4\.4\./.test(tenMuc),
})
