// So từng cặp bài (học kì 2 × mọi bài) ⇒ cap.json. Không đọc DB. Điểm = độ giống của đề dẫn và của từng ý, cả sau khi đổi tên điểm về một bộ chung.
import fs from 'node:fs'
const R = 'kho-rules/hinh/lo/k9-hk2-loc-trung/'
const bai = JSON.parse(fs.readFileSync(R + 'bai.json', 'utf8'))
const chuan = (s) => s.normalize('NFC')
  .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').replace(/\\(d?frac)\{([^}]*)\}\{([^}]*)\}/g, '$2/$3').replace(/\\(widehat|overline|text|mathrm|left|right|,|;|!)/g, ' ')
  .replace(/\\parallel|∥|\/\//g, ' songsong ').replace(/\\perp|⊥/g, ' vuonggoc ').replace(/\\(triangle|Delta)|△|Δ/g, ' tamgiac ').replace(/\\(backsim|sim)|∽/g, ' dongdang ')
  .replace(/\\cdot|·/g, '.').replace(/∠/g, ' goc ').replace(/\\[a-zA-Z]+/g, ' ').replace(/[${}]/g, '')
const vietThuong = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd')
const BO = new Set('cho goi la va cua tai ke ve tu mot chung minh rang cac lan luot sao do voi co hai duoc den bai the thi khi o ay nay dong duong diem giao'.split(' '))
function tu(s, map) { // tên điểm tách từng chữ in hoa, đổi theo thứ tự xuất hiện (map) hoặc giữ nguyên
  const ra = []
  for (const w of chuan(s).split(/[^\p{L}\p{N}']+/u)) { if (!w) continue
    if (/^[A-Z][A-Z']*$/.test(w)) { for (const ch of w) { if (ch === "'") continue; if (map) { if (!map.has(ch)) map.set(ch, 'p' + map.size); ra.push(map.get(ch)) } else ra.push('P' + ch) } }
    else { const v = vietThuong(w); if (!BO.has(v) && !/^[a-h]$/.test(v)) ra.push(v) } }
  return ra }
const ng = (t, n = 3) => { const S = new Set(); for (let i = 0; i + n <= t.length; i++) S.add(t.slice(i, i + n).join(' ')); return S }
const jac = (a, b) => { if (!a.size || !b.size) return 0; let g = 0; const [x, y] = a.size < b.size ? [a, b] : [b, a]; for (const v of x) if (y.has(v)) g++; return g / (a.size + b.size - g) }
const chua = (a, b) => { if (!a.size || !b.size) return 0; let g = 0; const [x, y] = a.size < b.size ? [a, b] : [b, a]; for (const v of x) if (y.has(v)) g++; return g / x.size }
for (const b of bai) { const m = new Map(); b._g = ng(tu(b.gt)); b._gc = ng(tu(b.gt, m)); b._y = b.y.map((y) => ng(tu(y), 2)); b._a = ng(tu([b.gt, ...b.y].join(' '))); b._ac = ng(tu([b.gt, ...b.y].join(' '), new Map())); b._t = new Set([...tu([b.gt, ...b.y].join(' '))].filter((x) => !/^P[A-Z]$/.test(x))) }
const hk2 = bai.filter((b) => b.id[0] !== 'd'), cap = []
for (let i = 0; i < hk2.length; i++) for (const B of bai) { const A = hk2[i]; if (B === A || (B.id[0] !== 'd' && bai.indexOf(B) < bai.indexOf(A))) continue
  const gt = Math.max(jac(A._g, B._g), jac(A._gc, B._gc)), ca = Math.max(jac(A._a, B._a), jac(A._ac, B._ac)), bao = Math.max(chua(A._a, B._a), chua(A._ac, B._ac))
  let khop = 0; for (const y of A._y) if (B._y.some((z) => jac(y, z) >= 0.5)) khop++
  const diem = Math.max(gt, ca, bao * 0.8, jac(A._t, B._t) * 0.6)
  if (gt >= 0.3 || ca >= 0.25 || bao >= 0.45 || (khop >= 2)) cap.push({ a: A.id, b: B.id, gt: +gt.toFixed(2), ca: +ca.toFixed(2), bao: +bao.toFixed(2), khop, diem: +diem.toFixed(2) }) }
cap.sort((x, y) => y.ca - x.ca)
fs.writeFileSync(R + 'cap.json', JSON.stringify(cap))
const dem = (f) => cap.filter(f).length
console.log('cặp nghi', cap.length, '· ca≥.7', dem((c) => c.ca >= .7), '· .5–.7', dem((c) => c.ca >= .5 && c.ca < .7), '· .35–.5', dem((c) => c.ca >= .35 && c.ca < .5), '· <.35', dem((c) => c.ca < .35), '· dính kho d', dem((c) => c.b[0] === 'd'))
