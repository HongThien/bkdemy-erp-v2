// Bảng phủ nguồn: loại đề × năm học = đã có (chữ) · chỉ có mục lục (PDF) ; + danh sách đề cương cần người tải. → phu.json
import fs from 'node:fs'
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url), 'utf8')), { de } = J('kho.json'), tm = J('toanmath.json'), cau = J('cau.json'), co = J('de-cuong.json')
const loai = { gk2: 'Đề giữa kì 2', ck2: 'Đề cuối kì 2', v10: 'Đề vào 10 chính thức', thu10: 'Thi thử, khảo sát, minh hoạ vào 10', ks: 'Khảo sát tháng (phần trích trên toanmath)', dc: 'Đề cương học kì 2' }
const ra = []
for (const l of ['gk2', 'ck2', 'v10', 'thu10']) for (const nam of [...new Set(de.filter(d => d.loai === l).map(d => d.nam))].sort()) { const ds = de.filter(d => d.loai === l && d.nam === nam), s = new Set(cau.filter(c => c.nguon.some(n => n.loai === l && n.nam === nam)).map(c => c.id)); ra.push({ loai: loai[l], nam, de: ds.length, cau: s.size, chuyen: ds.filter(d => d.chuyen).length, tinh: 'đủ trong kho' }) }
for (const nam of [2024, 2025]) { const ds = cau.filter(c => c.nguon[0].loai === 'ks' && c.nguon[0].nam === nam); ra.push({ loai: loai.ks, nam, de: new Set(ds.map(c => c.nguon[0].ten)).size, cau: ds.length, tinh: 'chỉ phần trích, chưa có đề đầy đủ' }) }
const dc = tm.filter(x => x.muc === 'de_cuong' && !/k[ìỳ] 1|HK1/i.test(x.ten)).map(x => ({ ten: x.ten.trim(), nam: +x.ngay.slice(0, 4) - 1, link: x.link })), coLink = new Set(co.map(d => d.link)), conThieu = dc.filter(d => !coLink.has(d.link))
for (const nam of [2024, 2025]) { const th = conThieu.filter(d => d.nam === nam).length; ra.push({ loai: loai.dc, nam, de: co.filter(d => d.nam === nam).length, cau: cau.filter(c => c.nguon.some(n => n.loai === 'dc' && n.nam === nam)).length, tinh: th ? `đã đọc, còn thiếu ${th} bản` : 'đã đọc đủ' }) }
fs.writeFileSync(new URL('phu.json', import.meta.url), JSON.stringify({ phu: ra, de_cuong: conThieu }, null, 1)); console.table(ra)
