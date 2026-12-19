// do-de-trung.mjs <ds.json> — đề sắp ghi có trùng một đề ĐÃ CÓ trong Kho đề thi (dưới tên khác) không: đếm câu Đại giống ≥0,9. Chỉ đọc DB.
import fs from 'node:fs'; import pg from 'pg'
const D = 'kho-rules/dai/lo/dot-1219-hk2/', V = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), k = V[0].k
const c = new pg.Client({ connectionString: process.env.DATABASE_URL, statement_timeout: 50000 }); await c.connect()
const w = (s) => new Set((s || '').normalize('NFC').toLowerCase().replace(/\\[a-z]+/g, ' ').match(/[\p{L}\d]+/gu) || [])
const { rows: Q } = await c.query(`select q.ma_cau, q.noi_dung, array_agg(distinct t.ten) ten from tai_lieu t join tai_lieu_phan p on p.tai_lieu_id = t.id join tai_lieu_cau tc on tc.phan_id = p.id join dai_cau_hoi q on q.ma_cau = tc.ma_cau where t.loai = 'de_thi' and t.khoi = $1 group by 1, 2`, [k])
await c.end(); console.log(Q.length, 'câu Đại của đề K' + k)
for (const q of Q) q.w = w(q.noi_dung)
const g = (a, b) => { let n = 0; for (const x of a) if (b.has(x)) n++; return (2 * n) / (a.size + b.size || 1) }
for (const v of V) { const p = `${D}soan/${v.ma}.soan.md`; if (!fs.existsSync(p)) continue; const t = fs.readFileSync(p, 'utf8').replace(/\r/g, ''), ten = t.match(/# ĐỀ \| (.*)/)[1], dem = {}; let n = 0
  for (const b of t.split(/^### /m).slice(1)) { if (!/kho=dai/.test(b.split('\n')[0])) continue; n++; const de = w((b.match(/\*\*Đề:\*\* ([\s\S]*?)(?=\n\*\*|\n\n|$)/) || [])[1]), co = new Set(); for (const q of Q) if (g(de, q.w) > 0.9) q.ten.forEach((x) => co.add(x)); for (const x of co) dem[x] = (dem[x] || 0) + 1 }
  const top = Object.entries(dem).filter(([x]) => x !== ten).sort((a, b) => b[1] - a[1])[0]; if (top && top[1] >= 3) console.log(`${v.ma} ${top[1]}/${n} «${ten}» ⇔ «${top[0]}»`) }
