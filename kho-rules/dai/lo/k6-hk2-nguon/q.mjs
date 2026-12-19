// Chạy câu SELECT đưa vào (DB chỉ đọc): node --env-file=.env kho-rules/dai/lo/k6-hk2-nguon/q.mjs "select …"
import pg from 'pg'
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RO || process.env.DATABASE_URL, statement_timeout: 50000 }); await c.connect(); await c.query('set default_transaction_read_only=on')
for (const s of process.argv.slice(2)) { const r = await c.query(s); for (const x of r.rows) console.log(Object.values(x).map(v => v === null ? '∅' : typeof v === 'object' ? JSON.stringify(v) : v).join(' | ')); console.log('--', r.rowCount) }
await c.end()
