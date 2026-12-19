// Xem câu theo dạng hoặc theo mã câu: node …/xem.mjs THIEU | NDB04068 | id1,id2
import fs from 'node:fs'; const K = new URL('.', import.meta.url), kq = JSON.parse(fs.readFileSync(new URL('ket-qua.json', K), 'utf8'))
const [a, so = 300] = process.argv.slice(2), ds = !/^(NDB|STP-|DL-|PSX)/.test(a) && a.includes('.') ? a.split(',').map(i => kq.find(q => q.nguon_ds.some(n => n.id === i))) : kq.filter(q => q.dang === a)
for (const q of ds) q && console.log(`${q.id} [${[...new Set(q.nguon_ds.map(n => (n.loai === 'DC' ? 'ĐC-' : '') + n.ki))]}] ${q.dang}${q.chac === 'vua' ? '?' : ''} ${q.ghi ? '(' + q.ghi + ')' : ''} ${q.de.replace(/\s+/g, ' ').slice(0, +so)}`)
console.log('số câu', ds.length)
