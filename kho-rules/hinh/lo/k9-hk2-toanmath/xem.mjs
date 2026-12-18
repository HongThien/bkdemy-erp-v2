// Trang xem: mọi bài Hình bóc từ đề vào 10 (toanmath + ../k9-hk2-nguon-them: loigiaihay, ảnh đề vietjack), xếp theo mô hình A–F (+ X = ngoài sáu mô hình). Chỉ đọc file, không đụng DB.
// node kho-rules/hinh/lo/k9-hk2-toanmath/xem.mjs → reports/kho-hinh-9-de-vao-10-toanmath.html
// Nguồn: bai.json (boc.mjs) + xep.json { mã: {mh, nhom:[…], chac, ghi} } do trạm đọc từng bài xếp.
import fs from 'node:fs'
import { MO_HINH } from '../k9-hk2-mo-hinh/de-xuat.data.mjs'
const O = f => new URL(f, import.meta.url)
const doc = f => JSON.parse(fs.readFileSync(O(f), 'utf8')), THEM = '../k9-hk2-nguon-them/', PHU = doc(THEM + 'phu.json'), NT = doc(THEM + 'nguon-trung.json')
const X = { ...doc('xep.json'), ...doc(THEM + 'xep.json') }, B = [...doc('bai.json'), ...doc(THEM + 'bai.json')].filter(b => !b.kho && X[b.id]).map(b => NT[b.id] ? { ...b, nguon: [...b.nguon, ...NT[b.id]] } : b)
const QUYEN = new Set([...fs.readFileSync(O('../k9-hk2-quyen-bai-tap/a.md'), 'utf8').matchAll(/^=== (\S+)/gm)].map(m => m[1])) // bài đã đưa vào quyển
const NGOAI = { X1: 'Tam giác có đường tròn nội tiếp, đường phân giác', X2: 'Hai đường tròn', X3: 'Tam giác nội tiếp, có tiếp tuyến tại đỉnh hoặc điểm chạy trên cung', X4: 'Hình vuông, chữ nhật, thoi, bình hành, thang', X5: 'Tam giác, tứ giác không cho đường tròn', X6: 'Tứ giác nội tiếp tổng quát', X7: 'Nửa đường tròn, đường kính (khác B và D)', X8: 'Không dùng được: đề cụt, hoặc không phải bài chứng minh hình', X9: 'Cấu hình khác' }
const e = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const ten = s => s.replace(/^Đề (thi )?(thử )?/i, (_, a, b) => b ? 'Thi thử ' : '').replace(/môn Toán /i, '').replace(/sở GD&ĐT /i, '').replace(/tuyển sinh (vào )?lớp 10( THPT)?/i, 'Tuyển sinh 10').replace(/(\d{4}) – (\d{4})/, '$1–$2').replace(/^./, c => c.toUpperCase())
const de = s => e(s).replace(/\s(?=(?:[a-e]|[1-5])\s?[).]\s?[\p{Lu}“(])/gu, '<br>')
const nhomCua = m => MO_HINH.find(M => M.id === m)?.bt ?? []
const dem = f => B.filter(f).length, la = m => b => X[b.id].mh === m
const hang = (m, t) => `<tr data-m="${m}"><td><b>${m}</b></td><td>${e(t)}</td><td>${dem(b => la(m)(b) && !b.chuyen)}</td><td>${dem(b => la(m)(b) && b.chuyen)}</td><td>${dem(la(m))}</td></tr>`
const the = b => { const x = X[b.id]; return `<article data-m="${x.mh}" data-n="${x.nhom.join(' ')}" data-c="${+b.chuyen}"><p class="ng">${x.nhom.length ? x.nhom.map(n => `<b>${n}</b>`).join('') : `<b>${x.mh}</b>`}${b.chuyen ? '<i>chuyên</i>' : ''}${b.hong ? '<u>chữ hỏng</u>' : ''}${x.chac ? '' : '<u>phân vân</u>'}${QUYEN.has(b.id) ? '<i>đã vào quyển</i>' : ''}${b.nguon.map(n => `<a href="${n.link}" target="_blank" rel="noopener">${e(ten(n.ten))}</a>`).join(' · ')}</p><p>${de(b.de)}</p>${x.ghi ? `<p class="gh">${e(x.ghi)}</p>` : ''}</article>` }
const thuTu = [...MO_HINH.map(M => M.id), ...Object.keys(NGOAI)]
const xep = [...B].sort((a, b) => thuTu.indexOf(X[a.id].mh) - thuTu.indexOf(X[b.id].mh) || (X[a.id].nhom[0] ?? '').localeCompare(X[b.id].nhom[0] ?? '') || a.chuyen - b.chuyen || b.ngay.localeCompare(a.ngay))
const phu = `<details><summary>Đề chung các tỉnh 2018–2026: đã có gì, còn thiếu gì</summary><table><tr><th>Năm</th><th>Chưa thấy ở nguồn nào</th>${Object.keys(PHU.bang[2026]).map(k => `<th>${k === 'tinh' ? 'Số tỉnh' : e(k[0].toUpperCase() + k.slice(1))}</th>`).join('')}</tr>${Object.entries(PHU.bang).reverse().map(([y, o]) => `<tr><td>${y}</td><td>${e(PHU.chuaThay[y].join(', '))}</td>${Object.values(o).map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table><p>Đề chỉ có file PDF trên toanmath, cần người bấm tải:</p><ol>${[...PHU.tai].sort((a, b) => b.y - a.y).map(t => `<li>${t.y} ${e(t.t)}: <a href="${t.link}" target="_blank" rel="noopener">${e(t.ten)}</a></li>`).join('')}</ol></details>`
const html = `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bài Hình trong đề vào 10 các tỉnh</title><style>
*{box-sizing:border-box}body{font:16px/1.55 system-ui,"Segoe UI",sans-serif;color:#1c2733;background:#f5f7f9;margin:0 auto;max-width:1080px;padding:22px 16px 80px}h1{font-size:24px;color:#1f3a5f;margin:0 0 4px}.phu{color:#55636f;margin:0 0 16px}
table{width:100%;border-collapse:collapse;background:#fff;font-size:15px}th,td{border:1px solid #d5dfe7;padding:6px 9px;text-align:left}th{background:#eaf1f6}td:nth-child(n+3),th:nth-child(n+3){text-align:right;width:76px}tr[data-m]{cursor:pointer}tr[data-m]:hover{background:#f3f8fc}tr.on{background:#dcecf8}
.loc{position:sticky;top:0;background:#f5f7f9;padding:12px 0;display:flex;flex-wrap:wrap;gap:8px;align-items:center;z-index:2}.loc button{font:inherit;font-size:14px;border:1px solid #b9c9d6;background:#fff;border-radius:7px;padding:5px 11px;cursor:pointer}.loc button.on{background:#1f5f8b;color:#fff;border-color:#1f5f8b}.loc input{font:inherit;border:1px solid #b9c9d6;border-radius:7px;padding:5px 10px;flex:1;min-width:150px}#so{font-weight:600}
article{background:#fff;border:1px solid #d5dfe7;border-radius:9px;padding:10px 14px;margin:0 0 10px}article p{margin:0;overflow-wrap:anywhere}.ng{font-size:13.5px;color:#55636f;margin-bottom:5px!important}.ng b{color:#fff;background:#1f5f8b;border-radius:5px;padding:1px 6px;margin-right:4px}.ng i{font-style:normal;color:#b23a72;font-weight:600;margin-right:6px}.ng u{text-decoration:none;color:#9a5b00;margin-right:6px}.ng a{color:#1f5f8b}.gh{font-size:13.5px;color:#7a6330}[hidden]{display:none!important}details{margin:12px 0;background:#fff;border:1px solid #d5dfe7;border-radius:9px;padding:9px 14px;overflow-x:auto}summary{cursor:pointer;font-weight:600}
</style><h1>Bài Hình trong đề vào 10 các tỉnh</h1><p class="phu">${dem(b => !la('X8')(b))} bài dùng được và chưa có trong kho Hình 9, ${dem(b => b.chuyen && !la('X8')(b))} bài từ đề chuyên. Nguồn: toanmath, loigiaihay, ảnh đề trên vietjack. Có bài rơi ký hiệu; bấm tên đề để mở trang gốc. Bấm một dòng để lọc.</p>
<table id="bang"><tr><th></th><th>Mô hình</th><th>Đề chung</th><th>Đề chuyên</th><th>Tổng</th></tr>${MO_HINH.map(M => hang(M.id, M.ten)).join('')}${Object.entries(NGOAI).map(([m, t]) => hang(m, t)).join('')}</table>
${phu}
<div class="loc"><button data-k="c" data-v="">Tất cả</button><button data-k="c" data-v="0">Đề chung</button><button data-k="c" data-v="1">Đề chuyên</button><span id="nhom"></span><input id="tim" type="search" placeholder="Tìm trong đề, tên tỉnh"><span id="so"></span></div>
<main>${xep.map(the).join('\n')}</main>
<script>
const NHOM=${JSON.stringify(Object.fromEntries(MO_HINH.map(M => [M.id, M.bt.map(b => [b.id, b.ten])])))};
const L={m:'A',n:'',c:'',q:''},$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],ts=$$('article'),ch=ts.map(a=>a.textContent.toLowerCase());
function ve(){let k=0;ts.forEach((a,i)=>{const h=(L.m&&a.dataset.m!==L.m)||(L.n&&!a.dataset.n.split(' ').includes(L.n))||(L.c&&a.dataset.c!==L.c)||(L.q&&!ch[i].includes(L.q));a.hidden=!!h;if(!h)k++});$('#so').textContent=k+' bài';$$('#bang tr[data-m]').forEach(r=>r.classList.toggle('on',r.dataset.m===L.m));$$('.loc button').forEach(b=>b.classList.toggle('on',L[b.dataset.k]===b.dataset.v))}
function nhom(){$('#nhom').innerHTML=(NHOM[L.m]||[]).map(([m,t])=>'<button data-k="n" data-v="'+m+'" title="'+t.replace(/"/g,'')+'">'+m+'</button>').join(' ')}
document.addEventListener('click',e=>{const r=e.target.closest('tr[data-m]'),b=e.target.closest('.loc button');if(r){L.m=L.m===r.dataset.m?'':r.dataset.m;L.n='';nhom()}else if(b){L[b.dataset.k]=b.dataset.k==='n'&&L.n===b.dataset.v?'':b.dataset.v}else return;ve()});
$('#tim').addEventListener('input',e=>{L.q=e.target.value.trim().toLowerCase();ve()});nhom();ve()
</script></html>`
fs.writeFileSync(O('../../../../reports/kho-hinh-9-de-vao-10-toanmath.html'), html)
for (const m of thuTu) { const n = nhomCua(m).map(b => `${b.id} ${dem(x => X[x.id].nhom.includes(b.id))}`).join(' '); console.log(m, 'chung', dem(b => la(m)(b) && !b.chuyen), 'chuyên', dem(b => la(m)(b) && b.chuyen), n) }
console.log(B.length, 'bài · dùng được', dem(b => !la('X8')(b)), '· chuyên', dem(b => b.chuyen && !la('X8')(b)), '· phân vân', dem(b => !X[b.id].chac && !la('X8')(b)), '· đã vào quyển', dem(b => QUYEN.has(b.id)))
