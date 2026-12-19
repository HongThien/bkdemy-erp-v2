// Dựng trang ĐỀ XUẤT mô hình Hình 8 HK2 để Thùy duyệt (theo khuôn k9-hk2-mo-hinh/dung.mjs). Không đọc / ghi DB.
//   node kho-rules/hinh/lo/k8-hk2-mo-hinh/dung.mjs   → reports/de-xuat-mo-hinh-hinh-8-hk2.html
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { PHAN_1, PHAN_2, NGOAI, Y_LE, HOI } from './de-xuat.data.mjs'
import { dai, TRUNG, CU } from '../k8-hk2-loc-trung/ket-qua.mjs'
import { that } from '../k8-hk2-loc-trung/bai-that.mjs'
import { kiem } from './kiem.mjs'
const katex = createRequire(import.meta.url)('katex')
const k = kiem()
if (k.sai.length || k.chua.length || k.chuaXep.length || k.la.length) { console.error('DỪNG: kiem.mjs chưa sạch', k); process.exit(1) }
const MO_HINH = [...PHAN_1, ...PHAN_2]
const BAI = JSON.parse(readFileSync('kho-rules/hinh/lo/k8-hk2-nguon/bai.json', 'utf8')), bai = new Map(BAI.map((b) => [b.id, b]))
const GOC = BAI.filter((b) => !CU.includes(b.id)), DUNG = GOC.filter((b) => that(b.id))
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const toan = (s) => String(s ?? '').split(/(\$[^$]+\$)/).map((x) => /^\$/.test(x) ? katex.renderToString(x.slice(1, -1), { output: 'mathml', throwOnError: false }) : esc(x)).join('')
const LOAI = { gk2: 'giữa kì 2', ck2: 'cuối kì 2', dc_gk2: 'đề cương giữa kì 2', dc_ck2: 'đề cương cuối kì 2', hsg: 'học sinh giỏi' }
const nhom = new Map(TRUNG.flatMap((g) => g.map((x) => [x, g])))
const soBai = (ds) => new Set(ds.map(dai)).size
const tro = (ds) => { const da = new Set(); return ds.filter((x) => that(x) && !da.has(dai(x)) && da.add(dai(x))).map((x) => `<a class="tro" href="#${x}" title="${esc(bai.get(x).de)}">${x}</a>`).join(', ') }
const bang = (cau) => `<table><thead><tr><th class="so">#</th><th>Câu trong chuỗi</th><th>Thêm vào hình</th><th>Công cụ chính</th><th>Có trong đề</th><th class="no"></th></tr></thead><tbody>
${cau.map((c, i) => { const n = soBai(c.de); return `<tr${c.nc ? ' class="nc"' : ''}><td class="so">${i + 1}</td><td contenteditable>${esc(c.cm)}${c.nc ? ' <span class="muc can">nâng cao</span>' : ''}</td><td contenteditable>${esc(c.them ?? '')}</td><td contenteditable>${esc(c.cc ?? '')}</td><td class="de5"><b>${n} bài</b> ${n > 12 ? `<details class="gon"><summary>xem mã</summary>${tro(c.de)}</details>` : tro(c.de)}${c.ghi ? `<div class="goc">${esc(c.ghi)}</div>` : ''}</td><td class="no"><button class="x" title="Gạch dòng">✕</button></td></tr>` }).join('\n')}
</tbody></table><button class="add">＋ thêm câu</button>`
for (const m of MO_HINH) { const ds = [...new Set(m.bt.flatMap((b) => b.cau.flatMap((c) => c.de)))], dem = {}; const da = new Set(); for (const x of ds) if (!da.has(dai(x))) { da.add(dai(x)); dem[bai.get(x).loai] = (dem[bai.get(x).loai] ?? 0) + 1 } m.n = da.size; m.soCau = m.bt.reduce((a, b) => a + b.cau.length, 0); m.dem = `${m.n} bài nguồn (${Object.keys(LOAI).filter((l) => dem[l]).map((l) => `${LOAI[l]} ${dem[l]}`).join(' · ')}), ${m.soCau} câu trong chuỗi.` }
const moHinh = MO_HINH.map((m) => `<h2 id="${m.id}"><span class="id">${m.id}</span> ${esc(m.ten)} <span class="muc ${m.muc}">${esc(m.mucTen)}</span></h2>
<div class="hop"><b>Giả thiết gốc:</b> <span contenteditable>${esc(m.gt)}</span><br><span class="phu">${esc(m.vs)}</span></div><p class="phu">${esc(m.dem)}</p>
${m.bt.map((b) => `<h3 id="${b.id}"><span class="id">${b.id}</span> ${esc(b.ten)} <span class="phu">${soBai(b.cau.flatMap((c) => c.de))} bài</span></h3><p><b>Thêm vào giả thiết gốc:</b> <span contenteditable>${esc(b.them)}</span></p>${b.ghi ? `<p class="phu">${esc(b.ghi)}</p>` : ''}\n${bang(b.cau)}`).join('\n')}`).join('\n')
const tongCau = MO_HINH.reduce((a, m) => a + m.soCau, 0), mot = MO_HINH.flatMap((m) => m.bt.flatMap((b) => b.cau)).filter((c) => soBai(c.de) === 1)
const NAM = ['2024-2025', '2025-2026'], nam = (b) => (b.de + ' ' + b.ten).match(/20\d\d\s*[-–]\s*20\d\d/)?.[0].replace(/\s/g, '').replace('–', '-') ?? ''
const NG = [['PDF toanmath trên máy', (b) => /^[cqdg]\d/.test(b.id)], ['toanmath, đọc ngay trên bài đăng', (b) => b.id[0] === 'w'], ['tailieumontoan (3 tập đề nhiều trường)', (b) => b.id[0] === 't'], ['kho ERP', (b) => b.id[0] === 'e']]
const phu = `<h2>Bảng phủ nguồn</h2><table class="phu5"><thead><tr><th>Nguồn</th>${Object.values(LOAI).map((l) => `<th>${l}</th>`).join('')}<th>2024–2025</th><th>2025–2026</th><th>Cộng</th></tr></thead><tbody>
${[...NG, ['Cộng', () => true]].map(([t, f]) => { const d = DUNG.filter(f); return `<tr><td>${t}</td>${Object.keys(LOAI).map((l) => `<td class="r">${d.filter((b) => b.loai === l).length || ''}</td>`).join('')}${NAM.map((n) => `<td class="r">${d.filter((b) => nam(b) === n).length || ''}</td>`).join('')}<td class="r"><b>${d.length}</b></td></tr>` }).join('\n')}</tbody></table>
<p class="phu">Chỉ gồm bài hình thật (từ 3 ý), đếm trước khi gộp trùng. Một bài học sinh giỏi (t03-17) không in năm học nên hai cột năm cộng lại thiếu một. Đã bỏ hai bài năm 2023–2024 (${CU.join(', ')}).</p>
<p class="phu">Chỗ còn thiếu: toanmath đăng 188 bài kì 2 khối 8 từ tháng 8/2024, máy mình có PDF của 85 bài. Trang này cấm máy tải thư mục PDF, nên 103 bài còn lại chưa đọc đủ, mới lấy được 15 bài hình in ngay trên bài đăng. Các trạm đọc chưa so lại từng chữ với bản gốc; em sẽ soát khi gõ đề ở bước 7.</p>`
const ngoai = `<h2>Bài không vào mô hình nào</h2><table><thead><tr><th>Nhóm</th><th>Bài</th><th>Ghi chú</th></tr></thead><tbody>${NGOAI.map((n) => `<tr><td>${esc(n.nhom)}</td><td>${soBai(n.de)} bài: ${tro(n.de)}</td><td contenteditable>${esc(n.ghi)}</td></tr>`).join('\n')}</tbody></table>
<h3>Ý lẻ chưa đưa vào chuỗi</h3><p class="phu">Bài đã nằm trong một bài toán, riêng ý này chỉ một bài hỏi và không nối được vào chuỗi. Em đề xuất để trong sách bài tập.</p><table><thead><tr><th>Bài</th><th>Ý</th><th>Nội dung</th><th>Gần với</th></tr></thead><tbody>${Y_LE.map(([i, y, t, g]) => `<tr><td>${tro(i.split(' '))}</td><td>${esc(y)}</td><td>${esc(t)}</td><td><a href="#${g}">${g}</a></td></tr>`).join('\n')}</tbody></table>`
const traCuu = Object.entries(LOAI).map(([l, t]) => `<h3>${t[0].toUpperCase() + t.slice(1)}</h3>` + DUNG.filter((b) => b.loai === l).map((b) => { const g = nhom.get(b.id)?.filter((x) => x !== b.id); return `<details class="tc" id="${b.id}"><summary><b>${b.id}</b> ${esc(b.de || b.ten)}, ${esc(b.vt)}</summary><div class="de">${toan(b.gt)}${b.y.map((y) => `<br>${toan(y)}`).join('')}${g?.length ? `<div class="goc">Trùng với: ${g.join(', ')}</div>` : ''}${b.ghi ? `<div class="goc">Ghi chú khi chép: ${toan(b.ghi)}</div>` : ''}</div></details>` }).join('\n')).join('\n')
const html = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Hình 8 học kì 2: đề xuất mô hình</title>
<style>
:root{--muc:#1f2937;--nhat:#5b6472;--vien:#e5e7eb;--nen:#f8fafc;--xanh:#0f766e;--xanhn:#ecfdf5;--cam:#b45309;--camn:#fffbeb;--lam:#1d4ed8;--lamn:#eff6ff}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:60px}
body{margin:0 auto;padding:64px 40px 80px;font:16px/1.55 "Segoe UI",system-ui,sans-serif;color:var(--muc);background:#fff;max-width:1180px}
#bar{position:fixed;top:0;left:0;right:0;background:#fff;border-bottom:1px solid var(--vien);padding:8px 40px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;z-index:9;font-size:14px}
#bar button{font:inherit;padding:4px 10px;border:1px solid var(--vien);border-radius:6px;background:var(--nen);cursor:pointer}#st{color:var(--nhat);margin-left:auto}
h1{font-size:26px;margin:0 0 4px}h2{font-size:21px;margin:44px 0 10px;padding-bottom:6px;border-bottom:2px solid var(--muc)}h3{font-size:17px;margin:26px 0 6px}h3 .phu{font-weight:400}p{margin:8px 0}.phu{color:var(--nhat);font-size:14.5px}
a{color:var(--lam)}a.tro{text-decoration:none;border-bottom:1px dotted var(--lam);font:13px ui-monospace,Consolas,monospace}
table{border-collapse:collapse;width:100%;margin:8px 0 4px;font-size:15px}th,td{border:1px solid var(--vien);padding:6px 9px;vertical-align:top;text-align:left}th{background:var(--nen);font-weight:600}
td.so,th.so{width:34px;text-align:right}td.no,th.no{width:34px;border:none}td.de5{width:210px}td.r{text-align:right}
tr.del td:not(.no){text-decoration:line-through;color:#9ca3af;background:#fafafa}tr.nc td:first-child{border-left:3px solid var(--cam)}
[contenteditable]:focus{outline:2px solid #bfdbfe;background:#fff}.x,.add{font:inherit;font-size:13px;border:1px solid var(--vien);background:#fff;border-radius:5px;cursor:pointer;color:var(--nhat)}.add{margin:0 0 6px;padding:2px 8px}
.muc{display:inline-block;font-size:12.5px;font-weight:600;padding:1px 8px;border-radius:999px;white-space:nowrap;vertical-align:2px}.nen{background:var(--xanhn);color:var(--xanh)}.can{background:var(--camn);color:var(--cam)}.quyet{background:var(--lamn);color:var(--lam)}
.id{display:inline-block;font:600 13px/1 ui-monospace,Consolas,monospace;background:var(--muc);color:#fff;padding:3px 6px;border-radius:4px;margin-right:4px;vertical-align:2px}
.hop{border:1px solid var(--vien);border-radius:8px;padding:10px 14px;margin:10px 0;background:var(--nen)}.hop.q{background:var(--lamn);border-color:#bfdbfe}.hop ol{margin:6px 0;padding-left:22px}.hop li{margin:6px 0}.goc{color:var(--nhat);font-size:13px;margin-top:3px}
.luoi{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;margin:12px 0}.o{border:1px solid var(--vien);border-radius:8px;padding:10px 12px;text-decoration:none;color:inherit}.o b{display:block;font-size:22px;line-height:1.3}.o span{font-size:14px}
details.tc{border:1px solid var(--vien);border-radius:6px;margin:4px 0;padding:0 10px}details.tc[open]{padding-bottom:8px;background:var(--nen)}details:target{border-color:var(--lam);box-shadow:0 0 0 2px #bfdbfe}summary{cursor:pointer;padding:5px 0}.gon summary{padding:0;color:var(--lam);font-size:13px}.de{font-size:15px}
</style></head><body>
<div id="bar"><b>Đề xuất mô hình Hình 8, học kì 2</b><button id="md">Tải .md</button><button id="dl">Tải HTML đã sửa</button><button id="rs">Về bản gốc</button><span id="st">Bấm chữ để sửa · ✕ gạch dòng</span></div>
<div id="doc">
<h1>Hình 8 học kì 2: đề xuất mô hình và chuỗi câu</h1>
<p class="phu">Claude đề xuất 19/12/2026, chờ Thùy duyệt. Chưa viết lời giải, chưa vẽ hình, chưa ghi gì vào kho.</p>
<div class="hop"><b>${MO_HINH.length} mô hình, ${MO_HINH.reduce((a, m) => a + m.bt.length, 0)} bài toán, ${tongCau} câu.</b> Nguồn là ${soBai(DUNG.map((b) => b.id))} bài hình thật của đề và đề cương kì 2 từ năm học 2024–2025 (đã gộp bài trùng). Bài hình thật là bài tự luận từ 3 ý trở lên; ${soBai(GOC.map((b) => b.id)) - soBai(DUNG.map((b) => b.id))} bài chỉ có 1–2 ý hoặc chỉ tìm x trên hình không được tính ở bất cứ số nào của trang này. Mọi câu chứng minh đã thử trên toạ độ ngẫu nhiên, đúng hết.<br>
${mot.length} câu chỉ có một bài nguồn, trong đó ${mot.filter((c) => c.nc).length} câu nâng cao.</div>
<div class="hop"><b>Cách đọc.</b> Mỗi mô hình có một giả thiết gốc. Mỗi bài toán thêm một phần vào giả thiết gốc rồi hỏi một chuỗi câu, câu sau dùng câu trước. Tên điểm là tên chung của mô hình, đề gốc có thể đặt khác; bấm mã để xem đề gốc ở cuối trang. Viền cam là câu nâng cao.</div>
<div class="hop q"><b>Cần Thùy quyết</b><ol>${HOI.map((h) => `<li contenteditable>${esc(h)}</li>`).join('')}</ol></div>
<div class="luoi">${MO_HINH.map((m) => `<a class="o" href="#${m.id}"><b>${m.n} bài</b><span><span class="id">${m.id}</span>${esc(m.ten)}</span></a>`).join('')}</div>
${moHinh}
${ngoai}
</div>
${phu}
<h2>Tra cứu đề gốc</h2><p class="phu">Chữ đầu của mã: g giữa kì 2 · c cuối kì 2 · d đề cương giữa kì 2 · q đề cương cuối kì 2 · t tailieumontoan · w toanmath · e kho ERP.</p>
${traCuu}
<script>
const K='k8hk2-hinh-mo-hinh-v2',doc=document.getElementById('doc'),st=document.getElementById('st'),orig=doc.innerHTML
try{const s=localStorage.getItem(K);if(s){doc.innerHTML=s;st.textContent='Đã khôi phục bản bạn sửa dở'}}catch(e){}
let t;const save=()=>{clearTimeout(t);t=setTimeout(()=>{try{localStorage.setItem(K,doc.innerHTML);st.textContent='Đã lưu '+new Date().toLocaleTimeString('vi-VN')}catch(e){}},400)}
doc.addEventListener('input',save)
doc.addEventListener('click',e=>{
 if(e.target.classList.contains('x')){e.target.closest('tr').classList.toggle('del');save()}
 if(e.target.classList.contains('add')){const tb=e.target.previousElementSibling.tBodies[0],r=tb.insertRow();for(let i=0;i<5;i++){const c=r.insertCell();c.contentEditable=true;c.textContent=i===1?'(câu mới)':''}const c=r.insertCell();c.className='no';c.innerHTML='<button class="x">✕</button>';save()}})
const mo=()=>{const d=document.getElementById(location.hash.slice(1));if(d&&d.tagName==='DETAILS'){d.open=true;d.scrollIntoView()}};addEventListener('hashchange',mo);mo()
const dl=(n,txt,ty)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:ty}));a.download=n;a.click()},NL=String.fromCharCode(10)
document.getElementById('dl').onclick=()=>{const c=document.documentElement.cloneNode(true);c.querySelector('#bar').remove();c.querySelectorAll('script').forEach(s=>s.remove());dl('hinh8-hk2-mo-hinh-da-sua.html','<!doctype html>'+c.outerHTML,'text/html')}
document.getElementById('md').onclick=()=>{let m='';doc.querySelectorAll('h1,h2,h3,p,.hop,table').forEach(n=>{const T=n.tagName;if(T==='TABLE'){const rs=[...n.rows].filter(r=>!r.classList.contains('del')).map(r=>'| '+[...r.cells].filter(c=>!c.classList.contains('no')).map(c=>c.innerText.trim().split(NL).join(' ')).join(' | ')+' |');if(rs.length>1){m+=rs[0]+NL+'|'+rs[0].split('|').slice(1,-1).map(()=>'---').join('|')+'|'+NL+rs.slice(1).join(NL)+NL+NL}}else if(T[0]==='H'&&T.length===2){m+='#'.repeat(+T[1])+' '+n.innerText.trim()+NL+NL}else m+=n.innerText.trim()+NL+NL});dl('hinh8-hk2-mo-hinh-da-sua.md',m,'text/markdown')}
document.getElementById('rs').onclick=()=>{if(confirm('Bỏ hết chỗ đã sửa, về bản gốc?')){doc.innerHTML=orig;try{localStorage.removeItem(K)}catch(e){}}}
</script></body></html>`
const loiTex = (html.match(/<merror/g) ?? []).length
writeFileSync('reports/de-xuat-mo-hinh-hinh-8-hk2.html', html)
console.log(`reports/de-xuat-mo-hinh-hinh-8-hk2.html · ${MO_HINH.length} mô hình · ${tongCau} câu · ${DUNG.length} bài · lỗi công thức ${loiTex} · ${(html.length / 1024).toFixed(0)} KB`)
