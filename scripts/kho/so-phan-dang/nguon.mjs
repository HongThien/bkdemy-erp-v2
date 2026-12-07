// SỔ PHÂN DẠNG — bước nguồn (CHỈ ĐỌC DB). Thùy 07/12: bản đồ đọc trọn MỘT lần để viết sổ; trạm phân dạng chỉ đọc sổ.
//   node scripts/kho/so-phan-dang/nguon.mjs <khoi> [--nhanh toan,hgt]
//   --nhanh: nhánh bản đồ Đại lấy vào sổ (mặc định 'toan' — như K6–K9). K10–12 có chủ đề nhánh 'hgt' (Véc tơ K10, Toạ độ không gian K12) ⇒ '--nhanh toan,hgt'.
// Ghi kho-rules/dai/so-phan-dang/k<khoi>/_nguon/<NCD>.md (nguyên văn mô tả + lý thuyết + ví dụ từng dạng của MỘT chủ đề nhánh Toán)
//   + van-tay.json {NCD: md5 nội dung bản đồ của chủ đề} — so với vân tay ghi trong đầu sổ để biết sổ nào đã cũ.
import pg from 'pg'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

const khoi = process.argv[2]
const iNh = process.argv.indexOf('--nhanh')
const nhanh = iNh > 0 ? process.argv[iNh + 1].split(',').map((x) => x.trim()).filter(Boolean) : ['toan']
if (!khoi) { console.error('Dùng: node scripts/kho/so-phan-dang/nguon.mjs <khoi>'); process.exit(2) }
const env = fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RO ?? env }); await c.connect()
await c.query('begin read only')
const rows = (await c.query(`
  select cd.id cd_id, cd.ten chu_de, cd.nhanh, cdx.mo_ta cdx_mo_ta, cdx.ten chuyen_de, n.ten nhom, n.mo_ta nhom_mo_ta, n.ly_thuyet nhom_lt,
         d.id, d.ten, d.mo_ta, d.ly_thuyet, d.vi_du
    from dai_bdm_dang_bai d
    join dai_bdm_nhom n on n.id = d.nhom_id
    join dai_bdm_chu_de cd on cd.id = n.chu_de_id
    join dai_bdm_chuyen_de cdx on cdx.id = n.chuyen_de_id
    left join dai_bdm_o o on o.chu_de_id = n.chu_de_id and o.chuyen_de_id = n.chuyen_de_id
   where cd.khoi = $1 and cd.nhanh = any($2)
   order by cd.thu_tu, ${nhanh.length > 1 ? 'cd.id, ' : ''}o.thu_tu, n.thu_tu, d.thu_tu`, [khoi, nhanh])).rows
await c.query('rollback'); await c.end()

const goc = path.join('kho-rules', 'dai', 'so-phan-dang', 'k' + khoi)
fs.mkdirSync(path.join(goc, '_nguon'), { recursive: true })
const co = (x) => (x ?? '').trim() !== ''
const mot = (s) => (s ?? '').trim().replace(/\r?\n/g, ' ')
const theoCd = new Map()
for (const r of rows) { if (!theoCd.has(r.cd_id)) theoCd.set(r.cd_id, []); theoCd.get(r.cd_id).push(r) }
const vanTay = {}
let stt = 0
for (const [id, ds] of theoCd) {
  stt++
  const md = [`# Nguồn bản đồ — K${khoi} · Chủ đề ${String(stt)}: ${ds[0].chu_de} (${id})${ds[0].nhanh !== 'toan' ? ` · nhánh ${ds[0].nhanh}` : ''} · ${ds.length} dạng`, '']
  
  let nh = ''; const nhDa = new Set()
  for (const d of ds) {
    const k = `${d.chuyen_de} › ${d.nhom}`
    if (k !== nh) { md.push(`## ${k}${co(d.cdx_mo_ta) && !nhDa.has(d.chuyen_de) ? ` [chuyên đề: ${mot(d.cdx_mo_ta)}]` : ''}${co(d.nhom_mo_ta) ? ` — ${mot(d.nhom_mo_ta)}` : ''}`, ''); nh = k; nhDa.add(d.chuyen_de); if (co(d.nhom_lt)) md.push(`Lý thuyết nhóm: ${mot(d.nhom_lt)}`, '') }
    md.push(`### ${d.id} · ${d.ten}`)
    const thieu = [!co(d.mo_ta) && 'mô tả', !co(d.ly_thuyet) && !co(d.nhom_lt) && 'lý thuyết', !co(d.vi_du) && 'ví dụ'].filter(Boolean)
    if (thieu.length) md.push(`- ⚠ Bản đồ THIẾU: ${thieu.join(', ')}`)
    if (co(d.mo_ta)) md.push(`- Mô tả: ${mot(d.mo_ta)}`)
    if (co(d.ly_thuyet)) md.push(`- Lý thuyết: ${mot(d.ly_thuyet)}`)
    if (co(d.vi_du)) md.push(`- Ví dụ: ${mot(d.vi_du)}`)
    md.push('')
  }
  const txt = md.join('\n')
  fs.writeFileSync(path.join(goc, '_nguon', `${id}.md`), txt)
  vanTay[id] = crypto.createHash('md5').update(JSON.stringify(ds.map((d) => [d.id, d.ten, d.chuyen_de, d.nhom, d.nhom_mo_ta, d.nhom_lt, d.mo_ta, d.ly_thuyet, d.vi_du]))).digest('hex').slice(0, 12)
  console.log(`${id} · ${ds[0].chu_de}: ${ds.length} dạng · ${(Buffer.byteLength(txt) / 1024).toFixed(0)} KB · vân tay ${vanTay[id]}`)
}
fs.writeFileSync(path.join(goc, 'van-tay.json'), JSON.stringify(vanTay, null, 1))
