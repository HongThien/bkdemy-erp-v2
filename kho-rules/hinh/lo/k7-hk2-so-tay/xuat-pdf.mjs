// Xuất PDF A4 sổ tay Hình 7 học kì 2 từ reports/so-tay-hinh-7-hk2.html (dựng bằng xem.mjs), rồi soát số trang ở mục lục với trang thật.
// Chạy từ gốc repo: node kho-rules/hinh/lo/k7-hk2-so-tay/xuat-pdf.mjs [tệp ra]
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { xuatPdf } from '../../../../scripts/so-tay/xuat-pdf.mjs'
import { soatMucLuc } from '../../../dai/lo/k7-hk2-so-tay/soat-muc-luc.mjs'
import { TEN, CSS_ML } from './ten-phan.mjs'
const dich = process.argv[2] ?? 'reports/So-tay-Hinh-hoc-7-hoc-ki-2.pdf'
// Lời giải ngắn giữ trọn một trang để hình không rời khỏi chữ; lời giải dài được chảy.
const h = readFileSync('reports/so-tay-hinh-7-hk2.html', 'utf8').split(/(?=<div class="[^"]*\bgiai\b[^"]*")/).map((x, i) => {
  const dong = (x.split(/<div class="khoi|<h[123]/)[0].match(/<(p|li)[ >]/g) ?? []).length
  return i && dong <= 8 ? x.replace(/class="/, 'class="tron ') : x
}).join('').replace(/\((<span class="ct[^>]*><span class="katex"><span class="katex-html"[^>]*><span class="base"><span class="strut"[^>]*><\/span>)/g, '$1<span class="mopen">(</span>').replace(/--w:(\d+)%/g, (m, w) => `--w:${Math.round(w * 0.88)}%`)
const tam = mkdtempSync(join(tmpdir(), 'st7-')); writeFileSync(join(tam, 'in.html'), h)
try { await xuatPdf({
  nguon: join(tam, 'in.html'), dich, mocCuoi: true, dauTrang: 'SỔ TAY HÌNH HỌC 7  ·  HỌC KÌ 2', tenPhan: TEN,
  cssThem: `${CSS_ML}body{line-height:1.45}p{margin:3px 0}.khoi{margin:3.5mm 0 2mm;padding:2.5mm 12px 5px}h3.muc{margin-top:7mm;font-size:14pt}h3.muc span{font-size:12pt}.loi-giai p,.loi-giai li{break-inside:avoid}p.ket{break-before:avoid}.khoi.vd{break-inside:avoid;break-after:avoid}.buoc-dau{break-after:avoid}.tron{break-inside:avoid}`,
}) } finally { rmSync(tam, { recursive: true, force: true }) }
await soatMucLuc(dich)
