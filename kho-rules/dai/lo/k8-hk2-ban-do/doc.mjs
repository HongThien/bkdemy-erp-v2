// In câu theo điều kiện để Claude đọc tay: node doc.mjs trong|vua|<NDB…> [NCD] [dài]
import { readFileSync, readdirSync } from 'node:fs'
const U = (f) => new URL(f, import.meta.url), J = (f) => JSON.parse(readFileSync(U(f), 'utf8')), C = new Map(J('goc/lo-01.json').map((c) => [c.ma_cau, c])), [q, cd, dai = 230] = process.argv.slice(2)
for (const d of readdirSync(U('.')).filter((x) => /^NCD/.test(x) && (!cd || cd === '-' || x === cd))) for (const f of readdirSync(U(d + '/')).filter((x) => /out\.json$/.test(x))) for (const r of J(`${d}/${f}`)) {
  if (q === 'trong' ? r.dang_bai_id : q === 'vua' ? r.chac !== 'vua' : r.dang_bai_id !== q) continue
  console.log(r.ma_cau.replace('T108000000', '…'), (r.dang_bai_id ?? '-').slice(-4), r.ly_do?.slice(0, 110), '|', C.get(r.ma_cau).de.replace(/\n/g, '⏎').replaceAll('\\dfrac', '\\f').slice(0, +dai))
}
