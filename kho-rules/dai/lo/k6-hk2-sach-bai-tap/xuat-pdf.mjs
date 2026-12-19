// Xuất PDF A4 sách bài tập Đại số 6 học kì 2, BẢN HỌC SINH (ẩn mã dạng, mã câu, bảng phủ, ô góp ý), từ reports/sach-bai-tap-dai-6-hk2.html (dựng bằng xem.mjs). Khuôn: ../k7-hk2-sach-bai-tap/xuat-pdf.mjs
// Chạy từ gốc repo: node kho-rules/dai/lo/k6-hk2-sach-bai-tap/xuat-pdf.mjs
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { xuatPdf } from '../../../../scripts/so-tay/xuat-pdf.mjs'
import { soatMucLuc } from '../k7-hk2-so-tay/soat-muc-luc.mjs'
const dich = process.argv[2] ?? 'reports/Sach-bai-tap-Dai-so-6-hoc-ki-2.pdf'
let h = fs.readFileSync('reports/sach-bai-tap-dai-6-hk2.html', 'utf8')
const tenPhan = [...h.matchAll(/<h1 class="phan"[^>]*><span>[^<]*<\/span><b>([^<]*)<\/b>/g)].map((m) => m[1][0] + m[1].slice(1).toLowerCase())
// Mục lục có số trang: xuatPdf dò theo id dạng m<số> ⇒ đổi id của Phần, nhóm, dạng sang dạng đó.
let k = 0; const ml = []
h = h.replace(/<(h1 class="phan"|h3 class="muc(?: th)? gy"|h4 class="dang gy") id="([^"]+)"><span>([^<]*)<\/span><b>([\s\S]*?)<\/b><\/h[134]>/g, (m, the, id, so, ten) => {
  const moi = 'm' + ++k, loai = the[1]; ml.push({ loai, id: moi, so, ten }); return m.replace(`id="${id}"`, `id="${moi}"`)
})
const dong = (x, chu) => `<a href="#${x.id}"><span>${chu}</span><u data-trang="${x.id}"></u></a>`
let p = -1; const phan = []
for (const x of ml) { if (x.loai === '1') phan.push([++p, x, []]); else if (x.loai === '3') phan[p][2].push(x) }
const mucLuc = `<nav class="muc-luc"><b>Mục lục</b>${phan.map(([i, x, n]) => `<div class="ml-phan">${dong(x, `Phần ${i + 1}. ${tenPhan[i]}`)}<ul>${n.map((y) => `<li>${dong(y, (/^\d/.test(y.so) ? `<i>${y.so}.</i> ` : '') + y.ten)}</li>`).join('')}</ul></div>`).join('')}</nav>`
h = h.replace('<body>', () => '<body class="hs">' + mucLuc).replace(/<p class="phu">[\s\S]*?<table class="tong">[\s\S]*?<\/table><p class="chu d">[\s\S]*?<\/p>/, '').replace(/<style>\.yk\{[\s\S]*?<\/script>/, '') // bỏ nút, bảng tổng, ô góp ý
if (/class="(nut|tong|chu d)"|yk-chep/.test(h.replace(/<style>[\s\S]*?<\/style>/, ''))) throw Error('phần đầu hoặc ô góp ý của bản duyệt còn sót')
h = h.replace(/@page\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}/g, '') // lề và số trang do xuatPdf lo, giữ lại là in hai số trang
const tam = path.join(os.tmpdir(), 'sach-bai-tap-dai-6-hk2-in.html'); fs.writeFileSync(tam, h)
await xuatPdf({
  nguon: tam, dich, mocCuoi: true, nhanPhan: 'Sách bài tập', tenPhan, dauTrang: 'SÁCH BÀI TẬP ĐẠI SỐ 6  ·  HỌC KÌ 2',
  cssThem: `.muc-luc>b{display:block}.muc-luc ul{list-style:none;margin:0;padding:0}.ml-phan{break-inside:avoid;margin:0 0 3mm}.muc-luc>b{margin-bottom:4mm}.muc-luc a{display:flex;align-items:flex-end;color:inherit;text-decoration:none}.ml-phan li{font-size:10.5pt;line-height:1.25;padding:.6mm 0}.ml-phan i{font-style:normal;font-weight:bold}
body{line-height:1.5}.bai{margin:0 0 4.5mm}h3.muc{font-size:14pt;margin:7mm 0 3mm}h4.dang{margin:5mm 0 3mm;font-size:12.5pt;break-after:avoid;break-inside:avoid}h2.chuyen-de{margin-top:7mm;break-after:avoid}.so{font-size:12pt}.ng{font-size:10.5pt}.bai,.pa,.bd,tr{break-inside:avoid}`,
})
fs.unlinkSync(tam)
await soatMucLuc(dich)
