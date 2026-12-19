// Thử số lời giải + hình của mọi bài toán đã soạn (không dựng trang).  node kho-rules/hinh/lo/k8-hk2-so-tay/thu.mjs [a1 a2 …]
import fs from 'node:fs'
import { HINH, loi, thieu, dem, chu, thuLoi, soHinh } from './cong-cu.mjs'
import { kiemSvg } from '../../../../scripts/anh/nhan_khong_de.mjs'
import './hinh.mjs'
import './hinh-nen.mjs'
import { hangBang } from './bang.mjs'
const D = new URL('.', import.meta.url), ds = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(D).filter((x) => /^[a-i]\d\.md$/.test(x) && !/^(c1|c4|e1)\./.test(x)).map((x) => x.slice(0, 2))
let cau = 0; const thieuHinh = []
for (const b of ds) { const v = fs.readFileSync(new URL(b + '.md', D), 'utf8').split(/^##VD\n/m).slice(1); v.forEach((x, i) => { cau++; const l = x.split(/^##/m)[0].trim().split('\n'); thuLoi(`${b}-${i + 1}`, l); l.forEach(chu); const t = soHinh(`${b}-${i + 1}`, l); if (t.length) thieuHinh.push(`${b}-${i + 1}: ${t.join(' ')}`) }) ; const h = Object.keys(HINH).filter((x) => x.startsWith(b + '-')).length; if (h !== v.length) loi.push(`${b}: ${v.length} câu nhưng ${h} hình`) }
// Phần 1–4: mỗi hình thử mọi dòng của khung phát biểu kề nó và phần chứng minh
let nen = 0
for (const f of ['ly-thuyet.md', 'bo-de.md', 'cau-hoi.md']) { const goc = fs.readFileSync(new URL(f, D), 'utf8').replace(/\r\n/g, '\n'), v = goc.replace(/^@@ [\s\S]*?^@@$/gm, '').split(/^(?=\[HÌNH: )/m); for (const h of hangBang(goc)) { nen++; const z = h.dong.filter((y) => !/^(Câu|Khi đề có|Đề hỏi|Đổi thành) ::/.test(y)).flatMap((y) => y.replace(/^(= |Viết :: )/, '').split(/, | ⇒ /)); thuLoi(h.id, z); const t = soHinh(h.id, z); if (t.length) thieuHinh.push(`${h.id}: ${t.join(' ')}`) } v.slice(1).forEach((x) => { nen++; const id = x.match(/^\[HÌNH: ([a-z0-9-]+)\]/)[1]; const l = x.split('\n').slice(1); let h = l.findIndex((y, i) => i > 2 && /^(##NX|##CY|###|##TC)/.test(y)); if (h < 0) h = l.length; const z = l.slice(0, h).filter((y) => y && !/^(##|\[)/.test(y)); thuLoi(id, z); const t = soHinh(id, z); if (t.length) thieuHinh.push(`${id}: ${t.join(' ')}`) }) }
for (const b of ['lt', 'bd', 'tu', 'th', 'vg', 'so']) ds.push(b)
console.log(`${nen} hình lý thuyết + bổ đề`)
for (const [id, s] of Object.entries(HINH)) if (ds.includes(id.slice(0, 2))) { const l = kiemSvg(s); if (l.length) loi.push(`${id} hình: ${JSON.stringify(l).slice(0, 200)}`) }
console.log(`${cau} câu · ${dem.n} khẳng định đã thử · lỗi ${loi.length} · chưa thử được ${thieu.length}`); loi.forEach((x) => console.log('✗', x)); thieu.forEach((x) => console.log('?', x))
console.log(`hình thiếu điểm / đoạn được nhắc tới: ${thieuHinh.length}`); thieuHinh.forEach((x) => console.log('·', x))
