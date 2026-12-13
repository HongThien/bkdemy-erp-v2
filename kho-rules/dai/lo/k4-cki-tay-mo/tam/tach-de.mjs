// Tách PDF gốc (10 đề, 19 trang scan) thành goc.pdf từng đề + de.boc.json (sha256 của goc.pdf đề con). Không đụng DB.
//   node kho-rules/dai/lo/k4-cki-tay-mo/tam/tach-de.mjs <K>   (K = thư mục làm việc lô, có _goc/jpg/p-NNN-*.jpg từ pdfimages -j -p)
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { jsPDF } from 'jspdf'
const K = process.argv[2]
const spec = [['01', 1, 2], ['02', 3, 4], ['03', 5, 6], ['04', 7, 8], ['05', 9, 10], ['06', 11, 12], ['07', 13, 14], ['08', 15, 16], ['10', 18, 19]]
const src = path.join(K, '_goc', 'jpg')
const ds = fs.readdirSync(src)
for (const [n, a, b] of spec) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true })
  for (let p = a; p <= b; p++) {
    const f = ds.find((x) => x === `p-${String(p).padStart(2, "0")}.jpg`)
    if (p > a) doc.addPage('a4')
    doc.addImage(fs.readFileSync(path.join(src, f)), 'JPEG', 0, 0, 210, 297)
  }
  const out = path.join(K, `TM-CK1-D${n}`, 'goc.pdf')
  const buf = Buffer.from(doc.output('arraybuffer'))
  fs.writeFileSync(out, buf)
  const h = crypto.createHash('sha256').update(buf).digest('hex')
  fs.writeFileSync(path.join(K, `TM-CK1-D${n}`, 'de.boc.json'),
    JSON.stringify({ file: `Đề-cương-cuối-HK-I-K4-TH-Tây-Mỗ.pdf — Đề số ${+n} (trang ${a}–${b})`, sha256: h }, null, 1))
  console.log(n, Math.round(buf.length / 1024), 'KB', h.slice(0, 12))
}
