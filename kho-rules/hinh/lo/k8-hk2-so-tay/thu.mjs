// Thử số lời giải + hình của mọi bài toán đã soạn (không dựng trang).  node kho-rules/hinh/lo/k8-hk2-so-tay/thu.mjs [a1 a2 …]
import fs from 'node:fs'
import { HINH, loi, thieu, dem, chu, thuLoi, soHinh } from './cong-cu.mjs'
import { kiemSvg } from '../../../../scripts/anh/nhan_khong_de.mjs'
import './hinh.mjs'
const D = new URL('.', import.meta.url), ds = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(D).filter((x) => /^[a-i]\d\.md$/.test(x) && !/^(c1|c4|e1)\./.test(x)).map((x) => x.slice(0, 2))
let cau = 0; const thieuHinh = []
for (const b of ds) { const v = fs.readFileSync(new URL(b + '.md', D), 'utf8').split(/^##VD\n/m).slice(1); v.forEach((x, i) => { cau++; const l = x.split(/^##/m)[0].trim().split('\n'); thuLoi(`${b}-${i + 1}`, l); l.forEach(chu); const t = soHinh(`${b}-${i + 1}`, l); if (t.length) thieuHinh.push(`${b}-${i + 1}: ${t.join(' ')}`) }) ; const h = Object.keys(HINH).filter((x) => x.startsWith(b + '-')).length; if (h !== v.length) loi.push(`${b}: ${v.length} câu nhưng ${h} hình`) }
for (const [id, s] of Object.entries(HINH)) if (ds.includes(id.slice(0, 2))) { const l = kiemSvg(s); if (l.length) loi.push(`${id} hình: ${JSON.stringify(l).slice(0, 200)}`) }
console.log(`${cau} câu · ${dem.n} khẳng định đã thử · lỗi ${loi.length} · chưa thử được ${thieu.length}`); loi.forEach((x) => console.log('✗', x)); thieu.forEach((x) => console.log('?', x))
console.log(`hình thiếu điểm / đoạn được nhắc tới: ${thieuHinh.length}`); thieuHinh.forEach((x) => console.log('·', x))
