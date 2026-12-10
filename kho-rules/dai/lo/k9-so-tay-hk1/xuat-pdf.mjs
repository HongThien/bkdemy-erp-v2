// Xuất PDF A4 của "Sổ tay kiến thức học kì 1" từ bản xem thử (so-tay-hk1.html, dựng bằng xem.mjs) — cấu hình cho công cụ chung scripts/so-tay/xuat-pdf.mjs.
// Chạy từ gốc repo: node kho-rules/dai/lo/k9-so-tay-hk1/xem.mjs && node kho-rules/dai/lo/k9-so-tay-hk1/xuat-pdf.mjs
// Đủ 7 phần: node kho-rules/dai/lo/k9-so-tay-hk1/xuat-pdf.mjs reports/so-tay-k9-day-du.html So-tay-kien-thuc-HK1-Toan-9-day-du.pdf
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { xuatPdf } from '../../../../scripts/so-tay/xuat-pdf.mjs'

const thuMuc = dirname(fileURLToPath(import.meta.url))
await xuatPdf({
  nguon: process.argv[2] ? join(thuMuc, '../../../..', process.argv[2]) : join(thuMuc, 'so-tay-hk1.html'),
  dich: join(thuMuc, '../../../../reports/' + (process.argv[3] ?? 'So-tay-kien-thuc-hoc-ki-1-Toan-9.pdf')),
  biaTieuDe: 'SỔ TAY KIẾN THỨC HỌC KÌ 1',
  biaPhu: 'Toán 9',
  dauTrang: 'SỔ TAY KIẾN THỨC HỌC KÌ 1  ·  TOÁN 9',
  // Tên Phần viết thường (masthead) — cùng bảng với ghi.mjs.
  tenPhan: ['Căn thức', 'Giải bài toán bằng cách lập phương trình, hệ phương trình', 'Giải bài toán bằng cách lập bất phương trình', 'Độ dài cung tròn. Diện tích hình quạt, hình vành khăn',
    'Đại số nâng cao — Các mô hình toán thực tế', 'Hình học nâng cao — Nửa đường tròn và ba tiếp tuyến', 'Hình học nâng cao — Hai tiếp tuyến cắt nhau'],
})
