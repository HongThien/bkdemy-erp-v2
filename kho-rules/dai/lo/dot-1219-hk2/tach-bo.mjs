// tach-bo.mjs — tách một PDF chứa nhiều đề thành từng đề (mỗi đề một thư mục làm việc, sha riêng = sha256(<sha tệp gốc>:<mã>)). Ra ds-tach.json. Không DB.
import fs from 'node:fs'; import { execFileSync as x } from 'node:child_process'; import { createHash } from 'node:crypto'
const KV = 'C:/Users/Admin/bk-kho-lam-viec/de-thi/toanmath/', D = 'kho-rules/dai/lo/dot-1219-hk2/', ds = JSON.parse(fs.readFileSync(D + 'ds-go.json', 'utf8'))
const ra = []
const tach = (goc, ma, trang) => { const v = ds.find((y) => y.ma === goc), L = v.L.replace(goc, '') .replace(/\/$/, '') + '/' + ma, bg = JSON.parse(fs.readFileSync(v.L + '/de.boc.json', 'utf8'))
  for (const s of ['trang', 'img', 'tam']) fs.mkdirSync(`${L}/${s}`, { recursive: true })
  for (const t of trang) x('pdfseparate', ['-f', String(t), '-l', String(t), v.L + '/goc.pdf', `${L}/tam/t%03d.pdf`])
  x('pdfunite', [...trang.map((t) => `${L}/tam/t${String(t).padStart(3, '0')}.pdf`), L + '/tam/goc-nang.pdf'])
  x('pdftocairo', ['-pdf', L + '/tam/goc-nang.pdf', L + '/goc.pdf']) // trang tách ra kéo theo MỌI ảnh của bộ (5,7 MB / trang) ⇒ dựng lại chỉ giữ ảnh của trang
  fs.writeFileSync(L + '/de.boc.json', JSON.stringify({ file: `${bg.file} (trang ${trang[0]}–${trang.at(-1)}, đề ${ma})`, sha256: createHash('sha256').update(`${bg.sha256}:${ma}`).digest('hex'), ten: ma, khoi: '9' }, null, 1))
  x('pdftotext', ['-enc', 'UTF-8', '-layout', L + '/goc.pdf', L + '/goc.txt'])
  ra.push({ ma, k: '9', ten: `${v.ten} — ${ma}`, trang: trang.length, coChu: v.coChu, L }); return L }
const day = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i)
const DE = [1, 3, 5, 7, 9, 12, 14, 16, 18, 20, 22, 24, 27, 29, 31, 33, 35, 37, 39], HD = [39, 44, 49, 54, 58, 62, 67, 72, 79, 85, 89, 95, 100, 104, 112, 116, 123, 127, 132]
for (let i = 0; i < 18; i++) { const n = DE[i + 1] - DE[i], L = tach('B111-01', `B111-01-${String(i + 1).padStart(2, '0')}`, [...day(DE[i], DE[i + 1] - 1), ...day(HD[i], HD[i + 1] - 1)])
  x('pdftoppm', ['-r', '130', '-l', String(n), '-png', L + '/goc.pdf', L + '/trang/p']); ra.at(-1).trangDe = n }
{ const v = ds.find((y) => y.ma === 'B003-11'), L = tach('B003-11', 'B003-11b', day(1, v.trang)); for (const f of fs.readdirSync(v.L + '/img')) if (f.startsWith('B003-11b')) fs.copyFileSync(`${v.L}/img/${f}`, `${L}/img/${f}`) }
fs.writeFileSync(D + 'ds-tach.json', '[\n' + ra.map((r) => JSON.stringify(r)).join(',\n') + '\n]\n'); console.log(ra.length, ra.map((r) => r.trang + '/' + (r.trangDe ?? '-')).join(' '))
