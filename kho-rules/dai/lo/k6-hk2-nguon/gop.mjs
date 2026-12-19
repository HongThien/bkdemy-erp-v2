// Gộp câu Đại HK2 lớp 6: soan.json (33 tài liệu giữa kì 2) + chep/*.md (câu chép từ ảnh đề) + câu đã ở ERP (nối ma_cau)
// → cau.json (câu HK2) · cau-hk1.json (câu học kì 1 nằm trong đề HK2) · phu.json (danh sách đề). Chạy: node --env-file=.env …/gop.mjs
import fs from 'node:fs'; import pg from 'pg'
const D = new URL('.', import.meta.url), doc = f => fs.readFileSync(new URL(f, D), 'utf8')
const ch = s => s.normalize('NFC').toLowerCase().replace(/\\dfrac|\\frac|\\tfrac/g, 'F').replace(/[\s$.,;:{}\\()]/g, '')
const soan = JSON.parse(doc('soan.json')), S = Array.isArray(soan) ? soan : soan.cau
const cau = S.filter(x => x.kho === 'dai').map(x => ({ id: x.id, ki: x.ki, loai: x.loai, nam: `${x.nam}-${+x.nam + 1}`, truong: x.truong.replace(/ \(scan\)/, '').replace(/,? ?Hà Nội$/, ''), nhan: x.nhan, kieu: x.kieu, de: x.de, dap_an: x.dap_an && x.dap_an !== '—' ? x.dap_an : '', dang_cu: x.dang === '—' ? '' : x.dang, ghi_cu: x.thieu || '', nguon: 'tệp soạn 21/11 ' + x.id.split('.')[0] }))
const hinhBo = {}; for (const x of S.filter(x => x.kho !== 'dai')) hinhBo[x.id.split('.')[0]] = (hinhBo[x.id.split('.')[0]] || 0) + 1
const loi = []
if (fs.existsSync(new URL('chep/', D))) for (const f of fs.readdirSync(new URL('chep/', D)).filter(f => /^t\d+\.md$/.test(f))) {
  let de = null, q = null, tong = false
  const dong = () => { if (q) { q.de = q.d.join('\n').trim(); delete q.d; if (!q.de) loi.push(f + ' ' + q.id + ' rỗng'); cau.push(q); q = null } }
  for (const l of doc('chep/' + f).split(/\r?\n/)) {
    if (/^# ?TONG/.test(l)) { dong(); tong = true; continue } if (tong) continue
    let m
    if (/^## /.test(l)) { dong(); const a = l.slice(3).split('|').map(s => s.trim()); if (a.length < 5) loi.push(f + ' đầu đề lạ: ' + l); de = { ma: a[0], truong: a[1].replace(/\s*\(Hà Nội\)|,? ?Hà Nội$/g, ''), ki: a[2], loai: a[3], nam: a[4].replace(/[–\s]+/g, '-').replace(/--+/g, '-'), trang: a[5] } }
    else if (/^### /.test(l)) { dong(); const a = l.slice(4).split('|').map(s => s.trim()); const k = { tn: 'trac_nghiem', ds: 'dung_sai', tln: 'tra_loi_ngan', tl: 'tu_luan' }[a[2]]; if (!k || !/^(PS|TP|TK|XS|K1)$/.test(a[3])) loi.push(f + ' đầu câu lạ: ' + l); q = { id: a[0], ki: de.ki, loai: de.loai, nam: de.nam, truong: de.truong, nhan: a[1], kieu: k, phan: a[3], d: [], dap_an: '', nguon: f + ' ' + de.trang } }
    else if (q) { if ((m = l.match(/^HINH:\s*(.*)/))) q.hinh = m[1]; else if ((m = l.match(/^GHI:\s*(.*)/))) q.ghi = m[1]; else if (q.hinh && l.trim() && !/^\s*[a-d]\)/.test(l)) q.hinh += '\n' + l; else q.d.push(l) }
  } dong() }
// mốc năm: lớp 6 từ năm học 2023-2024 (spec §2b.2); đề cũ hơn bỏ, ghi lại ở phu.json
const cu = [...new Set(cau.filter(q => q.nam < '2023').map(q => q.id.split('.')[0] + ' ' + q.truong + ' ' + q.nam))]; for (let i = cau.length - 1; i >= 0; i--) if (cau[i].nam < '2023') cau.splice(i, 1)
const TRUNG_DE = { c148: 'm031' } // cùng một đề in ở hai tuyển tập (Tân Triều)
for (let i = cau.length - 1; i >= 0; i--) if (TRUNG_DE[cau[i].id.split('.')[0]]) cau.splice(i, 1)
if (cu.length) console.log('bỏ đề cũ hơn 2023-2024:', cu)
// nối mã câu đã ở ERP (7 đề giữa kì 2)
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RO || process.env.DATABASE_URL, statement_timeout: 50000 }); await c.connect(); await c.query('set default_transaction_read_only=on')
const tl = JSON.parse(fs.readFileSync(new URL('../toanmath/batch/B081/da-ghi.json', D), 'utf8')); let noi = 0
for (const [b, v] of Object.entries(tl)) {
  const r = (await c.query(`select x.ma_cau, d.noi_dung, (select min(g.dang_bai_id) from dai_bdm_gan_cau g where g.ma_cau=x.ma_cau) dang, (select min(g.nguon) from dai_bdm_gan_cau g where g.ma_cau=x.ma_cau) nguon from tai_lieu_phan p join tai_lieu_cau x on x.phan_id=p.id join dai_cau_hoi d on d.ma_cau=x.ma_cau where p.tai_lieu_id=$1`, [v.split(' ')[1]])).rows
  for (const q of cau.filter(q => q.id.startsWith(b + '.'))) { const t = ch(q.de), h = r.filter(x => { const y = ch(x.noi_dung); return t.startsWith(y) || y.startsWith(t) || (y.length > 25 && t.startsWith(y.slice(0, 60))) }); if (h.length >= 1) { const e = h.sort((a, b) => Math.abs(ch(a.noi_dung).length - t.length) - Math.abs(ch(b.noi_dung).length - t.length))[0]; q.ma_cau = e.ma_cau; q.dang_erp = e.dang; q.nguon_gan = e.nguon; noi++ } else q.chua_noi = true } }
await c.end()
// tách câu học kì 1. Câu có phân số chứa chữ mà bản đồ đặt ở chủ đề HK1 vẫn là câu HK2 (dang_ngoai).
const hk1 = q => q.phan ? q.phan === 'K1' && !/frac/.test(q.de) : !!q.dang_cu && !/frac/.test(q.de) && !/^NDB040/.test(q.dang_cu)
for (const q of cau) if (q.dang_cu && /frac/.test(q.de) && !/^NDB040/.test(q.dang_cu)) q.dang_ngoai = q.dang_cu
const K2 = cau.filter(q => !hk1(q)), K1 = cau.filter(hk1)
const dup = cau.map(q => q.id).filter((x, i, a) => a.indexOf(x) !== i); if (dup.length) loi.push('trùng mã: ' + dup.join(' '))
fs.writeFileSync(new URL('cau.json', D), JSON.stringify(K2, null, 1)); fs.writeFileSync(new URL('cau-hk1.json', D), JSON.stringify(K1, null, 1))
const g = {}; for (const q of cau) { const k = q.id.replace(/\.[^.]*$/, ''); const e = g[k] ??= { ma: k, ki: q.ki, loai: q.loai, nam: q.nam, truong: q.truong, hk2: 0, hk1: 0 }; hk1(q) ? e.hk1++ : e.hk2++ }
fs.writeFileSync(new URL('phu.json', D), JSON.stringify(Object.values(g), null, 1))
const t = {}; for (const e of Object.values(g)) { const k = `${e.ki} ${e.loai} ${e.nam}`; (t[k] ??= { de: 0, hk2: 0, hk1: 0 }).de++; t[k].hk2 += e.hk2; t[k].hk1 += e.hk1 } console.table(t)
console.log('câu HK2', K2.length, '· câu HK1', K1.length, '· nối ERP', noi, '· chưa nối', cau.filter(q => q.chua_noi).map(q => q.id).join(' '), '\nlỗi:', loi)
