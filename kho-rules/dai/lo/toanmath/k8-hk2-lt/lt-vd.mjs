// lt-vd.mjs — lý thuyết + ví dụ bản đồ K8 học kì II (mỗi chủ đề một tệp nháp .txt cạnh script này).
//   node kho-rules/dai/lo/toanmath/k8-hk2-lt/lt-vd.mjs kiem [tệp]   — kiểm thẻ bằng PARSER THẬT của app + KaTeX (không đụng DB)
//   node kho-rules/dai/lo/toanmath/k8-hk2-lt/lt-vd.mjs html [tệp]   — dựng <tệp>.html xem trước (công thức ra MathML, không cần mạng)
//   node kho-rules/dai/lo/toanmath/k8-hk2-lt/lt-vd.mjs thu  [tệp]   — CHỈ ĐỌC DB: ô nào đang trống (sẽ ghi), ô nào đã có nội dung (bỏ qua)
//   node kho-rules/dai/lo/toanmath/k8-hk2-lt/lt-vd.mjs ghi  [tệp]   — GHI THẬT, chỉ ô đang trống (spec-ban-do-toan §2.8), chỉ khi Thùy nói "ghi" (§12 L6)
// [tệp] mặc định phan-thuc.txt. Khuôn tệp nháp: "@@@ <mã> <ly_thuyet|vi_du> | nguon: …" rồi thân; dòng "%%" là chú thích.
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url'; import os from 'node:os'
const HERE = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'))
const ROOT = path.resolve(HERE, '../../../../..')
const req = createRequire(path.join(ROOT, 'package.json'))
const [CACH, TEP = 'phan-thuc.txt'] = process.argv.slice(2)
if (!['kiem', 'html', 'thu', 'ghi'].includes(CACH)) { console.error('Dùng: lt-vd.mjs kiem|html|thu|ghi [tệp.txt]'); process.exit(2) }
const CHU_DE = { 'phan-thuc.txt': 'NCD00280', 'pt-ham-so.txt': 'NCD00281', 'xac-suat.txt': 'NCD00282', 'hinh-chop.txt': 'NCD00283', 'du-lieu.txt': 'NCD00279' }[TEP]
const TEN_CHU_DE = { NCD00280: 'Phân thức đại số', NCD00281: 'Phương trình bậc nhất và hàm số bậc nhất', NCD00282: 'Xác suất', NCD00283: 'Hình chóp', NCD00279: 'Dữ liệu và biểu đồ' }[CHU_DE]
if (!CHU_DE) { console.error('Chưa khai báo chủ đề cho tệp ' + TEP); process.exit(2) }

// ── đọc tệp nháp ──
const raw = fs.readFileSync(path.join(HERE, TEP), 'utf8').replace(/\r/g, '')
const items = []
for (const khoi of raw.split(/^@@@ /m).slice(1)) {
  const dau = khoi.slice(0, khoi.indexOf('\n')); const than = khoi.slice(khoi.indexOf('\n') + 1).split('\n').filter((l) => !l.startsWith('%%')).join('\n').trim()
  const m = dau.match(/^(N(?:NB|DB)\d{5})\s+(ly_thuyet|vi_du)(?:\s*\|\s*nguon:\s*(.*))?$/)
  if (!m) { console.error('Dòng đầu khối sai khuôn: @@@ ' + dau); process.exit(1) }
  items.push({ id: m[1], cot: m[2], nguon: (m[3] || '').trim(), than })
}

// ── parser thật của app (src/lib/lythuyetBlocks.ts, bỏ kiểu bằng typescript) ──
const ts = req('typescript')
const js = ts.transpileModule(fs.readFileSync(path.join(ROOT, 'src/lib/lythuyetBlocks.ts'), 'utf8'), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText
const tam = path.join(os.tmpdir(), `lythuyetBlocks-${process.pid}.mjs`); fs.writeFileSync(tam, js)
const P = await import(pathToFileURL(tam).href); fs.unlinkSync(tam)
const katex = req('katex')
const toan = (s) => [...s.matchAll(/\$([^$]+)\$/g)].map((x) => x[1])

// ── kiểm ──
const loi = []
const trung = new Set()
for (const it of items) {
  const noi = `${it.id} ${it.cot}`; const bao = (s) => loi.push(`${noi}: ${s}`)
  if (trung.has(noi)) bao('khối lặp'); trung.add(noi)
  if (it.id.startsWith('NNB') && it.cot !== 'ly_thuyet') bao('nhóm không có ô ví dụ')
  if (!it.than) bao('thân rỗng')
  if (/[\x00-\x09\x0b-\x1f]/.test(it.than)) bao('có ký tự điều khiển / tab')
  if (/\\times|\*\*|^\s*Bước\s*\d/m.test(it.than)) bao('có \\times, ** hoặc "Bước N" gõ tay')
  for (const [i, l] of it.than.split('\n').entries()) if ((l.match(/\$/g) || []).length % 2) bao(`dòng ${i + 1} số dấu $ lẻ: ${l.slice(0, 60)}`)
  for (const f of toan(it.than)) { try { katex.renderToString(f, { throwOnError: true, strict: 'ignore' }) } catch (e) { bao(`KaTeX lỗi ở $${f.slice(0, 50)}$: ${e.message.slice(0, 80)}`) } }
  const bl = P.parseLyThuyetBlocks(it.than)
  if (it.cot === 'ly_thuyet') {
    for (const b of bl) { if (b.loai === 'text' || b.loai === 'nhan_giai') bao(`đoạn thiếu thẻ: ${b.noiDung.slice(0, 50)}`); if (b.loai === 'vi_du' || b.loai === 'bai_tap') bao('lý thuyết không được chứa ví dụ / bài tập'); if (!b.noiDung) bao('khối thẻ không có nội dung') }
    for (const b of bl.filter((x) => x.loai === 'phuong_phap')) if (P.splitPhuongPhapBuoc(b.noiDung).length < 2) bao('##PP dưới 2 bước')
  } else {
    const vd = bl.filter((b) => b.loai === 'vi_du'); if (vd.length < 2) bao(`chỉ có ${vd.length} ví dụ`)
    if (bl[0]?.loai !== 'vi_du') bao('khối ví dụ phải mở bằng ##VD')
    bl.forEach((b, i) => {
      if (b.loai !== 'vi_du') return
      if (!b.noiDung) bao('##VD không có đề'); if (P.splitViDu(b.noiDung).loiGiai) bao('"Bài giải" dính trong khung đề (thiếu dòng trống trước nó)')
      if (bl[i + 1]?.loai !== 'nhan_giai') bao(`ví dụ ${b.tieuDe}: ngay sau đề phải là dòng "Bài giải:"`)
      if (bl[i + 2]?.loai !== 'text') bao(`ví dụ ${b.tieuDe}: không có lời giải`)
    })
    for (const b of bl) if (!['vi_du', 'nhan_giai', 'text'].includes(b.loai)) bao(`ô ví dụ lẫn khối ${b.loai}`)
  }
}
const dem = (c, p) => items.filter((i) => i.cot === c && i.id.startsWith(p)).length
console.log(`${TEP}: lý thuyết nhóm ${dem('ly_thuyet', 'NNB')} · lý thuyết dạng ${dem('ly_thuyet', 'NDB')} · ô ví dụ ${dem('vi_du', 'NDB')} (${items.filter((i) => i.cot === 'vi_du').reduce((s, i) => s + (i.than.match(/^##VD/gm) || []).length, 0)} ví dụ)`)
if (loi.length) { console.log('✘ ' + loi.length + ' lỗi:'); for (const l of loi) console.log('  - ' + l); process.exit(1) }
console.log('✔ đạt cổng thẻ + KaTeX')
if (CACH === 'kiem') process.exit(0)

// ── html xem trước ──
if (CACH === 'html') {
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const mt = (s) => esc(s).replace(/\$([^$]+)\$/g, (_, f) => katex.renderToString(f.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'), { output: 'mathml', throwOnError: false, strict: 'ignore' }))
  const dong = (s) => s.split('\n').map((l) => `<div class="d">${mt(l)}</div>`).join('')
  const TEN = { dinh_nghia: 'Định nghĩa', dinh_ly: 'Định lý', tinh_chat: 'Tính chất', chu_y: 'Chú ý', phuong_phap: 'Phương pháp', nhan_xet: 'Nhận xét' }
  const ve = (than) => P.parseLyThuyetBlocks(than).map((b) => {
    if (b.loai === 'nhan_giai') return '<div class="bg">Bài giải:</div>'
    if (b.loai === 'text') return `<div class="tx">${dong(b.noiDung)}</div>`
    if (b.loai === 'vi_du') return `<div class="k vi_du"><span class="tag">${b.tieuDe}</span>${dong(b.noiDung)}</div>`
    const td = `<span class="tag">${TEN[b.loai]}${b.tieuDe ? ' · ' + mt(b.tieuDe) : ''}</span>`
    if (b.loai === 'phuong_phap') return `<div class="k ${b.loai}">${td}<ol>${P.splitPhuongPhapBuoc(b.noiDung).map((x) => `<li>${mt(x)}</li>`).join('')}</ol></div>`
    return `<div class="k ${b.loai}">${td}${dong(b.noiDung)}</div>`
  }).join('\n')
  const ids = JSON.parse(fs.readFileSync(path.join(HERE, '../batch/k8-hk2-ban-do-ids.json'), 'utf8'))
  const md = fs.readFileSync(path.join(ROOT, 'kho-rules/dai/ban-do-moi-k8-hk2-de-xuat.md'), 'utf8')
  const tenDang = {}
  // tên dạng: đọc theo thứ tự bảng trong đề xuất (bảng thứ i ↔ nhóm thứ i), giống bdm-k8-hk2-dung.mjs
  { const L = md.split(/\r?\n/); const a = L.findIndex((l) => l.startsWith('## 2.')), b = L.findIndex((l) => l.startsWith('## 7.')); const tb = []
    for (let i = a; i < b; i++) { if (!L[i].startsWith('|')) continue; const r = []; while (i < b && L[i].startsWith('|')) r.push(L[i++]); tb.push(r.slice(2).map((x) => x.replace(/^\||\|$/g, '').split('|').map((c) => c.trim()))) }
    ids.nhom.forEach((n, i) => n.dang.forEach((d, k) => { tenDang[d] = { ten: tb[i][k][1].replace(/\*\*/g, ''), mo_ta: tb[i][k][2] } })) }
  const nhomCua = ids.nhom.filter((n) => n.chu_de === CHU_DE)
  const lay = (id, cot) => items.find((i) => i.id === id && i.cot === cot)
  let h = ''
  for (const [ni, n] of nhomCua.entries()) {
    h += `<h2>Nhóm ${ni + 1}. ${esc(n.ten)} <code>${n.nhom}</code></h2>`
    const lt = lay(n.nhom, 'ly_thuyet'); h += `<h4>Lý thuyết nhóm (kiến thức chung)</h4>` + (lt ? `<div class="ng">Nguồn: ${esc(lt.nguon)}</div>` + ve(lt.than) : '<p class="tr">— để trống —</p>')
    for (const [di, d] of n.dang.entries()) {
      const a = lay(d, 'ly_thuyet'), v = lay(d, 'vi_du'); const t = tenDang[d] || { ten: '?', mo_ta: '' }
      h += `<section><h3>${ni + 1}.${di + 1} ${esc(t.ten)} <code>${d}</code></h3><div class="mt"><b>Mô tả nhận biết (đang có trên DB):</b> ${mt(t.mo_ta)}</div>`
      h += `<div class="hai"><div><h4>Lý thuyết dạng</h4>${a ? ve(a.than) : '<p class="tr">— để trống —</p>'}</div><div><h4>Ví dụ</h4>${v ? `<div class="ng">Nguồn đề: ${esc(v.nguon)}</div>` + ve(v.than) : '<p class="tr">— để trống —</p>'}</div></div></section>`
    }
  }
  const out = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>K8 HK2 — ${TEN_CHU_DE}: lý thuyết + ví dụ</title><style>
:root{--bg:#f4f5f7;--card:#fff;--fg:#1c1c1e;--mut:#6b6b70;--line:#dcdde3}
body{background:var(--bg);color:var(--fg);font:15px/1.6 system-ui,"Segoe UI",sans-serif;max-width:1180px;margin:0 auto;padding:16px 16px 80px}
h1{font-size:22px;margin:6px 0}h2{font-size:18px;margin:34px 0 8px;padding-top:14px;border-top:2px solid var(--line)}h3{font-size:16px;margin:0 0 6px}h4{font-size:12px;letter-spacing:.04em;text-transform:uppercase;color:var(--mut);margin:10px 0 6px}
code{background:#e9eaf0;border-radius:4px;padding:1px 5px;font-size:12px;font-weight:400}section{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px 16px;margin:12px 0}
.hai{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:18px}@media(max-width:820px){.hai{grid-template-columns:1fr}}
.mt{font-size:13.5px;color:#444;background:#f6f6f9;border-radius:8px;padding:6px 10px}.ng{font-size:12.5px;color:var(--mut);margin:2px 0 6px}.tr{color:var(--mut)}
.k{border-left:4px solid;border-radius:8px;padding:8px 12px 8px;margin:8px 0;background:#fafafa}.tag{display:block;font-size:12px;font-weight:700;letter-spacing:.03em;text-transform:uppercase;margin-bottom:3px}
.dinh_nghia{border-color:#c89b52;background:#fbf6ec}.dinh_nghia .tag{color:#9a7230}.dinh_ly{border-color:#7c5cbf;background:#f4f0fb}.dinh_ly .tag{color:#7c5cbf}
.tinh_chat{border-color:#2D9CDB;background:#eef7fd}.tinh_chat .tag{color:#1f7fb8}.chu_y{border-color:#e08a1e;background:#fdf4e7}.chu_y .tag{color:#b96d10}
.phuong_phap{border-color:#8a8d96;background:#f3f4f6}.phuong_phap .tag{color:#5d6069}.nhan_xet{border-color:#1fa39a;background:#eaf7f6}.nhan_xet .tag{color:#16847c}
.vi_du{border-color:#b23a72;background:#fbeef4}.vi_du .tag{color:#b23a72}.bg{text-align:center;font-weight:700;text-decoration:underline;margin:8px 0 4px}
.tx{margin:4px 0 8px}.d{margin:3px 0}section,.k{overflow-x:auto}ol{margin:2px 0 0 0;padding-left:22px}li{margin:3px 0}math{font-size:1.08em}
.dau{background:#fff8dc;border:1px solid #ecd98a;border-radius:10px;padding:10px 14px;font-size:14px}
</style></head><body><h1>Khối 8 học kì II — chủ đề ${TEN_CHU_DE} <code>${CHU_DE}</code></h1>
<div class="dau"><b>BẢN XEM TRƯỚC của tệp nháp</b> (đã ghi DB hay chưa: xem <code>kho-rules/dai/ban-do-moi-k8-ghi-chu.md</code> mục I; sau khi ghi thì DB là nguồn đúng). Lý thuyết ${dem('ly_thuyet', 'NNB')} nhóm + ${dem('ly_thuyet', 'NDB')} dạng, ví dụ ${dem('vi_du', 'NDB')} dạng × 2. Lý thuyết viết theo SGK Toán 8 Kết nối tri thức ${CHU_DE === 'NCD00279' ? '' : 'tập 2, '}${{ NCD00280: 'chương VI (bài 21–24)', NCD00281: 'chương VII (bài 25–29)', NCD00282: 'chương VIII (bài 30–32)', NCD00283: 'chương X (bài 38–39)', NCD00279: 'tập 1 chương V (bài 18–20)' }[CHU_DE]}; ví dụ lấy từ đề thi / đề cương thật đã soát ĐẠT + kiểm mù (mã đề ghi ở dòng "Nguồn đề"). Khung màu dựng bằng đúng parser thẻ của app. Tệp nháp: <code>kho-rules/dai/lo/toanmath/k8-hk2-lt/${TEP}</code>.</div>
${h}</body></html>`
  const ra = path.join(HERE, TEP.replace(/\.txt$/, '.html')); fs.writeFileSync(ra, out); console.log('✔ ' + ra); process.exit(0)
}

// ── DB: thu = chỉ đọc · ghi = ghi thật (chỉ ô trống) ──
const pg = req('pg')
const env = Object.fromEntries(fs.readFileSync(path.join(ROOT, '.env'), 'utf8').split(/\r?\n/).filter((l) => /^[A-Z_]+=/.test(l)).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).replace(/^"|"$/g, '')]))
const GHI = CACH === 'ghi'
const KHOA = `${process.env.BK_LV || 'C:/Users/WBPC/bk-kho-lam-viec'}/ghi.lock`
if (GHI) { try { fs.writeFileSync(KHOA, `lt-vd ${TEP} ${new Date().toISOString()} pid ${process.pid}\n`, { flag: 'wx' }) } catch { console.error('⏸ đang có lượt ghi khác (' + KHOA + ') — chờ lượt đó xong'); process.exit(3) } }
const c = new pg.Client({ connectionString: env.DATABASE_URL }); await c.connect()
let ma = 0
try {
  await c.query(GHI ? 'begin' : 'begin transaction read only'); await c.query("set local statement_timeout='60s'")
  let ghi = 0; const bo = []
  for (const it of items) {
    const nhom = it.id.startsWith('NNB')
    const hien = (await c.query(nhom ? `select n.${it.cot} v from dai_bdm_nhom n where n.id=$1 and n.chu_de_id=$2` : `select d.${it.cot} v from dai_bdm_dang_bai d join dai_bdm_nhom n on n.id=d.nhom_id where d.id=$1 and n.chu_de_id=$2`, [it.id, CHU_DE])).rows[0]
    if (!hien) { bo.push(`${it.id} ${it.cot}: không có trong chủ đề ${CHU_DE}`); continue }
    if ((hien.v || '').trim()) { bo.push(`${it.id} ${it.cot}: ô đã có nội dung (${hien.v.trim().length} ký tự) — không ghi đè`); continue }
    if (GHI) {
      const r = await c.query(nhom ? `update dai_bdm_nhom set ${it.cot}=$2, updated_at=now() where id=$1 and chu_de_id=$3 and coalesce(btrim(${it.cot}),'')=''` : `update dai_bdm_dang_bai d set ${it.cot}=$2, updated_at=now() from dai_bdm_nhom n where d.id=$1 and n.id=d.nhom_id and n.chu_de_id=$3 and coalesce(btrim(d.${it.cot}),'')=''`, [it.id, it.than, CHU_DE])
      if (r.rowCount === 1) ghi++; else bo.push(`${it.id} ${it.cot}: dòng đổi giữa chừng`)
    } else ghi++
  }
  console.log(`${GHI ? 'GHI' : 'THỬ (chỉ đọc)'}: ${GHI ? 'đã ghi' : 'sẽ ghi'} ${ghi} ô · bỏ qua ${bo.length}`); for (const b of bo) console.log('  - ' + b)
  await c.query(GHI ? 'commit' : 'rollback'); if (GHI) console.log('đã COMMIT')
} catch (e) { await c.query('rollback').catch(() => {}); console.error('LỖI — đã rollback: ' + e.message); ma = 1 } finally { await c.end(); if (GHI) fs.unlinkSync(KHOA) }
process.exit(ma)
