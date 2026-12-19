// Dựng SỔ TAY ĐẠI SỐ 6 HỌC KÌ 2 (spec-so-tay-kien-thuc.md §2b), khuôn chép từ ../k7-hk2-so-tay/xem.mjs. Chỉ đọc file, không đụng DB.
// Chạy từ gốc repo: node kho-rules/dai/lo/k6-hk2-so-tay/xem.mjs → reports/so-tay-dai-6-hk2.html. Thử đáp số trước: node …/thu.mjs
// Nguồn là bốn tệp p*.md viết gọn, ghép.mjs thêm tên dạng (từ bản đồ) và đề bài (từ câu gốc) rồi ghi ra so-tay.md.
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dungSoTay } from '../../../../scripts/so-tay/xem.mjs'
import { BIEU_DO } from './bieu-do.mjs'
import { ghep, CAU } from './ghep.mjs'
import { dauPhan, CSS_PHAN } from '../../../hinh/lo/k8-hk2-so-tay/dau-phan.mjs'
const DAY = dirname(fileURLToPath(import.meta.url)), SACH = JSON.parse(readFileSync(join(DAY, '../k6-hk2-nguon/sach.json'), 'utf8')), { md, dung } = ghep()
writeFileSync(join(DAY, 'so-tay.md'), md + '\n')
const noiRa = (ma) => {
  const c = CAU.get(ma), ds = c.nguon_ds?.length ? c.nguon_ds : [c], hang = (n) => (n.loai === 'DC' ? 2 : 0) + (SACH[n.id.split('.')[0]]?.sach === 'Cánh Diều' ? 1 : 0) // ưu tiên đề thi, rồi trường không dùng Cánh Diều
  const n = [...ds].sort((a, b) => hang(a) - hang(b))[0], truong = n.truong.replace(/\s*\(.*?\)/g, '').replace(/^Trường (?=THCS|THPT|TH )/, '').split(',')[0].trim()
  return `${truong} — ${n.loai === 'DC' ? 'đề cương' : 'đề'} ${n.ki === 'GK2' ? 'giữa' : 'cuối'} kì 2, ${n.nam.replace('-', ' – ')}`
}
// dấu nhân của lớp 6 là dấu chấm: thêm khe mỏng hai bên cho khỏi lẫn với số thập phân (chỉ lúc hiển thị, nguồn .md giữ nguyên)
const gianNhan = (s) => s.replace(/\\ m\^2/g, '\\text{ m}^2').replace(/\$([^$]+)\$/g, (m, t) => '$' + t.replace(/(?<=[\w)}\]%])\s*\.\s*(?=[\w(\\[{])/g, '{\\,.\\,}').replace(/(?<=[\w)}]) ?\\dots(?=\s*(\d|\\left|\\dfrac))/g, '\\,\\dots\\,') + '$')
const nguon = (tho) => gianNhan(tho.replace(/\r\n/g, '\n').replace(/^## ([^\n]+)$/gm, '### [CĐ] $1').replace(/^#### /gm, '### ').replace(/^> (.*)$/gm, '##NX Dấu hiệu nhận ra\n$1')
  .replace(/^##VD\n@nguồn (\S+)\n/gm, (m, k) => `##VD\n[[${noiRa(k)}]]\n`))
dungSoTay({ thuMuc: DAY, nguon: ['so-tay.md'], suaNguon: (p) => nguon(p), ra: 'so-tay-dai-6-hk2.html', canh: 'so-tay-dai-6-hk2.html', title: 'Sổ tay Đại số 6 học kì 2', biaTieuDe: 'SỔ TAY ĐẠI SỐ 6 — HỌC KÌ 2', biaPhu: 'Toán 6 · Phân số · Số thập phân · Dữ liệu và xác suất thực nghiệm', mucLuc: true })
const CSS = `${CSS_PHAN}
h2.chuyen-de{display:flex;align-items:center;gap:14px;margin:46px 0 6px;font-size:21px;line-height:1.35;color:var(--m);break-after:avoid;page-break-after:avoid}h2.chuyen-de:after{content:"";flex:1;height:2px;background:color-mix(in srgb,var(--m) 45%,#fff)}h2.chuyen-de small{font-size:13px;font-weight:bold;letter-spacing:.08em;text-transform:uppercase;color:#fff;background:var(--m);border-radius:999px;padding:3px 12px;flex:none;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h3.dang{display:flex;align-items:center;gap:12px;font-size:18.5px;line-height:1.35;color:#1f3a5f;background:color-mix(in srgb,var(--m) 10%,#fff);border:1.5px solid color-mix(in srgb,var(--m) 45%,#fff);border-radius:14px;padding:9px 16px 9px 10px;margin:38px 0 10px;break-after:avoid;page-break-after:avoid;break-inside:avoid;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h3.dang>span:first-child{flex:none;background:var(--m);color:#fff;border-radius:9px;padding:3px 11px;font-size:16px;-webkit-print-color-adjust:exact;print-color-adjust:exact}h3.dang>b{font-weight:bold;min-width:0}
.bieu-do{break-inside:avoid;page-break-inside:avoid;-webkit-print-color-adjust:exact;print-color-adjust:exact}
p.noi-ra{font:italic 13.5px/1.4 "Times New Roman",serif;color:#6b7785;margin:0 0 2px}
.kh{gap:12px 22px}.kh>span{min-width:0}ul.gach li{margin:9px 0 3px;padding-bottom:6px}.khoi p,.khoi li,.loi-giai p{padding-bottom:6px;margin-bottom:-2px}.loi-giai p{margin-top:4px;padding-top:4px}.khoi.pp li{margin:3px 0}
li.ml-cd{list-style:none;margin:12px 0 2px;font-style:italic}li.ml-cd>a{color:#6b4a12}li.ml-nhom>a{font-weight:bold}li.ml-dang>a{margin-left:14px}
p.dau-hieu{margin:8px 0 10px;padding-bottom:6px;break-after:avoid;page-break-after:avoid}p.dau-hieu b{color:#1fa58c}
.cau>.khoi.vd,.loi-giai>p:first-child{break-after:avoid;page-break-after:avoid}
@media screen and (max-width:640px){.kh{grid-template-columns:1fr;gap:2px}.kh>span:nth-child(even){margin-bottom:10px}}`
// ô ghi ý kiến dưới từng dạng, chỉ có ở trang duyệt trong reports/ (bản trong thư mục này để in): lưu trên máy người đọc, nút góc phải chép hết ra để dán cho Claude
const Y_KIEN = `<style>.yk{flex:none;margin-left:auto;font:13.5px Arial,sans-serif;color:#1f3a5f;background:#fff;border:1px solid #9fb0c3;border-radius:999px;padding:6px 13px;cursor:pointer}.yk.co{background:#fff3c4;border-color:#d9a400}textarea.yk-o{display:block;box-sizing:border-box;width:100%;min-height:72px;margin:0 0 12px;padding:10px 12px;font:16px/1.45 Arial,sans-serif;border:1.5px solid #d9a400;border-radius:10px;background:#fffdf3}#yk-chep{position:fixed;right:16px;bottom:16px;z-index:9;font:bold 14.5px Arial,sans-serif;color:#fff;background:#1f3a5f;border:0;border-radius:999px;padding:12px 18px;box-shadow:0 3px 12px #0004;cursor:pointer}#yk-chep[hidden]{display:none}@media print{.yk,.yk-o,#yk-chep{display:none!important}}</style>
<button id="yk-chep" hidden></button><script>(()=>{const K='so-tay-dai-6-hk2:y-kien';let L={};try{L=JSON.parse(localStorage.getItem(K))||{}}catch{}
const chep=document.getElementById('yk-chep'),ds=[...document.querySelectorAll('h3.dang')].map(h=>({h,so:h.children[0].textContent,ten:h.children[1].textContent}));
const dem=()=>{const n=ds.filter(d=>(L[d.so]||'').trim()).length;chep.hidden=!n;chep.textContent='Chép '+n+' ý kiến'};
for(const d of ds){const b=document.createElement('button');b.className='yk';let o;const ve=()=>{const c=!!(L[d.so]||'').trim();b.textContent=c?'Đã ghi':'Góp ý';b.classList.toggle('co',c)};
const mo=()=>{o=document.createElement('textarea');o.className='yk-o';o.placeholder='Ý kiến cho dạng '+d.so;o.value=L[d.so]||'';o.oninput=()=>{L[d.so]=o.value;try{localStorage.setItem(K,JSON.stringify(L))}catch{}ve();dem()};d.h.after(o)};
b.onclick=()=>{if(o){o.remove();o=null}else{mo();o.focus()}};ve();d.h.append(b);if((L[d.so]||'').trim())mo()}
chep.onclick=async()=>{const t='Ý kiến sổ tay Đại 6 học kì 2\\n'+ds.filter(d=>(L[d.so]||'').trim()).map(d=>d.so+' '+d.ten+': '+L[d.so].trim()).join('\\n');let ok=true;try{await navigator.clipboard.writeText(t)}catch{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();ok=document.execCommand('copy');a.remove()}chep.textContent=ok?'Đã chép, dán vào khung chat':'Không chép được';setTimeout(dem,2500)};dem()})()</script>`
for (const f of [join(DAY, 'so-tay-dai-6-hk2.html'), join(DAY, '../../../../reports/so-tay-dai-6-hk2.html')]) {
  let mau = '#2f7d5b'
  const h = dauPhan(readFileSync(f, 'utf8'))
    .replace(/<h1[^>]*style="--m:([^"]+)"|<h3( id="[^"]*")>(\d+\.\d+\.\d+)\.\s+([\s\S]*?)<\/h3>|<h3( id="[^"]*")>\[CĐ\] ([\s\S]*?)<\/h3>/g, (m, c, id, so, ten, id2, cd) => (c ? ((mau = c), m) : cd ? `<h2${id2} class="chuyen-de" style="--m:${mau}"><small>Chuyên đề</small><b>${cd}</b></h2>` : `<h3${id} class="dang" style="--m:${mau}"><span>${so}</span><b>${ten}</b></h3>`))
    .replace(/<p>\[\[BĐ:([a-z-]+)\]\]<\/p>/g, (m, k) => { if (!BIEU_DO[k]) throw new Error('không có biểu đồ ' + k); return `<div class="bieu-do">${BIEU_DO[k]}</div>` })
    .replace(/<p>\[\[([^\]]+)\]\]<\/p>/g, '<p class="noi-ra">$1</p>')
    .replace(/<li>(<a href="#m\d+">)((?:(?!<\/li>)[\s\S])*)<\/li>/g, (m, a, t) => (t.includes('[CĐ]') ? `<li class="ml-cd">${a}${t.replace('[CĐ] ', '')}</li>` : /^<i>\d+\.\d+\.<\/i>/.test(t) ? `<li class="ml-nhom">${a}${t}</li>` : /^<i>\d+\.\d+\.\d+\.<\/i>/.test(t) ? `<li class="ml-dang">${a}${t}</li>` : m))
    .replace(/<div class="khoi nx"><span class="tag">Dấu hiệu nhận ra<\/span><p>([\s\S]*?)<\/p><\/div>/g, '<p class="dau-hieu"><b>Dấu hiệu nhận ra:</b> $1</p>').replace(/<div class="khoi tc">(?=<span class="tag">Phương pháp<)/g, '<div class="khoi pp">').replace(/<p>(?=Vậy )/g, '<p class="ket">')
  const soCau = (h.match(/<div class="khoi vd">/g) ?? []).length; if (soCau !== dung.length) throw new Error(`trang có ${soCau} câu, nguồn có ${dung.length} câu`)
  if (/\[\[|::|@câu|@nguồn/.test(h.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/g, ''))) throw new Error('còn ký hiệu nguồn trên trang')
  writeFileSync(f, h.replace('</head>', () => `<style>${CSS}</style></head>`).replace('</body>', () => (f.includes('reports') ? Y_KIEN : '') + '</body>'))
}
