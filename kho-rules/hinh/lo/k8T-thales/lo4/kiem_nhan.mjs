// kiem_nhan.mjs — CỔNG "tên điểm không đè đường" (Thùy 05/12) cho hình vẽ bằng ve_hinh_lib.mjs.
//   node kho-rules/hinh/lo/k8T-thales/lo4/kiem_nhan.mjs <thư mục svg> [thư mục khác…]   → in mọi tên còn đè; mã thoát 1 nếu còn
// Bỏ <rect> nền trắng (nằm ngoài nhóm translate, khung chữ sát mép bị tính là "cắt"). ve_hinh_lib đặt chữ text-anchor="middle" còn kiemSvg tính khung từ mép trái ⇒ dời x sang mép trái trước khi kiểm.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { kiemSvg } from '../../../../../scripts/anh/nhan_khong_de.mjs'
const BE_RONG = (t, co) => [...t].reduce((s, ch) => s + co * (/[A-Z]/.test(ch) ? 0.68 : /[a-z0-9]/.test(ch) ? 0.5 : /['′’]/.test(ch) ? 0.28 : ch === '°' ? 0.4 : 0.5), 0)
const doiTrai = (svg) => svg.replace(/<rect\b[^>]*fill="#fff"[^>]*\/>/g, '').replace(/<text\b([^>]*)>([^<]*)<\/text>/g, (m, a, t) => {
  if (!/text-anchor="middle"/.test(a)) return m
  const co = Number((a.match(/font-size="([\d.]+)"/) || [])[1] ?? 15)
  return `<text${a.replace(/\sx="([-\d.]+)"/, (_, x) => ` x="${(Number(x) - BE_RONG(t, co) / 2).toFixed(2)}"`).replace(/\s*text-anchor="middle"/, '')}>${t}</text>`
})
let tong = 0, so = 0
for (const d of process.argv.slice(2)) for (const f of readdirSync(d).filter((x) => x.endsWith('.svg')).sort()) {
  so++
  const loi = kiemSvg(doiTrai(readFileSync(join(d, f), 'utf8')))
  if (loi.length) { tong += loi.length; console.log(`✘ ${f}: ${loi.join(' · ')}`) }
}
console.log(tong ? `CÒN ${tong} tên đè trong ${so} hình` : `✔ ${so} hình, không tên nào đè`)
process.exit(tong ? 1 : 0)
