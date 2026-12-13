// Dựng trang ĐỀ XUẤT bổ sung Sổ tay kiến thức lớp 9 từ hai Chuyên đề nâng cao cuối kì 1 (Thùy 13/12).
// Chỉ dựng HTML để duyệt — không đọc DB, không ghi DB, không đụng nguồn sổ tay.
//   node kho-rules/dai/lo/k9-so-tay-hk1/de-xuat-bo-sung-ck1.mjs
// Nguồn: de-xuat-bo-sung-ck1.src.html (nội dung, công thức $…$, {d:1,2} / {h:3} = trỏ câu Đại / bài Hình của chuyên đề)
//        de-xuat-bo-sung-ck1.tra.json (số bài → mã câu → nguồn → đề bài, chụp từ DB ngày 13/12)
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import katex from 'katex'

const DAY = dirname(fileURLToPath(import.meta.url))
const GOC = join(DAY, '../../../..')
const src = readFileSync(join(DAY, 'de-xuat-bo-sung-ck1.src.html'), 'utf8')
const tra = JSON.parse(readFileSync(join(DAY, 'de-xuat-bo-sung-ck1.tra.json'), 'utf8'))

let loi = 0
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const ct = (q, khoi) => {
  try { return katex.renderToString(q, { throwOnError: true, strict: false, output: 'html', displayMode: khoi }) }
  catch (e) { loi++; console.error('  ✗ công thức lỗi:', q.slice(0, 80), '—', e.message.slice(0, 80)); return `<code class="loi">${esc(q)}</code>` }
}
// chữ thường: giữ HTML của nguồn (thoat = false) hoặc thoát kí tự (thoat = true, cho đề bài lấy từ DB)
// xuống dòng của đề bài → <br>, CHỈ ở phần chữ (đổi sau khi dựng công thức sẽ chèn <br> vào nét vẽ dấu căn)
const xd = t => t.replace(/\r?\n/g, '<br>')
const dung = (s, thoat) => {
  let ra = '', cuoi = 0
  const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g
  for (let m; (m = re.exec(s));) {
    const truoc = s.slice(cuoi, m.index)
    ra += thoat ? xd(esc(truoc)) : truoc
    ra += m[1] != null ? ct(m[1], true) : ct(m[2], false)
    cuoi = re.lastIndex
  }
  const sau = s.slice(cuoi)
  return ra + (thoat ? xd(esc(sau)) : sau)
}

// {d:1,2,3} / {h:9,18} → link tới đề bài ở phần tra cứu
const dem = { d: new Set(), h: new Set() }
const tro = s => s.replace(/\{([dh]):([\d,\s]+)\}/g, (_, k, ds) => ds.split(',').map(x => x.trim()).filter(Boolean).map(n => {
  const bang = k === 'd' ? tra.dai : tra.hinh
  if (!bang[+n - 1]) { loi++; console.error('  ✗ trỏ số không có:', k, n); return n }
  dem[k].add(+n)
  return `<a class="tro" href="#${k}-${n}" title="${esc(bang[+n - 1].ma)} — ${esc(bang[+n - 1].nguon)}">${n}</a>`
}).join(', '))

const than = dung(tro(src), false)

const traCuu = (k, ten, bang) => `<h3>${ten}</h3>` + bang.map(x =>
  `<details id="${k}-${x.n}"><summary><b>${k === 'd' ? 'Câu' : 'Bài'} ${x.n}</b> <span class="ma">${x.ma}</span> <span class="ng">${esc(x.nguon)}</span>${x.hinh ? ' <span class="coh">có hình</span>' : ''}</summary><div class="de">${dung(x.nd, true)}${x.ds ? `<div class="ds">Đáp số trong kho: ${dung(x.ds, true)}</div>` : ''}</div></details>`).join('\n')

const html = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sổ tay lớp 9 — đề xuất bổ sung từ chuyên đề nâng cao cuối kì 1</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.17.0/dist/katex.min.css">
<style>
:root{--muc:#1f2937;--nhat:#6b7280;--vien:#e5e7eb;--nen:#f8fafc;--xanh:#0f766e;--xanhn:#ecfdf5;--cam:#b45309;--camn:#fffbeb;--lam:#1d4ed8;--lamn:#eff6ff;--do:#b91c1c;--don:#fef2f2}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;padding:28px 40px 80px;font:16px/1.55 "Segoe UI",system-ui,sans-serif;color:var(--muc);background:#fff}
h1{font-size:26px;margin:0 0 4px}h2{font-size:21px;margin:44px 0 10px;padding-bottom:6px;border-bottom:2px solid var(--muc)}
h3{font-size:17px;margin:28px 0 8px}h4{font-size:15.5px;margin:18px 0 6px}
p{margin:8px 0}.phu{color:var(--nhat);font-size:14.5px}
a{color:var(--lam)}a.tro{text-decoration:none;border-bottom:1px dotted var(--lam)}
table{border-collapse:collapse;width:100%;margin:10px 0 16px;font-size:15px}
th,td{border:1px solid var(--vien);padding:7px 10px;vertical-align:top;text-align:left}
th{background:var(--nen);font-weight:600}td.so,th.so{text-align:right;white-space:nowrap}td.hep{white-space:nowrap}
.muc{display:inline-block;font-size:12.5px;font-weight:600;padding:1px 8px;border-radius:999px;white-space:nowrap;vertical-align:1px}
.nen{background:var(--xanhn);color:var(--xanh)}.can{background:var(--camn);color:var(--cam)}.quyet{background:var(--lamn);color:var(--lam)}.khong{background:#f3f4f6;color:var(--nhat)}
.id{display:inline-block;font:600 13px/1 ui-monospace,Consolas,monospace;background:var(--muc);color:#fff;padding:3px 6px;border-radius:4px;margin-right:4px;vertical-align:1px}
.the{border:1px solid var(--vien);border-left:4px solid var(--xanh);border-radius:6px;padding:10px 14px;margin:10px 0;background:#fff}
.the.can{border-left-color:var(--cam);background:#fff;color:inherit}.the.quyet{border-left-color:var(--lam);background:#fff;color:inherit}
.the .dau{font-weight:600;margin-bottom:4px}.the .debai{background:var(--nen);border-radius:4px;padding:8px 10px;margin:6px 0}
.the .vs{font-size:14.5px;color:#374151}.the ol{margin:6px 0 6px 0;padding-left:22px}.the li{margin:3px 0}
.goc{color:var(--nhat);font-size:13.5px}
.hop{border:1px solid var(--vien);border-radius:8px;padding:12px 16px;margin:12px 0;background:var(--nen)}
.hop.q{background:var(--lamn);border-color:#bfdbfe}.hop ol,.hop ul{margin:6px 0;padding-left:22px}.hop li{margin:4px 0}
.luoi{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin:12px 0}
.o{border:1px solid var(--vien);border-radius:8px;padding:10px 12px}.o b{display:block;font-size:24px;line-height:1.2}.o span{color:var(--nhat);font-size:14px}
details{border:1px solid var(--vien);border-radius:6px;margin:4px 0;padding:0 10px}details[open]{padding-bottom:8px;background:var(--nen)}
details:target{border-color:var(--lam);box-shadow:0 0 0 2px #bfdbfe}
summary{cursor:pointer;padding:5px 0;font-size:14.5px}.ma{font:12.5px ui-monospace,Consolas,monospace;color:var(--nhat)}.ng{color:var(--nhat)}
.coh{font-size:12px;background:var(--camn);color:var(--cam);padding:0 6px;border-radius:999px}
.de{font-family:"Times New Roman",serif;font-size:17px;line-height:1.5;padding:4px 0}.ds{font-family:"Segoe UI",sans-serif;font-size:14px;color:var(--xanh);margin-top:6px}
.katex{font-size:1.02em}code.loi{color:var(--do)}
nav{position:sticky;top:0;background:#fff;border-bottom:1px solid var(--vien);margin:0 -40px 8px;padding:8px 40px;font-size:14.5px;z-index:5}
nav a{margin-right:16px;text-decoration:none}
@media print{nav{display:none}body{padding:0}details{break-inside:avoid}}
</style></head><body>
${than}
<h2 id="tra">5. Tra cứu — đề bài nguyên văn trong chuyên đề</h2>
<p class="phu">Số bài là số thứ tự trong bản in của chuyên đề. Bấm vào số bài ở các phần trên sẽ nhảy xuống đây.</p>
${traCuu('d', 'Chuyên đề nâng cao Đại số 9 — Cuối kì 1 (113 câu)', tra.dai)}
${traCuu('h', 'Chuyên đề nâng cao Hình 9 — Cuối kì 1 (140 bài)', tra.hinh)}
<script>
const mo=()=>{const e=location.hash&&document.getElementById(location.hash.slice(1));if(e&&e.tagName==='DETAILS'){e.open=true;e.scrollIntoView({block:'center'})}}
addEventListener('hashchange',mo);addEventListener('load',mo);mo()
</script>
</body></html>`

const dich = join(GOC, 'reports/so-tay-k9-de-xuat-bo-sung.html')
writeFileSync(dich, html)
console.log(`→ ${dich}`)
console.log(`  trỏ tới ${dem.d.size}/113 câu Đại · ${dem.h.size}/140 bài Hình · ${loi} lỗi`)
if (process.argv.includes('--thieu')) {
  const thieu = (n, s) => Array.from({ length: n }, (_, i) => i + 1).filter(i => !s.has(i))
  console.log('  Đại chưa nhắc:', thieu(113, dem.d).join(' '))
  console.log('  Hình chưa nhắc:', thieu(140, dem.h).join(' '))
}
if (loi) process.exit(1)
