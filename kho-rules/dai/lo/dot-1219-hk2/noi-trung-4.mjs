// noi-trung-4.mjs — bộ Đống Đa (ds-4): nối co_san + dùng chung chữ với đề trùng bài; kèm dọn nhãn "a)" thừa ở câu đã tách ý (ds-2 chưa ghi + ds-4).
import fs from 'node:fs'
const D = 'kho-rules/dai/lo/dot-1219-hk2/', P = (m) => `${D}soan/${m}.soan.md`, doc = (m) => fs.readFileSync(P(m), 'utf8').replace(/\r/g, '')
const khoi = (t, nhan) => { const i = t.indexOf(`### ${nhan} |`); if (i < 0) throw new Error('không thấy ' + nhan); const r = t.slice(i + 4).search(/^#{2,3} /m); return [i, r < 0 ? t.length : i + 4 + r] }
const deCua = (b) => b.match(/\*\*Đề:\*\* ([\s\S]*?)(?=\n\*\*|\n\n|$)/)[1].trim()
const daGhi = new Set(fs.readFileSync(D + 'da-ghi.jsonl', 'utf8').trim().split('\n').map((x) => JSON.parse(x).ma))
let dọn = []
for (const f of ['ds-2.json', 'ds-4.json']) for (const { ma } of JSON.parse(fs.readFileSync(D + f, 'utf8'))) { let t = doc(ma), n = 0
  const u = t.split(/^(?=### )/m).map((b) => { const y = b.match(/^### \S+ \S*?\.?\d?([a-d]) \|/)?.[1]; if (!y || /co_san=/.test(b.split('\n')[0])) return b; const de = deCua(b), m = de.match(new RegExp(`(^|\\n)${y}[.)] (?=\\S)`, 'g')); if (!m || m.length !== 1 || new RegExp(`(^|\\n)[${'abcd'.replace(y, '')}][.)] `).test(de)) return b; n++; return b.replace(de, () => de.replace(new RegExp(`(^|\\n)${y}[.)] `), '$1')) }).join('')
  if (n) { if (daGhi.has(ma)) dọn.push(ma + '(ĐÃ GHI!)'); else { fs.writeFileSync(P(ma), u); dọn.push(ma + ':' + n) } } }
console.log('dọn nhãn:', dọn.join(' '))
const M = (n) => 'B111-01-' + n
// cùng chữ
for (const [m, nhan, m2, nhan2] of [[M('03'), 'Bài IV.2a', 'B111-12', 'Bài IV.2a'], [M('03'), 'Bài IV.2b', 'B111-12', 'Bài IV.2b'], [M('03'), 'Bài IV.2c', 'B111-12', 'Bài IV.2c'], [M('07'), 'Bài IV.2a', 'B111-14', 'Bài IV.2a'], [M('07'), 'Bài IV.2b', 'B111-14', 'Bài IV.2b'], [M('11'), 'Bài IV.2a', 'B004-03', 'Bài IV.2a'], [M('11'), 'Bài IV.2c', 'B004-03', 'Bài IV.2c']]) {
  let t = doc(m); const t2 = doc(m2), [i, j] = khoi(t, nhan), [a, b] = khoi(t2, nhan2); t = t.slice(0, i) + t.slice(i, j).replace(deCua(t.slice(i, j)), () => deCua(t2.slice(a, b))) + t.slice(j); fs.writeFileSync(P(m), t) }
// gộp: kho chỉ có bản cả bài
{ const m = M('16'), goc = 'Câu IV.2', ma = 'HHC021293'; let t = doc(m); if (!t.includes('co_san=' + ma)) { const b = ['a', 'b', 'c'].map((x) => { const [i, j] = khoi(t, goc + x); return { i, j, s: t.slice(i, j) } }), de = b.map((x) => deCua(x.s).split('\n')), diem = b.reduce((s, x) => s + Number(x.s.match(/diem=([\d.]+)/)[1]), 0)
  t = t.slice(0, b[0].i) + `### ${goc} | kho=hinh_hoc | loai=tu_luan | diem=${diem} | co_san=${ma}\n**Đề:** ${de[0][0]}\n${de.map((d, k) => 'abc'[k] + ') ' + d.slice(1).join(' ').replace(/^[a-c]\) /, '')).join('\n')}\n\n` + t.slice(b[2].j); fs.writeFileSync(P(m), t) } }
// co_san
const CO = { '01·Câu IV.2a': 'HHC023984', '02·Câu IV.2a': 'HHC022762', '02·Câu IV.2b': 'HHC022763', '02·Câu IV.2c': 'HHC022764', '04·Câu IV.2a': 'HHC018015', '04·Câu IV.2b': 'HHC018016', '04·Câu IV.2c': 'HHC018017', '08·Câu IV.2a': 'HHC022783', '09·Bài IV.2a': 'HHC017638', '10·Câu IV.2a': 'HHC022726', '14·Câu IV.2a': 'HHC020598', '15·Câu IV.2a': 'HHC022762', '18·Bài IV.2a': 'HHC022759', '18·Bài IV.2b': 'HHC022760', '18·Bài IV.2c': 'HHC022761' }
let C = JSON.parse(fs.readFileSync(D + 'co-san.json', 'utf8')).filter((x) => !x.ma.startsWith('B111-01-'))
for (const [k, h] of Object.entries(CO)) { const [n, nhan] = k.split('·'); khoi(doc(M(n)), nhan); C.push({ ma: M(n), nhan, co_san: h, ghi: '' }) }
fs.writeFileSync(D + 'co-san.json', '[\n' + C.map((x) => JSON.stringify(x)).join(',\n') + '\n]\n')
