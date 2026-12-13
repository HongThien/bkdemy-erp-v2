// khuc.mjs — BƯỚC 3 (spec-giai-bai §C0): chia tệp chỉ-đề dài thành KHÚC cho trạm giải, rồi GHÉP các khúc đã giải lại theo NHÃN câu.
//
//   node kho-rules/dai/lo/dot-1112-chi-de/khuc.mjs chia <NHOM> <MA> [--co 40] [--co-hinh 14]
//       ⇒ giai/<NHOM>/khuc/<MA>.<khúc>.de.md   (bản đề của khúc — KHÔNG sửa)   khúc = k1, k2 … (Đại · HGT · Hình trắc nghiệm · Hình K6)
//                                                                              h1, h2 … (Hình tự luận K7 · K9 — trạm Hình, ít câu)
//   node kho-rules/dai/lo/dot-1112-chi-de/khuc.mjs ghep <NHOM> <MA>
//       ⇒ giai/<NHOM>/<MA>.soan.md  từ các tệp giai/<NHOM>/khuc/<MA>.<khúc>.soan.md
//       Nối câu bằng NHÃN (duy nhất trong tệp); kiểm phần đề của từng câu Y NGUYÊN tệp chỉ-đề (dòng Đề · phương án · Hình), kho / loại không đổi;
//       thiếu câu / thừa câu / đề bị đổi chữ ⇒ dừng, không ghi tệp ghép.
//   node kho-rules/dai/lo/dot-1112-chi-de/khuc.mjs kiem <NHOM> <MA> <khúc>     ⇒ chỉ kiểm một khúc (trạm tự chạy)
// Không đụng DB.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const GOC = 'C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/kho-rules/dai/lo/dot-1112-chi-de'
const args = process.argv.slice(2)
const [lenh, NHOM, MA, KHUC] = args.filter((a, i) => !a.startsWith('--') && !['--co', '--co-hinh'].includes(args[i - 1]))
const opt = (k, md) => { const i = args.indexOf(k); return i >= 0 ? Number(args[i + 1]) : md }
if (!['chia', 'ghep', 'kiem'].includes(lenh) || !NHOM || !MA) { console.error('Dùng: khuc.mjs chia|ghep|kiem <NHOM> <MA> [khúc]'); process.exit(2) }
const KHOI = { K3: 3, LTV6: 6, NTL6: 6, LMN6: 6, A7: 7, TM7: 7, A9: 9 }[NHOM]
const tepDe = `${GOC}/${NHOM}/${MA}.soan.md`, dirKhuc = `${GOC}/giai/${NHOM}/khuc`

// tách tệp soạn: đầu tệp · các mục (PHẦN / câu) · ghi chú cuối
function tach(md) {
  md = md.replace(/\r\n/g, '\n')
  const iGC = md.search(/^## GHI CHÚ/m)
  const than = iGC >= 0 ? md.slice(0, iGC) : md, ghiChu = iGC >= 0 ? md.slice(iGC).trim() : ''
  const dong = than.split('\n')
  const dau = [], muc = []
  let cur = null
  for (const d of dong) {
    if (/^## PHẦN /.test(d)) { cur = null; muc.push({ loai: 'phan', dong: d.trim() }); continue }
    if (/^### /.test(d)) { cur = { loai: 'cau', dau: d.trim(), than: [] }; muc.push(cur); continue }
    if (cur) cur.than.push(d); else if (!muc.length) dau.push(d)
    else if (d.trim()) throw new Error(`dòng lạc giữa PHẦN và câu: «${d.slice(0, 60)}»`)
  }
  for (const m of muc) if (m.loai === 'cau') {
    while (m.than.length && !m.than[m.than.length - 1].trim()) m.than.pop()
    const t = m.dau.replace(/^###\s*/, '').split('|').map((x) => x.trim())
    m.nhan = t[0]; m.kv = Object.fromEntries(t.slice(1).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)] }))
  }
  return { dau: dau.join('\n').trim(), muc, ghiChu }
}
// phần ĐỀ của một câu = các dòng trước "**Phần 2. Trình bày**", bỏ dòng Ghi chú / Chưa chắc / Hình giải và dòng trống
const phanDe = (than) => {
  const i = than.findIndex((d) => /^\*\*Phần [12]\./.test(d.trim()) || /^\*\*Sơ đồ tư duy\*\*/.test(d.trim()))
  return (i >= 0 ? than.slice(0, i) : than).map((d) => d.trimEnd()).filter((d) => d.trim() && !/^\*\*(Ghi chú|Chưa chắc|Hình giải):\*\*/.test(d))
}
const soY = (m) => m.than.filter((d) => /^[a-h]\)\s/.test(d) || /^\d{1,2}\)\s/.test(d)).length

const de = tach(readFileSync(tepDe, 'utf8'))
const cauDe = de.muc.filter((m) => m.loai === 'cau')
{ const s = new Set(); for (const q of cauDe) { if (s.has(q.nhan)) throw new Error(`nhãn trùng trong tệp chỉ-đề: ${q.nhan}`); s.add(q.nhan) } }

if (lenh === 'chia') {
  mkdirSync(dirKhuc, { recursive: true })
  const CO = opt('--co', 40), CO_HINH = opt('--co-hinh', 14)
  const laHinhTL = (q) => [7, 9].includes(KHOI) && q.kv.kho === 'hinh_hoc' && q.kv.loai === 'tu_luan'
  const nang = (q) => 1 + 0.5 * soY(q)
  // gán khúc cho từng câu, theo thứ tự tệp; khúc thường ngắt ưu tiên ở ranh giới PHẦN
  const gan = new Map()
  let k = 1, w = 0, h = 1, wh = 0
  let phanHienTai = null, wPhan = new Map()
  { let p = null; for (const m of de.muc) { if (m.loai === 'phan') p = m.dong; else if (!laHinhTL(m)) wPhan.set(p, (wPhan.get(p) ?? 0) + nang(m)) } }
  for (const m of de.muc) {
    if (m.loai === 'phan') {
      phanHienTai = m.dong
      if (w > 0 && w + (wPhan.get(phanHienTai) ?? 0) > CO && w >= CO * 0.45) { k++; w = 0 } // PHẦN kế không vừa ⇒ mở khúc mới
      continue
    }
    if (laHinhTL(m)) { const n = Math.max(1, soY(m)); if (wh > 0 && wh + n > CO_HINH) { h++; wh = 0 } wh += n; gan.set(m.nhan, `h${h}`); continue }
    if (w + nang(m) > CO * 1.15) { k++; w = 0 }
    w += nang(m); gan.set(m.nhan, `k${k}`)
  }
  const ten = [...new Set(gan.values())].sort((a, b) => a[0].localeCompare(b[0]) || Number(a.slice(1)) - Number(b.slice(1)))
  for (const t of ten) {
    const ra = [de.dau, '']
    let p = null, pDaGhi = null
    for (const m of de.muc) {
      if (m.loai === 'phan') { p = m.dong; continue }
      if (gan.get(m.nhan) !== t) continue
      if (pDaGhi !== p) { ra.push(p, ''); pDaGhi = p }
      ra.push(m.dau, ...m.than, '')
    }
    ra.push('## GHI CHÚ CHO NGƯỜI DUYỆT', 'Không', '')
    writeFileSync(join(dirKhuc, `${MA}.${t}.de.md`), ra.join('\n'))
    const ds = cauDe.filter((q) => gan.get(q.nhan) === t)
    console.log(`${MA}.${t}: ${ds.length} câu (TN ${ds.filter((q) => q.kv.loai === 'trac_nghiem').length} · TLN ${ds.filter((q) => q.kv.loai === 'tra_loi_ngan').length} · TL ${ds.filter((q) => q.kv.loai === 'tu_luan').length}; Hình ${ds.filter((q) => q.kv.kho === 'hinh_hoc').length} · HGT ${ds.filter((q) => q.kv.kho === 'hgt').length}; có hình đề ${ds.filter((q) => q.than.some((d) => /^\*\*Hình:\*\*/.test(d))).length}) · ${ds[0].nhan} → ${ds[ds.length - 1].nhan}`)
  }
  process.exit(0)
}

// ── kiem / ghep ──
const loi = []
const daGiai = new Map() // nhãn → { muc, khuc }
const ghiChuThem = []
const tepKhuc = lenh === 'kiem' ? [`${MA}.${KHUC}.soan.md`] : readdirSync(dirKhuc).filter((f) => f.startsWith(MA + '.') && f.endsWith('.soan.md')).sort()
if (!tepKhuc.length) { console.error('không có tệp khúc đã giải'); process.exit(2) }
for (const f of tepKhuc) {
  const kh = f.slice(MA.length + 1).replace('.soan.md', '')
  if (!existsSync(join(dirKhuc, f))) { loi.push(`thiếu tệp ${f}`); continue }
  const g = tach(readFileSync(join(dirKhuc, f), 'utf8'))
  const deKhuc = existsSync(join(dirKhuc, `${MA}.${kh}.de.md`)) ? tach(readFileSync(join(dirKhuc, `${MA}.${kh}.de.md`), 'utf8')).muc.filter((m) => m.loai === 'cau').map((m) => m.nhan) : null
  const co = g.muc.filter((m) => m.loai === 'cau')
  if (deKhuc) { for (const n of deKhuc) if (!co.some((q) => q.nhan === n)) loi.push(`${kh}: THIẾU câu «${n}»`) }
  for (const q of co) {
    const goc = cauDe.find((x) => x.nhan === q.nhan)
    if (!goc) { loi.push(`${kh}: câu «${q.nhan}» không có trong tệp chỉ-đề (đổi nhãn?)`); continue }
    if (deKhuc && !deKhuc.includes(q.nhan)) loi.push(`${kh}: câu «${q.nhan}» không thuộc khúc này`)
    if (daGiai.has(q.nhan)) { loi.push(`câu «${q.nhan}» có ở hai khúc (${daGiai.get(q.nhan).khuc}, ${kh})`); continue }
    if (q.kv.kho !== goc.kv.kho || q.kv.loai !== goc.kv.loai) loi.push(`${kh} ${q.nhan}: đổi kho / loại (${goc.kv.kho}/${goc.kv.loai} → ${q.kv.kho}/${q.kv.loai})`)
    if (!('dap_an' in q.kv)) loi.push(`${kh} ${q.nhan}: dòng câu thiếu dap_an=`)
    if (q.kv.dang && q.kv.dang !== '—') loi.push(`${kh} ${q.nhan}: lượt này KHÔNG phân dạng — bỏ trường dang=`)
    const a = phanDe(goc.than), b = phanDe(q.than)
    if (a.join('\n') !== b.join('\n')) { const i = a.findIndex((x, j) => x !== b[j]); loi.push(`${kh} ${q.nhan}: phần ĐỀ khác tệp chỉ-đề — dòng ${i + 1}: gốc «${(a[i] ?? '(hết)').slice(0, 70)}» ≠ «${(b[i] ?? '(hết)').slice(0, 70)}»`) }
    if (!q.than.some((d) => d.trim() === '**Phần 2. Trình bày**')) loi.push(`${kh} ${q.nhan}: thiếu "**Phần 2. Trình bày**"`)
    if (q.than.some((d) => /^\*\*Phần 1\./.test(d.trim()))) loi.push(`${kh} ${q.nhan}: có Phần 1 — bước 3 không viết Hướng dẫn`)
    daGiai.set(q.nhan, { muc: q, khuc: kh })
  }
  const gc = g.ghiChu.replace(/^## GHI CHÚ[^\n]*\n?/, '').trim()
  if (gc && gc !== 'Không') ghiChuThem.push(`- [bước 3, khúc ${kh}] ` + gc.replace(/^-\s*/, '').replace(/\n-\s*/g, `\n- [bước 3, khúc ${kh}] `))
}
if (lenh === 'ghep') for (const q of cauDe) if (!daGiai.has(q.nhan)) loi.push(`chưa khúc nào giải câu «${q.nhan}»`)
if (loi.length) { console.error(`❌ ${loi.length} lỗi:\n  ` + loi.join('\n  ')); process.exit(1) }
if (lenh === 'kiem') { console.log(`✔ khúc ${KHUC}: ${daGiai.size} câu, phần đề y nguyên tệp chỉ-đề`); process.exit(0) }

// dòng đầu `luat:` lấy từ khúc đầu (các khúc cùng mã — khác thì báo)
const maLuat = new Set(tepKhuc.map((f) => readFileSync(join(dirKhuc, f), 'utf8').split(/\r?\n/)[0].trim()))
if (maLuat.size !== 1) { console.error('❌ các khúc mang mã luật khác nhau: ' + [...maLuat].join(' | ')); process.exit(1) }
const dauMoi = de.dau.split('\n'); dauMoi[0] = [...maLuat][0]
const ra = [dauMoi.join('\n'), '']
for (const m of de.muc) {
  if (m.loai === 'phan') { ra.push(m.dong, ''); continue }
  const g = daGiai.get(m.nhan).muc
  ra.push(g.dau, ...g.than, '')
}
ra.push(de.ghiChu || '## GHI CHÚ CHO NGƯỜI DUYỆT', ...ghiChuThem, '')
writeFileSync(`${GOC}/giai/${NHOM}/${MA}.soan.md`, ra.join('\n'))
console.log(`✔ ghép ${tepKhuc.length} khúc · ${daGiai.size} câu ⇒ giai/${NHOM}/${MA}.soan.md`)
