// Danh sách DẠNG BÀI HÌNH của Hình 9 kì 2 (spec-hinh §A4, đợt H2b) — trang cho Thùy duyệt. Số ý do MÁY xếp thử theo câu hỏi + lí do trong lời giải, chưa phải nhãn thật.
// node trang.mjs <ý đã xếp.json> <ra.html>
import fs from 'node:fs'
import katex from 'katex'
const R = JSON.parse(fs.readFileSync(process.argv[2]))
export const DANG = [
  ['Góc nội tiếp', [
    ['Chứng minh góc bằng nhau, tia phân giác dùng góc nội tiếp', ['góc-gn', 'góc-k']],
    ['Chứng minh tam giác đồng dạng, đẳng thức tích dùng góc nội tiếp', ['tích-gn']],
    ['Chứng minh vuông góc, song song dùng góc nội tiếp', ['vs-gn', 'vs-k']],
    ['Chứng minh tam giác cân, hình bình hành, hình chữ nhật… dùng góc nội tiếp', ['hình']],
    ['Tính số đo góc, cung; diện tích hình quạt, viên phân trong bài hình', ['A1', 'A1b']]]],
  ['Đường tròn ngoại tiếp, đường tròn nội tiếp', [['Xác định tâm, tính bán kính đường tròn ngoại tiếp, nội tiếp', ['B1']]]],
  ['Tứ giác nội tiếp', [
    ['Chứng minh tứ giác nội tiếp từ hai góc vuông', ['C1']],
    ['Chứng minh tứ giác nội tiếp bằng cách khác (qua góc, qua tâm, qua tích)', ['C2']],
    ['Chứng minh góc bằng nhau, tia phân giác dùng tứ giác nội tiếp', ['góc-tn']],
    ['Chứng minh tam giác đồng dạng, đẳng thức tích dùng tứ giác nội tiếp', ['tích-tn']],
    ['Chứng minh vuông góc, song song dùng tứ giác nội tiếp', ['vs-tn']]]],
  ['Tiếp tuyến (học từ kì 1, kì 2 dùng lại)', [
    ['Chứng minh một đường thẳng là tiếp tuyến', ['D1']],
    ['Chứng minh vuông góc, song song, góc bằng nhau dùng hai tiếp tuyến cắt nhau', ['vs-tt', 'góc-tt']],
    ['Chứng minh đẳng thức tích dùng tiếp tuyến', ['tích-tt']]]],
  ['Tam giác đồng dạng (lớp 8, dùng lại)', [['Chứng minh đẳng thức tích từ hai tam giác vuông đồng dạng', ['tích-k']]]],
  ['Bài toán tổng hợp (dùng nhiều kiến thức cùng lúc)', [
    ['Chứng minh thẳng hàng, đồng quy', ['TH']], ['Chứng minh trung điểm, đoạn thẳng bằng nhau', ['M']],
    ['Chứng minh điểm, đường cố định hoặc đại lượng không đổi', ['E1']], ['Tìm giá trị lớn nhất, nhỏ nhất', ['E2', 'E2-tn', 'E2-tt']], ['Tính độ dài, diện tích', ['E3']]]]]
// câu máy xếp sai dạng (đọc lại lời giải 19/12) — không lấy làm ví dụ
const BO = new Set(['22815', '22782', '22848', '22790', '22818', '24278', '24152', '24174', '24027', '20683'].map((x) => 'HHC0' + x))
const toan = (s) => s.replace(/\$([^$]+)\$/g, (_, t) => katex.renderToString(t, { output: 'mathml', throwOnError: true }))
const cau = (x) => { const h = x.h.trim(); return /^[a-zà-ỹ]/.test(h) ? ({ h: 'C', t: 'T' }[h[0]] === 'C' ? 'Ch' + h.slice(1) : h[0].toUpperCase() + h.slice(1)) : h }
let stt = 0, tong = 0, than = ''
for (const [bh, ds] of DANG) {
  than += `<h2>${bh}</h2>`
  for (const [ten, ma] of ds) {
    const a = R.filter((x) => ma.includes(x.d)); tong += a.length
    const vd = a.filter((x) => !BO.has(x.ma) && x.h.length > 25 && x.h.length < 150 && !/ và /.test(x.h)), seen = new Set(), chon = []
    for (const x of [...vd].sort((p, q) => q.ma.localeCompare(p.ma))) { if (seen.has(x.bai)) continue; seen.add(x.bai); chon.push(x) }
    const b = [0.15, 0.5, 0.85].map((t) => chon[Math.floor(t * chon.length)]).filter((x, i, l) => x && l.indexOf(x) === i)
    than += `<section><h3><i>${++stt}</i>${ten}<em>khoảng ${a.length} ý</em></h3><ul>${b.map((x) => `<li>${toan(cau(x))} <code>${x.bai}${x.nhan_y ? ' · ý ' + x.nhan_y : ''}</code></li>`).join('')}</ul></section>`
    console.log(stt, ten, a.length, b.length)
  }
}
const ngoai = R.length - tong, hai = R.filter((x) => / và /.test(x.h)).length
console.log({ stt, tong, ngoai, hai })
fs.writeFileSync(process.argv[3], `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Dạng bài Hình 9 học kì 2</title><style>
body{font:16px/1.55 "Segoe UI",Arial,sans-serif;color:#1e293b;max-width:900px;margin:0 auto;padding:28px 20px 60px;background:#fff}h1{font-size:26px;margin:0 0 6px}p{margin:6px 0}h2{font-size:19px;color:#0f766e;border-bottom:2px solid #99f6e4;padding-bottom:4px;margin:30px 0 10px}
section{margin:0 0 14px}h3{font-size:16.5px;margin:0;display:flex;gap:10px;align-items:baseline}h3 i{font-style:normal;color:#0f766e;min-width:24px}h3 em{margin-left:auto;font-style:normal;font-weight:400;font-size:14px;color:#64748b;white-space:nowrap}ul{margin:4px 0 0 34px;padding:0 0 0 16px;color:#334155}li{margin:2px 0}code{font:12px Consolas,monospace;color:#94a3b8}
</style></head><body><h1>Dạng bài Hình 9, học kì 2</h1><p>${stt} dạng, xếp dưới 5 bài học và một mục tổng hợp. Mỗi dạng có vài câu hỏi thật lấy trong kho.</p><p>Số ý do máy xếp thử trên ${R.length} ý đã có lời giải, chỉ để thấy dạng nào nhiều, dạng nào ít. Chưa ý nào được gán trong kho.${ngoai ? ` Còn ${ngoai} ý tính chu vi, diện tích đồ vật thực tế thì không tính ở đây, vì thuộc Hình giải tích.` : ''}</p>${than}</body></html>`)
