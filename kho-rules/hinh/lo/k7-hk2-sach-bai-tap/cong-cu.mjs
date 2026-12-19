// Khai báo bài cho SÁCH BÀI TẬP Hình 7 HK2: mã nguồn · câu sổ tay của từng ý · cách dựng điểm · nét vẽ.
// Nhãn từng ý, phân cách bằng |  :  A1.2 = đúng câu A1.2 của sổ tay · ~A1.2 = làm được từ câu đó · =chữ = kiến thức ở Phần 1–4 · - = chỉ có ở sách · thêm * = ý nâng cao. Nhiều câu thì cách nhau bằng dấu phẩy.
// Dựng điểm: "can A B C 2 3; M=giua B C; E=chan M A B" – tên chữ thường là điểm phụ, không hiện (hiện thì thêm +x trong nét vẽ).
// Nét vẽ: ABC = tam giác chính · AM = đoạn · #AEM = góc vuông · =MB,MC = cùng độ dài · ^BAM,CAM = cùng số đo.
import {readFileSync} from 'node:fs'
import * as m from '../k7-hk2-so-tay/may.mjs'
const KHO=Object.fromEntries(JSON.parse(readFileSync(new URL('../k7-hk2-loc-trung/bai-chot.json',import.meta.url),'utf8')).map(b=>[b.id,b]))
export const NHOM=[],loi=[]
let g=null
export const nhom=id=>NHOM.push(g={id,bai:[]})
const so=s=>{const v=Function('const{sqrt,tan,sin,cos,hypot}=Math,d=Math.PI/180;return '+s)();if(!Number.isFinite(v))throw Error('số '+s);return v}
const HAM=new Set('chan cat dx dxd ss vg pg'.split(' '))
export function dung(lenh){
  const P={},p=n=>{if(!P[n])throw Error('chưa dựng '+n);return P[n]}
  for(const c of lenh.split(';').map(x=>x.trim()).filter(Boolean)){
    const w=c.split(/\s+/)
    if(!c.includes('=')){const[k,a,b,e]=w,s=w.slice(4).map(so)
      if(k==='can')P[a]=[0,s[1]],P[b]=[-s[0],0],P[e]=[s[0],0]                         // cân tại đỉnh đầu: nửa đáy, chiều cao
      else if(k==='r')P[a]=[0,0],P[b]=[0,s[0]],P[e]=[s[1],0]                          // vuông tại đỉnh đầu
      else if(k==='tg')P[a]=[s[0],s[1]],P[b]=[0,0],P[e]=[s[2],0]
      else if(k==='gg'){const r=Math.PI/180,l=s[2]*Math.sin(s[1]*r)/Math.sin((s[0]+s[1])*r);P[a]=[l*Math.cos(s[0]*r),l*Math.sin(s[0]*r)],P[b]=[0,0],P[e]=[s[2],0]}
      else throw Error('lệnh lạ '+c);continue}
    const i=c.indexOf('='),ten=c.slice(0,i).trim(),ve=c.slice(i+1).trim(),[f,...a]=ve.split(/\s+/)
    if(/^\S+,\S+$/.test(ve)){P[ten]=ve.split(/,(?![^(]*\))/).map(so);continue}
    const t=a.filter(x=>!P[x]),q=a.filter(x=>P[x]).map(p)
    if(t.some(x=>!/^[-.\d(]/.test(x)))throw Error('chưa dựng '+t+' trong '+c)
    P[ten]=f==='giua'?m.giua(q[0],q[1],t[0]?so(t[0]):.5):f==='tren'?m.tren(q[0],q[1],m.d(q[2],q[3])):f==='keo'?m.giua(q[0],q[1],1+m.d(q[2],q[3])/m.d(q[0],q[1]))
      :f==='css'?m.cat(q[0],m.ss(q[0],q[1],q[2]),q[3],q[4]):f==='cvg'?m.cat(q[0],m.vg(q[0],q[1],q[2]),q[3],q[4]):f==='cpg'?m.cat(q[1],m.pg(q[0],q[1],q[2]),q[3],q[4])
      :f==='tt'?[0,1].map(j=>(q[0][j]+q[1][j]+q[2][j])/3):f==='quay'?m.quay(q[0],q[1],+t[0]):HAM.has(f)?m[f](...q):(()=>{throw Error('phép dựng lạ '+f)})()
    if(P[ten].some(v=>!Number.isFinite(v)))throw Error('điểm hỏng '+ten)}
  return P}
const co=(P,tl)=>{if(!tl)return P;const[s,l]=tl.split(' '),k=so(l)/m.d(P[s[0]],P[s[1]]);return Object.fromEntries(Object.entries(P).map(([n,v])=>[n,m.nh(v,k)]))}
// o: sua [[cũ, mới]] · y (thay cả danh sách ý) · rieng {d:'lệnh đầu thay thế khi thử ý d'} · tl 'BM 6' (phóng hình cho BM dài 6) · cao · huong 'A:90' · nghi (chỗ đề gốc mất chữ, đã điền lại)
export function B(id,nhan,lenh,net,o={}){
  const k=KHO[id];if(!k)throw Error('không có bài '+id)
  if(NHOM.some(n=>n.bai.some(b=>b.id===id)))loi.push('lặp bài '+id)
  try{
  let gt=k.gt,y=(o.y??k.y).map(x=>x.replace(/^([a-h]\*?\)|\d\)|[a-h]\.|\d\.)\s*/,''))
  for(const[a,b]of o.sua??[]){let n=0;const r=x=>x.includes(a)?(n++,x.split(a).join(b)):x;gt=r(gt);y=y.map(r);if(!n)loi.push(`${id}: không thấy "${a}"`)}
  const t=nhan.split('|').map(x=>x.trim());if(t.length!==y.length)throw Error(`${y.length} ý mà ${t.length} nhãn`)
  const P=co(dung(lenh),o.tl),w=net.trim().split(/\s+/),lay=r=>w.filter(x=>r.test(x)),bo=x=>x.slice(1),tam=lay(/^[A-Z]{3}$/)
  const hien=[...Object.keys(P).filter(n=>/^[A-Z]$/.test(n)),...lay(/^\+/).map(bo)],hg=Object.fromEntries((o.huong||'').split(' ').filter(Boolean).map(x=>x.split(':')))
  m.hinh('b-'+id,P,hien.map(n=>hg[n]?n+':'+hg[n]:n).join(' '),{tam:tam.join(' '),doan:lay(/^[A-Za-z][A-Za-z]$/).join(' '),vuong:lay(/^#/).map(bo).join(' '),gach:lay(/^=/).map(x=>bo(x).replace(/,/g,' ')),goc:lay(/^\^/).map(x=>bo(x).replace(/,/g,' ')),cao:o.cao??270,rong:o.rong??300,r:o.r??20})
  const rieng=Object.fromEntries(Object.entries(o.rieng??{}).map(([e,d0])=>[e,co(dung(d0+lenh.slice(lenh.indexOf(';'))),o.tl)]))
  g.bai.push({id,k,gt,P,tam:tam[0],rieng,lenh,net,tl:o.tl,huong:o.huong,rg:o.rieng,nghi:o.nghi,hinh:'b-'+id,y:y.map((chu,i)=>({ten:'abcdefgh'[i],chu:chu.trim(),sao:t[i].includes('*'),nhan:t[i].replace('*','').split(',').map(x=>x.trim()).filter(Boolean)}))})
  }catch(e){loi.push(`${id}: ${e.message}`)}
}
