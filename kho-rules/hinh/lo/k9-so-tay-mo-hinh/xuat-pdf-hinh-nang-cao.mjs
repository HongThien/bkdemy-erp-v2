// Xuất PDF A4 "Sổ tay Hình nâng cao" Toán 9 từ bản xem thử so-tay-hinh-nang-cao.html (dựng bằng xem-hinh-nang-cao.mjs) — cấu hình cho scripts/so-tay/xuat-pdf.mjs.
// Chạy từ gốc repo: node kho-rules/hinh/lo/k9-so-tay-mo-hinh/xem-hinh-nang-cao.mjs && node kho-rules/hinh/lo/k9-so-tay-mo-hinh/xuat-pdf-hinh-nang-cao.mjs
// Ruột không có bìa (bìa in riêng — scripts/so-tay/xuat-bia.mjs): trang 1 mục lục (số trang tự điền) · từ trang 2 là nội dung.
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { xuatPdf } from '../../../../scripts/so-tay/xuat-pdf.mjs'

const thuMuc = dirname(fileURLToPath(import.meta.url))
await xuatPdf({
  nguon: join(thuMuc, 'so-tay-hinh-nang-cao.html'),
  dich: join(thuMuc, '../../../../reports/' + (process.argv[2] ?? 'So-tay-Hinh-nang-cao-Toan-9.pdf')),
  dauTrang: 'SỔ TAY HÌNH NÂNG CAO  ·  TOÁN 9',
  nhanPhan: 'Sổ tay Hình nâng cao',
  tenPhan: ['Nửa đường tròn và ba tiếp tuyến', 'Hai tiếp tuyến cắt nhau'],
})
