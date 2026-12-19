// Chạy một câu SELECT (chỉ đọc): node q.mjs "<sql>"  — chạy từ thư mục gốc repo
import pg from 'pg'
import fs from 'node:fs'
const env = fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RO ?? env }); await c.connect()
await c.query('begin read only'); await c.query(`set local statement_timeout='120s'`)
const r = await c.query(process.argv[2]); console.log(JSON.stringify(r.rows, null, process.argv[3] ? 1 : 0)); await c.query('rollback'); await c.end()
