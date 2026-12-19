// Gom câu từ Kho đề thi (kho.json) + phần trích đề khảo sát trên toanmath (toanmath.json) → cau.json
// cau: {id (mã câu kho | ks<id>.<n>), loai_cau, de, lua_chon, dap_an, loi_giai, anh, gan, gan_nguon, dx, chac, dx2, thieu, nguon:[{ten,loai,nam,chuyen,link?}]}
import fs from 'node:fs'
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url), 'utf8'))
const { de, cau } = J('kho.json'), M = new Map(de.map(d => [d.id, d])), ra = []
for (const c of cau) { const { de: ds, ma_cau, noi_dung, anh_de, menh_de, kiem, ...o } = c
  ra.push({ id: ma_cau, kho: true, de: noi_dung, anh: anh_de, ...o, nguon: ds.map(i => { const { ten, loai, nam, chuyen } = M.get(i); return { ten, loai, nam, chuyen } }) }) }
const ks = J('toanmath.json').filter(x => x.muc === 'khao_sat' && /^202[56]-0[1-6]/.test(x.ngay))
let bo = 0
for (const x of ks) { const nam = +x.ngay.slice(0, 4) - 1; let n = 0
  for (const t of x.chu.replace(/TẢI XUỐNG[\s\S]*$/, '').split(/\n\s*\+\s+/).slice(1)) { n++; const s = t.replace(/\s+/g, ' ').trim(); if (s.length < 25) { bo++; continue }
    ra.push({ id: `ks${x.id}.${n}`, kho: false, de: s, loai_cau: 'trich', nguon: [{ ten: x.ten.trim(), loai: 'ks', nam, chuyen: /chuyên\)|vòng 2 đợt/i.test(x.ten), link: x.link }] }) } }
// Đề cương (trạm chép từ ảnh, doc-de-cuong.mjs): cùng câu ở nhiều bản của một lô đã trỏ về một gốc
const dcb = new Map(J('de-cuong.json').map(b => [b.id, b])), dc = J('de-cuong-cau.json').cau, ng = b => ({ ten: dcb.get(b).ten, loai: 'dc', nam: dcb.get(b).nam, chuyen: false, link: dcb.get(b).link })
for (const c of dc) ra.push({ id: c.id, kho: false, de: c.de, loai_cau: c.loai_cau, lua_chon: c.lua_chon, nhan: c.nhan, bai: c.bai, nghi: c.nghi, nguon: [c.b, ...c.cung].map(ng) })
fs.writeFileSync(new URL('cau.json', import.meta.url), JSON.stringify(ra, null, 1))
console.log('kho', cau.length, '· đề cương', dc.length, '· trích khảo sát', ra.length - cau.length - dc.length, 'câu /', ks.length, 'bài · bỏ', bo)
