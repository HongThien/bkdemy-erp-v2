// HTML duyệt lô k4T-cts «Cấu tạo số» 4T (đề · đáp án · lời giải 2 phần · kết quả bộ kiểm + bản giải mù).
//   node scripts/kho/clone/k4T-cts-html.mjs <lo.json> [--mu <mu.json>] [--out reports/k4T-cts-duyet.html]
import { readFileSync, writeFileSync } from 'node:fs'
import { katexCss, mathHtml, esc } from '../../lib/html-tu-chua.mjs'
import { kiemCau } from './k4T-cts-kiem.mjs'
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : d }
const lo = JSON.parse(readFileSync(a[0], 'utf8'))
const mu = new Map((opt('--mu') ? JSON.parse(readFileSync(opt('--mu'), 'utf8')) : []).map((x) => [x.id, x.dap_an]))
const nums = (s) => (String(s).replace(/\$/g, '').match(/\d+/g) || []).map(Number).join(',')
const TEN = { NDB01540: 'Viết thêm chữ số vào bên trái (bên phải) số cho trước', NDB03478: 'Viết thêm chữ số vào giữa số cho trước', NDB03479: 'Xoá một chữ số rồi so với số ban đầu', NDB03480: 'Gạch bỏ chữ số, số còn lại có hai chữ số', NDB03476: 'Chuyển chữ số cuối lên đầu số', NDB03477: 'Đổi chỗ hai chữ số của một số', NDB03481: 'Số bằng k lần chữ số hàng đơn vị của nó', NDB03482: 'Số chia cho tổng các chữ số được thương và số dư cho trước', NDB03483: 'Số gấp k lần tích các chữ số của nó', NDB03484: 'Cộng theo hàng với số viết bằng chữ', NDB03485: 'Tích hai số viết bằng chữ', NDB03486: 'Cộng, trừ viết chồng bằng chữ', NDB03487: 'Tìm x là chữ số trong biểu thức có số viết bằng chữ', NDB03488: 'So sánh hai biểu thức có số viết bằng chữ', NDB03489: 'Số đảo ngược' }
const chuan = (s) => String(s).replace(/\$|\s|\\,/g, '').toLowerCase()
const dong = (s) => String(s).split('\n\n').map((x) => `<div class="d">${mathHtml(x).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')}</div>`).join('')
let html = '', dTr = '', nHong = 0, nLech = 0
for (const c of lo) {
  if (c.dang !== dTr) { dTr = c.dang; html += `<h2>${esc(TEN[c.dang] ?? c.dang)} <small>${c.dang} · ${lo.filter((x) => x.dang === c.dang).length} câu</small></h2>` }
  const loi = kiemCau(c), m = mu.get(c.id), lech = m != null && chuan(m) !== chuan(c.dap_an) && !(nums(m) && nums(m) === nums(c.dap_an) && !/không có|mơ hồ/i.test(m))
  if (loi.length) nHong++; if (lech) nLech++
  html += `<details${loi.length || lech ? ' open' : ''}><summary><b>#${c.id}</b> ${mathHtml(c.noi_dung)} <span class="da">→ ${mathHtml(c.dap_an)}</span>${loi.length ? ' <span class="x">✘ bộ kiểm</span>' : ' <span class="ok">✔</span>'}${m == null ? '' : lech ? ` <span class="x">✘ giải mù: ${mathHtml(m)}</span>` : ' <span class="ok">mù khớp</span>'}</summary>
${loi.length ? `<div class="loi">${loi.map(esc).join('<br>')}</div>` : ''}<div class="lg">${dong(c.loi_giai)}</div></details>`
}
const out = opt('--out', 'reports/k4T-cts-duyet.html')
writeFileSync(out, `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>4T Cấu tạo số — câu clone</title><style>${katexCss()}
:root{--bg:#fafafb;--c:#fff;--tx:#1f2937;--mu:#6b7280;--ln:#e5e7eb}@media(prefers-color-scheme:dark){:root{--bg:#0f1117;--c:#181b24;--tx:#e5e7eb;--mu:#9ca3af;--ln:#2a2f3a}}
body{margin:0;background:var(--bg);color:var(--tx);font:16px/1.6 system-ui,"Segoe UI",sans-serif;padding:16px}main{max-width:900px;margin:0 auto}h1{font-size:21px}h2{font-size:18px;margin-top:30px;border-top:3px solid var(--ln);padding-top:12px}small{color:var(--mu);font-weight:400}
details{background:var(--c);border:1px solid var(--ln);border-radius:10px;margin:8px 0;padding:8px 12px}summary{cursor:pointer}.da{color:#2563eb;font-weight:600}.ok{color:#059669;font-size:12px}.x{color:#dc2626;font-size:12px;font-weight:600}
.lg{border-top:1px dashed var(--ln);margin-top:8px;padding-top:6px}.d{margin:6px 0}.loi{color:#dc2626;font-size:14px;margin-top:6px}@media(max-width:600px){body{padding:12px}}</style></head><body><main>
<h1>4T · Cấu tạo số (NCH00514) — câu clone bổ sung cho đủ 30 câu / dạng</h1>
<p>${lo.length} câu · máy sinh theo mẫu (bám câu gốc của dạng, hoặc tên dạng khi dạng chưa có câu gốc) · bộ kiểm độc lập (đọc lại số từ đề, vét cạn mọi số / mọi bộ chữ số): ${lo.length - nHong}/${lo.length} đạt · giải mù (model khác chỉ thấy đề): ${mu.size ? `${mu.size - nLech}/${mu.size} khớp` : 'chưa có'}.
Bấm từng câu để xem lời giải. Câu đã ghi vào kho với tên đề gốc «Clone 4T CTS c1 · &lt;mẫu&gt; #&lt;số&gt;», gán dạng và tự duyệt. Thấy câu sai: bấm 🚩 báo sai trên ERP.</p>${html}</main></body></html>`)
console.log('→', out, '· bộ kiểm hỏng', nHong, '· mù lệch', nLech)
