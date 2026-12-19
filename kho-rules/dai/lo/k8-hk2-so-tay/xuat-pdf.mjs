// Xuất PDF A4 sổ tay Đại số 8 học kì 2 từ reports/so-tay-dai-8-hk2.html (dựng bằng xem.mjs), rồi SOÁT số trang ở mục lục với trang thật.
// Chạy từ gốc repo: node kho-rules/dai/lo/k8-hk2-so-tay/xuat-pdf.mjs [tên file ra trong reports/]
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { xuatPdf } from '../../../../scripts/so-tay/xuat-pdf.mjs'

const REPORTS = join(dirname(fileURLToPath(import.meta.url)), '../../../../reports')
const dich = join(REPORTS, process.argv[2] ?? 'So-tay-Dai-so-8-hoc-ki-2.pdf')
await xuatPdf({
  nguon: join(REPORTS, 'so-tay-dai-8-hk2.html'),
  dich,
  mocCuoi: true,
  dauTrang: 'SỔ TAY ĐẠI SỐ 8  ·  HỌC KÌ 2',
  tenPhan: ['Phân thức đại số', 'Phương trình bậc nhất và hàm số bậc nhất', 'Xác suất', 'Hình chóp', 'Dữ liệu và biểu đồ'],
  // Mục lục dài: cho chảy qua cột, qua trang (mặc định mỗi Phần giữ nguyên khối ⇒ trang 1 chỉ có chữ "Mục lục").
  cssThem: `.ml-phan{break-inside:auto}.ml-phan>a{break-after:avoid}.ml-phan li{break-inside:avoid}
body{line-height:1.5}p{margin:4px 0}.khoi{margin:3.5mm 0 2mm;padding:2.5mm 12px 5px}h3{margin-top:5mm}h3.dang{margin-top:7mm;margin-bottom:6px}.loi-giai p{margin-top:5px}.khoi.vd .bieu-do svg{max-width:min(var(--rong,400px),400px)}.loi-giai .bieu-do svg{max-width:min(var(--rong,380px),380px)!important}h2.chuyen-de{margin-top:7mm}p.dau-hieu,.loi-giai p,.loi-giai li{break-inside:avoid}p.ket{break-before:avoid}`,
})

// Soát: bản in thật, mỗi dòng mục lục là một liên kết tới tiêu đề ⇒ trang đích của liên kết phải bằng số in ở mục lục.
const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs')
const pdf = await getDocument({ data: new Uint8Array(readFileSync(dich)), verbosity: 0 }).promise
let dung = 0, sai = 0
for (let i = 1; i <= 8 && i <= pdf.numPages; i++) {
  const tr = await pdf.getPage(i), chu = (await tr.getTextContent()).items.filter((x) => /^\d{1,3}$/.test(x.str.trim()))
  for (const a of (await tr.getAnnotations()).filter((a) => a.subtype === 'Link' && a.dest)) {
    const d = typeof a.dest === 'string' ? await pdf.getDestination(a.dest) : a.dest; if (!d) continue
    const that = (await pdf.getPageIndex(d[0])) + 1
    const so = chu.filter((x) => x.transform[4] > a.rect[0] && x.transform[4] < a.rect[2] + 2 && x.transform[5] >= a.rect[1] - 2 && x.transform[5] <= a.rect[3] + 2).sort((x, y) => x.transform[4] - y.transform[4]).at(-1) // tên dạng có thể chứa số ("= 0") ⇒ lấy số ngoài cùng bên phải
    if (!so) continue
    if (+so.str === that) dung++; else { sai++; if (sai <= 5) console.log('⚠ mục lục ghi', so.str, 'nhưng thật ở trang', that) }
  }
}
console.log(`Soát mục lục: ${dung} dòng đúng trang, ${sai} dòng sai · ${pdf.numPages} trang`)
if (sai || !dung) process.exit(1)
