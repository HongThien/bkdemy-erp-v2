// Tách a.md (quyển trực tâm) thành bài–ý cho ERP: lời dẫn + từng ý, bỏ 16 bài ERP đã có. KHÔNG giải (Thùy 19/12: giải sau khi duyệt sổ tay).
//   node kho-rules/hinh/lo/k9-hk2-vao-kho/tach.mjs   → bai.json [{ id, nguon, nhom, chuyen, loi_dan, y: [{ nhan, hoi, muc }] }]
import fs from 'node:fs'
const DAY = new URL('./', import.meta.url)
export const CO_ERP = { g25: 'HHB001874', g34: 'HHB001883', g52: 'HHB001902', g15: 'HHB001907', g29: 'HHB001871', g40: 'HHB001915', g65: 'HHB001890', g4: 'HHB001904', g31: 'HHB001893', g27: 'HHB001891', g2: 'HHB001869', g21: 'HHB001909', g43: 'HHB001885', g17: 'HHB001895', d021293: 'HHC021293',
  k102: 'HHB001908' }   // k102: ý b, c y hệt bản ERP, ý a chỉ khác một câu dễ
// điểm do ý a "xác định" mà ý sau dùng ⇒ ghi vào da_biet của ý sau (máy chỉ tự chuyển câu Gọi / Kẻ / cắt …)
const DA_BIET = { b22c: String.raw`Biết $I$ là tâm đường tròn ngoại tiếp tứ giác $BKHN$ (ý a).`, k41c: String.raw`Biết $I$ là tâm đường tròn ngoại tiếp tứ giác $AFHE$ (ý a).` }
const ra = []; let nhom = '', chuyen = false, b = null
for (const l of fs.readFileSync(new URL('../k9-hk2-quyen-bai-tap/a.md', DAY), 'utf8').split(/\r?\n/)) {
  let m
  if ((m = l.match(/^## (A\d)/))) { nhom = m[1]; chuyen = false; b = null } else if (l.startsWith('+++')) { chuyen = true; b = null }
  else if ((m = l.match(/^=== (\S+) \| (.+)$/))) { b = { id: m[1], nguon: m[2].trim(), nhom, chuyen, loi_dan: '', y: [] }; ra.push(b) }
  else if (!b || !l.trim()) continue
  else if ((m = l.match(/^([a-d])\) (.+?)(?: \{([^}]*)\})?$/))) b.y.push({ nhan: m[1], hoi: m[2].trim(), muc: m[3] ?? null, ...(DA_BIET[b.id + m[1]] && { da_biet: DA_BIET[b.id + m[1]] }) })
  else if (b.y.length) throw new Error(`${b.id}: dòng lạ sau ý: ${l}`)
  else b.loi_dan += (b.loi_dan ? '\n' : '') + l.trim()
}
const moi = ra.filter((x) => !CO_ERP[x.id])
for (const x of moi) {
  const loi = []
  if (!x.loi_dan || /Chứng minh|Tính |Tìm /.test(x.loi_dan)) loi.push('lời dẫn lẫn câu hỏi')
  if (x.y.map((v) => v.nhan).join('') !== 'abcd'.slice(0, x.y.length) || x.y.length < 2) loi.push('nhãn ý')
  for (const t of [x.loi_dan, ...x.y.map((v) => v.hoi)]) {
    if ((t.match(/\$/g) || []).length % 2) loi.push('lẻ dấu $')
    if (/[{}]/.test(t.replace(/\$[^$]*\$/g, '')) || /\b[A-Z]{2,}\b/.test(t.replace(/\$[^$]*\$/g, ''))) loi.push('chữ ngoài công thức: ' + t.slice(0, 60))
    if (!/\.$/.test(t)) loi.push('thiếu dấu chấm cuối')
  }
  if (!fs.existsSync(new URL(`anh/${x.id}.png`, DAY))) loi.push('thiếu hình')
  if (loi.length) { console.log('⚠', x.id, loi.join(' · ')); process.exitCode = 1 }
}
fs.writeFileSync(new URL('bai.json', DAY), JSON.stringify(moi, null, 1))
console.log(`${ra.length} bài trong quyển, ${moi.length} bài mới, ${moi.reduce((s, x) => s + x.y.length, 0)} ý`)
