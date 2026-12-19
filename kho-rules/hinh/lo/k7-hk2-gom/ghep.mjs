// Ghép kết quả các trạm → bai.json (mọi bài Hình HK2 lớp 7, kèm mọi đề có bài đó) + phu.md (bảng phủ).
// node kho-rules/hinh/lo/k7-hk2-gom/ghep.mjs <a.json thô> <chon2.json>
import fs from 'node:fs'
const W='C:/Users/Admin/bk-kho-lam-viec/giao/k7-hk2/',doc=f=>JSON.parse(fs.readFileSync(f,'utf8'))
const tho=new Map(doc(process.argv[2]).map(x=>[x.id,x])),de=new Map(doc(process.argv[3]).map(x=>[x.ma,x]))
const ky=m=>/^(gk|dg)/.test(m)?'GK2':'CK2',nam=t=>{const m=String(t).match(/20(2[2-6])\s*[-–— ]+\s*20(2[3-7])/);return m?`20${m[1]}-20${m[2]}`:''}
let A=[]
for(const t of['t1','t2','t3','t4','q1','q2','q3'])for(const b of doc(W+`ra/${t}.json`).bai){
  let nguon;if(t[0]=='t'){const x=tho.get(b.id.replace(/[b-z]$/,''));nguon=[x,...x.them].map(n=>({de:n.de,ten:n.nguon,ky:n.ky,nam:nam(n.nguon)||(de.get(n.de)?.nam?`${de.get(n.de).nam}-${+de.get(n.de).nam+1}`:''),trang:n.trang??null,link:n.link}))}
  else{const x=de.get(b.de||b.id.split('.')[0]);nguon=[{de:x.ma,ten:'HN '+x.ten.replace(/-/g,' '),ky:ky(x.ma),nam:nam(x.ten),trang:b.trang}]}
  const bo=!b.gt&&!(b.y||[]).length;A.push({id:b.id,hsg:nguon.every(n=>n.ky=='HSG7'),gt:b.gt||'',y:b.y||[],hinh:b.hinh||'',ngoai:b.ngoai||'',nghi:b.nghi||'',nguon,bo})}
const tu=s=>s.replace(/\\(triangle|Delta)/g,' tam giác ').replace(/\\perp/g,' vuông góc ').replace(/\\parallel/g,' song song ').replace(/\\widehat/g,' góc ').replace(/\\[a-z]+/g,' ').split(/[^\p{L}]+/u).filter(Boolean).map(w=>/^[A-ZĐ]+$/.test(w)?w:w.toLowerCase())
// chữ ký không phụ thuộc tên điểm: thay tên điểm theo thứ tự xuất hiện
const gr=b=>{const m=new Map(),w=tu(b.gt+' '+b.y.join(' ')).map(x=>/^[A-ZĐ]+$/.test(x)?[...x].map(c=>{if(!m.has(c))m.set(c,m.size);return String.fromCharCode(97+m.get(c))}).join('').toUpperCase():x),o=new Set();for(let i=0;i+1<w.length;i++)o.add(w[i]+' '+w[i+1]);return o}
const J=(a,b)=>{let c=0;for(const w of a)if(b.has(w))c++;return c/(a.size+b.size-c)}
const G=[];A=A.filter(x=>!x.bo);A.sort((a,b)=>!!a.nghi-!!b.nghi||b.y.length-a.y.length)
for(const x of A){const g=gr(x);let best=null,s=0;for(const y of G){const v=J(g,y.g);if(v>s){s=v;best=y}}if(s>=.74&&g.size>12){best.nguon.push(...x.nguon);best.gop.push({id:x.id,s:+s.toFixed(2)});continue}x.g=g;x.gop=[];G.push(x)}
G.sort((a,b)=>a.hsg-b.hsg||a.id.localeCompare(b.id,'vi',{numeric:true}));for(const x of G){delete x.g;delete x.bo;const s=new Set();x.nguon=x.nguon.filter(n=>!s.has(n.de)&&s.add(n.de))}
fs.writeFileSync(new URL('bai.json',import.meta.url),'[\n'+G.map(x=>JSON.stringify(x)).join(',\n')+'\n]\n')
const P={};for(const x of G)for(const n of x.nguon){const k=(/^(b|m)/.test(n.de)?(n.de[0]=='b'?'tailieumontoan':'toanmath (phần trích)'):/^d/.test(n.de)?'Đề cương Hà Nội':'Đề Hà Nội')+' | '+n.ky+' | '+(n.nam||'không rõ');P[k]??={d:new Set(),b:0};P[k].d.add(n.de);P[k].b++}
fs.writeFileSync(new URL('phu.md',import.meta.url),'# Bảng phủ nguồn Hình 7 học kì 2\n\n| Nguồn | Kì | Năm học | Số đề có bài | Số lượt bài |\n|---|---|---|---|---|\n'+Object.entries(P).sort().map(([k,v])=>`| ${k} | ${v.d.size} | ${v.b} |`).join('\n')+'\n')
console.log(A.length,'→',G.length,'· HSG',G.filter(x=>x.hsg).length,'· ngoài',G.filter(x=>x.ngoai).length,'· gộp',G.reduce((s,x)=>s+x.gop.length,0),'· đề',new Set(G.flatMap(x=>x.nguon.map(n=>n.de))).size)
