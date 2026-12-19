// Xuất PDF A4 sách bài tập Hình 7 học kì 2 (BẢN HỌC SINH: hình dồn cuối sách, không bảng đối chiếu) từ reports/sach-bai-tap-hinh-7-hk2.html.
// Chạy từ gốc repo: node kho-rules/hinh/lo/k7-hk2-sach-bai-tap/xuat-pdf.mjs [tệp ra]
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { xuatPdf } from '../../../../scripts/so-tay/xuat-pdf.mjs'
import { soatMucLuc } from '../../../dai/lo/k7-hk2-so-tay/soat-muc-luc.mjs'
import { TEN, CSS_ML_SACH, mucLuc } from '../k7-hk2-so-tay/ten-phan.mjs'
const dich = process.argv[2] ?? 'reports/Sach-bai-tap-Hinh-hoc-7-hoc-ki-2.pdf'
let h = readFileSync('reports/sach-bai-tap-hinh-7-hk2.html', 'utf8'), n = 0
const CUOI = { 'LUYỆN THEO DẠNG': 'Luyện theo dạng: thẳng hàng và đồng quy', 'CUỐI SÁCH': 'Hình để đối chiếu' }, ml = [], nhanSo = [], tenPhan = []
h = h.replace(/<h1 class="phan"(?: id="p(\d+)")?><span>([^<]*)<\/span><b>[\s\S]*?<\/b><\/h1>|<h2><small>Nhóm ([A-H]\d)<\/small>([\s\S]*?)<\/h2>/g, (m, so, dau, ma, ten) => {
  const id = 'm' + ++n
  if (ma) { ml.at(-1).trong.push({ id, ma, ten }); return `<h2 id="${id}"><small>Nhóm ${ma}</small>${ten}</h2>` }
  const t = so ? TEN[so - 1] : CUOI[dau]; nhanSo.push(so ? +so : ''); tenPhan.push(t); ml.push({ id, so: so ? 'Phần ' + so : '', ten: t, trong: [] })
  return `<h1 id="${id}" class="phan">${t}</h1>`
})
const vung = (id) => { const i = h.indexOf(`<h2 id="${id}">`), l = [...h.slice(i, h.indexOf('</section>', i)).matchAll(/class="so">Bài (\d+)\./g)].map((x) => +x[1]); return `Bài ${l[0]}${l.length > 1 ? ' – ' + l.at(-1) : ''}` }
for (const p of ml) for (const g of p.trong) g.bai = vung(g.id)
h = h.replace(/<h1 class="bia">[\s\S]*?(?=<h1 id="m1")/, () => mucLuc(ml)).replace('<body>', '<body class="hs kh">').replace(/@page\{[^{}]*(\{[^{}]*\}[^{}]*)?\}/, '')
const tam = mkdtempSync(join(tmpdir(), 'sach7-')); writeFileSync(join(tam, 'in.html'), h)
try {
  await xuatPdf({
    nguon: join(tam, 'in.html'), dich, mocCuoi: true, dauTrang: 'SÁCH BÀI TẬP HÌNH HỌC 7  ·  HỌC KÌ 2', nhanPhan: 'Sách bài tập', tenPhan, nhanSo,
    cssThem: `${CSS_ML_SACH}body{line-height:1.5}.nh{margin:7mm 0 5mm;padding:3mm 5mm;break-inside:avoid;break-after:avoid}h2{font-size:14pt}h2 small{font-size:11pt}.hs .bai{margin:0 0 6mm;break-inside:avoid}.bai p{margin:1px 0}.ng{font-size:10.5pt}.so{font-size:12pt}.y+.y{margin-top:5px!important}.dang .tong{font-size:11pt}.dang tr{break-inside:avoid}.dc figure,.dc figure:nth-child(4n){width:30%;margin:0 5% 5mm 0}.dc figure:nth-child(3n){margin-right:0}.dc svg{max-height:60mm}.dc figcaption{font-size:11pt}`,
  })
} finally { rmSync(tam, { recursive: true, force: true }) }
await soatMucLuc(dich)
