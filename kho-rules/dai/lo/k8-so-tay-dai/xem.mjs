// Dựng bản XEM THỬ "Sổ tay nâng cao Đại số 8" (Thùy 14/12) — cấu hình của cuốn này; logic dựng ở công cụ chung scripts/so-tay/xem.mjs (spec-so-tay-kien-thuc.md §6).
// Nguồn bài: 61 bài Thùy duyệt 14/12 trên trang đề xuất (chon.txt → reports/so-tay-dai-k8-de-xuat.html), lấy từ HAI Chuyên đề nâng cao Đại số 8
// (không lấy chuyên đề ôn thi cơ bản; nhóm Lập biểu thức đại số đã bỏ). Xếp theo dạng của bản đồ lớp 8, bốn Phần, lời giải khuôn Bước.
// Chỉ đọc file, không đụng DB. Chạy từ gốc repo: node kho-rules/dai/lo/k8-so-tay-dai/xem.mjs
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dungSoTay } from '../../../../scripts/so-tay/xem.mjs'
import { HINH_K8_DAI } from './hinh.mjs'

dungSoTay({
  thuMuc: dirname(fileURLToPath(import.meta.url)),
  nguon: ['p1-p2.md', 'p3-p4.md'],
  ra: 'so-tay-nang-cao-dai-k8.html',
  canh: 'so-tay-nang-cao-dai-8.html',
  title: 'Sổ tay nâng cao Đại số 8',
  biaTieuDe: 'SỔ TAY NÂNG CAO ĐẠI SỐ 8',
  biaPhu: 'Toán 8 · các bài nâng cao Đại số theo dạng của bản đồ kiến thức · bản chờ Thùy duyệt 14/12 (chưa ghi vào hệ thống)',
  hinh: HINH_K8_DAI,
  mucLuc: true,
})
