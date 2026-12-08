// thay-cau-buoc.mjs — thay khối câu trong tệp khúc bằng khối đã chuyển sang KHUÔN BƯỚC (spec-giai-bai §A6b).
//   node kho-rules/dai/lo/toanmath/thay-cau-buoc.mjs <batch> <MA> [--ghi]
// Đọc mọi batch/<batch>/<MA>.buoc-*.md (khối bắt đầu bằng "### <nhãn> | …"), tìm khối cùng nhãn trong
// batch/<batch>/<MA>.k<N>.soan.md (từ dòng "### <nhãn> |" tới trước dòng "### " / "## " kế tiếp) rồi thay.
// Không --ghi ⇒ chỉ báo. Mỗi nhãn phải khớp ĐÚNG MỘT khối trong đúng một tệp khúc, nếu không thì dừng, không ghi gì.
// Ghép bằng slice (không String.replace — chuỗi LaTeX có "$`", "$&").
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const [batch, MA] = process.argv.slice(2)
const GHI = process.argv.includes('--ghi')
if (!batch || !MA) { console.error('dùng: thay-cau-buoc.mjs <batch> <MA> [--ghi]'); process.exit(2) }
const DIR = join(dirname(fileURLToPath(import.meta.url)), 'batch', batch)
const ds = readdirSync(DIR)
const buoc = ds.filter((f) => f.startsWith(MA + '.buoc-') && f.endsWith('.md') && !f.endsWith('.soat.md')).sort()
const khuc = ds.filter((f) => new RegExp('^' + MA + '\\.k\\d+\\.soan\\.md$').test(f))
const nhanCua = (d) => d.slice(4).split(' | ')[0].trim()

function khoi(lines) { // [{nhan, tu, den}] — den = chỉ số dòng đầu tiên KHÔNG thuộc khối
  const out = []
  for (let i = 0; i < lines.length; i++) {
    if (!lines[i].startsWith('### ')) continue
    let j = i + 1
    while (j < lines.length && !lines[j].startsWith('### ') && !lines[j].startsWith('## ')) j++
    out.push({ nhan: nhanCua(lines[i]), tu: i, den: j })
  }
  return out
}

const moi = new Map() // nhan → mảng dòng
for (const f of buoc) {
  const L = readFileSync(join(DIR, f), 'utf8').replace(/\r\n/g, '\n').split('\n')
  for (const k of khoi(L)) {
    if (moi.has(k.nhan)) { console.error(`❌ nhãn «${k.nhan}» có ở hai tệp buoc`); process.exit(3) }
    const dong = L.slice(k.tu, k.den)
    while (dong.length && dong[dong.length - 1].trim() === '') dong.pop()
    moi.set(k.nhan, { dong, f })
  }
}
const noi = new Map(khuc.map((f) => [f, readFileSync(join(DIR, f), 'utf8')]))
const viTri = new Map() // nhan → tệp khúc
for (const [f, txt] of noi) for (const k of khoi(txt.replace(/\r\n/g, '\n').split('\n'))) {
  if (!moi.has(k.nhan)) continue
  if (viTri.has(k.nhan)) { console.error(`❌ nhãn «${k.nhan}» có ở hai tệp khúc`); process.exit(3) }
  viTri.set(k.nhan, f)
}
const thieu = [...moi.keys()].filter((n) => !viTri.has(n))
if (thieu.length) { console.error('❌ không tìm thấy trong tệp khúc: ' + thieu.join(' · ')); process.exit(3) }

for (const f of khuc) {
  const crlf = noi.get(f).includes('\r\n')
  let L = noi.get(f).replace(/\r\n/g, '\n').split('\n')
  const can = khoi(L).filter((k) => moi.has(k.nhan)).reverse() // thay từ dưới lên để chỉ số không lệch
  if (!can.length) continue
  for (const k of can) {
    const giu = L.slice(k.tu, k.den)
    let trong = 0; while (trong < giu.length && giu[giu.length - 1 - trong].trim() === '') trong++
    L = [...L.slice(0, k.tu), ...moi.get(k.nhan).dong, ...Array(Math.max(trong, 1)).fill(''), ...L.slice(k.den)]
    console.log(`  ${f}: thay «${k.nhan}» (${k.den - k.tu} → ${moi.get(k.nhan).dong.length} dòng, từ ${moi.get(k.nhan).f})`)
  }
  if (GHI) writeFileSync(join(DIR, f), crlf ? L.join('\r\n') : L.join('\n'))
}
console.log(GHI ? `✔ đã ghi (${moi.size} câu)` : `(chạy khô — thêm --ghi để ghi; ${moi.size} câu)`)
