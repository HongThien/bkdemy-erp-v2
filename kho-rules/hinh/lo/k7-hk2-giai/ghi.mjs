// Ghi lời giải 131 bài (453 ý) Hình 7 vào hinh_hoc_cau_hoi.loi_giai — vẫn CHỜ DUYỆT (Thùy 19/12: "Giải luôn"). Hình lời giải gắn riêng bằng scripts/anh/gan_hinh.mjs <thư mục --xuat> --ghi.
// node --env-file=.env kho-rules/hinh/lo/k7-hk2-giai/ghi.mjs [--ghi] [--thay] [--xuat <thư mục>]   (mặc định chạy thử, rollback)
import fs from 'node:fs'
import pg from 'pg'
import { gom, DE } from './chung.mjs'
const GHI = process.argv.includes('--ghi'), THAY = process.argv.includes('--thay'), ix = process.argv.indexOf('--xuat')
const B = await gom(), can = [...DE.values()].reduce((t, b) => t + b.y.length, 0)
if (B.length !== can || new Set(B.map((b) => b.hhc)).size !== can) { console.error(`❌ có ${B.length} lời giải, cần ${can}`); process.exit(1) }
for (const b of B) if (!b.hhc || !b.chu || /[\x00-\x08\x0b-\x1f]/.test(b.chu) || b.ghi.some((g) => /^Chưa chắc/.test(g))) { console.error('❌ chưa ghi được', b.id + '.' + b.y, b.ghi); process.exit(1) }
if (ix > 0) { const D = process.argv[ix + 1]; fs.mkdirSync(D, { recursive: true }); for (const b of B) fs.copyFileSync(new URL(`anh/${b.id}.${b.y}.png`, import.meta.url), `${D}/${b.hhc}_lg.png`); console.log('đã xuất', B.length, 'hình →', D) }
const c = new pg.Client({ connectionString: process.env.DATABASE_URL, statement_timeout: 50000 }); await c.connect(); await c.query('begin')
try {
  const cu = new Map((await c.query('select ma_cau, bai_y, nhan_y, da_duyet, loi_giai, cau_hoi_y from hinh_hoc_cau_hoi where ma_cau = any($1) and xoa_at is null for update', [B.map((b) => b.hhc)])).rows.map((r) => [r.ma_cau, r]))
  let doi = 0
  for (const b of B) {
    const r = cu.get(b.hhc), hoi = DE.get(b.id).y.find((v) => v.nhan === b.y).hoi
    if (!r || r.bai_y !== b.hhb || r.nhan_y !== b.y || r.cau_hoi_y !== hoi) throw new Error(`${b.hhc}: không khớp đề / ý (đã có người sửa?)`)
    if (r.loi_giai === b.chu) continue
    if (r.da_duyet) throw new Error(`${b.hhc}: đã duyệt — không đè`)
    if (r.loi_giai && !THAY) throw new Error(`${b.hhc}: đã có lời giải khác — thêm --thay`)
    const u = await c.query(`update hinh_hoc_cau_hoi set loi_giai=$1, nguon_giai='ai' where ma_cau=$2 and xoa_at is null`, [b.chu, b.hhc]); if (u.rowCount !== 1) throw new Error(b.hhc); doi++
  }
  await c.query('update hinh_hoc_bai_y set updated_at=now() where ma_bai_y = any($1)', [[...new Set(B.map((b) => b.hhb))]])
  const doc = (await c.query('select ma_cau, loi_giai, da_duyet from hinh_hoc_cau_hoi where ma_cau = any($1)', [B.map((b) => b.hhc)])).rows, m = new Map(B.map((b) => [b.hhc, b.chu]))
  if (doc.length !== can || doc.some((r) => r.loi_giai !== m.get(r.ma_cau) || r.da_duyet)) throw new Error('đọc lại lệch')
  await c.query(GHI ? 'commit' : 'rollback'); console.log(`${GHI ? 'ĐÃ GHI' : 'CHẠY THỬ (đã hoàn lại)'}: ${doi} lời giải đổi / ${can} ý, đọc lại khớp, đều chờ duyệt`)
} catch (e) { await c.query('rollback'); console.error('❌', e.message); process.exitCode = 1 } finally { await c.end() }
