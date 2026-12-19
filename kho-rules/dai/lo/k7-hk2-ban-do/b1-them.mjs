// Thêm vào lô bước 2 những câu NHIỀU Ý đang có đề xuất mức cao (cần biết từng ý thuộc dạng nào); chủ đề lấy theo dạng máy đã đề xuất.
// Và chuyển câu thống kê trạm ghi KHAC về NCD00151.
import fs from 'node:fs'
const D = 'kho-rules/dai/lo/k7-hk2-ban-do/', doc = (f) => JSON.parse(fs.readFileSync(f, 'utf8'))
const cau = doc('kho-rules/dai/lo/k7-hk2-loc-trung/cau.json'), cd = {}
for (const f of fs.readdirSync('kho-rules/dai/so-phan-dang/k7').filter((x) => /^NCD\d+\.md$/.test(x))) for (const m of fs.readFileSync('kho-rules/dai/so-phan-dang/k7/' + f, 'utf8').split('## B.')[1].split('## C.')[0].matchAll(/^- \*\*(NDB\d+)\*\*/gm)) cd[m[1]] = f.slice(0, -3)
const trong = new Set(); for (const f of fs.readdirSync(D + 'goc').filter((x) => /^lo-\d+\.json$/.test(x) && x !== 'lo-20.json')) for (const x of doc(D + 'goc/' + f)) trong.add(x.ma_cau)
const nhieuY = (s) => /(^|\n|\s)(a|1)[).]\s[\s\S]*(\n|\s)(b|2)[).]\s/.test(s)
const con = cau.filter((x) => !trong.has(x.id) && !x.hk1), ds = con.filter((x) => nhieuY(x.de))
fs.writeFileSync(D + 'goc/lo-20.json', JSON.stringify(ds.map((x) => ({ ma_cau: x.id, loai: x.loai, de: x.de, lua_chon: x.lua_chon, dap_an: x.dap_an, loi_giai: x.moc, co_hinh: x.co_hinh })), null, 1))
fs.writeFileSync(D + 'b1-20.json', JSON.stringify(ds.map((x) => ({ ma_cau: x.id }))))
fs.writeFileSync(D + 'b1-20.out.json', JSON.stringify(ds.map((x) => ({ ma_cau: x.id, cd: cd[x.dx] ?? 'KHAC', chac: 'cao', ly_do: '' }))))
const ch = {}; for (const f of fs.readdirSync(D).filter((x) => /^b1-0\d\.out\.json$/.test(x))) for (const x of doc(D + f)) if (x.cd === 'KHAC' && !['T1070000002646', 'T1070000003103'].includes(x.ma_cau)) ch[x.ma_cau] = 'NCD00151'
for (const f of fs.readdirSync(D).filter((x) => /^b1-\d+\.out\.json$/.test(x))) for (const x of doc(D + f)) if (x.cd === 'NCD00152') ch[x.ma_cau] = 'NCD00151'   // gộp Số thực vào cùng lô "thống kê và phần học kì 1"
fs.writeFileSync(D + 'chuyen.json', JSON.stringify(ch, null, 1)); console.log('còn ngoài lô', con.length, 'nhiều ý', ds.length, 'chuyển', Object.keys(ch).length)
