// Dựng bản XEM THỬ "Quyển bài tập Hình 9 học kì 2" — mô hình A (trực tâm). Chỉ đọc file, không đụng DB.
// node kho-rules/hinh/lo/k9-hk2-quyen-bai-tap/xem.mjs  → reports/quyen-bai-tap-hinh-9-hk2.html
// Nguồn: a.md (## nhóm · === mã | nguồn · đề · ý kèm {câu sổ tay A1.8…} — {-} = ý không có trong sổ tay, dấu * = nâng cao). Kiểm đề: kiem-so.mjs.
import fs from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import katex from 'katex'
import * as H1 from '../k9-hk2-so-tay/hinh-a1.mjs'
import * as H2 from '../k9-hk2-so-tay/hinh-a2.mjs'
const DAY = dirname(fileURLToPath(import.meta.url)), GOC = join(DAY, '../../../..'), ST = join(DAY, '../k9-hk2-so-tay')
const HINH = Object.assign({}, ...[H1, H2].flatMap(m => Object.values(m)).filter(v => v && typeof v === 'object'))
const HINH_NHOM = { A1: 'a1-c8', A2: 'a2-c4', A3: 'a3-c5', A4: 'a4-c1', A5: 'a5-c4', A6: 'a6-c1' }
// ---- số câu của sổ tay (đếm đúng cách sổ tay đếm)
const cau = new Map(), deGoc = {}; { let n = 0, bt = null, k = 0
  for (const f of ['bo-de', 'a1', 'a2']) for (const d of fs.readFileSync(join(ST, f + '.md'), 'utf8').replace(/\r/g, '').split(/\n[ \t]*\n/).map(x => x.trim())) {
    const h = d.match(/^### [\d.]+ Bài toán ([A-F]\d)/); if (h) { bt = h[1]; k = 0; continue }
    if (d === '[ĐẾM CÂU LẠI]') { n = 0; continue }
    if (bt && /^##TC Đề bài/.test(d)) deGoc[bt] = d.split('\n').slice(1).join(' ')
    if (/^##VD/.test(d)) { n++; k++; if (bt) cau.set(`${bt}.${k}`, { so: n, kho: /\(Nâng cao\)/.test(d) }) } } }
// ---- đọc quyển
const nhom = []; let b = null, so = 0
for (const l of fs.readFileSync(join(DAY, 'a.md'), 'utf8').replace(/\r/g, '').split('\n')) {
  let m
  if ((m = l.match(/^## (\w+) \| (.*)$/))) { nhom.push({ ma: m[1], ten: m[2], bai: [] }); b = null }
  else if ((m = l.match(/^=== (\S+) \| (.*)$/))) { b = { so: ++so, id: m[1], nguon: m[2], de: [], y: [] }; nhom.at(-1).bai.push(b) }
  else if ((m = l.match(/^([a-d])\) (.*) \{([^}]*)\}$/))) b.y.push({ ten: m[1], chu: m[2], sao: m[3].includes('*'), cau: m[3] === '-' ? [] : m[3].replace('*', '').split(',') })
  else if (l.trim()) { if (!b || b.y.length) throw new Error('dòng lạ: ' + l); b.de.push(l) }
}
for (const x of nhom.flatMap(n => n.bai)) for (const y of x.y) { for (const c of y.cau) if (!cau.has(c)) throw new Error(x.id + ' trỏ câu hỏng ' + c)
  y.kho = y.sao || y.cau.some(c => cau.get(c).kho) || (!y.cau.length && y === x.y.at(-1)) }
const thuTu = nhom.map(n => n.ma), bac = c => thuTu.indexOf(c.split('.')[0]), DE = new Set(['A1.1', 'A1.2', 'A1.3', 'A3.1'])
const luyen = i => nhom.slice(i + 1).flatMap(n => n.bai).map(x => ({ so: x.so, y: x.y.filter(y => y.cau.length && y.cau.every(c => bac(c) <= i) && y.cau.some(c => bac(c) === i && !DE.has(c))).map(y => y.ten) })).filter(x => x.y.length)
// ---- công thức
const e = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const t = s => s.split('$').map((p, i) => i % 2 ? `<span class="ct">${katex.renderToString(p, { throwOnError: true, strict: false, output: 'html' })}</span>` : e(p)).join('').replace(/(<span class="ct">(?:(?!<span class="ct">).)*<\/span>)([,.;:)]+)/g, '<span class="nb">$1$2</span>').replace(/\((<span class="(?:nb|ct)">)/g, '$1(')
const KD = join(GOC, 'node_modules/katex/dist')
const css = fs.readFileSync(join(KD, 'katex.min.css'), 'utf8').replace(/src:url\((fonts\/[^)]+\.woff2)\)[^;}]*/g, (_, f) => `src:url(data:font/woff2;base64,${fs.readFileSync(join(KD, f)).toString('base64')}) format("woff2")`)
const khoang = ma => { const v = [...cau].filter(([c]) => c.startsWith(ma + '.')).map(([, x]) => x.so); return `${v[0]}–${v.at(-1)}` }
const raBai = x => `<article class="bai" id="b${x.so}"><div class="de"><b class="so">Bài ${x.so}.</b> <span class="ng">(${e(x.nguon)})</span><p>${t(x.de.join(' '))}</p></div>${x.y.map(y => `<p class="y"><b>${y.ten})</b><span>${t(y.chu)}${y.kho ? '<i class="sao" title="ý nâng cao">★</i>' : ''}</span></p>`).join('')}</article>`
const raNhom = (n, i) => { const l = luyen(i); return `<section id="${n.ma}"><header class="nh"><div><h2><small>Nhóm ${i + 1}</small>${t(n.ten)}</h2><p>${t(deGoc[n.ma])}</p><p class="st">Học trước: <b>câu ${khoang(n.ma)}</b> trong Sổ tay (bài toán ${n.ma}).</p></div><figure>${HINH[HINH_NHOM[n.ma]]}</figure></header>${n.bai.map(raBai).join('')}${l.length ? `<p class="lt"><b>Luyện thêm khi học xong nhóm này:</b> ${l.map(x => `ý ${x.y.join(', ')} <a href="#b${x.so}">bài ${x.so}</a>`).join(' · ')}.</p>` : ''}</section>` }
const tong = nhom.reduce((s, n) => s + n.bai.length, 0)
const html = `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Quyển bài tập Hình 9 học kì 2 — mô hình trực tâm (xem thử)</title><style>${css}
*{box-sizing:border-box}body{font:17px/1.65 "Times New Roman",serif;color:#1c2733;max-width:860px;margin:0 auto;padding:24px 18px 80px;background:#fff}
h1{font-size:28px;color:#1f3a5f;text-align:center;margin:6px 0 4px}.phu{text-align:center;color:#5b6b7b;margin:0 0 22px}.katex{font-size:1.04em}.ct,.nb{white-space:nowrap}
.ml{border:1px solid #d6e2ec;border-radius:10px;background:#f8fbfd;padding:12px 20px;margin:0 0 30px}.ml a{display:flex;gap:10px;color:#22303f;text-decoration:none;padding:3px 0}.ml a b{color:#1f5f8b;white-space:nowrap}.ml a u{margin-left:auto;text-decoration:none;color:#5b6b7b;white-space:nowrap}
.nh{display:flex;gap:20px;align-items:center;border:1px solid #cfdde9;border-left:6px solid #1f5f8b;border-radius:10px;background:#f6fafd;padding:12px 18px;margin:44px 0 18px}.nh>div{flex:1;min-width:0}.nh p{margin:4px 0}.nh figure{margin:0;width:210px;flex:none}.nh svg{display:block;width:100%;height:auto}
h2{font-size:21px;line-height:1.3;color:#1f3a5f;margin:0 0 6px}h2 small{display:block;font-size:15px;color:#b23a72}.st{color:#1f5f8b}
.bai{margin:0 0 20px}.bai p{margin:2px 0}.so{color:#1f5f8b;font-size:18px}.ng{color:#5b6b7b;font-style:italic;font-size:15px}.y{display:flex;gap:8px;padding-left:14px}.y>b{flex:none;width:1.3em}.sao{font-style:normal;color:#c9761a;margin-left:5px}
.lt{border-top:1px dashed #9db3c6;padding-top:10px;color:#22303f}.lt a{color:#1f5f8b}
.gv{margin-top:60px;border-top:3px double #1f3a5f;padding-top:16px}.gv table{width:100%;border-collapse:collapse;font-size:15px;line-height:1.4}.gv td,.gv th{border:1px solid #cfdde9;padding:3px 7px;text-align:left}.gv th{background:#eef4f9}.gv td:first-child{font-weight:bold;text-align:center}.gv .n td{background:#f6fafd;text-align:left;color:#1f3a5f}.gv em{color:#a0561a;font-style:normal}
@media(max-width:640px){.nh{flex-direction:column}.nh figure{width:200px}.ct,.nb{white-space:normal}.gv{overflow-x:auto}}
@page{size:A4;margin:18mm 16mm 18mm;@bottom-center{content:counter(page);font:11pt "Times New Roman"}}
@media print{body{max-width:none;padding:0;font-size:12pt;line-height:1.5}*{print-color-adjust:exact;-webkit-print-color-adjust:exact}.so{font-size:12.5pt}.ng{font-size:10.5pt}section+section,.gv{break-before:page}.nh{margin-top:0;break-inside:avoid;break-after:avoid}.nh figure{width:48mm}.de{break-inside:avoid;break-after:avoid}.y{break-inside:avoid}.lt,.gv tr{break-inside:avoid}.ml+section{break-before:page}.gv table{font-size:10pt}}
</style><h1>QUYỂN BÀI TẬP HÌNH HỌC KÌ 2 — TOÁN 9</h1><p class="phu">Phần A · Mô hình trực tâm · ${tong} bài, ${nhom.length} nhóm · bản xem thử, chưa ghi vào hệ thống · <i class="sao">★</i> ý nâng cao</p>
<nav class="ml">${nhom.map((n, i) => `<a href="#${n.ma}"><b>Nhóm ${i + 1}</b><span>${t(n.ten)}</span><u>bài ${n.bai[0].so}–${n.bai.at(-1).so}</u></a>`).join('')}</nav>
${nhom.map(raNhom).join('\n')}
<div class="gv"><h2>Bảng cho giáo viên</h2><p>Tách riêng, không in trong quyển của học sinh. Mỗi ý khớp với câu nào trong Sổ tay; <em>ý riêng</em> là ý Sổ tay chưa có.</p><table><tr><th>Bài</th><th>Ý a</th><th>Ý b</th><th>Ý c</th><th>Ý d</th></tr>${nhom.map((n, i) => `<tr class="n"><td colspan="5">Nhóm ${i + 1}. ${t(n.ten)}</td></tr>` + n.bai.map(x => `<tr><td>${x.so}</td>${[0, 1, 2, 3].map(j => `<td>${x.y[j] ? (x.y[j].cau.length ? 'câu ' + x.y[j].cau.map(c => cau.get(c).so).join(', ') : '<em>ý riêng</em>') : ''}</td>`).join('')}</tr>`).join('')).join('')}</table></div></html>`
fs.writeFileSync(join(GOC, 'reports/quyen-bai-tap-hinh-9-hk2.html'), html)
const ph = new Set(nhom.flatMap(n => n.bai).flatMap(x => x.y).flatMap(y => y.cau)); const sot = [...cau.keys()].filter(c => c[0] === 'A' && !ph.has(c))
console.log(tong, 'bài ·', nhom.map(n => n.ma + ' ' + n.bai.length).join(' · '), '· ý riêng', nhom.flatMap(n => n.bai).flatMap(x => x.y).filter(y => !y.cau.length).length, '\nCâu sổ tay chưa có ý nào trùng:', sot.map(c => `${c}=câu ${cau.get(c).so}`).join(', ') || 'không')
