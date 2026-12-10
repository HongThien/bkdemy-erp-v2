// Xuất PDF A4 Sổ tay Toán 12 từ bản xem thử (so-tay-k12.html) — cấu hình cho công cụ chung scripts/so-tay/xuat-pdf.mjs.
// Chạy từ gốc repo: node kho-rules/dai/lo/k12-so-tay/xem.mjs && node kho-rules/dai/lo/k12-so-tay/xuat-pdf.mjs
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { xuatPdf } from '../../../../scripts/so-tay/xuat-pdf.mjs'

const thuMuc = dirname(fileURLToPath(import.meta.url))
await xuatPdf({
  nguon: join(thuMuc, 'so-tay-k12.html'),
  dich: join(thuMuc, '../../../../reports/So-tay-Toan-12.pdf'),
  biaTieuDe: 'SỔ TAY TOÁN 12',
  biaPhu: 'Bài tập chọn lọc theo chủ đề',
  dauTrang: 'SỔ TAY TOÁN 12',
  tenPhan: ['Kiến thức cần nhớ', 'Bài tập ứng dụng'],
  // Phần 1 gom kiến thức cả chủ đề thành một khung dài ⇒ cho khung chảy qua trang (giữ nguyên từng dòng), tránh trang trống nửa dưới.
  cssThem: '.khoi.tc,.khoi.cy{break-inside:auto}.khoi.tc p,.khoi.cy p{break-inside:avoid}',
})
