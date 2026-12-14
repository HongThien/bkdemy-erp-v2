// Dựng bản XEM THỬ "Sổ tay nâng cao 6" (Thùy 12/12) — cấu hình của cuốn này; logic dựng ở công cụ chung scripts/so-tay/xem.mjs (spec-so-tay-kien-thuc.md §6).
// Nguồn bài: 30 câu Số học nâng cao của "Sổ tay nâng cao 6" — sổ tay bài tập trên ERP (không có câu Hình). Xếp theo CÁCH LÀM, lời giải theo khuôn Bước như sổ tay lớp 8 – 9.
// Bổ sung 14/12: thêm 23 câu (dạng nâng cao của kho lớp 6 chưa có trong sổ tay + ba đề cương cập nhật 11–13/12) ⇒ 53 câu, 19 mục.
// Chỉ đọc file, không đụng DB. Chạy từ gốc repo: node kho-rules/dai/lo/k6-so-tay-nang-cao/xem.mjs
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dungSoTay } from '../../../../scripts/so-tay/xem.mjs'

dungSoTay({
  thuMuc: dirname(fileURLToPath(import.meta.url)),
  nguon: ['so-tay-nang-cao-6.md'],
  ra: 'so-tay-nang-cao-k6.html',
  title: 'Sổ tay nâng cao 6 (bản xem thử)',
  biaTieuDe: 'SỔ TAY NÂNG CAO 6',
  biaPhu: 'Toán 6 · Học kì 1 · các bài Số học nâng cao · bản xem thử (chưa ghi vào hệ thống)',
  hinh: {},
  mucLuc: true,
})
