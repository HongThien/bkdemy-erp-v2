// Dựng Sổ tay Hình 7 học kì 2 (HTML).  node kho-rules/hinh/lo/k7-hk2-so-tay/xem.mjs [nhóm,nhóm]   — chỉ đọc file, không đụng DB.
// Mỗi nhóm một tệp <nhóm>.md + hinh-<nhóm>.mjs. Trong tệp dùng MÃ GỐC của nhóm (A1…I3, khớp xep.txt) và số câu gốc; trang in ra mã mới liền mạch.
// Trỏ câu: @B2.1 = câu có hình b2-c1 (tách câu: b2-c1a, b2-c1b → @B2.1a, @B2.1b).
import {existsSync,readFileSync,writeFileSync} from 'node:fs'
import {dirname,join} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {kiemSvg} from '../../../../scripts/anh/nhan_khong_de.mjs'
import {dungSoTay} from '../../../../scripts/so-tay/xem.mjs'
import {HINH} from './may.mjs'
// Dải màu đầu Phần và bảng hình – cách làm: dùng chung với sổ tay Hình 8 học kì 2 (chưa chuyển vào scripts/so-tay).
import {dauPhan,CSS_PHAN} from '../k8-hk2-so-tay/dau-phan.mjs'
import {bang,veBang,MA,CSS_BANG} from '../k8-hk2-so-tay/bang.mjs'
const DAY=dirname(fileURLToPath(import.meta.url))
export const PHAN=[
['A','TAM GIÁC CÂN TẠI A','a1 a2 a3 a4 a5 a6 a7'],
['B','TAM GIÁC VUÔNG TẠI A, PHÂN GIÁC BD, KẺ DE VUÔNG GÓC VỚI BC','b1 b2 b3 b4 b5 b6'],
['C','TAM GIÁC THƯỜNG CÓ ĐƯỜNG PHÂN GIÁC','c1'],
['D','TAM GIÁC VUÔNG TẠI A, KÉO DÀI BA MỘT ĐOẠN BẰNG CHÍNH NÓ','d1 d2'],
['E','TAM GIÁC VUÔNG TẠI A, ĐƯỜNG CAO AH, ĐIỂM ĐỐI XỨNG QUA H','e1 e2'],
['F','KÉO DÀI ĐƯỜNG TRUNG TUYẾN','f1 f4 f5 f6'],
['G','MÔ HÌNH KHÁC','c2 f2 f3 g1 g2 g3'],
['H','HỌC SINH GIỎI','a8 c3 i1 i2 i3']]
export const MOI={};for(const[p,,n]of PHAN)n.split(' ').forEach((g,i)=>MOI[g.toUpperCase()]=p+(i+1))
const chon=process.argv[2]?.split(','),co=g=>(!chon||chon.includes(g))&&existsSync(join(DAY,g+'.md'))
const nguon=[],loi=[],so=new Map()
for(const g of['nen','bode','dang',...PHAN.flatMap(p=>p[2].split(' '))])if(co(g)){nguon.push(g+'.md');if(existsSync(join(DAY,`hinh-${g}.mjs`)))await import(pathToFileURL(join(DAY,`hinh-${g}.mjs`)).href);else loi.push('thiếu hinh-'+g)}else if(!chon)loi.push('chưa có '+g+'.md')
for(const[id,s]of Object.entries(HINH)){const l=kiemSvg(s);if(l.length)loi.push(id+': '+JSON.stringify(l).slice(0,150))}
function sua(md){
  const ra=[];let mo=null,stt=0,dem=0,id=null
  for(const x of md.split(/\n[ \t]*\n/).map(x=>x.trim())){
    const h=x.match(/^### Nhóm ([A-I]\d) — (.*)$/)
    if(h){const i=PHAN.findIndex(q=>q[2].split(' ').includes(h[1].toLowerCase()))
      if(mo!==i){ra.push(`# PHẦN ${i+5}. ${i>5?'':'MÔ HÌNH '+PHAN[i][0]+' — '}${PHAN[i][1]}`);if(mo===null)ra.push('[ĐẾM CÂU LẠI]');mo=i;stt=0}
      const m=MOI[h[1]];ra.push(`### ${mo+5}.${++stt}. Nhóm ${m} — ${h[2]}`);continue}
    const a=x.match(/^\[HÌNH: ([a-i]\d)-c(\w+)\]$/);if(a)id=a[1].toUpperCase()+'.'+a[2]
    if(/^##VD\s*\n/.test(x)&&id){dem++;so.set(id,dem);id=null}
    ra.push(x)}
  const hong=new Set(),q=ra.join('\n\n').replace(/@([A-I]\d\.\d+[a-z]?)/g,(m,x)=>so.has(x)?so.get(x):(hong.add(x),'?')).replace(/\{([A-I]\d)\}(?!\$)/g,(m,x)=>MOI[x]??m)
  if(hong.size)loi.push('trỏ câu hỏng: '+[...hong].join(' '))
  for(const l of q.split('\n'))if(/^(Câu ::|Câu \d|Loại \d:|Trường hợp \d: câu|Chiều \S+: câu)/.test(l)){const s=(l.replace(/^(Loại|Trường hợp) \d:/,'').match(/\d+/g)||[]).map(Number);if(s.some((v,i)=>i&&v<=s[i-1]))loi.push('số câu không tăng dần: '+l)}
  return bang(q,t=>t)}
const ten=chon?'so-tay-hinh-7-hk2-thu.html':'so-tay-hinh-7-hk2.html'
dungSoTay({thuMuc:DAY,nguon,ra:ten,canh:'ban-xem.html',title:'Sổ tay Hình học kì 2 — Toán 7',biaTieuDe:'SỔ TAY HÌNH HỌC KÌ 2',biaPhu:'Toán 7 · So sánh góc – cạnh, đường xiên, các đường đồng quy trong tam giác · bản chờ duyệt',hinh:HINH,mucLuc:true,suaNguon:sua,thutDieuKien:true,rongHinhGon:36,phanGon:t=>/^PHẦN [1-4]\./.test(t)})
for(const id of MA)if(!HINH[id])loi.push('bảng thiếu hình '+id)
for(const f of[join(DAY,'ban-xem.html'),join(DAY,'../../../../reports',ten)])writeFileSync(f,dauPhan(veBang(readFileSync(f,'utf8'),HINH)).replace(/<i>Câu<\/i>/g,'<i>Bài tập</i>').replace('</head>',()=>`<style>${CSS_BANG}${CSS_PHAN}</style></head>`))
console.log(`${Object.keys(HINH).length} hình · ${so.size} câu`);if(loi.length)console.log('⚠ '+loi.join('\n⚠ '))
