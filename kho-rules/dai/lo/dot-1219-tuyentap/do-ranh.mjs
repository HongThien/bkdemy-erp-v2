// do-ranh.mjs — liệt kê đầu mỗi trang của một tuyển tập để tìm ranh giới đề. node do-ranh.mjs <pdf> → in trang có đầu đề
import { execFileSync as x } from 'node:child_process'
const f = process.argv[2], W = +(process.argv[3] || 170)
const p = x('pdftotext', ['-enc', 'UTF-8', '-layout', f, '-'], { maxBuffer: 1e9 }).toString().normalize('NFC').split('\f')
const DAU = /(ĐỀ|BÀI)\s*(KIỂM TRA|KHẢO SÁT|THI|KSCL|CHÍNH THỨC|SỐ|\d|KIỂM|ĐỊNH|HỌC|CUỐI|GIỮA)|KIỂM TRA\s*(GIỮA|CUỐI|HỌC|CHẤT|ĐÁNH|KHẢO)|KHẢO SÁT|THỜI GIAN|Thời gian|MÔN\s*:?\s*TOÁN|HỌC SINH GIỎI/
const KHAC = /MA TRẬN|ĐẶC TẢ|Ma trận|HƯỚNG DẪN CHẤM|ĐÁP ÁN|BIỂU ĐIỂM|Hướng dẫn chấm|Đáp án|BẢNG TRẢ LỜI|LỜI GIẢI/
p.forEach((t, i) => { const l = t.split('\n').map((s) => s.trim().replace(/\s+/g, ' ')).filter((s) => s && !/tailieumontoan|^Website/i.test(s)); const d = l.slice(0, 12).join(' / ')
  if (DAU.test(d) || KHAC.test(d)) console.log(`${i + 1}${KHAC.test(d) ? ' [ĐA/MT]' : ''} ${l.slice(0, 7).join(' / ').slice(0, W)}`) })
