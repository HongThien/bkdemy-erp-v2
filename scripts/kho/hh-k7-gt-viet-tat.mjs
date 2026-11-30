// K7 Hình–Học: căn cứ viết "(gt)", không "(giả thiết)" — spec-giai-bai.md Khối 7 › Hình (b) Trình bày riêng. Chạy thử rollback; --ghi mới commit.
//   node scripts/kho/hh-k7-gt-viet-tat.mjs [--ghi]
import { createRequire } from 'node:module'
import fs from 'node:fs'
const pg = createRequire(process.cwd() + '/')('pg')
const env = fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RW ?? env, ssl: { rejectUnauthorized: false } }); await c.connect()
const ghi = process.argv.includes('--ghi')
await c.query('begin')
const cu = (await c.query(`select q.ma_cau, q.loi_giai from hinh_hoc_cau_hoi q join hinh_hoc_bai b on b.ma_bai=q.dang_chinh
  where b.khoi='7' and q.xoa_at is null and q.loi_giai ~ '\(giả thiết\)'`)).rows
fs.writeFileSync('_luu-tru/du-lieu/hh-k7-gt-viet-tat-30-11.json', JSON.stringify(cu))
let n = 0
for (const r of cu) { n += (await c.query(`update hinh_hoc_cau_hoi set loi_giai = replace(loi_giai, '(giả thiết)', '(gt)') where ma_cau=$1`, [r.ma_cau])).rowCount }
const con = (await c.query(`select count(*) n from hinh_hoc_cau_hoi q join hinh_hoc_bai b on b.ma_bai=q.dang_chinh where b.khoi='7' and q.xoa_at is null and q.loi_giai ~ '\(giả thiết\)'`)).rows[0].n
console.log(`đổi ${n} câu; còn "(giả thiết)": ${con}`)
await c.query(ghi ? 'commit' : 'rollback'); console.log(ghi ? 'ĐÃ GHI' : 'chạy thử (rollback)')
await c.end()
