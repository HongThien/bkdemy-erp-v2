// GHI "Sổ tay kiến thức học kì 1" (Toán 9) vào DB: 1 tài liệu Chuyên đề + 4 Phần + các MỤC VĂN BẢN (loai_phan 'van_ban', mig 202612021605).
// Nguồn: so-tay-hk1.md. Mặc định CHỈ KIỂM (không ghi). Ghi thật: node kho-rules/dai/lo/k9-so-tay-hk1/ghi.mjs --ghi
// Tự chặn: đoạn thiếu thẻ, ví dụ thiếu "Bài giải:", tài liệu trùng tên đã có (không ghi đè, không ghi lần hai).
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import pg from 'pg'
import { HINH } from './hinh.mjs'

const GHI = process.argv.includes('--ghi')
const TEN = 'Sổ tay kiến thức học kì 1', MON = 'Toán', KHOI = '9'
const TEN_PHAN = {
  'PHẦN 1. CĂN THỨC': 'Phần 1. Căn thức',
  'PHẦN 2. GIẢI BÀI TOÁN BẰNG CÁCH LẬP PHƯƠNG TRÌNH, HỆ PHƯƠNG TRÌNH': 'Phần 2. Giải bài toán bằng cách lập phương trình, hệ phương trình',
  'PHẦN 3. GIẢI BÀI TOÁN BẰNG CÁCH LẬP BẤT PHƯƠNG TRÌNH': 'Phần 3. Giải bài toán bằng cách lập bất phương trình',
  'PHẦN 4. ĐỘ DÀI CUNG TRÒN. DIỆN TÍCH HÌNH QUẠT, HÌNH VÀNH KHĂN': 'Phần 4. Độ dài cung tròn. Diện tích hình quạt, hình vành khăn',
}
const THE = ['##PP', '##VD', '##TC', '##CY', '##NX', '##ĐN', '##ĐL']

const thuMuc = dirname(fileURLToPath(import.meta.url))
const nguon = readFileSync(join(thuMuc, 'so-tay-hk1.md'), 'utf8').replace(/\r\n/g, '\n')
const loi = []
const phans = []   // [{ tieu_de, muc: [{ tieu_de, noi_dung }] }]
for (const doan of nguon.split(/\n[ \t]*\n/).map((d) => d.trim()).filter(Boolean)) {
  if (doan.startsWith('# ')) {
    const t = TEN_PHAN[doan.slice(2)]
    if (!t) loi.push('Phần chưa có tên hiển thị: ' + doan)
    phans.push({ tieu_de: t ?? doan.slice(2), muc: [] }); continue
  }
  const p = phans[phans.length - 1]
  if (!p) { loi.push('Đoạn nằm ngoài mọi Phần: ' + doan.slice(0, 50)); continue }
  if (doan.startsWith('### ')) { p.muc.push({ tieu_de: doan.slice(4).trim(), doan: [] }); continue }
  const m = p.muc[p.muc.length - 1]
  if (!m) { loi.push('Đoạn nằm ngoài mọi mục: ' + doan.slice(0, 50)); continue }
  const mh = doan.match(/^\[HÌNH: ([a-z-]+)\]$/)
  if (mh) {
    if (!HINH[mh[1]]) { loi.push('Thiếu hình ' + mh[1]); continue }
    m.doan.push(`![](data:image/svg+xml;base64,${Buffer.from(HINH[mh[1]], 'utf8').toString('base64')})`); continue
  }
  const dong = doan.split('\n')
  if (!THE.some((k) => dong[0].startsWith(k))) loi.push(`[${m.tieu_de}] đoạn thiếu thẻ: ${doan.slice(0, 50)}`)
  if (dong[0].startsWith('##VD') && !dong.some((l) => /^Bài giải:/.test(l))) loi.push(`[${m.tieu_de}] ví dụ thiếu "Bài giải:"`)
  if (dong.length < 2) loi.push(`[${m.tieu_de}] khối rỗng: ${doan}`)
  if ((doan.split('$').length - 1) % 2) loi.push(`[${m.tieu_de}] số dấu $ lẻ: ${doan.slice(0, 50)}`)
  m.doan.push(doan)
}
for (const p of phans) for (const m of p.muc) { m.noi_dung = m.doan.join('\n\n'); if (!m.noi_dung.trim()) loi.push('Mục rỗng: ' + m.tieu_de) }
console.log(phans.map((p) => `${p.tieu_de} — ${p.muc.length} mục`).join('\n'))
if (loi.length) { console.error('❌ KHÔNG GHI — còn lỗi:\n' + loi.join('\n')); process.exit(1) }
if (!GHI) { console.log('\nChỉ kiểm, CHƯA ghi. Thêm --ghi để ghi DB.'); process.exit(0) }

const env = Object.fromEntries(readFileSync('.env', 'utf8').split(/\r?\n/).filter((l) => l.includes('=') && !l.trim().startsWith('#')).map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]))
const db = new pg.Client({ connectionString: process.env.DATABASE_URL ?? env.DATABASE_URL, ssl: { rejectUnauthorized: false } })
await db.connect()
try {
  await db.query('begin')
  const co = (await db.query(`select id from tai_lieu where loai = 'chuyen_de' and ten = $1 and mon = $2 and khoi = $3`, [TEN, MON, KHOI])).rows
  if (co.length) throw new Error(`Đã có tài liệu "${TEN}" (${co[0].id}) — không ghi lần hai. Sửa nội dung thì sửa trên builder Chuyên đề.`)
  const tl = (await db.query(
    `insert into tai_lieu (loai, ten, mon, khoi, ban_do, cau_hinh) values ('chuyen_de', $1, $2, $3, 'moi', '{"hienHS": true}'::jsonb) returning id`, [TEN, MON, KHOI])).rows[0].id
  let tt = 0, soMuc = 0
  for (const p of phans) {
    const b = (await db.query(`insert into tai_lieu_phan (tai_lieu_id, thu_tu, loai_phan, tieu_de) values ($1, $2, 'buoi', $3) returning id`, [tl, tt++, p.tieu_de])).rows[0].id
    for (const m of p.muc) {
      await db.query(`insert into tai_lieu_phan (tai_lieu_id, thu_tu, loai_phan, cha_id, tieu_de, noi_dung, hien_lt) values ($1, $2, 'van_ban', $3, $4, $5, false)`, [tl, tt++, b, m.tieu_de, m.noi_dung])
      soMuc++
    }
  }
  const dem = (await db.query(`select count(*) filter (where loai_phan = 'buoi') phan, count(*) filter (where loai_phan = 'van_ban') muc from tai_lieu_phan where tai_lieu_id = $1`, [tl])).rows[0]
  if (+dem.phan !== phans.length || +dem.muc !== soMuc) throw new Error('Số dòng ghi không khớp: ' + JSON.stringify(dem))
  await db.query('commit')
  console.log(`\n✔ ĐÃ GHI tài liệu ${tl}: ${dem.phan} Phần, ${dem.muc} mục, bật hiện trên app học sinh.`)
} catch (e) { await db.query('rollback'); console.error('❌ ĐÃ ROLLBACK:', e.message); process.exitCode = 1 } finally { await db.end() }
