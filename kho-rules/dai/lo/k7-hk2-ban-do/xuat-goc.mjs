// Lô câu cần xếp dạng: câu chưa có dạng · đề xuất mức vừa · máy ghi "thiếu dạng" · câu mới chép
// + câu TRỘN để đo: mọi câu người đã gán + 90 câu đề xuất mức cao (không cho trạm biết). Không đụng DB.
import fs from 'node:fs'
const O = 'kho-rules/dai/lo/', D = O + 'k7-hk2-ban-do/', cau = JSON.parse(fs.readFileSync(O + 'k7-hk2-loc-trung/cau.json', 'utf8'))
const bam = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)
const cao = cau.filter((x) => !x.gan && x.dx && x.dx_chac === 'cao').sort((a, b) => bam(a.id) - bam(b.id)).slice(0, 90)
const can = cau.filter((x) => x.gan || !x.dx || x.dx_chac !== 'cao')
const ds = [...can, ...cao].filter((x) => !x.hk1).sort((a, b) => bam(a.id + 'x') - bam(b.id + 'x'))
for (const f of fs.readdirSync(D + 'goc')) if (/^lo-/.test(f)) fs.rmSync(D + 'goc/' + f)
for (let i = 0, n = 1; i < ds.length; i += 200, n++) fs.writeFileSync(D + `goc/lo-${String(n).padStart(2, '0')}.json`, JSON.stringify(ds.slice(i, i + 200).map((x) => ({ ma_cau: x.id, loai: x.loai, de: x.de, lua_chon: x.lua_chon, dap_an: x.dap_an, loi_giai: x.moc, co_hinh: x.co_hinh })), null, 1))
fs.writeFileSync(D + 'mau-nguoi.json', JSON.stringify(Object.fromEntries(cau.filter((x) => x.gan).map((x) => [x.id, x.gan]))))
fs.writeFileSync(D + 'mau-cao.json', JSON.stringify(Object.fromEntries(cao.map((x) => [x.id, x.dx]))))
console.log(ds.length, 'câu')
