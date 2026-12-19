// CHỈ ĐỌC DB: mỗi đề lớp 8 HK2 hỏi Hình phần nào (Thalès, phân giác, đường trung bình, đồng dạng, Pythagore, tứ giác) ⇒ hinh-de.json, dùng để đoán sách (sach.mjs)
import pg from 'pg'
import fs from 'node:fs'
const env = fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RO ?? env }); await c.connect(); await c.query('begin read only'); await c.query("set local statement_timeout='120s'")
const de = JSON.parse(fs.readFileSync('kho-rules/dai/lo/k8-hk2-nguon/de.json', 'utf8')), ra = {}
const K = { thales: /thal[eèé]s|ta-?l[eé]t|tỉ số .{0,20}đoạn thẳng|đoạn thẳng tỉ lệ/i, phan_giac: /phân giác/i, trung_binh: /đường trung bình/i, dong_dang: /đồng dạng|∽|\\sim|\\backsim/i, pytago: /pyt(h)?ago/i, tu_giac: /hình (bình hành|thoi|chữ nhật|vuông|thang)/i }
for (const d of de) { const o = { so: 0 }; for (const k in K) o[k] = 0
  const ds = (await c.query(`select c.ma_cau, c.kho, to_jsonb(c) j from fn_de_thi_cau($1) c where not c.xoa and c.kho ~ 'hinh'`, [d.id])).rows
  let t = []; for (const kho of new Set(ds.map((x) => x.kho))) { const bang = kho === 'hinh_hoc' ? 'hinh_hoc_cau_hoi' : null; if (bang) t = t.concat((await c.query(`select noi_dung || ' ' || coalesce(lua_chon::text,'') || ' ' || coalesce(loi_giai,'') s from ${bang} where ma_cau = any($1)`, [ds.filter((x) => x.kho === kho).map((x) => x.ma_cau)])).rows.map((r) => r.s)); else t = t.concat(ds.filter((x) => x.kho === kho).map((x) => JSON.stringify(x.j))) }
  for (const s of t) { o.so++; for (const k in K) if (K[k].test(s)) o[k]++ } ra[d.id.slice(0, 8)] = o }
await c.query('rollback'); await c.end(); fs.writeFileSync(new URL('hinh-de.json', import.meta.url), JSON.stringify(ra))
