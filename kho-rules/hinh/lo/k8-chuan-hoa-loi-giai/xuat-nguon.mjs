// Xuất NGUỒN HIỆN TẠI (đọc DB, không ghi) của các bài nhiều ý một chuyên đề ra file làm việc nguon/<BAI>.md + ảnh đề nguon/<BAI>-de.png
// để soạn lại lời giải khuôn Bước. Chạy từ gốc repo: node kho-rules/hinh/lo/k8-chuan-hoa-loi-giai/xuat-nguon.mjs [HH00173]
import pg from 'pg'
import fs from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const DANG = process.argv[2] ?? 'HH00173'
const thuMuc = dirname(fileURLToPath(import.meta.url))
const ra = join(thuMuc, 'nguon'); fs.mkdirSync(ra, { recursive: true })
const env = Object.fromEntries(fs.readFileSync('.env', 'utf8').split(/\r?\n/).filter((l) => l.includes('=') && !l.startsWith('#'))
  .map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).replace(/^"|"$/g, '')]))
const c = new pg.Client({ connectionString: env.DATABASE_URL_RO || env.DATABASE_URL }); await c.connect()
const bais = (await c.query(`select y.ma_bai_y, y.ma_cau_goc, y.loi_dan, y.anh_de from hinh_hoc_bai_y y where y.dang_chinh=$1 and y.xoa_at is null order by 1`, [DANG])).rows
for (const b of bais) {
  const cau = (await c.query(`select ma_cau, nhan_y, da_biet, cau_hoi_y, loi_giai from hinh_hoc_cau_hoi where bai_y=$1 and xoa_at is null order by nhan_y`, [b.ma_bai_y])).rows
  const goc = (await c.query(`select ma_cau, noi_dung, loi_giai, anh_de from hinh_hoc_cau_hoi where ma_cau=$1`, [b.ma_cau_goc])).rows[0]
  let s = `# ${b.ma_bai_y} — NGUỒN HIỆN TẠI trên ERP (chỉ để đọc, đừng sửa file này)\n\n## Lời dẫn\n${b.loi_dan}\n\nẢnh đề: ${b.anh_de ?? goc?.anh_de ?? '(không có)'}\n`
  for (const q of cau) s += `\n## Ý ${q.nhan_y} — ${q.ma_cau}\nĐã biết: ${q.da_biet ?? '(không)'}\nCâu hỏi: ${q.cau_hoi_y}\n\n### Lời giải hiện tại\n${q.loi_giai}\n`
  if (goc) s += `\n## CÂU GỐC ${goc.ma_cau}\n### Đề\n${goc.noi_dung}\n\n### Lời giải hiện tại\n${goc.loi_giai}\n`
  fs.writeFileSync(join(ra, `${b.ma_bai_y}.md`), s)
  const url = b.anh_de ?? goc?.anh_de
  if (url) { const r = await fetch(url); if (r.ok) fs.writeFileSync(join(ra, `${b.ma_bai_y}-de.png`), Buffer.from(await r.arrayBuffer())) }
  console.log('✔', b.ma_bai_y, cau.length, 'ý', url ? '+ảnh' : '')
}
// câu ĐƠN của dạng (không thuộc bài nhiều ý, không phải câu gốc) ⇒ nguon/DON-<dạng>.md + ảnh đề từng câu
const don = (await c.query(`select ma_cau, noi_dung, loi_giai, anh_de from hinh_hoc_cau_hoi q where dang_chinh=$1 and bai_y is null and xoa_at is null
  and not exists(select 1 from hinh_hoc_bai_y x where x.ma_cau_goc=q.ma_cau) order by ma_cau`, [DANG])).rows
if (don.length) {
  let s = `# DON-${DANG} — câu ĐƠN, NGUỒN HIỆN TẠI trên ERP (chỉ để đọc). Soạn vào DON-${DANG}.md, hình vào hinh-DON-${DANG}.mjs\n`
  for (const q of don) {
    s += `\n## ${q.ma_cau}\nẢnh đề: nguon/DON-${DANG}-${q.ma_cau}-de.png\n### Đề\n${q.noi_dung}\n\n### Lời giải hiện tại\n${q.loi_giai}\n`
    if (q.anh_de) { const r = await fetch(q.anh_de); if (r.ok) fs.writeFileSync(join(ra, `DON-${DANG}-${q.ma_cau}-de.png`), Buffer.from(await r.arrayBuffer())) }
  }
  fs.writeFileSync(join(ra, `DON-${DANG}.md`), s); console.log('✔ DON-' + DANG, don.length, 'câu đơn')
}
await c.end()
