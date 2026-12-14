// Xuất PDF A4 "Sổ tay kiến thức lớp 7" từ bản HTML so-tay-kien-thuc-7.html (dựng bằng xem.mjs) — cấu hình cho scripts/so-tay/xuat-pdf.mjs.
// Chạy từ gốc repo: node kho-rules/dai/lo/k7-so-tay-hk1/xem.mjs && node kho-rules/dai/lo/k7-so-tay-hk1/xuat-pdf.mjs [tên-file.pdf]
// Ruột không có bìa (bìa in riêng — scripts/so-tay/xuat-bia.mjs): trang 1 mục lục (số trang tự điền) · từ trang 2 là nội dung.
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { xuatPdf } from '../../../../scripts/so-tay/xuat-pdf.mjs'

const thuMuc = dirname(fileURLToPath(import.meta.url))
await xuatPdf({
  nguon: join(thuMuc, 'so-tay-kien-thuc-7.html'),
  dich: join(thuMuc, '../../../../reports/' + (process.argv[2] ?? 'So-tay-kien-thuc-Toan-7.pdf')),
  dauTrang: 'SỔ TAY KIẾN THỨC  ·  TOÁN 7',
  tenPhan: [
    'Tổng của dãy số có quy luật',
    'Giá trị tuyệt đối. Bình phương. Căn bậc hai',
    'Tìm x. Số nguyên. Chia hết',
    'Phân số: đánh giá và biến đổi có điều kiện',
    'Hình học — sáu mô hình tam giác bằng nhau',
  ],
})
