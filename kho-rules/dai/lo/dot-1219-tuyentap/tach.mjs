// tach.mjs — từ ds-de-k7.json + ds-de-k8.json (trạm lập, đã soát) cắt mỗi đề GIỮ thành thư mục làm việc riêng (goc.pdf chỉ gồm trang đề · trang/ 130 dpi · goc.txt · img/) và ra ds-go.json. Chạy lại an toàn. Không DB.
import fs from 'node:fs'; import { execFileSync as x } from 'node:child_process'; import { createHash } from 'node:crypto'
const T = 'kho-rules/dai/lo/dot-1219-tuyentap/', LV = 'C:/Users/Admin/bk-kho-lam-viec/de-thi/tailieumontoan/de/'
const Y = { stdio: ['ignore', 'ignore', 'ignore'] }
const F = {}; for (const y of JSON.parse(fs.readFileSync(T + 'bang.json', 'utf8'))) F[y.ng] = y.f
const sha = {}, ra = []
for (const f of ['ds-de-k7.json', 'ds-de-k8.json'].filter((f) => fs.existsSync(T + f) && (!process.argv[2] || f.includes(process.argv[2])))) for (const d of JSON.parse(fs.readFileSync(T + f, 'utf8'))) {
  if (d.bo) continue
  const ng = d.ma.split('-')[0], pdf = F[ng], ma = 'T' + d.ma, L = LV + ma; sha[ng] ??= createHash('sha256').update(fs.readFileSync(pdf)).digest('hex')
  const khoa = d.trang.join('-') + (d.trang_them ? '+' + d.trang_them.join('+') : '')
  if (!fs.existsSync(L + '/khoa.txt') || fs.readFileSync(L + '/khoa.txt', 'utf8') !== khoa) {
    for (const s of ['trang', 'img']) fs.mkdirSync(`${L}/${s}`, { recursive: true })
    if (d.trang_them) { // có trang rời (tự luận dùng chung): ghép rồi dựng lại
      const tr = []; for (let i = d.trang[0]; i <= d.trang[1]; i++) tr.push(i); tr.push(...d.trang_them)
      const tep = tr.map((p, i) => { x('pdfseparate', ['-f', String(p), '-l', String(p), pdf, `${L}/t${i}.pdf`], Y); return `${L}/t${i}.pdf` })
      x('pdfunite', [...tep, L + '/ghep.pdf'], Y); x('pdftocairo', ['-pdf', L + '/ghep.pdf', L + '/goc.pdf'], Y); for (const t of [...tep, L + '/ghep.pdf']) fs.unlinkSync(t)
    } else x('pdftocairo', ['-pdf', '-f', String(d.trang[0]), '-l', String(d.trang[1]), pdf, L + '/goc.pdf'], Y)
    x('pdftotext', ['-enc', 'UTF-8', '-layout', L + '/goc.pdf', L + '/goc.txt'], Y); x('pdftoppm', ['-r', '130', '-png', L + '/goc.pdf', L + '/trang/p'], Y)
    fs.writeFileSync(L + '/de.boc.json', JSON.stringify({ file: `tailieumontoan ${ng} (trang ${khoa})`, sha256: createHash('sha256').update(`${sha[ng]}:${khoa}`).digest('hex'), ten: ma, khoi: d.k }, null, 1)); fs.writeFileSync(L + '/khoa.txt', khoa)
  }
  ra.push({ ma, k: d.k, ki: d.ki, truong: d.truong, nam: d.nam, de_so: d.de_so, bo_sach: d.bo_sach, so_cau: d.so_cau, trang: d.trang[1] - d.trang[0] + 1 + (d.trang_them?.length ?? 0), ghi: d.ghi ?? '', L })
}
fs.writeFileSync(T + 'ds-go.json', '[\n' + ra.map((r) => JSON.stringify(r)).join(',\n') + '\n]\n')
console.log('đề giữ', ra.length, 'trang', ra.reduce((s, r) => s + r.trang, 0), '· K7', ra.filter((r) => r.k === '7').length, '· K8', ra.filter((r) => r.k === '8').length, '· PDF nặng >10 MB:', ra.filter((r) => fs.statSync(r.L + '/goc.pdf').size > 1e7).map((r) => r.ma).join(' ') || 'không')
