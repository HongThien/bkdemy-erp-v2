// Xuất hình để gắn vào kho.  node kho-rules/hinh/lo/k8-hk2-giai/xuat-hinh.mjs <thư mục ra>
//   <ra>/de/<HHB…>.png  hình ĐỀ của 116 bài tách ý (hình của sách bài tập)  → gan_hinh.mjs <ra>/de --bang baiy --nguon ve_moi
//   <ra>/lg/<HHC…>_lg.png  hình LỜI GIẢI của 433 ý (anh/ do kiem.mjs xuất)   → gan_hinh.mjs <ra>/lg
// Chưa có ma-tach.json (chưa ghi) ⇒ chỉ soát hình đề, đặt tên theo mã bài. --bang <thư mục>: bảng ảnh để xem mắt.
import fs from 'node:fs'
import { BAI_GOC, MA9 } from './de-kho.mjs'
import '../k8-hk2-sach-bai-tap/thu.mjs'
import { HINH, VE, loi as loiHinh } from '../k8-hk2-so-tay/cong-cu.mjs'
import { kiemSvg } from '../../../../scripts/anh/nhan_khong_de.mjs'
const RA = process.argv[2], ib = process.argv.indexOf('--bang'), BANG = ib > 0 ? process.argv[ib + 1] : null
if (!RA) { console.error('thiếu thư mục ra'); process.exit(2) }
const T = new URL('ma-tach.json', import.meta.url), MA = fs.existsSync(T) ? JSON.parse(fs.readFileSync(T, 'utf8')) : null, L = []
// Bài sách vẽ 2–3 hình (ý sau có thêm điểm) ⇒ ghép cạnh nhau thành một ảnh.
const khung = (g) => g.match(/viewBox="([-\d.]+) ([-\d.]+) ([\d.]+) ([\d.]+)"/).slice(1).map(Number)
const H = BAI_GOC.map((b) => {
  const k = [1, 2, 3].map((i) => `b-${b.id}-${i}`).filter((x) => HINH[x]), ten = new Set(k.flatMap((x) => [...VE[x].ten]))
  const can = new Set(([b.loi_dan, ...b.y.map((x) => x.hoi)].join(' ').match(/\$[^$]*\$/g) ?? []).join(' ').replace(/\\(text|mathrm)\{[^}]*\}/g, ' ').replace(/\\[a-zA-Z]+/g, ' ').replace(/S_/g, ' ').match(/[A-Z]/g))
  const thieu = [...can].filter((c) => !ten.has(c)), thua = [...ten].filter((c) => !can.has(c)), de = k.flatMap((x) => kiemSvg(HINH[x]))
  if (thieu.length) L.push(`${b.id} hình thiếu ${thieu}`); if (thua.length) L.push(`${b.id} hình thừa ${thua}`); if (de.length) L.push(`${b.id} tên đè nét ${JSON.stringify(de).slice(0, 140)}`)
  if (k.length === 1) return { m: b.id, g: HINH[k[0]] }
  const v = k.map((x) => khung(HINH[x])), cao = Math.max(...v.map((x) => x[3])); let x0 = 0
  const than = k.map((x, i) => { const [, , w, h] = v[i], r = HINH[x].replace(/^[^<]*<svg[^>]*>/, `<svg x="${x0}" y="${(cao - h) / 2}" width="${w}" height="${h}" viewBox="${v[i].join(' ')}">`); x0 += w + 30; return r }).join('')
  return { m: b.id, g: `<svg viewBox="0 0 ${x0 - 30} ${cao}">${than}</svg>` }
})
console.log(H.length, 'hình đề · soát:', L.length ? L : 'không còn nhắc', loiHinh.length ? loiHinh : '')
const { default: pp } = await import('puppeteer-core'), br = await pp.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--disable-gpu'] })
try {
  const t = await br.newPage(), o = H.map(({ m, g }) => { const [, w, h] = g.match(/viewBox="[-\d.]+ [-\d.]+ ([\d.]+) ([\d.]+)"/); let s = g.replace(/^[^<]*<svg[^>]*>/, (x) => x.trim().replace(/ (width|height|style)="[^"]*"/g, '').replace('<svg', `<svg width="${w * 2}" height="${h * 2}"`)); if (!/xmlns=/.test(s)) s = s.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"'); return { m, g: s, w: Math.ceil(+w), h: Math.ceil(+h) } })
  const kq = await t.evaluate(async (ds) => {
    const im = [], ve = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); f(x); return c.toDataURL('image/png').split(',')[1] }
    for (const d of ds) { const i = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(d.g); await i.decode(); im.push(i) }
    const bang = []; for (let a = 0; a < ds.length; a += 20) bang.push(ve(1700, 1360, (x) => { x.fillStyle = '#000'; x.font = 'bold 15px sans-serif'; ds.slice(a, a + 20).forEach((d, j) => { const X = j % 5 * 340, Y = Math.floor(j / 5) * 340, r = Math.min(330 / d.w, 310 / d.h); x.fillText(d.m, X + 6, Y + 16); x.drawImage(im[a + j], X + 5, Y + 22, d.w * r, d.h * r) }) }))
    return { hinh: ds.map((d, i) => ve(d.w * 2, d.h * 2, (x) => x.drawImage(im[i], 0, 0, d.w * 2, d.h * 2))), bang }
  }, o)
  fs.mkdirSync(RA + '/de', { recursive: true }); kq.hinh.forEach((b, i) => fs.writeFileSync(`${RA}/de/${MA ? MA.find((m) => m.id === o[i].m).bai : o[i].m}.png`, Buffer.from(b, 'base64')))
  if (BANG) { fs.mkdirSync(BANG, { recursive: true }); kq.bang.forEach((b, i) => fs.writeFileSync(`${BANG}/de-${i + 1}.png`, Buffer.from(b, 'base64'))) }
} finally { await br.close() }
if (MA) { fs.mkdirSync(RA + '/lg', { recursive: true }); let n = 0; for (const m of [...MA, ...MA9]) for (const [y, hhc] of Object.entries(m.y)) { fs.copyFileSync(new URL(`anh/${m.id}.${y}.png`, import.meta.url), `${RA}/lg/${hhc}_lg.png`); n++ } console.log(n, 'hình lời giải →', RA + '/lg') }
if (L.length) process.exitCode = 1
