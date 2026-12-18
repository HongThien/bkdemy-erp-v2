// Trang xem lô 2: đề + hình + mã ERP, xếp theo mô hình của sổ tay. node kho-rules/hinh/lo/k9-hk2-vao-kho-2/xem.mjs → reports/hinh-9-hk2-lo-2.html
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import katex from 'katex'
import { veBai } from './may.mjs'
import { docDe } from './kiem.mjs'
const DAY = dirname(fileURLToPath(import.meta.url)), GOC = join(DAY, '../../../..'), ST = join(DAY, '../k9-hk2-so-tay')
const TEN = { X1: 'Đường tròn nội tiếp, tia phân giác (ngoài sổ tay)', X2: 'Hai đường tròn cắt nhau (ngoài sổ tay)', X3: 'Hình bình hành, đường song song trong đường tròn (ngoài sổ tay)', X4: 'Hình vuông, hình bình hành, hình thang (ngoài sổ tay)', X5: 'Tam giác vuông cân (ngoài sổ tay)', X6: 'Tứ giác nội tiếp tổng quát (ngoài sổ tay)', X7: 'Đường kính và một dây (ngoài sổ tay)', X9: 'Bài lẻ (ngoài sổ tay)' }
for (const f of fs.readdirSync(ST).filter((f) => f.endsWith('.md'))) for (const m of fs.readFileSync(join(ST, f), 'utf8').matchAll(/^### [\d.]+ Bài toán ([A-F]\d) — (.*)$/gm)) TEN[m[1]] = m[2].trim()
const MA = fs.existsSync(join(DAY, 'ma.json')) ? Object.fromEntries(JSON.parse(fs.readFileSync(join(DAY, 'ma.json'), 'utf8')).map((m) => [m.id, m.bai])) : {}
const B = []; for (const x of ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7']) { const { BAI } = await import(`./hinh/${x}.mjs`); for (const b of docDe(x)) B.push({ ...b, svg: veBai(BAI, b.id).svg }) }
const nhom = [...new Set(B.map((b) => b.nhom))].sort(), e = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const t = (s) => s.split('$').map((p, i) => i % 2 ? `<span class="ct">${katex.renderToString(p, { throwOnError: true, strict: false, output: 'html' })}</span>` : e(p)).join('').replace(/(<span class="ct">(?:(?!<span class="ct">).)*<\/span>)([,.;:)]+)/g, '<span class="nb">$1$2</span>')
const KD = join(GOC, 'node_modules/katex/dist'), css = fs.readFileSync(join(KD, 'katex.min.css'), 'utf8').replace(/src:url\((fonts\/[^)]+\.woff2)\)[^;}]*/g, (_, f) => `src:url(data:font/woff2;base64,${fs.readFileSync(join(KD, f)).toString('base64')}) format("woff2")`)
let so = 0
const bai = (b) => `<article class="bai"><p><b class="so">Bài ${++so}.</b> <span class="ng">(${e(b.nguon)}) · ${MA[b.id] ?? b.id}</span></p><p>${t(b.loi_dan)}</p><figure>${b.svg}</figure>${b.y.map((y) => `<p class="y"><b>${y.nhan})</b><span>${t(y.hoi)}</span></p>`).join('')}${(b.ghi ?? []).map((g) => `<p class="ghi">Ghi chú nhập: ${t(g)}</p>`).join('')}</article>`
const html = `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Hình 9 học kì 2 — các mô hình khác (lô 2)</title><style>${css}
*{box-sizing:border-box}body{font:17px/1.65 "Times New Roman",serif;color:#1c2733;max-width:860px;margin:0 auto;padding:24px 18px 80px;background:#fff}h1{font-size:26px;color:#1f3a5f;text-align:center;margin:6px 0}.phu{text-align:center;color:#5b6b7b;margin:0 0 20px}
.ml{columns:2;border:1px solid #d6e2ec;border-radius:10px;background:#f8fbfd;padding:12px 18px}.ml a{display:block;color:#1f5f8b;text-decoration:none;break-inside:avoid;padding:2px 0}h2{font-size:21px;color:#1f3a5f;border-left:6px solid #1f5f8b;background:#f6fafd;padding:8px 14px;margin:40px 0 16px}
figure{margin:4px auto 6px;width:320px;max-width:100%}figure svg{display:block;width:100%;height:auto}.bai{margin:0 0 26px}.bai p{margin:2px 0}.so{color:#1f5f8b;font-size:18px}.ng{color:#5b6b7b;font-style:italic;font-size:15px}.y{display:flex;gap:8px;padding-left:14px}.y>b{flex:none;width:1.3em}.ghi{color:#9a5b00;font-size:15px;background:#fff8e6;padding:3px 10px;border-radius:6px}.ct,.nb{white-space:nowrap}
@media(max-width:640px){.ml{columns:1}.ct,.nb{white-space:normal}}</style><h1>HÌNH 9 HỌC KÌ 2 — CÁC MÔ HÌNH KHÁC</h1><p class="phu">${B.length} bài, ${B.reduce((s, b) => s + b.y.length, 0)} ý · đề từ năm học 2024–2025 · đề và hình ${Object.keys(MA).length ? 'đã vào kho, chờ duyệt' : 'chưa vào kho'}; chưa giải</p>
<nav class="ml">${nhom.map((n) => `<a href="#${n}">${n[0] === 'X' ? '' : n + '. '}${t(TEN[n] ?? n)} — ${B.filter((b) => b.nhom === n).length} bài</a>`).join('')}</nav>${nhom.map((n) => `<h2 id="${n}">${n[0] === 'X' ? '' : n + '. '}${t(TEN[n] ?? n)}</h2>${B.filter((b) => b.nhom === n).map(bai).join('')}`).join('')}</html>`
fs.writeFileSync(join(GOC, 'reports/hinh-9-hk2-lo-2.html'), html)
console.log(B.length, 'bài ·', nhom.map((n) => n + ' ' + B.filter((b) => b.nhom === n).length).join(' · '), '· thiếu tên nhóm:', nhom.filter((n) => !TEN[n]).join(',') || 'không')
