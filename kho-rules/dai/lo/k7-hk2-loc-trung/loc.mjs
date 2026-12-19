// Lọc trùng: cau-tho.json → cau.json (mỗi câu một bản, ghi đủ nguồn) + nghi.json (cặp gần giống để người đọc) . Không đụng DB.
// Trùng = cùng hình thức + cùng chữ (bỏ dấu cách, $, dấu câu) + cùng bộ số + cùng bộ phương án. Khác số thì KHÔNG trùng (§2b.3).
import fs from 'node:fs'; import { khoaChu } from '../../../../scripts/kho/sach/loc-trung.mjs'
const O = 'kho-rules/dai/lo/', doc = (f) => JSON.parse(fs.readFileSync(f, 'utf8'))
const tho = doc(O + 'k7-hk2-nguon/cau-tho.json').filter((x) => x.de)
const ht = (l) => (l === 'tu_luan' || l === 'tra_loi_ngan' ? 'tl' : l)
const boSo = (t) => (String(t ?? '').replace(/\\[ ,;!]/g, ' ').replaceAll('{,}', ',').replace(/\$/g, '').match(/\d+(?:[.,]\d+)*/g) ?? []).sort().join('|')
// lời dẫn vô nghĩa ở đầu câu không làm hai câu khác nhau
const boTu = /(?<!\p{L})(sau đây|dưới đây|sau|hãy|rằng|lần lượt|các số|hai số|ba số|là|được|và|đáp số)(?!\p{L})/gu
// cùng một ý tách ra từ hai danh sách, lời dẫn viết khác nhau: "Thực hiện các phép nhân sau: …" và "Thực hiện phép tính: …"
const dan = (s) => s.replace(/^thực hiện (các )?phép (nhân|chia|tính)( sau)?/, 'tính').replace(/^tìm nghiệm (của )?(các )?đa thức( sau)?:?\s*\$[a-z]\s*\((x|y|t)\)\s*=/, 'tìm nghiệm $').replace(/^tìm nghiệm (của )?(các )?đa thức( sau)?/, 'tìm nghiệm').replace('trong các tỉ lệ thức', 'trong tỉ lệ thức').replace('(hoặc x; y; z) ', '').replace(/^tính giá trị (của )?(các )?biểu thức( sau)?/, 'tính giá trị')
const gon = (s) => khoaChu(dan(String(s).normalize('NFC').toLowerCase().replace(/^tính:/, 'thực hiện phép tính:')).replace(/\[hình:[^\]]*\]/g, '').replaceAll('luỹ', 'lũy').replace(/\\(left|right|cdot|ldots|dots)(?![a-z])/g, '').replace(/\\neq?(?![a-z])/g, '≠').replace(/\\dfrac\{-/g, '-\\dfrac{').replace(/trong hình (bên|sau|dưới)/g, '').replace(boTu, '').replace(/[…"“”;:.,?!$|()\\]/g, ' ')).replace(/^(bài\d+|câu\d+)/, '')
const pa = (x) => Array.isArray(x.lua_chon) ? x.lua_chon.map((o) => khoaChu(String(o).replace(/[$.,;\\ ]/g, '')) + '#' + boSo(o)).sort().join('¦') : ''
const QD = fs.existsSync(O + 'k7-hk2-loc-trung/quyet.json') ? doc(O + 'k7-hk2-loc-trung/quyet.json') : []   // cặp người đọc kết luận là trùng [[id, id], …]
const cha = new Map(), tim = (x) => { while (cha.get(x) !== x) x = cha.get(x); return x }, noi = (a, b) => { const p = tim(a), q = tim(b); if (p !== q) cha.set(q, p) }
const theo = new Map(); for (const x of tho) theo.set(x.id, x)
for (const id of theo.keys()) cha.set(id, id)
const k = new Map(); for (const x of theo.values()) { const key = ht(x.loai) + '§' + gon(x.de) + '§' + boSo(x.de.replace(/\[Hình:[^\]]*\]/g, '')) + '§' + pa(x) + (x.co_hinh && x.de.length < 90 ? '§' + (x.dap_an ?? x.id) : ''); if (k.has(key)) noi(k.get(key), x.id); else k.set(key, x.id) }
for (const [a, b] of QD) if (cha.has(a) && cha.has(b)) noi(a, b)
const nhom = new Map(); for (const x of tho) { const g = tim(x.id); if (!nhom.has(g)) nhom.set(g, []); nhom.get(g).push(x) }
const ra = [...nhom.values()].map((ds) => {
  const goc = [...ds].sort((a, b) => (b.kho ?? 0) - (a.kho ?? 0) || !!a.nghi - !!b.nghi || (a.id < b.id ? -1 : 1))[0]
  const { tl, loai_tl, ki, nam, truong, so, ...x } = goc
  const ng = new Map(); for (const d of ds) if (!ng.has(d.tl)) ng.set(d.tl, { tl: d.tl, loai: d.loai_tl, ki: d.ki, nam: d.nam, truong: d.truong, so: d.so })
  const m = (f) => ds.map((d) => d[f]).find(Boolean)
  return { ...x, gan: m('gan'), gan_nguon: m('gan_nguon'), dx: goc.dx ?? m('dx'), dx_chac: goc.dx_chac ?? m('dx_chac'), thieu: m('thieu'), ban: [...new Set(ds.map((d) => d.id))].filter((i) => i !== goc.id), nguon: [...ng.values()] }
})
// cặp nghi: cùng bộ số (≥ 3 số) và chữ giống ≥ 70 %
const tu = (s) => new Set(String(s).toLowerCase().replace(/[$\\{}().,;:?“”"]/g, ' ').split(/\s+/).filter((w) => w.length > 1))
const bs = new Map(); for (const x of ra) { const s = boSo(x.de); if (s.split('|').length >= 3) { const key = ht(x.loai) + s; if (!bs.has(key)) bs.set(key, []); bs.get(key).push(x) } }
const nghi = []; for (const ds of bs.values()) for (let i = 0; i < ds.length; i++) for (let j = i + 1; j < ds.length; j++) { const a = tu(ds[i].de), b = tu(ds[j].de), c = [...a].filter((w) => b.has(w)).length, r = c / (a.size + b.size - c); if (r >= 0.6) nghi.push({ a: ds[i].id, b: ds[j].id, giong: +r.toFixed(2), de_a: ds[i].de, de_b: ds[j].de, lc_a: ds[i].lua_chon, lc_b: ds[j].lua_chon }) }
fs.writeFileSync(O + 'k7-hk2-loc-trung/cau.json', JSON.stringify(ra, null, 1)); fs.writeFileSync(O + 'k7-hk2-loc-trung/nghi.json', JSON.stringify(nghi, null, 1))
console.log(`${tho.length} lượt → ${ra.length} câu khác nhau (ở kho ${ra.filter((x) => x.kho).length}, chưa có ${ra.filter((x) => !x.kho).length}) · câu ở ≥ 2 tài liệu ${ra.filter((x) => x.nguon.length > 1).length} · cặp nghi ${nghi.length}`)
