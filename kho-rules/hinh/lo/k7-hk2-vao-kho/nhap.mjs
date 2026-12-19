// Ghi sách bài tập Hình 7 HK2 vào kho Hình, bài chờ HH07000000, CHỜ DUYỆT, KHÔNG lời giải (Thùy 19/12 "Duyệt, ghi kho").
// Luật số 0 (spec-hinh §A3): một bài toán một bản gốc. Bài đã nằm trong đề thi ở kho (co-san.json) ⇒ KHÔNG tạo câu gốc thứ hai:
//   dựng bài nhiều ý trỏ về câu đó (ma_cau_goc); màn kho tự ẩn câu cả bài khi đã có bản tách ý. Câu gốc không bị sửa.
//   Bài có sẵn bản tách ý (HHB…) hoặc bản đã có lời giải ⇒ chỉ trỏ, không ghi.
// Mặc định chạy thử (rollback). node --env-file=.env kho-rules/hinh/lo/k7-hk2-vao-kho/nhap.mjs [--ghi]   · SOAT=<tệp> để lưu đề đã ghép
import fs from 'node:fs'
import pg from 'pg'
const DAY=new URL('./',import.meta.url),GHI=process.argv.includes('--ghi'),DICH='HH07000000',TEP=new URL('ma.json',DAY)
const B=JSON.parse(fs.readFileSync(new URL('bai.json',DAY),'utf8'))
if(new Set(B.map(b=>b.id)).size!==B.length)throw Error('trùng mã bài')
if(GHI&&fs.existsSync(TEP)){console.error('❌ đã có ma.json, lô này đã ghi rồi');process.exit(1)}
const c=new pg.Client({connectionString:process.env.DATABASE_URL,statement_timeout:50000});await c.connect()
await c.query('begin')
try{
  const goc=new Map((await c.query(`select c.ma_cau,c.dang_chinh,c.bai_y,c.da_duyet,c.loi_giai is not null co_giai,c.xoa_at,c.loai_cau,
      (select ma_bai_y from hinh_hoc_bai_y y where y.ma_cau_goc=c.ma_cau and y.xoa_at is null) da_tach
    from hinh_hoc_cau_hoi c where c.ma_cau=any($1)`,[B.flatMap(b=>b.co_san??[])])).rows.map(r=>[r.ma_cau,r]))
  const trung=(await c.query('select ma_bai_y,loi_dan from hinh_hoc_bai_y where xoa_at is null and loi_dan=any($1)',[B.map(b=>b.loi_dan)])).rows
  for(const r of trung)console.log('· lời dẫn giống hệt bài nhiều ý đã có:',r.ma_bai_y,'–',B.filter(b=>b.loi_dan===r.loi_dan).map(b=>b.id).join(','))
  let tt=(await c.query('select coalesce(max(thu_tu),0)::int n from hinh_hoc_bai_y where dang_chinh=$1',[DICH])).rows[0].n
  const ma=[],dem={moi:0,noi:0,tro:0}
  for(const b of B){
    const chung={id:b.id,nhom:b.nhom,nguon:b.nguon},g=b.co_san?.[0]
    if(g?.startsWith('HHB')){
      if(!(await c.query('select 1 from hinh_hoc_bai_y where ma_bai_y=$1 and xoa_at is null',[g])).rowCount)throw Error(`${b.id}: không còn ${g}`)
      const y=(await c.query('select nhan_y,ma_cau from hinh_hoc_cau_hoi where bai_y=$1 and xoa_at is null order by nhan_y',[g])).rows
      ma.push({...chung,bai:g,san:b.co_san,y:Object.fromEntries(y.map(r=>[r.nhan_y,r.ma_cau]))});dem.tro++;continue}
    if(g){for(const m of b.co_san){const r=goc.get(m);if(!r||r.xoa_at||r.bai_y||r.da_tach||r.da_duyet||r.loai_cau!=='tu_luan')throw Error(`${b.id}: ${m} không còn ở trạng thái lúc đối chiếu ${JSON.stringify(r)}`)}
      if(goc.get(g).co_giai){ma.push({...chung,bai:null,san:b.co_san,ghi:'câu có sẵn lời giải cả bài, chưa tách ý',y:{}});dem.tro++;continue}
      if(goc.get(g).dang_chinh!==DICH)throw Error(`${b.id}: ${g} đã ở bài học ${goc.get(g).dang_chinh}`)}
    const by=(await c.query('insert into hinh_hoc_bai_y (dang_chinh,loi_dan,ma_cau_goc,thu_tu) values ($1,$2,$3,$4) returning ma_bai_y',[DICH,b.loi_dan,g??null,++tt])).rows[0].ma_bai_y,y={}
    for(const[i,v]of b.y.entries())y[v.nhan]=(await c.query(`insert into hinh_hoc_cau_hoi (dang_chinh,bai_y,nhan_y,cau_hoi_y,da_biet,noi_dung,thu_tu,loai_cau,nguon,nguon_giai,da_duyet)
      values ($1,$2,$3,$4,$5,$4,$6,'tu_luan','de_thi','ai',false) returning ma_cau`,[DICH,by,v.nhan,v.hoi,v.da_biet??null,i+1])).rows[0].ma_cau
    ma.push({...chung,bai:by,...(b.co_san?{san:b.co_san}:{}),y});dem[g?'noi':'moi']++}
  const ghi=new Map(ma.filter((m,i)=>!B[i].co_san||(m.bai&&!B[i].co_san[0].startsWith('HHB'))).map(m=>[m.bai,B.find(b=>b.id===m.id)]))
  const r=(await c.query('select c.*,b.loi_dan,b.ma_cau_goc from hinh_hoc_cau_hoi c join hinh_hoc_bai_y b on b.ma_bai_y=c.bai_y where b.ma_bai_y=any($1) order by c.bai_y,c.thu_tu',[[...ghi.keys()]])).rows,loi=[]
  for(const x of r){const b=ghi.get(x.bai_y),v=b.y.find(v=>v.nhan===x.nhan_y)
    if(x.da_duyet||x.loi_giai||x.dap_an||x.dang_chinh!==DICH||x.loi_dan!==b.loi_dan||x.cau_hoi_y!==v?.hoi||!x.noi_dung.startsWith(x.loi_dan)||!x.noi_dung.endsWith(x.cau_hoi_y)||(x.ma_cau_goc??null)!==(b.co_san?.[0]??null))loi.push(x.ma_cau)}
  const can=[...ghi.values()].reduce((s,b)=>s+b.y.length,0)
  if(loi.length||r.length!==can)throw Error(`đọc lại lệch: ${r.length}/${can} ý, sai: ${loi.join(',')}`)
  if(process.env.SOAT)fs.writeFileSync(process.env.SOAT,JSON.stringify(r.map(x=>({id:ghi.get(x.bai_y).id,y:x.nhan_y,hoi:x.cau_hoi_y,gt:x.gia_thiet_them,biet:x.da_biet,de:x.noi_dung})),null,1))
  if(GHI){await c.query('commit');fs.writeFileSync(TEP,JSON.stringify(ma,null,1))}else await c.query('rollback')
  console.log(`${GHI?'ĐÃ GHI':'CHẠY THỬ (đã hoàn lại)'}: ${dem.moi} bài mới + ${dem.noi} bài tách ý từ câu có sẵn = ${ghi.size} bài, ${r.length} ý → ${DICH} · chỉ trỏ ${dem.tro}`)
}catch(e){await c.query('rollback');console.error('❌',e.message);process.exitCode=1}finally{await c.end()}
