// Đếm các ý hỏi kèm trong câu thuộc dạng NDB03848 (rút gọn rồi hỏi tiếp), để cân nhắc tách dạng.
import { readFileSync, readdirSync } from 'node:fs'
const U = (f) => new URL(f, import.meta.url), J = (f) => JSON.parse(readFileSync(U(f), 'utf8')), C = new Map(J('goc/lo-01.json').map((c) => [c.ma_cau, c])), R = {}, Y = {}; let n = 0
for (const f of readdirSync(U('NCD00280/')).filter((x) => /out/.test(x))) for (const r of J('NCD00280/' + f)) if (r.dang_bai_id === 'NDB03848') {
  n++; const d = C.get(r.ma_cau).de, t = []
  if (/tìm[^\n]{0,60}(để|biết)[^\n]{0,40}=/i.test(d)) t.push('tìm x khi biết giá trị')
  if (/nguyên/i.test(d)) t.push('giá trị nguyên'); if (/nhỏ nhất|lớn nhất|GTNN|GTLN/i.test(d)) t.push('lớn nhất, nhỏ nhất')
  if (/[<>]|\\[lg]eq?\b|so sánh|luôn (âm|dương)/i.test(d)) t.push('so sánh, dấu'); if (/tính giá trị|tính \$?[A-Z]/i.test(d)) t.push('tính giá trị')
  for (const x of t) Y[x] = (Y[x] ?? 0) + 1; const k = t.length ? (t.length > 1 ? 'nhiều ý kèm' : '1 ý kèm') : 'chỉ rút gọn'; R[k] = (R[k] ?? 0) + 1
}
console.log(n, R, Y)
