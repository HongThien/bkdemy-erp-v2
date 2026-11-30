import pg from 'pg'; import fs from 'fs'
const GHI = process.argv.includes('--ghi')
const env = Object.fromEntries(fs.readFileSync('.env','utf8').split(/\r?\n/).filter(l=>/^[A-Z_]+=/.test(l)).map(l=>[l.slice(0,l.indexOf('=')),l.slice(l.indexOf('=')+1).replace(/^"|"$/g,'')]))
const j = JSON.parse(fs.readFileSync('C:/Users/Admin/bk-kho-lam-viec/tlt/out/ly-thuyet.json','utf8'))
const c = new pg.Client({connectionString: env.DATABASE_URL}); await c.connect()
await c.query('begin')
let n=0, d=0, bo=[]
for (const [id,v] of Object.entries(j.nhom)) { if(!v.ly_thuyet) continue
  const r = await c.query(`update dai_bdm_nhom set ly_thuyet=$2, updated_at=now() where id=$1 and chu_de_id='NCD00273' and coalesce(ly_thuyet,'')=''`,[id,v.ly_thuyet]); n+=r.rowCount; if(!r.rowCount) bo.push(id) }
for (const [id,v] of Object.entries(j.dang)) { if(!v.ly_thuyet && !v.vi_du) continue
  const r = await c.query(`update dai_bdm_dang_bai d set ly_thuyet=case when coalesce(d.ly_thuyet,'')='' then $2 else d.ly_thuyet end, vi_du=case when coalesce(d.vi_du,'')='' then $3 else d.vi_du end, updated_at=now() from dai_bdm_nhom n where d.id=$1 and n.id=d.nhom_id and n.chu_de_id='NCD00273'`,[id,v.ly_thuyet||'',v.vi_du||'']); d+=r.rowCount; if(!r.rowCount) bo.push(id) }
console.log('nhom',n,'dang',d,'bo',bo)
await c.query(GHI?'commit':'rollback'); console.log(GHI?'COMMIT':'ROLLBACK'); await c.end()
