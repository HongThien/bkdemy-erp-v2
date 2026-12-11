// Dựng bản XEM THỬ "Sổ tay Hình 8" (Thùy 11/12) — cấu hình của cuốn này; logic dựng ở công cụ chung scripts/so-tay/xem.mjs (spec-so-tay-kien-thuc.md §6).
// Nguồn bài: 14 bài (43 ý) của "Sổ tay Hình 8" — sổ tay bài tập trên ERP. Mỗi bài in ĐỦ đề các ý, CHỈ GIẢI Ý CUỐI (ý nâng cao), một hình riêng cho ý đó.
// Chỉ đọc file, không đụng DB. Chạy từ gốc repo: node kho-rules/hinh/lo/k8-so-tay-hinh/xem.mjs
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dungSoTay } from '../../../../scripts/so-tay/xem.mjs'
import { HINH_K8 } from './hinh.mjs'

dungSoTay({
  thuMuc: dirname(fileURLToPath(import.meta.url)),
  nguon: ['so-tay-hinh-8.md'],
  ra: 'so-tay-hinh-k8.html',
  title: 'Sổ tay Hình 8 (bản xem thử)',
  biaTieuDe: 'SỔ TAY HÌNH 8',
  biaPhu: 'Toán 8 · Học kì 1 · các bài Hình nâng cao · bản xem thử (chưa ghi vào hệ thống)',
  hinh: HINH_K8,
  mucLuc: true,
})
