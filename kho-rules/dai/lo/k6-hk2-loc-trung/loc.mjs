// Lọc trùng HẲN (cùng đề, cùng số) trong cau.json. Cùng khuôn khác số KHÔNG phải trùng. Ra cau-loc.json: mỗi câu một bản, ghi đủ nguồn; nghi.json: cặp máy không chắc.
// node kho-rules/dai/lo/k6-hk2-loc-trung/loc.mjs
import fs from 'node:fs'; import { khoaChu, khoaToan, khoaKhuon } from '../../../../scripts/kho/sach/loc-trung.mjs'
const D = new URL('.', import.meta.url), cau = JSON.parse(fs.readFileSync(new URL('../k6-hk2-nguon/cau.json', D), 'utf8'))
const gon = s => s.replace(/\(HS chỉ cần viết câu trả lời\)\s*/g, '').replace(/(^|\s)([A-D])\)\s/g, '$1$2. ').replace(/(các |mỗi |)phân số sau( đây|)/g, 'phân số sau').replace(/\\[dl]?dots\b|\\cdots/g, '…').replace(/,? biết( rằng)?/g, ' biết').replace(/\$(-?\d+)\$/g, '$1').replace(/\\neq/g, '\\ne').replace(/\((Dùng|Cùng) [^)]*[Cc]âu[^)]*\)\s*/g, '').replace(/-\s*\\dfrac\{(\d+)\}/g, '\\dfrac{-$1}').replace(/\\l?dots|\.{3,}|…/g, '…').replace(/\\times|\\cdot/g, '.').replace(/chứng (tỏ|minh)( rằng)?/gi, 'chứng minh').replace(/lý/g, 'lí').replace(/(^|\s)[a-h][.)]\s/g, '$1').replace(/mathbb\{N\}/g, 'N').replace(/\\%/g, '%').replace(/\$?(\d+(?:,\d+)?%)\$?/g, '$1').replace(/(^|[\s])(\d+)\/(\d+)(?=[\s.,])/g, '$1$\\dfrac{$2}{$3}$$')
const cha = new Map(cau.map(q => [q.id, q.id])), goc = i => { while (cha.get(i) !== i) i = cha.get(i); return i }
const thuTu = new Map(cau.map((q, i) => [q.id, i])), noi = (a, b) => { a = goc(a); b = goc(b); if (a !== b) thuTu.get(a) < thuTu.get(b) ? cha.set(b, a) : cha.set(a, b) }
const tn = q => q.kieu === 'trac_nghiem' || q.kieu === 'dung_sai' ? q.kieu : 'tu_lam'
// phần chữ ngoài công thức chỉ là lời lệnh ⇒ so bằng công thức
const LENH = /thực hiện|rút gọn nếu có thể|cộng|trừ|phân số|tổng|các|phép tính|tính|một cách|hợp|lí|lý|lý|nhanh|nếu|có thể|được|giá trị|biểu thức|của|sau|đây|bằng|tìm|số|biết|rằng|bài|câu|và|thuận tiện|cách|chứng minh|cho|x|là|kết quả|thoả mãn|thỏa mãn|nguyên|hãy|[:.,;()\s$a-dA-EMNPQ=]/gi
const ct = s => [...s.matchAll(/\$([^$]+)\$/g)].map(m => m[1]).filter(x => x.replace(/\s/g, '').length > 3)
const khoa = q => { const k = [tn(q) + '|' + khoaChu(gon(q.de))]; const than = gon(q.de)
  if (tn(q) === 'tu_lam' && !than.replace(/\$[^$]+\$/g, '').replace(LENH, '').trim()) { const f = ct(than); if (f.length) k.push('ct|' + (/chứng minh/i.test(than) ? 'cm' : /tìm/i.test(than) ? 'x' : 't') + (/nguyên/.test(than) ? 'Z' : '') + '|' + f.map(x => khoaChu(x.replace(/\s/g, '').replace(/^[A-Z]=/, '')).replace(/^[a-z]=(?=[^=]*$)/i, '')).join('|')) }
  if (tn(q) === 'tu_lam') for (const m of khoaToan({ noi_dung: than }).manh) k.push('m|' + m)
  return k.filter(x => x.split('|').pop().length >= 5) }
const m = new Map(); for (const q of cau) for (const k of khoa(q)) m.has(k) ? noi(m.get(k), q.id) : m.set(k, q.id)
// cặp nghi: cùng dãy số + gần giống chữ nhưng khoá không bằng nhau
const so = q => (q.de.replace(/\{,\}/g, ',').match(/\d+(,\d+)?/g) || []).join(' '), ch = q => khoaChu(q.de).replace(/\d+/g, '')
const giong = (a, b) => { const A = new Set(), B = new Set(); for (let i = 0; i + 3 <= a.length; i++) A.add(a.slice(i, i + 3)); for (let i = 0; i + 3 <= b.length; i++) B.add(b.slice(i, i + 3)); let c = 0; for (const x of A) if (B.has(x)) c++; return 2 * c / (A.size + B.size || 1) }
const theoSo = {}; for (const q of cau) { const s = so(q); if (s.split(' ').length >= 2) (theoSo[s] ??= []).push(q) }
const quyet = fs.existsSync(new URL('quyet.json', D)) ? JSON.parse(fs.readFileSync(new URL('quyet.json', D), 'utf8')) : {}   // { "idA|idB": true (trùng) | false }
for (const [k, v] of Object.entries(quyet)) if (v) { const [a, b] = k.split('|'); if (cha.has(a) && cha.has(b)) noi(a, b) }
const nghi = []; for (const g of Object.values(theoSo)) for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) if (goc(g[i].id) !== goc(g[j].id) && tn(g[i]) === tn(g[j])) { const s = giong(ch(g[i]), ch(g[j])), k = g[i].id + '|' + g[j].id; if (s >= .55 && !(k in quyet)) nghi.push({ k, s: +s.toFixed(2), a: g[i].de, b: g[j].de }) }
const nhom = new Map(); for (const q of cau) { const r = goc(q.id); (nhom.get(r) ?? nhom.set(r, []).get(r)).push(q) }
const ra = [...nhom.values()].map(g => { const dai = g.find(q => q.ma_cau) ?? g[0]; return { ...dai, id: g[0].id, id_goc: dai.id, nguon_ds: g.map(q => ({ id: q.id, ki: q.ki, loai: q.loai, nam: q.nam, truong: q.truong, nhan: q.nhan })) } })
fs.writeFileSync(new URL('cau-loc.json', D), JSON.stringify(ra, null, 1)); fs.writeFileSync(new URL('nghi.json', D), JSON.stringify(nghi, null, 1))
const khuon = {}; for (const q of ra) { const k = khoaKhuon(q.de); khuon[k] = (khuon[k] || 0) + 1 }
console.log('vào', cau.length, '· còn', ra.length, '· trùng hẳn bỏ', cau.length - ra.length, '· nhóm trùng', ra.filter(q => q.nguon_ds.length > 1).length, '· cặp nghi', nghi.length)
