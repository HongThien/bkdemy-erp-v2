// Trang xem lời giải Hình 8 HK2: đề + từng ý (lời giải trái, hình phải), xếp theo mô hình, số bài như sách.  node kho-rules/hinh/lo/k8-hk2-giai/xem.mjs <tên tệp ra trong reports/> [trạm…]
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import katex from 'katex'
import { BAI } from './bai.mjs'
import { veY } from './may-lg.mjs'
import { docGiai, gocY } from './kiem.mjs'
import { SACH } from './sach.mjs'
import { dep } from './dep.mjs'
import { PHAN_1, PHAN_2 } from '../k8-hk2-mo-hinh/de-xuat.data.mjs'
import { chu } from '../k8-hk2-so-tay/cong-cu.mjs'
const DAY = dirname(fileURLToPath(import.meta.url)), GOC = join(DAY, '../../../..'), [ten, ...chon] = process.argv.slice(2), TRAM = chon.length ? chon : fs.readdirSync(join(DAY, 'giai')).map((f) => f.replace('.md', ''))
const LG = {}, theo = {}; for (const tr of TRAM) { Object.assign(LG, (await import(`./hinh/${tr}.mjs`)).LG); for (const o of docGiai(tr)) (theo[o.id] ??= {})[o.y] = o }
const MH = [...PHAN_1, ...PHAN_2], TENB = Object.fromEntries(MH.flatMap((m) => m.bt.map((b) => [b.id, chu(b.ten)]))), SO = Object.fromEntries(Object.keys(SACH).map((id, i) => [id, i + 1]))
const e = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const t = (s) => s.split('$').map((p, i) => i % 2 ? `<span class="ct">${katex.renderToString(p, { throwOnError: true, strict: false, output: 'html' })}</span>` : e(p)).join('').replace(/(<span class="ct">(?:(?!<span class="ct">).)*<\/span>)([,.;:)]+)/g, '<span class="nb">$1$2</span>')
const KD = join(GOC, 'node_modules/katex/dist'), css = fs.readFileSync(join(KD, 'katex.min.css'), 'utf8').replace(/src:url\((fonts\/[^)]+\.woff2)\)[^;}]*/g, (_, f) => `src:url(data:font/woff2;base64,${fs.readFileSync(join(KD, f)).toString('base64')}) format("woff2")`)
const dong = (l) => { const m = l.match(/^(Bước \d+):\s*(.*)$/); return m ? `<div class="buoc-dau"><span class="buoc-so">${m[1]}</span><span class="buoc-ten">${t(m[2])}</span></div>` : `<p${/^Vậy/.test(l) ? ' class="vay"' : ''}>${t(l)}</p>` }
const B = Object.keys(SACH).filter((id) => theo[id]).map((id) => BAI[id]), NH = [...new Set(B.map((b) => b.nhom))]; let nY = 0
const bai = (b) => { const x = dep(b); return `<article class="bai" id="b${SO[b.id]}"><p><b class="so">Bài ${SO[b.id]}.</b> ${t(x.dan)}</p>${x.y.map((hoi, j) => { const y = 'abcdefgh'[j], o = theo[b.id][y]; nY++; return `<section><p class="hoi"><b>${y})</b> ${t(hoi)}</p><div class="lg"><figure>${veY(gocY(b.id, y), LG[b.id + '.' + y]).svg}</figure><p class="dau">Lời giải</p>${o.dong.map((l) => dong(l.replace(/\s*%k\s*$/, ''))).join('')}</div></section>` }).join('')}</article>` }
const than = NH.map((n) => `<h2 id="${n}">${n}. ${t(TENB[n])}</h2>${B.filter((b) => b.nhom === n).map(bai).join('')}`).join('')
const html = `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Hình 8 học kì 2 — lời giải</title><style>${css}
*{box-sizing:border-box}body{font:17px/1.6 "Times New Roman",serif;color:#1c2733;max-width:1000px;margin:0 auto;padding:24px 18px 80px;background:#fff}h1{font-size:26px;color:#1f3a5f;text-align:center;margin:6px 0}.phu{text-align:center;color:#5b6b7b;margin:0 0 20px}
.ml{columns:2;border:1px solid #d6e2ec;border-radius:10px;background:#f8fbfd;padding:12px 18px}.ml a{display:block;color:#1f5f8b;text-decoration:none;break-inside:avoid;padding:2px 0}h2{font-size:20px;color:#1f3a5f;border-left:6px solid #1f5f8b;background:#f6fafd;padding:8px 14px;margin:40px 0 14px}h2 small{font-weight:normal;color:#5b6b7b}
.bai{margin:0 0 36px;content-visibility:auto;contain-intrinsic-size:auto 1300px}.so{color:#1f5f8b;font-size:18px}.bai p{margin:1px 0}section{margin:10px 0 0}.bai .hoi{margin:8px 0 4px}.lg{border-left:3px solid #d6e2ec;padding:2px 0 4px 14px;overflow:hidden}.lg figure{float:right;width:320px;max-width:44%;margin:0 0 8px 18px}.lg figure svg{display:block;width:100%;height:auto}.dau{color:#1f5f8b;font-weight:bold}.buoc-dau{display:flex;width:fit-content;max-width:100%;align-items:baseline;gap:8px;margin:8px 0 3px;padding:4px 12px 4px 5px;border:1px solid #d6e2ec;border-radius:7px;background:#f5f9fc}.buoc-so{flex:none;font:700 12px/1 Arial,sans-serif;color:#fff;background:#1f5f8b;border-radius:4px;padding:4px 7px}.buoc-ten{font-weight:bold;color:#1f3a5f}.vay{font-weight:bold}.bai p:has(.mfrac){margin:7px 0}.ct,.nb{white-space:nowrap}
@media(max-width:640px){.ml{columns:1}.ct,.nb{white-space:normal}.lg figure{float:none;width:100%;max-width:100%;margin:0 auto 8px}}</style><h1>HÌNH 8 HỌC KÌ 2 — LỜI GIẢI</h1><p class="phu">${B.length} bài, ${nY} ý · mỗi ý một lời giải và một hình · số bài như trong sách bài tập · đã ghi vào kho, chờ duyệt</p>
<nav class="ml">${NH.map((n) => `<a href="#${n}">${n}. ${t(TENB[n])} — ${B.filter((b) => b.nhom === n).length} bài</a>`).join('')}</nav>${than}</html>`
const ra = join(GOC, 'reports', ten); fs.writeFileSync(ra, html); console.log(B.length, 'bài ·', nY, 'ý →', ra, (html.length / 1e6).toFixed(1) + ' MB')
