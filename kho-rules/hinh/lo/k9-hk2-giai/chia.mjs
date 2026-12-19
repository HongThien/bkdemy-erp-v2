// Chia 229 bài thành trạm: de/<trạm>.md = đề + câu sổ tay tương ứng + hình gốc. Chạy lại ra y hệt.
import fs from 'node:fs'
import { DE, HINH } from './goc.mjs'
const MAU = new Set(['k204', 't16305', 's56', 't16377', 't16084'])
const ds = [...DE.values()].filter((b) => !MAU.has(b.id)).sort((a, b) => a.nhom < b.nhom ? -1 : a.nhom > b.nhom ? 1 : 0)
const TRAM = 14, tong = ds.reduce((t, b) => t + b.y.length, 0), nhom = Array.from({ length: TRAM }, () => []); let n = 0
for (const b of ds) { nhom[Math.min(TRAM - 1, Math.floor(n / tong * TRAM))].push(b); n += b.y.length }
fs.mkdirSync(new URL('de/', import.meta.url), { recursive: true })
nhom.forEach((g, i) => {
  const t = 'g' + String(i + 1).padStart(2, '0')
  fs.writeFileSync(new URL(`de/${t}.md`, import.meta.url), g.map((b) => `## ${b.id} — mô hình ${b.nhom} — ${b.nguon}${b.chuyen ? ' (chuyên)' : ''}\n${b.loi_dan}\n${b.y.map((y) => `${y.nhan}) ${y.da_biet ? `[cho thêm ở ý này: ${y.da_biet}] ` : ''}${y.hoi}${y.muc ? `   ← sổ tay ${y.muc}` : ''}`).join('\n')}\n${(b.ghi ?? []).map((x) => '(ghi chú khi gõ đề: ' + x + ')\n').join('')}điểm đã dựng: ${Object.keys(HINH[b.id][0]()).filter((c) => Array.isArray(HINH[b.id][0]()[c])).join(' ')}\nnét hình đề: ${HINH[b.id][1]}${HINH[b.id][2] ? '\nđặt tên: ' + HINH[b.id][2] : ''}`).join('\n\n') + '\n')
  console.log(t, g.length, 'bài', g.reduce((s, b) => s + b.y.length, 0), 'ý', [...new Set(g.map((b) => b.nhom))].join(' '))
})
