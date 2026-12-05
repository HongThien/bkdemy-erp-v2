// HTML duyệt lô k4T-chiahet 4T «Dấu hiệu chia hết» + «Phép chia có dư» (đề · đáp án · lời giải 2 phần · kết quả bộ kiểm + bản giải mù).
//   node scripts/kho/clone/k4T-chiahet-html.mjs <lo.json> [--mu <mu.json>] [--out reports/k4T-chiahet-duyet.html]
import { readFileSync, writeFileSync } from 'node:fs'
import { katexCss, mathHtml, esc } from '../../lib/html-tu-chua.mjs'
import { kiemCau } from './k4T-chiahet-kiem.mjs'
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : d }
const lo = JSON.parse(readFileSync(a[0], 'utf8'))
const mu = new Map((opt('--mu') ? JSON.parse(readFileSync(opt('--mu'), 'utf8')) : []).map((x) => [x.id, x.dap_an]))
const nums = (s) => (String(s).replace(/\$/g, '').match(/\d+/g) || []).map(Number).join(',')
const TEN = { NDB01532: 'Nhận biết số có tính chất chia hết', NDB01533: 'Tìm chữ số để số chia hết cho 2, 3, 5, 9', NDB00653: 'Tìm một chữ số để số chia hết cho 3, 4, 6, 9…', NDB00655: 'Tìm chữ số * của tích, không nhân trực tiếp', NDB01534: 'Lập số từ các chữ số cho trước', NDB00656: 'Viết các số từ chữ số cho trước', NDB03472: 'Chia hết cho 4, 8, 25, 125', NDB03473: 'Chia hết cho 6, 12, 15, 18, 36, 45, 225', NDB03474: 'Số 11…1, 33…3 (số viết lặp)', NDB03475: 'Giải thích «có thể hay không»', NDB01535: 'Nhận biết số dư', NDB01536: 'Tìm số thỏa điều kiện chia có dư', NDB01537: 'Đếm số chia hết / có dư trong dãy', NDB01538: 'Dãy đối tượng lặp lại', NDB01539: 'Điều kiện chia cho nhiều số' }
const chuan = (s) => String(s).replace(/\$|\s|\\,/g, '').toLowerCase()
const dong = (s) => String(s).split('\n\n').map((x) => `<div class="d">${mathHtml(x).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')}</div>`).join('')
let html = '', dTr = '', nHong = 0, nLech = 0
for (const c of lo) {
  if (c.dang !== dTr) { dTr = c.dang; html += `<h2>${esc(TEN[c.dang] ?? c.dang)} <small>${c.dang} · ${lo.filter((x) => x.dang === c.dang).length} câu</small></h2>` }
  const k6 = c.mau === 'sao-6' && c.noi_dung.match(/\\overline\{([\d*]+)\}/), m6 = k6 && mu.has(c.id) && String(c.dap_an).replace(/\$/g, '')[k6[1].indexOf('*')] === chuan(mu.get(c.id))
  const loi = kiemCau(c), m = mu.get(c.id), lech = !m6 &&m != null && chuan(m) !== chuan(c.dap_an) && !(String(c.dap_an).trim().startsWith('$') && nums(m) && nums(m) === nums(c.dap_an) && !/không có|mơ hồ/i.test(m))
  if (loi.length) nHong++; if (lech) nLech++
  html += `<details${loi.length || lech ? ' open' : ''}><summary><b>#${c.id}</b> ${mathHtml(c.noi_dung)} <span class="da">→ ${mathHtml(c.dap_an)}</span>${loi.length ? ' <span class="x">✘ bộ kiểm</span>' : ' <span class="ok">✔</span>'}${m == null ? '' : lech ? ` <span class="x">✘ giải mù: ${mathHtml(m)}</span>` : ' <span class="ok">mù khớp</span>'}</summary>
${loi.length ? `<div class="loi">${loi.map(esc).join('<br>')}</div>` : ''}<div class="lg">${dong(c.loi_giai)}</div></details>`
}
const out = opt('--out', 'reports/k4T-chiahet-duyet.html')
writeFileSync(out, `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>4T Dấu hiệu chia hết · Phép chia có dư — câu clone</title><style>${katexCss()}
:root{--bg:#fafafb;--c:#fff;--tx:#1f2937;--mu:#6b7280;--ln:#e5e7eb}@media(prefers-color-scheme:dark){:root{--bg:#0f1117;--c:#181b24;--tx:#e5e7eb;--mu:#9ca3af;--ln:#2a2f3a}}
body{margin:0;background:var(--bg);color:var(--tx);font:16px/1.6 system-ui,"Segoe UI",sans-serif;padding:16px}main{max-width:900px;margin:0 auto}h1{font-size:21px}h2{font-size:18px;margin-top:30px;border-top:3px solid var(--ln);padding-top:12px}small{color:var(--mu);font-weight:400}
details{background:var(--c);border:1px solid var(--ln);border-radius:10px;margin:8px 0;padding:8px 12px}summary{cursor:pointer}.da{color:#2563eb;font-weight:600}.ok{color:#059669;font-size:12px}.x{color:#dc2626;font-size:12px;font-weight:600}
.lg{border-top:1px dashed var(--ln);margin-top:8px;padding-top:6px}.d{margin:6px 0}.loi{color:#dc2626;font-size:14px;margin-top:6px}@media(max-width:600px){body{padding:12px}}</style></head><body><main>
<h1>4T · Dấu hiệu chia hết (NCH00512) · Phép chia có dư (NCH00513) — câu clone bổ sung cho đủ 30 câu / dạng</h1>
<p>${lo.length} câu · máy sinh theo mẫu (bám câu gốc của dạng, hoặc tên dạng khi dạng chưa có câu gốc) · bộ kiểm độc lập (đọc lại số từ đề, vét cạn mọi số / mọi bộ chữ số): ${lo.length - nHong}/${lo.length} đạt · giải mù (model khác chỉ thấy đề): ${mu.size ? `${mu.size - nLech}/${mu.size} khớp` : 'chưa có'}.
Bấm từng câu để xem lời giải. Câu đã ghi vào kho với tên đề gốc «Clone 4T CHD c1 · &lt;mẫu&gt; #&lt;số&gt;», gán dạng và tự duyệt. Thấy câu sai: bấm 🚩 báo sai trên ERP.</p>${html}</main></body></html>`)
console.log('→', out, '· bộ kiểm hỏng', nHong, '· mù lệch', nLech)
