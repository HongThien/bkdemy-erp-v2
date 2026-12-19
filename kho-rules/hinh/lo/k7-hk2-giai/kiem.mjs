// Kiểm + vẽ lời giải Hình 7 của một trạm:  node kho-rules/hinh/lo/k7-hk2-giai/kiem.mjs <trạm…> [--chi <id,id>] [--bang <thư mục>] [--ky]
// giai/<trạm>.md (=== <id>.<ý> rồi lời giải) ↔ hinh/<trạm>.mjs (export const LG): khuôn, chữ, từ cấm, thử số từng dòng trên hình bài VÀ trên các hình khác dáng cùng đề, điểm chữ ↔ hình, tên đè nét; xuất anh/<id>.<ý>.png + bảng ảnh 12 hình.
import fs from 'node:fs'
import { DE, HINH, hinhKhac } from './goc.mjs'
import { veY, diemY, d } from './may-lg.mjs'
import { KQ, thu } from '../k7-hk2-so-tay/thu-cau.mjs'
import { kiemSvg } from '../../../../scripts/anh/nhan_khong_de.mjs'
import { kiemKhuonBuoc } from '../../../../scripts/kho/kiem-khuon-buoc.mjs'
const DAY = new URL('./', import.meta.url)
export const gocY = (id, y) => [() => HINH[id].P(y), HINH[id].net, HINH[id].huong]
export function docGiai(tram) {
  const ra = []; let o = null
  for (const l of fs.readFileSync(new URL(`giai/${tram}.md`, DAY), 'utf8').split(/\r?\n/)) {
    const m = l.match(/^=== (\S+)\.([a-h])\s*$/)
    if (m) { o = { id: m[1], y: m[2], dong: [], ghi: [] }; ra.push(o) } else if (!o || !l.trim()) continue
    else if (l.startsWith('> ')) o.ghi.push(l.slice(2)); else o.dong.push(l.trim())
  }
  return ra
}
const CAM = [[/to[ạa] độ|vect[ơo]/i, 'toạ độ, vectơ'], [/Pytago|Pythag|\^2|\\sqrt|\\sin|\\cos|\\tan/i, 'Pythagore, căn, lượng giác (lớp 8, 9)'], [/hình bình hành|hình chữ nhật|hình thoi|hình thang|hình vuông|tứ giác/i, 'tứ giác (lớp 8)'], [/đường trung bình/i, 'đường trung bình (lớp 8)'], [/Tha-?l[eè]s|Ta-?l[eé]t|đồng dạng|\\backsim/i, 'Thalès, đồng dạng (lớp 8)'], [/đường tròn|diện tích|S_/i, 'đường tròn, diện tích'],
  [/sổ tay|bổ đề|câu \d+|câu @/i, 'trỏ ra ngoài lời giải'], [/\\cdot|\\times/, 'dấu nhân: viết liền hoặc dấu chấm'], [/\((giả thiết|chứng minh trên)\)/i, 'viết (gt) / (cmt)'], [/dễ thấy|dễ dàng|hiển nhiên/i, 'lời bỏ bước'], [/(cạnh huyền ?[-–] ?(góc nhọn|cạnh góc vuông))/i, 'viết (ch - gn), (ch - cgv)'], [/\\Rightarrow/, 'viết thành câu, không dùng mũi tên']]
const DONGQUY = /ba đường (phân giác|trung trực|đường cao|cao)|trực tâm|ba (tia |đường )?phân giác/i
const doDai = (l) => l.replace(/\\(dfrac|frac)\{([^}]*)\}\{([^}]*)\}/g, (_, a, b, c) => b.length > c.length ? b : c).replace(/\\(triangle|parallel|perp|le|ge|in)/g, '×').replace(/\\(widehat|text|mathrm)/g, '').replace(/\\circ|\\[,;]/g, '').replace(/[${}^\\]/g, '').length
const thuHet = (id, dong, P, tam) => { const n = [KQ.dung, KQ.sai.length, KQ.bo.length]; for (const l of dong) if (!/%k\s*$/.test(l)) thu('', l, P, tam); const r = { dat: KQ.dung - n[0], sai: KQ.sai.splice(n[1]), bo: KQ.bo.splice(n[2]) }; KQ.dung = n[0]; return r }
export function kiemY(o, lg) {
  const bai = DE.get(o.id), goc = gocY(o.id, o.y), loi = [], nhac = [], sach = o.dong.join('\n').replace(/\s*%k\s*$/gm, '')
  const kb = kiemKhuonBuoc(sach, { theoDoDai: true }); loi.push(...kb.loi); nhac.push(...kb.nhac)
  if (!/^Bước 1:/m.test(sach) && sach.split('\n').length > 16) nhac.push(`${sach.split('\n').length} dòng mà chưa chia Bước`)
  for (const [r, t] of CAM) if (r.test(sach)) loi.push('từ cấm: ' + t)
  if (/giữa/i.test(bai.nguon) && DONGQUY.test(sach) && !DONGQUY.test(bai.loi_dan + bai.y.map((v) => v.hoi).join(' '))) nhac.push('đề giữa kì: tránh đồng quy phân giác / trung trực / đường cao nếu có cách khác')
  if (!/^Vậy /.test(o.dong.at(-1) ?? '')) loi.push('dòng cuối phải là "Vậy …"')
  for (const l of sach.split('\n')) {
    if ((l.match(/\$/g) ?? []).length % 2) loi.push('lẻ dấu $: ' + l.slice(0, 40))
    const n = l.replace(/\$[^$]*\$/g, ' ')
    if (/[{}\\^=]|[∠△⊥∥°]|\/\//.test(n) || /(^|[\s(,])[A-Z][A-Z']*(?=[\s,.;)])/.test(n)) loi.push('chữ ngoài công thức: ' + l.slice(0, 60))
    if (/[À-ỹ]/.test((l.match(/\$[^$]*\$/g) ?? []).join(' ').replace(/\\text\{[^}]*\}/g, ''))) loi.push('chữ Việt trong công thức: ' + l.slice(0, 50))
    if (/\\frac|\*\*|^- /.test(l)) loi.push('dùng \\dfrac, không in đậm, không gạch đầu dòng: ' + l.slice(0, 40))
    if (/[a-zà-ỹ$)]\.\s+[A-ZĐ][a-zà-ỹ]/.test(l)) nhac.push('hai câu một dòng: ' + l.slice(0, 50))
    if (doDai(l) > 76) nhac.push(`dòng dài ${doDai(l)}: ${l.slice(0, 50)}`)
  }
  for (const m of sach.matchAll(/Do đó \$\\triangle [^$]*=\s*\\triangle[^$]*\$(?! \((c\.c\.c|c\.g\.c|g\.c\.g|ch - gn|ch - cgv|cgv - cgv|cgv - gn)\))/g)) loi.push('thiếu tên trường hợp bằng nhau: ' + m[0].slice(0, 60))
  let hinh = null, so = null
  if (!lg) loi.push('thiếu hình lời giải')
  else try {
    hinh = veY(goc, lg); nhac.push(...hinh.soi); const dv = kiemSvg(hinh.svg); if (dv.length) nhac.push('tên đè nét ' + JSON.stringify(dv).slice(0, 110))
    const ten = new Set((sach.match(/\$[^$]*\$/g) ?? []).flatMap((t) => t.replace(/\\(?:text|mathrm)\{[^}]*\}|\\[a-zA-Z]+/g, ' ').match(/[A-Z]/g) ?? [])), bo = new Set((lg[3] ?? '').split(' ').filter(Boolean))
    const thieu = [...ten].filter((c) => !hinh.diem.includes(c) && !bo.has(c)); if (thieu.length) loi.push('lời giải nhắc mà hình không có: ' + thieu)
    for (const c of bo) if (!hinh.P[c] || !hinh.diem.some((e) => d(hinh.P[e], hinh.P[c]) < 1e-6)) loi.push(`'tên không vẽ' ${c} phải trùng một điểm đã vẽ`)
    if (!hinh.coDo) nhac.push('hình không có nét đỏ nào')
    so = thuHet(o.id, o.dong, hinh.P, HINH[o.id].tam); loi.push(...so.sai.map((x) => 'SỐ SAI' + x)); so.khac = 0
    if (!lg[4]) for (const [h, P] of hinhKhac(o.id, o.y, lg[1])) { const r = thuHet(o.id, o.dong, P, HINH[o.id].tam); so.khac++; if (r.sai.length) { loi.push(`SAI TRÊN HÌNH KHÁC DÁNG (${h})` + r.sai[0] + (r.sai.length > 1 ? ` … và ${r.sai.length - 1} chỗ nữa` : '')); break } }
  } catch (e) { loi.push('hình: ' + e.message) }
  return { loi, nhac, hinh, so }
}
const tv = process.argv.slice(2), lay = (c) => { const i = tv.indexOf(c); return i < 0 ? null : tv.splice(i, 2)[1] }
if (process.argv[1]?.replace(/\\/g, '/').endsWith('k7-hk2-giai/kiem.mjs')) {
  const chi = lay('--chi')?.split(','), bang = lay('--bang'), ky = tv.includes('--ky'), H = []; let nL = 0, T = [0, 0, 0, 0], it = 0
  for (const tram of tv.filter((x) => !x.startsWith('--'))) {
    const G = docGiai(tram), { LG } = await import(new URL(`hinh/${tram}.mjs`, DAY)), co = new Set(G.map((o) => o.id + '.' + o.y))
    if (co.size !== G.length) console.log('❌ trùng mục', tram)
    for (const id of new Set(G.map((o) => o.id))) { if (!DE.has(id)) { console.log('❌ mã lạ', id); continue } const t = DE.get(id).y.map((v) => id + '.' + v.nhan).filter((v) => !co.has(v)); if (t.length) console.log('❌ thiếu ý', t.join(' ')) }
    if (fs.existsSync(new URL(`de/${tram}.md`, DAY))) { const t = [...fs.readFileSync(new URL(`de/${tram}.md`, DAY), 'utf8').matchAll(/^## (\S+)/gm)].map((m) => m[1]).filter((id) => !G.some((o) => o.id === id)); if (t.length) console.log('⏳ chưa làm:', t.join(' ')) }
    for (const k of Object.keys(LG)) if (!co.has(k)) console.log('❌ hình không có lời giải', k)
    for (const o of G) if (DE.has(o.id) && (!chi || chi.includes(o.id) || chi.includes(o.id + '.' + o.y))) {
      const m = o.id + '.' + o.y, r = kiemY(o, LG[m]); if (r.hinh) H.push({ m, g: r.hinh.svg })
      if (r.so) { T[0] += r.so.dat; T[1] += r.so.bo.length; T[2] += o.dong.filter((l) => /%k\s*$/.test(l)).length; T[3] += r.so.khac; if (!r.so.khac) it++ }
      if (r.loi.length) nL++
      for (const x of r.loi) console.log(`❌ ${m}: ${x}`); for (const x of r.nhac) console.log(`·  ${m}: ${x}`)
      if (LG[m]?.[4]) console.log(`·  ${m}: xin miễn thử hình khác dáng: ${LG[m][4]}`)
      if (ky && r.so) for (const x of r.so.bo) console.log(`   ${m} không thử được${x}`)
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
  console.log(`${H.length} hình · ${nL} ý còn lỗi · thử số: ${T[0]} khẳng định đúng, ${T[1]} chỗ máy không hiểu, ${T[2]} dòng xin miễn (%k) · thử thêm ${T[3]} hình khác dáng (${it} ý không có hình khác)`)
}
