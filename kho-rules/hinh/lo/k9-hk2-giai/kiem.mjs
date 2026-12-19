// Kiểm + vẽ lời giải của một trạm:  node kho-rules/hinh/lo/k9-hk2-giai/kiem.mjs <trạm…> [--chi <id,id>] [--bang <thư mục>] [--ky]
// giai/<trạm>.md (=== <id><ý> rồi lời giải) ↔ hinh/<trạm>.mjs (export const LG): khuôn Bước, chữ, từ cấm, thử số từng dòng, điểm chữ ↔ hình, tên đè nét; xuất anh/<id><ý>.png + bảng ảnh 12 hình.
import fs from 'node:fs'
import { DE, HINH } from './goc.mjs'
import { veY, diemY, netY } from './may-lg.mjs'
import { thuLoiGiai } from './thu-dong.mjs'
import { d } from '../k9-hk2-vao-kho-2/may.mjs'
import { kiemSvg } from '../../../../scripts/anh/nhan_khong_de.mjs'
import { kiemKhuonBuoc } from '../../../../scripts/kho/kiem-khuon-buoc.mjs'
const DAY = new URL('./', import.meta.url)
export function docGiai(tram) {
  const ra = []; let o = null
  for (const l of fs.readFileSync(new URL(`giai/${tram}.md`, DAY), 'utf8').split(/\r?\n/)) {
    const m = l.match(/^=== (\S+)([a-e])\s*$/)
    if (m) { o = { id: m[1], y: m[2], dong: [], ghi: [] }; ra.push(o) } else if (!o || !l.trim()) continue
    else if (l.startsWith('> ')) o.ghi.push(l.slice(2)); else o.dong.push(l.trim())
  }
  return ra
}
const CAM = [[/to[ạa] độ|tọa độ|trục [Oo]|vect[ơo]/i, 'toạ độ / vectơ (lớp 10)'], [/phương tích/i, 'phương tích'], [/(tiếp tuyến|tia tiếp tuyến) và (một )?dây/i, 'góc tiếp tuyến – dây'], [/dấu hiệu nhận biết tứ giác nội tiếp/i, 'dấu hiệu tứ giác nội tiếp'], [/góc ngoài.{0,40}(góc trong )?(tại đỉnh )?đối/i, 'góc ngoài – góc trong đối'], [/hệ thức lượng/i, 'hệ thức lượng'], [/Ptolem|Ceva|Menela|Simson|định lí (hàm số )?(sin|cosin|côsin)|đường thẳng Euler/i, 'định lí ngoài sách'],
  [/góc có đỉnh (ở )?(bên )?(trong|ngoài)/i, 'góc có đỉnh trong / ngoài'], [/ba góc vuông.{0,30}hình chữ nhật/i, 'ba góc vuông ⇒ hình chữ nhật'], [/sổ tay|câu \d+ (của )?sách|theo bổ đề/i, 'trỏ ra ngoài lời giải'], [/cùng nhìn|cùng phía nhìn/i, 'dấu hiệu "cùng nhìn"'], [/hai góc đối.{0,25}(180|bù).{0,40}nên.{0,40}nội tiếp/i, 'dấu hiệu tổng hai góc đối'], [/\((gt|cmt)[^)]*\)\./, null], [/(giả thiết)|chứng minh trên\)/i, 'viết (gt) / (cmt)']]
const doDai = (l) => l.replace(/\\(dfrac|frac)\{([^}]*)\}\{([^}]*)\}/g, (_, a, b, c) => b.length > c.length ? b : c).replace(/\\(triangle|backsim|parallel|perp|cdot|Rightarrow|Leftrightarrow|pi|le|ge|in|equiv)/g, '×').replace(/\\(widehat|overset|text|sqrt|mathrm)/g, '').replace(/\\frown|\\circ|\\[,;]/g, '').replace(/[${}^\\]/g, '').length
export function kiemY(o, bai, goc, lg) {
  const loi = [], nhac = [], chu = o.dong.join('\n'), sach = chu.replace(/\s*%k\s*$/gm, '')
  const kb = kiemKhuonBuoc(sach, { theoDoDai: true }); loi.push(...kb.loi); nhac.push(...kb.nhac)
  for (const [r, t] of CAM) if (t && r.test(sach)) (t.startsWith('viết') ? (/\((giả thiết|chứng minh trên)\)/i.test(sach) ? loi : []) : loi).push('từ cấm: ' + t)
  for (const l of sach.split('\n')) {
    if ((l.match(/\$/g) ?? []).length % 2) loi.push('lẻ dấu $: ' + l.slice(0, 40))
    const n = l.replace(/\$[^$]*\$/g, ' ')
    if (/[{}\\^=]|[∠△⊥∽°√²]|\/\//.test(n) || /(^|[\s(,])(?!R\b)[A-Z][A-Z']*(?=[\s,.;)])/.test(n)) loi.push('chữ ngoài công thức: ' + l.slice(0, 60))
    if (/[À-ỹ]/.test((l.match(/\$[^$]*\$/g) ?? []).join(' ').replace(/\\text\{[^}]*\}/g, ''))) loi.push('chữ Việt trong công thức: ' + l.slice(0, 50))
    if (/\\frac|\*\*|\(tương tự\)$/.test(l)) loi.push('dùng \\dfrac, không in đậm: ' + l.slice(0, 40))
    if (/[a-zà-ỹ$)]\.\s+[A-ZĐ][a-zà-ỹ]/.test(l)) nhac.push('hai câu một dòng: ' + l.slice(0, 50))
    if (doDai(l) > 78) nhac.push(`dòng dài ${doDai(l)}: ${l.slice(0, 50)}`)
  }
  let hinh = null, so = null
  if (!lg) loi.push('thiếu hình lời giải')
  else try {
    hinh = veY(goc, lg); nhac.push(...hinh.soi); const dv = kiemSvg(hinh.svg); if (dv.length) nhac.push('tên đè nét ' + JSON.stringify(dv).slice(0, 110))
    const nhacTen = new Set((sach.match(/\$[^$]*\$/g) ?? []).flatMap((t) => t.replace(/\\(?:text|mathrm)\{[^}]*\}|\\[a-zA-Z]+/g, ' ').match(/[A-Z](?:_?\{?[12]\}?(?!\d)|')?/g) ?? []).map((c) => c.replace(/[_{}]/g, ''))), bo = new Set((lg[3] ?? '').split(' '))
    const thieu = [...nhacTen].filter((c) => !hinh.diem.includes(c) && !['R', 'S'].includes(c) && !bo.has(c)); if (thieu.length) loi.push('lời giải nhắc mà hình không có: ' + thieu)
    for (const c of bo) if (c) { const q = hinh.P[c]; if (!q) loi.push(`'tên không vẽ' ${c}: phải dựng điểm này (trùng một điểm đã vẽ), hoặc vẽ nó ra`); else if (!hinh.diem.some((e) => d(hinh.P[e], q) < 1e-6)) loi.push(`'tên không vẽ' ${c} không trùng điểm nào — vẽ điểm đó ra`) }
    if (!hinh.coDo) nhac.push('hình không có nét đỏ nào')
    const t1 = netY(goc, lg[0]).find((x) => /^[(]/.test(x)), q = t1?.match(/^\((.+):(.*)\)$/), R = q ? (q[2] ? d(hinh.P[q[1]], hinh.P[q[2]]) : 1) : 1
    so = thuLoiGiai(chu, hinh.P, lg[4] ?? R); loi.push(...so.sai.map((x) => 'SỐ SAI: ' + x))
  } catch (e) { loi.push('hình: ' + e.message) }
  return { loi, nhac, hinh, so }
}
const tv = process.argv.slice(2), lay = (c) => { const i = tv.indexOf(c); return i < 0 ? null : tv.splice(i, 2)[1] }
if (process.argv[1]?.replace(/\\/g, '/').endsWith('k9-hk2-giai/kiem.mjs')) {
  const chi = lay('--chi')?.split(','), bang = lay('--bang'), ky = tv.includes('--ky'), H = []; let nL = 0, T = [0, 0, 0]
  for (const tram of tv.filter((x) => !x.startsWith('--'))) {
    const G = docGiai(tram), { LG } = await import(new URL(`hinh/${tram}.mjs`, DAY)), co = new Set(G.map((o) => o.id + o.y))
    if (co.size !== G.length) console.log('❌ trùng mục', tram)
    for (const id of new Set(G.map((o) => o.id))) { if (!DE.has(id)) { console.log('❌ mã lạ', id); continue } const t = DE.get(id).y.map((v) => id + v.nhan).filter((v) => !co.has(v)); if (t.length) console.log('❌ thiếu ý', t.join(' ')) }
    for (const k of Object.keys(LG)) if (!co.has(k)) console.log('❌ hình không có lời giải', k)
    for (const o of G) if (DE.has(o.id) && (!chi || chi.includes(o.id) || chi.includes(o.id + o.y))) {
      const r = kiemY(o, DE.get(o.id), HINH[o.id], LG[o.id + o.y]); if (r.hinh) H.push({ m: o.id + o.y, g: r.hinh.svg })
      if (r.so) { T[0] += r.so.dat; T[1] += r.so.boQua; T[2] += r.so.mien }
      if (r.loi.length) nL++
      for (const x of r.loi) console.log(`❌ ${o.id}${o.y}: ${x}`); for (const x of r.nhac) console.log(`·  ${o.id}${o.y}: ${x}`)
      if (ky && r.so) for (const x of r.so.bq) console.log(`   ${o.id}${o.y} không thử được: ${x}`)
    }
  }
  const { default: puppeteer } = await import('puppeteer-core')
  const RA = new URL('anh/', DAY); fs.mkdirSync(RA, { recursive: true })
  const br = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--disable-gpu'] })
  try {
    const t = await br.newPage()
    const svg = H.map(({ m, g }) => { const [, w, h] = g.match(/viewBox="0 0\.?0* (\S+) ([\d.]+)"/); return { m, g: g.replace(/width="\d+"/, `width="${+w * 2}" height="${+h * 2}"`), w: Math.ceil(+w), h: Math.ceil(+h) } })
    for (let a = 0, so = 1; a < svg.length; a += 12, so++) {
      const nhom = svg.slice(a, a + 12), ra = await t.evaluate(async (ds) => {
        const anh = async (g) => { const i = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(g); await i.decode(); return i }
        const toan = (w, h, ve) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); ve(x); return c.toDataURL('image/png').split(',')[1] }
        const im = [], hinh = []; for (const o of ds) { const i = await anh(o.g); im.push(i); hinh.push(toan(o.w * 2, o.h * 2, (x) => x.drawImage(i, 0, 0, o.w * 2, o.h * 2))) }
        const hang = Math.ceil(ds.length / 4)
        return { hinh, bang: toan(1600, hang * 400, (x) => { x.fillStyle = '#000'; x.font = 'bold 16px sans-serif'; ds.forEach((o, j) => { const cx = (j % 4) * 400, cy = Math.floor(j / 4) * 400, r = Math.min(388 / o.w, 370 / o.h); x.fillText(o.m, cx + 6, cy + 18); x.drawImage(im[j], cx + 6, cy + 24, o.w * r, o.h * r) }) }) }
      }, nhom)
      ra.hinh.forEach((b64, i) => fs.writeFileSync(new URL(nhom[i].m + '.png', RA), Buffer.from(b64, 'base64')))
      if (bang) { fs.mkdirSync(bang, { recursive: true }); fs.writeFileSync(`${bang}/bang-${so}.png`, Buffer.from(ra.bang, 'base64')) }
    }
  } finally { await br.close() }
  console.log(`${H.length} hình · ${nL} ý còn lỗi · thử số: ${T[0]} khẳng định đúng, ${T[1]} chỗ máy không hiểu, ${T[2]} dòng xin miễn (%k)`)
}
