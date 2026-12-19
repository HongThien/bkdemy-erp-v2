// Nối DB CHỈ ĐỌC (giao dịch read only) cho các bước Đại 9 học kì 2.
import pg from 'pg'
import fs from 'node:fs'
export async function mo() {
  const env = fs.readFileSync('.env', 'utf8').match(/^\s*DATABASE_URL\s*=\s*(.+?)\s*$/m)[1].replace(/^["']|["']$/g, '')
  const c = new pg.Client({ connectionString: process.env.DATABASE_URL_RO ?? env }); await c.connect()
  await c.query('begin read only'); await c.query(`set local statement_timeout='180s'`)
  return { q: async (s, p) => (await c.query(s, p)).rows, dong: async () => { await c.query('rollback'); await c.end() } }
}
