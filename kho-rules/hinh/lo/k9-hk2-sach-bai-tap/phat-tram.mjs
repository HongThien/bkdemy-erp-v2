// Chọn bài + phát đầu vào cho các trạm gõ đề, vẽ hình của SÁCH BÀI TẬP HÌNH 9 HK2 (mô hình B–F; mô hình A đã có ở ../k9-hk2-quyen-bai-tap/a.md). Chỉ đọc file.
// node kho-rules/hinh/lo/k9-hk2-sach-bai-tap/phat-tram.mjs → tho/p1…p7.txt (đề bóc thô) · cau/<mô hình>.txt (câu của sổ tay) · tho/p*-nhan.txt (bài đã có đề chuẩn, chỉ cần gắn câu)
import fs from 'node:fs'
import { DE } from '../k9-hk2-giai/goc.mjs'
const D = new URL('./', import.meta.url), J = (f) => JSON.parse(fs.readFileSync(new URL(f, D), 'utf8')), W = (f, s) => fs.writeFileSync(new URL(f, D), s)
const CHON = J('chon.json'), GOC = new Map(J('../k9-hk2-loc-trung/bai.json').map((b) => [b.id, { nguon: b.nguon.join(' ; '), de: b.gt + '\n' + b.y.join('\n') }]))
for (const b of J('../k9-hk2-nguon-them/bai.json')) GOC.set(b.id, { nguon: b.ten, de: b.de })
const PHAN = { p1: ['B1', 'B2', 'B3'], p2: ['B4', 'B5'], p3: ['B6', 'B7', 'C1'], p4: ['C2', 'C3', 'C4', 'C5', 'C6'], p5: ['D1'], p6: ['D2', 'D3', 'E1'], p7: ['E2', 'E3', 'F1', 'F2'] }
const ds = Object.entries(CHON), thay = new Set()
for (const [p, n] of Object.entries(PHAN)) {
  let s = ''; let k = 0
  for (const g of n) { const l = ds.filter(([, v]) => v.nhom === g); if (!l.length) continue; s += `\n##### ${g}\n`
    for (const [id, v] of l) { thay.add(id); k++; s += `\n[${id}|${g}] {${GOC.get(id).nguon.slice(0, 420)}}\n${GOC.get(id).de}\n` } }
  W(`tho/${p}.txt`, s)
  const cu = [...DE.values()].filter((b) => n.includes(b.nhom)); W(`tho/${p}-nhan.txt`, cu.map((b) => `=== ${b.id} | ${b.nhom}\n${b.loi_dan}\n${b.y.map((y) => `${y.nhan}) ${y.da_biet ? '[' + y.da_biet + '] ' : ''}${y.hoi}`).join('\n')}\n`).join('\n'))
  console.log(p, n.join(' '), '· bài mới', k, '· bài gắn câu', cu.length)
}
for (const [id] of ds) if (!thay.has(id)) throw new Error('rơi ' + id)
// câu của sổ tay
const ST = '../k9-hk2-so-tay/', ra = {}
for (const f of ['a1', 'a2', 'a7', 'b1', 'b2', 'b7', 'c', 'c6', 'd', 'd3', 'ef']) { let bt = '', k = 0
  for (const x of fs.readFileSync(new URL(ST + f + '.md', D), 'utf8').replace(/\r/g, '').split(/\n[ \t]*\n/).map((x) => x.trim())) {
    const h = x.match(/^### [\d.]+ Bài toán ([A-F]\d) — (.*)/); if (h) { bt = h[1]; k = 0; ra[bt[0]] = (ra[bt[0]] ?? '') + `\n## ${bt} ${h[2]}\n`; continue }
    if (/^##TC Đề bài/.test(x)) ra[bt[0]] += 'ĐỀ: ' + x.split('\n').slice(1).join(' ') + '\n'
    if (bt && /^##VD[ \t]*(\n|$)/.test(x)) ra[bt[0]] += `${bt}.${++k} ${x.split('\n').slice(1).join(' ').split('Bài giải:')[0].trim()}\n`
    if (bt && /^##NX/.test(x)) ra[bt[0]] += `     (${x.slice(4).replace(/\n/g, ' ')})\n`
  } }
for (const [m, s] of Object.entries(ra)) W(`cau/${m}.txt`, s)
