// Câu ĐÃ CÓ NGƯỜI GÁN DẠNG (không lấy câu đề Hà Nội đang xếp) → mau.json, trộn vào lô bước 2 để đo trạm xếp đúng bao nhiêu. Chỉ đọc.
import fs from 'node:fs'
import { mo } from '../k9-hk2-nguon/db.mjs'
const { q, dong } = await mo(), U = f => new URL(f, import.meta.url)
const B = JSON.parse(fs.readFileSync(U('../k9-hk2-nguon/ban-do.json'), 'utf8')), ok = B.filter(d => d.nhanh !== 'hgt' && d.ndb && (['NCD00161', 'NCD00162', 'NCD00163', 'NCD00165', 'NCD00192'].includes(d.ncd) || d.nch === 'NCH00308')).map(d => d.ndb)
const co = new Set(JSON.parse(fs.readFileSync(U('../k9-hk2-nguon/cau.json'), 'utf8')).map(c => c.id))
const r = await q(`select g.ma_cau, g.dang_bai_id ndb, g.nguon from dai_bdm_gan_cau g where g.dang_bai_id = any($1)`, [ok])
const R = r.rows ?? r, dem = {}; for (const x of R) dem[x.nguon] = (dem[x.nguon] ?? 0) + 1; console.log(dem)
const T = {}, chon = []
for (const x of R.filter(x => x.nguon !== 'ai' && !co.has(x.ma_cau)).sort((a, b) => (a.nguon === 'nguoi' ? 0 : 1) - (b.nguon === 'nguoi' ? 0 : 1) || a.ma_cau.localeCompare(b.ma_cau))) if ((T[x.ndb] = (T[x.ndb] ?? 0) + 1) <= 6) chon.push(x)
const c = await q(`select ma_cau, loai_cau, noi_dung, lua_chon, dap_an, coalesce(loi_giai, loi_giai_ai) loi_giai, anh_de from dai_cau_hoi where ma_cau = any($1)`, [chon.map(x => x.ma_cau)])
const M = new Map((c.rows ?? c).map(x => [x.ma_cau, x]))
fs.writeFileSync(U('mau.json'), JSON.stringify(chon.filter(x => M.has(x.ma_cau)).map(x => ({ ...x, ncd: B.find(d => d.ndb === x.ndb).ncd, cau: M.get(x.ma_cau) })), null, 1))
console.log('mẫu', chon.length)
await dong()
