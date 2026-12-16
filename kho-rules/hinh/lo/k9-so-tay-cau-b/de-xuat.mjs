// Dựng trang ĐỀ XUẤT "Sổ tay câu b — Hình 9" từ Chuyên đề nâng cao Hình 9 — Cuối kì 1 (Thùy 16/12).
// Chỉ dựng HTML để duyệt — không đọc DB, không ghi DB.
//   node kho-rules/hinh/lo/k9-so-tay-cau-b/de-xuat.mjs [--thieu]
// Nguồn: de-xuat.src.html (nội dung, công thức $…$, {h:3,9} = trỏ bài của chuyên đề)
//        ../../../dai/lo/k9-so-tay-hk1/de-xuat-bo-sung-ck1.tra.json (phần hinh: số bài → mã câu → nguồn → đề, chụp DB 13/12;
//        16/12 đối chiếu lại DB: 140/140 bài, đề không đổi)
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import katex from 'katex'

const DAY = dirname(fileURLToPath(import.meta.url))
const GOC = join(DAY, '../../../..')
const src = readFileSync(join(DAY, 'de-xuat.src.html'), 'utf8')
const bang = JSON.parse(readFileSync(join(GOC, 'kho-rules/dai/lo/k9-so-tay-hk1/de-xuat-bo-sung-ck1.tra.json'), 'utf8')).hinh

let loi = 0
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const ct = (q, khoi) => {
  try { return katex.renderToString(q, { throwOnError: true, strict: false, output: 'html', displayMode: khoi }) }
  catch (e) { loi++; console.error('  ✗ công thức lỗi:', q.slice(0, 80), '—', e.message.slice(0, 80)); return `<code class="loi">${esc(q)}</code>` }
}
const dung = (s, thoat) => {
  let ra = '', cuoi = 0
  const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g
  for (let m; (m = re.exec(s));) {
    ra += thoat ? esc(s.slice(cuoi, m.index)) : s.slice(cuoi, m.index)
    ra += m[1] != null ? ct(m[1], true) : ct(m[2], false)
    cuoi = re.lastIndex
  }
  return ra + (thoat ? esc(s.slice(cuoi)) : s.slice(cuoi))
}

const dem = new Set()
const tro = s => s.replace(/\{h:([\d,\s]+)\}/g, (_, ds) => ds.split(',').map(x => x.trim()).filter(Boolean).map(n => {
  const x = bang[+n - 1]
  if (!x) { loi++; console.error('  ✗ trỏ số không có:', n); return n }
  dem.add(+n)
  return `<a class="tro" href="#h-${n}" title="${esc(x.ma)} — ${esc(x.nguon)}">${n}</a>`
}).join(', '))

const than = dung(tro(src), false)

// đề nguyên văn: tô dòng ý b (b) hoặc 2))
const deBai = nd => nd.split(/\r?\n/).map(d => {
  const h = dung(d, true)
  return /^\s*(b\)|2[).])/.test(d) ? `<div class="yb">${h}</div>` : `<div>${h}</div>`
}).join('')
const traCuu = bang.map(x =>
  `<details id="h-${x.n}"><summary><b>Bài ${x.n}</b> <span class="ma">${x.ma}</span> <span class="ng">${esc(x.nguon)}</span></summary><div class="de">${deBai(x.nd)}</div></details>`).join('\n')

const html = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sổ tay câu b — Hình 9: phân loại và đề xuất</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.17.0/dist/katex.min.css">
<style>
:root{--muc:#1f2937;--nhat:#6b7280;--vien:#e5e7eb;--nen:#f8fafc;--xanh:#0f766e;--xanhn:#ecfdf5;--cam:#b45309;--camn:#fffbeb;--lam:#1d4ed8;--lamn:#eff6ff;--do:#b91c1c;--don:#fef2f2}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;padding:28px 40px 80px;font:16px/1.55 "Segoe UI",system-ui,sans-serif;color:var(--muc);background:#fff;max-width:1180px}
h1{font-size:26px;margin:0 0 4px}h2{font-size:21px;margin:44px 0 10px;padding-bottom:6px;border-bottom:2px solid var(--muc)}
h3{font-size:17px;margin:28px 0 8px}
p{margin:8px 0}.phu{color:var(--nhat);font-size:14.5px}
a{color:var(--lam)}a.tro{text-decoration:none;border-bottom:1px dotted var(--lam)}
table{border-collapse:collapse;width:100%;margin:10px 0 16px;font-size:15px}
th,td{border:1px solid var(--vien);padding:7px 10px;vertical-align:top;text-align:left}
th{background:var(--nen);font-weight:600}td.so,th.so{text-align:right;white-space:nowrap}td.ma2{white-space:nowrap;font-weight:600}
.muc{display:inline-block;font-size:12.5px;font-weight:600;padding:1px 8px;border-radius:999px;white-space:nowrap;vertical-align:1px}
.nen{background:var(--xanhn);color:var(--xanh)}.can{background:var(--camn);color:var(--cam)}.co{background:var(--lamn);color:var(--lam)}.khong{background:#f3f4f6;color:var(--nhat)}
.debai{background:var(--nen);border:1px solid var(--vien);border-radius:6px;padding:8px 12px;margin:8px 0;font-family:"Times New Roman",serif;font-size:17px}
.hop{border:1px solid var(--vien);border-radius:8px;padding:12px 16px;margin:12px 0;background:var(--nen)}
.hop.q{background:var(--lamn);border-color:#bfdbfe}.hop ol,.hop ul{margin:6px 0;padding-left:22px}.hop li{margin:4px 0}
.luoi{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;margin:12px 0}
.o{border:1px solid var(--vien);border-radius:8px;padding:10px 12px}.o b{display:block;font-size:24px;line-height:1.2}.o span{color:var(--nhat);font-size:14px}
.cau{font-family:"Times New Roman",serif;font-size:16.5px}.vs{color:#374151;font-size:14px}
details{border:1px solid var(--vien);border-radius:6px;margin:4px 0;padding:0 10px}details[open]{padding-bottom:8px;background:var(--nen)}
details:target{border-color:var(--lam);box-shadow:0 0 0 2px #bfdbfe}
summary{cursor:pointer;padding:5px 0;font-size:14.5px}.ma{font:12.5px ui-monospace,Consolas,monospace;color:var(--nhat)}.ng{color:var(--nhat)}
.de{font-family:"Times New Roman",serif;font-size:17px;line-height:1.5;padding:4px 0}.de .yb{background:#fef9c3;border-radius:3px;padding:0 4px;font-weight:600}
.katex{font-size:1.02em}code.loi{color:var(--do)}
nav{position:sticky;top:0;background:#fff;border-bottom:1px solid var(--vien);margin:0 -40px 8px;padding:8px 40px;font-size:14.5px;z-index:5}
nav a{margin-right:14px;text-decoration:none}
@media print{nav{display:none}body{padding:0}details{break-inside:avoid}}
</style></head><body>
${than}
<h2 id="tra">Tra cứu — đề bài nguyên văn trong chuyên đề (ý b tô vàng)</h2>
<p class="phu">Số bài là số thứ tự trong bản in của "Chuyên đề nâng cao Hình 9 — Cuối kì 1" trên ERP. Bấm số bài ở các phần trên sẽ nhảy xuống đây.</p>
${traCuu}
<script>
const mo=()=>{const e=location.hash&&document.getElementById(location.hash.slice(1));if(e&&e.tagName==='DETAILS'){e.open=true;e.scrollIntoView({block:'center'})}}
addEventListener('hashchange',mo);addEventListener('load',mo);mo()
</script>
</body></html>`

const dich = join(GOC, 'reports/so-tay-hinh-cau-b-k9-de-xuat.html')
writeFileSync(dich, html)
console.log(`→ ${dich}`)
console.log(`  trỏ tới ${dem.size}/140 bài Hình · ${loi} lỗi`)
if (process.argv.includes('--thieu')) console.log('  chưa nhắc:', Array.from({ length: 140 }, (_, i) => i + 1).filter(i => !dem.has(i)).join(' '))
if (loi) process.exit(1)
