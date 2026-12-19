// Soi "Do đó X. / Vậy X." — hai dòng cuối nói cùng một điều ⇒ chỉ giữ dòng "Vậy X." (giữ căn cứ trong ngoặc nếu có). --sua: sửa tệp.
import fs from 'node:fs'
import { TRAM } from './chung.mjs'
const SUA = process.argv.includes('--sua'); let n = 0
const loi = (l) => l.replace(/^(Do đó|Suy ra|Nên|nên|suy ra|Vậy ta có|Vậy)\s+/, '').replace(/\s*%k$/, '').replace(/\s*\([^()$]*(\$[^$]*\$[^()$]*)*\)\.?$/, '').replace(/\.$/, '').trim()
for (const t of TRAM) {
  const f = new URL(`giai/${t}.md`, import.meta.url), d = fs.readFileSync(f, 'utf8').split('\n'), bo = new Set()
  for (let i = 1; i < d.length; i++) if (/^Vậy /.test(d[i]) && /^(Do đó|Suy ra) /.test(d[i - 1]) && loi(d[i]) === loi(d[i - 1])) { const cc = d[i - 1].match(/(\s*\([^()$]*(?:\$[^$]*\$[^()$]*)*\))\.?$/)?.[1]; console.log(t, '|', d[i - 1], '|', d[i]); if (cc && !d[i].includes(cc.trim())) d[i] = d[i].replace(/\.$/, '') + cc + '.'; bo.add(i - 1); n++ }
  if (SUA && bo.size) fs.writeFileSync(f, d.filter((_, i) => !bo.has(i)).join('\n'))
}
console.log(n, 'chỗ')
