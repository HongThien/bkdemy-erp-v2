// KIỂM bản xem thử sổ tay (HTML) trên trình duyệt thật — chỉ đọc file, không đụng DB.
//   node scripts/so-tay/kiem-html.mjs reports/<tên>.html [thư mục lưu ảnh chụp]
// Báo: dòng chữ / công thức TRÀN khỏi khung (phải kéo ngang mới đọc được) ở hai bề rộng 900 và 760 px ·
//      link mục lục không trỏ tới tiêu đề nào · lời giải có hình mà hình rộng < 22% hoặc > 46% (trừ dải hình full dòng data-w="100" — bài thể tích theo thiết diện, Thùy 14/12).
// Có thư mục ảnh ⇒ chụp trang đầu (bìa + mục lục) và từng đoạn 2.200 px của các mục tên chứa "Bài tập" để soát bằng mắt.
import puppeteer from 'puppeteer-core'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(existsSync)
const [tep, thuMucAnh] = process.argv.slice(2)
if (!tep || !CHROME) { console.error(!tep ? 'Thiếu đường dẫn file HTML.' : 'Không thấy Chrome.'); process.exit(1) }

const b = await puppeteer.launch({ executablePath: CHROME, headless: 'new' })
const t = await b.newPage()
let loi = 0
for (const rong of [900, 760]) {
  await t.setViewport({ width: rong, height: 1200, deviceScaleFactor: 1 })
  // Chờ CSS + phông công thức tải XONG (mạng chậm mà chỉ chờ 3 giây thì công thức chưa có kiểu ⇒ báo tràn nhầm hàng loạt — dính 13/12).
  await t.goto(pathToFileURL(resolve(tep)).href, { waitUntil: 'networkidle0', timeout: 90000 })
  await t.evaluate(() => document.fonts.ready)
  const coKieu = await t.evaluate(() => { const k = document.querySelector('.katex-html'); return !k || getComputedStyle(k.closest('.katex')).fontFamily.includes('KaTeX') || document.fonts.size > 0 })
  if (!coKieu) { console.error('CSS công thức (KaTeX) không tải được — kết quả đo không tin được, kiểm mạng rồi chạy lại.'); await b.close(); process.exit(2) }
  const kq = await t.evaluate(() => {
    const tran = [...document.querySelectorAll('p,li')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.textContent.trim().slice(0, 80))
    const linkHong = [...document.querySelectorAll('.muc-luc a')].filter(a => !document.querySelector(a.getAttribute('href'))).map(a => a.textContent.slice(0, 40))
    const hinhLech = [...document.querySelectorAll('.giai')].map(g => { const h = g.querySelector('.hinh-phai'); return h ? Math.round(100 * h.getBoundingClientRect().width / g.getBoundingClientRect().width) : null }).filter(w => w !== null && w < 99 && (w < 22 || w > 46))
    const baiTap = [...document.querySelectorAll('h3')].find(e => /Bài tập/.test(e.textContent))
    return { tran, linkHong, hinhLech, soLink: document.querySelectorAll('.muc-luc a').length, cao: document.documentElement.scrollHeight, yBaiTap: baiTap ? Math.round(baiTap.getBoundingClientRect().top + scrollY) : null }
  })
  loi += kq.tran.length + kq.linkHong.length + kq.hinhLech.length
  console.log(`Rộng ${rong}px — ${kq.tran.length} dòng tràn · ${kq.soLink} link mục lục, ${kq.linkHong.length} hỏng · ${kq.hinhLech.length} hình sai cỡ`)
  for (const d of kq.tran) console.log('   tràn:', d)
  for (const d of kq.linkHong) console.log('   link hỏng:', d)
  if (thuMucAnh && rong === 900) {
    await t.screenshot({ path: `${thuMucAnh}/dau.png`, clip: { x: 0, y: 0, width: rong, height: 1300 } })
    let k = 0
    if (kq.yBaiTap !== null) for (let y = kq.yBaiTap - 20; y < kq.cao; y += 2200) { k++; await t.screenshot({ path: `${thuMucAnh}/bt${String(k).padStart(2, '0')}.png`, clip: { x: 0, y, width: rong, height: Math.min(2200, kq.cao - y) } }) }
    console.log(`   đã chụp dau.png + ${k} ảnh phần bài tập`)
  }
}
await b.close()
console.log(loi ? `CÒN ${loi} chỗ cần xem` : 'Đạt: không dòng nào tràn, mục lục đủ link, hình đúng cỡ')
process.exit(loi ? 1 : 0)
