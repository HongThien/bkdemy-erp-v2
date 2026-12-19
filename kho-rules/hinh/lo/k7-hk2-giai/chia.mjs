// Chia 131 bài thành trạm: de/<trạm>.md = đề + câu sổ tay tương ứng + hình gốc.  node chia.mjs
import fs from 'node:fs'
import { DE, HINH } from './goc.mjs'
export const MAU = new Set(['a245', 'a221', 'a184', 'a233', 'a218'])
const ds = [...DE.values()].filter((b) => !MAU.has(b.id)).sort((a, b) => a.nhom < b.nhom ? -1 : a.nhom > b.nhom ? 1 : 0), TRAM = 10, tong = ds.reduce((t, b) => t + b.y.length, 0), nhom = Array.from({ length: TRAM }, () => []); let n = 0
for (const b of ds) { nhom[Math.min(TRAM - 1, Math.floor(n / tong * TRAM))].push(b); n += b.y.length }
export const in1 = (b) => `## ${b.id} — nhóm ${b.goc} — ${b.nguon}\n${b.loi_dan}\n${b.y.map((y) => `${y.nhan}) ${y.da_biet ? `[cho thêm ở ý này: ${y.da_biet}] ` : ''}${y.hoi}${y.so && y.so !== '-' ? `   ← ${y.so}` : ''}`).join('\n')}\nđiểm đã dựng: ${Object.keys(HINH[b.id].P('a')).filter((c) => /^[A-Z]$/.test(c)).join(' ')}\nnét hình đề: ${HINH[b.id].net}${HINH[b.id].huong ? '\nđặt tên: ' + HINH[b.id].huong : ''}`
nhom.forEach((g, i) => { const t = 'h' + String(i + 1).padStart(2, '0'); fs.writeFileSync(new URL(`de/${t}.md`, import.meta.url), g.map(in1).join('\n\n') + '\n'); console.log(t, g.length, 'bài', g.reduce((s, b) => s + b.y.length, 0), 'ý', [...new Set(g.map((b) => b.goc))].join(' ')) })
fs.writeFileSync(new URL('de/mau.md', import.meta.url), ds.length && [...DE.values()].filter((b) => MAU.has(b.id)).map(in1).join('\n\n') + '\n')
