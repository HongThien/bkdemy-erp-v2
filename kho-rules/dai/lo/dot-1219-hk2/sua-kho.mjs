// sua-kho.mjs — thống nhất `kho=` theo bảng Phân kho K9 (spec-giai-bai.md Phần B mục K9): trụ/nón/cầu/hình khối và giải tam giác vuông đứng riêng ⇒ hgt; cực trị ⇒ dai; ý của bài Hình ⇒ hinh_hoc. Rồi gắn `co_san=` theo co-san.json.
import fs from 'node:fs'
const D = 'kho-rules/dai/lo/dot-1219-hk2/'
const DOI = { 'B111-12·Bài IV.1': 'hgt', 'B111-13·Bài IV.1': 'hgt', 'B111-14·Bài IV.1': 'hgt', 'B111-20·Bài IV.1': 'hgt', 'B111-15·Câu 10': 'hgt', 'B111-15·Câu 11': 'hgt', 'B111-17·Câu 6': 'hgt', 'B111-18·Bài IV.1': 'hgt', 'B112-01·Bài IV.1': 'hgt', 'B112-14·Câu 6': 'hgt', 'B112-14·Câu 10': 'hgt', 'B112-15·Câu 2': 'hgt', 'B112-16·Câu 9': 'hgt', 'B111-09·Câu 2': 'hgt', 'B111-17·Câu 2': 'hgt', 'B110-05·Câu 29': 'hgt', 'B112-11·Câu 4c': 'hinh_hoc', 'B112-08·Bài V': 'dai' }
const CO = fs.existsSync(D + 'co-san.json') ? Object.fromEntries(JSON.parse(fs.readFileSync(D + 'co-san.json', 'utf8')).map((x) => [x.ma + '·' + x.nhan, x.co_san])) : {}
let n = 0, m = 0; const con = new Set([...Object.keys(DOI), ...Object.keys(CO)])
for (const f of fs.readdirSync(D + 'soan')) { const ma = f.replace('.soan.md', ''), p = D + 'soan/' + f, t = fs.readFileSync(p, 'utf8')
  const u = t.replace(/^### (.+?) \| kho=(\w+)([^\r\n]*)/gm, (s, nhan, kho, duoi) => { const k = ma + '·' + nhan; con.delete(k)
    if (DOI[k] && DOI[k] !== kho) { kho = DOI[k]; n++ }
    if (CO[k] && !/co_san=/.test(duoi)) { duoi += ` | co_san=${CO[k]}`; m++ }
    return `### ${nhan} | kho=${kho}${duoi}` })
  if (u !== t) fs.writeFileSync(p, u) }
console.log(`đổi kho ${n} · gắn co_san ${m} · khoá không thấy: ${[...con].join(', ') || 'không'}`)
