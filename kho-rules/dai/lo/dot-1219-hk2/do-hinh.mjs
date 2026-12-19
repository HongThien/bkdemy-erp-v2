// do-hinh.mjs — dò câu Hình K9 của tệp soạn đã có trong kho chưa (chỉ ĐỌC DB). Ra nghi-hinh.json: mỗi câu + tối đa 3 ứng viên.
//   node --env-file=.env kho-rules/dai/lo/dot-1219-hk2/do-hinh.mjs <MA…|tat-ca>
// So hai tầng: giả thiết (bỏ tên điểm, giữ từ + số) và câu hỏi. Người / trạm đọc rồi mới ghi `co_san=` (gan-co-san.mjs).
import fs from 'node:fs'
import pg from 'pg'
const D = 'kho-rules/dai/lo/dot-1219-hk2/', ds = JSON.parse(fs.readFileSync(D + 'ds-go.json', 'utf8')).filter((v) => v.k === '9' && fs.existsSync(`${D}soan/${v.ma}.soan.md`))
const chon = process.argv.slice(2), V = chon[0] === 'tat-ca' ? ds : ds.filter((v) => chon.includes(v.ma))
const c = new pg.Client({ connectionString: process.env.DATABASE_URL, statement_timeout: 50000 }); await c.connect()
const { rows: K } = await c.query(`select h.ma_cau, h.noi_dung, h.cau_hoi_y, h.bai_y, h.nhan_y, h.dang_chinh, h.loi_giai is not null lg from hinh_hoc_cau_hoi h where h.xoa_at is null and h.loai_cau = 'tu_luan'
  and (h.bai_y in (select ma_bai_y from hinh_hoc_bai_y where dang_chinh in ('HH00190','HH00140','HH00108','HH00105','HH00106','HH00107','HH00109','HH00110','HH00095')) or h.dang_chinh in ('HH00190','HH00140','HH00108','HH00105','HH00106','HH00107','HH00109','HH00110','HH00095'))`)
await c.end()
const tu = (s) => new Set((s.normalize('NFC').toLowerCase().replace(/\\(widehat|triangle|perp|parallel|cdot|dfrac|left|right|text|circ|angle)/g, ' $1 ').match(/[\p{L}\d]+/gu) || []))
const cap = (s) => { const w = [...(s.normalize('NFC').toLowerCase().match(/[\p{L}\d]+/gu) || [])], r = new Set(); for (let i = 0; i + 1 < w.length; i++) r.add(w[i] + ' ' + w[i + 1]); return r }
const giong = (a, b) => { let n = 0; for (const x of a) if (b.has(x)) n++; return (2 * n) / (a.size + b.size || 1) }
for (const k of K) { k.c = cap(k.noi_dung); k.t = tu(k.noi_dung) }
const ra = []
for (const v of V) for (const m of fs.readFileSync(`${D}soan/${v.ma}.soan.md`, 'utf8').replace(/\r/g, '').matchAll(/^### (.+?) \| kho=hinh_hoc \| loai=tu_luan(.*)\n\*\*Đề:\*\* ([\s\S]*?)(?=^\*\*|^### |^## |$(?![\s\S]))/gm)) {
  if (/co_san=/.test(m[2])) continue
  const de = m[3].trim(), a = cap(de), t = tu(de)
  const top = K.map((k) => ({ ma: k.ma_cau, bai: k.bai_y, dang: k.dang_chinh, d: +(giong(a, k.c) * 0.6 + giong(t, k.t) * 0.4).toFixed(3), nd: k.noi_dung })).sort((x, y) => y.d - x.d).slice(0, 3)
  ra.push({ ma: v.ma, nhan: m[1], de, top })
}
fs.writeFileSync(D + 'nghi-hinh.json', JSON.stringify(ra, null, 1))
console.log(`${V.length} đề · ${ra.length} câu Hình · ≥0,85: ${ra.filter((x) => x.top[0].d >= 0.85).length} · 0,6–0,85: ${ra.filter((x) => x.top[0].d >= 0.6 && x.top[0].d < 0.85).length}`)
