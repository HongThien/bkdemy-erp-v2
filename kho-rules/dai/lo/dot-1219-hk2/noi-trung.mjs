// noi-trung.mjs — chạy MỘT lần trước sua-kho.mjs: sửa đề in sai, gộp ý khi kho chỉ có bản chưa tách, và cho hai đề chép cùng bài dùng CÙNG chữ (ghi.mjs tự trỏ về một câu).
import fs from 'node:fs'
const D = 'kho-rules/dai/lo/dot-1219-hk2/', P = (m) => `${D}soan/${m}.soan.md`, doc = (m) => fs.readFileSync(P(m), 'utf8').replace(/\r/g, '')
const khoi = (t, nhan) => { const i = t.indexOf(`### ${nhan} |`); if (i < 0) throw new Error('không thấy ' + nhan); const r = t.slice(i + 4).search(/^#{2,3} /m); return [i, r < 0 ? t.length : i + 4 + r] }
const deCua = (b) => b.match(/\*\*Đề:\*\* ([\s\S]*?)(?=\n\*\*|\n\n|$)/)[1].trim()
// 1. đề in "kẻ từ E đến AB, AC" — E nằm trên AC nên phải là BC
for (const m of ['B003-04', 'B004-05']) { let t = doc(m); if (t.includes('đến $AB$, $BC$')) continue; const n = t.split('điểm $E$ đến $AB$, $AC$').length - 1; if (n !== 3) throw new Error(m + n)
  t = t.replaceAll('điểm $E$ đến $AB$, $AC$', 'điểm $E$ đến $AB$, $BC$').trimEnd() + '\nBài Hình: đề in "kẻ từ điểm E đến AB, AC" là lỗi in (E nằm trên AC; ý a, b, c đều cần K trên BC) ⇒ đã sửa thành BC.\n'; fs.writeFileSync(P(m), t) }
// 2. kho chỉ có bản cả bài trong một câu ⇒ gộp các ý của đề thành một câu trỏ về bản đó
for (const [m, goc, ma] of [['B111-19', 'Bài IV.2', 'HHC021288'], ['B112-03', 'Bài IV.2', 'HHC021288'], ['B114-04', 'Câu IV.2', 'HHC021291']]) { let t = doc(m); if (t.includes('co_san=' + ma)) continue
  const b = ['a', 'b', 'c'].map((x) => { const [i, j] = khoi(t, goc + x); return { i, j, s: t.slice(i, j) } }), de = b.map((x) => deCua(x.s).split('\n')), chung = de[0][0]
  const y = de.map((d, k) => 'abc'[k] + ') ' + d.slice(1).join(' ').replace(/^[a-c]\) /, '')).join('\n'), diem = b.reduce((s, x) => s + Number(x.s.match(/diem=([\d.]+)/)[1]), 0)
  t = t.slice(0, b[0].i) + `### ${goc} | kho=hinh_hoc | loai=tu_luan | diem=${diem} | co_san=${ma}\n**Đề:** ${chung}\n${y}\n\n` + t.slice(b[2].j); fs.writeFileSync(P(m), t) }
// 3. hai đề có cùng bài ⇒ cùng chữ
for (const [m, nhan, m2, nhan2] of [['B113-07', 'Bài 4.2b', 'B112-06', 'Câu IV.2b'], ['B113-07', 'Bài 4.2c', 'B112-06', 'Câu IV.2c'], ['B003-11b', 'Bài 4.2a', 'B004-03', 'Bài IV.2a'], ['B003-11b', 'Bài 4.2c', 'B004-03', 'Bài IV.2c'], ['B004-05', 'Câu IV.2b', 'B003-04', 'Bài IV.2b']]) {
  let t = doc(m); const t2 = doc(m2), [i, j] = khoi(t, nhan), [a, b] = khoi(t2, nhan2), cu = deCua(t.slice(i, j)), moi = deCua(t2.slice(a, b)); t = t.slice(0, i) + t.slice(i, j).replace(cu, () => moi) + t.slice(j); fs.writeFileSync(P(m), t) }
// 4. danh sách co_san: bỏ 2 ý kho mang số liệu khác (B113-14 b, c), B114-04 a đã gộp; thêm hai bài vừa sửa đề
let C = JSON.parse(fs.readFileSync(D + 'co-san.json', 'utf8')).filter((x) => !(x.ma === 'B113-14' && /[bc]$/.test(x.nhan)) && x.ma !== 'B114-04')
for (const [ma, g] of [['B003-04', 'Bài IV.2'], ['B004-05', 'Câu IV.2']]) for (const [y, h] of [['a', 'HHC020678'], ['c', 'HHC020680']]) if (!C.some((x) => x.ma === ma && x.nhan === g + y)) C.push({ ma, nhan: g + y, co_san: h, ghi: 'sau khi sửa lỗi in AC → BC' })
fs.writeFileSync(D + 'co-san.json', '[\n' + C.map((x) => JSON.stringify(x)).join(',\n') + '\n]\n'); console.log('co_san', C.length)
