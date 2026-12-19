// Tách nhãn ý của câu nhiều ý ⇒ y/lo-N.json cho trạm xếp dạng TỪNG Ý (Thùy 19/12: 3 ý thì 3 dạng, bài thuộc kho cả 3). Không đụng DB.
//   node tach-y.mjs [in]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
const U = (f) => new URL(f, import.meta.url), J = (f) => JSON.parse(readFileSync(U(f), 'utf8'))
const C = J('../k8-hk2-loc-trung/cau-loc.json')
// nhãn phải nối tiếp nhau: a b c … hoặc 1 2 3 …; "а" Kirin coi như a
const chuoi = (de, ds) => { const ra = []; let i = 0; for (const k of ds) { const r = new RegExp(`(^|[\\s⏎.;:,*])\\**(${k})\\**\\s?[).]\\**\\s?(?=\\S)`, 'g'); r.lastIndex = i; const x = r.exec(de); if (!x) { if (k === 'f') continue; break } ra.push({ nhan: k, tu: x.index + x[1].length, den: r.lastIndex }); i = r.lastIndex - 1 } return ra }
export const tach = (de0) => {
  const de = de0.replace(/а\)/g, 'a)'), chu = chuoi(de, 'abcdefgh'.split('')), so = chuoi(de.replace(/\d+[.,]\d/g, (s) => '#'.repeat(s.length)), ['1', '2', '3', '4', '5', '6']).filter((x) => /\)/.test(de.slice(x.tu, x.den)) || x.tu === 0 || de[x.tu - 1] === '\n')
  const l = chu.length >= 2 ? chu : so.length >= 2 ? so : []
  return { dan: l.length ? de.slice(0, l[0].tu).trim() : '', y: l.map((x, i) => ({ nhan: x.nhan, hoi: de.slice(x.den, l[i + 1]?.tu).trim() })), long: chu.length >= 2 && so.length >= 2 }
}
if (process.argv[1]?.endsWith('tach-y.mjs')) {
  const r = C.map((c) => ({ c, t: tach(c.de) })).filter((x) => x.t.y.length >= 2)
  console.log('nhiều ý', r.length, 'câu ·', r.reduce((s, x) => s + x.t.y.length, 0), 'ý · lồng', r.filter((x) => x.t.long).length)
  if (process.argv[2]) for (const x of r.filter((x) => x.t.long || x.t.y.some((y) => y.hoi.length < 8) || !x.t.dan)) console.log('\n', x.c.ma_cau, x.t.long ? 'LỒNG' : '', x.c.de.replace(/\n/g, '⏎').slice(0, 300), '\n  →', x.t.y.map((y) => y.nhan + ':' + y.hoi.replace(/\n/g, '⏎').slice(0, 40)).join(' | '))
  mkdirSync(U('y'), { recursive: true })
  const KQ = new Map(J('ket_qua.json').map((k) => [k.ma_cau, k.dang_bai_id]))
  const g = r.map((x) => ({ ma_cau: x.c.ma_cau, loai: x.c.loai, dan: x.t.dan, y: x.t.y })).sort((a, b) => String(KQ.get(a.ma_cau)).localeCompare(String(KQ.get(b.ma_cau))))
  const moi = Math.ceil(g.length / 9); for (let i = 0; i < 9; i++) writeFileSync(U(`y/lo-${i + 1}.json`), JSON.stringify(g.slice(i * moi, (i + 1) * moi), null, 1))
}
