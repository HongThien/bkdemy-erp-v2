// Trang xem lời giải Hình 8 HK2: đề + từng ý (lời giải trái, hình phải).  node kho-rules/hinh/lo/k8-hk2-giai/xem.mjs <trạm> <tên tệp ra trong reports/>
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import katex from 'katex'
import { BAI } from './bai.mjs'
import { veY } from './may-lg.mjs'
import { docGiai, gocY } from './kiem.mjs'
const DAY = dirname(fileURLToPath(import.meta.url)), GOC = join(DAY, '../../../..'), [tram, ten] = process.argv.slice(2)
const { LG } = await import(`./hinh/${tram}.mjs`), theo = {}; for (const o of docGiai(tram)) (theo[o.id] ??= {})[o.y] = o
const TEN = {"A3":"Phân giác $AD$ và các đường song song","B1":"Tam giác có hai góc bằng nhau $\\widehat{ADE}=\\widehat{ACB}$","C5":"Trung điểm đi theo các đường song song","D2":"Phân giác $BD$ và $CE\\perp BD$","E3":"Trung điểm của $BC$ và hình bình hành $BHCK$","E4":"Phân giác góc $A$ và hai đường cao","F2":"Thêm đường cao $CK$","G1":"Thêm đường cao và hai hình chiếu của $D$","H3":"Đường vuông góc với $BD$","I1":"Đường thẳng qua một đỉnh của hình bình hành"}
const e = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const t = (s) => s.split('$').map((p, i) => i % 2 ? `<span class="ct">${katex.renderToString(p, { throwOnError: true, strict: false, output: 'html' })}</span>` : e(p)).join('').replace(/(<span class="ct">(?:(?!<span class="ct">).)*<\/span>)([,.;:)]+)/g, '<span class="nb">$1$2</span>')
const KD = join(GOC, 'node_modules/katex/dist'), css = fs.readFileSync(join(KD, 'katex.min.css'), 'utf8').replace(/src:url\((fonts\/[^)]+\.woff2)\)[^;}]*/g, (_, f) => `src:url(data:font/woff2;base64,${fs.readFileSync(join(KD, f)).toString('base64')}) format("woff2")`)
const dong = (l) => { const m = l.match(/^(Bước \d+):\s*(.*)$/); return m ? `<div class="buoc-dau"><span class="buoc-so">${m[1]}</span><span class="buoc-ten">${t(m[2])}</span></div>` : `<p${/^Vậy/.test(l) ? ' class="vay"' : ''}>${t(l)}</p>` }
const B = Object.keys(theo).map((id) => BAI[id]); let nY = 0
const bai = (b, i) => `<article class="bai" id="b${i + 1}"><h2>Bài ${i + 1} <small>· mô hình ${b.nhom}: ${t(TEN[b.nhom])}</small></h2><p>${t(b.dan)}</p>${b.y.map((hoi, j) => { const y = 'abcdefgh'[j], o = theo[b.id][y]; nY++; return `<section><p class="hoi"><b>${y})</b> ${t(hoi)}</p><div class="lg"><figure>${veY(gocY(b.id, y), LG[b.id + '.' + y]).svg}</figure><p class="dau">Lời giải</p>${o.dong.map(dong).join('')}</div></section>` }).join('')}</article>`
const than = B.map(bai).join('')
const html = `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Hình 8 học kì 2 — lời giải mẫu</title><style>${css}
*{box-sizing:border-box}body{font:17px/1.6 "Times New Roman",serif;color:#1c2733;max-width:1000px;margin:0 auto;padding:24px 18px 80px;background:#fff}h1{font-size:26px;color:#1f3a5f;text-align:center;margin:6px 0}.phu{text-align:center;color:#5b6b7b;margin:0 0 20px}
.ml{columns:2;border:1px solid #d6e2ec;border-radius:10px;background:#f8fbfd;padding:12px 18px}.ml a{display:block;color:#1f5f8b;text-decoration:none;break-inside:avoid;padding:2px 0}h2{font-size:20px;color:#1f3a5f;border-left:6px solid #1f5f8b;background:#f6fafd;padding:8px 14px;margin:40px 0 14px}h2 small{font-weight:normal;color:#5b6b7b}
.bai p{margin:1px 0}section{margin:10px 0 0}.bai .hoi{margin:8px 0 4px}.lg{border-left:3px solid #d6e2ec;padding:2px 0 4px 14px;overflow:hidden}.lg figure{float:right;width:320px;max-width:44%;margin:0 0 8px 18px}.lg figure svg{display:block;width:100%;height:auto}.dau{color:#1f5f8b;font-weight:bold}.buoc-dau{display:flex;width:fit-content;max-width:100%;align-items:baseline;gap:8px;margin:8px 0 3px;padding:4px 12px 4px 5px;border:1px solid #d6e2ec;border-radius:7px;background:#f5f9fc}.buoc-so{flex:none;font:700 12px/1 Arial,sans-serif;color:#fff;background:#1f5f8b;border-radius:4px;padding:4px 7px}.buoc-ten{font-weight:bold;color:#1f3a5f}.vay{font-weight:bold}.bai p:has(.mfrac){margin:7px 0}.ct,.nb{white-space:nowrap}
@media(max-width:640px){.ml{columns:1}.ct,.nb{white-space:normal}.lg figure{float:none;width:100%;max-width:100%;margin:0 auto 8px}}</style><h1>HÌNH 8 HỌC KÌ 2 — LỜI GIẢI MẪU</h1><p class="phu">${B.length} bài, ${nY} ý · mỗi ý một lời giải và một hình · chưa ghi vào kho</p>
<nav class="ml">${B.map((b, i) => `<a href="#b${i + 1}">Bài ${i + 1} · ${b.nhom}: ${t(TEN[b.nhom])}</a>`).join('')}</nav>${than}</html>`
const ra = join(GOC, 'reports', ten); fs.writeFileSync(ra, html); console.log(B.length, 'bài ·', nY, 'ý →', ra, (html.length / 1e6).toFixed(1) + ' MB')
