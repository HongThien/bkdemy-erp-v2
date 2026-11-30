// K7 Hình–Học: ghi lời giải đã viết lại (bỏ kiến thức ngoài phạm vi lớp 7). Đầu vào: .tmp-claude/k7sua/ra-*.json. Chạy thử rollback; --ghi mới commit.
import { createRequire } from 'node:module'
import fs from 'node:fs'
const pg = createRequire(process.cwd() + '/')('pg')
const env = fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RW ?? env, ssl: { rejectUnauthorized: false } }); await c.connect()
const ghi = process.argv.includes('--ghi')
const moi = {}
for (const k of ['A', 'B', 'C1', 'C2']) Object.assign(moi, JSON.parse(fs.readFileSync(`.tmp-claude/k7sua/ra-${k}.json`, 'utf8')))
const CAM = /pytago|đồng dạng|thal[eè]s|ta-?lét|đường trung bình|hình bình hành|hình thang|hình chữ nhật|hình thoi|hình vuông|tứ giác|\(giả thiết\)|cách đều/i
const ds = Object.entries(moi).filter(([, v]) => v.loi_giai)
const xau = ds.filter(([, v]) => CAM.test(v.loi_giai)).map(([m, v]) => m + ':' + CAM.exec(v.loi_giai)[0])
console.log('câu mới', ds.length, '| còn từ cấm:', xau.join(' ') || 'không')
const cu = (await c.query('select ma_cau, loi_giai from hinh_hoc_cau_hoi where ma_cau = any($1)', [ds.map(([m]) => m)])).rows
fs.writeFileSync('_luu-tru/du-lieu/hh-k7-loi-giai-truoc-sua-30-11.json', JSON.stringify(cu))
await c.query('begin')
let n = 0
for (const [m, v] of ds) n += (await c.query('update hinh_hoc_cau_hoi set loi_giai=$2 where ma_cau=$1 and xoa_at is null', [m, v.loi_giai])).rowCount
console.log('đã đổi', n)
await c.query(ghi ? 'commit' : 'rollback'); console.log(ghi ? 'ĐÃ GHI' : 'chạy thử (rollback)')
await c.end()
