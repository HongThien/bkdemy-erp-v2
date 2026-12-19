// Trang xem lời giải: đề + từng ý (lời giải trái, hình lời giải phải), xếp theo mô hình. node kho-rules/hinh/lo/k7-hk2-giai/xem.mjs [trạm…] → reports/hinh-7-hk2-loi-giai.html
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import katex from 'katex'
import { gom, DE, HINH } from './chung.mjs'
import { veY } from './may-lg.mjs'
import { gocY } from './kiem.mjs'
import { PHAN, MOI, DE as NH } from '../k7-hk2-so-tay/nhom.mjs'
const DAY = dirname(fileURLToPath(import.meta.url)), GOC = join(DAY, '../../../..'), chi = process.argv.slice(2)
const G = (await gom()).filter((o) => !chi.length || chi.includes(o.tram)), theo = new Map(); for (const o of G) (theo.get(o.id) ?? theo.set(o.id, {}).get(o.id))[o.y] = o
const B = [...DE.values()].filter((b) => theo.has(b.id)), nhom = PHAN.flatMap((p) => p[2].toUpperCase().split(' ')).filter((g) => B.some((b) => b.goc === g)), e = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const t = (s) => s.split('$').map((p, i) => i % 2 ? `<span class="ct">${katex.renderToString(p, { throwOnError: true, strict: false, output: 'html' })}</span>` : e(p)).join('').replace(/(<span class="ct">(?:(?!<span class="ct">).)*<\/span>)([,.;:)]+)/g, '<span class="nb">$1$2</span>')
const KD = join(GOC, 'node_modules/katex/dist'), css = fs.readFileSync(join(KD, 'katex.min.css'), 'utf8').replace(/src:url\((fonts\/[^)]+\.woff2)\)[^;}]*/g, (_, f) => `src:url(data:font/woff2;base64,${fs.readFileSync(join(KD, f)).toString('base64')}) format("woff2")`)
const dong = (l) => { const m = l.match(/^(Bước \d+):\s*(.*)$/); return m ? `<div class="buoc-dau"><span class="buoc-so">${m[1]}</span><span class="buoc-ten">${t(m[2])}</span></div>` : `<p${/^Vậy/.test(l) ? ' class="vay"' : ''}>${t(l)}</p>` }
let so = 0
const bai = (b) => `<article class="bai"><p><b class="so">Bài ${++so}.</b> <span class="ng">(${e(b.nguon)}) · ${b.hhb}</span></p><p>${t(b.loi_dan)}</p>${b.y.map((y) => { const o = theo.get(b.id)[y.nhan]; return `<section><p class="hoi"><b>${y.nhan})</b> ${y.da_biet ? t(y.da_biet) + ' ' : ''}${t(y.hoi)}</p>${o ? `<div class="lg"><figure>${veY(gocY(b.id, y.nhan), o.lg).svg}</figure><p class="dau">Lời giải</p>${o.chu.split('\n').map(dong).join('')}</div>` : '<p>(chưa có)</p>'}</section>` }).join('')}</article>`
const html = `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Hình 7 học kì 2 — lời giải</title><style>${css}
*{box-sizing:border-box}body{font:17px/1.6 "Times New Roman",serif;color:#1c2733;max-width:1000px;margin:0 auto;padding:24px 18px 80px;background:#fff}h1{font-size:26px;color:#1f3a5f;text-align:center;margin:6px 0}.phu{text-align:center;color:#5b6b7b;margin:0 0 20px}
.ml{columns:2;border:1px solid #d6e2ec;border-radius:10px;background:#f8fbfd;padding:12px 18px}.ml a{display:block;color:#1f5f8b;text-decoration:none;break-inside:avoid;padding:2px 0}h2{font-size:21px;color:#1f3a5f;border-left:6px solid #1f5f8b;background:#f6fafd;padding:8px 14px;margin:40px 0 16px}
.bai{margin:0 0 34px;content-visibility:auto;contain-intrinsic-size:auto 1400px}.bai p{margin:1px 0}.so{color:#1f5f8b;font-size:18px}.ng{color:#5b6b7b;font-style:italic;font-size:15px}section{margin:10px 0 0}.bai .hoi{margin:8px 0 4px}.lg{border-left:3px solid #d6e2ec;padding:2px 0 4px 14px;overflow:hidden}.lg figure{float:right;width:300px;max-width:42%;margin:0 0 8px 18px}.lg figure svg{display:block;width:100%;height:auto}.dau{color:#1f5f8b;font-weight:bold}.buoc-dau{display:flex;width:fit-content;max-width:100%;align-items:baseline;gap:8px;margin:8px 0 3px;padding:4px 12px 4px 5px;border:1px solid #d6e2ec;border-radius:7px;background:#f5f9fc}.buoc-so{flex:none;font:700 12px/1 Arial,sans-serif;color:#fff;background:#1f5f8b;border-radius:4px;padding:4px 7px;letter-spacing:.02em}.buoc-ten{font-weight:bold;color:#1f3a5f}.vay{font-weight:bold}.ct,.nb{white-space:nowrap}
@media(max-width:640px){.ml{columns:1}.ct,.nb{white-space:normal}.lg figure{float:none;max-width:100%;margin:0 auto 8px}}</style><h1>HÌNH 7 HỌC KÌ 2 — LỜI GIẢI</h1><p class="phu">${B.length} bài, ${G.length} ý · mỗi ý một lời giải và một hình · chờ duyệt</p>
<nav class="ml">${nhom.map((n) => `<a href="#${n}">${MOI[n]}. ${t(NH[n].ten.replace(/△([A-Z]{3})/g, "$\\triangle $1$"))} — ${B.filter((b) => b.goc === n).length} bài</a>`).join('')}</nav>${nhom.map((n) => `<h2 id="${n}">${MOI[n]}. ${t(NH[n].ten.replace(/△([A-Z]{3})/g, "$\\triangle $1$"))}</h2>${B.filter((b) => b.goc === n).map(bai).join('')}`).join('')}</html>`
const ra = join(GOC, 'reports', chi.length ? 'hinh-7-hk2-loi-giai-thu.html' : 'hinh-7-hk2-loi-giai.html'); fs.writeFileSync(ra, html)
console.log(B.length, 'bài ·', G.length, 'ý →', ra, (html.length / 1e6).toFixed(1) + ' MB')
