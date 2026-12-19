// Lưới thứ hai: gần như cùng bộ số (≥ 85%) mà chữ khác nhiều. In ra để đọc; cặp đã quyết thì bỏ qua.
import fs from 'node:fs'
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url), 'utf8')), C = J('chinh.json').filter(c => !/\\sqrt\{x\}/.test(c.de)), kh = new Set(J('quyet.json').khac.map(p => [...p].sort().join()))
const X = C.map(c => ({ c, n: new Set((c.de.replace(/\{,\}/g, ',').replace(/(\d)[ .](?=\d{3}\b)/g, '$1').match(/\d+(,\d+)?/g) ?? []).filter(x => +x.replace(',', '.') > 2).map(x => x.replace(/(000)+$/, ''))), w: new Set(c.de.toLowerCase().match(/\p{L}{2,}/gu)) }))
for (let i = 0; i < X.length; i++) for (let j = i + 1; j < X.length; j++) { const a = X[i], b = X[j]; if (a.n.size < 3 || b.n.size < 3) continue
  let t = 0; for (const q of a.n) if (b.n.has(q)) t++; if (t / Math.max(a.n.size, b.n.size) < .85) continue
  let u = 0; for (const q of a.w) if (b.w.has(q)) u++; const r = u / Math.min(a.w.size, b.w.size); if (r < .45 || kh.has([a.c.id, b.c.id].sort().join())) continue
  const f = c => c.de.replace(/\s+/g, ' ').replace(/\\begin\{array\}.*/, '[bảng]').slice(0, 230); console.log('#', r.toFixed(2), a.c.id, b.c.id, '\n A', f(a.c), '\n B', f(b.c)) }
