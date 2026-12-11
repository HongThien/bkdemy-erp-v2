// Xuất PDF A4 "Sổ tay Hình 8" từ bản xem thử so-tay-hinh-8.html (dựng bằng xem.mjs) — cấu hình cho scripts/so-tay/xuat-pdf.mjs.
// Chạy từ gốc repo: node kho-rules/hinh/lo/k8-so-tay-hinh/xem.mjs && node kho-rules/hinh/lo/k8-so-tay-hinh/xuat-pdf.mjs
// Trang 1 bìa · trang 2 mục lục (số trang tự điền) · từ trang 3 là nội dung.
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { xuatPdf } from '../../../../scripts/so-tay/xuat-pdf.mjs'

const thuMuc = dirname(fileURLToPath(import.meta.url))
await xuatPdf({
  nguon: join(thuMuc, 'so-tay-hinh-8.html'),
  dich: join(thuMuc, '../../../../reports/' + (process.argv[2] ?? 'So-tay-Hinh-8.pdf')),
  biaTieuDe: 'SỔ TAY HÌNH 8',
  biaPhu: 'Toán 8 · Học kì 1 · các bài Hình nâng cao',
  dauTrang: 'SỔ TAY HÌNH  ·  TOÁN 8',
  nhanPhan: 'Sổ tay Hình 8',
  tenPhan: ['Chứng minh vuông góc', 'Chứng minh song song', 'Thẳng hàng. Trung điểm. Tỉ số'],
})
