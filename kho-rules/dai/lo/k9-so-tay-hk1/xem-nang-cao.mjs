// Dựng bản XEM THỬ "Sổ tay nâng cao" Toán 9 (Thùy 11/12: tách sổ tay HK1 thành hai quyển — cơ bản và nâng cao; 13/12: quyển nâng cao KHÔNG gồm 4 Phần cơ bản).
// Nâng cao = Đại số nâng cao (nang-cao-dai.md) + hai Phần Hình học nâng cao (m9.md, m2t.md), có mục lục.
// File nguồn dùng chung với bản đủ 7 Phần nên còn ghi "PHẦN 5 · 6 · 7"; ở quyển này đánh lại thành Phần 1 · 2 · 3 lúc dựng (không sửa file nguồn).
// Chỉ đọc file, không đụng DB. Chạy từ gốc repo: node kho-rules/dai/lo/k9-so-tay-hk1/xem-nang-cao.mjs
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dungSoTay } from '../../../../scripts/so-tay/xem.mjs'
import { HINH } from './hinh.mjs'

const SO_PHAN = { 5: 1, 6: 2, 7: 3 }
dungSoTay({
  thuMuc: dirname(fileURLToPath(import.meta.url)),
  nguon: ['nang-cao-dai.md', '../../../hinh/lo/k9-so-tay-mo-hinh/m9.md', '../../../hinh/lo/k9-so-tay-mo-hinh/m2t.md'],
  ra: 'so-tay-nang-cao-k9.html',
  canh: 'so-tay-nang-cao.html',
  title: 'Sổ tay nâng cao — Toán 9 (bản xem thử)',
  biaTieuDe: 'SỔ TAY NÂNG CAO',
  biaPhu: 'Toán 9 · Học kì 1 · bản xem thử (chưa ghi vào hệ thống)',
  hinh: HINH,
  mucLuc: true,
  suaNguon: (md) => md
    .replace(/^# PHẦN ([567])\./gm, (m, so) => `# PHẦN ${SO_PHAN[so]}.`)
    .replace(/^### ([567])\.(\d+)\./gm, (m, so, muc) => `### ${SO_PHAN[so]}.${muc}.`),
})
