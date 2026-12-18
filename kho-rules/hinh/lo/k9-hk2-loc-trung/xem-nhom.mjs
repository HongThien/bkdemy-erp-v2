// In đủ đề của từng nhóm trạm đã kết luận để soát tay: node …/xem-nhom.mjs <trạm> [từ] [đến]
import fs from 'node:fs'
const R = 'kho-rules/hinh/lo/k9-hk2-loc-trung/', [t, a = 0, b = 999] = process.argv.slice(2)
const T = new Map(JSON.parse(fs.readFileSync(R + 'bai.json', 'utf8')).map((x) => [x.id, x])), j = JSON.parse(fs.readFileSync(R + `ra/${t}.json`, 'utf8'))
const p = (i) => { const y = T.get(i); return y ? `${i}: ${(y.gt + ' | ' + y.y.join(' | ')).replace(/\s+/g, ' ').slice(0, 900)}` : i + ' ???' }
j.nhom.slice(+a, +b).forEach((n, k) => console.log(`\n== ${+a + k} ${n.muc} ${JSON.stringify(n.trung ?? '')} — ${n.ly_do} — ${n.khac ?? ''}\n` + n.ids.map(p).join('\n')))
if (+a === 0) (j.nghi ?? []).forEach((n) => console.log('\n?? ' + n.ly_do + '\n' + n.ids.map(p).join('\n')))
