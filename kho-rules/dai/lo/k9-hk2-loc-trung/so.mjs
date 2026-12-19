// Lọc trùng: cùng chữ cùng số (chuẩn hoá) ⇒ một câu. Giống ≥ 0,8 mà cùng bộ số ⇒ nghi, in ra để đọc. Cùng khuôn khác số ⇒ KHÔNG trùng.
// node …/so.mjs → chinh.json (mỗi câu một bản, đủ nguồn) + nghi.json. Cặp Claude đã đọc ghi ở GOP / KHAC (tệp quyet.json).
import fs from 'node:fs'
const U = f => new URL(f, import.meta.url), J = f => JSON.parse(fs.readFileSync(U(f), 'utf8'))
const C = J('../k9-hk2-nguon/cau.json'), Q = fs.existsSync(U('quyet.json')) ? J('quyet.json') : { gop: [], khac: [] }
const sach = s => s.normalize('NFC').toLowerCase().replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').replace(/\\(dfrac|frac|tfrac)\{([^{}]*)\}\{([^{}]*)\}/g, ' $2/$3 ').replace(/\\(text|mathrm|left|right|,|;|quad|widehat|displaystyle)/g, ' ').replace(/[−–]/g, '-').replace(/\{,\}/g, ',').replace(/²/g, '2').replace(/[$\\{}^_*|]/g, ' ')
const tu = s => sach(s).match(/[\p{L}]+|\d+(?:[.,]\d+)*/gu) ?? []
const chuan = s => tu(s).join(' ')
const so = s => (sach(s).replace(/(\d)[ .](?=\d{3}\b)/g, '$1').match(/\d+(?:,\d+)?/g) ?? []).filter(x => x.length > 1 || +x > 2).sort().join(' ')
const X = C.map(c => { const t = [c.de, ...(Array.isArray(c.lua_chon) ? c.lua_chon.map(x => typeof x === 'string' ? x : x.noi_dung ?? x.text ?? JSON.stringify(x)) : c.lua_chon ? [JSON.stringify(c.lua_chon)] : [])].join(' '), w = tu(t), g = new Set(); for (let i = 0; i + 1 < w.length; i++) g.add(w[i] + ' ' + w[i + 1]); return { c, k: chuan(t), g, n: so(t), L: w.length } })
const cha = new Map(X.map(x => [x.c.id, x.c.id])), goc = i => cha.get(i) === i ? i : goc(cha.get(i)), gop = (a, b) => { a = goc(a); b = goc(b); if (a !== b) { const h = i => /^dc/.test(i) ? 2 : /^ks/.test(i) ? 1 : 0, [g, v] = h(a) < h(b) || !h(a) ? [a, b] : [b, a]; cha.set(v, g) } }
const K = new Map(); let chinhXac = 0; for (const x of X) if (K.has(x.k)) { gop(K.get(x.k), x.c.id); chinhXac++ } else K.set(x.k, x.c.id)
for (const [a, b] of Q.gop) gop(a, b)
const khac = new Set(Q.khac.map(p => [...p].sort().join('|'))), nghi = []
for (let i = 0; i < X.length; i++) for (let j = i + 1; j < X.length; j++) { const a = X[i], b = X[j]; if (goc(a.c.id) === goc(b.c.id)) continue
  const mi = Math.min(a.g.size, b.g.size), ma = Math.max(a.g.size, b.g.size); if (mi / ma < .35) continue
  let c = 0; for (const w of a.g) if (b.g.has(w)) c++
  const jac = c / (a.g.size + b.g.size - c), bao = c / mi
  if (((jac >= .55 && a.n === b.n) || jac >= .8 || (bao >= .85 && mi > 25)) && !khac.has([a.c.id, b.c.id].sort().join('|'))) nghi.push({ s: +jac.toFixed(2), bao: +bao.toFixed(2), cungSo: a.n === b.n, a: a.c.id, b: b.c.id, da: a.c.de.slice(0, 700), db: b.c.de.slice(0, 700) }) }
const N = new Map(); for (const x of X) { const g = goc(x.c.id); if (!N.has(g)) N.set(g, []); N.get(g).push(x.c) }
const ra = [...N].map(([g, ds]) => { const c = ds.find(x => x.id === g); return { ...c, trung: ds.filter(x => x.id !== g).map(x => x.id), gan: ds.find(x => x.gan)?.gan ?? null, gan_nguon: ds.find(x => x.gan)?.gan_nguon ?? null, nguon: ds.flatMap(x => x.nguon) } })
fs.writeFileSync(U('chinh.json'), JSON.stringify(ra, null, 1)); fs.writeFileSync(U('nghi.json'), JSON.stringify(nghi.sort((a, b) => b.s - a.s), null, 1))
console.log(C.length, 'câu →', ra.length, '· trùng chữ', chinhXac, '· gộp tay', Q.gop.length, '· nghi', nghi.length, '(cùng số', nghi.filter(x => x.cungSo).length + ')')
