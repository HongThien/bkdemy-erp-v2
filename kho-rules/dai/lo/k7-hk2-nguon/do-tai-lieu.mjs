// Liệt kê tài liệu Toán 7 ở Kho đề thi có liên quan học kì 2 (chỉ đọc). node kho-rules/dai/lo/k7-hk2-nguon/do-tai-lieu.mjs
import fs from 'node:fs'; import pg from 'pg'
const url = process.env.DATABASE_URL_RO ?? fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: url, statement_timeout: 60000 }); await c.connect(); await c.query('set default_transaction_read_only=on')
const r = (await c.query(`select t.id, t.ten, public._de_thi_nam_hoc(t.cau_hinh, t.ten) nam, t.cau_hinh, t.created_at::date,
  count(*) filter (where x.kho='dai' and not x.xoa) dai, count(*) filter (where x.kho<>'dai') khac
  from tai_lieu t left join lateral public.fn_de_thi_cau(t.id) x on true where t.loai='de_thi' and t.mon='Toán' and t.khoi='7' group by t.id order by t.ten`)).rows
for (const x of r) console.log([x.id.slice(0,8), x.nam, x.dai, x.khac, x.ten, JSON.stringify(x.cau_hinh).slice(0,160)].join(' | '))
console.log(r.length); await c.end()
