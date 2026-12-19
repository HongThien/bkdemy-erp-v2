// chinh.json → goc/lo-NN.json đúng khuôn công cụ sổ phân dạng (bước 1, bước 2).
import fs from 'node:fs'
const U = f => new URL(f, import.meta.url), C = JSON.parse(fs.readFileSync(U('../k9-hk2-loc-trung/chinh.json'), 'utf8'))
fs.mkdirSync(U('goc/'), { recursive: true })
const ra = C.map(c => ({ ma_cau: c.id, loai: c.loai_cau, de: c.de, ...(c.lua_chon ? { lua_chon: c.lua_chon } : {}), ...(c.dap_an ? { dap_an: c.dap_an } : {}), loi_giai: String(c.loi_giai ?? '').slice(0, 1500), ...(c.anh ? { co_hinh: true } : {}) }))
for (let i = 0, n = 0; i < ra.length; i += 300) fs.writeFileSync(U(`goc/lo-${String(++n).padStart(2, '0')}.json`), JSON.stringify(ra.slice(i, i + 300)))
console.log(ra.length)
