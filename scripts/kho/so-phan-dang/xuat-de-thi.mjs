// SỔ PHÂN DẠNG — xuất câu ĐẠI của KHO ĐỀ THI (đề thi + đề cương) còn THIẾU dạng (bản đồ mới) thành lô gốc lo-NN.json. CHỈ ĐỌC DB.
//   node scripts/kho/so-phan-dang/xuat-de-thi.mjs <khoi> <thư mục lô> [--nam 2025,2026] [--bo <ket_qua.json>,…] [--co 70] [--standard]
// --standard (Thùy 09/12, spec-kho-cau-hoi §19): CHỈ câu của đề có dấu ⭐ Standard (tai_lieu_tag), mọi năm học (trừ khi có --nam), và chỉ câu
//   "chờ Claude đề xuất" = chưa có dạng, chưa có dòng đề xuất, chưa nằm ở bảng thiếu dạng (đúng cột so_cho_de_xuat của fn_de_thi_thieu).
//   Câu TRÙNG (spec-kho-cau-hoi §20 — chạy scripts/kho/trung/kiem-trung.mjs TRƯỚC): bỏ câu kho đã có bản khác; một nhóm trùng chỉ xuất MỘT bản
//   (mã nhỏ nhất trong các bản còn chờ) — nap-de-xuat.mjs lan đề xuất sang các bản còn lại.
//   Thêm thư mục <thư mục lô>/ds/lo-NN.json = câu ĐÚNG/SAI của đề ⭐ chưa có chủ đề và chưa có đề xuất chủ đề (chỉ chạy bước 1).
// Lấy: tai_lieu loai='de_thi', mon Toán, đúng khối, năm học (_de_thi_nam_hoc) trong --nam; câu kho 'dai', chưa xoá, không phải Đúng/Sai,
// _de_thi_dang_moi(kho, ma_cau) rỗng (đúng điều kiện "dang_cho" của fn_de_thi_thieu). --bo: bỏ câu đã có trong ket_qua.json của lượt khác.
// Ghi lo-NN.json [{ma_cau, loai, de, lua_chon, menh_de, dap_an, loi_giai, co_hinh, de_thi}] — khuôn lô gốc của buoc1-xuat.mjs.
import pg from 'pg'
import fs from 'node:fs'
import path from 'node:path'

const a = process.argv.slice(2)
const khoi = a[0], dich = a[1]
if (!khoi || !dich) { console.error('Dùng: node xuat-de-thi.mjs <khoi> <thư mục lô> [--nam 2025,2026] [--bo f1,f2] [--co 70] [--standard]'); process.exit(2) }
const STD = a.includes('--standard'), coNam = a.includes('--nam')
const opt = (k, d) => { const i = a.indexOf(k); return i < 0 ? d : a[i + 1] }
const nam = opt('--nam', '2025,2026').split(',').map(Number)
const co = +opt('--co', 70)
const bo = new Set()
for (const f of (opt('--bo', '') || '').split(',').filter(Boolean)) for (const r of JSON.parse(fs.readFileSync(f, 'utf8'))) bo.add(r.ma_cau)

const env = fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RO ?? env }); await c.connect()
await c.query('begin read only')
await c.query(`set local statement_timeout = '180s'`)
// đề trong phạm vi: thường = theo năm học · --standard = đề có dấu ⭐ (năm học chỉ lọc khi có --nam)
const sqlDe = STD
  ? `select t.id, t.ten from tai_lieu t join tai_lieu_tag g on g.tai_lieu_id = t.id and g.tag = 'standard'
      where t.loai = 'de_thi' and t.mon = 'Toán' and t.khoi = $1 and ($3::boolean is not true or public._de_thi_nam_hoc(t.cau_hinh, t.ten) = any($2::int[]))`
  : `select id, ten from tai_lieu where loai = 'de_thi' and mon = 'Toán' and khoi = $1 and public._de_thi_nam_hoc(cau_hinh, ten) = any($2::int[]) and $3::boolean is not distinct from $3::boolean`
const sqlCau = (ds) => `
  with de as (${sqlDe}),
       cau as (select c.ma_cau, min(de.ten) de_thi from de cross join lateral public.fn_de_thi_cau(de.id) c
                cross join lateral public._de_thi_dang_moi(c.kho, c.ma_cau) m
               where c.kho = 'dai' and not c.xoa and c.loai_cau ${ds ? '=' : 'is distinct from'} 'dung_sai' and m.id is null
                 ${!STD ? '' : ds
                   ? `and not exists (select 1 from bdm_ds_de_xuat x where x.kho = 'dai' and x.ma_cau = c.ma_cau)`
                   : `and not exists (select 1 from dai_bdm_de_xuat x where x.ma_cau = c.ma_cau) and not exists (select 1 from dai_bdm_cau_thieu_dang x where x.ma_cau = c.ma_cau)`}
                 ${!STD ? '' : `and not exists (select 1 from kho_cau_trung_v v where v.kho = 'dai' and v.ma_cau = c.ma_cau and v.da_co)`}
               group by c.ma_cau)
  select q.ma_cau, q.loai_cau loai, q.noi_dung de, q.lua_chon, q.menh_de, q.dap_an, q.loi_giai, (q.anh_de is not null) co_hinh, cau.de_thi,
         (select k.nhom from kho_cau_trung k where k.kho = 'dai' and k.ma_cau = q.ma_cau and k.go_at is null) nhom_trung
    from cau join dai_cau_hoi q on q.ma_cau = cau.ma_cau and q.xoa_at is null
   order by q.ma_cau`
// một nhóm trùng ⇒ giữ bản mã nhỏ nhất (rows đã xếp theo mã)
let boTrung = 0
const motBan = (ds) => { const thay = new Set(); return ds.filter((r) => { if (!r.nhom_trung) return true; if (thay.has(r.nhom_trung)) { boTrung++; return false } thay.add(r.nhom_trung); return true }) }
const rows = motBan((await c.query(sqlCau(false), [khoi, nam, coNam])).rows)
const rowsDs = STD ? motBan((await c.query(sqlCau(true), [khoi, nam, coNam])).rows) : []
const soDe = STD ? (await c.query(`select count(*)::int n from (${sqlDe}) d`, [khoi, nam, coNam])).rows[0].n : null
await c.query('rollback'); await c.end()

const gon = (r) => {
  const o = { ma_cau: r.ma_cau, loai: r.loai, de: r.de }
  if (r.lua_chon) o.lua_chon = r.lua_chon
  if (r.menh_de) o.menh_de = r.menh_de
  if (r.dap_an) o.dap_an = r.dap_an
  o.loi_giai = r.loi_giai
  if (r.co_hinh) o.co_hinh = true
  o.de_thi = r.de_thi
  return o
}
if (boTrung) console.log(`  (bỏ ${boTrung} bản trùng cùng nhóm — mỗi nhóm trùng chỉ xuất một bản)`)
const xuat = (ds, thuMuc) => {
  fs.mkdirSync(thuMuc, { recursive: true })
  let n = 0
  for (let i = 0; i < ds.length; i += co) fs.writeFileSync(path.join(thuMuc, `lo-${String(++n).padStart(2, '0')}.json`), JSON.stringify(ds.slice(i, i + co), null, 1))
  return n
}
const ra = rows.filter((r) => !bo.has(r.ma_cau)).map(gon)
const n = xuat(ra, dich)
if (STD) {
  const raDs = rowsDs.filter((r) => !bo.has(r.ma_cau)).map(gon)
  const nDs = raDs.length ? xuat(raDs, path.join(dich, 'ds')) : 0
  const theoDe = new Map(); for (const r of [...ra, ...raDs]) theoDe.set(r.de_thi, (theoDe.get(r.de_thi) ?? 0) + 1)
  console.log(`✔ K${khoi} · ${soDe} đề ⭐ Standard${coNam ? ` (năm học ${nam.join(',')})` : ''}: ${ra.length} câu thường chờ đề xuất dạng → ${n} lô (${dich}) · ${raDs.length} câu Đúng/Sai chờ đề xuất chủ đề → ${nDs} lô (${path.join(dich, 'ds')}) · bỏ ${rows.length + rowsDs.length - ra.length - raDs.length} (đã có ở lượt khác)`)
  for (const [ten, so] of [...theoDe].sort((x, y) => y[1] - x[1])) console.log(`   ${String(so).padStart(4)}  ${ten}`)
  if (!soDe) console.log('   (khối này chưa có đề nào gắn ⭐ — gắn ở Kho đề thi rồi chạy lại)')
} else console.log(`✔ K${khoi} năm học ${nam.join(',')}: ${rows.length} câu Đại thiếu dạng · bỏ ${rows.length - ra.length} (đã có ở lượt khác) · còn ${ra.length} → ${n} lô (${dich})`)
