// Đo tràn ngang của trang sách ở 900, 760, 375 px; thêm thư mục và các mã #id để chụp ảnh từng đoạn. node …/do-tran.mjs [thư mục ảnh] [id id…]
import puppeteer from 'puppeteer-core'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
const [tm, ...ids] = process.argv.slice(2), b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' }), t = await b.newPage()
await t.goto(pathToFileURL(resolve('reports/sach-bai-tap-dai-9-hk2.html')).href, { waitUntil: 'load', timeout: 90000 })
for (const w of [900, 760, 375]) {
  await t.setViewport({ width: w, height: 1200 }); await t.evaluate(() => document.fonts.ready)
  const r = await t.evaluate(() => { const W = document.body.getBoundingClientRect().right - parseFloat(getComputedStyle(document.body).paddingRight) + 1, ra = []; for (const a of document.querySelectorAll('.bai,h1,h2,h3,h4,table')) { let m = 0; for (const x of a.querySelectorAll('.katex-html,td,img,svg,span,p')) { if (x.closest('.kb') || x.closest('.katex-mathml')) continue; m = Math.max(m, x.getBoundingClientRect().right) } if (m > W) ra.push((a.id || a.className || a.tagName) + ' +' + Math.round(m - W)) } return { ra, kb: [...document.querySelectorAll('.kb')].filter((k) => k.scrollWidth > k.clientWidth + 1).map((k) => k.closest('.bai')?.id), cuon: document.documentElement.scrollWidth - innerWidth } })
  console.log(w + 'px: tràn', r.ra.length, r.ra.slice(0, 40).join(', '), '· bảng phải kéo', r.kb.length, r.kb.slice(0, 20).join(' '), '· trang rộng hơn màn', r.cuon)
}
if (tm) { await t.setViewport({ width: 900, height: 1750 }); for (const i of ids) { await t.evaluate((i) => document.getElementById(i).scrollIntoView(), i); await t.screenshot({ path: `${tm}/${i}.png` }) } }
await b.close()
