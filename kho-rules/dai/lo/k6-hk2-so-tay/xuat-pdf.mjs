// Xuất PDF A4 sổ tay Đại số 6 học kì 2 từ bản không có ô góp ý (so-tay-dai-6-hk2.html cạnh tệp này, dựng bằng xem.mjs), rồi soát số trang ở mục lục với trang thật.
// Chạy từ gốc repo: node kho-rules/dai/lo/k6-hk2-so-tay/xuat-pdf.mjs
import { xuatPdf } from '../../../../scripts/so-tay/xuat-pdf.mjs'
import { soatMucLuc } from '../k7-hk2-so-tay/soat-muc-luc.mjs'
const dich = process.argv[2] ?? 'reports/So-tay-Dai-so-6-hoc-ki-2.pdf'
await xuatPdf({
  nguon: 'kho-rules/dai/lo/k6-hk2-so-tay/so-tay-dai-6-hk2.html', dich, mocCuoi: true,
  dauTrang: 'SỔ TAY ĐẠI SỐ 6  ·  HỌC KÌ 2',
  tenPhan: ['Phân số', 'Số thập phân', 'Dữ liệu và xác suất thực nghiệm'],
  // như sổ tay Đại 7, 9: mục lục dài được chảy qua cột, qua trang
  cssThem: `.ml-phan{break-inside:auto}.ml-phan>a{break-after:avoid}.ml-phan li{break-inside:avoid}
body{line-height:1.5}p{margin:4px 0}.khoi{margin:3.5mm 0 2mm;padding:2.5mm 12px 5px}h3{margin-top:5mm}h3.dang{margin-top:7mm;margin-bottom:6px}h2.chuyen-de{margin-top:7mm}p.dau-hieu,.loi-giai p,.loi-giai li{break-inside:avoid}p.ket{break-before:avoid}`,
})
await soatMucLuc(dich)
