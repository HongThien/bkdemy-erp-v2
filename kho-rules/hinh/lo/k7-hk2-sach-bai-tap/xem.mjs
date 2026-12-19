// Dựng SÁCH BÀI TẬP HÌNH 7 HỌC KÌ 2 (bản chờ Thùy duyệt). Chỉ đọc file, không đụng DB.
// node kho-rules/hinh/lo/k7-hk2-sach-bai-tap/xem.mjs → reports/sach-bai-tap-hinh-7-hk2.html.  Tự chạy thu.mjs trước; còn một điều sai là không dựng.
// Luật: spec-hinh.md §A6b.4. Nhóm, số câu lấy từ k7-hk2-so-tay/nhom.mjs. Khuôn trang theo sách lớp 8 (k8-hk2-sach-bai-tap/xem.mjs).
import fs from 'node:fs'
import {dirname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import katex from 'katex'
import {kiemSvg} from '../../../../scripts/anh/nhan_khong_de.mjs'
import {HINH,LO} from '../k7-hk2-so-tay/may.mjs'
import {PHAN,MOI,CAU,DE} from '../k7-hk2-so-tay/nhom.mjs'
import {KQ} from '../k7-hk2-so-tay/thu-cau.mjs'
import {NHOM,loi} from './cong-cu.mjs'
import './thu.mjs'
import {nguon} from './nguon.mjs'
import {DANG} from './dang.mjs'
const DAY=dirname(fileURLToPath(import.meta.url)),GOC=join(DAY,'../../../..')
if(loi.length||KQ.sai.length||Object.keys(LO).length){console.log('Còn chỗ sai, không dựng');process.exit(1)}
for(const n of NHOM)await import(`../k7-hk2-so-tay/hinh-${n.id.toLowerCase()}.mjs`)
// ── Nhóm theo thứ tự sổ tay, đánh số bài
const phan=PHAN.map(([,ten,ds],i)=>({so:i+5,ten:(i>5?'':'MÔ HÌNH '+'ABCDEF'[i]+' — ')+ten,ds:ds.split(' ').map(g=>{const n=NHOM.find(x=>x.id===g.toUpperCase());if(!n)throw Error('thiếu nhóm '+g);return n})})),ds=phan.flatMap(p=>p.ds)
let so=0;const moiY=[]
for(const n of ds)for(const b of n.bai){b.so=++so;b.n=n;for(const y of b.y){y.b=b;moiY.push(y);y.cau=y.nhan.filter(k=>/^[A-I]\d/.test(k));y.mo=y.nhan.filter(k=>k[0]==='~').map(k=>k.slice(1));for(const k of[...y.cau,...y.mo])if(!CAU.has(k))throw Error(`${b.id} ${y.ten}: sổ tay không có câu ${k}`);y.sao||=y.cau.some(k=>/^\(Nâng cao\)/.test(CAU.get(k).chu))}}
const hoi=k=>moiY.filter(y=>y.cau.includes(k)),moRong=k=>moiY.filter(y=>!y.cau.includes(k)&&y.mo.includes(k)),chuoi=id=>[...CAU].filter(([,v])=>v.g===id).map(([k,v])=>({k,...v,h:hoi(k),m:moRong(k)}))
// ── Chữ và công thức
const e=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'),dv=p=>p.replace(/\\,\s*cm/g,'\\text{ cm}').replace(/\\frac/g,'\\dfrac').replace(/\\dfrac(\d)(\d)/g,'\\dfrac{$1}{$2}')
const t=s=>s.split('$').map((p,i)=>i%2?`<span class="ct">${katex.renderToString(dv(p),{throwOnError:true,strict:false,output:'html'})}</span>`:e(p)).join('').replace(/(<span class="ct">(?:(?!<span class="ct">).)*<\/span>)([,.;:?)]+)/g,'<span class="nb">$1$2</span>').replace(/\((<span class="(?:nb|ct)">)/g,'$1(').replace(/(\d<\/span>(?:<\/span>)*) cm/g,'$1\u00a0cm')
const sach=s=>{let x=s.replace(/\s+/g,' ').replace(/ ([;,.:?])/g,'$1').replace(/(Chứng minh|Chứng minh rằng|Chứng minh được):/g,'$1').replace(/minh Ba điểm/g,'minh ba điểm').replace(/minh Đường/g,'minh đường').replace(/minh Tam giác/g,'minh tam giác').replace(/\$3\$ điểm|3 điểm/g,'ba điểm').trim().replace(/[;:]$/,'');return/[.?]$/.test(x)?x:x+'.'}
// Lời dẫn kết bằng "Chứng minh rằng:" ⇒ chuyển chữ đó vào từng ý, để mỗi ý đọc được một mình
for(const b of ds.flatMap(n=>n.bai)){b.gt=b.gt.replace(/\s*Chứng minh(?: rằng)?\s*:?\s*$/,'');for(const y of b.y)if(/^\$[^$]+\$(?!.*(Chứng minh|So sánh|Tính|không\?)).*$/.test(y.chu))y.chu='Chứng minh '+y.chu}
const KD=join(GOC,'node_modules/katex/dist'),css=fs.readFileSync(join(KD,'katex.min.css'),'utf8').replace(/src:url\((fonts\/[^)]+\.woff2)\)[^;}]*/g,(_,f)=>`src:url(data:font/woff2;base64,${fs.readFileSync(join(KD,f)).toString('base64')}) format("woff2")`)
const ten=s=>t(s.replace(/△([A-Z]{3})/g,'$\\triangle $1$')),tro=(k,mo)=>`<a${mo?' class="mo"':''} href="#c${CAU.get(k).so}">${mo?'từ ':''}câu ${CAU.get(k).so}</a>`
const nhan=y=>`<em class="nhan">${[...y.cau.map(k=>tro(k)),...y.mo.map(k=>tro(k,1)),...y.nhan.filter(k=>k[0]==='=').map(k=>`<u>${k.slice(1)}</u>`),...(y.nhan.includes('-')?['<u>chỉ ở sách</u>']:[])].join('')}</em>`
const noi=(l,n)=>{const a=[...l.filter(y=>y.b.n===n),...l.filter(y=>y.b.n!==n)].map(y=>`<a class="${y.b.n===n?'day':'khac'}" href="#b${y.b.so}">${y.b.so}${y.ten}</a>`);return a.slice(0,6).join(' ')+(a.length>6?` <span class="khac">và ${a.length-6} ý nữa</span>`:'')}
const raChuoi=n=>`<table class="chuoi"><tr><th>Câu</th><th>Câu trong sổ tay, nhóm ${MOI[n.id]}</th><th>Ý hỏi lại</th><th>Số lần</th></tr>${chuoi(n.id).map(v=>`<tr id="c${v.so}" class="${v.h.length>1?'':v.h.length?'mot':'ko'}"><td>${v.so}</td><td>${t(v.chu.replace('(Nâng cao) ','').replace(/@([A-I]\d\.\d+[a-z]?)/g,(_,k)=>CAU.get(k).so))}${/^\(Nâng cao\)/.test(v.chu)?'<i class="sao">★</i>':''}</td><td>${noi(v.h,n)}${v.m.length?`<span class="khac">${v.h.length?' · ':''}mở rộng ${noi(v.m,n)}</span>`:''}</td><td>${v.h.length}</td></tr>`).join('')}</table>`
// Tên tia, tên đường thẳng (chữ thường) không phải là điểm ⇒ bỏ chấm
for(const b of ds.flatMap(n=>n.bai)){const s=HINH[b.hinh],ch=[...s.matchAll(/<text[^>]*>([A-Za-z])<\/text>/g)].map(x=>x[1]),c=[...s.matchAll(/<circle[^>]*r="2.8"[^>]*\/>/g)].map(x=>x[0]);if(ch.length!==c.length)throw Error('số chấm khác số chữ '+b.id);let r=s;ch.forEach((x,i)=>{if(/[a-z]/.test(x))r=r.replace(c[i],'')});HINH[b.hinh]=r}
const hb=b=>`<figure class="hb">${HINH[b.hinh]}</figure>`
const raBai=b=>`<article class="bai" id="b${b.so}">${hb(b)}<div class="de"><p><b class="so">Bài ${b.so}.</b> <span class="ng">(${e(nguon(b.k))})</span></p><p>${t(sach(b.gt))}</p>${b.nghi?`<p class="ghi">Đề gốc: ${t(b.nghi)}.</p>`:''}</div>${b.y.map(y=>`<p class="y"><b>${y.ten})</b><span>${t(sach(y.chu))}${y.sao?'<i class="sao" title="ý nâng cao">★</i>':''}</span>${nhan(y)}</p>`).join('')}</article>`
const khoang=n=>{const v=chuoi(n.id);return`${v[0].so}–${v.at(-1).so}`}
// Hình đầu nhóm: hình câu có đủ điểm nhất của đề gốc, ít điểm thừa nhất
const hinhNhom=n=>{const can=new Set((DE[n.id].de.match(/\$[^$]*\$/g)||[]).join(' ').replace(/\\[a-z]+/g,' ').match(/[A-Z]/g)),d=v=>{const co=new Set([...HINH[v.hinh].matchAll(/>([A-Z])</g)].map(x=>x[1]));return[...can].filter(x=>!co.has(x)).length*100+[...co].filter(x=>!can.has(x)).length};return HINH[chuoi(n.id).reduce((a,b)=>d(b)<d(a)?b:a).hinh]}
const raNhom=n=>`<section id="${n.id}"><header class="nh"><div><h2><small>Nhóm ${MOI[n.id]}</small>${ten(DE[n.id].ten)}</h2><p>${t(DE[n.id].de)}</p><p class="st">Học trước: <b>câu ${khoang(n)}</b> trong sổ tay.</p></div><figure>${hinhNhom(n)}</figure></header>${raChuoi(n)}${n.bai.map(raBai).join('')}</section>`
const raPhan=p=>`<h1 class="phan" id="p${p.so}"><span>PHẦN ${p.so}</span><b>${e(p.ten)}</b></h1>${p.ds.map(raNhom).join('\n')}`
const raDang=()=>`<section class="dang"><h1 class="phan"><span>LUYỆN THEO DẠNG</span><b>THẲNG HÀNG VÀ ĐỒNG QUY</b></h1>${DANG.map(([ten,l])=>`<table class="tong"><tr><th>${ten}</th><th>Bài luyện</th></tr>${l.map(([c,v])=>`<tr><td>${c}</td><td>${v.split(' ').map(x=>{const y=moiY.find(y=>y.b.id+y.ten===x);if(!y)throw Error('dạng trỏ hỏng '+x);return y}).sort((a,b)=>a.b.so-b.b.so).map(y=>`<a href="#b${y.b.so}">${y.b.so}${y.ten}</a>`).join(', ')}</td></tr>`).join('')}</table>`).join('')}</section>`
const raDoiChieu=()=>`<section class="dc"><h1 class="phan"><span>CUỐI SÁCH</span><b>HÌNH ĐỂ ĐỐI CHIẾU</b></h1><p>Tự vẽ hình vào vở trước, vẽ xong mới so với hình ở đây.</p><div>${ds.flatMap(n=>n.bai).map(b=>`<figure><figcaption>Bài ${b.so}</figcaption>${HINH[b.hinh]}</figure>`).join('')}</div></section>`
const q=(v,f)=>v.filter(f).length,dem=v=>`<td class="d">${v.length}</td><td class="d">${q(v,x=>x.h.length>1)}</td><td class="d">${q(v,x=>x.h.length===1)}</td><td class="d">${q(v,x=>!x.h.length)||''}</td>`,tat=ds.flatMap(n=>chuoi(n.id))
const bangTong=`<table class="tong"><tr><th>Nhóm</th><th></th><th>Bài</th><th class="d">Câu trong sổ tay</th><th class="d">Hỏi từ 2 lần</th><th class="d">Hỏi 1 lần</th><th class="d">Chỉ có ý mở rộng</th></tr>${phan.map(p=>`<tr class="mh"><td>${p.so}</td><td colspan="2">${e(p.ten)}</td><td class="d" colspan="4"></td></tr>${p.ds.map(n=>`<tr><td>${MOI[n.id]}</td><td><a href="#${n.id}">${ten(DE[n.id].ten)}</a></td><td>${n.bai[0].so}${n.bai.length>1?'–'+n.bai.at(-1).so:''}</td>${dem(chuoi(n.id))}</tr>`).join('')}`).join('')}<tr class="d"><td></td><td><b>Cả sách</b></td><td><b>${so}</b></td>${dem(tat)}</tr></table>`
const CSS=fs.readFileSync(join(DAY,'trang.css'),'utf8')
const html=`<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sách bài tập Hình 7 học kì 2</title><style>${css}${CSS}</style></head><body><h1 class="bia">SÁCH BÀI TẬP HÌNH 7 — HỌC KÌ 2</h1><p class="phu">${so} bài, ${moiY.length} ý, ${ds.length} nhóm · đề từ năm học 2023–2024 trở đi · <i class="sao">★</i> ý nâng cao</p>
<p class="nut"><button type="button" data-ban="" class="on">Bản duyệt</button><button type="button" data-ban="hs">Học sinh: có hình</button><button type="button" data-ban="hs kh">Học sinh: không hình</button></p><script>{const ds=[...document.querySelectorAll('.nut button')],doi=b=>{document.body.className=b.dataset.ban;ds.forEach(x=>x.classList.toggle('on',x===b))};ds.forEach(b=>b.onclick=()=>doi(b));const k=new URLSearchParams(location.search).get('ban');if(k)addEventListener('DOMContentLoaded',()=>doi(ds[k==='khong'?2:1]))}</script>
${bangTong}<p class="chu d">Bên phải mỗi ý là câu tương ứng trong sổ tay. <b>Từ câu …</b>: ý không có sẵn trong sổ tay nhưng làm được từ câu đó. Dòng nền vàng trong bảng: mới có một ý hỏi lại. Số bài màu xám nằm ở nhóm khác.</p>
${phan.map(raPhan).join('\n')}${raDang()}${raDoiChieu()}</body></html>`
fs.writeFileSync(join(GOC,'reports/sach-bai-tap-hinh-7-hk2.html'),html)
const de=[];for(const b of ds.flatMap(n=>n.bai)){const l=kiemSvg(HINH[b.hinh]);if(l.length)de.push(b.id+': '+JSON.stringify(l).slice(0,200))}
console.log(`\n${so} bài · ${moiY.length} ý · ${tat.length} câu sổ tay: ≥2 lần ${q(tat,v=>v.h.length>1)} · 1 lần ${q(tat,v=>v.h.length===1)} · chỉ mở rộng ${tat.filter(v=>!v.h.length).map(v=>`${v.so}(${v.k}; mở rộng ${v.m.length})`).join(' ')||0}`)
console.log('Ý: hỏi đúng câu',q(moiY,y=>y.cau.length),'· từ câu',q(moiY,y=>!y.cau.length&&y.mo.length),'· kiến thức nền',q(moiY,y=>y.nhan.some(k=>k[0]==='=')),'· chỉ ở sách',q(moiY,y=>y.nhan.includes('-')))
const sot=moiY.filter(y=>/thẳng hàng|đồng quy|cùng đi qua/.test(y.chu)).filter(y=>!DANG.some(d=>d[1].some(l=>l[1].split(' ').includes(y.b.id+y.ten))));if(sot.length)console.log('Chưa xếp dạng:',sot.map(y=>y.b.id+y.ten).join(' '))
console.log(de.length?'⚠ HÌNH ĐÈ\n  '+de.join('\n  '):'Hình: không đè chữ')
