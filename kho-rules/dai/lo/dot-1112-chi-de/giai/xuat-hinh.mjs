// xuat-hinh.mjs — BƯỚC 3: xuất HÌNH GIẢI (SVG vẽ bằng code) của một khúc Hình ra PNG nền trắng 2x, đặt vào <thư mục làm việc của đề>/img.
//   node kho-rules/dai/lo/dot-1112-chi-de/giai/xuat-hinh.mjs <NHOM> <MA> <khúc>
//     đọc  kho-rules/dai/lo/dot-1112-chi-de/giai/<NHOM>/ve/<khúc>.mjs   — `export const HINH = { '<tên tệp không đuôi>': '<svg …>' , … }`
//     ghi  C:/Users/WBPC/bk-kho-lam-viec/de-thi/_dot-1112/<NHOM>/<MA>/img/<tên tệp>.png   (tên tệp nên là `g-<khúc>-<số bài>`, vd g-h1-b22)
//   Hình nào `kiemSvg` còn báo tên điểm đè đường ⇒ KHÔNG xuất, thoát mã 1 (spec-giai-bai "Tên điểm KHÔNG được đè lên đường").
import fs from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import puppeteer from 'puppeteer-core'
import { kiemSvg } from '../../../../../scripts/anh/nhan_khong_de.mjs'

const [NHOM, MA, KHUC] = process.argv.slice(2)
if (!NHOM || !MA || !KHUC) { console.error('Dùng: xuat-hinh.mjs <NHOM> <MA> <khúc>'); process.exit(2) }
const thuMuc = dirname(fileURLToPath(import.meta.url))
const { HINH } = await import(pathToFileURL(join(thuMuc, NHOM, 've', `${KHUC}.mjs`)).href)
const ra = `C:/Users/WBPC/bk-kho-lam-viec/de-thi/_dot-1112/${NHOM}/${MA}/img`
fs.mkdirSync(ra, { recursive: true })
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const br = await puppeteer.launch({ executablePath: CHROME, headless: true })
const tr = await br.newPage()
let loi = 0
for (const [ten, svg] of Object.entries(HINH)) {
  if (!/^g-[a-z0-9-]+$/.test(ten)) { console.error('❌', ten, 'tên tệp phải dạng g-<khúc>-<bài> (chữ thường, số, gạch nối)'); loi++; continue }
  const l = kiemSvg(svg); if (l.length) { console.error('❌', ten, l); loi++; continue }
  const [, , w, h] = svg.match(/viewBox="([^"]*)"/)[1].split(/\s+/).map(Number)
  const rong = 600, cao = Math.round(rong * h / w)
  if (cao > 620) { console.error('❌', ten, `hình quá cao (${cao}px ở bề ngang 600) — thu toạ độ cho hình bè ngang hơn`); loi++; continue }
  await tr.setViewport({ width: rong, height: cao, deviceScaleFactor: 2 })
  await tr.setContent(`<html><body style="margin:0;background:#fff">${svg.replace(/width="\d+"/, `width="${rong}" height="${cao}"`)}</body></html>`)
  await tr.screenshot({ path: join(ra, `${ten}.png`), clip: { x: 0, y: 0, width: rong, height: cao } })
  console.log('✔', `${ten}.png`, `${rong}x${cao} @2x`)
}
await br.close()
if (loi) process.exit(1)
