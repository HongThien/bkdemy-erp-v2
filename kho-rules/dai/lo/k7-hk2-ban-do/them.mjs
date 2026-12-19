// Lượt 2: xuất câu CHƯA có kết quả xếp dạng (từ 31 tài liệu 2023–2024) thành them/<nhóm>-NN.json cho trạm. Không đụng DB.
import fs from 'node:fs'
const D = 'kho-rules/dai/lo/k7-hk2-ban-do/', doc = (f) => JSON.parse(fs.readFileSync(f, 'utf8')), CO = +(process.argv[2] ?? 80)
const co = new Set(doc(D + 'ket_qua.json').map((x) => x.ma_cau)); for (const cd of fs.readdirSync(D).filter((x) => /^NCD\d+$/.test(x))) for (const f of fs.readdirSync(D + cd).filter((x) => /\.out\.json$/.test(x))) for (const r of doc(`${D}${cd}/${f}`)) co.add(r.ma_cau)
const ds = doc('kho-rules/dai/lo/k7-hk2-loc-trung/cau.json').filter((x) => !x.hk1 && ![x.id, ...(x.ban ?? [])].some((i) => co.has(i)) && !x.dx && !x.kho)
const nhom = (s) => /xác suất|biến cố|ngẫu nhiên/i.test(s) ? 'XS' : /biểu đồ|dữ liệu|thống kê|\|.*\|.*\|/i.test(s) && !/tỉ lệ (thuận|nghịch)|đa thức/i.test(s) ? 'XS' : /tỉ lệ|tỷ lệ|tỉ số|dãy/i.test(s) && !/đa thức/i.test(s) ? 'TL' : /đa thức|đơn thức|biểu thức|nghiệm|hệ số|[A-Z]\s*\(\s*x\s*\)/i.test(s) ? 'DT' : /năng suất|công nhân|máy cày|người|cây|lớp 7|\\d?frac.*=.*\\d?frac/i.test(s) ? 'TL' : 'DT'
const g = {}; for (const x of ds) (g[nhom(x.de + ' ' + (x.lua_chon ?? []).join(' '))] ??= []).push({ ma_cau: x.id, loai: x.loai, de: x.de, lua_chon: x.lua_chon, co_hinh: x.co_hinh })
fs.mkdirSync(D + 'them', { recursive: true })
for (const [k, a] of Object.entries(g)) { const n = Math.ceil(a.length / CO), c = Math.ceil(a.length / n); for (let i = 0; i < n; i++) fs.writeFileSync(`${D}them/${k}-${String(i + 1).padStart(2, '0')}.json`, JSON.stringify(a.slice(i * c, (i + 1) * c), null, 1)); console.log(k, a.length, 'câu', n, 'lô') }
