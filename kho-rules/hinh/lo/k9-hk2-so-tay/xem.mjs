// Dựng bản XEM THỬ "Sổ tay Hình học kì 2 — Toán 9" (Thùy 16/12: "dựng html trước đi. Vẽ hình các thứ ấy" + phần Bổ đề hay dùng).
// Nội dung: Phần 1 Bổ đề (bo-de.md) + 6 mô hình A–F của đề xuất ../k9-hk2-mo-hinh/de-xuat.html (Thùy duyệt 16/12).
// Trỏ câu khác viết `@A1.3` (= câu thứ 3 của Bài toán A1) — đổi ra số câu lúc dựng; trỏ hỏng ⇒ báo và để "?".
// Chạy từ gốc repo:  node kho-rules/hinh/lo/k9-hk2-so-tay/xem.mjs            (cả sổ tay)
//                    node kho-rules/hinh/lo/k9-hk2-so-tay/xem.mjs c          (chỉ bo-de.md + c.md — trạm soát phần của mình)
// Chỉ đọc file, không đụng DB.
import { existsSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { kiemSvg } from '../../../../scripts/anh/nhan_khong_de.mjs'
import { dungSoTay } from '../../../../scripts/so-tay/xem.mjs'

const DAY = dirname(fileURLToPath(import.meta.url))
const THU_TU = ['bo-de', 'a1', 'a2', 'a7', 'b1', 'b2', 'b7', 'c', 'c6', 'd', 'd3', 'ef']
const chon = process.argv[2] ? [...new Set(['bo-de', ...process.argv[2].split(',')])] : THU_TU
const nguon = chon.filter((n) => existsSync(join(DAY, n + '.md'))).map((n) => n + '.md')
const hinh = {}, loiHinh = []
for (const f of readdirSync(DAY).filter((f) => /^hinh-.*\.mjs$/.test(f))) {
  if (process.argv[2] && f !== 'hinh-them.mjs' && !chon.includes(f.slice(5, -4))) continue   // hinh-them.mjs = hình của a7, b7, c6, d3
  const m = await import(pathToFileURL(join(DAY, f)).href)
  for (const v of Object.values(m)) if (v && typeof v === 'object') for (const [id, svg] of Object.entries(v)) {
    if (hinh[id]) loiHinh.push('trùng id hình ' + id)
    hinh[id] = svg
    const l = kiemSvg(svg); if (l.length) loiHinh.push(`${id}: ${JSON.stringify(l).slice(0, 160)}`)
  }
}
function doiTro(md) {
  const so = new Map(); let bt = null, k = 0, n = 0
  for (const d of md.split(/\n[ \t]*\n/).map((x) => x.trim())) {
    const h = d.match(/^### [\d.]+ Bài toán ([A-F]\d)\b/); if (h) { bt = h[1]; k = 0; continue }
    if (d === '[ĐẾM CÂU LẠI]') { n = 0; continue }
    if (/^##VD\s*$/m.test(d.split('\n')[0])) { n++; k++; if (bt) so.set(`${bt}.${k}`, n) }
  }
  const hong = new Set()
  const ra = md.replace(/@([A-F]\d\.\d+)/g, (m, x) => so.has(x) ? String(so.get(x)) : (hong.add(x), '?'))
  if (hong.size) console.log('⚠ Trỏ câu hỏng:', [...hong].join(' '))
  return ra
}
dungSoTay({
  thuMuc: DAY, nguon,
  ra: process.argv[2] ? `so-tay-hinh-9-hk2-thu-${process.argv[2].replace(/,/g, '-')}.html` : 'so-tay-hinh-9-hk2.html',
  canh: process.argv[2] ? `thu-${process.argv[2].replace(/,/g, '-')}.html` : 'so-tay-hinh-9-hk2.html',
  title: 'Sổ tay Hình học kì 2 — Toán 9 (bản xem thử)',
  biaTieuDe: 'SỔ TAY HÌNH HỌC KÌ 2',
  biaPhu: 'Toán 9 · Đường tròn — góc nội tiếp — tứ giác nội tiếp · bản xem thử (chưa ghi vào hệ thống)',
  hinh, mucLuc: true, suaNguon: doiTro,
})
if (loiHinh.length) console.log('⚠ Hình lỗi:', loiHinh)
else console.log('Hình: ' + Object.keys(hinh).length + ', kiemSvg 0 lỗi')
