// chuan-bi.mjs — dựng thư mục làm việc (goc.pdf · goc.txt · trang/ 130 dpi · img/ · de.boc.json) cho các đề HK2 chưa gõ. Không DB, không AI.
//   node kho-rules/dai/lo/dot-1219-hk2/chuan-bi.mjs <con-lai.json>   ⇒ ds-go.json
import fs from 'node:fs'; import { execFile } from 'node:child_process'; import { createHash } from 'node:crypto'; import { promisify } from 'node:util'
const run = promisify(execFile), KV = 'C:/Users/Admin/bk-kho-lam-viec/de-thi/', b = JSON.parse(fs.readFileSync('kho-rules/dai/lo/toanmath/batch.json', 'utf8'))
const C = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')).filter((r) => r.pdf && r.k !== '7')
const ds = C.map((r) => { const bai = b.find((x) => x.ma === r.b).bai, ma = r.ma ?? `${r.b}-${String(bai.findIndex((x) => x.ten_bai === r.ten) + 1).padStart(2, '0')}`
  return { ma, k: r.k, fo: r.fo, ten: r.ten, trang: r.trang, coChu: r.chu / r.trang > 400, pdf: r.pdf, L: `${KV}toanmath/${r.b}/${ma}` } })
let i = 0
await Promise.all(Array.from({ length: 6 }, async () => { while (i < ds.length) { const d = ds[i++]
  for (const s of ['trang', 'img', 'tam']) fs.mkdirSync(`${d.L}/${s}`, { recursive: true })
  if (!fs.existsSync(d.L + '/goc.pdf')) fs.copyFileSync(d.pdf, d.L + '/goc.pdf')
  if (!fs.existsSync(d.L + '/de.boc.json')) fs.writeFileSync(d.L + '/de.boc.json', JSON.stringify({ file: `toanmath ${d.fo}/${d.ten}.pdf`, sha256: createHash('sha256').update(fs.readFileSync(d.L + '/goc.pdf')).digest('hex'), ten: d.ma, khoi: d.k }, null, 1))
  if (d.coChu) await run('pdftotext', ['-enc', 'UTF-8', '-layout', d.L + '/goc.pdf', d.L + '/goc.txt'])
  if (!fs.readdirSync(d.L + '/trang').length && d.trang < 60) await run('pdftoppm', ['-r', '130', '-png', d.L + '/goc.pdf', d.L + '/trang/p'])
} }))
fs.writeFileSync('kho-rules/dai/lo/dot-1219-hk2/ds-go.json', '[\n' + ds.map((d) => JSON.stringify(d)).join(',\n') + '\n]\n'); console.log(ds.length, ds.filter((d) => d.coChu).length, 'có chữ')
