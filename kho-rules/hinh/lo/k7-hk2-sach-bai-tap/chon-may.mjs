// Chọn bài cho sách bài tập: phủ tham lam, mỗi câu của chuỗi sổ tay được hỏi lại 2 lần (nhóm học sinh giỏi 1 lần). Bản máy để điều phối đọc lại, KHÔNG phải bản chốt.
//   node kho-rules/hinh/lo/k7-hk2-sach-bai-tap/chon-may.mjs
import fs from 'node:fs'
import {B,X} from '../k7-hk2-mo-hinh/kiem-xep.mjs'
export const THU_TU='A1 A2 A3 A4 A5 A6 A7 B1 B2 B3 B4 B5 B6 C1 D1 D2 E1 E2 F1 F4 F5 F6 C2 F2 F3 G1 G2 G3 A8 C3 I1 I2 I3'.split(' ')
const HSG=new Set(['A8','C3','I1','I2','I3']),can={},cua=x=>(X.get(x.id)||[]).map(o=>o.split('+').filter(k=>/^[A-GI]\d\.\d+$/.test(k)))
for(const x of B)for(const o of cua(x))for(const k of o)(can[k]??=new Set()).add(x.id)
const CAN=Object.fromEntries(Object.entries(can).map(([k,s])=>[k,Math.min(s.size,HSG.has(k.slice(0,2))?1:2)])),con={...CAN},chon=[]
const nam=x=>Math.max(...x.nguon.map(n=>+(n.nam||'2023').slice(0,4))),diem=x=>{const o=cua(x),ks=new Set(o.flat());let s=0;for(const k of ks)if(con[k]>0)s+=con[k]===CAN[k]?2.2:1
  if(!s)return 0;const la=o.filter(v=>!v.length).length;return s/Math.sqrt(o.length)-la*.5-(x.y.length<3?2:0)-(x.nghi?.25:0)+(nam(x)>=2024?.25:0)+(/Hà Nội|ha noi|HN /i.test(x.nguon.map(n=>n.ten).join(' '))?.1:0)}
for(;;){const t=B.filter(x=>!chon.includes(x)).map(x=>[diem(x),x]).sort((a,b)=>b[0]-a[0])[0];if(t[0]<=0)break;chon.push(t[1]);for(const k of new Set(cua(t[1]).flat()))con[k]--}
const bac=x=>Math.max(-1,...cua(x).flat().map(k=>THU_TU.indexOf(k.slice(0,2))))
chon.sort((a,b)=>bac(a)-bac(b))
console.log(chon.length,'bài · còn thiếu',Object.entries(con).filter(([,n])=>n>0).map(([k,n])=>k+'×'+n).join(' ')||'không')
let g='';for(const x of chon){const n=THU_TU[bac(x)];if(n!==g){g=n;console.log('\n## '+n)}
  console.log(`\n=== ${x.id} ${x.hsg?'HSG ':''}| ${x.nguon.map(n=>(n.ten.slice(0,90)+' '+n.nam+' '+n.ky)).slice(0,1)}${x.nghi?'\n!! '+x.nghi:''}\n${x.gt}`);x.y.forEach((y,i)=>console.log(`${y}  {${X.get(x.id)[i]}}`))}
