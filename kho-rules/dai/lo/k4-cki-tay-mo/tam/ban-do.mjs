// Xuất bản đồ mới K4 (nhánh Toán) ra ban-do-k4.md cho lô k4-cki-tay-mo. CHỈ ĐỌC DB.
//   node kho-rules/dai/lo/k4-cki-tay-mo/tam/ban-do.mjs
import pg from 'pg'
import fs from 'node:fs'
process.loadEnvFile('.env')
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RO ?? process.env.DATABASE_URL }); await c.connect()
await c.query('begin read only')
const rows = (await c.query(`
  select cd.id cd_id, cd.ten chu_de, cdx.ten chuyen_de, n.ten nhom, d.id, d.ten, d.mo_ta, d.ly_thuyet, d.vi_du
    from dai_bdm_dang_bai d
    join dai_bdm_nhom n on n.id = d.nhom_id
    join dai_bdm_chu_de cd on cd.id = n.chu_de_id
    join dai_bdm_chuyen_de cdx on cdx.id = n.chuyen_de_id
    left join dai_bdm_o o on o.chu_de_id = n.chu_de_id and o.chuyen_de_id = n.chuyen_de_id
   where cd.khoi = '4' and cd.nhanh = 'toan'
   order by cd.thu_tu, o.thu_tu, n.thu_tu, d.thu_tu`)).rows
await c.query('rollback'); await c.end()
const mot = (s) => (s ?? '').trim()
const out = [`# Bản đồ mới K4 (nhánh Toán) — ${rows.length} dạng · xuất ${new Date().toISOString().slice(0, 10)}`, '']
let cd0 = '', cdx0 = '', n0 = ''
for (const r of rows) {
  if (r.chu_de !== cd0) { out.push(`## Chủ đề ${r.cd_id}: ${r.chu_de}`, ''); cd0 = r.chu_de; cdx0 = ''; n0 = '' }
  if (r.chuyen_de !== cdx0) { out.push(`### Chuyên đề: ${r.chuyen_de}`, ''); cdx0 = r.chuyen_de; n0 = '' }
  if (r.nhom !== n0) { out.push(`#### Nhóm: ${r.nhom}`, ''); n0 = r.nhom }
  out.push(`##### ${r.id} — ${r.ten}`)
  if (mot(r.mo_ta)) out.push(`- Mô tả: ${mot(r.mo_ta).replace(/\r?\n/g, ' ')}`)
  if (mot(r.ly_thuyet)) out.push(`- Lý thuyết:`, mot(r.ly_thuyet))
  if (mot(r.vi_du)) out.push(`- Ví dụ:`, mot(r.vi_du))
  out.push('')
}
fs.writeFileSync('kho-rules/dai/lo/k4-cki-tay-mo/ban-do-k4.md', out.join('\n'))
console.log(rows.length, 'dạng ·', new Set(rows.map((r) => r.chu_de)).size, 'chủ đề')
