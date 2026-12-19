// Nối tiền đề GIỮA CÁC NHÓM trong cùng mô hình (lời giải nhóm này dùng kết quả bài của nhóm kia) — màn Chuỗi đọc để ghi "dùng kết quả nhóm n"
// (Thùy 19/12: "Chuỗi là các nhóm liên kết, nhóm là các bài liên kết"). Chạy SAU ghi.mjs --ghi, chạy lại không sinh dòng trùng.
// node --env-file=.env <file này>  chạy thử (rollback) · thêm --ghi để ghi
import pg from 'pg'
import { readFileSync } from 'node:fs'
import { doc } from './ghi.mjs'
const GHI = process.argv.includes('--ghi'), { nhom, khacNhom } = doc()
const DA = JSON.parse(readFileSync(new URL('da-ghi.json', import.meta.url), 'utf8'))
const bai = new Map(nhom.flatMap((n) => n.bai).map((b) => [b.khoa, { td: [...b.td] }]))
const noi = khacNhom.map((x) => x.split('→')); for (const [a, b] of noi) bai.get(a).td.push(b)
const cap = (k, d = []) => { if (d.includes(k)) throw new Error('vòng ' + [...d, k].join('→')); const b = bai.get(k); return (b.cap ??= 1 + Math.max(0, ...b.td.map((x) => cap(x, [...d, k])))) }
const caps = [...bai.keys()].map((k) => [DA[k].ma, cap(k)])
const c = new pg.Client({ connectionString: process.env.DATABASE_URL, connectionTimeoutMillis: 15000, statement_timeout: 30000 }); await c.connect()
try {
  await c.query('begin')
  const r = await c.query(`insert into hinh_cach_tien_de(cach_id, tien_de_id)
    select g.id, t.id from unnest($1::text[], $2::text[]) x(a, b) join hinh_baitoan y on y.ma = x.a join hinh_cach_giai g on g.baitoan_id = y.id and g.la_mac_dinh join hinh_baitoan t on t.ma = x.b
     where not exists (select 1 from hinh_cach_tien_de z where z.cach_id = g.id and z.tien_de_id = t.id)`, [noi.map((x) => DA[x[0]].ma), noi.map((x) => DA[x[1]].ma)])
  const u = await c.query(`update hinh_baitoan b set cap = x.cap from unnest($1::text[], $2::int[]) x(ma, cap) where b.ma = x.ma and b.cap <> x.cap`, [caps.map((x) => x[0]), caps.map((x) => x[1])])
  const k = (await c.query(`select count(*)::int n, count(*) filter (where t.mo_hinh_id <> b.mo_hinh_id)::int khac, count(*) filter (where t.cap >= b.cap)::int cap_sai
    from hinh_cach_tien_de z join hinh_cach_giai g on g.id = z.cach_id join hinh_baitoan b on b.id = g.baitoan_id join hinh_baitoan t on t.id = z.tien_de_id where b.ma = any($1)`, [caps.map((x) => x[0])])).rows[0]
  console.log(`cần nối ${noi.length}, thêm ${r.rowCount}, đổi cấp ${u.rowCount} bài; đọc lại`, k)
  const muon = [...bai.values()].reduce((s, b) => s + b.td.length, 0)
  if (k.n !== muon || k.khac !== noi.length || k.cap_sai) throw new Error(`không khớp (muốn ${muon})`)
  await c.query(GHI ? 'commit' : 'rollback'); console.log(GHI ? 'ĐÃ GHI' : 'CHẠY THỬ — đã rollback')
} catch (e) { await c.query('rollback').catch(() => {}); console.error('❌', e.message); process.exitCode = 1 } finally { await c.end() }
