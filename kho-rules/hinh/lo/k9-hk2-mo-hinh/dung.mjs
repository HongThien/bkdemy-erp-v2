// Dựng trang ĐỀ XUẤT mô hình Hình luyện K9 học kì 2 (đường tròn – góc nội tiếp – tứ giác nội tiếp) — Thùy 16/12.
// Chỉ dựng HTML để duyệt: không đọc / ghi DB.
//   node kho-rules/hinh/lo/k9-hk2-mo-hinh/dung.mjs
// Nguồn: de-xuat.data.mjs (mô hình → bài toán → chuỗi câu, trỏ bài nguồn bằng mã g# / k# / w#)
//        nguon-kho.json (g#: bài hình GK2 + thi thử vào 10 trong DB, chụp 16/12)
//        nguon-kho-may.json (k#: 217 bài hình chứng minh không trùng chữ, trích từ kho toanmath trên máy E:/BK ACADEMY/Tài liệu tham khảo/K9 — thi thử / khảo sát, đề chính thức vào 10, đề + đề cương GK2 / CK2)
//        nguon-bo-de-9.json (b#: bài hình của các đề Bộ đề 9 mà kho chưa có — Thùy 16/12 "đọc thêm 91 bài này", chỉ tham khảo, không nhập kho)
//        nguon-web.json (w#: đọc trên mạng đợt đầu; bài nào kho máy có cùng đề thì DOI chuyển sang k#)
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { DAU, MO_HINH, NGOAI, HOI } from './de-xuat.data.mjs'

const DAY = dirname(fileURLToPath(import.meta.url))
const kho = JSON.parse(readFileSync(join(DAY, 'nguon-kho.json'), 'utf8'))
const may = JSON.parse(readFileSync(join(DAY, 'nguon-kho-may.json'), 'utf8'))
const bd9 = existsSync(join(DAY, 'nguon-bo-de-9.json')) ? JSON.parse(readFileSync(join(DAY, 'nguon-bo-de-9.json'), 'utf8')) : []
const web = existsSync(join(DAY, 'nguon-web.json')) ? JSON.parse(readFileSync(join(DAY, 'nguon-web.json'), 'utf8')) : []

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const tex = (s) => String(s ?? '').replace(/\$([^$]+)\$/g, (_, x) => x
  .replace(/\\triangle\s*/g, '△').replace(/\\widehat\{([^}]*)\}/g, '∠$1').replace(/\\backsim|\\sim/g, '∽').replace(/\\parallel/g, '∥')
  .replace(/\\perp/g, '⊥').replace(/\\cdot/g, '·').replace(/\^\\circ/g, '°').replace(/\^2/g, '²').replace(/\\dfrac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)')
  .replace(/\\overset\{\\frown\}\{([^}]*)\}/g, 'cung $1').replace(/\\(text|mathrm)\{([^}]*)\}/g, '$2').replace(/\\[,;!]|\\ /g, ' ').replace(/\{,\}/g, ',')
  .replace(/\\in/g, '∈').replace(/\\left|\\right/g, '').replace(/[{}]/g, ''))

// bảng tra: g# = câu thứ # trong nguon-kho.json (1-based) · w# = bài thứ # trong nguon-web.json
const nguon = new Map()
kho.forEach((x, i) => nguon.set(`g${i + 1}`, { ma: x.ma, ten: x.de.replace(/^Đề (kiểm tra|thi) /, ''), nd: tex(x.nd) }))
const LOAI_TEN = { khao_sat: 'khảo sát / thi thử', ck2: 'cuối kì 2', de_cuong_ck2: 'đề cương CK2', de_cuong_gk2: 'đề cương GK2', vao10_chinh_thuc: 'vào 10 chính thức' }
may.forEach((x, i) => nguon.set(`k${i + 1}`, { ma: LOAI_TEN[x.loai] ?? x.loai, ten: `${x.nguon} — ${x.vi_tri}`, nd: `${x.gia_thiet}\n${(x.y ?? []).join('\n')}\n[Tệp: ${x.tep}]${x.ghi_chu ? `\n[Ghi chú khi chép: ${x.ghi_chu}]` : ''}` }))
bd9.forEach((x, i) => nguon.set(`b${i + 1}`, { ma: `${x.ma} · ${LOAI_TEN[x.loai] ?? x.loai}`, ten: `${x.nguon} — ${x.vi_tri}`, nd: `${x.gia_thiet}\n${(x.y ?? []).join('\n')}\n[Bộ đề 9: ${x.tep}]${x.ghi_chu ? `\n[Ghi chú khi chép: ${x.ghi_chu}]` : ''}` }))
web.forEach((x, i) => nguon.set(`w${i + 1}`, { ma: x.loai, ten: `${x.nguon} — ${x.nam}`, link: x.link, nd: `${x.gia_thiet}\n${(x.y ?? []).join('\n')}${x.ghi_chu ? `\n[Ghi chú khi chép: ${x.ghi_chu}]` : ''}` }))

// Cùng MỘT đề có ở hai nguồn ⇒ trỏ về một mã (kho trước): w# đọc trên mạng mà kho máy có đúng đề đó ⇒ k#; k# là đề DB đã có ⇒ g#.
// (Cùng bài nhưng KHÁC đề — vd đề cương chép lại đề thi — vẫn giữ cả hai: đó là tần suất thật.)
const DOI = { w8: 'k87', w19: 'k191', w22: 'k210', w23: 'k211', w24: 'k212', w25: 'k196', w26: 'k200', w27: 'k201', w28: 'k217', w36: 'k37', w37: 'k38', w38: 'g67', w39: 'k46', w40: 'k41', w41: 'k43', w42: 'k44', w43: 'k47', w44: 'k62', w45: 'k65', w46: 'k68', w47: 'k69', k40: 'g67', k49: 'g66', k63: 'g69' }
const goc = (k) => DOI[k] ?? k

let loi = 0
const dung = new Set()
const tro = (ds) => [...new Set((ds ?? []).map(goc))].map((k) => {
  const n = nguon.get(k)
  if (!n) { loi++; console.error('  ✗ trỏ nguồn không có:', k); return esc(k) }
  dung.add(k)
  return `<a class="tro" href="#${k}" title="${esc(n.ten)}">${esc(k)}</a>`
}).join(', ')

const bang = (cau) => `<table><thead><tr><th class="so">#</th><th>Câu trong chuỗi</th><th>Thêm vào hình</th><th>Công cụ chính</th><th>Có trong đề</th><th class="no"></th></tr></thead><tbody>
${cau.map((c, i) => `<tr${c.nc ? ' class="nc"' : ''}><td class="so" contenteditable>${i + 1}</td><td contenteditable>${esc(c.cm)}${c.nc ? ' <span class="muc can">nâng cao</span>' : ''}</td><td contenteditable>${esc(c.them ?? '')}</td><td contenteditable>${esc(c.cc ?? '')}</td><td>${tro(c.de)}${c.ghi ? `<div class="goc">${esc(c.ghi)}</div>` : ''}</td><td class="no"><button class="x" title="Gạch dòng">✕</button></td></tr>`).join('\n')}
</tbody></table><button class="add">＋ thêm câu</button>`

const mucCls = { nen: 'nen', can: 'can', quyet: 'quyet' }
// đếm bài nguồn từng mô hình (một bài đếm một lần dù nằm ở nhiều câu)
const NAM10 = new Map(web.map((x, i) => [`w${i + 1}`, x.loai === 'vao10_chinh_thuc' ? x.nam : null]))
const LOAI = (k) => k.startsWith('g') ? (kho[+k.slice(1) - 1].de.includes('thử') ? 'khao_sat' : 'gk2') : k.startsWith('k') ? may[+k.slice(1) - 1].loai : k.startsWith('b') ? bd9[+k.slice(1) - 1].loai : web[+k.slice(1) - 1].loai
const NAM10K = (k) => k.startsWith('k') && may[+k.slice(1) - 1].loai === 'vao10_chinh_thuc' && !/chuyên|KHTN/.test(may[+k.slice(1) - 1].nguon) ? may[+k.slice(1) - 1].nam : NAM10.get(k)
for (const m of MO_HINH) {
  const ds = new Set(m.bt.flatMap((b) => b.cau.flatMap((c) => (c.de ?? []).map(goc))))
  const dem = { gk2: 0, ck2: 0, vao10_chinh_thuc: 0, khao_sat: 0, de_cuong_gk2: 0, de_cuong_ck2: 0 }
  for (const k of ds) dem[LOAI(k)]++
  const nam = [...new Set([...ds].map(NAM10K).filter(Boolean))].sort()
  m.n = ds.size; m.dem = `${ds.size} bài nguồn: khảo sát / thi thử ${dem.khao_sat} · vào 10 chính thức ${dem.vao10_chinh_thuc}${nam.length ? ` (Hà Nội ${nam.join(', ')})` : ''} · giữa kì 2 ${dem.gk2} · cuối kì 2 ${dem.ck2} · đề cương GK2 ${dem.de_cuong_gk2} · đề cương CK2 ${dem.de_cuong_ck2} · ${m.bt.reduce((a, b) => a + b.cau.length, 0)} câu trong chuỗi.`
}
const moHinh = MO_HINH.map((m) => `
<h2 id="${m.id}"><span class="id">${esc(m.id)}</span> ${esc(m.ten)} <span class="muc ${mucCls[m.muc]}">${esc(m.mucTen)}</span></h2>
<div class="hop"><b>Giả thiết gốc:</b> <span contenteditable>${esc(m.gt)}</span><br><span class="phu">${esc(m.vs)}</span></div>
<p class="phu">${esc(m.dem)}</p>
${m.bt.map((b) => `<h3 id="${b.id}"><span class="id">${esc(b.id)}</span> ${esc(b.ten)}</h3>
<p><b>Thêm vào giả thiết gốc:</b> <span contenteditable>${esc(b.them)}</span></p>
${b.ghi ? `<p class="phu">${esc(b.ghi)}</p>` : ''}
${bang(b.cau)}`).join('\n')}`).join('\n')

const ngoai = `<h2>Bài hình không vào mô hình nào</h2><table><thead><tr><th>Nhóm</th><th>Bài</th><th>Ghi chú</th></tr></thead><tbody>
${NGOAI.map((n) => `<tr><td>${esc(n.nhom)}</td><td>${tro(n.de)}</td><td contenteditable>${esc(n.ghi)}</td></tr>`).join('\n')}</tbody></table>`

const traCuu = (tien, ten) => {
  const ds = [...nguon.entries()].filter(([k]) => k.startsWith(tien) && !DOI[k])
  if (!ds.length) return ''
  return `<h3>${ten}</h3>` + ds.map(([k, n]) => `<details id="${k}"${dung.has(k) ? '' : ' class="chua"'}><summary><b>${k}</b> <span class="ma">${esc(n.ma)}</span> ${esc(n.ten)}${n.link ? ` · <a href="${esc(n.link)}" target="_blank" rel="noopener">nguồn</a>` : ''}${dung.has(k) ? '' : ' <span class="muc khong">chưa dùng</span>'}</summary><div class="de">${esc(n.nd).replace(/\n|\s\/\s/g, '<br>')}</div></details>`).join('\n')
}

const html = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Hình 9 học kì 2 — đề xuất mô hình (chuỗi bài toán)</title>
<style>
:root{--muc:#1f2937;--nhat:#6b7280;--vien:#e5e7eb;--nen:#f8fafc;--xanh:#0f766e;--xanhn:#ecfdf5;--cam:#b45309;--camn:#fffbeb;--lam:#1d4ed8;--lamn:#eff6ff}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;padding:64px 40px 80px;font:16px/1.55 "Segoe UI",system-ui,sans-serif;color:var(--muc);background:#fff;max-width:1180px}
#bar{position:fixed;top:0;left:0;right:0;background:#fff;border-bottom:1px solid var(--vien);padding:8px 40px;display:flex;gap:8px;align-items:center;z-index:9;font-size:14px}
#bar button{font:inherit;padding:4px 10px;border:1px solid var(--vien);border-radius:6px;background:var(--nen);cursor:pointer}#st{color:var(--nhat);margin-left:auto}
h1{font-size:26px;margin:0 0 4px}h2{font-size:21px;margin:44px 0 10px;padding-bottom:6px;border-bottom:2px solid var(--muc)}
h3{font-size:17px;margin:26px 0 6px}p{margin:8px 0}.phu{color:var(--nhat);font-size:14.5px}
a{color:var(--lam)}a.tro{text-decoration:none;border-bottom:1px dotted var(--lam);font:13px ui-monospace,Consolas,monospace}
table{border-collapse:collapse;width:100%;margin:8px 0 4px;font-size:15px}
th,td{border:1px solid var(--vien);padding:6px 9px;vertical-align:top;text-align:left}th{background:var(--nen);font-weight:600}
td.so,th.so{width:34px;text-align:right}td.no,th.no{width:34px;border:none}td:nth-child(5){width:150px}
tr.del td:not(.no){text-decoration:line-through;color:#9ca3af;background:#fafafa}tr.nc td:first-child{border-left:3px solid var(--cam)}
[contenteditable]:focus{outline:2px solid #bfdbfe;background:#fff}
.x,.add{font:13px inherit;border:1px solid var(--vien);background:#fff;border-radius:5px;cursor:pointer;color:var(--nhat)}.add{margin:0 0 6px;padding:2px 8px}
.muc{display:inline-block;font-size:12.5px;font-weight:600;padding:1px 8px;border-radius:999px;white-space:nowrap;vertical-align:2px}
.nen{background:var(--xanhn);color:var(--xanh)}.can{background:var(--camn);color:var(--cam)}.quyet{background:var(--lamn);color:var(--lam)}.khong{background:#f3f4f6;color:var(--nhat)}
.id{display:inline-block;font:600 13px/1 ui-monospace,Consolas,monospace;background:var(--muc);color:#fff;padding:3px 6px;border-radius:4px;margin-right:4px;vertical-align:2px}
.hop{border:1px solid var(--vien);border-radius:8px;padding:10px 14px;margin:10px 0;background:var(--nen)}.hop.q{background:var(--lamn);border-color:#bfdbfe}
.hop ol,.hop ul{margin:6px 0;padding-left:22px}.hop li{margin:4px 0}.goc{color:var(--nhat);font-size:13px}
.luoi{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:12px 0}
.o{border:1px solid var(--vien);border-radius:8px;padding:10px 12px}.o b{display:block;font-size:24px;line-height:1.2}.o span{color:var(--nhat);font-size:14px}
details{border:1px solid var(--vien);border-radius:6px;margin:4px 0;padding:0 10px}details[open]{padding-bottom:8px;background:var(--nen)}
details:target{border-color:var(--lam);box-shadow:0 0 0 2px #bfdbfe}details.chua summary{color:var(--nhat)}summary{cursor:pointer;padding:5px 0}
.ma{font:12.5px ui-monospace,Consolas,monospace;color:var(--nhat)}.de{font-size:14.5px}
</style></head><body>
<div id="bar"><b>Đề xuất mô hình Hình 9 – HK2</b><button id="md">Tải .md</button><button id="dl">Tải HTML đã sửa</button><button id="rs">Về bản gốc</button><span id="st">Bấm chữ để sửa · ✕ gạch dòng</span></div>
<div id="doc">
${DAU}
<div class="luoi">${MO_HINH.map((m) => `<a class="o" href="#${m.id}" style="text-decoration:none;color:inherit"><b>${m.n}</b><span><span class="id">${m.id}</span>${esc(m.ten)}</span></a>`).join('')}</div>
${moHinh}
${ngoai}
<h2>Câu hỏi cho Thùy</h2><div class="hop q"><ol>${HOI.map((h) => `<li contenteditable>${esc(h)}</li>`).join('')}</ol></div>
</div>
<h2>Tra cứu đề gốc</h2>
${traCuu('g', 'g# — kho ERP (DB): giữa kì 2 (2024–2025, 2025–2026) + thi thử vào 10')}
${traCuu('k', 'k# — kho trên máy (toanmath K9): thi thử / khảo sát, đề chính thức vào 10, đề + đề cương GK2 / CK2')}
${traCuu('b', 'b# — Bộ đề 9 của trung tâm (đề kho chưa có; chỉ tham khảo, không nhập kho)')}
${traCuu('w', 'w# — đọc trên mạng đợt đầu, kho không có cùng đề (giữ làm tham khảo; bài kho có cùng đề đã chuyển sang k#)')}
<script>
const K='k9hk2-hinh-mo-hinh-v2',doc=document.getElementById('doc'),st=document.getElementById('st'),orig=doc.innerHTML
try{const s=localStorage.getItem(K);if(s){doc.innerHTML=s;st.textContent='Đã khôi phục bản bạn sửa dở'}}catch(e){}
let t;const save=()=>{clearTimeout(t);t=setTimeout(()=>{try{localStorage.setItem(K,doc.innerHTML);st.textContent='Đã lưu '+new Date().toLocaleTimeString('vi-VN')}catch(e){}},400)}
doc.addEventListener('input',save)
doc.addEventListener('click',e=>{
 if(e.target.classList.contains('x')){e.target.closest('tr').classList.toggle('del');save()}
 if(e.target.classList.contains('add')){const tb=e.target.previousElementSibling.tBodies[0],r=tb.insertRow();for(let i=0;i<5;i++){const c=r.insertCell();c.contentEditable=true;c.textContent=i===1?'(câu mới)':''}const c=r.insertCell();c.className='no';c.innerHTML='<button class="x">✕</button>';save()}})
const dl=(n,txt,ty)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:ty}));a.download=n;a.click()}
const NL=String.fromCharCode(10)
document.getElementById('dl').onclick=()=>{const c=document.documentElement.cloneNode(true);c.querySelector('#bar').remove();c.querySelectorAll('script').forEach(s=>s.remove());dl('hinh9-hk2-mo-hinh-da-sua.html','<!doctype html>'+c.outerHTML,'text/html')}
document.getElementById('md').onclick=()=>{let m='';doc.querySelectorAll('h1,h2,h3,p,.hop,table').forEach(n=>{const T=n.tagName;if(T==='TABLE'){const rs=[...n.rows].filter(r=>!r.classList.contains('del')).map(r=>'| '+[...r.cells].filter(c=>!c.classList.contains('no')).map(c=>c.innerText.trim().split(NL).join(' ')).join(' | ')+' |');if(rs.length>1){m+=rs[0]+NL+'|'+rs[0].split('|').slice(1,-1).map(()=>'---').join('|')+'|'+NL+rs.slice(1).join(NL)+NL+NL}}else if(T[0]==='H'&&T.length===2){m+='#'.repeat(+T[1])+' '+n.innerText.trim()+NL+NL}else if(!n.closest('.hop')||n.classList.contains('hop')){m+=n.innerText.trim()+NL+NL}});dl('hinh9-hk2-mo-hinh-da-sua.md',m,'text/markdown')}
document.getElementById('rs').onclick=()=>{if(confirm('Bỏ hết chỗ đã sửa, về bản gốc?')){doc.innerHTML=orig;try{localStorage.removeItem(K)}catch(e){}}}
</script></body></html>`

writeFileSync(join(DAY, 'de-xuat.html'), html)
const chua = [...nguon.keys()].filter((k) => !dung.has(k) && !DOI[k])
console.log(`de-xuat.html · ${MO_HINH.length} mô hình · ${MO_HINH.reduce((a, m) => a + m.bt.length, 0)} bài toán · ${MO_HINH.reduce((a, m) => a + m.bt.reduce((s, b) => s + b.cau.length, 0), 0)} câu · nguồn dùng ${dung.size}/${nguon.size - Object.keys(DOI).length}` + (chua.length ? ` · chưa dùng: ${chua.join(' ')}` : '') + (loi ? ` · ${loi} LỖI` : ''))
if (loi) process.exitCode = 1
