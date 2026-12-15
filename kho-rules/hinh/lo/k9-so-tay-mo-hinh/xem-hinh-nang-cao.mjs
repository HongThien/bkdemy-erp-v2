// Dựng bản XEM THỬ "Sổ tay Hình nâng cao" Toán 9 — quyển riêng chỉ có Hình (Thùy 15/12: "Sổ tay hình nâng cao … xuất pdf đi").
// Nội dung = hai Phần Hình nâng cao của sổ tay lớp 9 (m9.md: nửa đường tròn và ba tiếp tuyến · m2t.md: hai tiếp tuyến cắt nhau), 91 câu, có mục lục.
// File nguồn dùng chung với quyển "Sổ tay nâng cao Toán 9" và bản đủ 7 Phần nên còn ghi "PHẦN 6 · 7"; ở quyển này đánh lại thành Phần 1 · 2
// và bỏ tiền tố "HÌNH HỌC NÂNG CAO — " ở tên Phần lúc dựng (không sửa file nguồn).
// Chỉ đọc file, không đụng DB. Chạy từ gốc repo: node kho-rules/hinh/lo/k9-so-tay-mo-hinh/xem-hinh-nang-cao.mjs
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dungSoTay } from '../../../../scripts/so-tay/xem.mjs'
import { HINH_M9 } from './hinh-m9.mjs'
import { HINH_M2T } from './hinh-m2t.mjs'

const SO_PHAN = { 6: 1, 7: 2 }
dungSoTay({
  thuMuc: dirname(fileURLToPath(import.meta.url)),
  nguon: ['m9.md', 'm2t.md'],
  ra: 'so-tay-hinh-nang-cao-k9.html',
  canh: 'so-tay-hinh-nang-cao.html',
  title: 'Sổ tay Hình nâng cao — Toán 9 (bản xem thử)',
  biaTieuDe: 'SỔ TAY HÌNH NÂNG CAO',
  biaPhu: 'Toán 9 · Học kì 1 · bản xem thử (chưa ghi vào hệ thống)',
  hinh: { ...HINH_M9, ...HINH_M2T },
  mucLuc: true,
  suaNguon: (md) => md
    .replace(/^# PHẦN ([67])\. HÌNH HỌC NÂNG CAO — /gm, (m, so) => `# PHẦN ${SO_PHAN[so]}. `)
    .replace(/^### ([67])\.(\d+)\./gm, (m, so, muc) => `### ${SO_PHAN[so]}.${muc}.`),
})
