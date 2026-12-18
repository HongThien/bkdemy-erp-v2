// Chia bài học kì 2 cho trạm đọc: mỗi trạm đọc TRỌN một mô hình (vao/<trạm>.md) + các bài kho ERP gần giống nhất của từng bài.
import fs from 'node:fs'
const R = 'kho-rules/hinh/lo/k9-hk2-loc-trung/'
const bai = JSON.parse(fs.readFileSync(R + 'bai.json', 'utf8')), cap = JSON.parse(fs.readFileSync(R + 'cap.json', 'utf8')), T = new Map(bai.map((b) => [b.id, b]))
const { MO_HINH } = await import('../k9-hk2-mo-hinh/de-xuat.data.mjs')
export const DOI = { w8: 'k87', w19: 'k191', w22: 'k210', w23: 'k211', w24: 'k212', w25: 'k196', w26: 'k200', w27: 'k201', w28: 'k217', w36: 'k37', w37: 'k38', w38: 'g67', w39: 'k46', w40: 'k41', w41: 'k43', w42: 'k44', w43: 'k47', w44: 'k62', w45: 'k65', w46: 'k68', w47: 'k69', k40: 'g67', k49: 'g66', k63: 'g69' }
const mh = new Map(); for (const m of MO_HINH) for (const b of m.bt) for (const c of b.cau) for (const d of c.de) { const k = DOI[d] ?? d; if (!mh.has(k)) mh.set(k, new Map()); const o = mh.get(k); o.set(m.id, (o.get(m.id) ?? 0) + 1) }
const TRAM = { A: 'A', B: 'BF', C: 'C', D: 'D', E: 'CDE', F: 'BF' }, vao = {}
for (const b of bai) { if (b.id[0] === 'd' || DOI[b.id]) continue
  const o = mh.get(b.id); const m = o ? [...o].sort((x, y) => y[1] - x[1])[0][0] : 'X'; const t = m === 'A' ? 'A' : 'BF'.includes(m) ? 'BF' : 'CDE'.includes(m) ? 'CDE' : 'X'; (vao[t] ??= []).push(b.id) }
const dong = (b) => `${b.gt.replace(/\s+/g, ' ')}\n${b.y.map((y) => '  ' + y.replace(/\s+/g, ' ')).join('\n')}`
fs.mkdirSync(R + 'vao', { recursive: true }); fs.mkdirSync(R + 'ra', { recursive: true })
for (const [t, ds] of Object.entries(vao)) { const S = new Set(ds), kho = new Map()
  for (const id of ds) cap.filter((c) => c.a === id && c.b[0] === 'd' && (c.ca >= 0.22 || c.bao >= 0.42)).sort((x, y) => y.ca - x.ca).slice(0, 4).forEach((c) => { if (!kho.has(c.b)) kho.set(c.b, []); kho.get(c.b).push(id) })
  const s = `# Trạm ${t} — ${ds.length} bài học kì 2 + ${kho.size} bài kho ERP gần giống\n\n## I. Bài học kì 2\n\n` + ds.map((i) => `### ${i}\n${dong(T.get(i))}`).join('\n\n') + `\n\n## II. Bài đang ở kho ERP (máy thấy gần giống các mã ghi sau dấu ←)\n\n` + [...kho].map(([i, a]) => `### ${i} ← ${a.join(' ')}\n${dong(T.get(i))}`).join('\n\n')
  fs.writeFileSync(R + `vao/${t}.md`, s); console.log(t, ds.length, 'bài +', kho.size, 'kho ·', s.length, 'ký tự') }
