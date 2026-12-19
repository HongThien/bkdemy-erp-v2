// Kiểm + xuất một phần của sách bài tập:  node kho-rules/hinh/lo/k9-hk2-sach-bai-tap/kiem.mjs <phần…> [--chi id,id] [--bang <thư mục>]
// de/<phần>.md ↔ hinh/<phần>.mjs: kiểm chữ, kiểm điểm đề ↔ hình, thử kết luận, tên đè nét; xuất anh/<id>.png + bảng ảnh 12 hình; gộp bai/<phần>.json
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { veBai } from '../k9-hk2-vao-kho-2/may.mjs'
import { kiemSvg } from '../../../../scripts/anh/nhan_khong_de.mjs'
const DAY = new URL('./', import.meta.url), tv = process.argv.slice(2), lay = (c) => { const i = tv.indexOf(c); return i < 0 ? null : tv.splice(i, 2)[1] }
const chi = lay('--chi')?.split(','), bang = lay('--bang')
export function docDe(phan) {
  const ra = []; let nhom = '', b = null
  for (const l of fs.readFileSync(new URL(`de/${phan}.md`, DAY), 'utf8').split(/\r?\n/)) {
    let m
    if ((m = l.match(/^## ([A-Z]\d?)/))) { nhom = m[1]; b = null }
    else if ((m = l.match(/^=== (\S+) \| (.+)$/))) { b = { id: m[1], nguon: m[2].trim(), nhom, loi_dan: '', y: [] }; ra.push(b) }
    else if (!b || !l.trim() || l.startsWith('#')) continue
    else if (l.startsWith('> ')) (b.ghi ??= []).push(l.slice(2))                         // > ghi chú: đã sửa / bỏ gì so với đề bóc
    else if ((m = l.match(/^([a-e])\) (.+)$/))) { const c = m[2].match(/^(.*?)\s*\{([A-F~,.\d-]+)\}$/); if (!c) throw new Error(b.id + ' ý ' + m[1] + ': thiếu {câu sổ tay} cuối dòng'); b.y.push({ nhan: m[1], hoi: c[1].trim(), cau: c[2].split(',') }) }
    else if ((m = l.match(/^@([a-e]) (.+)$/))) b.y.find((v) => v.nhan === m[1]).da_biet = m[2].trim()
    else if (b.y.length) throw new Error(`${b.id}: dòng lạ sau ý: ${l}`)
    else b.loi_dan += (b.loi_dan ? '\n' : '') + l.trim()
  }
  return ra
}
const ngoai = (t) => t.replace(/\$[^$]*\$/g, ' '), DAU = ' Cho '
function loiChu(x) {
  const loi = []
  if (!x.loi_dan) loi.push('thiếu lời dẫn')
  if (/(Chứng minh|Tính|Tìm|Xác định) /.test(x.loi_dan)) loi.push('lời dẫn lẫn câu hỏi')
  if (!x.y.length || x.y.map((v) => v.nhan).join('') !== 'abcde'.slice(0, x.y.length)) loi.push('nhãn ý')
  for (const t of [x.loi_dan, ...x.y.map((v) => v.hoi), ...x.y.map((v) => v.da_biet ?? '.')]) {
    const n = ngoai(t), toan = (t.match(/\$[^$]*\$/g) ?? []).join(' ')
    if ((t.match(/\$/g) || []).length % 2) loi.push('lẻ dấu $')
    if (/[{}\\^=]/.test(n) || /(^|[\s(,])[A-Z][A-Z0-9']*(?=[\s,.;)])/.test(n)) loi.push('chữ ngoài công thức: ' + (n.match(/.{0,15}([{}\\^=]|(^|[\s(,])[A-Z][A-Z0-9']*(?=[\s,.;)])).{0,15}/)?.[0]))
    if (/[À-ỹ]/.test(toan.replace(/\\text\{[^}]*\}/g, ''))) loi.push('chữ Việt trong công thức')
    if (/[∠△⊥∽°√²≠∥]|\/\//.test(t)) loi.push('kí hiệu chưa gõ LaTeX: ' + t.match(/.{0,8}([∠△⊥∽°√²≠∥]|\/\/).{0,8}/)[0])
    if (/\b[A-Z]{2}\.[A-Z]{2}\b/.test(toan)) loi.push('dấu nhân phải là \\cdot')
    if (!/[.?]$/.test(t)) loi.push('thiếu dấu chấm cuối: …' + t.slice(-20))
  }
  return loi
}
const chuDiem = (x) => new Set([x.loi_dan, ...x.y.map((v) => v.hoi)].join(' ').match(/\$[^$]*\$/g)?.flatMap((t) => t.replace(/\\(?:text|mathrm)\{[^}]*\}|\\[a-zA-Z]+/g, ' ').match(/[A-Z](?:_?\{?[12]\}?|')?/g) ?? []).map((c) => c.replace(/[_{}]/g, '')))
const chinh = process.argv[1]?.replace(/\\/g, '/').endsWith('k9-hk2-sach-bai-tap/kiem.mjs')
if (chinh) {
  const H = [], LOI = []
  for (const phan of tv) {
    const de = docDe(phan), { BAI } = await import(new URL(`hinh/${phan}.mjs`, DAY))
    for (const x of de) if (!chi || chi.includes(x.id)) {
      const loi = loiChu(x)
      if (!BAI[x.id]) loi.push('thiếu hình')
      else try {
        const g = veBai(BAI, x.id), co = new Set(g.diem), bo = new Set(BAI[x.id][4]?.split(' ') ?? [])
        const thieu = [...chuDiem(x)].filter((c) => !co.has(c) && !['R', 'S'].includes(c) && !bo.has(c)), thua = g.diem.filter((c) => !chuDiem(x).has(c))
        if (thieu.length) loi.push('đề có mà hình thiếu: ' + thieu); if (thua.length) loi.push('hình có mà đề không nhắc: ' + thua)
        loi.push(...g.soi); const dv = kiemSvg(g.svg); if (dv.length) loi.push('tên đè nét ' + JSON.stringify(dv).slice(0, 120))
        H.push({ m: x.id, g: g.svg })
      } catch (e) { loi.push(e.message) }
      if (loi.length) LOI.push(`⚠ ${x.id}: ${loi.join(' · ')}`)
    }
    for (const m of Object.keys(BAI)) if (!de.some((x) => x.id === m)) LOI.push(`⚠ hình ${m} không có đề`)
    if (!chi) { fs.mkdirSync(new URL('bai/', DAY), { recursive: true }); fs.writeFileSync(new URL(`bai/${phan}.json`, DAY), JSON.stringify(de, null, 1)) }
    console.log(`${phan}: ${de.length} bài, ${de.reduce((t, x) => t + x.y.length, 0)} ý`)
  }
  const { default: puppeteer } = await import('puppeteer-core')
  const RA = new URL('anh/', DAY); fs.mkdirSync(RA, { recursive: true })
  const br = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--disable-gpu'] })
  try {
    const t = await br.newPage()
    const svg = H.map(({ m, g }) => { const [, w, h] = g.match(/viewBox="0 0\.?0* (\S+) ([\d.]+)"/); return { m, g: g.replace(/width="\d+"/, `width="${+w * 2}" height="${+h * 2}"`), w: Math.ceil(+w), h: Math.ceil(+h) } })
    const ra = await t.evaluate(async (ds) => {
      const anh = async (g) => { const i = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(g); await i.decode(); return i }
      const toan = (w, h, ve) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); ve(x); return c.toDataURL('image/png').split(',')[1] }
      const hinh = [], im = []
      for (const o of ds) { const i = await anh(o.g); im.push(i); hinh.push(toan(o.w * 2, o.h * 2, (x) => x.drawImage(i, 0, 0, o.w * 2, o.h * 2))) }
      const bang = []
      for (let i = 0; i < ds.length; i += 12) { const n = Math.min(12, ds.length - i), hang = Math.ceil(n / 4); bang.push(toan(1600, hang * 400, (x) => { x.fillStyle = '#000'; x.font = 'bold 16px sans-serif'; ds.slice(i, i + 12).forEach((o, j) => { const cx = (j % 4) * 400, cy = Math.floor(j / 4) * 400, r = Math.min(388 / o.w, 370 / o.h); x.fillText(o.m, cx + 6, cy + 18); x.drawImage(im[i + j], cx + 6, cy + 24, o.w * r, o.h * r) }) })) }
      return { hinh, bang }
    }, svg)
    ra.hinh.forEach((b64, i) => fs.writeFileSync(new URL(svg[i].m + '.png', RA), Buffer.from(b64, 'base64')))
    if (bang) { fs.mkdirSync(bang, { recursive: true }); ra.bang.forEach((b64, i) => fs.writeFileSync(`${bang}/bang-${i + 1}.png`, Buffer.from(b64, 'base64'))) }
  } finally { await br.close() }
  console.log(LOI.join('\n')); console.log(`${H.length} hình · ${LOI.length} bài còn nhắc`)
}
