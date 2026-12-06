// Xuất PDF A4 của "Sổ tay kiến thức học kì 1" từ bản xem thử (so-tay-hk1.html, dựng bằng xem.mjs).
// Chạy từ gốc repo: node kho-rules/dai/lo/k9-so-tay-hk1/xem.mjs && node kho-rules/dai/lo/k9-so-tay-hk1/xuat-pdf.mjs
// Dùng Chrome có sẵn trên máy qua puppeteer-core. Cần mạng (font công thức KaTeX lấy từ CDN).
// KHUNG TRANG = khung giáo trình BK ĐANG DÙNG của bản in ERP (PrintView: GT_BK_CSS + gtPageCss): dải màu mảnh trên / dưới mọi trang,
// chân trang liên hệ + số trang, đầu mỗi Phần là khung masthead có logo. KHÔNG dùng dải sóng `pageChrome` — kiểu đó đã bỏ
// (PrintView ép header / footer 'none'); 04/12 chép nhầm kiểu cũ, Thùy bắt lại.
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import puppeteer from 'puppeteer-core'

const thuMuc = dirname(fileURLToPath(import.meta.url))
// Tham số: <html nguồn, tính từ gốc repo> <tên PDF ở reports/>. Mặc định: sổ tay HK1 4 phần cơ bản.
// Đủ 7 phần: node kho-rules/dai/lo/k9-so-tay-hk1/xuat-pdf.mjs reports/so-tay-k9-day-du.html So-tay-kien-thuc-HK1-Toan-9-day-du.pdf
const NGUON = process.argv[2] ? join(thuMuc, '../../../..', process.argv[2]) : join(thuMuc, 'so-tay-hk1.html')
const DICH = join(thuMuc, '../../../../reports/' + (process.argv[3] ?? 'So-tay-kien-thuc-hoc-ki-1-Toan-9.pdf'))
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync)
if (!CHROME) { console.error('Không thấy Chrome / Edge trên máy.'); process.exit(1) }

const SANS = "'Noto Sans','Segoe UI',Arial,sans-serif"
const GRAD = 'linear-gradient(90deg,#1997d4 0%,#18a889 34%,#f0a63b 66%,#e83483 100%)'
const LOGO = 'data:image/png;base64,' + readFileSync(join(thuMuc, '../../../../public/Logo.png')).toString('base64')
// Tên Phần viết thường (masthead) — cùng bảng với ghi.mjs.
const TEN_PHAN = ['Căn thức', 'Giải bài toán bằng cách lập phương trình, hệ phương trình', 'Giải bài toán bằng cách lập bất phương trình', 'Độ dài cung tròn. Diện tích hình quạt, hình vành khăn',
  'Đại số nâng cao — Các mô hình toán thực tế', 'Hình học nâng cao — Nửa đường tròn và ba tiếp tuyến', 'Hình học nâng cao — Hai tiếp tuyến cắt nhau']

// Masthead: chép số đo từ GT_BK_CSS (.gtbk-mh*) của PrintView.
// LỀ ĐÓNG QUYỂN (Thùy 05/12: "đóng thành quyển, căn lề, đặc biệt lề trái chỗ ghim"): in 2 mặt ⇒ lề GÁY 30 mm ở mép đóng ghim —
// trang lẻ (mặt trước) gáy bên TRÁI, trang chẵn (mặt sau) gáy bên PHẢI; lề ngoài 15 mm; trên 26 mm chừa đầu trang, dưới 22 mm chừa chân trang.
const LE = { gay: 30, ngoai: 15, tren: 26, duoi: 22 }
const CSS_IN = `
@page{size:A4}
@page :right{margin:${LE.tren}mm ${LE.ngoai}mm ${LE.duoi}mm ${LE.gay}mm}
@page :left{margin:${LE.tren}mm ${LE.gay}mm ${LE.duoi}mm ${LE.ngoai}mm}
*{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{max-width:none;margin:0;padding:0;font-size:11.5pt;line-height:1.6}
.bia{margin:70mm 0 0;break-after:page;text-align:center}
.bia img{height:13mm;display:block;margin:0 auto 14mm}
.bia b{font-family:${SANS};font-size:30pt;font-weight:900;letter-spacing:-.02em;color:#142744}
.bia span{display:block;margin-top:6mm;font-family:${SANS};font-size:14pt;font-weight:600;color:#6a7a93}
/* Ô ghi tên HS (Thùy 06/12) */
.bia .ten-hs{width:125mm;margin:38mm auto 0;padding:7mm 9mm 3mm;border:1.2px solid #c9d6e3;border-radius:5mm;text-align:left;font-family:${SANS};font-size:12.5pt;color:#142744}
.bia .ten-hs div{display:flex;align-items:flex-end;gap:3mm;margin-bottom:6mm;font-weight:700}
.bia .ten-hs i{flex:1;border-bottom:1.2px dotted #7d8ea6;height:6mm}
.mh{position:relative;overflow:hidden;margin:2mm 0 5mm;min-height:40mm;padding:5mm 6mm;box-sizing:border-box;border:1px solid #dbe7f4;border-radius:5mm;background:linear-gradient(112deg,#f5fbff 0%,#f8fbff 42%,#fff7fb 100%);break-before:page;break-inside:avoid;break-after:avoid}
.mh.dau{break-before:auto}
.mh:before{content:"";position:absolute;left:0;top:0;bottom:0;width:2.3mm;background:linear-gradient(180deg,#1997d4 0%,#18a889 36%,#f0a63b 68%,#e83483 100%)}
.mh:after{content:"";position:absolute;right:-10mm;top:-16mm;width:62mm;height:62mm;border-radius:50%;border:9mm solid rgba(25,151,212,.055)}
.mh-grid{position:absolute;right:33mm;top:4mm;width:43mm;height:29mm;opacity:.16;background-image:radial-gradient(#53739c 1px,transparent 1px);background-size:5px 5px;transform:rotate(-5deg);z-index:0}
.mh-main{position:relative;z-index:3;width:calc(100% - 31mm)}
.mh-logo{height:6.5mm;width:auto;display:block;margin-bottom:3mm}
.mh-kicker{display:flex;align-items:center;gap:2mm;margin-bottom:1.8mm}
.mh-pill{display:inline-flex;align-items:center;height:6.2mm;padding:0 2.8mm;border-radius:99px;background:#e7f7f3;border:1px solid #c4eae1;color:#0f7e72;font-family:${SANS};font-size:8.5pt;font-weight:900;letter-spacing:.06em;text-transform:uppercase}
.mh-tag{display:inline-flex;align-items:center;height:6.2mm;padding:0 2.8mm;border-radius:99px;background:#fff;border:1px solid #e6dce5;color:#a64875;font-family:${SANS};font-size:8pt;font-weight:800;letter-spacing:.045em;text-transform:uppercase}
.mh-title{margin:0;border:none;padding:0;text-align:left;font-family:${SANS};font-size:20pt;line-height:1.12;letter-spacing:-.03em;color:#142744;font-weight:900}
.mh-badge{position:absolute;z-index:4;right:6.5mm;top:50%;transform:translateY(-50%);width:24mm;height:24mm;border-radius:6.5mm;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;background:linear-gradient(145deg,#168fcf 0%,#4867cc 100%)}
.mh-badge small{font-family:${SANS};font-size:6.5pt;font-weight:800;letter-spacing:.12em;opacity:.86;margin-bottom:.5mm;text-transform:uppercase}
.mh-badge strong{font-family:${SANS};font-size:22pt;line-height:.9;font-weight:900}
h3{break-after:avoid;font-family:${SANS};font-size:12.5pt;font-weight:800;color:#142744;margin-top:7mm}
.khoi,.hinh,.katex{break-inside:avoid}.khoi{margin:5mm 0 3mm;padding-top:3mm}
/* Nhãn khung (Câu N, Phương pháp…) nằm TRONG khung khi in: bản xem thử để nhãn nhô lên trên khung (top:-11px) ⇒ khung sang trang mới thì phần nhô in sót ở cuối trang trước (05/12). */
.khoi .tag{position:static;display:inline-block;margin:0 0 2mm}
/* Hình đi liền câu đứng sau nó; tiêu đề bài toán + khung đề không đứng trơ cuối trang. */
.hinh{break-after:avoid}
.bg{break-after:avoid}
/* Hình chèn góc trên phải lời giải (Thùy 05/12): không cắt hình qua trang; câu dính với lời giải; hình lý thuyết không sticky khi in */
h3.sang-trang{break-before:page}.hang.gon{margin:2mm 0}.giai{--w:42%}.buoc-dau{break-after:avoid}.hinh-phai{break-inside:avoid}.giu{break-inside:avoid}.hang .phai{position:static}.hang{break-inside:avoid}
p,li{overflow:visible}
`
const GOC = '<style>#header,#footer{padding:0!important;margin:0!important}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}</style>'
// ĐẦU TRANG ĐẦY ĐỦ (Thùy 05/12): dải màu BK trên cùng + logo + tên sổ tay, gạch mảnh ngăn với nội dung.
const headerTemplate = GOC + `<div style="position:relative;width:100%;height:24mm;margin-top:-1px;font-family:${SANS}">
  <div style="position:absolute;left:0;right:0;top:0;height:4mm;background:${GRAD}"></div>
  <div style="position:absolute;left:18mm;right:18mm;top:9mm;height:9mm;display:flex;align-items:center;justify-content:space-between;border-bottom:.3mm solid #dbe7f4">
    <img src="${LOGO}" style="height:6mm"/>
    <span style="color:#142744;font-weight:800;font-size:8.5pt;letter-spacing:.02em">SỔ TAY KIẾN THỨC HỌC KÌ 1  ·  TOÁN 9</span>
  </div></div>`
const footerTemplate = GOC + `<div style="position:relative;width:100%;height:18mm;margin-bottom:-1px;font-family:${SANS}">
  <div style="position:absolute;left:0;right:0;top:2.5mm;text-align:center;color:#233755;font-weight:900;font-size:9pt">— <span class="pageNumber"></span> —</div>
  <div style="position:absolute;left:0;right:0;top:8mm;text-align:center;color:#6a7a93;font-weight:700;font-size:7.5pt;white-space:pre">BK Academy   ·   Tel: 0963.209.309   ·   17A10 KĐT Geleximco</div>
  <div style="position:absolute;left:0;right:0;bottom:0;height:3mm;background:${GRAD}"></div></div>`

const trinhDuyet = await puppeteer.launch({ executablePath: CHROME, headless: true })
try {
  const trang = await trinhDuyet.newPage()
  await trang.goto(pathToFileURL(NGUON).href, { waitUntil: 'networkidle0' })
  await trang.addStyleTag({ content: CSS_IN })
  const soPhan = await trang.evaluate((logo, tenPhan) => {
    const bia = document.querySelector('.bia')
    bia.innerHTML = `<img src="${logo}" alt="BK Academy"/><b>SỔ TAY KIẾN THỨC HỌC KÌ 1</b><span>Toán 9</span><div class="ten-hs"><div>Họ và tên:<i></i></div><div>Lớp:<i></i></div></div>`
    const ds = [...document.querySelectorAll('h1')]
    ds.forEach((h, i) => {
      const mh = document.createElement('div')
      mh.className = 'mh' + (i === 0 ? ' dau' : '')
      mh.innerHTML = `<div class="mh-grid"></div><div class="mh-main"><img class="mh-logo" src="${logo}" alt="BK Academy"/>`
        + `<div class="mh-kicker"><span class="mh-pill">Phần ${i + 1}</span><span class="mh-tag">Sổ tay kiến thức</span></div>`
        + `<h2 class="mh-title"></h2></div><div class="mh-badge"><small>Phần</small><strong>${i + 1}</strong></div>`
      mh.querySelector('.mh-title').textContent = tenPhan[i] ?? h.textContent
      h.replaceWith(mh)
    })
    return ds.length
  }, LOGO, TEN_PHAN)
  if (soPhan > TEN_PHAN.length) throw new Error(`Số Phần trong bản xem thử (${soPhan}) khác bảng tên (${TEN_PHAN.length}) — sửa TEN_PHAN rồi xuất lại.`)
  await trang.evaluate(() => document.fonts.ready)
  // Soát công thức bị trình duyệt tự gãy dòng (Thùy 06/12: biến đổi dài phải ngắt trước dấu bằng, không gãy giữa chừng).
  // Dựng thử ở bề rộng vùng in thật, liệt kê công thức nào nằm trên ≥ 2 dòng.
  await trang.emulateMediaType('print')
  await trang.setViewport({ width: Math.round(((210 - LE.gay - LE.ngoai) / 25.4) * 96), height: 1100 })
  const gay = await trang.evaluate(() => [...document.querySelectorAll('.katex')].filter((k) => {
    const dong = new Set([...k.getClientRects()].filter((r) => r.width > 2).map((r) => Math.round(r.bottom / 6)))
    return dong.size > 1
  }).map((k) => '[' + k.textContent.slice(0, 50) + '] trong: ' + (k.closest('p,li,td') || k).textContent.replace(/\s+/g, ' ').slice(0, 60)))
  if (gay.length) console.log(`⚠ ${gay.length} công thức bị gãy dòng:\n  ` + gay.join('\n  '))
  const fontCongThuc = await trang.evaluate(() => [...document.fonts].filter((f) => f.family.includes('KaTeX') && f.status === 'loaded').length)
  if (!fontCongThuc) throw new Error('Font công thức KaTeX chưa tải được (mất mạng?) — không xuất, tránh PDF sai phông.')
  await trang.pdf({
    path: DICH, format: 'A4', printBackground: true,
    // Lề lấy từ @page :left / :right trong CSS_IN (lề gáy đổi bên theo trang chẵn / lẻ).
    preferCSSPageSize: true,
    displayHeaderFooter: true, headerTemplate, footerTemplate,
  })
  console.log('Đã xuất', DICH, '· font công thức đã tải:', fontCongThuc)
} finally { await trinhDuyet.close() }
