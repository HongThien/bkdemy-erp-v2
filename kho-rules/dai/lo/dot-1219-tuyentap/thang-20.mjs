// thang-20.mjs [--ghi] — đề HSG của tuyển tập 4339 in thang 20 nhưng ghi.mjs mặc định 10 ⇒ sửa deThi.thangDiem
import pg from 'pg'; import fs from 'node:fs'
const ids = fs.readFileSync('kho-rules/dai/lo/dot-1219-hk2/da-ghi.jsonl', 'utf8').trim().split('\n').map(JSON.parse).filter((x) => /^T4339-/.test(x.ma)).map((x) => x.tai_lieu)
const c = new pg.Client({ connectionString: process.env.DATABASE_URL }); await c.connect(); await c.query('begin')
const r = await c.query(`update tai_lieu t set cau_hinh = jsonb_set(cau_hinh, '{deThi,thangDiem}', '20') where id = any($1) and cau_hinh#>>'{deThi,thangDiem}' = '10'
  and (select sum(coalesce(c.diem, p.diem_moi_cau)) from tai_lieu_phan p join tai_lieu_cau c on c.phan_id = p.id where p.tai_lieu_id = t.id) = 20`, [ids])
console.log('đổi', r.rowCount, '/', ids.length); await c.query(process.argv.includes('--ghi') ? 'commit' : 'rollback'); await c.end()
