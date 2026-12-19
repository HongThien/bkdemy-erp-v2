// Bảng phủ nguồn → phu.md  (đọc tai-lieu.json, cau-tho.json, kho.json, can-tai-2023.json)
import fs from 'node:fs'; import { sachCua, TEN } from './bo-sach.mjs'
const O = 'kho-rules/dai/lo/k7-hk2-nguon/', doc = (f) => JSON.parse(fs.readFileSync(O + f, 'utf8'))
const tl = new Map(); for (const x of doc('cau-tho.json')) { const t = tl.get(x.tl) ?? { tl: x.tl, loai: x.loai_tl, ki: x.ki, nam: x.nam, truong: x.truong, n: 0, nguon: x.kho ? 'erp' : x.trich ? 'trich' : /-gk24$/.test(x.tl) ? 'soan' : 'pdf', sach: x.sach }; t.n++; tl.set(x.tl, t) }
for (const t of doc('tai-lieu.json').filter((t) => t.dung && !tl.has(t.ma))) tl.set(t.ma, { tl: t.ma, loai: t.loai, ki: t.cuoi, nam: t.nam, truong: t.ten, n: 0, nguon: 'erp' })
const T = [...tl.values()], nam = [2023, 2024, 2025], ten = { GK2: 'Đề giữa kì 2', CK2: 'Đề cuối kì 2', 'DC·GK2': 'Đề cương giữa kì 2', 'DC·CK2': 'Đề cương cuối kì 2' }
const k = (t) => (t.loai === 'DC' ? 'DC·' + t.ki : t.loai), o = (s, y, n) => T.filter((t) => k(t) === s && t.nam === y && n.includes(t.nguon))
let s = `# Bảng phủ nguồn: Đại lớp 7 học kì 2, đề Hà Nội\n\nMỗi ô: số tài liệu (số lượt câu Đại). Năm ghi năm bắt đầu năm học, 2023 là 2023–2024.\n\n| Loại | Năm học | Đã ở Kho đề thi ERP | Gõ từ PDF, chưa ở ERP | Đã gõ sẵn ở tệp soạn, chưa ghi ERP |\n|---|---|---|---|---|\n`
for (const x of Object.keys(ten)) for (const y of nam) { const c = (n) => { const a = o(x, y, n); return a.length ? `${a.length} (${a.reduce((p, t) => p + t.n, 0)})` : '' }; s += `| ${ten[x]} | ${y}–${y + 1} | ${c(['erp'])} | ${c(['pdf'])} | ${c(['soan'])} |\n` }
const khong = T.filter((t) => t.nguon === 'erp' && !t.n)
s += `\nTổng: ${T.filter((t) => t.nguon === 'erp').length} tài liệu ở ERP, ${T.filter((t) => t.nguon === 'pdf').length} tài liệu gõ từ PDF, ${T.filter((t) => t.nguon === 'soan').length} đề cương đã gõ sẵn. ${khong.length ? khong.length + ' tài liệu ở ERP không có câu Đại nào: ' + khong.map((t) => t.truong).join('; ') + '.' : ''}\n`
s += '\n\n## Từng tài liệu đã dùng\n\n| Loại | Kì | Năm | Trường, quận | Số câu Đại | Nguồn | Bộ sách |\n|---|---|---|---|---|---|---|\n' + T.filter((t) => t.n && t.nguon !== 'trich').sort((a, b) => k(a) < k(b) ? -1 : k(a) > k(b) ? 1 : a.nam - b.nam || (a.truong < b.truong ? -1 : 1)).map((t) => `| ${t.loai === 'DC' ? 'Đề cương' : 'Đề thi'} | ${t.ki} | ${t.nam} | ${t.truong} | ${t.n} | ${{ erp: 'ERP ' + t.tl, pdf: 'PDF', soan: 'tệp soạn' }[t.nguon]} | ${TEN[sachCua(t.truong).s]}${sachCua(t.truong).c === 1 ? ' (nghiêng về)' : ''} |`).join('\n') + '\n'
fs.writeFileSync(O + 'phu.md', s); console.log(s.slice(0, 2600))
