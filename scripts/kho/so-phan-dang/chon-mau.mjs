// SỔ PHÂN DẠNG — chọn câu MẪU (nhãn người, giấu nhãn) trộn vào một lượt để đo độ đúng. CHỈ ĐỌC DB.
//   node scripts/kho/so-phan-dang/chon-mau.mjs <khoi> <thư mục lượt> [số câu = 40]
// Lấy câu Đại của khối có dạng do NGƯỜI gán (dai_bdm_gan_cau nguon 'nguoi'), không phải Đúng/Sai, KHÔNG xuất hiện trong
// _cau-mau/ của sổ (người viết sổ đã thấy câu đó ⇒ không còn "mù"), không nằm trong lô gốc của lượt. Chia đều theo chủ đề.
// Ghi <lượt>/goc/lo-99.json (khuôn lô gốc, không lộ nhãn) + <lượt>/mau.json { ma_cau: NDB } — truyền cho buoc2-gop.mjs.
import pg from 'pg'
import fs from 'node:fs'
import path from 'node:path'

const [khoi, luot, nArg] = process.argv.slice(2)
if (!khoi || !luot) { console.error('Dùng: node chon-mau.mjs <khoi> <thư mục lượt> [số câu]'); process.exit(2) }
const n = +(nArg ?? 40)
const so = path.join('kho-rules', 'dai', 'so-phan-dang', 'k' + khoi)
const daThay = new Set()
for (const f of fs.readdirSync(path.join(so, '_cau-mau'))) for (const m of fs.readFileSync(path.join(so, '_cau-mau', f), 'utf8').matchAll(/\b(T\d{9,})\b/g)) daThay.add(m[1])
for (const f of fs.readdirSync(so).filter((x) => /^NCD\d+\.md$|^_mau-thuan\.md$/.test(x))) for (const m of fs.readFileSync(path.join(so, f), 'utf8').matchAll(/\b(T\d{9,})\b/g)) daThay.add(m[1])
const goc = path.join(luot, 'goc')
for (const f of fs.readdirSync(goc).filter((x) => /^lo-\d+\.json$/.test(x) && x !== 'lo-99.json')) for (const r of JSON.parse(fs.readFileSync(path.join(goc, f), 'utf8'))) daThay.add(r.ma_cau)

const env = fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RO ?? env }); await c.connect()
await c.query('begin read only')
const rows = (await c.query(`
  select g.ma_cau, g.dang_bai_id, n.chu_de_id, q.loai_cau loai, q.noi_dung de, q.lua_chon, q.menh_de, q.dap_an, q.loi_giai, (q.anh_de is not null) co_hinh
    from dai_bdm_gan_cau g join dai_bdm_dang_bai d on d.id = g.dang_bai_id join dai_bdm_nhom n on n.id = d.nhom_id
    join dai_bdm_chu_de cd on cd.id = n.chu_de_id and cd.khoi = $1 and cd.nhanh = 'toan'
    join dai_cau_hoi q on q.ma_cau = g.ma_cau and q.xoa_at is null and q.loai_cau is distinct from 'dung_sai'
   where g.nguon = 'nguoi'
   order by md5(g.ma_cau || 'mau0712')`, [khoi])).rows
await c.query('rollback'); await c.end()

// mỗi câu một nhãn (câu người gán 2 dạng ⇒ bỏ, không làm mẫu được)
const dem = new Map(); for (const r of rows) dem.set(r.ma_cau, (dem.get(r.ma_cau) ?? 0) + 1)
const theoCd = new Map()
for (const r of rows) if (dem.get(r.ma_cau) === 1 && !daThay.has(r.ma_cau)) (theoCd.get(r.chu_de_id) ?? theoCd.set(r.chu_de_id, []).get(r.chu_de_id)).push(r)
const chon = []
for (let vong = 0; chon.length < n && [...theoCd.values()].some((a) => a.length > vong); vong++)
  for (const a of theoCd.values()) if (a[vong] && chon.length < n) chon.push(a[vong])
const lo = chon.map((r) => {
  const o = { ma_cau: r.ma_cau, loai: r.loai, de: r.de }
  if (r.lua_chon) o.lua_chon = r.lua_chon
  if (r.menh_de) o.menh_de = r.menh_de
  if (r.dap_an) o.dap_an = r.dap_an
  o.loi_giai = r.loi_giai
  if (r.co_hinh) o.co_hinh = true
  return o
})
fs.writeFileSync(path.join(goc, 'lo-99.json'), JSON.stringify(lo, null, 1))
fs.writeFileSync(path.join(luot, 'mau.json'), JSON.stringify(Object.fromEntries(chon.map((r) => [r.ma_cau, r.dang_bai_id])), null, 1))
const tk = {}; for (const r of chon) tk[r.chu_de_id] = (tk[r.chu_de_id] ?? 0) + 1
console.log(`✔ K${khoi} mẫu ${chon.length} câu (nhãn người, chưa lộ cho người viết sổ) · ${Object.entries(tk).map(([k, v]) => k + ' ' + v).join(' · ')}`)
