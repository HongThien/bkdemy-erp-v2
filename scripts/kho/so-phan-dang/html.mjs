// SỔ PHÂN DẠNG — trang duyệt cho Thùy (không đụng DB).   node scripts/kho/so-phan-dang/html.mjs <khoi>
// Ghi kho-rules/dai/k<khoi>-so-phan-dang-duyet.html: mỗi chủ đề — mục C (ranh giới đề xuất) + mục D (dạng còn thiếu)
// có nút chọn + ô ghi chú; mục A + B gập lại để tra. Nút "Sao chép câu trả lời" → dán lại cho Claude. Lựa chọn lưu localStorage.
import fs from 'node:fs'
import path from 'node:path'
const khoi = process.argv[2]
const goc = path.join('kho-rules', 'dai', 'so-phan-dang', 'k' + khoi)
const vt = JSON.parse(fs.readFileSync(path.join(goc, 'van-tay.json'), 'utf8'))
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
// chữ thường: giữ $…$ cho KaTeX, **đậm**, `mã`
const fmt = (s) => String(s ?? '').split(/(\$[^$]+\$)/g).map((p) => (p.startsWith('$') && p.length > 1 ? p.replace(/&/g, '&amp;').replace(/</g, '&lt;')
  : esc(p).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>'))).join('')
const oBang = (dong) => dong.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((x) => x.trim())
const bang = (txt) => txt.split('\n').filter((l) => l.trim().startsWith('|') && !/^\|\s*-/.test(l.trim()))
// md đơn giản → html (cho mục A, B)
const md = (txt) => txt.split('\n').map((l) => {
  if (/^### /.test(l)) return `<h4>${fmt(l.slice(4))}</h4>`
  const m = l.match(/^(\s*)- (.*)$/)
  if (m) return `<div class="li" style="margin-left:${m[1].length * 9}px">• ${fmt(m[2])}</div>`
  return l.trim() ? `<p>${fmt(l)}</p>` : ''
}).join('\n')

let body = '', soC = 0, soD = 0
const veC = (cd, C) => C.length > 1 ? C.slice(1).map((l) => {
  const c = oBang(l); soC++; const id = `${cd}-C${c[0]}`
  return `<div class="q" data-k="${id}" data-nhan="${esc(cd + ' · C' + c[0] + ' · ' + c[1])}"><div class="t"><b>C${esc(c[0])}. ${fmt(c[1])}</b></div>
<div class="v"><span class="lab">Đang lẫn:</span> ${fmt(c[2])}<br><span class="lab">Đề xuất:</span> <b>${fmt(c[3])}</b><br><span class="lab">Vì sao:</span> ${fmt(c[4])}<br><span class="lab">Câu chứng:</span> <span class="m">${fmt(c[5])}</span></div>
<div class="o"><label><input type="radio" name="${id}" value="đồng ý"> Đồng ý</label><label><input type="radio" name="${id}" value="sửa"> Sửa (ghi dưới)</label></div><input class="gc" data-g="${id}" placeholder="ghi chú / luật đúng"></div>`
}).join('') : '<p class="m">Không có ranh giới cần chốt.</p>'
// chỗ các sổ nói khác nhau (tìm x xuyên chủ đề) — đặt đầu trang
const fMt = path.join(goc, '_mau-thuan.md')
if (fs.existsSync(fMt)) {
  const mt = fs.readFileSync(fMt, 'utf8')
  const ghi = mt.match(/^> (.*)$/m)?.[1] ?? ''
  body += `<section class="cd mt"><h2>Chỗ các sổ nói khác nhau — chốt trước</h2><p class="m">${fmt(ghi)}</p>${veC('XUYEN', bang(mt.split('## C.')[1] ?? ''))}</section>`
}
for (const cd of Object.keys(vt)) {
  const f = path.join(goc, cd + '.md')
  if (!fs.existsSync(f)) { body += `<section class="cd"><h2>${cd} — chưa có sổ</h2></section>`; continue }
  const so = fs.readFileSync(f, 'utf8')
  const tieu = so.match(/^# (.*)$/m)?.[1] ?? cd
  const muc = (k, sau) => so.split(`## ${k}.`)[1]?.split(sau ? `## ${sau}.` : /\n(?=# )/)[0] ?? ''
  const A = muc('A', 'B').replace(/^[^\n]*\n/, ''), B = muc('B', 'C').replace(/^[^\n]*\n/, '')
  const C = bang(muc('C', 'D')), D = bang(muc('D'))
  const hC = veC(cd, C)
  const hD = D.length > 1 ? D.slice(1).map((l, i) => {
    const c = oBang(l); soD++; const id = `${cd}-D${i + 1}`
    return `<div class="q" data-k="${id}" data-nhan="${esc(cd + ' · D' + (i + 1) + ' · ' + c[0])}"><div class="t"><b>D${i + 1}. ${fmt(c[0])}</b></div>
<div class="v"><span class="lab">Dấu hiệu:</span> ${fmt(c[1])}<br><span class="lab">Câu chứng:</span> <span class="m">${fmt(c[2])}</span><br><span class="lab">Dạng gần nhất:</span> ${fmt(c[3])}</div>
<div class="o"><label><input type="radio" name="${id}" value="thêm dạng mới"> Thêm dạng mới</label><label><input type="radio" name="${id}" value="xếp vào dạng gần nhất"> Xếp vào dạng gần nhất</label><label><input type="radio" name="${id}" value="khác"> Khác (ghi dưới)</label></div><input class="gc" data-g="${id}" placeholder="ghi chú"></div>`
  }).join('') : '<p class="m">Không có kiểu bài thiếu dạng.</p>'
  const nDang = (B.match(/^- \*\*NDB/gm) ?? []).length
  body += `<section class="cd"><h2>${fmt(tieu.replace(/^Sổ phân dạng K\d+ — /, ''))}</h2>
<h3>Ranh giới đề xuất (${C.length > 1 ? C.length - 1 : 0})</h3>${hC}
<h3>Kiểu bài chưa có dạng (${D.length > 1 ? D.length - 1 : 0})</h3>${hD}
<details><summary>Nhận biết chủ đề (bước 1)</summary><div class="md">${md(A)}</div></details>
<details><summary>Sổ ${nDang} dạng (bước 2 — trạm đọc phần này thay bản đồ)</summary><div class="md">${md(B)}</div></details></section>`
}

const out = path.join('kho-rules', 'dai', `k${khoi}-so-phan-dang-duyet.html`)
fs.writeFileSync(out, `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>K${khoi} — Sổ phân dạng: chờ Thùy duyệt</title>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.css"><script defer src="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js"></script>
<script defer src="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/contrib/auto-render.min.js" onload="renderMathInElement(document.body,{delimiters:[{left:'$',right:'$',display:false}],throwOnError:false})"></script>
<style>:root{--bg:#f6f7f9;--c:#fff;--t:#1b1f24;--m:#5b6573;--b:#d9dee5;--a:#1f5fbf;--ok:#1a7f4b}@media(prefers-color-scheme:dark){:root{--bg:#14171b;--c:#1d2127;--t:#e8ebef;--m:#9aa5b1;--b:#333a43;--a:#7fb0ff;--ok:#5fcf93}}
body{margin:0;background:var(--bg);color:var(--t);font:16px/1.55 system-ui,sans-serif}main{max-width:1000px;margin:0 auto;padding:16px 16px 150px}h1{font-size:22px}h2{font-size:20px;color:var(--a);margin:0 0 6px}h3{font-size:16px;margin:16px 0 6px}h4{font-size:15px;margin:12px 0 4px;color:var(--a)}
.cd{background:var(--c);border:1px solid var(--b);border-radius:12px;padding:14px 16px;margin:0 0 18px}.q{border:1px solid var(--b);border-radius:10px;padding:8px 12px;margin:0 0 10px}.mt{border:2px solid var(--a)}.q.xong{border-color:var(--ok);border-width:2px}
.lab{color:var(--m);font-size:14px}.m{color:var(--m);font-size:14px}.o{display:flex;flex-wrap:wrap;gap:6px 18px;margin-top:6px}.o label{cursor:pointer}.gc{width:100%;box-sizing:border-box;margin-top:6px;padding:6px 8px;border:1px solid var(--b);border-radius:6px;background:var(--bg);color:var(--t)}
details{margin-top:10px}summary{cursor:pointer;color:var(--a)}.md{font-size:14.5px}.li{margin:2px 0}code{font-size:13px;background:var(--bg);padding:0 4px;border-radius:4px}
.bar{position:fixed;left:0;right:0;bottom:0;background:var(--c);border-top:2px solid var(--a);padding:8px 16px;display:flex;gap:10px;align-items:center;flex-wrap:wrap}.bar button{background:var(--a);color:#fff;border:0;border-radius:8px;padding:8px 14px;font-size:15px;cursor:pointer}textarea{width:100%;height:90px}</style></head><body><main>
<h1>K${khoi} — Sổ phân dạng (đọc bản đồ một lần, trạm chỉ đọc sổ)</h1>
<p class="m">Mỗi chủ đề: <b>Ranh giới đề xuất</b> (chỗ hai dạng chồng nhau — chị chốt một lần, mọi trạm theo) · <b>Kiểu bài chưa có dạng</b> (thấy ở đề thi thật). Phần gập là nội dung sổ để tra. Chưa ghi DB, chưa sửa bản đồ.</p>
${body}</main>
<div class="bar"><b id="dem"></b><button id="sao">Sao chép câu trả lời</button><textarea id="kq" readonly placeholder="Bấm Sao chép — nội dung hiện ở đây"></textarea></div>
<script>
const K='so-phan-dang-k${khoi}';let s={};try{s=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}
const luu=()=>{try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}};
const ve=()=>{let n=0;document.querySelectorAll('.q').forEach(q=>{const k=q.dataset.k,ok=!!(s[k]&&s[k].c);q.classList.toggle('xong',ok);if(ok)n++});document.getElementById('dem').textContent=n+' / ${soC + soD} mục đã chọn'};
document.querySelectorAll('input[type=radio]').forEach(r=>{if(s[r.name]&&s[r.name].c===r.value)r.checked=true;r.onchange=()=>{(s[r.name]=s[r.name]||{}).c=r.value;luu();ve()}});
document.querySelectorAll('.gc').forEach(g=>{const k=g.dataset.g;if(s[k]&&s[k].g)g.value=s[k].g;g.oninput=()=>{(s[k]=s[k]||{}).g=g.value;luu()}});
document.getElementById('sao').onclick=()=>{const t=[...document.querySelectorAll('.q')].filter(q=>s[q.dataset.k]&&(s[q.dataset.k].c||s[q.dataset.k].g)).map(q=>{const v=s[q.dataset.k];return q.dataset.nhan+' → '+(v.c||'—')+(v.g?' · '+v.g:'')}).join('\\n');const a=document.getElementById('kq');a.value=t||'(chưa chọn mục nào)';a.select();try{navigator.clipboard.writeText(a.value)}catch(e){}};
ve();
</script></body></html>`)
console.log(`✔ ${out} · ranh giới ${soC} · kiểu thiếu dạng ${soD}`)
