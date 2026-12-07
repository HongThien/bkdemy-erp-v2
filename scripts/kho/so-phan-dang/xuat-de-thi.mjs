// SỔ PHÂN DẠNG — xuất câu ĐẠI của KHO ĐỀ THI (đề thi + đề cương) còn THIẾU dạng (bản đồ mới) thành lô gốc lo-NN.json. CHỈ ĐỌC DB.
//   node scripts/kho/so-phan-dang/xuat-de-thi.mjs <khoi> <thư mục lô> [--nam 2025,2026] [--bo <ket_qua.json>,…] [--co 70]
// Lấy: tai_lieu loai='de_thi', mon Toán, đúng khối, năm học (_de_thi_nam_hoc) trong --nam; câu kho 'dai', chưa xoá, không phải Đúng/Sai,
// _de_thi_dang_moi(kho, ma_cau) rỗng (đúng điều kiện "dang_cho" của fn_de_thi_thieu). --bo: bỏ câu đã có trong ket_qua.json của lượt khác.
// Ghi lo-NN.json [{ma_cau, loai, de, lua_chon, menh_de, dap_an, loi_giai, co_hinh, de_thi}] — khuôn lô gốc của buoc1-xuat.mjs.
import pg from 'pg'
import fs from 'node:fs'
import path from 'node:path'

const a = process.argv.slice(2)
const khoi = a[0], dich = a[1]
if (!khoi || !dich) { console.error('Dùng: node xuat-de-thi.mjs <khoi> <thư mục lô> [--nam 2025,2026] [--bo f1,f2] [--co 70]'); process.exit(2) }
const opt = (k, d) => { const i = a.indexOf(k); return i < 0 ? d : a[i + 1] }
const nam = opt('--nam', '2025,2026').split(',').map(Number)
const co = +opt('--co', 70)
const bo = new Set()
for (const f of (opt('--bo', '') || '').split(',').filter(Boolean)) for (const r of JSON.parse(fs.readFileSync(f, 'utf8'))) bo.add(r.ma_cau)

const env = fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RO ?? env }); await c.connect()
await c.query('begin read only')
await c.query(`set local statement_timeout = '180s'`)
const rows = (await c.query(`
  with de as (select id, ten from tai_lieu where loai = 'de_thi' and mon = 'Toán' and khoi = $1 and public._de_thi_nam_hoc(cau_hinh, ten) = any($2::int[])),
       cau as (select c.ma_cau, min(de.ten) de_thi from de cross join lateral public.fn_de_thi_cau(de.id) c
                cross join lateral public._de_thi_dang_moi(c.kho, c.ma_cau) m
               where c.kho = 'dai' and not c.xoa and c.loai_cau is distinct from 'dung_sai' and m.id is null
               group by c.ma_cau)
  select q.ma_cau, q.loai_cau loai, q.noi_dung de, q.lua_chon, q.menh_de, q.dap_an, q.loi_giai, (q.anh_de is not null) co_hinh, cau.de_thi
    from cau join dai_cau_hoi q on q.ma_cau = cau.ma_cau and q.xoa_at is null
   order by q.ma_cau`, [khoi, nam])).rows
await c.query('rollback'); await c.end()

const ra = rows.filter((r) => !bo.has(r.ma_cau)).map((r) => {
  const o = { ma_cau: r.ma_cau, loai: r.loai, de: r.de }
  if (r.lua_chon) o.lua_chon = r.lua_chon
  if (r.menh_de) o.menh_de = r.menh_de
  if (r.dap_an) o.dap_an = r.dap_an
  o.loi_giai = r.loi_giai
  if (r.co_hinh) o.co_hinh = true
  o.de_thi = r.de_thi
  return o
})
fs.mkdirSync(dich, { recursive: true })
let n = 0
for (let i = 0; i < ra.length; i += co) fs.writeFileSync(path.join(dich, `lo-${String(++n).padStart(2, '0')}.json`), JSON.stringify(ra.slice(i, i + co), null, 1))
console.log(`✔ K${khoi} năm học ${nam.join(',')}: ${rows.length} câu Đại thiếu dạng · bỏ ${rows.length - ra.length} (đã có ở lượt khác) · còn ${ra.length} → ${n} lô (${dich})`)
