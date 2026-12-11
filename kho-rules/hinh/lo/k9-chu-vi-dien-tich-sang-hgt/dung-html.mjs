// Dựng de-xuat.html từ out_don.json · out_y.json · khong-nhan.json (+ đề gốc từ DB, chỉ đọc).
// Chạy: node kho-rules/hinh/lo/k9-chu-vi-dien-tich-sang-hgt/dung-html.mjs  (cwd = repo)
import fs from 'fs'
import pg from 'pg'
process.loadEnvFile('.env')
const D = 'kho-rules/hinh/lo/k9-chu-vi-dien-tich-sang-hgt'
const rd = f => JSON.parse(fs.readFileSync(`${D}/${f}`, 'utf8'))
const don = rd('out_don.json'), ys = rd('out_y.json'), kn = rd('khong-nhan.json'), dang = rd('dang.json')
const c = new pg.Client({ connectionString: process.env.DATABASE_URL }); await c.connect()
const goc = Object.fromEntries((await c.query(
  `select ma_cau, noi_dung, loai_cau, anh_de from hinh_hoc_cau_hoi where ma_cau = any($1)`, [don.map(d => d.ma)])).rows.map(r => [r.ma_cau, r]))
const bai = Object.fromEntries((await c.query(
  `select ma_bai_y, loi_dan, anh_de from hinh_hoc_bai_y where ma_bai_y = any($1)`, [ys.map(y => y.nguon)])).rows.map(r => [r.ma_bai_y, r]))
const anhDon = Object.fromEntries((await c.query(`select ma_cau, anh_de from hinh_hoc_cau_hoi where ma_cau in ('HHC002063','HHC002367')`)).rows.map(r => [r.ma_cau, r.anh_de]))
await c.end()

const tenD = Object.fromEntries(dang.map(d => [d.id, d.ten]))
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const txt = s => esc(s).replace(/\n/g, '<br>')
const tagD = (id, chac) => id ? `<span class="d ${chac}">${esc(tenD[id] ?? id)} <small>${id}</small></span>` : `<span class="d trong">— để trống —</span>`
const chacTxt = { cao: 'chắc', vua: 'phân vân', trong: 'trống' }
const dem = arr => { const m = {}; for (const x of arr) { const k = x.dang || '(trống)'; m[k] = (m[k] || 0) + 1 } return m }
const demAll = dem([...don, ...ys])

let h = `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>K9 · Chu vi – diện tích hình tròn: Hình → Hình giải tích (đề xuất)</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js" onload="renderMathInElement(document.body,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false})"></script>
<style>
body{font:14px/1.5 system-ui,Segoe UI,sans-serif;margin:0;padding:16px 24px;color:#1f2937;background:#f8fafc}
h1{font-size:20px;margin:0 0 4px}h2{font-size:17px;margin:28px 0 8px;border-bottom:2px solid #cbd5e1;padding-bottom:4px}
.tom{background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:12px 16px}
.tom li{margin:3px 0}
table{border-collapse:collapse;width:100%;background:#fff}
th,td{border:1px solid #e2e8f0;padding:6px 8px;vertical-align:top;text-align:left}
th{background:#f1f5f9;position:sticky;top:0}
td.ma{white-space:nowrap;font-family:monospace;font-size:12px}
.d{display:inline-block;padding:1px 6px;border-radius:4px;font-size:12.5px;background:#dcfce7}
.d.vua{background:#fef9c3}.d.trong{background:#fee2e2}
.d small{color:#64748b;font-family:monospace}
.sua{background:#e0f2fe;border-radius:4px;padding:1px 5px;font-size:12px}
.lg{font-size:12.5px;color:#334155}
details summary{cursor:pointer;color:#2563eb;font-size:12.5px}
img{max-width:220px;max-height:160px;float:right;margin-left:8px}
.canh{color:#b45309}
</style></head><body>
<h1>K9 · Chu vi – diện tích hình tròn: chuyển từ kho Hình sang Hình giải tích — ĐỀ XUẤT (chưa ghi DB)</h1>
<div>Nguồn: bài Hình HH00106 "Độ dài cung tròn…" + HH00107 "Diện tích quạt tròn…" (K9). Đích: chủ đề <b>Diện tích – Thể tích các hình</b> (NCD00164) → chuyên đề <b>Diện tích và chu vi của hình tròn</b> (NCH00747). Dựng ${new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })}.</div>
<div class="tom"><ul>
<li><b>${don.length}</b> câu ⭐ một ý + <b>2</b> câu ⭐ có a), b) trong một đề (HHC002063, HHC002367 → tách 4 câu) + <b>20</b> bài ⭐ nhiều ý (→ 42 câu) ⇒ <b>${don.length + ys.length}</b> câu mới ở kho Hình giải tích.</li>
<li>Theo dạng: ${Object.entries(demAll).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${esc(tenD[k] ?? k)}: <b>${n}</b>`).join(' · ')}</li>
<li class="canh">NDB04138 "Hình quạt và các bài toán liên quan" gần trùng tên NDB04097 "Hình quạt tròn và các bài liên quan" ⇒ mọi câu quạt đang để ở NDB04097.</li>
<li class="canh">Các câu chỉ tính diện tích / chu vi MỘT hình tròn (khăn bàn, mặt trống, từ chu vi ra diện tích…) chưa có dạng đích ⇒ đang để trống.</li>
<li><b>${kn.length}</b> câu KHÔNG nhãn (69 câu một ý + 45 ý của 20 bài không nhãn) ⇒ vào kho rác — bảng cuối trang.</li>
</ul></div>
`
// 1. câu một ý
h += `<h2>1. ${don.length} câu ⭐ một ý — chép sang Hình giải tích, đề giữ nguyên</h2><table><tr><th>Mã cũ</th><th>Đề</th><th>Dạng đề xuất</th><th>Lý do</th></tr>`
for (const d of don) {
  const g = goc[d.ma]
  h += `<tr><td class="ma">${d.ma}<br><small>${g?.loai_cau ?? ''}</small></td><td>${g?.anh_de ? `<img src="${esc(g.anh_de)}">` : ''}${txt(g?.noi_dung)}</td>
<td>${tagD(d.dang, d.chac)} <small>${chacTxt[d.chac] ?? ''}</small>${d.dang2 ? `<br>hoặc ${tagD(d.dang2, 'vua')}` : ''}</td><td>${txt(d.ly_do)}${d.ly_do_2 ? `<br><i>${txt(d.ly_do_2)}</i>` : ''}</td></tr>`
}
h += `</table>`
// 2. tách ý
h += `<h2>2. Bài nhiều ý → mỗi ý một câu (${ys.length} câu, ô xanh = đã thêm/bớt giả thiết)</h2><table><tr><th>Nguồn · ý</th><th>Đề mới (độc lập)</th><th>Dạng đề xuất</th><th>Lý do</th></tr>`
let prev = ''
for (const y of ys) {
  const b = bai[y.nguon]
  const anh = b?.anh_de ?? anhDon[y.nguon]
  h += `<tr${y.nguon !== prev ? ' style="border-top:3px solid #94a3b8"' : ''}><td class="ma">${y.nguon}<br>ý ${esc(y.nhan)}${y.ma_y_goc ? `<br><small>${y.ma_y_goc}</small>` : ''}<br><small>${esc(y.loai)}</small></td>
<td>${anh && y.nguon !== prev ? `<img src="${esc(anh)}">` : ''}${txt(y.de)}${y.sua_gia_thiet ? `<div><span class="sua">giả thiết: ${esc(y.ghi_chu_gia_thiet)}</span></div>` : ''}
${y.dap_an ? `<div class="lg"><b>Đáp án:</b> ${txt(y.dap_an)}</div>` : ''}<details><summary>lời giải</summary><div class="lg">${txt(y.loi_giai)}</div></details></td>
<td>${tagD(y.dang, y.chac)} <small>${chacTxt[y.chac] ?? ''}</small>${y.dang2 ? `<br>hoặc ${tagD(y.dang2, 'vua')}` : ''}</td><td>${txt(y.ly_do)}${y.ly_do_2 ? `<br><i>${txt(y.ly_do_2)}</i>` : ''}</td></tr>`
  prev = y.nguon
}
h += `</table>`
// 3. không nhãn
h += `<h2>3. ${kn.length} câu KHÔNG nhãn — vào kho rác (xoa_at, không xoá cứng)</h2><table><tr><th>Mã</th><th>Bài</th><th>Đề (rút gọn)</th><th>Đang nằm ở</th></tr>`
for (const k of kn) {
  const o = []
  if (k.la_goc_bai_sao) o.push('bản gốc của bài ⭐ nhiều ý (các ý đã sang mục 2)')
  if (k.tai_lieu) o.push(esc(k.tai_lieu))
  if (+k.da_dung_hs) o.push(`<b>HS đã làm ${k.da_dung_hs} lượt</b>`)
  if (k.kho_test) o.push('Kho Test')
  if (k.ban_luyen) o.push('bản luyện tự chép ở Hình–Luyện')
  h += `<tr><td class="ma">${k.ma_cau}${k.bai_y ? `<br><small>ý của ${k.bai_y}</small>` : ''}</td><td class="ma">${k.dang_chinh}</td><td>${txt(k.de)}</td><td>${o.join('<br>')}</td></tr>`
}
h += `</table></body></html>`
fs.writeFileSync(`${D}/de-xuat.html`, h)
console.log('ok', don.length, ys.length, kn.length)
