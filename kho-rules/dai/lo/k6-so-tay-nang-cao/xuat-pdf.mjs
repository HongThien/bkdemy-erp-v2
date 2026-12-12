// Xuất PDF A4 "Sổ tay nâng cao 6" từ bản xem thử so-tay-nang-cao-6.html (dựng bằng xem.mjs) — cấu hình cho scripts/so-tay/xuat-pdf.mjs.
// Chạy từ gốc repo: node kho-rules/dai/lo/k6-so-tay-nang-cao/xem.mjs && node kho-rules/dai/lo/k6-so-tay-nang-cao/xuat-pdf.mjs
// Trang 1 bìa · trang 2 mục lục (số trang tự điền) · từ trang 3 là nội dung.
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { xuatPdf } from '../../../../scripts/so-tay/xuat-pdf.mjs'

const thuMuc = dirname(fileURLToPath(import.meta.url))
await xuatPdf({
  nguon: join(thuMuc, 'so-tay-nang-cao-6.html'),
  dich: join(thuMuc, '../../../../reports/' + (process.argv[2] ?? 'So-tay-nang-cao-Toan-6.pdf')),
  biaTieuDe: 'SỔ TAY NÂNG CAO 6',
  biaPhu: 'Toán 6 · Học kì 1 · các bài Số học nâng cao',
  dauTrang: 'SỔ TAY NÂNG CAO  ·  TOÁN 6',
  nhanPhan: 'Sổ tay nâng cao 6',
  tenPhan: ['Ước chung lớn nhất. Bội chung nhỏ nhất', 'Chia hết. Số chính phương', 'Số nguyên tố', 'Tìm số thoả mãn đẳng thức'],
})
