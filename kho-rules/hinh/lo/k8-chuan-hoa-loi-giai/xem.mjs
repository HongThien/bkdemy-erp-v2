// Dựng bản xem thử lời giải chuẩn hoá khuôn Bước (kho Hình K8) — CHỈ ĐỌC DB, không ghi.
// node --input-type=module < kho-rules/hinh/lo/k8-chuan-hoa-loi-giai/xem.mjs   (cwd = repo; tham số qua biến XEM_BAI, mặc định HHB000941)
import pg from 'pg'
import fs from 'fs'

const BAI = process.env.XEM_BAI || 'HHB000941'
const DIR = 'kho-rules/hinh/lo/k8-chuan-hoa-loi-giai'
const env = Object.fromEntries(fs.readFileSync('.env', 'utf8').split(/\r?\n/).filter((l) => l.includes('=') && !l.startsWith('#'))
  .map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).replace(/^"|"$/g, '')]))

// nguồn mới: các khối "=== <ma_cau>"
const nguon = fs.readFileSync(`${DIR}/${BAI}.md`, 'utf8').replace(/\r\n/g, '\n')
const moi = {}
for (const k of nguon.split(/^=== /m).slice(1)) { const i = k.indexOf('\n'); moi[k.slice(0, i).trim()] = k.slice(i + 1).trim() }

const c = new pg.Client({ connectionString: env.DATABASE_URL_RO || env.DATABASE_URL }); await c.connect()
const bai = (await c.query(`select y.loi_dan, y.anh_de, h.ten_bai from hinh_hoc_bai_y y join hinh_hoc_bai h on h.ma_bai=y.dang_chinh where y.ma_bai_y=$1`, [BAI])).rows[0]
const cau = (await c.query(`select ma_cau, nhan_y, cau_hoi_y, da_biet, loi_giai from hinh_hoc_cau_hoi where bai_y=$1 and xoa_at is null order by nhan_y`, [BAI])).rows
await c.end()

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const dam = (s) => esc(s).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
const tach = (lg) => { const i = lg.indexOf('**Phần 2. Trình bày**'); return i < 0 ? { p1: '', p2: lg } : { p1: lg.slice(0, i).replace('**Phần 1. Hướng dẫn**', '').trim(), p2: lg.slice(i + 21).trim() } }

// Phần 2 khuôn Bước — logic sẽ chuyển sang src/screens/kho/ui.tsx (htmlDongLienTiep) khi Thùy duyệt
function p2Buoc(p2) {
  const dong = p2.split('\n').map((l) => l.trim()).filter(Boolean)
  if (!dong.some((l) => /^Bước\s*\d+\s*:/.test(l))) return dong.map((l) => `<div class="ml">${dam(l)}</div>`).join('')
  let out = '', mo = null // mo: 'buoc' | 'ket' | null
  const dong1 = () => { if (mo) out += '</div></div>'.slice(0, mo === 'buoc' ? 12 : 6); mo = null }
  for (const l of dong) {
    const mb = l.match(/^Bước\s*(\d+)\s*:\s*(.*)$/)
    if (mb) { dong1(); out += `<div class="buoc"><div class="buoc-dau"><span class="buoc-so">Bước ${mb[1]}</span><span class="buoc-ten">${dam(mb[2])}</span></div><div class="buoc-than">`; mo = 'buoc'; continue }
    if (/^Vậy\s/.test(l) && mo !== 'ket') { dong1(); out += '<div class="ket">'; mo = 'ket' }
    out += `<div class="ml">${dam(l)}</div>`
  }
  dong1()
  return out
}
const p1Html = (p1) => p1.split('\n').filter((l) => l.trim()).map((l) => `<div class="p1-the">${dam(l)}</div>`).join('')
const cuHtml = (p2) => p2.split('\n').filter((l) => l.trim()).map((l) => `<div class="ml">${dam(l)}</div>`).join('')

let than = ''
for (const q of cau) {
  const m = moi[q.ma_cau]
  if (!m) { than += `<p class="loi">Thiếu lời giải mới cho ${q.ma_cau}</p>`; continue }
  const n = tach(m), cu = tach(q.loi_giai || '')
  than += `<section class="y">
  <div class="y-de"><span class="y-nhan">${q.nhan_y})</span>${q.da_biet ? `<span class="gt">${esc(q.da_biet)}</span> ` : ''}${esc(q.cau_hoi_y)} <span class="ma">${q.ma_cau}</span></div>
  <div class="tab-nhan">📝 Lời giải — bản mới</div>
  <div class="lg">${p2Buoc(n.p2)}</div>
  <details><summary>💡 Hướng dẫn (tab riêng trên ERP, không in)</summary><div class="p1">${p1Html(n.p1)}</div></details>
  <details><summary>Bản đang có trên ERP (để so)</summary><div class="lg cu">${cuHtml(cu.p2)}</div></details>
</section>`
}

const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Lời giải khuôn Bước</title>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.css">
<script defer src="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js"></script>
<script defer src="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/contrib/auto-render.min.js"></script>
<style>
:root{--nen:#f6f8fb;--the:#fff;--chu:#1d2733;--mo:#5b6b7c;--vien:#d6e2ec;--dam:#1f3a5f;--buoc:#1f5f8b;--buoc-nen:#f5f9fc;--ket:#b23a72;--gt:#e6f6f3;--gt-vien:#14b8a6}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--nen:#11161d;--the:#18202a;--chu:#e3e9f0;--mo:#93a3b5;--vien:#2c3a4a;--dam:#a9c8ec;--buoc:#2f7fb5;--buoc-nen:#1c2835;--ket:#e07aa9;--gt:#12312d;--gt-vien:#2dd4bf}}
:root[data-theme="dark"]{--nen:#11161d;--the:#18202a;--chu:#e3e9f0;--mo:#93a3b5;--vien:#2c3a4a;--dam:#a9c8ec;--buoc:#2f7fb5;--buoc-nen:#1c2835;--ket:#e07aa9;--gt:#12312d;--gt-vien:#2dd4bf}
body{margin:0;background:var(--nen);color:var(--chu);font:17px/1.55 "Times New Roman",serif}
main{max-width:860px;margin:0 auto;padding:20px 16px 60px}
h1{font:700 20px/1.3 Arial,sans-serif;margin:0 0 4px}.phu{color:var(--mo);font:13px Arial,sans-serif;margin-bottom:14px}
.de{background:var(--the);border:1px solid var(--vien);border-radius:10px;padding:12px 14px;margin-bottom:16px;display:flex;gap:14px;flex-wrap:wrap}
.de p{flex:1 1 300px;margin:0}.de img{max-width:280px;width:100%;border-radius:6px;background:#fff}
.y{background:var(--the);border:1px solid var(--vien);border-radius:10px;padding:12px 14px;margin-bottom:16px}
.y-de{margin-bottom:10px}.y-nhan{font-weight:bold;margin-right:6px}.ma{color:var(--mo);font:11px Arial,sans-serif}
.gt{background:var(--gt);border-left:3px solid var(--gt-vien);padding:0 6px;border-radius:3px}
.tab-nhan{font:600 12px Arial,sans-serif;color:var(--mo);margin:4px 0 6px}
.ml{margin:4px 0}
.buoc{margin:8px 0 6px}
.buoc-dau{display:flex;width:fit-content;max-width:100%;box-sizing:border-box;align-items:baseline;gap:8px;padding:4px 12px 4px 5px;border:1px solid var(--vien);border-radius:7px;background:var(--buoc-nen)}
.buoc-so{flex:none;font:700 12px/1 Arial,sans-serif;color:#fff;background:var(--buoc);border-radius:4px;padding:4px 7px}
.buoc-ten{font-weight:bold;color:var(--dam)}
.buoc-than{margin:3px 0 0 14px;padding-left:12px;border-left:2px solid var(--vien)}
.ket{margin:10px 0 2px;font-weight:bold;color:var(--dam)}.ket .ml:first-child::before{content:"⟹ ";color:var(--ket)}
details{margin-top:8px;font-size:15px}summary{cursor:pointer;color:var(--mo);font:600 12.5px Arial,sans-serif}
.p1{margin-top:6px}.p1-the{border:1px solid var(--vien);border-radius:6px;padding:4px 8px;margin:4px 0}
.cu{opacity:.85;margin-top:6px}
.loi{color:#c0392b}
</style></head><body><main>
<h1>${esc(bai.ten_bai)} — ${BAI}</h1>
<div class="phu">Bản xem thử lời giải chuẩn hoá khuôn Bước · CHƯA ghi ERP · dựng ${new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })}</div>
<div class="de"><p>${esc(bai.loi_dan)}</p>${bai.anh_de ? `<img src="${bai.anh_de}" alt="Hình đề">` : ''}</div>
${than}
</main>
<script>document.addEventListener('DOMContentLoaded',()=>renderMathInElement(document.body,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false}))</script>
</body></html>`
fs.mkdirSync('reports', { recursive: true })
const ra = `reports/k8-loi-giai-buoc-${BAI}.html`
fs.writeFileSync(ra, html)
console.log('Đã ghi', ra, '·', cau.length, 'ý')
