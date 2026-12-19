// In các câu Hà Nội của một nhóm dạng để chọn câu mẫu: node …/chon.mjs <số câu mỗi dạng> <mã dạng…>. Chỉ đọc file.
import fs from 'node:fs'
import { ap } from '../k9-hk2-ban-do/ban-do-moi.mjs'
const J = f => JSON.parse(fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8')), [so, ...ma] = process.argv.slice(2)
const C = new Map(J('k9-hk2-loc-trung/chinh.json').map(c => [c.id, c])), tay = J('k9-hk2-ban-do/sua-tay.json')
const { KQ, them, DC } = ap({ B: J('k9-hk2-nguon/ban-do.json'), KQ: J('k9-hk2-ban-do/luot/ket_qua.json').filter(r => C.has(r.ma_cau)).map(r => ({ ...r, ...(tay[r.ma_cau] ?? {}) })), them: J('k9-hk2-ban-do/y/them.json'), DC: J('k9-hk2-ban-do/dc/dang.json') })
for (const d of ma) {
  const l = [...KQ.filter(r => r.dang_bai_id === d || (them[r.ma_cau] ?? []).includes(d)).map(r => C.get(r.ma_cau)), ...DC.filter(r => r.dang.includes(d)).map(r => C.get(r.id))]
  l.sort((a, b) => b.nguon.filter(n => n.loai !== 'dc').length - a.nguon.filter(n => n.loai !== 'dc').length || a.de.length - b.de.length)
  console.log(`\n##### ${d} (${l.length})`); for (const c of l.slice(0, +so)) console.log(`- ${c.id} [${c.nguon.map(n => n.loai).join(',')}] ${c.de.replace(/\s+/g, ' ').slice(0, +(process.env.DAI ?? 420))}${c.lua_chon ? ' ⟦' + JSON.stringify(c.lua_chon).slice(0, 160) + '⟧' : ''}${c.dap_an ? ' → ' + String(typeof c.dap_an === 'string' ? c.dap_an : JSON.stringify(c.dap_an)).slice(0, 80) : ''}`)
}
