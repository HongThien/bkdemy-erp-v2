// XUẤT PDF A4 SỔ TAY KIẾN THỨC — công cụ CHUNG mọi khối (tách từ kho-rules/dai/lo/k9-so-tay-hk1/xuat-pdf.mjs, 10/12).
// Mỗi sổ tay chỉ giữ một file cấu hình gọi xuatPdf({...}). Dùng Chrome có sẵn trên máy qua puppeteer-core. Cần mạng (font KaTeX từ CDN, ảnh đề trong kho).
// KHUNG TRANG = khung giáo trình BK ĐANG DÙNG của bản in ERP (PrintView: GT_BK_CSS + gtPageCss): dải màu mảnh trên / dưới mọi trang,
// chân trang liên hệ + số trang, đầu mỗi Phần là khung masthead có logo. KHÔNG dùng dải sóng `pageChrome` — kiểu đó đã bỏ
// (PrintView ép header / footer 'none'); 04/12 chép nhầm kiểu cũ, Thùy bắt lại.
//
// KHÔNG CÒN TRANG BÌA trong PDF này (Thùy 13/12: bìa in riêng) — ruột bắt đầu từ mục lục (trang 1), không có mục lục thì từ Phần 1.
// Bìa = file PDF riêng do scripts/so-tay/xuat-bia.mjs xuất (thiết kế: mockups/bia-so-tay-kien-thuc.html).
//
// Cấu hình: { nguon: <đường dẫn html>, dich: <đường dẫn pdf>, dauTrang: <chữ đầu trang>, tenPhan: [tên từng Phần], nhanPhan? }
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import puppeteer from 'puppeteer-core'

const GOC_REPO = join(dirname(fileURLToPath(import.meta.url)), '../..')
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync)

const SANS = "'Noto Sans','Segoe UI',Arial,sans-serif"
const GRAD = 'linear-gradient(90deg,#1997d4 0%,#18a889 34%,#f0a63b 66%,#e83483 100%)'
const LOGO = 'data:image/png;base64,' + readFileSync(join(GOC_REPO, 'public/Logo.png')).toString('base64')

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
/* Mục lục (xem.mjs, mucLuc: true): riêng một trang, là TRANG 1 của ruột (bìa in riêng); số trang do xuatPdf điền (xem dưới). */
.muc-luc{break-after:page;border:0;background:none;padding:0;margin:0}
.muc-luc>b{font-family:${SANS};font-size:20pt;font-weight:900;letter-spacing:-.01em;color:#142744;margin:0 0 7mm;padding-bottom:3mm;border-bottom:.6mm solid #142744}
.ml-cot{column-gap:9mm}.ml-phan{margin:0 0 6mm}
.ml-phan>a{display:flex;align-items:flex-end;gap:3mm;font-family:${SANS};font-size:9.5pt;font-weight:800;line-height:1.3;color:#142744;border-bottom:.4mm solid #142744;padding-bottom:1mm;margin:0 0 1.5mm}
.ml-phan li{font-size:10pt;line-height:1.3;margin:0;padding:.9mm 0;border-bottom:.2mm dotted #b9c7d6}
.ml-phan a u{flex:none;margin-left:auto;padding-left:2mm;font-family:${SANS};font-weight:800;font-size:9.5pt;color:#142744;text-decoration:none}
.moc-trang{position:absolute;font:1px/1 Arial,sans-serif;color:#fff}
`
const GOC = '<style>#header,#footer{padding:0!important;margin:0!important}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}</style>'
// ĐẦU TRANG ĐẦY ĐỦ (Thùy 05/12): dải màu BK trên cùng + logo + tên sổ tay, gạch mảnh ngăn với nội dung.
const dauTrangMau = (chu) => GOC + `<div style="position:relative;width:100%;height:24mm;margin-top:-1px;font-family:${SANS}">
  <div style="position:absolute;left:0;right:0;top:0;height:4mm;background:${GRAD}"></div>
  <div style="position:absolute;left:18mm;right:18mm;top:9mm;height:9mm;display:flex;align-items:center;justify-content:space-between;border-bottom:.3mm solid #dbe7f4">
    <img src="${LOGO}" style="height:6mm"/>
    <span style="color:#142744;font-weight:800;font-size:8.5pt;letter-spacing:.02em">${chu}</span>
  </div></div>`
const footerTemplate = GOC + `<div style="position:relative;width:100%;height:18mm;margin-bottom:-1px;font-family:${SANS}">
  <div style="position:absolute;left:0;right:0;top:2.5mm;text-align:center;color:#233755;font-weight:900;font-size:9pt">— <span class="pageNumber"></span> —</div>
  <div style="position:absolute;left:0;right:0;top:8mm;text-align:center;color:#6a7a93;font-weight:700;font-size:7.5pt;white-space:pre">BK Academy   ·   Tel: 0963.209.309   ·   17A10 KĐT Geleximco</div>
  <div style="position:absolute;left:0;right:0;bottom:0;height:3mm;background:${GRAD}"></div></div>`

export async function xuatPdf({ nguon: NGUON, dich: DICH, dauTrang, tenPhan: TEN_PHAN, nhanPhan = 'Sổ tay kiến thức', cssThem = '', mocCuoi = false, nhanSo = [] }) {
// nhanSo (19/12): số in trên khung đầu từng Phần khi Phần đầu không phải 1 (sách bài tập Hình 7: 5 … 12); '' ⇒ khung không có số (phần cuối sách). Bỏ trống ⇒ 1, 2, 3 như cũ.
// cssThem: CSS in riêng của một sổ tay (vd khung kiến thức dài được chảy qua trang) — không đổi bản của khối khác.
if (!CHROME) throw new Error('Không thấy Chrome / Edge trên máy.')
// mocCuoi (19/12): dấu mốc dò trang đặt CUỐI tiêu đề, chỗ chờ số trang rộng 3 chữ số. Khuôn Đại tô kiểu ô số bằng `h3.dang>span:first-child`,
// đặt mốc ở đầu là ô số mất kiểu, tiêu đề đổi chiều cao ⇒ lượt thử và bản thật lệch trang (sổ tay Đại 9 HK2: mục lục lệch 1 trang). Mặc định giữ cách cũ.
const headerTemplate = dauTrangMau(dauTrang)
const trinhDuyet = await puppeteer.launch({ executablePath: CHROME, headless: true })
try {
  const trang = await trinhDuyet.newPage()
  await trang.goto(pathToFileURL(NGUON).href, { waitUntil: 'networkidle0' })
  await trang.addStyleTag({ content: CSS_IN + cssThem })
  const soPhan = await trang.evaluate((logo, tenPhan, nhan, nhanSo) => {
    document.querySelector('.bia')?.remove() // khối tiêu đề của bản xem thử — không in: bìa là file riêng (xuat-bia.mjs)
    const ds = [...document.querySelectorAll('h1')]
    ds.forEach((h, i) => {
      const so = nhanSo[i] ?? i + 1
      const mh = document.createElement('div')
      mh.className = 'mh' + (i === 0 ? ' dau' : '')
      mh.innerHTML = `<div class="mh-grid"></div><div class="mh-main"><img class="mh-logo" src="${logo}" alt="BK Academy"/>`
        + `<div class="mh-kicker">${so === '' ? '' : `<span class="mh-pill">Phần ${so}</span>`}<span class="mh-tag">${nhan}</span></div>`
        + `<h2 class="mh-title"></h2></div>${so === '' ? '' : `<div class="mh-badge"><small>Phần</small><strong>${so}</strong></div>`}`
      mh.querySelector('.mh-title').textContent = tenPhan[i] ?? h.textContent
      if (h.id) mh.id = h.id // mục lục trỏ tới Phần bằng id của h1
      h.replaceWith(mh)
    })
    return ds.length
  }, LOGO, TEN_PHAN, nhanPhan, nhanSo)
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
  // Lề lấy từ @page :left / :right trong CSS_IN (lề gáy đổi bên theo trang chẵn / lẻ).
  const thamSoIn = { format: 'A4', printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true, headerTemplate, footerTemplate }
  // MỤC LỤC có số trang (Thùy 11/12): xuất thử một lượt trong bộ nhớ với dấu mốc ẩn ở mỗi tiêu đề, đọc PDF xem mốc rơi vào trang nào,
  // rồi điền số vào mục lục và xuất thật. Lượt thử điền sẵn "00" để mục lục dài đúng như bản thật ⇒ số trang không xê dịch.
  const coMucLuc = await trang.evaluate((mocCuoi) => {
    const o = [...document.querySelectorAll('.muc-luc [data-trang]')]
    for (const u of o) {
      u.textContent = mocCuoi ? '000' : '00'
      const dich = document.getElementById(u.dataset.trang); if (!dich) continue
      const moc = document.createElement('span'); moc.className = 'moc-trang'; moc.textContent = `QZ${u.dataset.trang}ZQ`
      ;(dich.querySelector('.mh-main') ?? dich)[mocCuoi ? 'append' : 'prepend'](moc)
    }
    return o.length
  }, mocCuoi)
  if (coMucLuc) {
    const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs')
    const pdf = await getDocument({ data: new Uint8Array(await trang.pdf(thamSoIn)), verbosity: 0 }).promise
    const trangCua = {}
    for (let i = 1; i <= pdf.numPages; i++) {
      const chu = (await (await pdf.getPage(i)).getTextContent()).items.map((x) => x.str).join('')
      for (const m of chu.matchAll(/QZ(m\d+)ZQ/g)) trangCua[m[1]] ??= i
    }
    const thieu = await trang.evaluate((trangCua) => {
      document.querySelectorAll('.moc-trang').forEach((m) => m.remove())
      const thieu = []
      for (const u of document.querySelectorAll('.muc-luc [data-trang]')) { const so = trangCua[u.dataset.trang]; if (so) u.textContent = so; else { u.textContent = ''; thieu.push(u.dataset.trang) } }
      return thieu
    }, trangCua)
    if (thieu.length) throw new Error(`Mục lục: ${thieu.length} mục không dò được số trang (${thieu.slice(0, 5).join(', ')}…) — không xuất.`)
    console.log(`Mục lục: đã điền số trang cho ${coMucLuc} mục (${pdf.numPages} trang).`)
  }
  await trang.pdf({ timeout: 120000, path: DICH, ...thamSoIn })
  console.log('Đã xuất', DICH, '· font công thức đã tải:', fontCongThuc)
} finally { await trinhDuyet.close() }
}
