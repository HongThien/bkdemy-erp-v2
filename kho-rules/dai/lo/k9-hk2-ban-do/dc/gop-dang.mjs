// ra-A|B|C.txt (trạm xếp, nhiều dạng một câu) + sua-tay.json (Claude đọc lại hết 489 câu) → dang.json. Kiểm: đủ câu, mã có thật.
import fs from 'node:fs'
const U = f => new URL(f, import.meta.url), J = f => JSON.parse(fs.readFileSync(U(f), 'utf8'))
const co = new Set(J('../../k9-hk2-nguon/ban-do.json').map(d => d.ndb)), tay = J('sua-tay.json'), C = J('../../k9-hk2-loc-trung/chinh.json').filter(c => /^dc/.test(c.id))
const ra = new Map(['A', 'B', 'C'].flatMap(k => fs.readFileSync(U(`ra-${k}.txt`), 'utf8').split(/\r?\n/).filter(l => l.trim()).map(l => { const [id, d, ghi = ''] = l.split('|').map(s => s.trim()); return [id, { id, dang: d.split(/\s+/).filter(Boolean), ghi }] })))
const kq = [], loi = []
for (const c of C) { if (c.nhan === 'KHOI') continue; const r = ra.get(c.id); if (!r) { loi.push('thiếu ' + c.id); continue } const dang = [...new Set(tay[c.id] ?? r.dang)]; for (const d of dang) if (!/^M\d\d$/.test(d) && !co.has(d)) loi.push(`${c.id} mã lạ ${d}`); kq.push({ ...r, dang, nhan: c.nhan }) }
// Mã dcNN.k là số thứ tự: nguồn thêm bớt một câu là lệch. So lại đề trạm đã đọc với đề hiện tại.
const gon = s => s.replace(/\s+/g, ' ').trim().slice(0, 60), daDoc = new Map(['A', 'B', 'C'].flatMap(k => fs.readFileSync(U(`vao-${k}.md`), 'utf8').split(/^### /m).slice(1).map(b => { const j = b.indexOf('\n'); return [b.slice(0, j).trim(), gon(b.slice(j))] })))
for (const c of C) if (c.nhan !== 'KHOI' && !(daDoc.get(c.id) ?? '?').startsWith(gon(c.de).slice(0, 40).trim())) loi.push('lệch đề ' + c.id)
fs.writeFileSync(U('dang.json'), JSON.stringify(kq, null, 1))
console.log(kq.length, 'câu · hình khối', C.filter(c => c.nhan === 'KHOI').length, '· không có dạng', kq.filter(r => !r.dang.length).length, '· lỗi', loi)
