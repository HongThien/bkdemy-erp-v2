// Kiểm + vẽ lời giải Hình 8 HK2 của một trạm (khung theo ../k7-hk2-giai/kiem.mjs).  node kho-rules/hinh/lo/k8-hk2-giai/kiem.mjs <trạm…> [--bang <thư mục>] [--ky]
// giai/<trạm>.md ↔ hinh/<trạm>.mjs: khuôn, từ cấm lớp 8, thử số từng dòng trên hình bài và trên hình khác dáng cùng đề, điểm chữ ↔ hình, tên đè nét; xuất anh/<id>.<ý>.png.
import fs from 'node:fs'
import { BAI, LOI_DUNG } from './bai.mjs'
import { thuCau, loi as LOI_DE } from '../k8-hk2-sach-bai-tap/cong-cu.mjs'
// Đề (cả câu chữ: trung điểm, vuông góc, song song…) thử trên hình P; trả các chỗ sai
const thuDe = (id, chu, P) => { const n = LOI_DE.length; try { thuCau(id, chu, P) } catch { /* máy không đọc được câu */ } return LOI_DE.splice(n) }
import { veY, d } from './may-lg.mjs'
import { thuLoiGiai } from '../k9-hk2-giai/thu-dong.mjs'
import { kiemSvg } from '../../../../scripts/anh/nhan_khong_de.mjs'
import { kiemKhuonBuoc } from '../../../../scripts/kho/kiem-khuon-buoc.mjs'
const DAY = new URL('./', import.meta.url)
export const gocY = (id, y, i = 0) => [() => BAI[id].hinh(y, i), '', BAI[id].huong]
export function docGiai(tram) {
  const ra = []; let o = null
  for (const l of fs.readFileSync(new URL(`giai/${tram}.md`, DAY), 'utf8').split(/\r?\n/)) {
    const m = l.match(/^=== (\S+)\.([a-h])\s*$/)
    if (m) { o = { id: m[1], y: m[2], dong: [], ghi: [] }; ra.push(o) } else if (!o || !l.trim()) continue
    else if (l.startsWith('> ')) o.ghi.push(l.slice(2)); else o.dong.push(l.trim())
  }
  return ra
}
const CAM = [[/to[ạa] độ|vect[ơo]/i, 'toạ độ, vectơ'], [/\\(sin|cos|tan|cot)(?![a-z])|lượng giác/i, 'lượng giác (lớp 9)'], [/đường tròn|nội tiếp|ngoại tiếp/i, 'đường tròn (lớp 9)'], [/hệ quả/i, 'hệ quả Thalès: viết tam giác đồng dạng'], [/hệ thức lượng/i, 'hệ thức lượng: chứng minh qua tam giác đồng dạng'], [/đường trung bình của hình thang/i, 'đường trung bình hình thang'],
  [/sổ tay|bổ đề|câu \d+/i, 'trỏ ra ngoài lời giải'], [/\\times/, 'dấu nhân phải là \\cdot'], [/\((giả thiết|chứng minh trên)\)/i, 'viết (gt) / (cmt)'], [/dễ thấy|dễ dàng|hiển nhiên/i, 'lời bỏ bước'], [/\\Rightarrow/, 'viết thành câu, không dùng mũi tên'], [/\\sim(?![a-z])/, 'đồng dạng viết \\backsim']]
const doDai = (l) => l.replace(/\\(dfrac|frac)\{([^}]*)\}\{([^}]*)\}/g, (_, a, b, c) => b.length > c.length ? b : c).replace(/\\(triangle|parallel|perp|cdot|backsim|le|ge|in)/g, '×').replace(/\\(widehat|text|mathrm)/g, '').replace(/\\circ|\\[,;]/g, '').replace(/[${}^\\]/g, '').length
export function kiemY(o, lg) {
  const b = BAI[o.id], loi = [], nhac = [], sach = o.dong.join('\n').replace(/\s*%k\s*$/gm, ''), kb = kiemKhuonBuoc(sach, { theoDoDai: true }); loi.push(...kb.loi); nhac.push(...kb.nhac)
  if (!/^Bước 1:/m.test(sach) && sach.split('\n').length > 14) nhac.push(`${sach.split('\n').length} dòng mà chưa chia Bước`)
  for (const [r, t] of CAM) if (r.test(sach)) loi.push('từ cấm: ' + t)
  if (!/^Vậy /.test(o.dong.at(-1) ?? '')) loi.push('dòng cuối phải là "Vậy …"')
  for (const l of sach.split('\n')) {
    if ((l.match(/\$/g) ?? []).length % 2) loi.push('lẻ dấu $: ' + l.slice(0, 40))
    const n = l.replace(/\$[^$]*\$/g, ' ')
    if (/[{}\\^=]|[∠△⊥∥°]|\/\//.test(n) || /(^|[\s(,])[A-Z][A-Z']*(?=[\s,.;)])/.test(n)) loi.push('chữ ngoài công thức: ' + l.slice(0, 60))
    if (/[À-ỹ]/.test((l.match(/\$[^$]*\$/g) ?? []).join(' ').replace(/\\text\{[^}]*\}/g, ''))) loi.push('chữ Việt trong công thức: ' + l.slice(0, 50))
    if (/\\frac|\*\*|^- /.test(l)) loi.push('dùng \\dfrac, không in đậm, không gạch đầu dòng: ' + l.slice(0, 40))
    if (doDai(l) > 78) nhac.push(`dòng dài ${doDai(l)}: ${l.slice(0, 50)}`)
  }
  for (const m of sach.matchAll(/Do đó \$\\triangle [^$]*=\s*\\triangle[^$]*\$(?! \((c\.c\.c|c\.g\.c|g\.c\.g|ch - gn|ch - cgv|cgv - cgv|cgv - gn)\))/g)) loi.push('thiếu tên trường hợp bằng nhau: ' + m[0].slice(0, 60))
  let hinh = null, so = null
  if (!lg) loi.push('thiếu hình lời giải')
  else try {
    hinh = veY(gocY(o.id, o.y), lg); nhac.push(...hinh.soi); const dv = kiemSvg(hinh.svg); if (dv.length) nhac.push('tên đè nét ' + JSON.stringify(dv).slice(0, 110))
    const ten = new Set((sach.match(/\$[^$]*\$/g) ?? []).flatMap((t) => t.replace(/\\(?:text|mathrm)\{[^}]*\}|\\[a-zA-Z]+|S_/g, ' ').match(/[A-Z]/g) ?? []))
    const thieu = [...ten].filter((c) => !hinh.diem.includes(c)); if (thieu.length) loi.push('lời giải nhắc mà hình không có: ' + thieu)
    for (const m of lg[0].matchAll(/(?:^| )[!~]?[1-5]:(\S+)/g)) for (const g of m[1].split(',')) { const [u, v] = [...g].map((c) => hinh.P[c]); if (!u || !v || g.length !== 2) continue; for (const c of hinh.diem) if (!g.includes(c) && hinh.P[c] && Math.abs(d(u, hinh.P[c]) + d(v, hinh.P[c]) - d(u, v)) < 1e-7) nhac.push(`vạch bằng nhau trên ${g} mà có ${c} nằm trong`) }
    if (!hinh.coDo && !/(^| )[xh]:/.test(lg[0])) nhac.push('hình không có nét đỏ, không tô nền')
    so = { dat: 0, bo: [], khac: 0 }
    b.bo(o.y).forEach((_, i) => {
      const P = i ? { ...b.hinh(o.y, i), ...(lg[1]?.(b.hinh(o.y, i)) ?? {}) } : hinh.P, chiMot = /\d\s*(?:\\text\{ )?\(?cm/.test(sach)
      const r = thuLoiGiai(o.dong.filter((l) => !i || !chiMot || !/cm/.test(l)).join('\n'), P), kl = thuLoiGiai([b.dan, ...b.y.slice(0, 'abcdefgh'.indexOf(o.y) + 1)].join('\n'), P)
      const deCau = thuDe(o.id, b.dan, P).concat(thuDe(o.id + '.' + o.y, b.y['abcdefgh'.indexOf(o.y)], P))
      if (!i) { loi.push(...deCau.map((x) => 'HÌNH SAI ĐỀ ' + x)); so.dat = r.dat; so.bo = r.bq; loi.push(...kl.sai.map((x) => 'ĐỀ SAI TRÊN HÌNH ' + x), ...r.sai.map((x) => 'SỐ SAI ' + x)) }
      else if (kl.sai.length || deCau.length) nhac.push(`hình khác ${i} không hợp đề: ${(kl.sai[0] ?? deCau[0]).slice(0, 80)}`)
      else { so.khac++; if (r.sai.length) loi.push(`SAI TRÊN HÌNH KHÁC DÁNG (${b.bo(o.y)[i].join('/')}) ${r.sai[0]}`) }
    })
  } catch (e) { loi.push('hình: ' + e.message) }
  return { loi, nhac, hinh, so }
}
// Vẽ ảnh bằng canvas trong một trang. ds: [{ m, g: svg }] → { hinh: [Buffer], bang: [Buffer] }
export async function xuatAnh(ds) {
  const { default: puppeteer } = await import('puppeteer-core'), br = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--disable-gpu'] })
  try {
    const t = await br.newPage(), svg = ds.map(({ m, g }) => { const [, w, h] = g.match(/viewBox="0 0\.?0* (\S+) ([\d.]+)"/); return { m, g: g.replace(/width="\d+"/, `width="${+w * 2}" height="${+h * 2}"`), w: Math.ceil(+w), h: Math.ceil(+h) } }), hinh = [], bang = []
    for (let a = 0; a < svg.length; a += 12) {
      const ra = await t.evaluate(async (ds) => {
        const anh = async (g) => { const i = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(g); await i.decode(); return i }
        const toan = (w, h, ve) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); ve(x); return c.toDataURL('image/png').split(',')[1] }
        const im = [], hinh = []; for (const o of ds) { const i = await anh(o.g); im.push(i); hinh.push(toan(o.w * 2, o.h * 2, (x) => x.drawImage(i, 0, 0, o.w * 2, o.h * 2))) }
        return { hinh, bang: toan(1600, Math.ceil(ds.length / 4) * 400, (x) => { x.fillStyle = '#000'; x.font = 'bold 16px sans-serif'; ds.forEach((o, j) => { const cx = (j % 4) * 400, cy = Math.floor(j / 4) * 400, r = Math.min(388 / o.w, 370 / o.h); x.fillText(o.m, cx + 6, cy + 18); x.drawImage(im[j], cx + 6, cy + 24, o.w * r, o.h * r) }) }) }
      }, svg.slice(a, a + 12))
      hinh.push(...ra.hinh.map((b) => Buffer.from(b, 'base64'))); bang.push(Buffer.from(ra.bang, 'base64'))
    }
    return { hinh, bang }
  } finally { await br.close() }
}
const tv = process.argv.slice(2), lay = (c) => { const i = tv.indexOf(c); return i < 0 ? null : tv.splice(i, 2)[1] }
if (process.argv[1]?.replace(/\\/g, '/').endsWith('k8-hk2-giai/kiem.mjs')) {
  const bang = lay('--bang'), chi = lay('--chi')?.split(','), ky = tv.includes('--ky'), H = []; let nL = 0, T = [0, 0, 0]
  for (const tram of tv.filter((x) => !x.startsWith('--'))) {
    for (const x of LOI_DUNG) console.log((x.startsWith(tram + '.') ? '❌ dung/' : '·  (trạm khác) dung/') + x)
    const G = docGiai(tram).filter((o) => !chi || chi.includes(o.id)), { LG } = await import(new URL(`hinh/${tram}.mjs`, DAY)), co = new Set(G.map((o) => o.id + '.' + o.y))
    for (const id of new Set(G.map((o) => o.id))) if (BAI[id]) { const t = BAI[id].y.map((_, i) => id + '.' + 'abcdefgh'[i]).filter((v) => !co.has(v)); if (t.length) console.log('❌ thiếu ý', t.join(' ')) }
    for (const k of Object.keys(LG)) if (!co.has(k) && (!chi || chi.includes(k.split('.')[0]))) console.log('❌ hình không có lời giải', k)
    if (tram !== 'mau' && !chi) for (const m of fs.readFileSync(new URL(`de/${tram}.md`, DAY), 'utf8').matchAll(/^## (\S+)/gm)) if (!G.some((o) => o.id === m[1])) console.log('⏳ chưa làm', m[1])
    for (const o of G) { const m = o.id + '.' + o.y; if (!BAI[o.id]) { console.log(`❌ ${m}: chưa có hình bài trong dung/${tram}.mjs`); nL++; continue } const r = kiemY(o, LG[m]); if (r.hinh) H.push({ m, g: r.hinh.svg }); if (r.so) { T[0] += r.so.dat; T[1] += r.so.bo.length; T[2] += r.so.khac } if (r.loi.length) nL++
      for (const x of r.loi) console.log(`❌ ${m}: ${x}`); for (const x of r.nhac) console.log(`·  ${m}: ${x}`); if (ky && r.so) for (const x of r.so.bo) console.log(`   ${m} không thử được ${x}`) }
  }
  if (H.length) { const A = await xuatAnh(H); fs.mkdirSync(new URL('anh/', DAY), { recursive: true }); A.hinh.forEach((b, i) => fs.writeFileSync(new URL(`anh/${H[i].m}.png`, DAY), b)); if (bang) { fs.mkdirSync(bang, { recursive: true }); A.bang.forEach((b, i) => fs.writeFileSync(`${bang}/bang-${i + 1}.png`, b)) } }
  console.log(`${H.length} hình · ${nL} ý còn lỗi · thử số: ${T[0]} khẳng định đúng, ${T[1]} chỗ máy không hiểu · thử thêm ${T[2]} lượt hình khác dáng`)
}
