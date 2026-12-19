// Xuất câu ứng viên của từng Phần cho người chọn đọc (bỏ câu đã là câu mẫu trong sổ tay) → ung-vien-<phần>.txt. Không đụng DB.
import fs from 'node:fs'
import { CAU, CAY, MAU, DEM, ngan } from './dang-so.mjs'
for (const p of CAY) { let s = ''
  for (const k of p.muc) { if (k.loai === 'nhom') s += `\n######## NHÓM ${k.so} ${k.ten}\n`; if (k.loai !== 'dang') continue
    const l = CAU.filter((x) => x.so.at(-1) === k.so && !MAU.has(x.id)), thi = (x) => x.nguon.filter((n) => n.loai !== 'dc').length
    l.sort((a, b) => !!b.lua_chon - !!a.lua_chon || thi(b) - thi(a) || a.de.length - b.de.length)
    s += `\n==== DẠNG ${k.so} ${k.ten} (đề Hà Nội có ${DEM[k.so].cau} câu, đặt được ${l.length})\n`
    for (const x of l) s += `\n@${ngan(x.id)} [${x.so.join(' ')}] (${x.nguon.map((n) => n.loai + (n.nam ?? '')).join(', ')})${x.anh ? ' ẢNH: ' + [].concat(x.anh).join(' ') : ''}\n${x.de.replace(/\n\s*\n/g, '\n').trim()}${x.lua_chon ? '\n⟦A. ' + x.lua_chon.map((v, i) => (i ? 'ABCD'[i] + '. ' : '') + v).join(' | ') + '⟧' : ''}${x.dap_an ? '\n→ kho ghi đáp án: ' + (typeof x.dap_an === 'string' ? x.dap_an : JSON.stringify(x.dap_an)).slice(0, 200) : ''}\n` }
  fs.writeFileSync(new URL(`ung-vien-${p.so}.txt`, import.meta.url), s); console.log(p.so, s.length) }
