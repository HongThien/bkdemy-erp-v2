// Xuất PDF A4 "Sổ tay Hình 8" từ bản xem thử so-tay-hinh-8.html (dựng bằng xem.mjs) — cấu hình cho scripts/so-tay/xuat-pdf.mjs.
// Chạy từ gốc repo: node kho-rules/hinh/lo/k8-so-tay-hinh/xem.mjs && node kho-rules/hinh/lo/k8-so-tay-hinh/xuat-pdf.mjs
// Ruột không có bìa (bìa in riêng — scripts/so-tay/xuat-bia.mjs): trang 1 mục lục (số trang tự điền) · từ trang 2 là nội dung.
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { xuatPdf } from '../../../../scripts/so-tay/xuat-pdf.mjs'

const thuMuc = dirname(fileURLToPath(import.meta.url))
await xuatPdf({
  nguon: join(thuMuc, 'so-tay-hinh-8.html'),
  dich: join(thuMuc, '../../../../reports/' + (process.argv[2] ?? 'So-tay-Hinh-8.pdf')),
  dauTrang: 'SỔ TAY HÌNH  ·  TOÁN 8',
  nhanPhan: 'Sổ tay Hình 8',
  tenPhan: ['Chứng minh vuông góc', 'Chứng minh song song', 'Thẳng hàng. Trung điểm. Tỉ số'],
})
