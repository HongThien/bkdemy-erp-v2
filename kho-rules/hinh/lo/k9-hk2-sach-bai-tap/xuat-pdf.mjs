// Xuất PDF A4 sách bài tập Hình 9 học kì 2 (BẢN HỌC SINH: không hình cạnh đề, hình dồn cuối sách, không bảng đối chiếu) từ reports/sach-bai-tap-hinh-9-hk2.html (dựng bằng xem.mjs).
// Chạy từ gốc repo: node kho-rules/hinh/lo/k9-hk2-sach-bai-tap/xuat-pdf.mjs [tệp ra]
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { xuatPdf } from '../../../../scripts/so-tay/xuat-pdf.mjs'
import { soatMucLuc } from '../../../dai/lo/k7-hk2-so-tay/soat-muc-luc.mjs'
import { CSS_ML_SACH, mucLuc } from '../k7-hk2-so-tay/ten-phan.mjs'
const dich = process.argv[2] ?? 'reports/Sach-bai-tap-Hinh-hoc-9-hoc-ki-2.pdf'
let h = readFileSync('reports/sach-bai-tap-hinh-9-hk2.html', 'utf8'), n = 0
const ml = [], nhanSo = [], tenPhan = []
h = h.replace(/<h1 class="phan"><span>([^<]*)<\/span><b>([\s\S]*?)<\/b><\/h1>|<h2><small>Nhóm ([A-F]\d)<\/small>([\s\S]*?)<\/h2>/g, (m, dau, tenMh, ma, ten) => {
  const id = 'm' + ++n
  if (ma) { ml.at(-1).trong.push({ id, ma, ten }); return `<h2 id="${id}"><small>Nhóm ${ma}</small>${ten}</h2>` }
  const chu = dau.match(/MÔ HÌNH ([A-F])/)?.[1], so = chu ? chu.charCodeAt(0) - 64 : '', ten1 = chu ? `Mô hình ${chu}. ${tenMh}` : tenMh
  nhanSo.push(so); tenPhan.push(ten1); ml.push({ id, so: so ? 'Phần ' + so : '', ten: ten1, trong: [] })
  return `<h1 id="${id}" class="phan">${ten1}</h1>`
})
const vung = (id) => { const i = h.indexOf(`<h2 id="${id}">`), l = [...h.slice(i, h.indexOf('</section>', i)).matchAll(/class="so">Bài (\d+)\./g)].map((x) => +x[1]); return `Bài ${l[0]}${l.length > 1 ? ' – ' + l.at(-1) : ''}` }
for (const p of ml) for (const g of p.trong) g.bai = vung(g.id)
h = h.replace(/<h1 class="bia">[\s\S]*?(?=<h1 id="m1")/, () => mucLuc(ml)).replace('<body>', '<body class="hs">').replace(/@page\{[^{}]*(\{[^{}]*\}[^{}]*)?\}/, '')
const tam = mkdtempSync(join(tmpdir(), 'sach9-')); writeFileSync(join(tam, 'in.html'), h)
try {
  await xuatPdf({
    nguon: join(tam, 'in.html'), dich, mocCuoi: true, dauTrang: 'SÁCH BÀI TẬP HÌNH HỌC 9  ·  HỌC KÌ 2', nhanPhan: 'Sách bài tập', tenPhan, nhanSo,
    cssThem: `${CSS_ML_SACH}body{line-height:1.5}.nh{margin:7mm 0 5mm;padding:3mm 5mm;break-inside:avoid;break-after:avoid}h2{font-size:14pt}h2 small{font-size:11pt}.hs .bai{margin:0 0 6mm;break-inside:avoid}.bai p{margin:1px 0}.ng{font-size:10.5pt}.so{font-size:12pt}.y+.y{margin-top:5px!important}.dc figure,.dc figure:nth-child(4n){width:30%;margin:0 5% 5mm 0}.dc figure:nth-child(3n){margin-right:0}.dc svg{max-height:60mm}.dc figcaption{font-size:11pt}`,
  })
} finally { rmSync(tam, { recursive: true, force: true }) }
await soatMucLuc(dich)
