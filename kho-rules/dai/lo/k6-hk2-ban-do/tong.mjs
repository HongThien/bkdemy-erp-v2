// Gộp kết quả xếp dạng (xep/xep-N.md) + sửa của điều phối (sua.json) → ket-qua.json; đo với nhãn đã có ở ERP. Không đụng DB. node …/tong.mjs
import fs from 'node:fs'; import { DANG, PS_THIEU, GOP as GOP1 } from './cay-moi.mjs'; import { GOP_PS, THAY, PHAN_SO } from './ban-do-moi.mjs'
const GOP = { ...GOP1, ...GOP_PS }
const K = new URL('.', import.meta.url), doc = f => JSON.parse(fs.readFileSync(new URL(f, K), 'utf8'))
const cay = doc('../k6-hk2-nguon/cay.json'), cau = doc('../k6-hk2-loc-trung/cau-loc.json'), sua = fs.existsSync(new URL('sua.json', K)) ? doc('sua.json') : {}
const hop = new Set([...Object.keys(GOP), ...cay.map(x => x.dang).filter(Boolean), ...DANG.map(d => d.ma), ...PS_THIEU.map(p => p[0]), 'THIEU', 'HK1', 'HINH'])
const tach = doc('tach.json'), TACH = { a: 'PSX-TTa', b: 'PSX-TTb', c: 'NDB04082' }
// doiCau: câu Thùy cho đổi chỗ (THAY), câu NDB04082 chia ba (tach.json), rồi gộp mã
const daThay = new Set(), doiCau = (q, m) => { const ids = q.nguon_ds.map(n => n.id); for (const [tu, den, ds] of THAY) if (tu === m) { const k = ids.find(i => ds.includes(i)); if (k) { daThay.add(tu + k); return den } } if (m === 'NDB04082') return TACH[ids.map(i => tach[i]).find(Boolean)] || m; return moi(m) }
const moi = m => { while (GOP[m]) m = GOP[m]; return m }, yDe = doc('y/de.json'), yKq = doc('y/ket-qua.json') // bài nhiều ý: dạng của từng ý (y-gom.mjs)
const ra = new Map(), loi = []
for (const f of fs.existsSync(new URL('xep/', K)) ? fs.readdirSync(new URL('xep/', K)).filter(f => /^xep-\d+\.md$/.test(f)) : []) for (const l of fs.readFileSync(new URL('xep/' + f, K), 'utf8').split(/\r?\n/)) {
  const a = l.split('|').map(s => s.trim().replace(/^`|`$/g, '')); if (a.length < 3 || !/\.\w+$/.test(a[0])) continue
  if (!hop.has(a[1])) loi.push(`${f} ${a[0]}: mã lạ ${a[1]}`); if (ra.has(a[0])) loi.push(`${f} ${a[0]}: xếp hai lần`)
  ra.set(a[0], { dang: a[1], chac: a[2], phu: (a[3] || '').split(/[,\s]+/).filter(x => hop.has(x)), ghi: a[4] && a[4] !== '—' ? a[4] : '', goi: f.replace('.md', '') }) }
const kq = []; let thieu = []
for (const q of cau) { const r = q.nguon_ds.map(n => ra.get(n.id)).find(Boolean); if (!r) { thieu.push(q.id); continue } const s = q.nguon_ds.map(n => sua[n.id]).find(Boolean); kq.push({ ...q, ...r, ...(s ? { dang_tram: r.dang, dang: s.dang, ly_do_sua: s.vi } : {}) }) }
// dang_tram, dang: một dạng cho cả bài (để so với nhãn ERP, kiểm mù) · dangs: mọi dạng của bài, mỗi ý một dạng (để đếm) · y: {nhãn ý: [dạng]}
const NGOAI = new Set(['THIEU', 'HK1', 'NGOAI', 'HINH'])
for (const q of kq) { const y = q.nguon_ds.map(n => yKq[n.id]).find(Boolean); q.dang_goc = q.dang_tram || q.dang; q.dang = doiCau(q, q.dang); if (y) { q.y = Object.fromEntries(Object.entries(y).map(([n, m]) => [n, [...new Set(m.map(x => doiCau(q, x)))]])); q.dangs = [...new Set(Object.values(q.y).flat())].filter(m => !NGOAI.has(m)); if (!q.dangs.length) q.dangs = [q.dang] } else q.dangs = [q.dang] }
for (const [tu, , ds] of THAY) for (const k of ds) if (!daThay.has(tu + k)) console.log('THAY không trúng', tu, k)
console.log('bài nhiều ý', kq.filter(q => q.y).length, '· thuộc từ hai dạng', kq.filter(q => q.dangs.length > 1).length, '· thiếu xếp ý', yDe.filter(x => !yKq[x.id]).length)
fs.writeFileSync(new URL('ket-qua.json', K), JSON.stringify(kq, null, 1))
const mau = kq.filter(q => q.dang_erp), tram = q => q.dang_goc, dung = mau.filter(q => tram(q) === q.dang_erp)
console.log('câu', cau.length, '· đã xếp', kq.length, '· chưa', thieu.length, '· lỗi', loi.length, loi.slice(0, 10))
console.log('so với nhãn ERP:', dung.length + '/' + mau.length); for (const q of mau) if (tram(q) !== q.dang_erp) console.log('  lệch', q.id, q.ma_cau, 'ERP', q.dang_erp, q.nguon_gan, '· trạm', tram(q), q.chac, '·', q.de.replace(/\s+/g, ' ').slice(0, 150))
const d = {}; for (const q of kq) for (const m of q.dangs) d[m] = (d[m] || 0) + 1
if (process.argv[2] === 'dem') { for (const x of [...PHAN_SO.flatMap(h => h.nhom.flatMap(n => n.dang.map(d => [d[0], d[1] || (cay.find(x => x.dang === d[0]) || {}).dang_ten]))), ...DANG.map(x => [x.ma, x.ten]), ['THIEU', ''], ['HK1', ''], ['HINH', '']]) console.log(String(d[x[0]] || 0).padStart(4), x[0], x[1]) }
// kiểm mù: điều phối xếp trước khi xem kết quả trạm; mã đầu là lựa chọn chính, các mã sau là chấp nhận được
if (fs.existsSync(new URL('mau-mu.txt', K))) { let n = 0, d1 = 0, d2 = 0; const lech = []; for (const l of fs.readFileSync(new URL('mau-mu.txt', K), 'utf8').trim().split(/\r?\n/)) { const [id, ...m] = l.split(' '), q = kq.find(q => q.nguon_ds.some(x => x.id === id)); if (!q) continue; const t = q.dang_goc; n++; if (t === m[0]) d1++; if (m.includes(t)) d2++; else lech.push(`${id} mù ${m} · trạm ${t}`) }; console.log(`kiểm mù hai chủ đề mới: khớp mã chính ${d1}/${n} · kể cả mã chấp nhận được ${d2}/${n}`); lech.forEach(x => console.log('  ', x)) }
