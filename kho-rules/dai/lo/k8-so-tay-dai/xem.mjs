// Dựng bản XEM THỬ "Sổ tay nâng cao Đại số 8" (Thùy 14/12) — cấu hình của cuốn này; logic dựng ở công cụ chung scripts/so-tay/xem.mjs (spec-so-tay-kien-thuc.md §6).
// Nguồn bài: 61 bài Thùy duyệt 14/12 trên trang đề xuất (chon.txt → reports/so-tay-dai-k8-de-xuat.html), lấy từ HAI Chuyên đề nâng cao Đại số 8
// (không lấy chuyên đề ôn thi cơ bản; nhóm Lập biểu thức đại số và các bài toán thực tế đã bỏ — Thùy 14/12), còn 55 câu, lời giải khuôn Bước.
// TÊN theo bản đồ lớp 8, không tự đặt (Thùy 14/12): Phần = chuyên đề của bản đồ, mục = dạng của bản đồ (tên nguyên văn, chỉ sửa lỗi gõ), thứ tự theo bản đồ.
// hinh.mjs + da-bo-toan-thuc-te.md = sáu bài toán thực tế đã bỏ, giữ lại, không nằm trong sổ tay.
// Chỉ đọc file, không đụng DB. Chạy từ gốc repo: node kho-rules/dai/lo/k8-so-tay-dai/xem.mjs
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dungSoTay } from '../../../../scripts/so-tay/xem.mjs'

dungSoTay({
  thuMuc: dirname(fileURLToPath(import.meta.url)),
  nguon: ['phan-1-3.md', 'phan-4-5.md'],
  ra: 'so-tay-nang-cao-dai-k8.html',
  canh: 'so-tay-nang-cao-dai-8.html',
  title: 'Sổ tay nâng cao Đại số 8',
  biaTieuDe: 'SỔ TAY NÂNG CAO ĐẠI SỐ 8',
  biaPhu: 'Toán 8 · các bài nâng cao Đại số theo chuyên đề và dạng của bản đồ kiến thức · bản sửa 14/12 chờ Thùy xem (chưa ghi vào hệ thống)',
  mucLuc: true,
})
