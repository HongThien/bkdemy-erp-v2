// Dò trùng 134 bài của sách với MỌI bài khối 6–8 trong kho Hình (bài nhiều ý · câu cả bài · câu cắt rời liền mã). Chỉ đọc DB.
// So từng ý, không chỉ so cả bài; tên điểm quy về thứ tự xuất hiện nên đổi tên điểm vẫn bắt được.
// node --env-file=.env kho-rules/hinh/lo/k7-hk2-vao-kho/do-trung.mjs <tệp ra .json>
import fs from 'node:fs'
import pg from 'pg'
const D=new URL('./',import.meta.url),doc=t=>JSON.parse(fs.readFileSync(new URL(t,D),'utf8')),B=doc('bai.json'),MA=new Map(doc('ma.json').map(m=>[m.id,m]))
const c=new pg.Client({connectionString:process.env.DATABASE_URL,statement_timeout:50000});await c.connect();await c.query('set default_transaction_read_only=on')
const K=(await c.query(`select c.ma_cau,c.noi_dung,c.cau_hoi_y hoi,c.nhan_y,c.bai_y,c.dang_chinh,c.da_duyet,c.loi_giai is not null lg,c.parent_ma_cau cha,y.loi_dan,y.ma_cau_goc goc,b.khoi,
  (select count(*)::int from tai_lieu_cau t where t.ma_cau=c.ma_cau) tl
  from hinh_hoc_cau_hoi c left join hinh_hoc_bai_y y on y.ma_bai_y=c.bai_y left join hinh_hoc_bai b on b.ma_bai=c.dang_chinh
  where c.xoa_at is null and c.loai_cau='tu_luan' and coalesce(b.khoi,'7') in ('6','7','8') order by c.ma_cau`)).rows
await c.end()
// ── một "đơn vị" = một bài: {ma, dan, ys:[câu hỏi]}
const DV=[],BY={},re=/(?:^|\n|(?<=[.;:]) )\s*(?:[a-h]|[1-6])[).]\s+/
for(const k of K){if(k.bai_y){(BY[k.bai_y]??=DV[DV.push({ma:k.bai_y,kieu:'bài nhiều ý',dan:k.loi_dan,ys:[],k})-1]).ys.push(k.hoi)}
  else{const p=k.noi_dung.split(re);DV.push({ma:k.ma_cau,kieu:'cả bài',dan:p.length>1?p[0]:'',ys:p.length>1?p.slice(1):[k.noi_dung],k,roi:p.length<=2})}}
// câu cắt rời: các câu lẻ liền mã, cùng lời dẫn ⇒ ghép thành một bài
const roi=DV.filter(d=>d.roi),so=m=>+m.replace(/\D/g,'')
for(let i=0;i<roi.length;i++){const g=[roi[i]],d0=roi[i].k.noi_dung.slice(0,60);while(roi[i+1]&&so(roi[i+1].ma)-so(roi[i].ma)<=1&&roi[i+1].k.noi_dung.slice(0,60)===d0)g.push(roi[++i])
  if(g.length>1)DV.push({ma:g.map(x=>x.ma).join('+'),kieu:'cắt rời',dan:g[0].dan,ys:g.flatMap(x=>x.ys),k:g[0].k})}
// ── chữ → bộ ba từ, tên điểm quy về số thứ tự
const ch=s=>s.normalize('NFC').replace(/\\(widehat|hat|triangle|Delta|perp|parallel|cdot|d?frac|left|right|text|circ|angle|in|backslash|mathrm)/g,' $1 ').replace(/\b(Delta)\b|tam giác/g,' triangle ').replace(/\b(góc|widehat|angle|hat)\b/g,' goc ').replace(/vuông góc (với|tại)?|perp/g,' perp ').replace(/song song (với)?|parallel/g,' ss ').replace(/[Cc]hứng minh( rằng| được)?|[Tt]a có|lần lượt|đoạn thẳng|đường thẳng|cạnh/g,' ')
const bo=(dan,hoi)=>{const m={};let n=0;const tu=s=>(ch(s).match(/[\p{L}\d]+/gu)||[]).flatMap(x=>/^[A-Z]{1,4}$/.test(x)?[...x].map(c=>'@'+(m[c]??=n++)):[x.toLowerCase()]),cap=w=>{const r=new Set;for(let i=0;i+2<w.length;i++)r.add(w.slice(i,i+3).join(' '));return r};const a=tu(dan);return{dan:cap(a),y:hoi.map(h=>cap(tu(h)))}}
const chung=(a,b)=>{let n=0;for(const x of a)if(b.has(x))n++;return n}
const gop=(x)=>{const r=new Set(x.dan);for(const y of x.y)for(const t of y)r.add(t);return r}
for(const d of DV){d.b=bo(d.dan,d.ys);d.t=gop(d.b)}
const ra=[]
for(const b of B){const x=bo(b.loi_dan,b.y.map(y=>y.hoi)),t=gop(x),m=MA.get(b.id),cua=new Set([m.bai,...(b.co_san??[])].filter(Boolean))
  const l=DV.filter(d=>!cua.has(d.ma)&&!(d.k.goc&&cua.has(d.k.goc))).map(d=>{const n=chung(t,d.t);return{d,phu:n/t.size,nguoc:n/d.t.size}})
    .filter(r=>r.phu>=.45&&r.phu+r.nguoc>=1.0||r.nguoc>=.8&&r.d.t.size>25||r.phu>=.7).sort((p,q)=>q.phu+q.nguoc-p.phu-p.nguoc).slice(0,6)
  if(l.length)ra.push({id:b.id,ma:m.bai,san:b.co_san??[],de:b.loi_dan,y:b.y.map(y=>y.nhan+') '+y.hoi),ung:l.map(r=>({ma:r.d.ma,kieu:r.d.kieu,khoi:r.d.k.khoi,duyet:r.d.k.da_duyet,giai:r.d.k.lg,dang:r.d.k.dang_chinh,tl:r.d.k.tl,phu:+r.phu.toFixed(2),nguoc:+r.nguoc.toFixed(2),de:r.d.dan,y:r.d.ys}))})}
fs.writeFileSync(process.argv[2],JSON.stringify(ra,null,1));console.log(DV.length,'bài trong kho ·',ra.length,'bài sách có ứng viên ·',ra.reduce((s,r)=>s+r.ung.length,0),'cặp')
