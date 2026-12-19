// In đề đầy đủ của các mã câu: node …/lay.mjs <mã> <mã> …   Chỉ đọc tệp.
import { cau } from './chon.mjs'
const m = new Map(cau().map(q => [q.id, q]))
for (const a of process.argv.slice(2)) { const q = m.get(a); console.log(q ? `- ${a} [${q.dangs.join(',')}]${q.hinh ? ' HÌNH' : ''}: ${q.de.replace(/\n/g, ' / ')}${q.dap_an ? ' ⟦' + q.dap_an.slice(0, 90) + '⟧' : ''}` : '✗ ' + a) }
