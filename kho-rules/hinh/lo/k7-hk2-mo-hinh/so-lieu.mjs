// Số đếm cho trang duyệt Hình 7 HK2, tính từ bai-chot.json + xep.txt.  Chạy thẳng thì in tóm tắt.
import {B as B0,X} from './kiem-xep.mjs'
// Chỉ tính bài Hình thật: từ 3 ý trở lên (Thùy 19/12)
export const B=B0.filter(b=>b.y.length>=3),soBai0=B0.length
import {MO_HINH} from './de-xuat.data.mjs'
export {X,MO_HINH}
export const NH=MO_HINH.flatMap(m=>m.nhom),bai=new Map(B.map(b=>[b.id,b]))
// mã câu của từng ý, 'G.?' = ý riêng của nhóm đứng trước, null = chưa xếp
export const Y=new Map(B0.map(b=>{let g=null;return[b.id,X.get(b.id).map(o=>o.split('+').map(k=>{if(/^[A-I]\d/.test(k)){g=k.split('.')[0];return k}return k==='?'&&g?g+'.?':null}).filter(Boolean))]}))
export const D=new Map();for(const b of B0)for(const n of b.nguon){if(!D.has(n.de))D.set(n.de,{id:n.de,ky:n.ky,nam:n.nam,ten:n.ten,loai:/^HSG/.test(n.ky)?'HSG':/^d[cg]\d/.test(n.de)?'DC':/^KS/.test(n.ky)?'KS':n.ky,hn:/h(à|a)[ -]?n(ộ|o)i/i.test([n.ten,n.link,n.de].join(' ')),bai:new Set()});D.get(n.de).bai.add(b.id)}
export const soTep=D.size
// Một đề có thể nằm ở hai nguồn hoặc nhiều mã đề ⇒ gộp khi có bài trùng hẳn + cùng loại, cùng năm + tên trường chung chữ (đề cương: chung tên trường và ≥4 bài, khác năm vẫn gộp)
const BO=new Set('hoc toan nam truong thcs kiem tra giua cuoi mon lop thoi gian phut dao tao phong giao duc ubnd quan huyen tlmt ten khong phat noi lam bai diem chinh thuc chat luong danh gia tap cuong gddt thi ngay khao sat hsg gioi sinh tinh thanh pho cua theo'.split(' '))
const chu=d=>new Set((d.ten||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>2&&!BO.has(w)&&!/^\d+$/.test(w)))
{const L=[...D.values()],g=new Map(L.map(d=>[d.id,d])),goc=d=>{while(g.get(d.id)!==d)d=g.get(d.id);return d}
for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],n=[...a.bai].filter(x=>b.bai.has(x)).length;if(!n||a.loai!==b.loai||(a.loai==='DC'?n<4:a.nam!==b.nam))continue;const A=chu(a),Z=chu(b);if([...A].some(x=>Z.has(x))||(!A.size&&!Z.size)){const x=goc(a),y=goc(b);if(x!==y)g.set(y.id,x)}}
const hop=new Map();for(const d of L){const r=goc(d),h=hop.get(r.id)||{...r,bai:new Set(),tep:0,hn:false};d.bai.forEach(x=>h.bai.add(x));h.tep++;h.hn||=d.hn;hop.set(r.id,h)}for(const h of hop.values())h.bai=new Set([...h.bai].filter(x=>bai.has(x)))
for(const d of L)D.set(d.id,hop.get(goc(d).id))}
export const DE=[...new Set(D.values())].filter(d=>d.bai.size),LOAI={GK2:'Giữa kì',CK2:'Cuối kì',HSG:'Học sinh giỏi',DC:'Đề cương',KS:'Khảo sát'}
export const tong=Object.fromEntries(Object.keys(LOAI).map(l=>[l,DE.filter(d=>d.loai===l).length]))
const gBai=id=>new Set(Y.get(id).flat().map(k=>k.split('.')[0]))
export const G={},C={}
for(const[g]of NH){const ds=B.filter(b=>gBai(b.id).has(g)).map(b=>b.id),co=DE.filter(d=>[...d.bai].some(i=>ds.includes(i)));G[g]={bai:ds,de:co.length,...Object.fromEntries(Object.keys(LOAI).map(l=>[l,co.filter(d=>d.loai===l).length])),hn:co.filter(d=>d.hn&&/K2/.test(d.loai)).length}}
for(const b of B){const y=Y.get(b.id);y.forEach((ks,i)=>ks.forEach(k=>{const c=C[k]??={bai:new Set(),dau:0,giua:0,cuoi:0};if(!c.bai.has(b.id)){c.bai.add(b.id);c[i===0?'dau':i===y.length-1?'cuoi':'giua']++}}))}
export const ky=DE.filter(d=>/K2/.test(d.loai)),hnKy=ky.filter(d=>d.hn)
// phủ: đề kì mà MỌI ý Hình tự luận nằm trong chuỗi của tập mô hình S
const trong=(d,S)=>[...d.bai].every(i=>Y.get(i).every(ks=>ks.length&&ks.every(k=>!k.endsWith('?')&&(k[0]==='H'||S.includes(k[0])))))
export const phu=(S,tap=ky)=>tap.filter(d=>trong(d,S)).length
// ý cuối của bài cuối trong mỗi đề kì không đọc được thứ tự bài, nên lấy ý cuối của bài nhiều ý nhất
export const cuoi={};for(const d of ky){const b=[...d.bai].map(i=>bai.get(i)).sort((a,b)=>b.y.length-a.y.length)[0],k=Y.get(b.id).at(-1)[0]||'X';cuoi[k]=(cuoi[k]||0)+1}
export const yTong=B.reduce((a,b)=>a+b.y.length,0),yRieng=[...Y].filter(([i])=>bai.has(i)).flatMap(([i,y])=>y.filter(k=>k.some(z=>z.endsWith('?'))).map(()=>i)),yX=[...Y].filter(([i])=>bai.has(i)).flatMap(([i,y])=>y.filter(k=>!k.length).map(()=>i))
if(process.argv[1]?.endsWith('so-lieu.mjs')){
  console.log('tệp',soTep,'đề',DE.length,tong,'đề kì',ky.length,'HN',hnKy.length,'ý',yTong,'riêng',yRieng.length,'chưa xếp',yX.length)
  let S=[];for(const m of'ABCDEFGI'){S.push(m);process.stdout.write(m+':'+phu(S)+'/'+phu(S,hnKy)+' ')}console.log('của',ky.length,hnKy.length)
  let con=[...'ABCDEFGI'],T=[];while(con.length){const b=con.map(m=>[phu([...T,m]),m]).sort((a,b)=>b[0]-a[0])[0];T.push(b[1]);con=con.filter(x=>x!==b[1]);process.stdout.write('+'+b[1]+' '+b[0]+' ')}console.log()
  for(const[g]of NH)console.log(g,JSON.stringify({...G[g],bai:G[g].bai.length}),NH.find(n=>n[0]===g)[3].map((_,i)=>{const c=C[g+'.'+(i+1)];return`${i+1}:${c.bai.size}(${c.dau}/${c.giua}/${c.cuoi})`}).join(' '),'?',C[g+'.?']?.bai.size||0)
  console.log('ý cuối:',Object.entries(cuoi).sort((a,b)=>b[1]-a[1]).slice(0,25).map(x=>x.join(':')).join(' '))
  const cap={};for(const b of B){const g=[...gBai(b.id)].sort();for(const x of g)for(const z of g)if(x<z)cap[x+'+'+z]=(cap[x+'+'+z]||0)+1}console.log('đi cùng',Object.entries(cap).sort((a,b)=>b[1]-a[1]).slice(0,14).map(x=>x.join(':')).join(' '))
}
