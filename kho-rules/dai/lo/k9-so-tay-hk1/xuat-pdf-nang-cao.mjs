// Xuất PDF A4 "Sổ tay nâng cao" Toán 9 từ bản xem thử so-tay-nang-cao.html (dựng bằng xem-nang-cao.mjs) — cấu hình cho scripts/so-tay/xuat-pdf.mjs.
// Chạy từ gốc repo: node kho-rules/dai/lo/k9-so-tay-hk1/xem-nang-cao.mjs && node kho-rules/dai/lo/k9-so-tay-hk1/xuat-pdf-nang-cao.mjs
// Ruột không có bìa (bìa in riêng — scripts/so-tay/xuat-bia.mjs): mục lục ở đầu (số trang tự điền), sau đó là nội dung.
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { xuatPdf } from '../../../../scripts/so-tay/xuat-pdf.mjs'

const thuMuc = dirname(fileURLToPath(import.meta.url))
await xuatPdf({
  nguon: join(thuMuc, 'so-tay-nang-cao.html'),
  dich: join(thuMuc, '../../../../reports/' + (process.argv[2] ?? 'So-tay-nang-cao-Toan-9.pdf')),
  dauTrang: 'SỔ TAY NÂNG CAO  ·  TOÁN 9',
  nhanPhan: 'Sổ tay nâng cao',
  tenPhan: ['Đại số nâng cao — Các mô hình toán thực tế', 'Hình học nâng cao — Nửa đường tròn và ba tiếp tuyến', 'Hình học nâng cao — Hai tiếp tuyến cắt nhau'],
})
