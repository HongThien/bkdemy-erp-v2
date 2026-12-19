// Soát chữ, thử số từng ý, xuất một hình cho mỗi bài mới → bai.json + anh/<id>.png.  node kho-rules/hinh/lo/k8-hk2-vao-kho/xuat.mjs [thư mục bảng ảnh]
import fs from 'node:fs'
import { kiemSvg } from '../../../../scripts/anh/nhan_khong_de.mjs'
import '../k8-hk2-sach-bai-tap/thu.mjs'
import { NHOM, thuCau, loi, chua } from '../k8-hk2-sach-bai-tap/cong-cu.mjs'
import { nguon } from '../k8-hk2-sach-bai-tap/nguon.mjs'
import { bai, HINH, VE, loi as loiHinh } from '../k8-hk2-so-tay/cong-cu.mjs'
import { DE } from './de.mjs'
const DAY = new URL('./', import.meta.url), MOI = JSON.parse(fs.readFileSync(new URL('moi.json', DAY), 'utf8')), L = [], H = []
if (MOI.join() !== Object.keys(DE).join()) L.push('danh sách lệch moi.json')
loi.length = chua.length = loiHinh.length = 0
const ngoai = (t) => t.replace(/\$[^$]*\$/g, ' ')
const ra = MOI.map((id) => {
  const n = NHOM.find((x) => x.bai.some((b) => b.id === id)), b = n.bai.find((x) => x.id === id), x = DE[id]
  thuCau(id + ' đề', x.dan, b.P); let k = 0; x.y.forEach((y, i) => { const c = thuCau(`${id} ${'abc'[i]}`, y, b.P); k += c; if (!c) console.log('không có gì để máy thử:', id, 'abc'[i], y) })
  for (const t of [x.dan, ...x.y]) { if ((t.match(/\$/g) || []).length % 2) L.push(id + ' lẻ $'); if (!/\.$/.test(t)) L.push(id + ' thiếu chấm: ' + t); if (/[{}\\^=]/.test(ngoai(t)) || /(^|[\s(,])[A-Z][A-Z0-9']*(?=[\s,.;)])/.test(ngoai(t))) L.push(id + ' chữ ngoài công thức: ' + t); if (/[À-ỹ]/.test((t.match(/\$[^$]*\$/g) ?? []).join(''))) L.push(id + ' chữ Việt trong $') }
  if (/(Chứng minh|Tính) /.test(x.dan)) L.push(id + ' lời dẫn lẫn câu hỏi')
  let s = HINH['b-' + id + '-1'], v = VE['b-' + id + '-1']; if (x.ve) { bai('m-' + id, b.P, '', [[x.ve[0], {}, x.ve[1]]]); s = HINH[`m-${id}-1`]; v = VE[`m-${id}-1`] }
  const can = new Set(([x.dan, ...x.y].join(' ').match(/\$[^$]*\$/g) ?? []).join(' ').replace(/\\[a-z]+/g, ' ').match(/[A-Z]/g)), thieu = [...can].filter((c) => !v.ten.has(c)), thua = [...v.ten].filter((c) => !can.has(c))
  if (thieu.length) L.push(`${id} hình thiếu ${thieu}`); if (thua.length) L.push(`${id} hình thừa ${thua}`); const dv = kiemSvg(s); if (dv.length) L.push(`${id} tên đè nét ${JSON.stringify(dv).slice(0, 160)}`)
  H.push({ m: id, g: s }); return { id, nhom: n.id, nguon: nguon(b.k), loi_dan: x.dan, y: x.y.map((hoi, i) => ({ nhan: 'abc'[i], hoi })) }
})
console.log(ra.length, 'bài ·', ra.reduce((a, b) => a + b.y.length, 0), 'ý · sai số:', loi.length, loi, '· hình sai:', loiHinh.length, loiHinh, '· chưa thử:', chua, '\nsoát:', L)
ra.forEach((b) => console.log(b.id, b.nhom, '|', b.nguon))
if (loi.length || loiHinh.length) process.exit(1)
fs.writeFileSync(new URL('bai.json', DAY), JSON.stringify(ra, null, 1))
const { default: puppeteer } = await import('puppeteer-core'), RA = new URL('anh/', DAY); fs.mkdirSync(RA, { recursive: true })
const br = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--disable-gpu'] })
try {
  const t = await br.newPage(), o = H.map(({ m, g }) => { const [, w, h] = g.match(/viewBox="[-\d.]+ [-\d.]+ ([\d.]+) ([\d.]+)"/); let s = g.replace(/<svg[^>]*>/, (x) => x.replace(/ (width|height|style)="[^"]*"/g, '').replace('<svg', `<svg width="${w * 2}" height="${h * 2}"`)); if (!/xmlns=/.test(s)) s = s.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"'); return { m, g: s, w: Math.ceil(+w), h: Math.ceil(+h) } })
  const kq = await t.evaluate(async (ds) => { const im = [], ve = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); f(x); return c.toDataURL('image/png').split(',')[1] }
    for (const d of ds) { const i = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(d.g); await i.decode(); im.push(i) }
    return { hinh: ds.map((d, i) => ve(d.w * 2, d.h * 2, (x) => x.drawImage(im[i], 0, 0, d.w * 2, d.h * 2))), bang: ve(1650, 1650, (x) => ds.forEach((d, i) => { const r = Math.min(540 / d.w, 510 / d.h), cx = (i % 3) * 550, cy = Math.floor(i / 3) * 550; x.fillStyle = '#000'; x.font = 'bold 18px sans-serif'; x.fillText(d.m, cx + 8, cy + 22); x.drawImage(im[i], cx + 5, cy + 30, d.w * r, d.h * r) })) } }, o)
  kq.hinh.forEach((b, i) => fs.writeFileSync(new URL(o[i].m + '.png', RA), Buffer.from(b, 'base64')))
  if (process.argv[2]) fs.writeFileSync(process.argv[2] + '/bang9.png', Buffer.from(kq.bang, 'base64'))
} finally { await br.close() }
