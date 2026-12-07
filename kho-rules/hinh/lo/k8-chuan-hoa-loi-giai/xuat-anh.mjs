// Xuất hình riêng từng ý (SVG vẽ bằng code) ra PNG nền trắng 2x để gắn vào anh_dap_an (qua scripts/anh/gan_hinh.mjs, đuôi _lg).
// Chạy từ gốc repo: node kho-rules/hinh/lo/k8-chuan-hoa-loi-giai/xuat-anh.mjs [HHB000941]
import fs from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer-core'
import { kiemSvg } from '../../../../scripts/anh/nhan_khong_de.mjs'

const BAI = process.argv[2] ?? 'HHB000941'
const thuMuc = dirname(fileURLToPath(import.meta.url))
const { HINH } = await import(`./hinh-${BAI}.mjs`)
const ra = join(thuMuc, 'anh', BAI)
fs.mkdirSync(ra, { recursive: true })
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const br = await puppeteer.launch({ executablePath: CHROME, headless: true })
const tr = await br.newPage()
let loi = 0
for (const [ma, svg] of Object.entries(HINH)) {
  const l = kiemSvg(svg); if (l.length) { console.error('❌', ma, l); loi++; continue }
  const [, , w, h] = svg.match(/viewBox="([^"]*)"/)[1].split(/\s+/).map(Number)
  const rong = 600, cao = Math.round(rong * h / w)
  await tr.setViewport({ width: rong, height: cao, deviceScaleFactor: 2 })
  await tr.setContent(`<html><body style="margin:0;background:#fff">${svg.replace(/width="\d+"/, `width="${rong}" height="${cao}"`)}</body></html>`)
  await tr.screenshot({ path: join(ra, `${ma}_lg.png`), clip: { x: 0, y: 0, width: rong, height: cao } })
  console.log('✔', ma, `${rong}x${cao} @2x`)
}
await br.close()
if (loi) process.exit(1)
