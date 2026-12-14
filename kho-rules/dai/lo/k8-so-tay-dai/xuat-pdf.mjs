// Xuất PDF A4 "Sổ tay nâng cao Đại số 8" từ bản HTML so-tay-nang-cao-dai-8.html (dựng bằng xem.mjs) — cấu hình cho scripts/so-tay/xuat-pdf.mjs.
// Chạy từ gốc repo: node kho-rules/dai/lo/k8-so-tay-dai/xem.mjs && node kho-rules/dai/lo/k8-so-tay-dai/xuat-pdf.mjs [tên-file.pdf]
// Ruột không có bìa (bìa in riêng — reports/bia-so-tay/Bia-So-tay-Toan-8-nang-cao.pdf): trang 1 mục lục (số trang tự điền) · từ trang 2 là nội dung.
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { xuatPdf } from '../../../../scripts/so-tay/xuat-pdf.mjs'

const thuMuc = dirname(fileURLToPath(import.meta.url))
await xuatPdf({
  nguon: join(thuMuc, 'so-tay-nang-cao-dai-8.html'),
  dich: join(thuMuc, '../../../../reports/' + (process.argv[2] ?? 'So-tay-nang-cao-Dai-so-8.pdf')),
  dauTrang: 'SỔ TAY NÂNG CAO  ·  ĐẠI SỐ 8',
  nhanPhan: 'Sổ tay nâng cao',
  tenPhan: [
    // Tên Phần = tên chuyên đề của bản đồ kiến thức lớp 8, nguyên văn (Thùy 14/12: không tự đặt tên).
    'Rút gọn biểu thức',
    'Các bài toán nâng cao về Đa thức',
    'GTLN - GTNN của biểu thức',
    'Các bài toán biến đổi đặc biệt về hằng đẳng thức',
    'Các bài toán nâng cao về PTĐTTNT',
  ],
})
