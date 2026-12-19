// Dựng sổ xếp dạng cho trạm: sổ Phân số đang có + hai chủ đề đề xuất. node …/so-xep.mjs <tệp ra>
import fs from 'node:fs'; import { CHU_DE, PS_THIEU } from './cay-moi.mjs'
const ps = fs.readFileSync(new URL('../../so-phan-dang/k6/NCD00288.md', import.meta.url), 'utf8')
const o = ['# SỔ XẾP DẠNG — Đại số 6 học kì 2 (3 chủ đề)', '', '# PHẦN 1 — CHỦ ĐỀ PHÂN SỐ', ps.slice(ps.indexOf('## A.'), ps.indexOf('## D.')), '### Kiểu câu Phân số chưa có dạng trong bản đồ (dùng mã PSX khi các dạng trên thật sự không chứa được)']
for (const [m, t, n] of PS_THIEU) o.push(`- **${m}** · ${t}\n  - Nhận: ${n}`)
for (const c of CHU_DE) { o.push('', `# CHỦ ĐỀ ${c.ten.toUpperCase()} (${c.ma})`); for (const h of c.chuyen_de) for (const n of h.nhom) { o.push(`### ${h.ten} › ${n.ten}`); for (const [m, t, a, k] of n.dang) o.push(`- **${m}** · ${t}\n  - Nhận: ${a}${k ? '\n  - Khác: ' + k : ''}`) } }
fs.writeFileSync(process.argv[2], o.join('\n'))
