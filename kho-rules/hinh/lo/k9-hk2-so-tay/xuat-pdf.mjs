// Xuất PDF A4 sổ tay Hình 9 học kì 2 từ reports/so-tay-hinh-9-hk2.html (dựng bằng xem.mjs), rồi soát số trang ở mục lục.
// Chạy từ gốc repo: node kho-rules/hinh/lo/k9-hk2-so-tay/xuat-pdf.mjs [đường dẫn PDF]
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { xuatPdf } from '../../../../scripts/so-tay/xuat-pdf.mjs'
import { soatMucLuc } from '../../../dai/lo/k7-hk2-so-tay/soat-muc-luc.mjs'
const dich = process.argv[2] ?? 'reports/So-tay-Hinh-hoc-9-hoc-ki-2.pdf'
// Câu ngắn (dưới ~nửa trang) đi trọn một trang, không để hình rơi sang trang sau.
// Dấu ngoặc mở và dấu câu dính với công thức đứng cạnh, không rơi sang dòng khác. Chạy trong trang, lúc mở.
const DINH = `<script>for(const k of document.querySelectorAll('.katex')){const o=k.parentElement.classList.contains('ct-ngan')?k.parentElement:k,s=document.createElement('span');s.style.whiteSpace='nowrap';const a=o.previousSibling,b=o.nextSibling;let x='',y='';if(a?.nodeType===3){const m=a.data.match(/\\($/);if(m){x=m[0];a.data=a.data.slice(0,-1)}}if(b?.nodeType===3){const m=b.data.match(/^[).,;:?]+/);if(m){y=m[0];b.data=b.data.slice(y.length)}}if(x||y){o.replaceWith(s);s.append(x,o,y)}}for(const c of document.querySelectorAll('.cau'))if(c.offsetHeight<560)c.style.breakInside='avoid'</script>`
const tam = path.join(os.tmpdir(), 'so-tay-hinh-9-hk2-in.html'); fs.writeFileSync(tam, fs.readFileSync('reports/so-tay-hinh-9-hk2.html', 'utf8').replace(/<\/body>|$/, () => DINH))
await xuatPdf({
  nguon: tam, dich, mocCuoi: true, dauTrang: 'SỔ TAY HÌNH HỌC 9  ·  HỌC KÌ 2',
  tenPhan: ['Các bổ đề hay dùng', 'Mô hình A. Tam giác nhọn nội tiếp có ba đường cao', 'Mô hình B. Đường kính vuông góc với dây', 'Mô hình C. Hai tiếp tuyến và một cát tuyến', 'Mô hình D. Hai tiếp tuyến và đường kính qua một tiếp điểm', 'Mô hình E. Hình chiếu của chân đường cao lên hai cạnh', 'Mô hình F. Tam giác vuông và đường tròn đường kính một cạnh'],
  // Khung câu dính với lời giải; mục lục gọn trong một trang
  cssThem: `.loi-giai .katex,li .katex,p .katex{white-space:nowrap}body{line-height:1.5}p{margin:4px 0}.khoi{margin:3.5mm 0 2mm;padding:2.5mm 12px 5px}.khoi.vd{break-after:avoid}.loi-giai>.mo,.buoc-dau{break-after:avoid}.loi-giai p,.loi-giai li{break-inside:avoid}p.ket{break-before:avoid}h3{break-inside:avoid;break-after:avoid}
.muc-luc>b{font-size:17pt;margin-bottom:4mm}.ml-phan{margin-bottom:4mm}.ml-phan li{font-size:9.2pt;line-height:1.2;padding:.6mm 0}.ml-phan>a{font-size:8.8pt;line-height:1.2}`,
})
fs.unlinkSync(tam)
await soatMucLuc(dich)
