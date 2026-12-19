// Câu HÌNH trong các đề Hà Nội ở Kho đề thi: chỉ để nhận ra bộ sách (hình khối, tam giác bằng nhau…). CHỈ ĐỌC. → hinh-de.json (không commit)
import fs from 'node:fs'; import pg from 'pg'
const O = 'kho-rules/dai/lo/k7-hk2-nguon/'
const url = process.env.DATABASE_URL_RO ?? fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: url, statement_timeout: 50000 }); await c.connect(); await c.query('set default_transaction_read_only=on')
const tl = JSON.parse(fs.readFileSync(O + 'tai-lieu.json', 'utf8')).filter((t) => t.dung)
const ch = (await c.query("select cau_hinh from tai_lieu where id=$1", [tl[0].id])).rows[0]; console.log(JSON.stringify(ch.cau_hinh?.deThi).slice(0, 400))
const r = (await c.query(`select t.id de, x.stt, x.kho, x.ma_cau, q.noi_dung from unnest($1::uuid[]) t(id) cross join lateral public.fn_de_thi_cau(t.id) x left join hinh_hoc_cau_hoi q on q.ma_cau=x.ma_cau where not x.xoa and x.kho<>'dai'`, [tl.map((t) => t.id)])).rows
const bs = (await c.query(`select id, cau_hinh->'deThi' d from tai_lieu where id=any($1)`, [tl.map((t) => t.id)])).rows
await c.end(); const M = new Map(tl.map((t) => [t.id, t.ma]))
fs.writeFileSync(O + 'hinh-de.json', JSON.stringify({ cau: r.map((x) => ({ ...x, de: M.get(x.de) })), de_thi: Object.fromEntries(bs.map((x) => [M.get(x.id), x.d])) }))
console.log(r.length, 'câu Hình, có chữ', r.filter((x) => x.noi_dung).length, new Set(r.map((x) => x.kho)), Object.keys(bs[0].d ?? {}))
