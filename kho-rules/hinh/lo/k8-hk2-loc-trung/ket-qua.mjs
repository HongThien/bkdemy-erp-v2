// Kết quả lọc trùng Hình 8 HK2 (đọc từng cụm của so.mjs rồi quyết tay). T = trùng hẳn (cùng hình, cùng câu hỏi, chỉ đổi tên điểm / số / mã đề) ⇒ đếm một bài.
// G = gần trùng (khác ít nhất một câu hỏi) ⇒ giữ cả hai.   node kho-rules/hinh/lo/k8-hk2-loc-trung/ket-qua.mjs  → ket-qua.json
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
const day = (a, n) => Array.from({ length: n }, (_, i) => a.map((x) => `${x}-${i + 1}`))
export const TRUNG = [
  ...day(['d01', 'd18'], 10), ...day(['q01', 'q03'], 4),
  ...`c06-1 c06-3|c08-1 q02-5|c10-1 c10-2 c14-2|c12-1 q15-5|c13-1 c13-2|c16-1 d07-4|c17-1 q15-4|q02-8 q11-2 d07-3 d08-2|q04-1 q06-1|q04-6 q06-2|q04-10 q07-12 d02-4|q07-2 t01-8|q07-8 q14-8|q11-3 w13
d03-1 d07-1|d03-3 t01-11|d06-1 g16-2|d07-2 d08-1|d10-1 d14-3|d10-2 d14-9|d11-3 g18-1|d11-4 g18-3|d13-1 d16-1|d13-2 d16-2|d13-3 d16-3|d13-4 d16-4|d13-5 d13-10 d16-5 q10-7|d13-6 d16-6|d13-8 d16-7
g02-1 e14|g05-1 t01-4|g09-1 g09-2|g11-1 g11-2 g11-3|g14-1 g14-3|t02-10 w12`.split(/[|\n]/).map((x) => x.split(' ')),
]
// q02-7 trùng d01-8 = d18-8: nhập vào nhóm đã có
TRUNG.find((g) => g.includes('d01-8')).push('q02-7')
export const GAN = 'c13-1 w14|q07-9 g08-1|d03-4 t01-3|q10-3 g04-1|e12 g02-1|d07-2 d05-1|q02-1 d05-1|c09-1 d11-1|c08-1 q08-3|g01-1 d06-1|q04-12 t01-11|d16-8 q10-6|t03-6 t03-14'.split('|').map((x) => x.split(' ')).filter((g) => g.join() !== 'd07-2,d05-1')
export const CU = ['t02-8', 't02-13'] // đề năm học 2023–2024: ngoài luật chọn nguồn, không đếm
const goc = new Map(); for (const g of TRUNG) g.forEach((x) => { if (goc.has(x)) throw new Error('hai nhóm cùng có ' + x); goc.set(x, g[0]) })
export const dai = (x) => goc.get(x) ?? x
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const B = JSON.parse(fs.readFileSync('kho-rules/hinh/lo/k8-hk2-nguon/bai.json', 'utf8')), id = new Set(B.map((b) => b.id))
  for (const x of [...TRUNG.flat(), ...GAN.flat(), ...CU]) if (!id.has(x)) throw new Error('mã lạ ' + x)
  const con = new Set(B.filter((b) => !CU.includes(b.id)).map((b) => dai(b.id))).size
  fs.writeFileSync('kho-rules/hinh/lo/k8-hk2-loc-trung/ket-qua.json', JSON.stringify({ doc: B.length, boNamCu: CU, trung: TRUNG, gan: GAN, conLai: con }, null, 1))
  console.log(`đọc ${B.length} · bỏ ${CU.length} bài năm 2023–2024 · ${TRUNG.length} nhóm trùng (${TRUNG.flat().length} bài) · còn ${con} bài khác nhau`)
}
