// Thử số TỪNG khẳng định trong đề và lời giải bằng toạ độ của chính hình câu đó.  node kiem-loi.mjs [nhóm,nhóm]  (nhóm = tên tệp .md)
import {readFileSync,readdirSync} from 'node:fs'
import {DIEM,HIEN,LO} from './may.mjs'
import {KQ,thu} from './thu-cau.mjs'
const O=new URL('.',import.meta.url),chon=process.argv[2]&&process.argv[2]!=='--gon'?process.argv[2].split(','):null
let thieu=[]
for(const f of readdirSync(O).filter(f=>/^hinh-.*\.mjs$/.test(f)))if(!chon||chon.includes(f.slice(5,-4)))await import(new URL(f,O).href)
let soCau=0
for(const f of readdirSync(O).filter(f=>/\.md$/.test(f)&&f!=='brief.md'))if(!chon||chon.includes(f.slice(0,-3))){
  const md=readFileSync(new URL(f,O),'utf8').replace(/\r/g,'');let id=null
  for(const k of md.split(/\n\s*\n/)){const h=k.match(/^\[HÌNH: (\S+)\]/);if(h){id=h[1];if(!DIEM[id])thieu.push(id+': chưa có hình');continue}
    if(!/^##VD/.test(k)){if(/^###/.test(k))id=null;continue}
    if(!id){thieu.push(f+': câu không có hình: '+k.slice(5,60));continue}
    soCau++;const P=DIEM[id],ma=id;id=null;if(!P)continue
    const chu=new Set([...k.replace(/^##VD.*/,'').replace(/@\S+/g,'').matchAll(/\$([^$]*)\$/g)].flatMap(m=>[...m[1].replace(/\\[a-zA-Z]+/g,' ').matchAll(/[A-Z]/g)].map(x=>x[0])))
    const an=[...chu].filter(c=>!HIEN[ma].has(c));if(an.length)thieu.push(`${ma}: điểm có trong bài, không có trên hình: ${an.join(' ')}`)
    for(const dong of k.split('\n').slice(1))thu(ma,dong,P,HIEN[ma].tam)
    if((k.split('Bài giải:')[0].match(/hứng minh/g)||[]).length>1&&!/^##VD \S/.test(k))thieu.push(ma+': đề có hai lệnh chứng minh')
    const g=k.split('Bài giải:')[1]?.trim().split('\n')||[];if(!/^##VD \S/.test(k)&&!g.some(x=>/^Bước 1:/.test(x)))thieu.push(ma+': thiếu Bước 1');if(!/^(Vậy|Do đó)/.test(g.at(-1)||''))thieu.push(ma+': dòng cuối không phải Vậy …')
    const b=g.filter(x=>/^Bước/.test(x)).map(x=>+x.match(/\d+/)[0]);if(b.some((x,i)=>x!==i+1))thieu.push(ma+': số Bước không liên tục')
    for(const[c,ten]of[[/Pytago|Pythag/i,'Pytago'],[/hình bình hành|hình chữ nhật|hình thoi|hình thang|đường trung bình|Tha-?l[eè]s|Ta-?l[eé]t|đồng dạng|\\backsim|\\sqrt|\\sin|\\cos/i,'kiến thức lớp 8'],[/mathrm|\\cdot/,'dấu nhân hoặc kí hiệu lạ']])if(c.test(k))thieu.push(ma+': dùng '+ten)
  }}
for(const[i,l]of Object.entries(LO))thieu.push(i+': hình có '+[...new Set(l)].join('; '))
const{dung,sai,bo}=KQ
console.log(`${soCau} câu · ${dung} khẳng định đúng · ${sai.length} SAI · ${bo.length} chưa đọc được · ${thieu.length} thiếu sót`)
if(sai.length)console.log('SAI\n  '+sai.join('\n  '));if(thieu.length)console.log('THIẾU SÓT\n  '+thieu.join('\n  '));if(bo.length&&!process.argv.includes('--gon'))console.log('CHƯA ĐỌC ĐƯỢC (tự soát bằng mắt)\n  '+bo.slice(0,40).join('\n  '))
