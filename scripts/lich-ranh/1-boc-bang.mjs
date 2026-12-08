// Bóc bảng "Bổ trợ ôn thi CK1" (CSV) thành khung rảnh hằng tuần: mỗi em × thứ → các khung giờ (gộp khung chạm / chồng nhau).
// Chạy: node lr_boc.mjs <csv> <out.json>
import fs from 'node:fs'
const [, , src, out] = process.argv
const txt = fs.readFileSync(src, 'utf8').replace(/^﻿/, '')

// CSV có ô nhiều dòng trong ngoặc kép
function docCsv(s) {
  const rows = []; let row = [], o = '', q = false
  for (let i = 0; i < s.length; i++) {
    const c = s[i]
    if (q) { if (c === '"') { if (s[i + 1] === '"') { o += '"'; i++ } else q = false } else o += c }
    else if (c === '"') q = true
    else if (c === ',') { row.push(o); o = '' }
    else if (c === '\n') { row.push(o); rows.push(row); row = []; o = '' }
    else if (c !== '\r') o += c
  }
  if (o !== '' || row.length) { row.push(o); rows.push(row) }
  return rows
}
const rows = docCsv(txt)
const dau = rows[0].map((x) => x.trim())
const COT = { 'Thứ 2': 2, 'Thứ 3': 3, 'Thứ 4': 4, 'Thứ 5': 5, 'Thứ 6': 6, 'Thứ 7': 7, 'Chủ Nhật': 8 }
const iLop = dau.indexOf('Lớp'), iHs = dau.indexOf('Học Sinh'), iNote = dau.indexOf('Note')
const pad = (n) => String(n).padStart(2, '0')
const RE = /(\d{1,2})[ \t]*h(\d{2})?[ \t]*-[ \t]*(\d{1,2})[ \t]*h(\d{2})?/g
// "full sáng / full chiều": lấy khung HẸP (ít nhãn "chắc" sai hơn khung rộng)
const CA_BUOI = { 'full sáng': ['08:00', '12:00'], 'full chiều': ['13:30', '17:30'] }

const ds = [], la = []
for (let r = 1; r < rows.length; r++) {
  const d = rows[r]; const lop = (d[iLop] ?? '').trim(); const ten = (d[iHs] ?? '').trim().replace(/^\d+\.\s*/, '')
  if (!lop || !ten) continue
  const note = (d[iNote] ?? '').trim()
  const em = { dong: r + 1, lop, ten, note, khung: [] }
  for (const [tenCot, thu] of Object.entries(COT)) {
    const o = (d[dau.indexOf(tenCot)] ?? '').trim()
    if (!o) continue
    // "Huỷ ca Thứ 2" ở cột Note ⇒ bỏ khung thứ Hai của em đó
    if (/hu[ỷy]\s*ca\s*th[ứu]\s*2/i.test(note) && thu === 2) { la.push({ dong: r + 1, lop, ten, thu, o, vi: 'Note ghi "Huỷ ca Thứ 2" — bỏ khung thứ Hai' }); continue }
    const ks = []; let m; RE.lastIndex = 0
    while ((m = RE.exec(o))) ks.push([`${pad(m[1])}:${m[2] ?? '00'}`, `${pad(m[3])}:${m[4] ?? '00'}`])
    const full = CA_BUOI[o.toLowerCase()]
    if (full) ks.push(full)
    const con = o.replace(RE, '').replace(/[\s:,;]|và/g, '')
    if (!ks.length) { la.push({ dong: r + 1, lop, ten, thu, o, vi: 'không phải khung giờ — không ghi' }); continue }
    const duoi = full ? o : con // phần chữ còn lại (vd "OT")
    for (const [a, b] of ks) {
      if (b <= a) { la.push({ dong: r + 1, lop, ten, thu, o, vi: 'giờ kết thúc không sau giờ bắt đầu' }); continue }
      em.khung.push({ thu, tu: a, den: b, chu: duoi && !full ? duoi : (full ? o : '') })
    }
  }
  // gộp khung chạm / chồng nhau trong cùng một thứ (nhãn "chắc" cần MỘT dòng phủ trọn ca)
  em.khung.sort((x, y) => x.thu - y.thu || x.tu.localeCompare(y.tu))
  const gop = []
  for (const k of em.khung) {
    const c = gop[gop.length - 1]
    if (c && c.thu === k.thu && k.tu <= c.den) { if (k.den > c.den) c.den = k.den; if (k.chu && !c.chu.includes(k.chu)) c.chu = [c.chu, k.chu].filter(Boolean).join(' ') }
    else gop.push({ ...k })
  }
  em.khung = gop
  ds.push(em)
}
fs.writeFileSync(out, JSON.stringify({ ds, la }, null, 1))
const co = ds.filter((e) => e.khung.length)
console.log(`dòng em: ${ds.length} · em có khung: ${co.length} · khung: ${co.reduce((s, e) => s + e.khung.length, 0)} · lớp: ${new Set(ds.map((e) => e.lop)).size}`)
console.log('— ô không ghi / xử riêng:'); for (const x of la) console.log(`  dòng ${x.dong} ${x.lop} ${x.ten} · thứ ${x.thu}: "${x.o.replace(/\n/g, ' / ')}" → ${x.vi}`)
console.log('— khung có chữ kèm:'); for (const e of co) for (const k of e.khung) if (k.chu) console.log(`  ${e.lop} ${e.ten} · thứ ${k.thu} ${k.tu}–${k.den} [${k.chu}]`)
const dai = {}; for (const e of co) for (const k of e.khung) { const p = `${k.tu}–${k.den}`; dai[p] = (dai[p] ?? 0) + 1 }
console.log('— các khung giờ:', Object.entries(dai).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}×${v}`).join(' · '))
