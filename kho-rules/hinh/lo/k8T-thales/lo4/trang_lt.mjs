// trang_lt.mjs — dựng TRANG ĐỀ XUẤT lý thuyết + ví dụ 3 bài đồng dạng 8T (HH00129 · HH00163 · HH00164) để Thùy xem trước khi ghi DB.
//   node kho-rules/hinh/lo/k8T-thales/lo4/trang_lt.mjs <ra.html>      (không đọc DB; hình nhúng base64 từ lt/ra-dd/)
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
const katex = (await import('katex')).default
const LT = join(dirname(fileURLToPath(import.meta.url)), '..', 'lt')
const ra = process.argv[2]
if (!ra) { console.error('Dùng: node trang_lt.mjs <ra.html>'); process.exit(2) }
const BAI = [
  ['HH00129', 'Tam giác đồng dạng — ba trường hợp', 'dongdang'],
  ['HH00163', 'Đồng dạng tam giác vuông, hệ thức lượng', 'dd-vuong'],
  ['HH00164', 'Tỉ số đường cao, tỉ số diện tích hai tam giác đồng dạng', 'dd-tiso'],
]
const TEN = { 'ĐN': 'Định nghĩa', 'ĐL': 'Định lí', 'TC': 'Tính chất', 'CY': 'Chú ý', 'PP': 'Phương pháp', 'VD': 'Ví dụ' }
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const toan = (s) => esc(s).replace(/\$([^$]+)\$/g, (_, t) => { try { return katex.renderToString(t.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'), { output: 'mathml', throwOnError: false }) } catch { return '$' + t + '$' } })
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
const anh = (ten, chu) => {
  const p = join(LT, 'ra-dd', ten + '.png')
  return existsSync(p) ? `<figure><img src="data:image/png;base64,${readFileSync(p).toString('base64')}" alt="${esc(chu)}"><figcaption>${toan(chu)}</figcaption></figure>` : `<p class="loi">THIẾU HÌNH ${esc(ten)}</p>`
}
let soVD = 0
const khoi = (txt) => txt.replace(/\r\n/g, '\n').trim().split(/\n(?=##)/).map((k) => {
  const m = k.match(/^##(ĐN|ĐL|TC|CY|PP|VD)\s*(.*)\n?([\s\S]*)$/)
  if (!m) return `<p class="loi">Đoạn không thẻ: ${esc(k.slice(0, 80))}</p>`
  const [, the, tieuDe, than] = m
  const nhan = the === 'VD' ? `Ví dụ ${++soVD}` : `${TEN[the]}${tieuDe ? ' — ' + toan(tieuDe) : ''}`
  const dong = than.split('\n').map((d) => {
    const h = d.trim().match(/^\{\{HINH:([^|}]+)\|([^}]*)\}\}$/)
    if (h) return anh(h[1], h[2])
    if (!d.trim()) return '<div class="trong"></div>'
    if (/^Bài giải\s*[:.]/.test(d.trim())) return `<div class="bg">${toan(d.trim())}</div>`
    return `<div class="${/^\s+/.test(d) ? 'thut' : ''}">${toan(d.trim())}</div>`
  }).join('')
  return `<section class="the t-${the === 'ĐN' ? 'dn' : the === 'ĐL' ? 'dl' : the.toLowerCase()}"><div class="nhan">${nhan}</div>${dong}</section>`
}).join('\n')

const phan = BAI.map(([ma, ten, f]) => {
  soVD = 0
  const lt = readFileSync(join(LT, `lt-${f}.md`), 'utf8'), vd = readFileSync(join(LT, `vd-${f}.md`), 'utf8')
  return `<h2 id="${ma}">${ma} · ${esc(ten)}</h2><h3>Lý thuyết</h3>${khoi(lt)}<h3>Ví dụ</h3>${khoi(vd)}`
}).join('\n')

writeFileSync(ra, `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Hình 8T — Lý thuyết tam giác đồng dạng (đề xuất)</title>
<meta name="description" content="Đề xuất lý thuyết + ví dụ + hình cho 3 bài Hình–Học 8T chủ đề Tam giác đồng dạng, chưa ghi DB.">
<style>
:root{--bg:#f5f3ee;--card:#fff;--fg:#1d2330;--muted:#5e6676;--line:#e2ddd0;--dn:#c89b52;--dl:#7c5cbf;--tc:#2D9CDB;--cy:#d9822b;--pp:#6b7280;--vd:#b23a72}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#15181e;--card:#1d222b;--fg:#e8eaee;--muted:#9aa3b2;--line:#2e3542;color-scheme:dark}}
:root[data-theme="dark"]{--bg:#15181e;--card:#1d222b;--fg:#e8eaee;--muted:#9aa3b2;--line:#2e3542;color-scheme:dark}
body{background:var(--bg);color:var(--fg);font:15.5px/1.65 system-ui,-apple-system,"Segoe UI",sans-serif;margin:0;padding:20px 16px 48px}
main{max-width:860px;margin:0 auto}h1{font-size:24px;margin:0 0 6px}.sub{color:var(--muted)}nav a{margin-right:14px;color:var(--tc)}
h2{margin:34px 0 4px;font-size:21px;border-bottom:2px solid var(--line);padding-bottom:4px}h3{margin:18px 0 6px;font-size:16px;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}
.the{background:var(--card);border:1px solid var(--line);border-left:5px solid var(--c);border-radius:10px;padding:10px 16px;margin:12px 0}
.nhan{font-weight:700;color:var(--c);margin-bottom:4px}.t-dn{--c:var(--dn)}.t-dl{--c:var(--dl)}.t-tc{--c:var(--tc)}.t-cy{--c:var(--cy)}.t-pp{--c:var(--pp)}.t-vd{--c:var(--vd)}
.thut{padding-left:18px}.trong{height:8px}.bg{margin-top:8px;font-weight:600}
figure{margin:10px 0;text-align:center}figure img{max-width:100%;height:auto;max-height:360px;background:#fff;border-radius:6px}figcaption{font-size:13px;color:var(--muted)}
.loi{color:#c0392b;font-weight:700}math{font-size:1.05em}
</style></head><body><main>
<h1>Hình 8T — Lý thuyết chủ đề Tam giác đồng dạng</h1>
<p class="sub">Bản ĐỀ XUẤT, chưa ghi DB (05/12). Ba bài: HH00129 → HH00163 → HH00164. Ví dụ tự soạn, không trùng bài tập sách đang nhập vào kho luyện. Mọi khẳng định và đáp số đã kiểm bằng máy (toạ độ ngẫu nhiên, 0 sai); hình vẽ bằng code, tên điểm không đè đường. Nói "ghi" thì mới ghi.</p>
<nav>${BAI.map(([ma, ten]) => `<a href="#${ma}">${ma}</a>`).join('')}</nav>
${phan}
</main></body></html>`)
console.log('Trang đề xuất:', ra)
