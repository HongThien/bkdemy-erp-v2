// Dựng bản XEM THỬ "Sổ tay kiến thức lớp 7" (Thùy 13/12) — cấu hình của cuốn này; logic dựng ở công cụ chung scripts/so-tay/xem.mjs (spec-so-tay-kien-thuc.md §6).
// Nguồn bài: 36 câu của "Sổ tay lớp 7" — sổ tay bài tập trên ERP (25 câu Đại + 11 bài Hình).
//  · Đại: xếp theo CÁCH LÀM (4 Phần), lời giải khuôn Bước như sổ tay lớp 6, 8, 9.
//  · Hình: 11 bài gom thành 4 MÔ HÌNH (bài cùng giả thiết, khác câu hỏi ⇒ một đề bài gốc, nhiều câu hỏi — Thùy 13/12), mỗi câu một hình riêng.
//  · 13/12: Hình bổ sung từ "Chuyên đề tuyển tập Hình 7 — Cuối kì 1" thành 6 bài toán; rồi bổ sung từ hai đề cương mới (ALPHA, Tây Mỗ 2026–2027) ⇒ 28 câu Đại + 42 câu Hình.
//  · 14/12: Thùy bắt tách câu 23 Hình (hai điều chứng minh trong một câu) thành hai câu ⇒ 28 câu Đại + 43 câu Hình.
// Chỉ đọc file, không đụng DB. Chạy từ gốc repo: node kho-rules/dai/lo/k7-so-tay-hk1/xem.mjs
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dungSoTay } from '../../../../scripts/so-tay/xem.mjs'
import { HINH_K7 } from './hinh.mjs'

dungSoTay({
  thuMuc: dirname(fileURLToPath(import.meta.url)),
  nguon: ['dai.md', 'hinh.md'],
  ra: 'so-tay-kien-thuc-k7.html',
  canh: 'so-tay-kien-thuc-7.html',
  title: 'Sổ tay kiến thức lớp 7',
  biaTieuDe: 'SỔ TAY KIẾN THỨC LỚP 7',
  biaPhu: 'Toán 7 · Học kì 1 · các bài nâng cao Đại số và Hình học · Thùy duyệt 14/12 (chưa ghi vào hệ thống)',
  hinh: HINH_K7,
  mucLuc: true,
})
