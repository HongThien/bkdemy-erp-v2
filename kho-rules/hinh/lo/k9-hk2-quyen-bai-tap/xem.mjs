// Dựng bản XEM THỬ "Quyển bài tập Hình 9 học kì 2" — mô hình A (trực tâm). Chỉ đọc file, không đụng DB.
// node kho-rules/hinh/lo/k9-hk2-quyen-bai-tap/xem.mjs  → reports/quyen-bai-tap-hinh-9-hk2.html
// Nguồn: a.md (## nhóm · === mã | nguồn · đề · ý kèm {câu sổ tay A1.8…} — ~A1.8 = mở rộng từ câu đó, {-} = ngoài chuỗi lý thuyết)
// `+++ Bài chuyên` trong một nhóm = các bài đứng sau là bài chuyên, học cuối chuỗi (Thùy 19/12)
// Logic (Thùy 19/12): mỗi nhóm = một CHUỖI câu lý thuyết dạy liền; bài tập phải hỏi lại HẾT chuỗi, mỗi câu ít nhất 1–2 lần ⇒ đầu nhóm in bảng phủ.. Kiểm đề: kiem-so.mjs.
import fs from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import katex from 'katex'
import * as H1 from '../k9-hk2-so-tay/hinh-a1.mjs'
import * as H2 from '../k9-hk2-so-tay/hinh-a2.mjs'
import { BAI as HINH_BAI, veBai } from '../k9-hk2-vao-kho/hinh.mjs'
const DAY = dirname(fileURLToPath(import.meta.url)), GOC = join(DAY, '../../../..'), ST = join(DAY, '../k9-hk2-so-tay')
const HINH = Object.assign({}, ...[H1, H2].flatMap(m => Object.values(m)).filter(v => v && typeof v === 'object'))
// hình đề + mã ERP của từng bài (lô k9-hk2-vao-kho, 19/12): 58 bài mới ở ma.json, 16 bài có sẵn ở co-san.json
const VK = join(DAY, '../k9-hk2-vao-kho'), MA = Object.fromEntries(JSON.parse(fs.readFileSync(join(VK, 'ma.json'), 'utf8')).map(m => [m.id, m.bai])), CO_SAN = JSON.parse(fs.readFileSync(join(VK, 'co-san.json'), 'utf8'))
const hinhBai = id => MA[id] ? veBai(id) : CO_SAN[id]?.anh ? `<img loading="lazy" alt="" src="${CO_SAN[id].anh}">` : HINH_BAI[id] ? veBai(id) : ''
const HINH_NHOM = { A1: 'a1-c8', A2: 'a2-c4', A3: 'a3-c5', A4: 'a4-c1', A5: 'a5-c4', A6: 'a6-c1' }
// ---- số câu của sổ tay (đếm đúng cách sổ tay đếm: `##VD Chứng minh` của bổ đề không mang số câu)
const cau = new Map(), deGoc = {}; { let n = 0, bt = null, k = 0
  for (const f of ['bo-de', 'a1', 'a2']) for (const d of fs.readFileSync(join(ST, f + '.md'), 'utf8').replace(/\r/g, '').split(/\n[ \t]*\n/).map(x => x.trim())) {
    const h = d.match(/^### [\d.]+ Bài toán ([A-F]\d)/); if (h) { bt = h[1]; k = 0; continue }
    if (d === '[ĐẾM CÂU LẠI]') { n = 0; continue }
    if (bt && /^##TC Đề bài/.test(d)) deGoc[bt] = d.split('\n').slice(1).join(' ')
    if (/^##VD[ \t]*(\n|$)/.test(d)) { n++; k++; if (bt) cau.set(`${bt}.${k}`, { so: n, kho: /\(Nâng cao\)/.test(d), chu: d.split('\n').slice(1).join(' ').split('Bài giải:')[0].replace('(Nâng cao) ', '').trim() }) } } }
// hai câu sổ tay là một phát biểu ⇒ hỏi câu này cũng là luyện câu kia
const CUNG = {}; for (const [a, b] of [['A2.1', 'A3.2'], ['A1.3', 'A5.3'], ['A1.11', 'A5.9']]) { (CUNG[a] ??= []).push(b); (CUNG[b] ??= []).push(a) }
// ---- đọc quyển
const nhom = []; let b = null, so = 0, chuyen = false
for (const l of fs.readFileSync(join(DAY, 'a.md'), 'utf8').replace(/\r/g, '').split('\n')) {
  let m
  if ((m = l.match(/^## (\w+) \| (.*)$/))) { nhom.push({ ma: m[1], ten: m[2], bai: [] }); b = null; chuyen = false }
  else if (/^\+\+\+/.test(l)) { chuyen = true; b = null }
  else if ((m = l.match(/^=== (\S+) \| (.*)$/))) { b = { so: ++so, id: m[1], nguon: m[2], chuyen, de: [], y: [] }; nhom.at(-1).bai.push(b) }
  else if ((m = l.match(/^([a-d])\) (.*) \{([^}]*)\}$/))) b.y.push({ ten: m[1], chu: m[2], cau: m[3].split(',').filter(c => /^[A-F]/.test(c)), mo: m[3].split(',').filter(c => c[0] === '~').map(c => c.slice(1)) })
  else if (l.trim()) { if (!b || b.y.length) throw new Error('dòng lạ: ' + l); b.de.push(l) }
}
for (const x of nhom.flatMap(n => n.bai)) for (const y of x.y) {
  for (const c of [...y.cau, ...y.mo]) if (!cau.has(c)) throw new Error(x.id + ' trỏ câu hỏng ' + c)
  y.kho = y.cau.some(c => cau.get(c).kho) || (!y.cau.length && y === x.y.at(-1))
  y.gom = new Set(y.cau.flatMap(c => [c, ...(CUNG[c] ?? [])])) }
// ---- phủ chuỗi
const viTri = x => nhom.findIndex(n => n.bai.includes(x)), moiY = nhom.flatMap(n => n.bai).flatMap(x => x.y.map(y => ({ x, y, g: viTri(x) })))
const hoi = c => moiY.filter(o => o.y.gom.has(c)), moRong = c => moiY.filter(o => !o.y.gom.has(c) && o.y.mo.includes(c))
const chuoi = ma => [...cau].filter(([c]) => c.startsWith(ma + '.')).map(([c, v]) => ({ c, ...v, h: hoi(c), m: moRong(c) }))
const thuTu = nhom.map(n => n.ma), bac = c => thuTu.indexOf(c.split('.')[0]), DE = new Set(['A1.1', 'A1.2', 'A3.1'])
const luyen = i => nhom.slice(i + 1).flatMap(n => n.bai).map(x => ({ so: x.so, y: x.y.filter(y => y.cau.length && y.cau.every(c => bac(c) <= i) && y.cau.some(c => bac(c) === i && !DE.has(c))).map(y => y.ten) })).filter(x => x.y.length)
// ---- công thức
const e = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const t = s => s.split('$').map((p, i) => i % 2 ? `<span class="ct">${katex.renderToString(p, { throwOnError: true, strict: false, output: 'html' })}</span>` : e(p)).join('').replace(/(<span class="ct">(?:(?!<span class="ct">).)*<\/span>)([,.;:)]+)/g, '<span class="nb">$1$2</span>').replace(/\((<span class="(?:nb|ct)">)/g, '$1(')
const KD = join(GOC, 'node_modules/katex/dist')
const css = fs.readFileSync(join(KD, 'katex.min.css'), 'utf8').replace(/src:url\((fonts\/[^)]+\.woff2)\)[^;}]*/g, (_, f) => `src:url(data:font/woff2;base64,${fs.readFileSync(join(KD, f)).toString('base64')}) format("woff2")`)
const khoang = ma => { const v = [...cau].filter(([c]) => c.startsWith(ma + '.')).map(([, x]) => x.so); return `${v[0]}–${v.at(-1)}` }
const nhan = y => `<em class="nhan">${[...y.cau.map(c => `<a href="#c${cau.get(c).so}">câu ${cau.get(c).so}</a>`), ...y.mo.map(c => `<a class="mo" href="#c${cau.get(c).so}">từ câu ${cau.get(c).so}</a>`)].join(' ') || '<u>ngoài chuỗi</u>'}</em>`
const noi = (ds, i) => { const a = [...ds.filter(o => o.g === i), ...ds.filter(o => o.g !== i)], g = a.slice(0, 7); return g.map(o => `<a class="${o.g === i ? 'day' : 'khac'}" href="#b${o.x.so}">${o.x.so}${o.y.ten}</a>`).join(' ') + (a.length > 7 ? ` <span class="khac">và ${a.length - 7} ý nữa</span>` : '') }
const raChuoi = (n, i) => `<table class="chuoi"><tr><th>Câu</th><th>Chuỗi lý thuyết dạy liền</th><th>Bài tập hỏi lại</th><th>Số lần</th></tr>${chuoi(n.ma).map(v => `<tr id="c${v.so}" class="${v.h.length > 1 ? '' : v.h.length ? 'mot' : 'ko'}"><td>${v.so}</td><td>${t(v.chu.replace(/@([A-F]\d\.\d+)/g, (_, c) => cau.get(c).so))}${v.kho ? '<i class="sao">★</i>' : ''}</td><td>${noi(v.h, i)}${v.m.length ? ` <span class="khac">· mở rộng ${noi(v.m, i)}</span>` : ''}</td><td>${v.h.length}</td></tr>`).join('')}</table>`
const raBai = x => `<article class="bai" id="b${x.so}"><div class="de"><b class="so">Bài ${x.so}.</b> <span class="ng">(${e(x.nguon)})<i class="d"> · ${MA[x.id] ?? CO_SAN[x.id]?.ma}</i></span><p>${t(x.de.join(' '))}</p></div><figure class="hb">${hinhBai(x.id)}</figure>${x.y.map(y => `<p class="y"><b>${y.ten})</b><span>${t(y.chu)}${y.kho ? '<i class="sao" title="ý nâng cao">★</i>' : ''}</span>${nhan(y)}</p>`).join('')}</article>`
const raNhom = (n, i) => { const l = luyen(i); return `<section id="${n.ma}"><header class="nh"><div><h2><small>Nhóm ${i + 1}</small>${t(n.ten)}</h2><p>${t(deGoc[n.ma])}</p><p class="st">Học trước: <b>câu ${khoang(n.ma)}</b> trong Sổ tay (bài toán ${n.ma}).</p></div><figure>${HINH[HINH_NHOM[n.ma]]}</figure></header>${raChuoi(n, i)}${n.bai.filter(x => !x.chuyen).map(raBai).join('')}${n.bai.some(x => x.chuyen) ? `<h3 class="ch">Cuối chuỗi · bài chuyên</h3>${n.bai.filter(x => x.chuyen).map(raBai).join('')}` : ''}${l.length ? `<p class="lt"><b>Luyện thêm khi học xong nhóm này:</b> ${l.map(x => `ý ${x.y.join(', ')} <a href="#b${x.so}">bài ${x.so}</a>`).join(' · ')}.</p>` : ''}</section>` }
const tong = nhom.reduce((s, n) => s + n.bai.length, 0)
const html = `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Quyển bài tập Hình 9 học kì 2 — mô hình trực tâm (xem thử)</title><style>${css}
*{box-sizing:border-box}body{font:17px/1.65 "Times New Roman",serif;color:#1c2733;max-width:860px;margin:0 auto;padding:24px 18px 80px;background:#fff}
h1{font-size:28px;color:#1f3a5f;text-align:center;margin:6px 0 4px}.phu{text-align:center;color:#5b6b7b;margin:0 0 22px}.katex{font-size:1.04em}.ct,.nb{white-space:nowrap}
.ml{border:1px solid #d6e2ec;border-radius:10px;background:#f8fbfd;padding:12px 20px;margin:0 0 30px}.ml a{display:flex;gap:10px;color:#22303f;text-decoration:none;padding:3px 0}.ml a b{color:#1f5f8b;white-space:nowrap}.ml a u{margin-left:auto;text-decoration:none;color:#5b6b7b;white-space:nowrap}
.nh{display:flex;gap:20px;align-items:center;border:1px solid #cfdde9;border-left:6px solid #1f5f8b;border-radius:10px;background:#f6fafd;padding:12px 18px;margin:44px 0 18px}.nh>div{flex:1;min-width:0}.nh p{margin:4px 0}.nh figure{margin:0;width:210px;flex:none}.nh svg{display:block;width:100%;height:auto}
h2{font-size:21px;line-height:1.3;color:#1f3a5f;margin:0 0 6px}h2 small{display:block;font-size:15px;color:#b23a72}.st{color:#1f5f8b}
.hb{margin:4px auto 6px;width:300px;max-width:100%}.hb svg,.hb img{display:block;width:100%;height:auto}.bai{margin:0 0 20px}.bai p{margin:2px 0}.so{color:#1f5f8b;font-size:18px}.ng{color:#5b6b7b;font-style:italic;font-size:15px}.y{display:flex;gap:8px;padding-left:14px}.y>b{flex:none;width:1.3em}.sao{font-style:normal;color:#c9761a;margin-left:5px}
.ch{font-size:18px;color:#b23a72;border-top:2px solid #f0d3e0;padding-top:10px;margin:26px 0 12px}.lt{border-top:1px dashed #9db3c6;padding-top:10px;color:#22303f}.lt a{color:#1f5f8b}
.nut{text-align:center}.nut button{font:bold 15px Arial,sans-serif;color:#fff;background:#1f5f8b;border:0;border-radius:8px;padding:9px 18px;cursor:pointer}.chu{color:#4b5a69;font-size:15.5px;line-height:1.5}
.tong,.chuoi{width:100%;border-collapse:collapse;font-size:15.5px;line-height:1.45}.tong{margin:0 0 10px}.tong td,.tong th,.chuoi td,.chuoi th{border:1px solid #cfdde9;padding:5px 8px;text-align:left;vertical-align:top}.tong th,.chuoi th{background:#eef4f9;color:#1f3a5f}.tong a,.chuoi a,.nhan a{color:#1f5f8b;text-decoration:none}
.chuoi{margin:0 0 26px}.chuoi td:first-child{font-weight:bold;color:#b23a72;text-align:center}.chuoi td:nth-child(3){width:27%}.chuoi td:last-child{text-align:center;font-weight:bold;width:52px}.chuoi .day{font-weight:bold}.chuoi .khac,.chuoi .khac a{color:#6c7a88}.chuoi .mot td{background:#fff8e6}.chuoi .ko td{background:#fde8e8}tr:target td{outline:2px solid #b23a72}
.nhan{margin-left:auto;flex:none;font:bold 12.5px/1.5 Arial,sans-serif;text-align:right;width:92px}.nhan a{display:block;color:#b23a72}.nhan a.mo{color:#8a6410}.nhan u{text-decoration:none;color:#6c7a88}
body:not(.hs) .lt,.hs .chuoi,.hs .nhan,.hs .d{display:none}
@media(max-width:640px){.nh{flex-direction:column}.nh figure{width:200px}.ct,.nb{white-space:normal}.tong,.chuoi{font-size:14px}.chuoi td,.tong td,.chuoi th,.tong th{padding:4px 5px}.y{flex-wrap:wrap}.y>span{flex:1;min-width:0}.nhan{width:100%;text-align:left;padding-left:1.8em}.nhan a{display:inline;margin-right:8px}}
@page{size:A4;margin:18mm 16mm 18mm;@bottom-center{content:counter(page);font:11pt "Times New Roman"}}
@media print{body{max-width:none;padding:0;font-size:12pt;line-height:1.5}*{print-color-adjust:exact;-webkit-print-color-adjust:exact}.so{font-size:12.5pt}.ng{font-size:10.5pt}section+section{break-before:page}.nh{margin-top:0;break-inside:avoid;break-after:avoid}.nh figure{width:48mm}.de{break-inside:avoid;break-after:avoid}.y{break-inside:avoid}.lt,tr{break-inside:avoid}}
</style><h1>QUYỂN BÀI TẬP HÌNH HỌC KÌ 2 — TOÁN 9</h1><p class="phu">Phần A · Mô hình trực tâm · ${tong} bài, ${nhom.length} nhóm · chỉ lấy đề từ năm học 2024–2025 trở đi · đề và hình đã vào kho, chờ duyệt; chưa giải · <i class="sao">★</i> ý nâng cao</p>
<p class="nut"><button type="button" onclick="document.body.classList.toggle('hs');this.textContent=document.body.classList.contains('hs')?'Xem bản duyệt':'Xem bản học sinh'">Xem bản học sinh</button></p>
<table class="tong"><tr><th>Nhóm</th><th></th><th>Bài tập</th><th class="d">Câu trong chuỗi</th><th class="d">Hỏi từ 2 lần</th><th class="d">Hỏi 1 lần</th><th class="d">Chưa hỏi</th></tr>${nhom.map((n, i) => { const v = chuoi(n.ma), q = k => v.filter(k).length; return `<tr><td>${i + 1}</td><td><a href="#${n.ma}">${t(n.ten)}</a></td><td>${n.bai[0].so}–${n.bai.at(-1).so}</td><td class="d">${v.length}</td><td class="d">${q(z => z.h.length > 1)}</td><td class="d">${q(z => z.h.length === 1)}</td><td class="d">${q(z => !z.h.length)}</td></tr>` }).join('')}</table>
<p class="chu d">Mỗi ý bài tập ghi rõ là câu nào trong chuỗi. <b>Từ câu …</b>: ý không có sẵn trong sổ lý thuyết nhưng làm được từ câu đó. Dòng nền vàng: mới có một bài hỏi. Số bài màu xám nằm ở nhóm khác.</p>
${nhom.map(raNhom).join('\n')}</html>`
fs.writeFileSync(join(GOC, 'reports/quyen-bai-tap-hinh-9-hk2.html'), html)
const mc = nhom.flatMap(n => chuoi(n.ma)), soY = k => moiY.filter(k).length
console.log(tong, 'bài (' + nhom.flatMap(n => n.bai).filter(x => x.chuyen).length + ' bài chuyên) ·', nhom.map(n => n.ma + ' ' + n.bai.length).join(' · '), '·', moiY.length, 'ý: trong chuỗi', soY(o => o.y.cau.length), '· mở rộng', soY(o => !o.y.cau.length && o.y.mo.length), '· ngoài', soY(o => !o.y.cau.length && !o.y.mo.length))
console.log('Chuỗi', mc.length, 'câu · hỏi ≥2 lần', mc.filter(v => v.h.length > 1).length, '· 1 lần', mc.filter(v => v.h.length === 1).map(v => v.so).join(' '), '· chưa hỏi', mc.filter(v => !v.h.length).map(v => v.so).join(' ') || 'không')
console.log('Câu không có bài nào trong CHÍNH nhóm của nó:', nhom.map((n, i) => n.ma + ': ' + (chuoi(n.ma).filter(v => !v.h.some(o => o.g === i)).map(v => `${v.so} (${v.h.map(o => o.x.so + o.y.ten).join(' ')})`).join(', ') || '—')).join(' | '))
