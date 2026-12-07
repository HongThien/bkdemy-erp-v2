// SỔ PHÂN DẠNG — máy kiểm khuôn (không đụng DB).   node scripts/kho/so-phan-dang/kiem.mjs <khoi>
// Mỗi sổ <NCD>.md: đủ 4 mục A–D · mục B có ĐỦ mã dạng của _nguon, đúng thứ tự, không mã lạ · cờ ⚠ khớp nguồn ·
// vân tay đầu sổ = van-tay.json (lệch ⇒ bản đồ đã đổi, sổ cũ) · dung lượng so với nguồn.
import fs from 'node:fs'
import path from 'node:path'
const khoi = process.argv[2]
const goc = path.join('kho-rules', 'dai', 'so-phan-dang', 'k' + khoi)
const vt = JSON.parse(fs.readFileSync(path.join(goc, 'van-tay.json'), 'utf8'))
let loi = 0
for (const cd of Object.keys(vt)) {
  const fn = path.join(goc, '_nguon', cd + '.md'), fs_ = path.join(goc, cd + '.md')
  const nguon = fs.readFileSync(fn, 'utf8')
  const idN = [...nguon.matchAll(/^### (NDB\d+)/gm)].map((m) => m[1])
  const thieuN = new Set([...nguon.matchAll(/^### (NDB\d+)[^\n]*\n- ⚠/gm)].map((m) => m[1]))
  if (!fs.existsSync(fs_)) { console.log(`✗ ${cd}: CHƯA có sổ`); loi++; continue }
  const so = fs.readFileSync(fs_, 'utf8')
  const e = []
  for (const m of ['## A.', '## B.', '## C.', '## D.']) if (!so.includes(m)) e.push(`thiếu mục ${m}`)
  const b = so.split('## B.')[1]?.split('## C.')[0] ?? ''
  const idS = [...b.matchAll(/^- \*\*(NDB\d+)\*\*/gm)].map((m) => m[1])
  const thieu = idN.filter((x) => !idS.includes(x)), la = idS.filter((x) => !idN.includes(x))
  if (thieu.length) e.push(`mục B thiếu ${thieu.join(', ')}`)
  if (la.length) e.push(`mục B có mã lạ ${la.join(', ')}`)
  if (!thieu.length && !la.length && idS.join() !== idN.join()) e.push('mục B sai thứ tự bản đồ')
  if (new Set(idS).size !== idS.length) e.push('mục B trùng mã')
  // cờ ⚠ của dạng thiếu nội dung phải còn
  const khoiDang = Object.fromEntries(b.split(/^(?=- \*\*NDB)/m).map((k) => [k.match(/NDB\d+/)?.[0], k]))
  const matCo = [...thieuN].filter((x) => khoiDang[x] && !khoiDang[x].includes('⚠'))
  if (matCo.length) e.push(`mất cờ ⚠ ở ${matCo.join(', ')}`)
  const vtSo = so.match(/Vân tay bản đồ:\s*`?([0-9a-f]{12})/)?.[1]
  if (vtSo !== vt[cd]) e.push(`vân tay ${vtSo ?? '—'} ≠ bản đồ ${vt[cd]} (sổ cũ hoặc ghi sai)`)
  const nC = (so.split('## C.')[1]?.split('## D.')[0].match(/^\| *\d+/gm) ?? []).length
  const nD = Math.max(0, (so.split('## D.')[1]?.match(/^\|/gm) ?? []).length - 2)
  const kb = (x) => (Buffer.byteLength(x) / 1024).toFixed(1)
  console.log(`${e.length ? '✗' : '✔'} ${cd}: ${idS.length}/${idN.length} dạng · sổ ${kb(so)} KB / nguồn ${kb(nguon)} KB (${Math.round(100 * Buffer.byteLength(so) / Buffer.byteLength(nguon))}%) · C ${nC} · D ${nD}${e.length ? '\n    ' + e.join('\n    ') : ''}`)
  loi += e.length
}
process.exit(loi ? 1 : 0)
