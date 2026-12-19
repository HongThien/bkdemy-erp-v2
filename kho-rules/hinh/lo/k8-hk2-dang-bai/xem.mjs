// Dựng SỔ TAY DẠNG BÀI HÌNH 8 HỌC KÌ 2 (spec-hinh §A4 phần 2; khuôn dạng theo spec-so-tay-kien-thuc §2b.8). Chỉ đọc tệp, không đụng DB.
// Từ gốc repo: node kho-rules/hinh/lo/k8-hk2-dang-bai/xem.mjs → reports/so-tay-dang-bai-hinh-8-hk2.html
// noi-dung.md: "# PHẦN n" · "@@T1" = mở dạng (tên ở dang.mjs) · "> …" dấu hiệu nhận ra · "@câu 12b" = ý b bài 12 của sách bài tập theo mô hình, lời giải và hình lấy nguyên từ ../k8-hk2-giai (đã kiểm, đã ghi kho).
import fs from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import katex from 'katex'
import { dungSoTay } from '../../../../scripts/so-tay/xem.mjs'
import { kiemSvg } from '../../../../scripts/anh/nhan_khong_de.mjs'
import { HINH as NEN, chu, loi } from '../k8-hk2-so-tay/cong-cu.mjs'
import './hinh.mjs'
import { dauPhan, CSS_PHAN } from '../k8-hk2-so-tay/dau-phan.mjs'
import { SACH } from '../k8-hk2-giai/sach.mjs'
import { GIAI, BAI_GOC, TRAM } from '../k8-hk2-giai/de-kho.mjs'
import { BAI } from '../k8-hk2-giai/bai.mjs'
import { dep } from '../k8-hk2-giai/dep.mjs'
import { gocY } from '../k8-hk2-giai/kiem.mjs'
import { veY } from '../k8-hk2-giai/may-lg.mjs'
import { NHOM } from '../k8-hk2-sach-bai-tap/cong-cu.mjs'
import { nguon } from '../k8-hk2-sach-bai-tap/nguon.mjs'
import { DANG, PHAN } from './dang.mjs'
import { XEP } from './xep.mjs'
import { soBai } from './sach.mjs'
const DAY = dirname(fileURLToPath(import.meta.url)), RA = 'so-tay-dang-bai-hinh-8-hk2.html', IDS = Object.keys(SACH), CHU = 'abcdefgh'
const LG = {}; for (const t of TRAM) Object.assign(LG, (await import(`../k8-hk2-giai/hinh/${t}.mjs`)).LG)
const giai = new Map(GIAI.map((g) => [g.id + '.' + g.y, g.chu])), goc = new Map(BAI_GOC.map((b) => [b.id, b])), KHOA = new Map(NHOM.flatMap((n) => n.bai).map((b) => [b.id, b.k]))
const HINH = { ...NEN }, GI = {}, dung = [], sai = []
// ── Lời giải: giữ nguyên chữ đã ghi kho; "Bước N:" thành khung, dòng điều kiện của "Xét … có:" thụt vào
const e = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const t = (s) => s.split('$').map((p, i) => (i % 2 ? `<span class="ct">${katex.renderToString(p, { throwOnError: true, strict: false, output: 'html' })}</span>` : e(p))).join('').replace(/(<span class="ct">(?:(?!<span class="ct">).)*<\/span>)([,.;:)]+)/g, '<span class="nb">$1$2</span>').replace(/\((<span class="(?:nb|ct)">)/g, '$1(')
const raGiai = (s) => { let dk = false; return s.split('\n').map((l) => { const m = l.match(/^(Bước \d+):\s*(.*)$/); if (m) { dk = false; return `<div class="buoc-dau"><span class="buoc-so">${m[1]}</span><span class="buoc-ten">${t(m[2])}</span></div>` } if (/^(Do đó|Suy ra|Vậy)/.test(l)) dk = false; const r = `<p class="${/^Vậy/.test(l) ? 'ket' : dk ? 'dk' : 'lg'}${/(có:|được|suy ra)$/.test(l) ? ' noi' : ''}">${t(l)}</p>`; if (/^Xét .* có:$/.test(l)) dk = true; return r }).join('') }
const cau = (k) => {
  const id = IDS[parseInt(k) - 1], y = k.at(-1), i = CHU.indexOf(y), b = goc.get(id), x = b ? { dan: b.loi_dan, y: b.y.map((v) => v.hoi) } : dep(BAI[id]), g = giai.get(id + '.' + y)
  if (!g) throw new Error(`${k} chưa có lời giải`); if (dung.some((d) => d.k === k)) sai.push(`${k} lấy hai lần`)
  const v = veY(gocY(id, y), LG[id + '.' + y]), [, , w, h] = v.svg.match(/viewBox="([^"]*)"/)[1].trim().split(/\s+/).map(Number), ten = 'lg-' + k
  HINH[ten] = v.svg.replace('<svg', `<svg data-tl="${(h / w).toFixed(4)}" data-w="36"`); GI[k] = raGiai(g); dung.push({ k, id, i })
  return `[HÌNH: ${ten}]\n\n##VD\n[[${nguon(KHOA.get(id))}]]\n${x.dan}\n${x.y.slice(0, i + 1).map((s, j) => `${j === i ? '(*) ' : ''}${CHU[j]}) ${s}`).join('\n')}\nBài giải:\n[[LG:${k}]]`
}
const so = Object.fromEntries(IDS.map((id, i) => [id, i + 1])), y_ = {}; for (const id of IDS) XEP[id].forEach((k, i) => (y_[k] ??= []).push(so[id] + CHU[i]))
const apDung = (d) => { const c = soBai(d); return c ? `##NX Bài tập áp dụng\nBài ${[...new Set(c)].join(' – ')} sách bài tập.` : '' }
const khoi = fs.readFileSync(join(DAY, 'noi-dung.md'), 'utf8').replace(/\r\n/g, '\n').trim().split(/\n(?=@@|# PHẦN)/).map((s) => {
  const m = s.match(/^@@(\w+)\n([\s\S]*)$/), dong = (x) => x.split('\n').map((l) => { const c = l.match(/^@câu (\S+)$/); return c ? cau(c[1]) + '\n' : /^(#|\[|$)/.test(l) ? l : l.startsWith('> ') ? `##NX Dấu hiệu nhận ra\n${chu(l.slice(2))}` : chu(l) }).join('\n')
  if (!m) return /^# PHẦN (\d)/.test(s) ? dong(s).replace(/^# PHẦN (\d)/, (_, n) => `# PHẦN ${n}. ${PHAN[n - 1][0].toUpperCase()}`) : dong(s)
  const d = DANG[m[1]]; if (!d || d.xong) throw new Error('dạng ' + m[1]); d.xong = true
  return `### ${d.so}. ${d.ten}\n\n${dong(m[2]).trim()}\n\n${apDung(m[1])}`.trim()
})
for (const d of Object.values(DANG)) if (!d.xong) sai.push('chưa viết dạng ' + d.ma)
const md = khoi.join('\n\n')
for (const { k, id, i } of dung) { const d = [...md.matchAll(/^### (\d+\.\d+)\. .*$|\[\[LG:(\S+)\]\]/gm)]; let c = ''; for (const m of d) { if (m[1]) c = m[1]; else if (m[2] === k && DANG[XEP[id][i]].so !== c) sai.push(`câu mẫu ${k} đặt ở ${c} nhưng xếp dạng ${DANG[XEP[id][i]].so}`) } }
for (const m of md.matchAll(/\[HÌNH: ([^\]]+)\]/g)) { if (!HINH[m[1]]) sai.push('thiếu hình ' + m[1]); else if (!m[1].startsWith('lg-')) { const l = kiemSvg(HINH[m[1]]); if (l.length) sai.push(`${m[1]}: ${JSON.stringify(l).slice(0, 140)}`) } }
fs.writeFileSync(join(DAY, '.nguon.md'), md)
dungSoTay({ thuMuc: DAY, nguon: ['.nguon.md'], ra: RA, canh: '.xem.html', title: 'Sổ tay dạng bài Hình 8 học kì 2', biaTieuDe: 'SỔ TAY DẠNG BÀI HÌNH 8 — HỌC KÌ 2', biaPhu: 'Toán 8 · Định lí Thalès, tam giác đồng dạng, định lí Pythagore', hinh: HINH, mucLuc: true })
fs.rmSync(join(DAY, '.nguon.md')); fs.rmSync(join(DAY, '.xem.html'))
const CSS = `${CSS_PHAN}
h3.muc{font-size:19px;line-height:1.35;color:#1f3a5f;background:color-mix(in srgb,var(--m) 10%,#fff);border:1.5px solid color-mix(in srgb,var(--m) 45%,#fff);border-radius:14px;padding:9px 16px 9px 10px;margin:46px 0 10px;-webkit-print-color-adjust:exact;print-color-adjust:exact}h3.muc span{border-radius:9px;padding:3px 11px;font-size:16px}
p.dau-hieu{margin:8px 0 10px;padding-bottom:6px;break-after:avoid;page-break-after:avoid}p.dau-hieu b{color:#1fa58c}p.noi-ra{font:italic 13.5px/1.4 "Times New Roman",serif;color:#6b7785;margin:0 0 2px}
.kh{gap:9px 22px}.kh>span{min-width:0}.khoi p,.kh>span,.loi-giai p{padding-bottom:5px;margin-bottom:-1px}.khoi.pp li{margin:3px 0}.y-giai{margin-top:8px}
.ct,.nb{white-space:nowrap}.loi-giai p{margin-top:3px;line-height:1.7}.loi-giai p.dk{margin-left:26px}.loi-giai p.noi{break-after:avoid;page-break-after:avoid}.loi-giai p:has(.mfrac){margin-top:8px}.loi-giai .buoc-dau{margin:9px 0 3px}.loi-giai p.ket{margin-top:7px}
.cau{margin-bottom:26px}.cau>.khoi.vd,.loi-giai>:first-child,.buoc-dau{break-after:avoid;page-break-after:avoid}.hinh-phai svg{max-height:340px}
@media screen and (max-width:640px){.kh{grid-template-columns:1fr;gap:2px}.kh>span:nth-child(even){margin-bottom:10px}.ct,.nb{white-space:normal}}`
const f = join(DAY, '../../../../reports', RA)
let h = dauPhan(fs.readFileSync(f, 'utf8')).replace(/<div class="khoi nx"><span class="tag">Dấu hiệu nhận ra<\/span><p>([\s\S]*?)<\/p><\/div>/g, '<p class="dau-hieu"><b>Dấu hiệu nhận ra:</b> $1</p>').replace(/<p[^>]*>\[\[LG:(\S+?)\]\]<\/p>/g, (_, k) => GI[k]).replace(/<p>\[\[([^\]]+)\]\]<\/p>/g, '<p class="noi-ra">$1</p>')
h = h.replace('</head>', () => `<style>${CSS}</style></head>`)
if (/\[\[|undefined|NaN/.test(h)) sai.push('còn dấu chưa thay: ' + h.match(/.{40}(\[\[|undefined|NaN).{40}/)?.[0])
fs.writeFileSync(f, h)
console.log(`${Object.keys(DANG).length} dạng · ${dung.length} câu mẫu · ${Object.values(y_).flat().length - (y_.X?.length ?? 0)} ý đã xếp · ${(h.length / 1e6).toFixed(1)} MB`)
console.log([...loi, ...sai].length ? '⚠ ' + [...loi, ...sai].join('\n⚠ ') : 'không có lỗi')
