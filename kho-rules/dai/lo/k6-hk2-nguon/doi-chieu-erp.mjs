// Mọi tài liệu khối 6 trên ERP, học kì 2 (chỉ đọc). node --env-file=.env …/doi-chieu-erp.mjs
import pg from 'pg'
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RO || process.env.DATABASE_URL, statement_timeout: 50000 }); await c.connect(); await c.query('set default_transaction_read_only=on')
const q = async (s) => (await c.query(s)).rows
console.table(await q(`select loai, count(*)::int n from tai_lieu where khoi::text='6' group by 1 order by 2 desc`))
for (const r of await q(`select t.id,t.loai,t.ten,(select count(*)::int from tai_lieu_phan p join tai_lieu_cau x on x.phan_id=p.id where p.tai_lieu_id=t.id) n from tai_lieu t where khoi::text='6' and (ten ~* '(kì|kỳ) ?(2|II)|hk ?2|gk ?2|ck ?2|cuối năm' ) order by ten`)) console.log(r.id.slice(0, 8), r.loai, r.n, r.ten)
await c.end()
