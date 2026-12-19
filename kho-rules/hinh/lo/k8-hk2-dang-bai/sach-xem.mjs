// Dựng SÁCH BÀI TẬP HÌNH 8 HỌC KÌ 2 THEO DẠNG BÀI. Chỉ đọc tệp, không đụng DB.
// Từ gốc repo: node kho-rules/hinh/lo/k8-hk2-dang-bai/sach-xem.mjs → reports/sach-bai-tap-dang-bai-hinh-8-hk2.html (in: sach-pdf.mjs)
import fs from 'node:fs'
import katex from 'katex'
import { kiemSvg } from '../../../../scripts/anh/nhan_khong_de.mjs'
import { HINH } from '../k8-hk2-so-tay/cong-cu.mjs'
import { nguon } from '../k8-hk2-sach-bai-tap/nguon.mjs'
import { PHAN } from './dang.mjs'
import { SACH_DANG, HINH_SACH, CHU, LAP, MAU, loiXep } from './sach.mjs'
const loi = [...loiXep], MAU_PHAN = ['#2f7d5b', '#1f6fa8', '#a03468', '#b8650f', '#1f3a5f', '#5b4a8a'], BAI = SACH_DANG.flatMap((x) => x.bai)
const e = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const ct = (p) => p.replace(/\\frac/g, '\\dfrac').replace(/(\d),(\d)/g, '$1{,}$2').replace(/(?<=[A-Z]{2})\.(?=[A-Z]{2})/g, '\\cdot ').replace(/(\d)\s*(?:\\[,;])?\s*(cm|dm|m)(?![a-z])/g, '$1\\text{ $2}').replace(/\\,\\text\{\s*cm\}/g, '\\text{ cm}').replace(/S_\{\\triangle ?/g, 'S_{')
const t = (s) => s.replace(/\s+/g, ' ').replace(/;\s*\.?$/, '.').replace(/ ([;,.:?])/g, '$1').replace(/(\d)\$ ?(cm|dm|m)(?![a-zà-ỹ])/g, '$1$$\u00a0$2').replace(/Chứng minh( rằng)?\s*:/g, 'Chứng minh$1').replace(/([^.?:])$/, '$1.').replace(/([.?])\.$/, '$1').split('$').map((p, i) => (i % 2 ? `<span class="ct">${katex.renderToString(ct(p), { throwOnError: true, strict: false, output: 'html' })}</span>` : e(p))).join('').replace(/(<span class="ct">(?:(?!<span class="ct">).)*<\/span>)([,.;:?)]+)/g, '<span class="nb">$1$2</span>').replace(/\((<span class="(?:nb|ct)">)/g, '$1(')
const raBai = (b) => `<article class="bai" id="b${b.so}"><p class="dau"><b class="so">Bài ${b.so}.</b> <span class="ng">(${e(nguon(b.k))})</span><a class="h" href="#h${b.hinh[0]}">Hình ${b.hinh.join(', ')}</a></p><p>${t(b.dan)}</p>${b.y.map((s, i) => `<p class="y${b.dich.includes(CHU[i]) ? '' : ' mo'}"><b>${CHU[i]})</b><span>${t(s)}${b.dich.includes(CHU[i]) && b.sao.includes(CHU[i]) ? '<i class="sao">★</i>' : ''}</span></p>`).join('')}</article>`
const soY = (ds) => ds.reduce((n, b) => n + b.dich.length, 0), khoang = (ds) => (ds.length ? (ds.length > 1 ? `${ds[0].so} – ${ds.at(-1).so}` : ds[0].so) : '')
const phan = PHAN.map(([ten], i) => ({ so: i + 1, ten, ds: SACH_DANG.filter((x) => x.d.phan === i + 1) }))
for (const x of SACH_DANG) if (!x.bai.length) loi.push('dạng trống ' + x.d.so)
for (const b of BAI) for (const s of [b.dan, ...b.y]) if (/hình (vẽ|bên|dưới)/i.test(s)) loi.push(`bài ${b.so} nhắc hình: ${s.slice(0, 60)}`)
for (const h of HINH_SACH) { if (!HINH[h.ma]) loi.push('thiếu hình ' + h.ma); else { const l = kiemSvg(HINH[h.ma]); if (l.length) loi.push(h.ma + ' ' + JSON.stringify(l).slice(0, 120)) } }
const cao = (svg) => { const [, , w, c] = svg.match(/viewBox="([^"]*)"/)[1].trim().split(/\s+/).map(Number); return c / w > 0.8 }
const KD = 'node_modules/katex/dist/', css = fs.readFileSync(KD + 'katex.min.css', 'utf8').replace(/src:url\((fonts\/[^)]+\.woff2)\)[^;}]*/g, (_, f) => `src:url(data:font/woff2;base64,${fs.readFileSync(KD + f).toString('base64')}) format("woff2")`)
const CSS = `${css}
*{box-sizing:border-box}body{font:17px/1.6 "Times New Roman",serif;color:#1c2733;max-width:860px;margin:0 auto;padding:24px 18px 80px;background:#fff}
h1.bia{font-size:28px;color:#1f3a5f;text-align:center;margin:6px 0 4px}.phu{text-align:center;color:#5b6b7b;margin:0 0 18px}.katex{font-size:1.04em}.ct,.nb{white-space:nowrap}
h1.phan,h2.cuoi{display:flex;align-items:center;gap:18px;background:var(--m);color:#fff;border-radius:10px;padding:16px 22px;margin:64px 0 22px;font-size:25px;line-height:1.3}h1.phan span{flex:none;font-size:16px;letter-spacing:1px;background:#fff;color:var(--m);border-radius:6px;padding:5px 12px}h1.phan b{text-transform:uppercase}
h4.dang{display:flex;align-items:center;gap:12px;font-size:18.5px;line-height:1.35;color:#1f3a5f;background:color-mix(in srgb,var(--m) 10%,#fff);border:1.5px solid color-mix(in srgb,var(--m) 45%,#fff);border-radius:14px;padding:9px 16px 9px 10px;margin:34px 0 14px}h4.dang>span{flex:none;background:var(--m);color:#fff;border-radius:9px;padding:3px 11px;font-size:16px}
.bai{margin:0 0 22px}.bai p{margin:3px 0}.so{color:var(--m);font-size:18px}.ng{color:#5b6b7b;font-style:italic;font-size:15px}.h{margin-left:auto;flex:none;font-size:15px;color:#5b6b7b;text-decoration:none}.dau{display:flex;gap:8px;align-items:baseline}
.y{display:flex;gap:8px;padding-left:14px}.y>b{flex:none;min-width:1.3em;color:#b3261e}.y>span{flex:1;min-width:0}.mo,.mo>b{color:#7d8996}.mo>b{font-weight:normal}.y:has(.mfrac),.bai>p:has(.mfrac){margin:9px 0}.sao{font-style:normal;color:#c9761a;margin-left:5px}
.cd{border-left:4px solid #e08a1e;background:#fff5e8;border-radius:6px;padding:8px 16px;margin:0 0 20px}.cd p{margin:4px 0}.cd .x{color:#7d8996}.cd .d{color:#b3261e}
.tong{width:100%;border-collapse:collapse;font-size:15.5px;line-height:1.45;margin:0 0 18px}.tong td,.tong th{border:1px solid #cfdde9;padding:5px 8px;text-align:left}.tong th{background:#eef4f9;color:#1f3a5f}.tong a{color:inherit;text-decoration:none}.tong .n{text-align:center;white-space:nowrap}.tong .mh td{background:var(--m);color:#fff;font-weight:bold}
.hinh{display:grid;grid-template-columns:repeat(3,1fr);gap:16px 20px}.hinh figure{margin:0;break-inside:avoid}.hinh figcaption{font-size:15px;color:#5b6b7b;line-height:1.35}.hinh figcaption b{color:#1f3a5f;margin-right:6px}.hinh svg{display:block;width:100%;height:auto;max-height:190px}
@media screen and (max-width:640px){h1.phan{display:block;font-size:20px;padding:14px 16px}h1.phan span{display:inline-block;font-size:13px;margin-bottom:8px}h1.phan b{display:block}h4.dang{font-size:17px}.ct,.nb{white-space:normal}.dau{flex-wrap:wrap}.tong{font-size:14px}.tong td,.tong th{padding:4px 5px}.hinh{grid-template-columns:1fr 1fr;gap:12px}}
@media print{h4.dang{break-after:avoid;break-inside:avoid}.bai,tr{break-inside:avoid}}`
const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sách bài tập theo dạng bài Hình 8 học kì 2</title><style>${CSS}</style></head><body>
<h1 class="bia">SÁCH BÀI TẬP HÌNH 8 THEO DẠNG BÀI — HỌC KÌ 2</h1><p class="phu">${BAI.length} bài · ${SACH_DANG.length} dạng, cùng số với sổ tay dạng bài · đề từ năm học 2024–2025</p>
<table class="tong"><tr><th>Dạng</th><th></th><th class="n">Bài</th><th class="n">Số ý phải làm</th></tr>${phan.map((p) => `<tr class="mh" style="--m:${MAU_PHAN[p.so - 1]}"><td>${p.so}</td><td><a href="#p${p.so}">${e(p.ten)}</a></td><td class="n">${khoang(p.ds.flatMap((x) => x.bai))}</td><td class="n">${soY(p.ds.flatMap((x) => x.bai))}</td></tr>${p.ds.map((x) => `<tr><td>${x.d.so}</td><td><a href="#d${x.d.ma}">${e(x.d.ten)}</a></td><td class="n">${khoang(x.bai)}</td><td class="n">${soY(x.bai)}</td></tr>`).join('')}`).join('')}</table>
<div class="cd"><p><b class="d">a)</b> chữ đen: ý phải làm.</p><p class="x">a) chữ xám: ý của dạng khác, được dùng kết quả.</p><p><b>Hình 1, Hình 2…</b>: hình ở cuối sách. Tự vẽ vào vở trước, vẽ xong mới so.</p><p><i class="sao">★</i> ý nâng cao.</p></div>
${phan.map((p) => `<section style="--m:${MAU_PHAN[p.so - 1]}"><h1 class="phan" id="p${p.so}"><span>PHẦN ${p.so}</span><b>${e(p.ten)}</b></h1>${p.ds.map((x) => `<h4 class="dang" id="d${x.d.ma}"><span>${x.d.so}</span><b>${e(x.d.ten)}</b></h4>${x.bai.map(raBai).join('\n')}`).join('\n')}</section>`).join('\n')}
<section style="--m:#1f3a5f"><h2 class="cuoi" id="cuoi">Hình để đối chiếu</h2><div class="hinh">${HINH_SACH.map((h) => `<figure id="h${h.so}"${cao(HINH[h.ma]) ? ' class="cao"' : ''}><figcaption><b>Hình ${h.so}</b>Bài ${h.bai.join(', ')}</figcaption>${HINH[h.ma]}</figure>`).join('')}</div></section></body></html>`
fs.writeFileSync('reports/sach-bai-tap-dang-bai-hinh-8-hk2.html', html)
console.log(`${BAI.length} bài · ${soY(BAI)} ý · ${HINH_SACH.length} hình · bỏ ${Object.keys(LAP).length} ý lặp, ${MAU.length} ý là câu mẫu · từng Phần ${phan.map((p) => soY(p.ds.flatMap((x) => x.bai))).join(' / ')} · từng dạng ${SACH_DANG.map((x) => x.d.so + ':' + soY(x.bai)).join(' ')}`)
console.log(loi.length ? '⚠ ' + loi.join('\n⚠ ') : 'không có lỗi')
