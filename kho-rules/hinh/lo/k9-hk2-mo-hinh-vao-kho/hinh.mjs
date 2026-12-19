// Xuất hình từng bài mẫu (../k9-hk2-so-tay/hinh-*.mjs) thành anh/bai/<mã bài>.png, và anh/mh/<mã mô hình>.png = hình bài đầu của mô hình.
// (anh/nhom/<mã nhóm>.png = hình bài đầu của nhóm, chép từ anh/bai)
// Rồi gắn: node --env-file=.env scripts/anh/gan_hinh.mjs <thư mục>/anh/bai --bang baitoan --ghi   ·   …/anh/mh --bang mohinh --ghi
import fs from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import puppeteer from 'puppeteer-core'
const DAY = dirname(fileURLToPath(import.meta.url)), ST = join(DAY, '../k9-hk2-so-tay'), BANG = process.env.BANG
const H = {}
for (const f of fs.readdirSync(ST).filter((f) => /^hinh-.*\.mjs$/.test(f))) for (const v of Object.values(await import(pathToFileURL(join(ST, f)).href))) if (v && typeof v === 'object') Object.assign(H, v)
const da = JSON.parse(fs.readFileSync(join(DAY, 'da-ghi.json'), 'utf8')), mh = new Set()
const ds = Object.entries(da).map(([khoa, x]) => {
  const g = H[x.hinh]; if (!g) throw new Error('thiếu hình ' + x.hinh)
  const [, w, h] = g.match(/viewBox="\S+ \S+ ([\d.]+) ([\d.]+)"/)
  const dau = !mh.has(x.mo_hinh); mh.add(x.mo_hinh)
  return { ma: x.ma, mh: dau ? x.mo_hinh : null, w: +w, h: +h, g: g.replace(/<svg([^>]*)>/, (_, a) => `<svg${a.replace(/\s(width|height|style|class)="[^"]*"/g, '').replace(/\sxmlns="[^"]*"/, '')} xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">`) }
})
const br = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--disable-gpu'] })
try {
  const t = await br.newPage()
  const ra = await t.evaluate(async (ds) => {
    const im = [], hinh = []
    const toan = (w, h, ve) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); ve(x); return c.toDataURL('image/png').split(',')[1] }
    for (const o of ds) { const i = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(o.g); await i.decode(); im.push(i); hinh.push(toan(Math.round(o.w * 2.5), Math.round(o.h * 2.5), (x) => x.drawImage(i, 0, 0, o.w * 2.5, o.h * 2.5))) }
    const bang = []
    for (let k = 0; k < ds.length; k += 24) bang.push(toan(1800, 1280, (x) => { x.fillStyle = '#000'; x.font = 'bold 14px sans-serif'; ds.slice(k, k + 24).forEach((o, j) => { const cx = (j % 6) * 300, cy = Math.floor(j / 6) * 320, r = Math.min(285 / o.w, 290 / o.h); x.fillText(o.ma, cx + 6, cy + 16); x.drawImage(im[k + j], cx + 6, cy + 22, o.w * r, o.h * r) }) }))
    return { hinh, bang }
  }, ds)
  for (const d of ['bai', 'mh']) fs.mkdirSync(join(DAY, 'anh', d), { recursive: true })
  ds.forEach((o, i) => { const b = Buffer.from(ra.hinh[i], 'base64'); fs.writeFileSync(join(DAY, 'anh/bai', o.ma + '.png'), b); if (o.mh) fs.writeFileSync(join(DAY, 'anh/mh', o.mh + '.png'), b) })
  if (BANG) ra.bang.forEach((b, i) => fs.writeFileSync(join(BANG, `mh-bang-${i + 1}.png`), Buffer.from(b, 'base64')))
  console.log(ds.length + ' hình bài, ' + mh.size + ' hình mô hình')
} finally { await br.close() }
