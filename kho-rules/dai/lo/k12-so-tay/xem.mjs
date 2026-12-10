// Bản XEM THỬ sổ tay Toán 12 (HTML) — cấu hình cho công cụ chung scripts/so-tay/xem.mjs. Chỉ đọc file, không đụng DB.
// Nguồn: so-tay-k12.md (đề lấy từ tài liệu "Sổ tay toán 12" trong ERP, gom lại theo chủ đề; lời giải ngắn — Thùy 10/12).
// Chạy: node kho-rules/dai/lo/k12-so-tay/xem.mjs  → so-tay-k12.html cạnh nguồn + reports/so-tay-k12.html
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dungSoTay } from '../../../../scripts/so-tay/xem.mjs'
import { HINH } from './hinh.mjs'

const thuMuc = dirname(fileURLToPath(import.meta.url))
dungSoTay({
  thuMuc,
  nguon: (process.argv[2] ?? 'so-tay-k12.md').split(','),
  ra: process.argv[3] ?? 'so-tay-k12.html',
  title: 'Sổ tay Toán 12 (bản xem thử)',
  biaTieuDe: 'SỔ TAY TOÁN 12',
  biaPhu: 'Bài tập chọn lọc theo chủ đề · bản xem thử (chưa ghi vào hệ thống)',
  hinh: HINH,
  anh: JSON.parse(readFileSync(join(thuMuc, 'anh.json'), 'utf8')),
})
