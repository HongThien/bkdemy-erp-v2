// Lấy danh mục + phần trích chữ của các bài K8 học kì 2 trên thcs.toanmath.com (API công khai, KHÔNG tải tệp PDF/Word).
//   node kho-rules/dai/lo/k8-hk2-nguon/tai-toanmath.mjs   ⇒ toanmath.json
import fs from 'node:fs'
const R = 'kho-rules/dai/lo/k8-hk2-nguon/', MUC = { gk2: 66, ck2: 17, dc: 82 }, ra = []
for (const [loai, id] of Object.entries(MUC)) for (let p = 1; p < 12; p++) {
  const r = await fetch(`https://thcs.toanmath.com/wp-json/wp/v2/posts?categories=${id}&per_page=100&page=${p}&_fields=id,date,link,title,content`, { headers: { 'user-agent': 'Mozilla/5.0' } })
  if (!r.ok) break
  const j = await r.json(); for (const x of j) ra.push({ loai, id: x.id, ngay: x.date.slice(0, 10), link: x.link, ten: x.title.rendered, noi_dung: x.content.rendered })
  if (j.length < 100) break; await new Promise((s) => setTimeout(s, 1500))
}
fs.writeFileSync(R + 'toanmath.json', JSON.stringify(ra, null, 1)); console.log(ra.length)
