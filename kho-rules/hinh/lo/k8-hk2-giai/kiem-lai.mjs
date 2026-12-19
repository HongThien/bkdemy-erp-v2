// Đọc lại kho sau khi ghi + gắn hình: lời giải và đề từng ý khớp chữ, hình đề / hình lời giải tải về khớp từng byte, đều chờ duyệt, câu gốc còn nguyên. Chỉ đọc.
// node --env-file=.env kho-rules/hinh/lo/k8-hk2-giai/kiem-lai.mjs <thư mục đã xuất bằng xuat-hinh.mjs>
import fs from 'node:fs'
import pg from 'pg'
import katex from 'katex'
import { GIAI, BAI_GOC, MA9 } from './de-kho.mjs'
const RA = process.argv[2], MA = JSON.parse(fs.readFileSync(new URL('ma-tach.json', import.meta.url), 'utf8')), M = [...MA, ...MA9], L = []
const lg = new Map(GIAI.map((g) => [g.id + '.' + g.y, g.chu])), B = new Map(BAI_GOC.map((b) => [b.id, b]))
const c = new pg.Client({ connectionString: process.env.DATABASE_URL, statement_timeout: 40000 }); await c.connect(); await c.query('set default_transaction_read_only=on')
const q = async (s, p) => (await c.query(s, p)).rows
const bai = new Map((await q('select * from hinh_hoc_bai_y where ma_bai_y = any($1) and xoa_at is null', [M.map((m) => m.bai)])).map((r) => [r.ma_bai_y, r]))
const cau = new Map((await q('select * from hinh_hoc_cau_hoi where bai_y = any($1) and xoa_at is null', [M.map((m) => m.bai)])).map((r) => [r.ma_cau, r]))
const goc = (await q('select count(*)::int n, count(*) filter (where xoa_at is null and not da_duyet and not rut_khoi_kho and loi_giai is null and bai_y is null)::int nguyen from hinh_hoc_cau_hoi where ma_cau = any($1)', [MA.map((m) => m.goc)]))[0]
await c.end()
const viec = []; let y = 0, ct = 0
for (const m of M) {
  const r = bai.get(m.bai), b = B.get(m.id)
  if (!r || !r.anh_de || (b && (r.loi_dan !== b.loi_dan || r.ma_cau_goc !== b.goc))) { L.push(m.id + ' bài'); continue }
  if (b) viec.push([r.anh_de, `${RA}/de/${m.bai}.png`, m.id + ' hình đề'])
  for (const [n, hhc] of Object.entries(m.y)) {
    const x = cau.get(hhc), v = b?.y.find((t) => t.nhan === n); y++
    if (!x || x.bai_y !== m.bai || x.nhan_y !== n || x.loi_giai !== lg.get(m.id + '.' + n) || (v && x.cau_hoi_y !== v.hoi) || x.anh_de !== r.anh_de || x.da_duyet || x.dang_chinh !== 'HH08000000') { L.push(`${m.id}.${n} chữ / trạng thái`); continue }
    if (x.anh_dap_an) viec.push([x.anh_dap_an, `${RA}/lg/${hhc}_lg.png`, `${m.id}.${n} hình lời giải`]); else L.push(`${m.id}.${n} thiếu hình lời giải`)
    for (const t of (x.noi_dung + '\n' + x.loi_giai).match(/\$[^$]+\$/g) ?? []) { ct++; try { katex.renderToString(t.slice(1, -1), { throwOnError: true, strict: false }) } catch { L.push(`${m.id}.${n} công thức hỏng ${t}`) } }
  }
}
const so = viec.length
await Promise.all(Array.from({ length: 16 }, async () => { for (let v; (v = viec.pop());) { try { const a = Buffer.from(await (await fetch(v[0])).arrayBuffer()); if (!a.equals(fs.readFileSync(v[1]))) L.push(v[2] + ' lệch') } catch (e) { L.push(v[2] + ' không tải được ' + e.message) } } }))
console.log(`${M.length} bài, ${y} ý (trong kho ${cau.size}) · ${so} hình tải về · ${ct} công thức · câu gốc còn nguyên ${goc.nguyen}/${goc.n} · sai: ${L.length ? L.slice(0, 20).join(', ') : 'không'}`)
if (L.length || y !== cau.size) process.exitCode = 1
