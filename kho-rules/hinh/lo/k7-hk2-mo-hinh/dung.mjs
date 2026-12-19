// Dựng trang đề xuất mô hình Hình 7 HK2.  node kho-rules/hinh/lo/k7-hk2-mo-hinh/dung.mjs  → reports/mo-hinh-hinh-7-hk2.html
import fs from 'node:fs'
import {B,X} from './kiem-xep.mjs'
import {MO_HINH,HOI} from './de-xuat.data.mjs'
const e=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
const tex=s=>String(s??'').replace(/\\widehat\s*\{?([A-Za-z]+)\}?/g,'∠$1').replace(/\\(triangle|Delta)\s*/g,'△').replace(/\\perp/g,' ⊥ ').replace(/\\parallel/g,' ∥ ').replace(/\^\{?\\circ\}?/g,'°').replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g,'($1)/($2)').replace(/\\[dt]?frac\s*(\w)\s*(\w)/g,'$1/$2').replace(/\\cdot/g,'·').replace(/\\in\b/g,' ∈ ').replace(/\\(neq|ne)\b/g,' ≠ ').replace(/\\(geq|ge)\b/g,' ≥ ').replace(/\\(leq|le)\b/g,' ≤ ').replace(/\\equiv/g,'≡').replace(/\\cap/g,'∩').replace(/\\(left|right|text|mathrm)\b/g,'').replace(/\\[,;! ]/g,' ').replace(/[${}]/g,'').replace(/ +/g,' ')
// Đếm bài hỏi từng câu (C), từng nhóm (N) từ xep.txt; x0 = bài không ý nào xếp được nhóm
const C={},N={},x0=[];let loi=0
for(const b of B){
  let g=null
  for(const o of X.get(b.id))for(const k of o.split('+')){
    if(/^[A-I]\d/.test(k)){g=k.split('.')[0];if(/\.\d/.test(k))(C[k]??=new Set()).add(b.id)}
    if(g&&k!=='X')(N[g]??=new Set()).add(b.id)
  }
  if(X.get(b.id).every(o=>o==='X'))x0.push(b)
}
const bai=new Map(B.map(b=>[b.id,b])),de=ids=>new Set([...ids].flatMap(i=>bai.get(i).nguon.map(n=>n.de))).size
const NH=MO_HINH.flatMap(m=>m.nhom),co=new Set(NH.flatMap(([g,,,c])=>c.map((_,i)=>g+'.'+(i+1))))
for(const k of Object.keys(C))if(!co.has(k)){loi++;console.error('xep.txt có, đề xuất không có:',k)}
for(const k of co)if(!C[k]){loi++;console.error('câu không có bài hỏi:',k)}
if(loi)process.exit(1)
const A=i=>`<a href="#${i}">${i}</a>`
const tro=ids=>{const a=[...ids].map(A);return a.length<=6?a.join(', '):`${a.slice(0,5).join(', ')} <details class="t"><summary>và ${a.length-5} bài nữa</summary> ${a.slice(5).join(', ')}</details>`}
const nhan={nc:'<span class="n cam">nâng cao</span>',le:'<span class="n xam">chuyển sách bài tập</span>'}
const dongCau=(g,[cm,th,cc,f],i)=>{const s=C[g+'.'+(i+1)];return `<tr class="${f||''}"><td>${i+1}</td><td><span contenteditable>${e(cm)}</span> ${nhan[f]||''}</td><td contenteditable>${e(th)}</td><td contenteditable>${e(cc)}</td><td><b>${s.size}</b>: ${tro(s)}</td><td><button class="x" title="Gạch câu này">✕</button></td></tr>`}
const mh=MO_HINH.map(m=>{
  const ids=new Set(m.nhom.flatMap(n=>[...N[n[0]]]));m.n=ids.size;m.d=de(ids);m.c=m.nhom.reduce((a,n)=>a+n[3].length,0)
  return `<h2 id="${m.id}">${m.id}. ${e(m.ten)}</h2><p class="p">${m.n} bài · ${m.d} đề · ${m.nhom.length} nhóm · ${m.c} câu</p>`+m.nhom.map(([g,ten,gt,c,khac])=>`<section id="${g}"><h3>${g}. ${e(ten)} <small>${N[g].size} bài · ${de(N[g])} đề</small></h3><p class="gt" contenteditable><b>Đề chung.</b> ${e(gt)}</p>${khac?`<p class="p" contenteditable><b>Cách cho khác:</b> ${e(khac)}</p>`:''}<div class="cuon"><table><thead><tr><th>Câu</th><th>Chứng minh hoặc tính</th><th>Dựng thêm</th><th>Công cụ chính</th><th>Bài hỏi</th><th></th></tr></thead><tbody>${c.map((x,i)=>dongCau(g,x,i)).join('')}</tbody></table></div></section>`).join('')
}).join('')
const HONG=new Set(['a017','a019','a055','a071','a073','a095','a105','a229','a231','a232','a270','a356','a364','gk53.2','gk53.4','gk57.2'])
const le=x0.filter(b=>!HONG.has(b.id)),hong=x0.filter(b=>HONG.has(b.id)),tong=MO_HINH.reduce((a,m)=>a+m.c,0),soDe=de(B.map(b=>b.id))
const tra=B.map(b=>`<details class="b" id="${b.id}"><summary><b>${b.id}</b> ${b.hsg?'<span class="n cam">học sinh giỏi</span> ':''}${e((b.nguon[0].ten||b.nguon[0].de).replace(/^(TLMT|TM|HN) /,'').slice(0,110))}${b.nguon.length>1?` <span class="p">và ${b.nguon.length-1} đề khác</span>`:''}</summary><div class="de">${e(tex(b.gt))}<br>${b.y.map(s=>e(tex(s))).join('<br>')}<p class="p">${b.nguon.map(n=>`${e((n.ten||n.de).slice(0,150))} (${e(n.ky)} ${e(n.nam||'')}${n.trang?', trang '+n.trang:''})${n.link?` <a href="${e(n.link)}" target="_blank" rel="noopener">mở nguồn</a>`:''}`).join('<br>')}${b.hinh?'<br>Đề gốc có hình.':''}${b.nghi?'<br>Chỗ ngờ khi chép: '+e(tex(typeof b.nghi==='string'?b.nghi:JSON.stringify(b.nghi))):''}${b.sua?'<br>'+e(b.sua):''}</p></div></details>`).join('')
const CSS=`body{font:16px/1.55 "Segoe UI",system-ui,sans-serif;color:#1f2933;background:#fff;margin:0}main{max-width:1120px;margin:auto;padding:20px 20px 80px}h1{font-size:28px;margin:8px 0}h2{font-size:22px;margin:44px 0 4px;padding-top:14px;border-top:2px solid #1f4e79;color:#1f4e79}h3{font-size:18px;margin:28px 0 6px}small,.p{font-weight:400;font-size:14px;color:#52606d;margin:4px 0}.gt{margin:6px 0}
.cuon{overflow-x:auto}table{border-collapse:collapse;width:100%;font-size:15px}section table{min-width:820px}th,td{border:1px solid #cbd2d9;padding:6px 8px;vertical-align:top;text-align:left}th{background:#eef2f6}section td:first-child{width:34px;text-align:center}section td:nth-child(2){width:40%}section td:nth-child(5){width:17%;font-size:13px}section td:last-child{width:26px}
.n{font-size:12px;padding:1px 7px;border-radius:9px;white-space:nowrap}.cam{background:#fdecd8;color:#8a4b08}.xam{background:#e4e7eb;color:#3e4c59}tr.gach td{text-decoration:line-through;color:#9aa5b1}
.x{border:0;background:none;color:#9b1c1c;cursor:pointer}.bar{position:sticky;top:0;background:#fff;border-bottom:1px solid #cbd2d9;padding:8px 20px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;z-index:5}.bar button{font:inherit;font-size:14px;padding:5px 12px;border:1px solid #1f4e79;background:#fff;color:#1f4e79;border-radius:6px;cursor:pointer}
a{color:#1f4e79}details.t{display:inline}details.t summary{display:inline;cursor:pointer;color:#52606d}details.b{border-bottom:1px solid #e4e7eb;padding:5px 0}details.b summary{cursor:pointer}.de{padding:8px 14px}[contenteditable]:focus{outline:2px solid #7db3e0}ol li{margin:10px 0}textarea{width:100%;box-sizing:border-box;font:inherit;min-height:44px}section,details,h2{scroll-margin-top:60px}
@media print{.bar,.x{display:none}}`
const JS=`const K='mo-hinh-k7-hk2-v1',q=s=>[...document.querySelectorAll(s)],E=q('[contenteditable]'),G=E.map(x=>x.innerText),T=q('textarea'),R=q('tbody tr').filter(r=>r.querySelector('.x'));let s={};try{s=JSON.parse(localStorage.getItem(K))||{}}catch(e){}
E.forEach((x,i)=>{if(s.e&&s.e[i]!=null)x.innerText=s.e[i]});T.forEach((x,i)=>{if(s.t&&s.t[i])x.value=s.t[i]});R.forEach((r,i)=>{if(s.r&&s.r.includes(i))r.classList.add('gach');r.querySelector('.x').onclick=()=>{r.classList.toggle('gach');luu()}})
function luu(){const o={e:{},t:T.map(x=>x.value),r:R.map((r,i)=>r.classList.contains('gach')?i:-1).filter(i=>i>=0)};E.forEach((x,i)=>{if(x.innerText!==G[i])o.e[i]=x.innerText});try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}}
document.addEventListener('input',luu);document.getElementById('goc').onclick=()=>{if(confirm('Bỏ mọi sửa đổi trên máy này?')){localStorage.removeItem(K);location.reload()}}
const mo=()=>{const d=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(d&&d.tagName==='DETAILS')d.open=true};addEventListener('hashchange',mo);mo()
document.getElementById('md').onclick=()=>{const L=['# Góp ý mô hình Hình 7 HK2',''];T.forEach((x,i)=>L.push((i+1)+'. '+x.closest('li').querySelector('b').innerText+' => '+(x.value||'(chưa trả lời)')));L.push('','## Câu bị gạch');R.forEach(r=>{if(r.classList.contains('gach'))L.push('- '+r.closest('section').id+'.'+r.cells[0].innerText+' '+r.cells[1].innerText)});L.push('','## Chữ đã sửa');E.forEach((x,i)=>{if(x.innerText!==G[i])L.push('- '+(x.closest('section')||{id:''}).id+': "'+G[i]+'" => "'+x.innerText+'"')});const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([L.join('\\n')],{type:'text/markdown'}));a.download='gop-y-mo-hinh-hinh-7-hk2.md';a.click()}`
const html=`<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Hình 7 học kì 2: đề xuất mô hình</title><style>${CSS}</style></head><body><div class="bar"><button id="md">Tải góp ý (.md)</button><button id="goc">Về bản gốc</button><span class="p">Sửa chữ, gạch câu và trả lời ngay trên trang. Máy này tự nhớ.</span></div><main>
<h1>Hình 7 học kì 2: đề xuất mô hình, nhóm bài và chuỗi câu</h1>
<p><b>Bản cũ.</b> Xem <a href="duyet-mo-hinh-hinh-7-hk2.html">trang duyệt mới</a>. Số đề ở bản này đếm cả đề trùng giữa hai nguồn.</p><p>Đã đọc <b>${B.length} bài khác nhau</b> từ <b>${soDe} đề và đề cương</b> năm học 2023–2024 đến nay, xếp thành <b>${MO_HINH.length} mô hình, ${NH.length} nhóm, ${tong} câu</b>. Chưa viết lời giải, chưa vẽ hình, chưa ghi gì vào kho ERP.</p>
<p>Mỗi nhóm có một đề đầy đủ và một chuỗi câu, câu sau dùng câu trước. Tên điểm là tên chung, đề gốc có thể đặt khác. Cột "Bài hỏi" đếm số bài có hỏi câu đó. Bấm mã để xem đề gốc ở cuối trang.</p>
<h2>Việc cần Thùy chốt</h2><ol>${HOI.map(([h,d],i)=>`<li><b>${e(h)}</b><br>${e(d)}<br><textarea data-h="${i}" placeholder="Ý của Thùy"></textarea></li>`).join('')}</ol>
<h2>Mục lục</h2><div class="cuon"><table><thead><tr><th></th><th>Mô hình</th><th>Nhóm (số bài)</th><th>Bài</th><th>Đề</th></tr></thead><tbody>${MO_HINH.map(m=>`<tr><td><b>${m.id}</b></td><td><a href="#${m.id}">${e(m.ten)}</a></td><td>${m.nhom.map(n=>`<a href="#${n[0]}">${n[0]}</a> (${N[n[0]].size})`).join(' · ')}</td><td>${m.n}</td><td>${m.d}</td></tr>`).join('')}</tbody></table></div><p class="p">Một bài có thể nằm ở hai nhóm nên cộng các cột sẽ lớn hơn tổng.</p>
${mh}
<h2>Bài chưa xếp nhóm</h2><p>${le.length} bài lẻ, mỗi bài một cấu hình riêng. Đề xuất để ở phần cuối sách bài tập: ${le.map(b=>A(b.id)).join(', ')}.</p><p>${hong.length} bài không dùng vì chữ gốc hỏng, mất đề, hoặc không phải bài Hình trong phạm vi: ${hong.map(b=>A(b.id)).join(', ')}.</p>
<h2>Đã kiểm gì</h2><p>Các kết luận hình học chính trong chuỗi đã thử bằng toạ độ, mỗi câu 25 bộ số ngẫu nhiên, không câu nào sai. Phép thử phát hiện 3 bài bị chép ngược dấu so sánh (a111, a112, a149) và đã sửa; a149 chưa xem lại ảnh trang gốc. Đã đối chiếu 26 bài với chữ của đề gốc. So với kho ERP: 11 bài đã có sẵn, 14 bài gần giống, sẽ đọc lại từng bài trước khi ghi.</p>
<h2>Tra cứu đề gốc</h2>${tra}</main><script>${JS}</script></body></html>`
fs.writeFileSync(new URL('../../../../reports/mo-hinh-hinh-7-hk2.html',import.meta.url),html)
console.log({bai:B.length,soDe,nhom:NH.length,cau:tong,le:NH.flatMap(n=>n[3]).filter(c=>c[3]==='le').length,baiLe:le.length,hong:hong.length,kb:Math.round(html.length/1024)})
console.log(MO_HINH.map(m=>`${m.id}:${m.n}/${m.d}`).join(' '),'|',Object.entries(N).sort((a,b)=>b[1].size-a[1].size).map(([k,v])=>k+':'+v.size).join(' '))
console.log('lệnh LaTeX còn sót:',[...new Set(html.replace(JS,'').match(/\\[a-zA-Z]+/g))].join(' ')||'không')
for(const[g,,,c]of NH)c.forEach((x,i)=>{const n=C[g+'.'+(i+1)].size;if(x[3]==='le'&&n!==1)console.log('nhãn le nhưng',n,'bài',g,i+1);if(n===1&&!x[3])console.log('một bài hỏi, giữ lại:',g+'.'+(i+1))})
