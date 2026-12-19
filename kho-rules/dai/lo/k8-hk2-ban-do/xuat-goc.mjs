// B4 — đổi cau-loc.json ra lô gốc cho bộ công cụ phân dạng (buoc1-xuat / buoc2-xuat). Không đụng DB.
//   node kho-rules/dai/lo/k8-hk2-ban-do/xuat-goc.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
const B = new URL('./', import.meta.url); mkdirSync(new URL('goc/', B), { recursive: true })
const cau = JSON.parse(readFileSync(new URL('../k8-hk2-loc-trung/cau-loc.json', B), 'utf8'))
const ds = cau.map((c) => ({ ma_cau: c.ma_cau, loai: c.loai, de: c.de, ...(c.lua_chon ? { lua_chon: c.lua_chon } : {}), ...(c.menh_de ? { menh_de: c.menh_de } : {}), ...(c.dap_an ? { dap_an: c.dap_an } : {}), ...(c.loi_giai ? { loi_giai: String(c.loi_giai).slice(0, 900) } : {}), ...(c.anh_de || c.co_hinh ? { co_hinh: true } : {}) }))
writeFileSync(new URL('goc/lo-01.json', B), JSON.stringify(ds, null, 1)); console.log(ds.length)
