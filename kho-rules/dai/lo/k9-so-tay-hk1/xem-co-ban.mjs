// Dựng bản XEM THỬ "Sổ tay cơ bản" Toán 9 (Thùy 11/12: tách sổ tay HK1 thành hai quyển — cơ bản và nâng cao).
// Cơ bản = 4 Phần của so-tay-hk1.md + 35 bài tập hình tròn lấy từ "Sổ tay lớp 9" (Sổ tay bài tập trên ERP), có mục lục ngay sau bìa.
// Chỉ đọc file, không đụng DB. Chạy từ gốc repo: node kho-rules/dai/lo/k9-so-tay-hk1/xem-co-ban.mjs
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dungSoTay } from '../../../../scripts/so-tay/xem.mjs'
import { HINH } from './hinh.mjs'
import { HINH_TRON_BT } from './hinh-tron-bt.mjs'

dungSoTay({
  thuMuc: dirname(fileURLToPath(import.meta.url)),
  nguon: ['so-tay-hk1.md', 'hinh-tron-bai-tap.md'],
  ra: 'so-tay-co-ban-k9.html',
  canh: 'so-tay-co-ban.html',
  title: 'Sổ tay cơ bản — Toán 9 (bản xem thử)',
  biaTieuDe: 'SỔ TAY CƠ BẢN',
  biaPhu: 'Toán 9 · Học kì 1 · bản xem thử (chưa ghi vào hệ thống)',
  hinh: { ...HINH, ...HINH_TRON_BT },
  mucLuc: true,
  phanGon: (tenPhan) => /^PHẦN 4./.test(tenPhan),
  sangTrang: (tenMuc) => /^4\.(4|6)\./.test(tenMuc),
})
