// Xuất PDF A4 "Sổ tay cơ bản" Toán 9 từ bản xem thử reports/so-tay-co-ban-k9.html (dựng bằng xem-co-ban.mjs) — cấu hình cho scripts/so-tay/xuat-pdf.mjs.
// Chạy từ gốc repo: node kho-rules/dai/lo/k9-so-tay-hk1/xem-co-ban.mjs && node kho-rules/dai/lo/k9-so-tay-hk1/xuat-pdf-co-ban.mjs
// Trang 1 bìa · trang 2 mục lục (số trang tự điền) · từ trang 3 là nội dung.
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { xuatPdf } from '../../../../scripts/so-tay/xuat-pdf.mjs'

const thuMuc = dirname(fileURLToPath(import.meta.url))
await xuatPdf({
  nguon: join(thuMuc, 'so-tay-co-ban.html'),
  dich: join(thuMuc, '../../../../reports/' + (process.argv[2] ?? 'So-tay-co-ban-Toan-9.pdf')),
  biaTieuDe: 'SỔ TAY CƠ BẢN',
  biaPhu: 'Toán 9 · Học kì 1',
  dauTrang: 'SỔ TAY CƠ BẢN  ·  TOÁN 9',
  nhanPhan: 'Sổ tay cơ bản',
  tenPhan: ['Căn thức', 'Giải bài toán bằng cách lập phương trình, hệ phương trình', 'Giải bài toán bằng cách lập bất phương trình', 'Độ dài cung tròn. Diện tích hình quạt, hình vành khăn'],
})
