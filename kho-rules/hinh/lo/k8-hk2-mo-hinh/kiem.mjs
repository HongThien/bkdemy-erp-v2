// Thử toạ độ mọi câu trong đề xuất (6 hình ngẫu nhiên mỗi câu) + soát mọi bài nguồn đã được xếp chỗ. Không đọc / ghi DB.
//   node kho-rules/hinh/lo/k8-hk2-mo-hinh/kiem.mjs
import fs from 'node:fs'
import { PHAN_1, PHAN_2, NGOAI } from './de-xuat.data.mjs'
import { that } from '../k8-hk2-loc-trung/bai-that.mjs'
import { CU } from '../k8-hk2-loc-trung/ket-qua.mjs'
let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647
export function kiem() {
  let n = 0, so = 0; const sai = [], chua = [], dung = new Set()
  for (const m of [...PHAN_1, ...PHAN_2]) for (const b of m.bt) b.cau.forEach((c, i) => {
    const id = `${b.id}.${i + 1}`; n++; if (!c.de.length) sai.push(id + ' không có bài thật nào'); c.de.forEach((x) => dung.add(x))
    if (c.so) { so++; return } if (!c.k) { chua.push(id); return }
    for (let t = 0; t < 6; t++) { let q; try { q = c.k(b.h(r)) } catch (e) { sai.push(`${id} lỗi ${e.message}`); return }
      const j = q.findIndex((p) => p === false || (p !== true && !(Math.abs(p[0] - p[1]) <= 1e-6 * Math.max(1, Math.abs(p[1])))))
      if (j >= 0) { sai.push(`${id} ý ${j + 1}: ${q[j] === false ? 'sai' : q[j].map((v) => v.toFixed(4)).join(' ≠ ')} | ${c.cm.slice(0, 90)}`); return } }
  })
  NGOAI.forEach((x) => x.de.forEach((y) => dung.add(y)))
  const B = JSON.parse(fs.readFileSync('kho-rules/hinh/lo/k8-hk2-nguon/bai.json', 'utf8')).map((b) => b.id)
  return { n, so, sai, chua, chuaXep: B.filter((x) => that(x) && !dung.has(x) && !CU.includes(x)), la: [...dung].filter((x) => !B.includes(x)) }
}
if (process.argv[1]?.endsWith('kiem.mjs')) { const k = kiem(); console.log(`${k.n} câu · ${k.so} câu tính số · chưa thử ${k.chua.join(' ') || 0} · sai ${k.sai.length}`); k.sai.forEach((x) => console.log('  ✗', x)); console.log('bài chưa xếp:', k.chuaXep.join(' ') || 0, '· mã lạ:', k.la.join(' ') || 0) }
