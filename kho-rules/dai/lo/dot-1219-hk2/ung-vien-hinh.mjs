// ung-vien-hinh.mjs — gom câu Hình K9 theo BÀI, in bài giống nhất trong kho (mọi ý) để trạm đọc quyết `co_san`. Chỉ đọc DB.
import fs from 'node:fs'
import pg from 'pg'
const D = 'kho-rules/dai/lo/dot-1219-hk2/'
const c = new pg.Client({ connectionString: process.env.DATABASE_URL, statement_timeout: 50000 }); await c.connect()
const { rows: K } = await c.query(`select ma_cau, noi_dung, bai_y, dang_chinh, loai_cau from hinh_hoc_cau_hoi where xoa_at is null and loai_cau = 'tu_luan' and noi_dung ~ '(đường tròn|tam giác|triangle)' and dang_chinh in ('HH00190','HH00140','HH00108','HH00105','HH00106','HH00107','HH00109','HH00110','HH00095')`)
await c.end()
const chuan = (s) => s.normalize('NFC').replace(/\\triangle/g, ' tam giác ').replace(/\\widehat|\\left|\\right|\\,/g, ' ').replace(/rằng|của đường tròn|là giao điểm/g, ' ').toLowerCase()
const cap = (s) => { const w = chuan(s).match(/[\p{L}\d]+/gu) || [], r = new Set(); for (let i = 0; i + 1 < w.length; i++) r.add(w[i] + ' ' + w[i + 1]); return r }
const giong = (a, b) => { let n = 0; for (const x of a) if (b.has(x)) n++; return (2 * n) / (a.size + b.size || 1) }
// tham số 4 = ds khác (chưa ghi DB) ⇒ câu Hình của các đề đó cũng là ứng viên, mã giả «<đề>·<nhãn>»
if (process.argv[4]) for (const { ma } of JSON.parse(fs.readFileSync(process.argv[4], 'utf8'))) for (const b of fs.readFileSync(`${D}soan/${ma}.soan.md`, 'utf8').replace(/\r/g, '').split(/^### /m).slice(1)) { const h = b.split('\n')[0]; if (!/kho=hinh_hoc/.test(h) || !/tu_luan/.test(h) || /co_san=/.test(h)) continue; const nhan = h.split(' | ')[0]
  K.push({ ma_cau: ma + '·' + nhan, bai_y: ma + '·' + nhan.replace(/\.?[a-d]$|\.\d$/, ''), noi_dung: (b.match(/\*\*Đề:\*\* ([\s\S]*?)(?=\n\*\*|\n\n|$)/) || [])[1] ?? '' }) }
for (const k of K) k.c = cap(k.noi_dung)
const ds = JSON.parse(fs.readFileSync(process.argv[2] ?? D + 'ds-2.json', 'utf8')).map((v) => v.ma), RA = process.argv[3] ?? D + 'ung-vien-hinh.txt'
const bai = new Map()
for (const ma of ds) { const p = `${D}soan/${ma}.soan.md`; if (!fs.existsSync(p)) continue
  for (const b of fs.readFileSync(p, 'utf8').replace(/\r/g, '').split(/^### /m).slice(1)) { const h = b.split('\n')[0]; if (!/kho=hinh_hoc/.test(h) || !/loai=tu_luan/.test(h)) continue
    const nhan = h.split(' | ')[0], de = (b.match(/\*\*Đề:\*\* ([\s\S]*?)(?=\n\*\*|\n## |$)/) || [])[1]?.trim() || ''
    const g = ma + '·' + nhan.replace(/\.?[a-d]$|\.\d$/, ''); if (!bai.has(g)) bai.set(g, []); bai.get(g).push({ ma, nhan, de, c: cap(de) }) } }
let ra = '', nGan = 0, nCau = 0
for (const [g, Y] of bai) { const diem = new Map()
  for (const y of Y) for (const k of K) { const d = giong(y.c, k.c), id = k.bai_y || k.ma_cau; const o = diem.get(id) || {}; o[y.nhan] = Math.max(o[y.nhan] || 0, d); diem.set(id, o) }
  const top = [...diem].map(([id, o]) => ({ id, d: Object.values(o).reduce((a, b) => a + b, 0) / Y.length, m: Math.max(...Object.values(o)) })).sort((a, b) => b.m - a.m).filter((x) => x.m >= 0.5).slice(0, 3)
  nCau += Y.length; if (!top.length) continue; nGan++
  ra += `\n# ${g}\n` + Y.map((y) => `[${y.nhan}] ${y.de.replace(/\n+/g, ' / ')}`).join('\n') + '\n'
  for (const t of top) ra += `  -- kho ${t.id} (${t.m.toFixed(2)})\n` + K.filter((k) => (k.bai_y || k.ma_cau) === t.id).sort((a, b) => a.ma_cau < b.ma_cau ? -1 : 1).map((k) => `     ${k.ma_cau}: ${k.noi_dung.replace(/\n+/g, ' / ')}`).join('\n') + '\n' }
fs.writeFileSync(RA, ra)
console.log(`${bai.size} bài · ${nCau} ý · ${nGan} bài có ứng viên ≥0,5 · ${(ra.length / 1000).toFixed(0)}k ký tự`)
