// Gộp bài thô của các trạm (tho/*.md) + đề giữa kì 2 đã có trong ERP (erp.json) ⇒ bai.json. Không đọc / ghi DB.
//   node kho-rules/hinh/lo/k8-hk2-nguon/gop.mjs
import fs from 'node:fs'
import katex from 'katex'
const R = 'kho-rules/hinh/lo/k8-hk2-nguon/', ten = JSON.parse(fs.readFileSync(R + 'ten.json', 'utf8')), B = [], loi = [], dem = {}
for (const f of fs.readdirSync(R + 'tho').filter((f) => f.endsWith('.md')).sort()) {
  const s = fs.readFileSync(R + 'tho/' + f, 'utf8').normalize('NFC').replace(/\r/g, '').replace(/(^|\n)## TONG[^]*?(?=\n### |$)/g, '')
  for (const k of s.split(/\n(?=### )/).filter((x) => /^\s*### /.test(x))) {
    const L = k.trim().split('\n'), [ma, trang, vt] = L[0].replace('### ', '').split('|').map((x) => x.trim()), b = { ma, trang, vt, tram: f.slice(0, -3), de: '', gt: '', y: [], ghi: '' }
    let cuoi = null
    for (const l0 of L.slice(1)) { const l = l0.trim(); if (!l || /^```|^---/.test(l)) continue
      if (/^DE:/.test(l)) { b.de = l.slice(3).trim(); cuoi = null } else if (/^GT:/.test(l)) { b.gt = l.slice(3).trim(); cuoi = 'gt' } else if (/^GHI:/.test(l)) { b.ghi = l.slice(4).trim(); cuoi = 'ghi' }
      else if (/^([a-h]|\d)\d?\)/.test(l)) { b.y.push(l); cuoi = 'y' } else if (cuoi === 'y') b.y[b.y.length - 1] += ' ' + l; else if (cuoi) b[cuoi] += ' ' + l; else loi.push(`${f} ${ma}: dòng lạ "${l.slice(0, 60)}"`) }
    const t = ten[ma]; b.ten = t ? (t.nhieu_de ? `${b.de || '(thiếu tên đề)'}` : t.ten + (b.de ? ` — ${b.de}` : '')) : b.de; b.loai = t?.loai ?? (/cuối kì 2/.test(b.de) ? 'ck2' : 'gk2')
    if (t?.nhieu_de && !b.de) loi.push(`${f} ${ma} ${vt}: thiếu DE`)
    dem[ma] = (dem[ma] ?? 0) + 1; b.id = ma[0] === 'w' ? ma : `${ma}-${dem[ma]}`
    if (b.gt && !b.y.length) b.y.push('a) (hỏi ngay trong giả thiết)')
    if (!b.gt && !b.y.length) loi.push(`${f} ${b.id}: trống`); if (!b.y.length) loi.push(`${f} ${b.id}: không có ý`)
    for (const x of [b.gt, ...b.y]) { if ((x.match(/\$/g) ?? []).length % 2) loi.push(`${b.id}: lẻ dấu $`); for (const m of x.matchAll(/\$([^$]+)\$/g)) try { katex.renderToString(m[1], { throwOnError: true, strict: false }) } catch (e) { loi.push(`${b.id}: ${e.message.slice(0, 80)}`) } }
    B.push(b) } }
for (const e of JSON.parse(fs.readFileSync(R + 'erp.json', 'utf8'))) B.push(e)
fs.writeFileSync(R + 'bai.json', JSON.stringify(B, null, 1))
const T = {}; for (const b of B) { T[b.loai] ??= { bai: 0, y: 0, de: new Set() }; T[b.loai].bai++; T[b.loai].y += b.y.length; T[b.loai].de.add(b.ten) }
for (const [k, v] of Object.entries(T)) console.log(k, v.de.size, 'đề ·', v.bai, 'bài ·', v.y, 'ý')
console.log('tổng', B.length, 'bài · [?]', B.filter((b) => JSON.stringify(b).includes('[?]')).length, '· nghi đề sai', B.filter((b) => /nghi/i.test(b.ghi)).length, '· lỗi', loi.length); loi.slice(0, 60).forEach((l) => console.log('  ✗', l))
