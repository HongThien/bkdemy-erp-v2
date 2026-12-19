// Gộp kết quả xếp dạng (xep/xep-N.md) + sửa của điều phối (sua.json) → ket-qua.json; đo với nhãn đã có ở ERP. Không đụng DB. node …/tong.mjs
import fs from 'node:fs'; import { DANG, PS_THIEU } from './cay-moi.mjs'
const K = new URL('.', import.meta.url), doc = f => JSON.parse(fs.readFileSync(new URL(f, K), 'utf8'))
const cay = doc('../k6-hk2-nguon/cay.json'), cau = doc('../k6-hk2-loc-trung/cau-loc.json'), sua = fs.existsSync(new URL('sua.json', K)) ? doc('sua.json') : {}
const hop = new Set([...cay.map(x => x.dang).filter(Boolean), ...DANG.map(d => d.ma), ...PS_THIEU.map(p => p[0]), 'THIEU', 'HK1', 'HINH'])
const ra = new Map(), loi = []
for (const f of fs.existsSync(new URL('xep/', K)) ? fs.readdirSync(new URL('xep/', K)).filter(f => /^xep-\d+\.md$/.test(f)) : []) for (const l of fs.readFileSync(new URL('xep/' + f, K), 'utf8').split(/\r?\n/)) {
  const a = l.split('|').map(s => s.trim().replace(/^`|`$/g, '')); if (a.length < 3 || !/\.\w+$/.test(a[0])) continue
  if (!hop.has(a[1])) loi.push(`${f} ${a[0]}: mã lạ ${a[1]}`); if (ra.has(a[0])) loi.push(`${f} ${a[0]}: xếp hai lần`)
  ra.set(a[0], { dang: a[1], chac: a[2], phu: (a[3] || '').split(/[,\s]+/).filter(x => hop.has(x)), ghi: a[4] && a[4] !== '—' ? a[4] : '', goi: f.replace('.md', '') }) }
const kq = []; let thieu = []
for (const q of cau) { const r = q.nguon_ds.map(n => ra.get(n.id)).find(Boolean); if (!r) { thieu.push(q.id); continue } const s = q.nguon_ds.map(n => sua[n.id]).find(Boolean); kq.push({ ...q, ...r, ...(s ? { dang_tram: r.dang, dang: s.dang, ly_do_sua: s.vi } : {}) }) }
fs.writeFileSync(new URL('ket-qua.json', K), JSON.stringify(kq, null, 1))
const mau = kq.filter(q => q.dang_erp), tram = q => q.dang_tram || q.dang, dung = mau.filter(q => tram(q) === q.dang_erp)
console.log('câu', cau.length, '· đã xếp', kq.length, '· chưa', thieu.length, '· lỗi', loi.length, loi.slice(0, 10))
console.log('so với nhãn ERP:', dung.length + '/' + mau.length); for (const q of mau) if (tram(q) !== q.dang_erp) console.log('  lệch', q.id, q.ma_cau, 'ERP', q.dang_erp, q.nguon_gan, '· trạm', tram(q), q.chac, '·', q.de.replace(/\s+/g, ' ').slice(0, 150))
const d = {}; for (const q of kq) d[q.dang] = (d[q.dang] || 0) + 1
if (process.argv[2] === 'dem') { for (const x of [...cay.filter(x => x.cd === 'NCD00288').map(x => [x.dang, x.dang_ten]), ...PS_THIEU, ...DANG.map(x => [x.ma, x.ten]), ['NDB01328', 'giá trị nguyên'], ['NDB00391', 'tối giản'], ['THIEU', ''], ['HK1', ''], ['HINH', '']]) console.log(String(d[x[0]] || 0).padStart(4), x[0], x[1]) }
// kiểm mù: điều phối xếp trước khi xem kết quả trạm; mã đầu là lựa chọn chính, các mã sau là chấp nhận được
if (fs.existsSync(new URL('mau-mu.txt', K))) { let n = 0, d1 = 0, d2 = 0; const lech = []; for (const l of fs.readFileSync(new URL('mau-mu.txt', K), 'utf8').trim().split(/\r?\n/)) { const [id, ...m] = l.split(' '), q = kq.find(q => q.nguon_ds.some(x => x.id === id)); if (!q) continue; const t = q.dang_tram || q.dang; n++; if (t === m[0]) d1++; if (m.includes(t)) d2++; else lech.push(`${id} mù ${m} · trạm ${t}`) }; console.log(`kiểm mù hai chủ đề mới: khớp mã chính ${d1}/${n} · kể cả mã chấp nhận được ${d2}/${n}`); lech.forEach(x => console.log('  ', x)) }
