// Dựng bản XEM THỬ so-tay-hk1.html từ so-tay-hk1.md (thẻ ##PP/##VD/##TC/##CY/##NX theo spec-ban-do-toan §8.2).
// Chỉ đọc file, không đụng DB. Chạy từ gốc repo: node kho-rules/dai/lo/k9-so-tay-hk1/xem.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import katex from 'katex'

const thuMuc = dirname(fileURLToPath(import.meta.url))
const nguon = readFileSync(join(thuMuc, 'so-tay-hk1.md'), 'utf8').replace(/\r\n/g, '\n')
const escTho = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
// Công thức dựng SẴN lúc build (khung xem file của app không chạy script). Phân số hiện cỡ lớn như MathText của app.
const loiCt = []
const DOLA = String.fromCharCode(36)
const esc = (s) => s.split(DOLA).map((p, i) => {
  if (i % 2 === 0) return escTho(p)
  try { return katex.renderToString(p.replace(/\\frac(?![a-zA-Z])/g, () => '\\dfrac'), { throwOnError: true, strict: false, output: 'html' }) }
  catch (e) { loiCt.push(p.slice(0, 70) + ' → ' + e.message.slice(0, 80)); return '<b style="color:red">' + escTho(p) + '</b>' }
}).join('')

// ── 5 hình của Phần 4, vẽ bằng code (SVG) ──
const NET = 'stroke="#1f3a5f" stroke-width="2" fill="none"'
const TO = 'fill="#cfe3f7"'
const chu = (x, y, t, nghieng = true) => `<text x="${x}" y="${y}" font-size="17" font-family="Times New Roman, serif" ${nghieng ? 'font-style="italic"' : ''} fill="#1f3a5f">${t}</text>`
const diem = (x, y) => `<circle cx="${x}" cy="${y}" r="3" fill="#1f3a5f"/>`
const cuc = (cx, cy, r, doDeg) => { const a = (doDeg * Math.PI) / 180; return [cx + r * Math.cos(a), cy - r * Math.sin(a)] }
const [ax, ay] = cuc(110, 110, 80, 145), [bx, by] = cuc(110, 110, 80, 35)     // cung AB 110° phía trên
const [px, py] = cuc(110, 100, 80, 215), [qx, qy] = cuc(110, 100, 80, 325)   // dây AB phía dưới (viên phân)
const HINH = {
  'hinh-tron': `<svg viewBox="0 0 220 220" width="190"><circle cx="110" cy="110" r="80" ${TO} stroke="#1f3a5f" stroke-width="2"/><line x1="110" y1="110" x2="190" y2="110" ${NET}/>${diem(110, 110)}${chu(96, 128, 'O')}${chu(146, 103, 'R')}</svg>`,
  'cung-tron': `<svg viewBox="0 0 220 220" width="190"><circle cx="110" cy="110" r="80" stroke="#9db4cc" stroke-width="1.5" fill="none" stroke-dasharray="5 4"/><path d="M ${ax} ${ay} A 80 80 0 0 1 ${bx} ${by}" stroke="#d1495b" stroke-width="3.5" fill="none"/><line x1="110" y1="110" x2="${ax}" y2="${ay}" ${NET}/><line x1="110" y1="110" x2="${bx}" y2="${by}" ${NET}/>${diem(110, 110)}${diem(ax, ay)}${diem(bx, by)}${chu(104, 130, 'O')}${chu(ax - 20, ay - 2, 'A')}${chu(bx + 8, by - 2, 'B')}${chu(100, 96, 'n°', false)}${chu(150, 92, 'R')}${chu(104, 22, 'l')}</svg>`,
  'hinh-quat': `<svg viewBox="0 0 220 220" width="190"><circle cx="110" cy="110" r="80" stroke="#9db4cc" stroke-width="1.5" fill="none" stroke-dasharray="5 4"/><path d="M 110 110 L ${ax} ${ay} A 80 80 0 0 1 ${bx} ${by} Z" ${TO} stroke="#1f3a5f" stroke-width="2"/>${diem(110, 110)}${chu(104, 130, 'O')}${chu(ax - 20, ay - 2, 'A')}${chu(bx + 8, by - 2, 'B')}${chu(100, 92, 'n°', false)}${chu(150, 92, 'R')}</svg>`,
  'vanh-khan': `<svg viewBox="0 0 220 220" width="190"><circle cx="110" cy="110" r="90" ${TO} stroke="#1f3a5f" stroke-width="2"/><circle cx="110" cy="110" r="52" fill="#fff" stroke="#1f3a5f" stroke-width="2"/><line x1="110" y1="110" x2="110" y2="20" ${NET}/><line x1="110" y1="110" x2="162" y2="110" ${NET}/>${diem(110, 110)}${chu(94, 128, 'O')}${chu(116, 46, 'R')}${chu(130, 104, 'r')}</svg>`,
  'vien-phan': `<svg viewBox="0 0 220 220" width="190"><circle cx="110" cy="100" r="80" stroke="#1f3a5f" stroke-width="2" fill="none"/><path d="M ${px} ${py} A 80 80 0 0 0 ${qx} ${qy} Z" ${TO} stroke="#1f3a5f" stroke-width="2"/><line x1="110" y1="100" x2="${px}" y2="${py}" ${NET}/><line x1="110" y1="100" x2="${qx}" y2="${qy}" ${NET}/>${diem(110, 100)}${diem(px, py)}${diem(qx, qy)}${chu(104, 90, 'O')}${chu(px - 22, py + 12, 'A')}${chu(qx + 8, qy + 12, 'B')}${chu(140, 118, 'R')}${chu(101, 124, 'n°', false)}</svg>`,
}

const THE = { '##PP': ['pp', 'Phương pháp'], '##VD': ['vd', 'Ví dụ'], '##TC': ['tc', 'Kiến thức cần nhớ'], '##CY': ['cy', 'Chú ý'], '##NX': ['nx', 'Nhận xét'] }
let html = '', soVd = 0
const thieuThe = []
for (const doan of nguon.split(/\n[ \t]*\n/).map((d) => d.trim()).filter(Boolean)) {
  const dong = doan.split('\n')
  if (doan.startsWith('# ')) { html += `<h1>${esc(doan.slice(2))}</h1>`; soVd = 0; continue }
  if (doan.startsWith('### ')) { html += `<h3>${esc(doan.slice(4))}</h3>`; soVd = 0; continue }
  const mh = doan.match(/^\[HÌNH: ([a-z-]+)\]/)
  if (mh) { html += `<div class="hinh">${HINH[mh[1]] ?? '(thiếu hình ' + mh[1] + ')'}</div>`; continue }
  const ky = Object.keys(THE).find((k) => dong[0].startsWith(k))
  if (!ky) { thieuThe.push(doan.slice(0, 60)); html += `<p class="thieu">${esc(doan)}</p>`; continue }
  const [cls, nhan] = THE[ky]
  const tieuDe = dong[0].slice(ky.length).trim()
  const than = dong.slice(1)
  if (cls === 'pp') {
    html += `<div class="khoi pp"><span class="tag">${nhan}</span><ol>${than.map((l) => `<li>${esc(l)}</li>`).join('')}</ol></div>`
  } else if (cls === 'vd') {
    soVd++
    const i = than.findIndex((l) => /^Bài giải:/.test(l))
    if (i < 0) thieuThe.push('Ví dụ thiếu "Bài giải": ' + than[0].slice(0, 50))
    const de = i < 0 ? than : than.slice(0, i), giai = i < 0 ? [] : than.slice(i + 1)
    html += `<div class="khoi vd"><span class="tag">Ví dụ ${soVd}</span>${de.map((l) => `<p>${esc(l)}</p>`).join('')}</div>`
      + `<p class="bg">Bài giải:</p>${giai.map((l) => `<p>${esc(l)}</p>`).join('')}`
  } else {
    html += `<div class="khoi ${cls}"><span class="tag">${esc(tieuDe || nhan)}</span>${than.map((l) => `<p>${esc(l)}</p>`).join('')}</div>`
  }
}
if (loiCt.length) console.log('⚠ Công thức lỗi:', loiCt)
if (thieuThe.length) console.log('⚠ Đoạn chưa đạt chuẩn thẻ:', thieuThe)

const trang = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sổ tay kiến thức học kì 1 — Toán 9 (bản xem thử)</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.17.0/dist/katex.min.css">
<style>
body{font-family:"Times New Roman",serif;font-size:18px;line-height:1.75;color:#1c2733;max-width:860px;margin:0 auto;padding:24px 18px 80px;background:#fff}
.bia{text-align:center;margin:10px 0 34px}.bia b{display:block;font-size:30px;color:#1f3a5f;letter-spacing:.5px}.bia span{color:#5b6b7b}
h1{font-size:23px;color:#1f3a5f;text-align:center;margin:44px 0 10px;padding-top:18px;border-top:3px double #1f3a5f}
h3{font-size:19px;color:#1f5f8b;margin:28px 0 8px}
p{margin:6px 0}.khoi{position:relative;border-left:4px solid;border-radius:6px;padding:16px 14px 8px;margin:18px 0 10px}
.tag{position:absolute;top:-11px;left:10px;font:bold 13px Arial,sans-serif;color:#fff;padding:2px 9px;border-radius:10px}
.pp{border-color:#6b7785;background:#f4f6f8}.pp .tag{background:#6b7785}.pp ol{margin:0;padding-left:24px}
.vd{border-color:#b23a72;background:#fcf1f6}.vd .tag{background:#b23a72}
.tc{border-color:#2D9CDB;background:#eef7fd}.tc .tag{background:#2D9CDB}
.cy{border-color:#e08a1e;background:#fff6e9}.cy .tag{background:#e08a1e}
.nx{border-color:#1fa58c;background:#ecf9f6}.nx .tag{background:#1fa58c}
.bg{text-align:center;font-weight:bold;text-decoration:underline;margin-top:10px}
.hinh{text-align:center;margin:8px 0}.thieu{background:#ffe3e6}
p,li{overflow-x:auto;overflow-y:hidden}.katex{font-size:1.02em}
</style></head><body>
<div class="bia"><b>SỔ TAY KIẾN THỨC HỌC KÌ 1</b><span>Toán 9 · bản xem thử (chưa ghi vào hệ thống)</span></div>
${html}
</body></html>`
writeFileSync(join(thuMuc, 'so-tay-hk1.html'), trang, 'utf8')
// Bản thứ hai ở reports/ để mở qua máy chủ xem thử 'reports' (cổng 5291) — khung xem file không mở được file lớn.
writeFileSync(join(thuMuc, '../../../../reports/so-tay-hk1-k9.html'), trang, 'utf8')
console.log('Đã dựng so-tay-hk1.html —', (nguon.match(/^##VD/gm) || []).length, 'ví dụ,', (nguon.match(/^### /gm) || []).length, 'mục,', loiCt.length, 'công thức lỗi')
