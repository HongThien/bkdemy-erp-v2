// Bước 7 (spec-hinh §A6b.5): đổi 134 bài của sách bài tập Hình 7 HK2 thành bai.json + anh/<mã bài>.png. Chỉ đọc tệp, không đụng DB.
// node kho-rules/hinh/lo/k7-hk2-vao-kho/chuan-bi.mjs [--bang <thư mục bảng ảnh>]
import fs from 'node:fs'
import {HINH,LO} from '../k7-hk2-so-tay/may.mjs'
import {MOI} from '../k7-hk2-so-tay/nhom.mjs'
import {KQ} from '../k7-hk2-so-tay/thu-cau.mjs'
import {NHOM,loi} from '../k7-hk2-sach-bai-tap/cong-cu.mjs'
import '../k7-hk2-sach-bai-tap/thu.mjs'
import {nguon} from '../k7-hk2-sach-bai-tap/nguon.mjs'
if(loi.length||KQ.sai.length||Object.keys(LO).length){console.log('Sách còn chỗ sai, dừng');process.exit(1)}
const DAY=new URL('./',import.meta.url),i=process.argv.indexOf('--bang'),bang=i>0?process.argv[i+1]:null
const doc=(t,m)=>fs.existsSync(new URL(t,DAY))?JSON.parse(fs.readFileSync(new URL(t,DAY),'utf8')):m
const CO=doc('co-san.json',{}),DB=doc('da-biet.json',{})
// Chữ: dọn y như trên trang sách (xem.mjs); thêm: mỗi điểm một công thức riêng, phân số dfrac
const don=s=>{const x=s.replace(/\s+/g,' ').replace(/ ([;,.:?])/g,'$1').replace(/(Chứng minh|Chứng minh rằng|Chứng minh được):/g,'$1').replace(/minh Ba điểm/g,'minh ba điểm').replace(/minh Đường/g,'minh đường').replace(/minh Tam giác/g,'minh tam giác').replace(/\$3\$ điểm|3 điểm/g,'ba điểm')
  .replace(/\\,\s*cm\b/g,'\\text{ cm}').replace(/\\widehat ([A-Z])/g,'\\widehat{$1}').replace(/\\frac/g,'\\dfrac').replace(/\$([A-Z](?:\s*,\s*[A-Z])+)\$/g,(_,d)=>d.split(',').map(p=>`$${p.trim()}$`).join(', ')).trim().replace(/[;:]$/,'');return/[.?]$/.test(x)?x:x+'.'}
const ngoai=t=>t.replace(/\$[^$]*\$/g,' ')
const soi=x=>{const l=[];if(/(Chứng minh|Tính|Tìm|So sánh) /.test(x.loi_dan))l.push('lời dẫn lẫn câu hỏi')
  for(const t of[x.loi_dan,...x.y.map(v=>v.hoi),...x.y.map(v=>v.da_biet??'.')]){const n=ngoai(t),c=(t.match(/\$[^$]*\$/g)??[]).join(' ')
    if((t.match(/\$/g)||[]).length%2)l.push('lẻ dấu $')
    if(/[{}\\^=<>]/.test(n)||/(^|[\s(,])[A-Z][A-Z0-9']*(?=[\s,.;)])/.test(n))l.push('chữ ngoài công thức: '+t.slice(0,160))
    if(/[À-ỹ]/.test(c.replace(/\\text\{[^}]*\}/g,'')))l.push('chữ Việt trong công thức: '+t.slice(0,120))
    if(/[∠△⊥∽°√²≠∥]|\/\//.test(t))l.push('kí hiệu chưa gõ công thức: '+t.slice(0,120))
    if(!/[.?]$/.test(t))l.push('thiếu chấm cuối')}
  for(const v of x.y)if(!/[Cc]hứng minh|[Tt]ính|[Tt]ìm|[Ss]o sánh|\?|là tam giác gì|Xác định vị trí/.test(v.hoi))l.push(`ý ${v.nhan} không có câu hỏi: ${v.hoi}`)
  return l}
const B=[],LOI=[]
for(const n of NHOM)for(const b of n.bai){
  const gt=b.gt.replace(/\s*Chứng minh(?: rằng)?\s*:?\s*$/,'')
  const y=b.y.map(v=>{const h=/^\$[^$]+\$(?!.*(Chứng minh|So sánh|Tính|không\?)).*$/.test(v.chu)?'Chứng minh '+v.chu:v.chu,d=DB[b.id]?.[v.ten];return{nhan:v.ten,hoi:don(h),...(d?{da_biet:d}:{}),nang_cao:v.sao,cau_so_tay:v.nhan}})
  const x={id:b.id,nhom:MOI[n.id],nguon:nguon(b.k),co_san:CO[b.id]??null,loi_dan:don(gt),y},l=soi(x)
  if(l.length)LOI.push(`${b.id}: ${l.join(' · ')}`)
  B.push({...x,hinh:b.hinh})}
for(const k of Object.keys(CO))if(!B.some(b=>b.id===k))LOI.push('co-san có mã lạ '+k)
fs.writeFileSync(new URL('bai.json',DAY),JSON.stringify(B.map(({hinh,...b})=>b),null,1))
console.log(`${B.length} bài, ${B.reduce((t,b)=>t+b.y.length,0)} ý · đã có ${B.filter(b=>b.co_san).length} · mới ${B.filter(b=>!b.co_san).length}`)
console.log(LOI.length?'CÒN NHẮC\n  '+LOI.join('\n  '):'Chữ: không còn nhắc')
// Ảnh: gấp đôi cỡ SVG, nền trắng; bỏ chấm ở tên tia (chữ thường) như trên trang
const svg=B.map(b=>{const s=HINH[b.hinh],ch=[...s.matchAll(/<text[^>]*>([A-Za-z])<\/text>/g)].map(x=>x[1]),c=[...s.matchAll(/<circle[^>]*r="2.8"[^>]*\/>/g)].map(x=>x[0])
  if(ch.length!==c.length)throw Error('chấm khác chữ '+b.id)
  let r=s;ch.forEach((x,j)=>{if(/[a-z]/.test(x))r=r.replace(c[j],'')})
  const[,w,h]=r.match(/viewBox="\S+ \S+ (\S+) ([\d.]+)"/)
  r=r.replace(/^[^<]*<svg[^>]*>/,t=>t.replace(/ (width|height|xmlns)="[^"]*"/g,'').replace('<svg',`<svg xmlns="http://www.w3.org/2000/svg" width="${+w*2}" height="${+h*2}"`))
  return{id:b.id,w:Math.ceil(+w),h:Math.ceil(+h),g:r}})
const{default:pp}=await import('puppeteer-core'),br=await pp.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:'new',args:['--disable-gpu']})
try{
  const t=await br.newPage(),ra=await t.evaluate(async ds=>{
    const anh=async g=>{const i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(g);await i.decode();return i}
    const ve=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);f(x);return c.toDataURL('image/png').split(',')[1]}
    const im=[],hinh=[],bang=[]
    for(const o of ds){const i=await anh(o.g);im.push(i);hinh.push(ve(o.w*2,o.h*2,x=>x.drawImage(i,0,0,o.w*2,o.h*2)))}
    for(let i=0;i<ds.length;i+=15)bang.push(ve(1500,900,x=>{x.fillStyle='#000';x.font='bold 16px sans-serif';ds.slice(i,i+15).forEach((o,j)=>{const X=j%5*300,Y=Math.floor(j/5)*300,r=Math.min(290/o.w,270/o.h);x.fillText(o.id,X+6,Y+18);x.drawImage(im[i+j],X+5,Y+24,o.w*r,o.h*r)})}))
    return{hinh,bang}},svg)
  const RA=new URL('anh/',DAY);fs.mkdirSync(RA,{recursive:true})
  ra.hinh.forEach((b,j)=>fs.writeFileSync(new URL(svg[j].id+'.png',RA),Buffer.from(b,'base64')))
  if(bang){fs.mkdirSync(bang,{recursive:true});ra.bang.forEach((b,j)=>fs.writeFileSync(`${bang}/bang-${j+1}.png`,Buffer.from(b,'base64')))}
  console.log(ra.hinh.length,'ảnh')
}finally{await br.close()}
