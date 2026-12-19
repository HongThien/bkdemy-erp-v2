// Đọc lại từ kho sau khi ghi: chữ từng ý khớp bai.json, ảnh tải về khớp từng byte với anh/, chờ duyệt, chưa lời giải, câu gốc còn nguyên. Chỉ đọc.
// node --env-file=.env kho-rules/hinh/lo/k7-hk2-vao-kho/kiem-lai.mjs
import fs from 'node:fs'
import pg from 'pg'
const D=new URL('./',import.meta.url),doc=t=>JSON.parse(fs.readFileSync(new URL(t,D),'utf8')),B=new Map(doc('bai.json').map(b=>[b.id,b])),M=doc('ma.json').filter(m=>m.bai&&m.bai!=='HHB001561')
const c=new pg.Client({connectionString:process.env.DATABASE_URL,statement_timeout:40000});await c.connect();await c.query('set default_transaction_read_only=on')
const bai=new Map((await c.query('select * from hinh_hoc_bai_y where ma_bai_y=any($1) and xoa_at is null',[M.map(m=>m.bai)])).rows.map(r=>[r.ma_bai_y,r]))
const cau=new Map((await c.query('select * from hinh_hoc_cau_hoi where bai_y=any($1) and xoa_at is null',[M.map(m=>m.bai)])).rows.map(r=>[r.ma_cau,r]))
const goc=(await c.query('select count(*)::int n,count(*) filter (where xoa_at is null and not da_duyet and not rut_khoi_kho)::int nguyen from hinh_hoc_cau_hoi where ma_cau=any($1)',[M.filter(m=>m.san).map(m=>m.san[0])])).rows[0]
await c.end()
const sai=[];let y=0
for(const m of M){const b=B.get(m.id),r=bai.get(m.bai)
  if(!r||r.loi_dan!==b.loi_dan||!r.anh_de||(r.ma_cau_goc??null)!==(b.co_san?.[0]??null))sai.push(m.id+' bài')
  for(const v of b.y){const q=cau.get(m.y[v.nhan]);y++;if(!q||q.bai_y!==m.bai||q.cau_hoi_y!==v.hoi||(q.da_biet??null)!==(v.da_biet??null)||q.anh_de!==r.anh_de||q.da_duyet||q.loi_giai||q.dap_an)sai.push(m.id+v.nhan)}}
const ds=[...M];await Promise.all(Array.from({length:8},async()=>{for(let m;(m=ds.pop());){const a=Buffer.from(await(await fetch(bai.get(m.bai).anh_de)).arrayBuffer());if(!a.equals(fs.readFileSync(new URL(`anh/${m.id}.png`,D))))sai.push(m.id+' ảnh')}}))
console.log(`${M.length} bài, ${y} ý (trong kho ${cau.size}) · câu gốc còn nguyên ${goc.nguyen}/${goc.n} · sai: ${sai.join(', ')||'không'}`)
if(sai.length||y!==cau.size)process.exitCode=1
