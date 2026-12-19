// Câu ĐỀ THI học kì 2 có từ hai ý trở lên → y/vao.txt để đọc và xếp dạng từng ý (Thùy 19/12: "3 ý thì 3 dạng").
import fs from 'node:fs'
const U = f => new URL(f, import.meta.url), J = f => JSON.parse(fs.readFileSync(U(f), 'utf8'))
const C = new Map(J('../../k9-hk2-loc-trung/chinh.json').map(c => [c.id, c])), B = new Map(J('../../k9-hk2-nguon/ban-do.json').map(d => [d.ndb, d])), tay = J('../sua-tay.json'), HK2 = /NCD0016[1235]|NCD00159|NCD00192/
const gon = s => s.replace(/\\begin\{array\}[\s\S]*?\\end\{array\}/g, x => '⟨bảng ' + x.replace(/\\text|\\hline|\\\\|[{}|]|\\begin|\\end|array|c\b/g, ' ').replace(/\s+/g, ' ').slice(0, 90) + '⟩').replace(/(\$?[\d,.]+\$?;?\s+){12,}/g, '⟨dãy số⟩ ').replace(/\s+/g, ' ')
const ra = []
for (const r0 of J('../luot/ket_qua.json')) {
  const r = { ...r0, ...(tay[r0.ma_cau] ?? {}) }, c = C.get(r.ma_cau), d = B.get(r.dang_bai_id); if (!c || !d || !HK2.test(d.ncd)) continue
  const y = /(^|\s)(a|1)\s*[).]\s[\s\S]*(^|\s)(b|2)\s*[).]\s/m.test(c.de), viec = (c.de.match(d.ncd === 'NCD00161' ? /(Tính|Tìm|Chứng minh|Giải|Vẽ|Xác định)/g : /(Tính|Tìm|Lập|Vẽ|Viết|Hỏi|Mô tả|Hãy|bao nhiêu|Xét tính)/g) ?? []).length
  if (y || (/NCD0016[123]/.test(d.ncd) && viec >= 2)) ra.push({ id: r.ma_cau, ndb: r.dang_bai_id, de: gon(c.de) })
}
ra.sort((a, b) => a.ndb.localeCompare(b.ndb)); fs.writeFileSync(U('vao.txt'), ra.map(r => `${r.id.replace('T109000000', '')} [${r.ndb.slice(4)}] ${r.de}`).join('\n')); console.log(ra.length)
