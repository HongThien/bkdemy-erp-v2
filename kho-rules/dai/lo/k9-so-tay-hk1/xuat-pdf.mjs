// Xuất PDF A4 của "Sổ tay kiến thức học kì 1" từ bản xem thử (so-tay-hk1.html, dựng bằng xem.mjs).
// Chạy từ gốc repo: node kho-rules/dai/lo/k9-so-tay-hk1/xem.mjs && node kho-rules/dai/lo/k9-so-tay-hk1/xuat-pdf.mjs
// Dùng Chrome có sẵn trên máy qua puppeteer-core. Cần mạng (font công thức KaTeX lấy từ CDN).
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import puppeteer from 'puppeteer-core'

const thuMuc = dirname(fileURLToPath(import.meta.url))
const DICH = join(thuMuc, '../../../../reports/So-tay-kien-thuc-hoc-ki-1-Toan-9.pdf')
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync)
if (!CHROME) { console.error('Không thấy Chrome / Edge trên máy.'); process.exit(1) }

const CSS_IN = `
*{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{max-width:none;margin:0;padding:0;font-size:12.5pt;line-height:1.6}
.bia{margin:95mm 0 0;break-after:page}.bia b{font-size:30pt}.bia span{display:block;margin-top:6mm;font-size:15pt}
h1{break-before:page;border-top:none;padding-top:0;margin-top:0;font-size:17pt}
h1.dau{break-before:auto}
h3{break-after:avoid;font-size:13.5pt;margin-top:7mm}
.khoi,.hinh,.katex{break-inside:avoid}.khoi{margin:6mm 0 3mm}
.bg{break-after:avoid}
p,li{overflow:visible}
`
const trinhDuyet = await puppeteer.launch({ executablePath: CHROME, headless: true })
try {
  const trang = await trinhDuyet.newPage()
  await trang.goto(pathToFileURL(join(thuMuc, 'so-tay-hk1.html')).href, { waitUntil: 'networkidle0' })
  await trang.addStyleTag({ content: CSS_IN })
  await trang.evaluate(() => {
    document.querySelector('.bia span').textContent = 'Toán 9'
    document.querySelector('h1')?.classList.add('dau')
  })
  await trang.evaluate(() => document.fonts.ready)
  const fontCongThuc = await trang.evaluate(() => [...document.fonts].filter((f) => f.family.includes('KaTeX') && f.status === 'loaded').length)
  if (!fontCongThuc) throw new Error('Font công thức KaTeX chưa tải được (mất mạng?) — không xuất, tránh PDF sai phông.')
  // Header / footer BK — cùng dải sóng, chip logo, chữ như bản in của ERP (PrintView.pageChrome), lặp ở mọi trang.
  const logo = 'data:image/png;base64,' + readFileSync(join(thuMuc, '../../../../public/Logo.png')).toString('base64')
  const song = (d, c1, c2, c3, id) => `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 100' preserveAspectRatio='none' style='position:absolute;inset:0;width:100%;height:100%'><defs><linearGradient id='${id}' x1='0' x2='1'><stop offset='0' stop-color='${c1}'/><stop offset='.5' stop-color='${c2}'/><stop offset='1' stop-color='${c3}'/></linearGradient></defs><path d='${d}' fill='url(#${id})'/></svg>`
  const GOC = '<style>#header,#footer{padding:0!important;margin:0!important}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}</style>'
  const chu = "font-family:'Times New Roman',serif;font-weight:700;font-size:8.5pt;letter-spacing:.3px;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.3)"
  const headerTemplate = GOC + `<div style="position:relative;width:100%;height:18mm;margin-top:-1px">${song('M0,0 H1200 V84 C940,100 760,66 520,88 C300,100 150,76 0,92 Z', '#E91E8C', '#F7941E', '#2D9CDB', 'gh')}<div style="position:absolute;left:4.5mm;top:1.5mm;width:42mm;height:9mm;box-sizing:border-box;background:#fff;border:.4mm solid #dfe5ec;border-radius:2.2mm;display:flex;align-items:center;justify-content:center"><img src="${logo}" style="height:5mm"/></div><div style="position:absolute;right:10mm;top:0;height:13mm;display:flex;align-items:center;${chu}">Sổ tay kiến thức học kì 1 · Khối 9</div></div>`
  const footerTemplate = GOC + `<div style="position:relative;width:100%;height:15mm;margin-bottom:-1px">${song('M0,100 H1200 V14 C940,0 760,34 520,10 C300,0 150,26 0,16 Z', '#2D9CDB', '#F7941E', '#E91E8C', 'gf')}<div style="position:absolute;inset:3mm 0 0 0;display:flex;align-items:center;justify-content:center;${chu}">BK ACADEMY · Sổ tay kiến thức học kì 1 · Khối 9</div><div style="position:absolute;right:8mm;top:3mm;bottom:0;display:flex;align-items:center;${chu}"><span class="pageNumber"></span>&nbsp;/&nbsp;<span class="totalPages"></span></div></div>`
  await trang.pdf({
    path: DICH, format: 'A4', printBackground: true,
    margin: { top: '22mm', bottom: '20mm', left: '15mm', right: '15mm' },
    displayHeaderFooter: true, headerTemplate, footerTemplate,
  })
  console.log('Đã xuất', DICH, '· font công thức đã tải:', fontCongThuc)
} finally { await trinhDuyet.close() }
