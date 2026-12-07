// SỔ PHÂN DẠNG — câu THẬT làm chứng cho người viết sổ, lấy từ DB (CHỈ ĐỌC). Dùng cho mọi khối.
//   node scripts/kho/so-phan-dang/cau-mau-db.mjs <khoi> [--nhanh toan,hgt]
//   --nhanh như nguon.mjs (mặc định 'toan'). Có 'hgt' ⇒ đọc thêm kho HGT (hgt_bdm_gan_cau · hgt_bdm_de_xuat · hgt_bdm_cau_thieu_dang · hgt_cau_hoi) — câu HGT gán vào dạng của bản đồ Đại.
// Ghi kho-rules/dai/so-phan-dang/k<khoi>/_cau-mau/<NCD>.md, mỗi chủ đề:
//   - mỗi dạng ≤ 3 câu NGƯỜI gán (nhãn đáng tin) + ≤ 2 câu máy gán lấy từ ĐỀ THI (cho thấy đề thật ra kiểu gì)
//   - ≤ 40 câu đề xuất mức vừa (kèm lý do trạm — chỗ hay lẫn) · ≤ 30 câu thiếu dạng của chủ đề (kiểu bài chưa có dạng)
// Giữ nguyên khuôn dòng của cau-mau.mjs: [NGƯỜI GÁN …] · [máy cao …] · [máy vừa …] · [trống].
import pg from 'pg'
import fs from 'node:fs'
import path from 'node:path'

const khoi = process.argv[2]
const iNh = process.argv.indexOf('--nhanh')
const nhanh = iNh > 0 ? process.argv[iNh + 1].split(',').map((x) => x.trim()).filter(Boolean) : ['toan']
const khos = nhanh.includes('hgt') ? ['dai', 'hgt'] : ['dai']
if (!khoi) { console.error('Dùng: node scripts/kho/so-phan-dang/cau-mau-db.mjs <khoi>'); process.exit(2) }
const env = fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RO ?? env }); await c.connect()
await c.query('begin read only')
const dang = `select d.id, n.chu_de_id from dai_bdm_dang_bai d join dai_bdm_nhom n on n.id = d.nhom_id join dai_bdm_chu_de cd on cd.id = n.chu_de_id where cd.khoi = $1 and cd.nhanh = any($2)`
const gan = [], vua = [], trong = []
for (const kho of khos) {
gan.push(...(await c.query(`
  with d as (${dang}),
  g as (select g.ma_cau, g.dang_bai_id, g.nguon, d.chu_de_id, q.noi_dung, q.lua_chon, q.nguon_loai,
               row_number() over (partition by g.dang_bai_id, (g.nguon = 'nguoi') order by g.at desc) rn
          from ${kho}_bdm_gan_cau g join d on d.id = g.dang_bai_id join ${kho}_cau_hoi q on q.ma_cau = g.ma_cau and q.xoa_at is null
         where g.nguon = 'nguoi' or (g.nguon = 'ai' and q.nguon_loai = 'de_thi'))
  select * from g where (nguon = 'nguoi' and rn <= 3) or (nguon = 'ai' and rn <= 2)`, [khoi, nhanh])).rows)
vua.push(...(await c.query(`
  with d as (${dang})
  select * from (select e.ma_cau, e.dang_bai_id, e.ly_do, d.chu_de_id, q.noi_dung, q.lua_chon,
                        row_number() over (partition by d.chu_de_id order by e.at desc) rn
                   from ${kho}_bdm_de_xuat e join d on d.id = e.dang_bai_id join ${kho}_cau_hoi q on q.ma_cau = e.ma_cau and q.xoa_at is null
                  where e.chac = 'vua') x where rn <= 40`, [khoi, nhanh])).rows)
trong.push(...(await c.query(`
  select * from (select t.ma_cau, t.ly_do, t.chu_de_id, q.noi_dung, q.lua_chon, row_number() over (partition by t.chu_de_id order by t.at desc) rn
                   from ${kho}_bdm_cau_thieu_dang t join dai_bdm_chu_de cd on cd.id = t.chu_de_id and cd.khoi = $1 and cd.nhanh = any($2)
                   join ${kho}_cau_hoi q on q.ma_cau = t.ma_cau and q.xoa_at is null) x where rn <= 30`, [khoi, nhanh])).rows)
}
await c.query('rollback'); await c.end()

const cat = (s, n) => { s = (s ?? '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n) + ' …' : s }
const de = (r) => cat(r.noi_dung, 280) + (r.lua_chon ? ' | PA: ' + cat(JSON.stringify(r.lua_chon), 160) : '')
const ra = {}
const them = (cd, dong) => { (ra[cd] ??= []).push(dong) }
for (const r of gan) them(r.chu_de_id, r.nguon === 'nguoi' ? `- [NGƯỜI GÁN ${r.dang_bai_id}] ${r.ma_cau}: ${de(r)}` : `- [máy cao ${r.dang_bai_id}] (đề thi) ${r.ma_cau}: ${de(r)}`)
for (const r of vua) them(r.chu_de_id, `- [máy vừa ${r.dang_bai_id}] ${r.ma_cau}: ${de(r)} — trạm: ${cat(r.ly_do, 200)}`)
for (const r of trong) them(r.chu_de_id, `- [trống] ${r.ma_cau}: ${de(r)} — trạm: ${cat(r.ly_do, 200)}`)
const goc = path.join('kho-rules', 'dai', 'so-phan-dang', 'k' + khoi, '_cau-mau')
fs.mkdirSync(goc, { recursive: true })
for (const [cd, ds] of Object.entries(ra)) {
  fs.writeFileSync(path.join(goc, `${cd}.md`), `# Câu thật trong kho (DB, ${new Date().toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })}) — ${cd}\n\n> [NGƯỜI GÁN …] = nhãn người (tin được, trừ khi trái luật đã chốt). [máy cao …] = máy gán, câu đề thi — CÓ THỂ SAI. [máy vừa …] = đề xuất chưa chắc, kèm lý do trạm (chỗ hay lẫn). [trống] = câu thiếu dạng của chủ đề (kiểu bài chưa có dạng).\n\n${ds.sort().join('\n')}\n`)
  console.log(cd, ds.length, 'dòng ·', (Buffer.byteLength(ds.join('\n')) / 1024).toFixed(0), 'KB')
}
