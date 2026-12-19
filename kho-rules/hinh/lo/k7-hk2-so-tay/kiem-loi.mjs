// Thử số TỪNG khẳng định trong đề và lời giải bằng toạ độ của chính hình câu đó.  node kiem-loi.mjs [nhóm,nhóm]  (nhóm = tên tệp .md)
import {readFileSync,readdirSync} from 'node:fs'
import {DIEM,HIEN,LO,d,goc,su,cr,dot,giua} from './may.mjs'
const O=new URL('.',import.meta.url),chon=process.argv[2]&&process.argv[2]!=='--gon'?process.argv[2].split(','):null
let dung=0,sai=[],bo=[],thieu=[]
for(const f of readdirSync(O).filter(f=>/^hinh-.*\.mjs$/.test(f)))if(!chon||chon.includes(f.slice(5,-4)))await import(new URL(f,O).href)
const gan=(a,b)=>Math.abs(a-b)<1e-6*(1+Math.abs(a)+Math.abs(b))
function thu(id,dong,P,tam){
  const pt=n=>{if(!P[n])throw'thiếu điểm '+n;return P[n]},seg=s=>[pt(s[0]),pt(s[1])]
  const A=w=>{if(w.length===3)return goc(pt(w[0]),pt(w[1]),pt(w[2]));if(w.length===1&&tam?.includes(w)){const[x,y]=[...tam].filter(c=>c!==w);return goc(pt(x),pt(w),pt(y))}throw'góc '+w}
  const bt=s=>{let t=s.replace(/\\left|\\right|\\!|\\,|\\ |~/g,'').replace(/\\widehat\{([A-Za-z]{1,3})\}(_\d)?/g,(m,w,c)=>{if(c)throw'góc chỉ số';return`#${w}#`}).replace(/\^\\circ|\^\{\\circ\}/g,'').replace(/\\cdot/g,'*').replace(/\{,\}/g,'.')
    for(let i=0;i<6;i++)t=t.replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g,'(($1)/($2))').replace(/\\d?frac\s*(\d)\s*(\d)/g,'($1/$2)')
    if(/[\\{}]/.test(t))throw'cú pháp'
    t=t.replace(/#([A-Za-z]{1,3})#|([A-Z][A-Z])/g,(m,g,x)=>'('+(g?A(g):d(...seg(x)))+')').replace(/\s+/g,'').replace(/([\d)])\(/g,'$1*(').replace(/\)(\d)/g,')*$1')
    if(!/^[\d.+\-*/()e]+$/.test(t)||!t)throw'biểu thức'
    return Function('return '+t)()}
  const ghi=(m,ok)=>{ok?dung++:sai.push(`${id}: ${m}   «${dong.slice(0,110)}»`)}
  const T3=w=>[...w].map(pt),canh=w=>{const[a,b,c]=T3(w);return[d(a,b),d(b,c),d(c,a)]}
  for(const ct of dong.split('$').filter((_,i)=>i%2))for(const m0 of ct.split(/\\Rightarrow|\\Leftrightarrow|,(?!\})|;/)){
    const m=m0.trim();if(!m||!/=|<|>|\\le|\\ge|\\parallel|\\perp|\\ne/.test(m))continue
    try{
      if(/^\\triangle/.test(m)){const w=[...m.matchAll(/\\triangle\s*([A-Z]{3})/g)].map(x=>x[1]);if(w.length<2)throw'tam giác';for(const x of w.slice(1))ghi(m,canh(x).every((v,i)=>gan(v,canh(w[0])[i])));continue}
      if(/\\parallel|\\perp/.test(m)){const ps=m.split(/(\\parallel|\\perp)/).map(x=>x.trim());for(let i=0;i+2<ps.length;i+=2){const[a,b]=[ps[i],ps[i+2]].map(x=>{if(!/^[A-Z][A-Zxyz]$/.test(x))throw'đường '+x;return seg(x)}),u=su(a[1],a[0]),v=su(b[1],b[0]),l=d(...a)*d(...b);ghi(m,Math.abs((ps[i+1]==='\\perp'?dot:cr)(u,v))/l<1e-6)}continue}
      const p=m.split(/(\\le|\\ge|\\ne|=|<|>)/);for(let i=0;i+2<p.length;i+=2){const x=bt(p[i]),y=bt(p[i+2]),q=p[i+1];ghi(p[i]+q+p[i+2],q==='='?gan(x,y):q==='<'?x<y-1e-9:q==='>'?x>y+1e-9:q==='\\le'?x<=y+1e-9:q==='\\ge'?x>=y-1e-9:!gan(x,y))}
    }catch(e){bo.push(id+': '+m+'  ('+(e.message||e)+')')}
  }
  const t=dong.replace(/\$/g,'').replace(/\\triangle\s*/g,'△').replace(/\\widehat\{(\w+)\}/g,'∠$1').replace(/\\Rightarrow\s*/g,'⇒ ')
  const q=(re,f)=>{for(const m of t.matchAll(re))try{ghi(m[0],f(m))}catch(e){bo.push(id+': '+m[0]+'  ('+(e.message||e)+')')}}
  const thang=(...w)=>{const[a,b,c]=w.map(pt);return Math.abs(cr(su(b,a),su(c,a)))<1e-6*(1+d(a,b)*d(a,c))}
  q(/△([A-Z]{3}) (?:là tam giác )?(vuông cân|cân|vuông|đều)(?: tại ([A-Z]))?/g,m=>{const w=m[1],v=m[3];if(m[2]==='đều')return gan(canh(w)[0],canh(w)[1])&&gan(canh(w)[0],canh(w)[2]);if(!v){const c=canh(w);return m[2]==='cân'?gan(c[0],c[1])||gan(c[1],c[2])||gan(c[0],c[2]):true}const[x,y]=[...w].filter(c=>c!==v);return(m[2]==='vuông'||gan(d(pt(v),pt(x)),d(pt(v),pt(y))))&&(m[2]==='cân'||gan(goc(pt(x),pt(v),pt(y)),90))})
  q(/([A-Z]) là trung điểm (?:chung )?(?:của )?(?:đoạn (?:thẳng )?)?([A-Z])([A-Z])\b/g,m=>d(pt(m[1]),giua(pt(m[2]),pt(m[3])))<1e-6)
  q(/([A-Z]) là trọng tâm (?:của )?△([A-Z]{3})/g,m=>{const[a,b,c]=T3(m[2]);return d(pt(m[1]),[(a[0]+b[0]+c[0])/3,(a[1]+b[1]+c[1])/3])<1e-6})
  q(/([A-Z]) là trực tâm (?:của )?△([A-Z]{3})/g,m=>{const h=pt(m[1]),[a,b,c]=T3(m[2]);return Math.abs(dot(su(h,a),su(b,c)))<1e-6&&Math.abs(dot(su(h,b),su(a,c)))<1e-6})
  q(/([A-Z])([A-Z]) là (?:đường )?trung trực của (?:đoạn (?:thẳng )?)?([A-Z])([A-Z])\b/g,m=>gan(d(pt(m[1]),pt(m[3])),d(pt(m[1]),pt(m[4])))&&gan(d(pt(m[2]),pt(m[3])),d(pt(m[2]),pt(m[4]))))
  q(/([A-Z]) thuộc (?:đường )?trung trực của ([A-Z])([A-Z])\b/g,m=>gan(d(pt(m[1]),pt(m[2])),d(pt(m[1]),pt(m[3]))))
  q(/([A-Z])([A-Z]) là (?:tia |đường )?phân giác (?:của )?(?:góc )?∠([A-Za-z])([A-Z])([A-Za-z])/g,m=>{const o=pt(m[4]),k=m[1]===m[4]?pt(m[2]):pt(m[1]);return gan(goc(pt(m[3]),o,k),goc(k,o,pt(m[5])))&&gan(goc(pt(m[3]),o,k)*2,goc(pt(m[3]),o,pt(m[5])))})
  q(/([A-Z]), ([A-Z]), ([A-Z])(?:, ([A-Z]))? thẳng hàng/g,m=>thang(m[1],m[2],m[3])&&(!m[4]||thang(m[1],m[2],m[4])))
}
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
console.log(`${soCau} câu · ${dung} khẳng định đúng · ${sai.length} SAI · ${bo.length} chưa đọc được · ${thieu.length} thiếu sót`)
if(sai.length)console.log('SAI\n  '+sai.join('\n  '));if(thieu.length)console.log('THIẾU SÓT\n  '+thieu.join('\n  '));if(bo.length&&!process.argv.includes('--gon'))console.log('CHƯA ĐỌC ĐƯỢC (tự soát bằng mắt)\n  '+bo.slice(0,40).join('\n  '))
