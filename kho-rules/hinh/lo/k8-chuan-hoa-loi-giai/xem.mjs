// Dựng bản xem thử lời giải chuẩn hoá khuôn Bước (kho Hình K8) — CHỈ ĐỌC DB, không ghi.
// Trình bày theo sổ tay K9 (spec-so-tay-kien-thuc §3–§5): đề trong khung tông nhạt, mỗi ý một khung + hình riêng góc phải lời giải,
// công thức dựng sẵn bằng KaTeX, CÙNG cỡ chữ thường, chữ cái + số trong công thức dùng Times.
// Chạy từ gốc repo: node kho-rules/hinh/lo/k8-chuan-hoa-loi-giai/xem.mjs [HHB000941]
import pg from 'pg'
import fs from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import katex from 'katex'

const BAI = process.argv[2] ?? 'HHB000941'
const thuMuc = dirname(fileURLToPath(import.meta.url))
const { HINH } = await import(`./hinh-${BAI}.mjs`)
const env = Object.fromEntries(fs.readFileSync('.env', 'utf8').split(/\r?\n/).filter((l) => l.includes('=') && !l.startsWith('#'))
  .map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).replace(/^"|"$/g, '')]))

// nguồn mới: các khối "=== <ma_cau>" (nguyên văn cột loi_giai)
const nguon = fs.readFileSync(join(thuMuc, `${BAI}.md`), 'utf8').replace(/\r\n/g, '\n')
const moi = {}
for (const k of nguon.split(/^=== /m).slice(1)) { const i = k.indexOf('\n'); moi[k.slice(0, i).trim()] = k.slice(i + 1).trim() }

const c = new pg.Client({ connectionString: env.DATABASE_URL_RO || env.DATABASE_URL }); await c.connect()
// DON-<dạng>: câu đơn — mỗi câu một khối, đề = noi_dung
const DON = BAI.startsWith('DON-') ? BAI.slice(4) : null
const bai = DON ? { loi_dan: '(các câu đơn — đề nằm trong từng khối)', ten_bai: (await c.query(`select ten_bai from hinh_hoc_bai where ma_bai=$1`, [DON])).rows[0].ten_bai }
  : (await c.query(`select y.loi_dan, h.ten_bai from hinh_hoc_bai_y y join hinh_hoc_bai h on h.ma_bai=y.dang_chinh where y.ma_bai_y=$1`, [BAI])).rows[0]
const cau = DON ? (await c.query(`select ma_cau, ma_cau nhan_y, noi_dung cau_hoi_y, null da_biet, loi_giai from hinh_hoc_cau_hoi where ma_cau = any($1) and xoa_at is null order by ma_cau`, [Object.keys(moi)])).rows
  : (await c.query(`select ma_cau, nhan_y, cau_hoi_y, da_biet, loi_giai from hinh_hoc_cau_hoi where bai_y=$1 and xoa_at is null order by nhan_y`, [BAI])).rows
await c.end()

// ── công thức dựng sẵn (như sổ tay K9) ──
const escTho = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const DOLA = String.fromCharCode(36)
const loiCt = []
const esc = (s) => s.split(DOLA).map((p, i) => {
  if (i % 2 === 0) return escTho(p).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
  try { return katex.renderToString(p.replace(/\\frac(?![a-zA-Z])/g, () => '\\dfrac'), { throwOnError: true, strict: false, output: 'html' }) }
  catch (e) { loiCt.push(p.slice(0, 60) + ' → ' + e.message.slice(0, 60)); return '<b style="color:red">' + escTho(p) + '</b>' }
}).join('')

const tach = (lg) => { const i = lg.indexOf('**Phần 2. Trình bày**'); return i < 0 ? { p1: '', p2: lg } : { p1: lg.slice(0, i).replace('**Phần 1. Hướng dẫn**', '').trim(), p2: lg.slice(i + 21).trim() } }

// ── Phần 2 khuôn Bước — logic sẽ chuyển sang trình hiển thị dùng chung của ERP khi Thùy duyệt ──
// "Bước N: <đích>" = tiêu đề bước · dòng mở một mệnh đề = gạch ◆ · dòng nối ("nên …", "và …", "hay …") và các điều kiện sau "… có:"
// thụt vào dưới gạch trước · từ dòng "Vậy …" = kết luận (đậm, ⟹).
const NOI = /^(nên|và|hay|suy ra)\s/i
function p2Buoc(p2) {
  const dong = p2.split('\n').map((l) => l.trim()).filter(Boolean)
  let out = '', buoc = false, ul = false, ket = false, dieuKien = false
  const dongUl = () => { if (ul) { out += '</li></ul>'; ul = false } }
  const dongBuoc = () => { dongUl(); if (buoc) { out += '</div>'; buoc = false } }
  for (const l of dong) {
    const mb = l.match(/^Bước\s*(\d+)\s*:\s*(.*)$/)
    if (mb) { dongBuoc(); out += `<div class="buoc"><div class="buoc-dau"><span class="buoc-so">Bước ${mb[1]}</span><span class="buoc-ten">${esc(mb[2])}</span></div>`; buoc = true; dieuKien = false; continue }
    if (ket || /^Vậy\s/.test(l)) { if (!ket) { dongBuoc(); out += '<div class="ket">' ; ket = true } out += `<p>${esc(l)}</p>`; continue }
    if (!buoc) { out += `<p class="mo">${esc(l)}</p>`; continue }
    const tiep = ul && (NOI.test(l) || dieuKien)
    if (dieuKien && /^(Do đó|Suy ra)\s/.test(l)) dieuKien = false
    if (tiep && (NOI.test(l) || dieuKien)) out += `<span class="tiep">${esc(l)}</span>`
    else { if (!ul) { out += '<ul class="gach">'; ul = true } else out += '</li>'; out += `<li>${esc(l)}` }
    if (/có:\s*$/.test(l)) dieuKien = true
  }
  dongBuoc(); if (ket) out += '</div>'
  return out
}
const p1Html = (p1) => p1.split('\n').filter((l) => l.trim()).map((l) => `<p>${esc(l)}</p>`).join('')
const tiLe = (svg) => { const v = svg.match(/viewBox="([^"]*)"/); const [, , w, h] = v[1].trim().split(/\s+/).map(Number); return h / w }

let than = ''
for (const q of cau) {
  const m = moi[q.ma_cau]
  if (!m) { than += `<p class="thieu">Thiếu lời giải mới cho ${q.ma_cau}</p>`; continue }
  const n = tach(m), cu = tach(q.loi_giai || ''), hinh = HINH[q.ma_cau]
  than += `<div class="cau">
<div class="khoi vd"><span class="tag">Ý ${q.nhan_y}</span>${q.da_biet ? `<p class="gt">${esc(q.da_biet)}</p>` : ''}<p>${esc(q.cau_hoi_y)} <span class="ma">${q.ma_cau}</span></p></div>
<div class="giai" style="--tl:${hinh ? tiLe(hinh).toFixed(4) : 0}">${hinh ? `<div class="giu"></div><div class="hinh-phai">${hinh}</div>` : '<p class="thieu">Thiếu hình</p>'}<div class="loi-giai">${p2Buoc(n.p2)}</div></div>
<details><summary>💡 Hướng dẫn (tab riêng trên ERP, không in)</summary><div class="p1">${p1Html(n.p1)}</div></details>
<details><summary>Bản đang có trên ERP (để so)</summary><div class="cu">${cu.p2.split('\n').filter((l) => l.trim()).map((l) => `<p>${esc(l)}</p>`).join('')}</div></details>
</div>`
}

const trang = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Lời giải khuôn Bước</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.17.0/dist/katex.min.css">
<style>
body{font-family:"Times New Roman",serif;font-size:17px;line-height:1.75;color:#1c2733;max-width:860px;margin:0 auto;padding:24px 16px 80px;background:#fff}
h1{font-size:22px;color:#1f3a5f;margin:0 0 2px}.phu{font:13px Arial,sans-serif;color:#6b7785;margin-bottom:8px}
p{margin:6px 0}.khoi{position:relative;border-left:4px solid;border-radius:6px;padding:16px 14px 8px;margin:22px 0 10px}
.tag{position:absolute;top:-11px;left:10px;font:bold 13px Arial,sans-serif;color:#fff;padding:2px 9px;border-radius:10px}
.tc{border-color:#2D9CDB;background:#eef7fd}.tc .tag{background:#2D9CDB}
.vd{border-color:#b23a72;background:#fcf1f6}.vd .tag{background:#b23a72}
.gt{color:#0f5e57}.ma{font:11px Arial,sans-serif;color:#8a96a3}
.cau{margin-bottom:30px}.loi-giai{margin-top:4px}
.buoc{margin:8px 0 4px}.buoc-dau{display:flex;width:fit-content;max-width:100%;box-sizing:border-box;align-items:baseline;gap:8px;margin:0 0 3px;padding:4px 12px 4px 5px;border:1px solid #d6e2ec;border-radius:7px;background:#f5f9fc}
.buoc-so{flex:none;font:700 12px/1 Arial,sans-serif;color:#fff;background:#1f5f8b;border-radius:4px;padding:4px 7px;letter-spacing:.02em}
.buoc-ten{font-weight:bold;color:#1f3a5f}
ul.gach{list-style:none;margin:2px 0 4px;padding-left:22px}ul.gach li{position:relative;margin:5px 0;padding-left:15px}
ul.gach li::before{content:"";position:absolute;left:1px;top:.62em;width:7px;height:7px;background:#e08a1e;transform:rotate(45deg);border-radius:1.5px}
.tiep{display:block;padding-left:1.4em}
p.mo{margin:4px 0;font-style:italic;color:#33475b}
.ket{margin:10px 0 4px;font-weight:bold;color:#1f3a5f}.ket p{margin:2px 0}.ket p:first-child::before{content:"⟹ ";color:#b23a72}.ket p+p{padding-left:1.4em}
/* hình góc trên phải lời giải, chữ chảy quanh (như sổ tay) */
.giai{--w:40%}.giai::after{content:"";display:block;clear:both}
.giu{width:var(--w);height:0;padding-bottom:calc(var(--w) * var(--tl) + 10px);margin-bottom:calc(-1 * (var(--w) * var(--tl) + 10px))}
.hinh-phai{float:right;width:var(--w);margin:2px 0 8px 18px}.hinh-phai svg{width:100%;height:auto}
@media (max-width:640px){.hinh-phai{float:none;width:100%;margin:0 0 8px}.giu{display:none}}
details{margin:6px 0 0;font-size:16px}summary{cursor:pointer;font:600 12.5px Arial,sans-serif;color:#6b7785}
.p1,.cu{border:1px dashed #d6e2ec;border-radius:6px;padding:4px 12px;margin-top:4px}
.thieu{background:#ffe3e6}
/* Công thức cùng cỡ chữ thường; chữ cái + số trong công thức dùng Times (Thùy 06/12, sổ tay K9) */
.katex{font-size:1em}
.katex .mathnormal{font-family:"Times New Roman",serif;font-style:italic}.katex .mord:not(.mathnormal):not(.accent),.katex .mathrm,.katex .text{font-family:"Times New Roman",serif}
</style></head><body>
<h1>${escTho(bai.ten_bai)} — ${BAI}</h1>
<div class="phu">Bản xem thử lời giải khuôn Bước · CHƯA ghi ERP</div>
<div class="khoi tc"><span class="tag">Đề bài</span><p>${esc(bai.loi_dan)}</p></div>
${than}
</body></html>`
fs.mkdirSync('reports', { recursive: true })
const ra = `reports/k8-loi-giai-buoc-${BAI}.html`
fs.writeFileSync(ra, trang)
console.log('Đã ghi', ra, '·', cau.length, 'ý ·', loiCt.length, 'công thức lỗi', loiCt)
