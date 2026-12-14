// Dựng trang ĐỀ XUẤT bài cho Sổ tay Đại số 8 (Thùy 14/12): bài tiêu biểu theo từng dạng của bản đồ + bài đặc biệt.
// Chỉ dựng HTML để duyệt — không đọc DB, không ghi DB.
//   node kho-rules/dai/lo/k8-so-tay-dai/de-xuat.mjs
// Nguồn: chup.json (350 câu của ba chuyên đề Đại số 8 + cây bản đồ lớp 8, chụp từ DB ngày 14/12)
//        chon.txt  (dạng nào lấy bài nào · gộp bài nào · loại bài nào)
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import katex from 'katex'

const DAY = dirname(fileURLToPath(import.meta.url))
const GOC = join(DAY, '../../../..')
const chup = JSON.parse(readFileSync(join(DAY, 'chup.json'), 'utf8'))
const chonTxt = readFileSync(join(DAY, 'chon.txt'), 'utf8')

let loi = 0
const bao = (...a) => { loi++; console.error('  ✗', ...a) }
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const ct = (q, khoi) => {
  try { return katex.renderToString(q, { throwOnError: true, strict: false, output: 'html', displayMode: khoi }) }
  catch (e) { bao('công thức lỗi:', q.slice(0, 80), '—', e.message.slice(0, 80)); return `<code class="loi">${esc(q)}</code>` }
}
const chu = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\r?\n/g, '<br>')
const dung = (s) => {
  let ra = '', cuoi = 0
  const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g
  for (let m; (m = re.exec(s));) { ra += chu(s.slice(cuoi, m.index)) + (m[1] != null ? ct(m[1], true) : ct(m[2], false)); cuoi = re.lastIndex }
  return ra + chu(s.slice(cuoi))
}

// ───── dữ liệu
const cau = new Map(chup.cau.map((c) => [c.id, c]))
const dang = new Map(chup.bando.map((d) => [d.id, d]))
const TEN_CD = Object.fromEntries(chup.tai_lieu.map((t) => [t.ky_hieu, t.ten]))
const MUC = { tb: ['Tiêu biểu', 'tb'], db: ['Đặc biệt', 'db'], cn: ['Cân nhắc', 'cn'] }

// ───── đọc chon.txt
const muc = []; let cur = null, bai = null
for (const [i, dongRaw] of chonTxt.split(/\r?\n/).entries()) {
  const dong = dongRaw.trim(); if (!dong || dong.startsWith('#')) continue
  const kieu = dong[0]; const [dau, ...sau] = dong.slice(1).split('|').map((x) => x.trim())
  if (kieu === '@') {
    cur = { ma: dau, ten: sau[0] ?? null, bai: [], gopDau: [], loai: [] }; bai = null; muc.push(cur)
    if (dau !== 'X' && dau !== 'LOAI' && !dang.has(dau)) bao(`dòng ${i + 1}: không có dạng ${dau} trong bản đồ lớp 8`)
  } else if (kieu === '+') { bai = { id: dau, muc: sau[0], vi: sau.slice(1).join(' | '), gop: [] }; cur.bai.push(bai); if (!MUC[bai.muc]) bao(`dòng ${i + 1}: mức lạ ${bai.muc}`) }
  else if (kieu === '=') { const g = { ids: dau.split(/\s+/), vi: sau.join(' | ') }; (bai ? bai.gop : cur.gopDau).push(g) }
  else if (kieu === '-') cur.loai.push({ ids: dau.split(/\s+/), vi: sau.join(' | ') })
  else bao(`dòng ${i + 1}: không hiểu "${dong.slice(0, 40)}"`)
}
// mỗi câu đúng một chỗ
const cho = new Map()
const ghi = (id, o) => { if (!cau.has(id)) return bao('không có câu', id); if (cho.has(id)) return bao('câu xếp hai chỗ:', id); cho.set(id, o) }
for (const m of muc) {
  for (const b of m.bai) { ghi(b.id, { kieu: 'chon', m, b }); for (const g of b.gop) for (const id of g.ids) ghi(id, { kieu: 'gop', m, b }) }
  for (const g of m.gopDau) for (const id of g.ids) ghi(id, { kieu: 'gop', m })
  for (const g of m.loai) for (const id of g.ids) ghi(id, { kieu: 'loai', m, vi: g.vi })
}
for (const c of chup.cau) if (!cho.has(c.id)) bao('câu chưa được xếp:', c.id, c.ma)

// ───── đánh mã đề xuất theo chủ đề: A = Đơn thức – đa thức · B = Hằng đẳng thức · C = PTĐTTNT · D = ngoài bản đồ
const CHU_DE = [...new Map(chup.bando.map((d) => [d.chu_de_id, d.chu_de])).entries()].map(([id, ten]) => ({ id, ten }))
const CHU = { NCD00153: 'A', NCD00154: 'B', NCD00155: 'C' }
const dem = { A: 0, B: 0, C: 0, D: 0 }
const mucTheoDang = new Map(muc.filter((m) => dang.has(m.ma)).map((m) => [m.ma, m]))
const thuTu = [...chup.bando.filter((d) => mucTheoDang.has(d.id)).map((d) => mucTheoDang.get(d.id)), ...muc.filter((m) => m.ma === 'X')]
for (const m of thuTu) for (const b of m.bai) { const k = m.ma === 'X' ? 'D' : CHU[dang.get(m.ma).chu_de_id]; b.so = `${k}${++dem[k]}` }

// ───── dựng từng phần
const LOAI = { tu_luan: 'Tự luận', trac_nghiem: 'Trắc nghiệm' }
const nguonCau = (c) => c.de ?? (c.nguon === 'clone' ? 'câu clone' : c.nguon === 'le' ? 'câu lẻ' : c.lop ? 'ví dụ của dạng (kho trên lớp)' : (c.nguon ?? ''))
const nhanCau = (c) => `<span class="ma" title="${esc(TEN_CD[c.cd])}">${c.id}</span> <span class="mc">${c.ma}</span>`
const deBai = (c) => {
  let h = `<div class="de">${dung(c.nd.trim())}</div>`
  if (c.lc) h += `<div class="lc">${c.lc.map((x, i) => `<span><b>${'ABCD'[i] ?? i + 1}.</b> ${dung(String(x))}</span>`).join('')}</div>`
  if (typeof c.anh === 'string' && c.anh.startsWith('http')) h += `<img class="anh" loading="lazy" src="${esc(c.anh)}" alt="hình của đề">`
  return h
}
const co = (c) => [
  LOAI[c.loai] ?? 'Trả lời ngắn', c.ds ? `Đáp số: ${dung(/^[\s\S]*[\\^_{}][\s\S]*$/.test(c.ds) && !c.ds.includes('$') ? `$${c.ds}$` : c.ds)}` : null,
  c.anh ? '<span class="co hinh">có hình</span>' : null, c.duyet ? null : '<span class="co chua">chưa duyệt trong kho</span>',
].filter(Boolean).join(' · ')
const khacGan = []   // chỗ xếp khác với dạng đang gán trong kho
const theBai = (m, b) => {
  const c = cau.get(b.id); if (!c) return ''
  if (dang.has(m.ma) && c.dang && c.dang !== m.ma) khacGan.push({ c, xep: m.ma, so: b.so })
  const gop = b.gop.map((g) => `<details class="gop"><summary>Gộp ${g.ids.length} bài cùng khuôn — ${dung(g.vi)}</summary>${g.ids.map((id) => { const x = cau.get(id); if (!x) return ''
    if (dang.has(m.ma) && x.dang && x.dang !== m.ma) khacGan.push({ c: x, xep: m.ma, so: `gộp vào ${b.so}` })
    return `<div class="gb">${nhanCau(x)}<div>${deBai(x)}<p class="phu nho">${co(x)} · ${esc(nguonCau(x))}</p></div></div>` }).join('')}</details>`).join('')
  return `<div class="bai ${MUC[b.muc]?.[1]}" id="${b.so}"><div class="bh"><span class="id">${b.so}</span><span class="muc ${b.muc}">${MUC[b.muc]?.[0]}</span>${nhanCau(c)}<span class="phu nho">${co(c)}</span></div>
${deBai(c)}<p class="vi"><b>Vì sao:</b> ${dung(b.vi)}</p><p class="phu nho ng">Nguồn: ${esc(nguonCau(c))} · ${esc(TEN_CD[c.cd])}</p>${gop}</div>`
}
const khoiLoai = (m) => m.loai.map((g) => `<div class="bai loai"><div class="bh"><span class="muc lo">Loại</span>${g.ids.map((id) => nhanCau(cau.get(id))).join(' ')}</div><p class="vi">${dung(g.vi)}</p>
<details class="gop"><summary>Xem đề</summary>${g.ids.map((id) => { const x = cau.get(id); return `<div class="gb">${nhanCau(x)}<div>${deBai(x)}<p class="phu nho">${co(x)}</p></div></div>` }).join('')}</details></div>`).join('')

const soBai = (m) => m.bai.length + m.bai.reduce((s, b) => s + b.gop.reduce((t, g) => t + g.ids.length, 0), 0) + m.gopDau.reduce((t, g) => t + g.ids.length, 0) + m.loai.reduce((t, g) => t + g.ids.length, 0)
const tk = {}   // thống kê theo chủ đề
let than = ''
const trong = []   // dạng của bản đồ không có bài
for (const cd of CHU_DE) {
  const ds = chup.bando.filter((d) => d.chu_de_id === cd.id)
  const t = tk[cd.id] = { ten: cd.ten, dang: ds.length, coBai: 0, cau: 0, tb: 0, db: 0, cn: 0, gop: 0, loai: 0 }
  for (const d of ds) { const m = mucTheoDang.get(d.id); if (!m) { trong.push(d); continue }
    t.coBai++; t.cau += soBai(m); for (const b of m.bai) { t[b.muc]++; t.gop += b.gop.reduce((s, g) => s + g.ids.length, 0) } t.loai += m.loai.reduce((s, g) => s + g.ids.length, 0) }
  if (!CHU[cd.id]) continue
  than += `<h2 id="${cd.id}">${CHU[cd.id]}. ${esc(cd.ten)} <span class="phu">${t.coBai} / ${t.dang} dạng có bài · ${t.tb + t.db + t.cn} bài đề xuất</span></h2>`
  let chuyenDe = '', nhom = ''
  for (const d of ds) {
    if (d.chuyen_de_id !== chuyenDe) { chuyenDe = d.chuyen_de_id; than += `<h3>${esc(d.chuyen_de)}</h3>` }
    if (d.nhom_id !== nhom) { nhom = d.nhom_id; const cung = ds.filter((x) => x.nhom_id === nhom); const thieu = cung.filter((x) => !mucTheoDang.has(x.id))
      than += `<div class="nhom"><b>Nhóm:</b> ${dung(d.nhom)}${thieu.length ? `<span class="thieu"> · ${thieu.length === cung.length ? 'cả nhóm' : thieu.length + ' dạng'} chưa có bài trong ba chuyên đề: ${thieu.map((x) => dung(x.ten)).join('; ')}</span>` : ''}</div>` }
    const m = mucTheoDang.get(d.id); if (!m) continue
    than += `<div class="dang"><div class="dt"><b>${dung(d.ten)}</b><span class="mc">${d.id}</span>${d.muc_do ? `<span class="phu nho">mức ${d.muc_do} của bản đồ</span>` : ''}<span class="phu nho">${soBai(m)} câu trong chuyên đề → ${m.bai.length} bài đề xuất</span></div>
<div class="db">${m.bai.map((b) => theBai(m, b)).join('')}${khoiLoai(m)}</div></div>`
  }
}
const ngoai = muc.filter((m) => m.ma === 'X')
than += `<h2 id="ngoai">D. Bài không khớp dạng nào của bản đồ <span class="phu">${dem.D} bài</span></h2>` + ngoai.map((m) => `<div class="dang"><div class="dt"><b>${dung(m.ten)}</b><span class="phu nho">chưa có dạng trong bản đồ</span></div><div class="db">${m.bai.map((b) => theBai(m, b)).join('')}</div></div>`).join('')

// ───── tổng hợp
const tatCa = thuTu.flatMap((m) => m.bai.map((b) => ({ m, b, c: cau.get(b.id) })))
const nMuc = (k) => tatCa.filter((x) => x.b.muc === k).length
const nGop = [...cho.values()].filter((x) => x.kieu === 'gop').length, nLoai = [...cho.values()].filter((x) => x.kieu === 'loai').length
const CD_NC = new Set(['NCH00289', 'NCH00294', 'NCH00477', 'NCH00476'])   // các chuyên đề nâng cao của bản đồ
const laNC = (m) => m.ma === 'X' || CD_NC.has(dang.get(m.ma).chuyen_de_id)
const phan = [['Phần 1. Đơn thức – đa thức', (m) => !laNC(m) && dang.get(m.ma).chu_de_id === 'NCD00153'], ['Phần 2. Hằng đẳng thức', (m) => !laNC(m) && dang.get(m.ma).chu_de_id === 'NCD00154'],
  ['Phần 3. Phân tích đa thức thành nhân tử', (m) => !laNC(m) && dang.get(m.ma).chu_de_id === 'NCD00155'], ['Phần 4. Nâng cao', laNC]]
  .map(([ten, loc]) => { const x = tatCa.filter((y) => loc(y.m)); return { ten, n: x.length, ma: x.length ? `${x[0].b.so} … ${x[x.length - 1].b.so}` : '', tb: x.filter((y) => y.b.muc === 'tb').length, db: x.filter((y) => y.b.muc === 'db').length, cn: x.filter((y) => y.b.muc === 'cn').length } })
const dongNC = (ten, cdIds) => { const x = tatCa.filter((y) => dang.has(y.m.ma) && cdIds.includes(dang.get(y.m.ma).chuyen_de_id)); return `<tr><td>${ten}</td><td class="so">${x.length}</td><td>${x.map((y) => `<a class="tro" href="#${y.b.so}">${y.b.so}</a>`).join(' ')}</td></tr>` }

const thieuMau = thuTu.filter((m) => dang.has(m.ma) && m.bai.length && !m.bai.some((b) => b.muc === 'tb'))
const dacBiet = tatCa.filter((x) => x.b.muc !== 'tb')
const bangDacBiet = `<table><tr><th>Mã</th><th>Mức</th><th>Dạng của bản đồ</th><th>Đề bài</th><th>Điểm đặc biệt</th></tr>${dacBiet.map(({ m, b, c }) => `<tr><td class="hep"><a class="tro" href="#${b.so}"><b>${b.so}</b></a></td><td class="hep"><span class="muc ${b.muc}">${MUC[b.muc][0]}</span></td><td>${dung(dang.get(m.ma)?.ten ?? m.ten)}</td><td>${dung(c.nd.trim().length > 230 ? c.nd.trim().slice(0, c.nd.trim().lastIndexOf(' ', 230)) + ' …' : c.nd.trim())}</td><td>${dung(b.vi)}</td></tr>`).join('')}</table>`

const nhomTrong = (cdId) => { const ds = trong.filter((d) => d.chu_de_id === cdId); const theoNhom = new Map(); for (const d of ds) (theoNhom.get(d.nhom) ?? theoNhom.set(d.nhom, []).get(d.nhom)).push(d)
  return [...theoNhom.entries()].map(([n, x]) => `<tr><td>${dung(n)}</td><td>${x.map((d) => `${dung(d.ten)} <span class="mc">${d.id}</span>`).join('<br>')}</td></tr>`).join('') }
const bangTrong = CHU_DE.map((cd) => { const t = tk[cd.id]; const n = t.dang - t.coBai; if (!n) return ''
  return CHU[cd.id] ? `<h3>${esc(cd.ten)} — ${n} / ${t.dang} dạng chưa có bài</h3><table><tr><th style="width:32%">Nhóm</th><th>Dạng chưa có bài</th></tr>${nhomTrong(cd.id)}</table>`
    : `<p><b>${esc(cd.ten)}</b> <span class="mc">${cd.id}</span> — cả ${t.dang} dạng, ba chuyên đề không có câu nào.</p>` }).join('')

const bangKhac = `<table><tr><th>Câu</th><th>Kho đang gán</th><th>Trang này xếp vào</th><th>Ở đâu</th></tr>${khacGan.map(({ c, xep, so }) => `<tr><td class="hep">${nhanCau(c)}</td><td>${dung(dang.get(c.dang)?.ten ?? c.dang)} <span class="mc">${c.dang}</span></td><td>${dung(dang.get(xep).ten)} <span class="mc">${xep}</span></td><td class="hep">${esc(so)}</td></tr>`).join('')}</table>`
const tro = (id) => { const c = cau.get(id); if (!c) { bao('trỏ câu không có', id); return id } return nhanCau(c) }
const loaiChung = muc.filter((m) => m.ma === 'LOAI').map(khoiLoai).join('')

const html = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sổ tay Đại số 8 — đề xuất bài theo bản đồ</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.17.0/dist/katex.min.css">
<style>
:root{--muc:#1f2937;--nhat:#6b7280;--vien:#e5e7eb;--nen:#f8fafc;--xanh:#0f766e;--xanhn:#ecfdf5;--cam:#b45309;--camn:#fffbeb;--lam:#1d4ed8;--lamn:#eff6ff;--do:#b91c1c;--don:#fef2f2}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;padding:28px 40px 90px;font:16px/1.55 "Segoe UI",system-ui,sans-serif;color:var(--muc);background:#fff}
h1{font-size:26px;margin:0 0 4px}h2{font-size:21px;margin:48px 0 10px;padding-bottom:6px;border-bottom:2px solid var(--muc);scroll-margin-top:52px}
h2 .phu{font-size:14.5px;font-weight:400;margin-left:10px}h3{font-size:17px;margin:26px 0 8px;color:var(--xanh)}
p{margin:8px 0}.phu{color:var(--nhat);font-size:14.5px}.nho{font-size:13.5px}
a{color:var(--lam)}a.tro{text-decoration:none;border-bottom:1px dotted var(--lam)}
nav{position:sticky;top:0;z-index:5;background:#fff;border-bottom:1px solid var(--vien);margin:14px -40px 0;padding:9px 40px;display:flex;flex-wrap:wrap;gap:6px 18px;font-size:14.5px}
nav a{text-decoration:none}
table{border-collapse:collapse;width:100%;margin:10px 0 16px;font-size:15px}
th,td{border:1px solid var(--vien);padding:7px 10px;vertical-align:top;text-align:left}
th{background:var(--nen);font-weight:600}td.so,th.so{text-align:right;white-space:nowrap}td.hep{white-space:nowrap}
.luoi{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;margin:14px 0}
.luoi .o{border:1px solid var(--vien);border-radius:8px;padding:10px 14px;background:var(--nen)}.luoi b{display:block;font-size:24px}.luoi span{font-size:14px;color:var(--nhat)}
.muc{display:inline-block;font-size:12.5px;font-weight:600;padding:1px 8px;border-radius:999px;white-space:nowrap}
.muc.tb{background:var(--xanhn);color:var(--xanh)}.muc.db{background:var(--camn);color:var(--cam)}.muc.cn{background:var(--lamn);color:var(--lam)}.muc.lo{background:var(--don);color:var(--do)}
.id{display:inline-block;font:600 13.5px/1 ui-monospace,Consolas,monospace;background:var(--muc);color:#fff;padding:4px 7px;border-radius:4px}
.ma{font:600 12.5px/1 ui-monospace,Consolas,monospace;border:1px solid var(--vien);border-radius:4px;padding:2px 5px;background:#fff;white-space:nowrap}
.mc{font:12px/1 ui-monospace,Consolas,monospace;color:var(--nhat);white-space:nowrap}
.nhom{margin:16px 0 6px;padding:6px 12px;background:var(--nen);border-left:3px solid var(--muc);font-size:15px}.nhom .thieu{color:var(--nhat);font-size:14px}
.dang{display:grid;grid-template-columns:270px minmax(0,1fr);gap:14px;padding:10px 0;border-bottom:1px solid var(--vien);align-items:start}
.dt{display:flex;flex-direction:column;gap:3px;padding-top:4px;position:sticky;top:50px}.dt b{font-size:15.5px;line-height:1.35}
.db{display:flex;flex-direction:column;gap:8px;min-width:0}
.bai{border:1px solid var(--vien);border-left:4px solid var(--xanh);border-radius:6px;padding:8px 14px 8px;background:#fff;scroll-margin-top:56px}
.bai.db{border-left-color:var(--cam)}.bai.cn{border-left-color:var(--lam)}.bai.loai{border-left-color:var(--do);background:#fffdfd}
.bh{display:flex;flex-wrap:wrap;align-items:center;gap:6px 9px;margin-bottom:5px}
.de{margin:2px 0 4px;overflow-x:auto}.lc{display:flex;flex-wrap:wrap;gap:4px 28px;margin:2px 0 4px;font-size:15px}
.anh{display:block;max-height:210px;max-width:100%;margin:6px 0;border:1px solid var(--vien);border-radius:4px}
.vi{margin:4px 0 2px;font-size:15px}.ng{margin:0}
.co{font-size:12.5px;padding:0 6px;border-radius:4px}.co.hinh{background:var(--lamn);color:var(--lam)}.co.chua{background:#f3f4f6;color:var(--nhat)}
details.gop{margin:6px 0 2px;font-size:14.5px}details.gop>summary{cursor:pointer;color:var(--nhat)}
.gb{display:grid;grid-template-columns:auto minmax(0,1fr);gap:10px;align-items:start;padding:6px 0 4px 14px;border-top:1px dashed var(--vien);margin-top:5px}.gb .ma{margin-right:4px}.gb .anh{max-height:130px}
code.loi{background:var(--don);color:var(--do)}
.hop{border:1px solid var(--vien);border-radius:8px;padding:10px 16px;margin:12px 0;background:var(--nen)}
ul{margin:6px 0;padding-left:22px}li{margin:4px 0}
@media (max-width:900px){body{padding:20px 16px 70px}nav{margin:14px -16px 0;padding:9px 16px}.dang{grid-template-columns:1fr}.dt{position:static}}
@media print{nav{display:none}details.gop{display:none}}
</style></head><body>
<h1>Sổ tay Đại số 8 — đề xuất bài theo bản đồ kiến thức</h1>
<p class="phu">Bản để Thùy duyệt · 14/12/2026 · Mới là danh sách bài. Chưa viết lời giải theo khuôn sổ tay, chưa dựng sổ tay, chưa ghi gì lên ERP. Mỗi bài đề xuất có một mã (A… B… C… D…) để Thùy trả lời "bỏ" hoặc "đổi" theo mã.</p>
<nav><a href="#tom">1. Tóm tắt</a><a href="#NCD00153">A. Đơn thức – đa thức</a><a href="#NCD00154">B. Hằng đẳng thức</a><a href="#NCD00155">C. Phân tích thành nhân tử</a><a href="#ngoai">D. Ngoài bản đồ</a><a href="#dacbiet">2. Bài đặc biệt</a><a href="#trong">3. Dạng chưa có bài</a><a href="#thay">4. Thấy khi đọc</a></nav>

<h2 id="tom">1. Tóm tắt</h2>
<p><b>Đã đọc</b> ba chuyên đề Đại số 8 đang có trên ERP — ${chup.cau.length} câu, không câu nào nằm ở hai chuyên đề:</p>
<table><tr><th>Kí hiệu</th><th>Chuyên đề</th><th class="so">Số câu</th><th>Nội dung</th></tr>
<tr><td class="hep"><span class="ma">ON</span></td><td>${esc(TEN_CD.ON)}</td><td class="so">${chup.cau.filter((c) => c.cd === 'ON').length}</td><td>Bài cơ bản xếp sẵn theo dạng: trắc nghiệm nhận biết, hằng đẳng thức, phân tích thành nhân tử, tìm $x$. Hơn nửa là câu clone chỉ khác số.</td></tr>
<tr><td class="hep"><span class="ma">NC</span></td><td>${esc(TEN_CD.NC)}</td><td class="so">${chup.cau.filter((c) => c.cd === 'NC').length}</td><td>Bài nâng cao lấy từ đề thi; 33 câu còn nằm ở mục "Chưa xếp chủ đề".</td></tr>
<tr><td class="hep"><span class="ma">CK</span></td><td>${esc(TEN_CD.CK)}</td><td class="so">${chup.cau.filter((c) => c.cd === 'CK').length}</td><td>Bài nâng cao của đề thi, đề cương cuối kì 1; 53 câu còn nằm ở mục "Chưa phân dạng".</td></tr></table>
`.replace(/\$([^$]+?)\$/g, (_, q) => ct(q, false)) + `
<p><b>Bản đồ kiến thức lớp 8</b> có ${chup.bando.length} dạng trong ${CHU_DE.length} chủ đề. Ba chuyên đề chỉ nằm trong ba chủ đề đầu (Đơn thức – đa thức, Hằng đẳng thức, Phân tích đa thức thành nhân tử). Năm chủ đề còn lại (Dữ liệu và biểu đồ, Phân thức đại số, Phương trình và hàm số bậc nhất, Xác suất, Hình chóp) không có câu nào.</p>
<div class="luoi">
  <div class="o"><b>${tatCa.length}</b><span>bài đề xuất đưa vào sổ tay</span></div>
  <div class="o"><b>${nMuc('tb')}</b><span>bài tiêu biểu của dạng</span></div>
  <div class="o"><b>${nMuc('db')}</b><span>bài đặc biệt (có bẫy hoặc cách làm khác bài mẫu)</span></div>
  <div class="o"><b>${nMuc('cn')}</b><span>bài cân nhắc (khó, ít gặp)</span></div>
  <div class="o"><b>${nGop}</b><span>câu cùng khuôn, gộp vào bài đề xuất</span></div>
  <div class="o"><b>${nLoai}</b><span>câu loại (đã xoá, đề khuyết, đề lỗi)</span></div>
</div>
<table><tr><th>Chủ đề của bản đồ</th><th class="so">Dạng</th><th class="so">Dạng có bài</th><th class="so">Câu của chuyên đề</th><th class="so">Tiêu biểu</th><th class="so">Đặc biệt</th><th class="so">Cân nhắc</th><th class="so">Gộp</th><th class="so">Loại</th></tr>
${CHU_DE.filter((cd) => CHU[cd.id]).map((cd) => { const t = tk[cd.id]; return `<tr><td><a href="#${cd.id}">${CHU[cd.id]}. ${esc(cd.ten)}</a></td><td class="so">${t.dang}</td><td class="so">${t.coBai}</td><td class="so">${t.cau}</td><td class="so">${t.tb}</td><td class="so">${t.db}</td><td class="so">${t.cn}</td><td class="so">${t.gop}</td><td class="so">${t.loai}</td></tr>` }).join('')}
<tr><td><a href="#ngoai">D. Ngoài bản đồ</a></td><td class="so">–</td><td class="so">–</td><td class="so">${dem.D}</td><td class="so">0</td><td class="so">${dem.D}</td><td class="so">0</td><td class="so">0</td><td class="so">0</td></tr>
<tr><td>Câu đã xoá khỏi kho</td><td class="so">–</td><td class="so">–</td><td class="so">3</td><td class="so">–</td><td class="so">–</td><td class="so">–</td><td class="so">–</td><td class="so">3</td></tr></table>

<h3>Đề xuất chia sổ tay</h3>
<table><tr><th>Phần</th><th class="so">Số bài</th><th class="so">Tiêu biểu</th><th class="so">Đặc biệt</th><th class="so">Cân nhắc</th><th>Gồm</th></tr>
${phan.map((p, i) => `<tr><td>${p.ten}</td><td class="so">${p.n}</td><td class="so">${p.tb}</td><td class="so">${p.db}</td><td class="so">${p.cn}</td><td>${['Tính chất của đơn thức, đa thức · rút gọn và tính giá trị · lập biểu thức đại số', 'Bảy hằng đẳng thức · rút gọn · tính giá trị · tìm x', 'Đặt nhân tử chung · nhóm · hằng đẳng thức · tách hạng tử · tìm x', 'Ba mục, xem bảng dưới'][i]}</td></tr>`).join('')}</table>
<table><tr><th>Mục của Phần 4</th><th class="so">Số bài</th><th>Mã</th></tr>
${dongNC('Giá trị lớn nhất – nhỏ nhất và toán thực tế', ['NCH00289'])}
${dongNC('Biến đổi biểu thức có điều kiện', ['NCH00294'])}
${dongNC('Nâng cao về đa thức và phân tích thành nhân tử: nghiệm nguyên, số nguyên tố, số chính phương, chia hết, biến đổi đặc biệt', ['NCH00476', 'NCH00477'])}
<tr><td>Ngoài bản đồ</td><td class="so">${dem.D}</td><td>${ngoai.flatMap((m) => m.bai).map((b) => `<a class="tro" href="#${b.so}">${b.so}</a>`).join(' ')}</td></tr></table>
<p class="phu">Phần 1 – 3 đi theo đúng thứ tự chủ đề → nhóm → dạng của bản đồ. Phần 4 gom các chuyên đề nâng cao của bản đồ lại, như Phần Đại nâng cao của sổ tay lớp 9.</p>

<div class="hop"><b>Cần Thùy quyết</b>
<ul>
<li><b>Dạng chưa có bài</b> (mục 3): ${trong.filter((d) => CHU[d.chu_de_id]).length} dạng của ba chủ đề không có câu nào trong ba chuyên đề — nhiều nhất là nhóm phép toán với đơn thức, đa thức (cộng trừ, nhân, chia). Sổ tay bỏ trống các dạng này, hay tôi lấy bài từ Kho đề thi lớp 8 để bù?</li>
<li><b>Dạng thiếu bài mẫu cơ bản</b> (cuối mục 3): ${thieuMau.length} dạng chỉ có bài đặc biệt hoặc bài khó — ví dụ giá trị lớn nhất, nhỏ nhất của biểu thức bậc hai không có bài thuần nào. Có lấy thêm bài mẫu từ Kho đề thi không?</li>
<li><b>Nhóm nhận biết</b> (A1 – ${tatCa.filter((x) => dang.get(x.m.ma)?.chuyen_de_id === 'NCH00283').slice(-1)[0]?.b.so}): toàn câu trắc nghiệm một bước. Giữ mỗi dạng một câu như đề xuất, hay đưa cả nhóm vào khung "Kiến thức cần nhớ" và không tính là câu?</li>
<li><b>Bài "Cân nhắc"</b> (${nMuc('cn')} bài, mục 2): khó hơn hẳn mặt bằng đề cuối kì. Lấy hết, lấy một phần hay bỏ?</li>
<li><b>Phạm vi</b>: sổ tay này chỉ có ba chủ đề đầu. Phân thức đại số và các chủ đề sau chưa có chuyên đề nào trên ERP nên chưa đưa vào.</li>
</ul></div>

${than}

<h2 id="dacbiet">2. Bài đặc biệt và bài cân nhắc <span class="phu">${dacBiet.length} bài</span></h2>
<p class="phu">Gom lại từ các mục A – D để xem một lượt. "Đặc biệt" = có bẫy hoặc cách làm khác bài mẫu của dạng. "Cân nhắc" = khó, ít gặp ở đề cuối kì.</p>
${bangDacBiet}

<h2 id="trong">3. Dạng của bản đồ chưa có bài <span class="phu">${trong.length} / ${chup.bando.length} dạng</span></h2>
${bangTrong}
<h3>Dạng có bài nhưng chưa có bài mẫu cơ bản — ${thieuMau.length} dạng</h3>
<p class="phu">Ba chuyên đề chỉ có bài đặc biệt hoặc bài khó cho các dạng này. Nếu sổ tay cần một bài mẫu dễ đứng trước thì phải lấy thêm từ Kho đề thi.</p>
<table><tr><th style="width:32%">Dạng</th><th>Bài đang có</th></tr>${thieuMau.map((m) => `<tr><td>${dung(dang.get(m.ma).ten)} <span class="mc">${m.ma}</span></td><td>${m.bai.map((b) => `<a class="tro" href="#${b.so}">${b.so}</a> <span class="muc ${b.muc}">${MUC[b.muc][0]}</span>`).join(' &nbsp; ')}</td></tr>`).join('')}</table>

<h2 id="thay">4. Thấy khi đọc</h2>
<p class="phu">Chưa sửa gì trong kho và trong chuyên đề. Máy đã kiểm đáp án của 101 câu trả lời ngắn loại phân tích thành nhân tử và tìm $x$ (so đa thức, giải lại phương trình — <code>kiem-dap-an.py</code>): 96 khớp, 5 sai.</p>
<table><tr><th style="width:21%">Câu</th><th>Vấn đề</th></tr>
<tr><td>${tro('ON144')}</td><td>Đáp án trong kho $4x(3-x)$ sai. Đúng: $(x+2)^2-(3x-1)^2=(3-2x)(4x+1)$.</td></tr>
<tr><td>${tro('ON123')}</td><td>Đáp án trong kho $(x+1)(x^3-x+1)$ sai (nhân lại ra $x^4+x^3-x^2+1$). Đúng: $(x-1)(x^3+2x^2+x+1)$.</td></tr>
<tr><td>${tro('ON175')}</td><td>Đáp án trong kho $(x-1)(x^3-2x^2-x-3)$ sai. Đúng: $(x-1)(x^3-2x^2-3x-3)$.</td></tr>
<tr><td>${tro('ON211')}</td><td>Đáp án trong kho $x=1;\\ x=7$ sai. Đúng: $x=-1;\\ x=7$.</td></tr>
<tr><td>${tro('ON244')}</td><td>Đáp án trong kho $x=-1;\\ x=5$ sai. Đúng: $x=1;\\ x=5$.</td></tr>
<tr><td>${tro('ON53')}</td><td>Đáp án ghi "3 đa thức" vì loại ba đơn thức ra. Theo sách giáo khoa mỗi đơn thức cũng là một đa thức, nên cả 6 biểu thức đều là đa thức.</td></tr>
<tr><td>${tro('ON68')} ${tro('ON69')} ${tro('ON70')}</td><td>Đề khuyết: chỉ còn dãy dấu chấm và chữ "Ví dụ", không đủ dữ kiện để làm.</td></tr>
<tr><td>${tro('CK9')}</td><td>Đề hỏi diện tích "nhỏ nhất" nhưng với số liệu đã cho diện tích chỉ có giá trị lớn nhất (lời giải trong kho đã ghi chú).</td></tr>
<tr><td>${tro('NC47')}</td><td>Đề ghi "chia hết cho 16 với mọi $a,b\\in\\mathbb{R}$" — chia hết chỉ có nghĩa với số nguyên.</td></tr>
<tr><td>${tro('NC17')} ${tro('NC35')} ${tro('NC49')}</td><td>Ba câu đã xoá khỏi kho nhưng chuyên đề nâng cao vẫn còn trỏ tới.</td></tr>
<tr><td>Cùng một đề, hai mã</td><td>${[['ON239', 'ON241'], ['ON225', 'ON234'], ['ON227', 'ON245'], ['ON162', 'ON166'], ['ON161', 'ON168'], ['ON34', 'ON62'], ['CK35', 'CK40'], ['NC6', 'CK54']].map(([a, b]) => `${tro(a)} = ${tro(b)}`).join('<br>')}</td></tr>
</table>
`.replace(/\$([^$<]+?)\$/g, (_, q) => ct(q, false)) + `
<details class="gop" style="font-size:15px"><summary>${khacGan.length} câu trang này xếp vào dạng khác với dạng đang gán trong kho</summary>${bangKhac}</details>
<h3>Câu loại vì đã xoá khỏi kho</h3>
<div class="db">${loaiChung}</div>
</body></html>`

const ra = join(GOC, 'reports/so-tay-dai-k8-de-xuat.html')
writeFileSync(ra, html)
console.log(`${chup.cau.length} câu → ${tatCa.length} bài đề xuất (${nMuc('tb')} tiêu biểu · ${nMuc('db')} đặc biệt · ${nMuc('cn')} cân nhắc) · gộp ${nGop} · loại ${nLoai}`)
console.log(`dạng có bài ${mucTheoDang.size} · dạng chưa có bài ${trong.length} · xếp khác kho ${khacGan.length} · ${loi} lỗi`)
console.log('→', ra, `(${Math.round(html.length / 1024)} KB)`)
if (loi) process.exit(1)
