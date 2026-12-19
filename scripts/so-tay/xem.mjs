// CÔNG CỤ CHUNG dựng bản XEM THỬ sổ tay (HTML) từ nguồn .md — thẻ ##PP/##VD/##TC/##CY/##NX theo spec-ban-do-toan §8.2,
// luật trình bày spec-so-tay-kien-thuc.md §3–§5. Tách từ kho-rules/dai/lo/k9-so-tay-hk1/xem.mjs khi làm khối thứ hai (K12, 10/12)
// — spec §6: một bộ công cụ, mỗi cuốn một cấu hình; KHÔNG chép công cụ sang thư mục khối mới.
// Chỉ đọc file, không đụng DB. Mỗi cuốn gọi dungSoTay(cauHinh) từ file xem.mjs trong thư mục của cuốn đó.
//
// cauHinh = {
//   thuMuc,                 thư mục chứa nguồn .md (file .html cùng tên file đầu tiên được ghi cạnh nó)
//   nguon: ['a.md', …],     nhiều file ⇒ ghép thành MỘT sổ tay (số câu đếm nối tiếp, trừ dòng [ĐẾM CÂU LẠI])
//   ra: 'ten.html',         bản thứ hai ghi vào reports/ (xem qua máy chủ xem thử 'reports', cổng 5291)
//   title, biaTieuDe, biaPhu,
//   hinh: { id: '<svg…>' }, hình vẽ bằng code, gọi bằng [HÌNH: id]
//   anh:  { khoá: { url, w, h } }, ảnh có sẵn (ảnh đề trong kho), gọi bằng [ẢNH: khoá] — ảnh dẹt (rộng ≥ 2,2 × cao) nằm full dòng trong khung câu
//   thutDieuKien: true,    Thụt các dòng điều kiện sau "Xét … có:" trong lời giải không chia Bước
//   phanGon(tenPhan),       Phần nào dùng khuôn "gọn" (hình nhỏ 27%) — mặc định không Phần nào
//   rongHinhGon: 27,        bề rộng hình (%) trong khuôn gọn
//   sangTrang(tenMuc),      mục nào (trong Phần gọn) phải sang trang mới khi in
//   mucLuc: true,           chèn MỤC LỤC ngay sau bìa (trang 2 khi in) — liệt kê Phần + mục, bấm vào là nhảy tới (Thùy 11/12)
//   canh: 'ten.html',       tên file ghi cạnh nguồn (mặc định = tên file nguồn đầu tiên đổi đuôi .html)
//   suaNguon(md),           sửa nguồn đã ghép trước khi dựng — vd một cuốn dùng chung file nguồn với cuốn khác nhưng đánh số Phần riêng (K9 nâng cao, 13/12)
// Hình vẽ bằng code có thuộc tính data-w="NN" trên thẻ <svg> ⇒ hình cạnh lời giải rộng NN% (mặc định 40%) — mỗi hình tự chọn cỡ hợp với nó.
// }
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import katex from 'katex'

// CSS chỉ thêm khi sổ tay có ảnh có sẵn / phương án trắc nghiệm (bản K9 giữ nguyên từng byte).
const CSS_THEM = `
.hinh-phai img{display:block;width:100%;height:auto;margin-left:auto}.anh-rong{text-align:center;margin:8px 0 4px}.anh-rong img{width:100%;height:auto}
.pa{display:grid;gap:0 18px;margin:4px 0 2px}.pa.c4{grid-template-columns:repeat(4,minmax(0,1fr))}.pa.c2{grid-template-columns:repeat(2,minmax(0,1fr))}.pa.c1{grid-template-columns:1fr}.pa b{color:#b23a72}
@media screen and (max-width:640px){.pa.c4{grid-template-columns:repeat(2,minmax(0,1fr))}.pa.c2{grid-template-columns:1fr}}`

// Mục lục ngay sau bìa: mỗi Phần một khối (tên Phần + các mục), hai cột; khi in chiếm riêng một trang (trang 2).
const CSS_MUC_LUC = `
.muc-luc{margin:0 0 30px;padding:14px 20px 18px;border:1px solid #d6e2ec;border-radius:10px;background:#f8fbfd}
.muc-luc>b{display:block;text-align:center;font-size:22px;color:#1f3a5f;letter-spacing:.5px;margin-bottom:8px}
.ml-cot{columns:2;column-gap:34px}.ml-phan{break-inside:avoid;margin:0 0 12px}
.ml-phan>a{display:block;font-weight:bold;color:#1f3a5f;text-decoration:none;margin:4px 0 3px;padding-bottom:2px;border-bottom:1.5px solid #1f3a5f}
.ml-phan ol{list-style:none;margin:0;padding:0}.ml-phan li{margin:2px 0;padding:0;overflow:visible;font-size:.92em;line-height:1.35}
.ml-phan li a{display:flex;gap:6px;color:#22303f;text-decoration:none}.ml-phan li a:hover,.ml-phan>a:hover{color:#b23a72}
.ml-phan li a i{flex:none;font-style:normal;font-weight:bold;color:#1f5f8b;min-width:2.3em}.ml-phan li a u{flex:none;text-decoration:none;color:#5b6b7b;margin-left:auto;padding-left:8px}
@media screen and (max-width:640px){.ml-cot{columns:1}}
@media print{.bia{break-after:page}.muc-luc{break-after:page;border:0;background:none;padding:0}}`
const raMucLuc = (ds, esc) => {
  const phan = []
  for (const m of ds) { if (m.cap === 1 || !phan.length) phan.push({ dau: m.cap === 1 ? m : null, muc: [] }); if (m.cap !== 1) phan[phan.length - 1].muc.push(m) }
  const dong = (m) => { const t = m.ten.match(/^(\d+(?:\.\d+)*)\.\s+(.*)$/); return `<li><a href="#${m.id}">${t ? `<i>${t[1]}.</i><span>${esc(t[2])}</span>` : `<span>${esc(m.ten)}</span>`}<u data-trang="${m.id}"></u></a></li>` }
  return `<nav class="muc-luc"><b>MỤC LỤC</b><div class="ml-cot">${phan.map(p => `<div class="ml-phan">${p.dau ? `<a href="#${p.dau.id}">${esc(p.dau.ten)}<u data-trang="${p.dau.id}"></u></a>` : ''}<ol>${p.muc.map(dong).join('')}</ol></div>`).join('')}</div></nav>\n`
}

export function dungSoTay(ch) {
const HINH = ch.hinh ?? {}
const ANH = ch.anh ?? {}
const thuMuc = ch.thuMuc
const FILE_RA = ch.ra
const nguonGoc = ch.nguon.map((t) => readFileSync(join(thuMuc, t.trim()), 'utf8').replace(/\r\n/g, '\n').trim()).join('\n\n')
const nguon = ch.suaNguon ? ch.suaNguon(nguonGoc) : nguonGoc
const escTho = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
// Công thức dựng SẴN lúc build (khung xem file của app không chạy script). Phân số hiện cỡ lớn như MathText của app.
const loiCt = []
const DOLA = String.fromCharCode(36)
const esc = (s) => s.split(DOLA).map((p, i) => {
  if (i % 2 === 0) return escTho(p)
  // \text{chữ tiếng Việt}: KaTeX tự ghép dấu (ố = o + ˆ + ˊ, dấu sắc lệch phải) ⇒ xấu (Thùy 06/12, bảng trang 15).
  // Thay bằng mã giữ chỗ ASCII, dựng xong mới trả lại chữ thật trong <span class="vn"> (phông Times, dấu chuẩn).
  const vn = []
  const q = p.replace(/\\text\{([^{}]*)\}/g, (m, t) => (/[^\x00-\x7f]/.test(t) ? (vn.push(t), `\\text{VNQ${vn.length - 1}Z}`) : m))
  try {
    let h = katex.renderToString(q.replace(/\\frac(?![a-zA-Z])/g, () => '\\dfrac'), { throwOnError: true, strict: false, output: 'html' })
    vn.forEach((t, k) => {
      const ma = `VNQ${k}Z`
      if (!h.includes(ma)) throw new Error('mã giữ chỗ chữ Việt bị KaTeX tách: ' + t)
      h = h.split(ma).join(`<span class="vn">${escTho(t)}</span>`)
    })
    // công thức ngắn không cho trình duyệt bẻ ở dấu bằng cuối dòng (vd AE=BF=CG=DH) — cả cụm xuống dòng
    return doDaiCT(p) < 30 ? `<span class="ct-ngan">${h}</span>` : h
  }
  catch (e) { loiCt.push(p.slice(0, 70) + ' → ' + e.message.slice(0, 80)); return '<b style="color:red">' + escTho(p) + '</b>' }
}).join('')

const THE = { '##PP': ['pp', 'Phương pháp'], '##VD': ['vd', 'Ví dụ'], '##TC': ['tc', 'Kiến thức cần nhớ'], '##CY': ['cy', 'Chú ý'], '##NX': ['nx', 'Nhận xét'] }
let html = '', soVd = 0
// Thùy 05/12: chỉ HÌNH và LỜI GIẢI chia đôi (giải trái, hình phải); khung ĐỀ BÀI và khung CÂU vẫn full dòng.
// Hình đứng trước "Đề bài" ⇒ đề full dòng, hình giữ lại ghép với lời giải câu kế tiếp. Hình đứng trước một câu ⇒ câu full dòng, hình ghép với lời giải của câu.
// Hình đứng trước khung lý thuyết (##TC khác "Đề bài", ##PP) ⇒ vẫn ghép ngang với khung đó.
let hinhCho = null
// Ảnh có sẵn: rongCho = bề rộng tối đa (px) của ảnh nhỏ (không phóng quá 1,5 lần) · anhRongCho = ảnh dẹt chờ chèn vào khung câu kế tiếp.
let rongCho = null, anhRongCho = null, coAnh = false, coPa = false
// Bài nhiều ý mà sổ tay CHỈ GIẢI MỘT Ý (sổ tay Hình 8, Thùy 11/12): trong đề, dòng của ý được giải mở bằng "(*) " ⇒ nhãn ý ("c)") in đậm màu đỏ.
let coYGiai = false
const dongDe = (l) => { if (!l.startsWith('(*) ')) return `<p>${esc(l)}</p>`; coYGiai = true; return `<p class="y-giai">${esc(l.slice(4)).replace(/^([a-z0-9]{1,2}\))/, '<b>$1</b>')}</p>` }
// Phần 4 (công thức hình tròn) gọn 2 trang (Thùy 06/12): hình nhỏ lại, trang 1 = 4.1–4.3, trang 2 = 4.4 Vành khăn + 4.5 Viên phân.
let phanGon = false
// Mục lục (chỉ khi cấu hình bật mucLuc): mỗi tiêu đề Phần / mục nhận một id để mục lục trỏ tới. Không bật ⇒ HTML y như cũ.
const dsMucLuc = []
const neo = (cap, ten) => { if (!ch.mucLuc) return ''; const id = 'm' + (dsMucLuc.length + 1); dsMucLuc.push({ cap, ten, id }); return ` id="${id}"` }
const ra = (khoiHtml) => { if (hinhCho) { html += `<div class="hang${phanGon ? ' gon' : ''}"><div class="trai">${khoiHtml}</div><div class="phai">${hinhCho}</div></div>`; hinhCho = null } else html += khoiHtml }
// Hình CHÈN GÓC TRÊN BÊN PHẢI lời giải (float): lời giải dài hơn hình thì phần dưới hình chạy full dòng như thường (Thùy 05/12).
// .giu = khối GIỮ CHỖ vô hình cao đúng bằng hình (padding % tính theo bề rộng ⇒ cao = rộng hình × cao/rộng viewBox), tự trừ lại bằng margin âm
// nên không chiếm chỗ. Bản in: nó không được cắt ⇒ chỗ bắt đầu lời giải không đủ cao cho hình thì lời giải sang trang mới cùng hình;
// còn lời giải dài thì vẫn được chia 2 trang (Thùy 06/12: "sang trang vô tội vạ… một bài chia 2 phần ở 2 trang vẫn ok").
const tiLe = (svg) => { const d = svg.match(/data-tl="([0-9.]+)"/); if (d) return Number(d[1]); const v = svg.match(/viewBox="([^"]*)"/); if (!v) return 0.8; const [, , w, h] = v[1].trim().split(/s+/).map(Number); return h / w }
// Dải hình full dòng (data-w="100", bài thể tích theo thiết diện — Thùy 14/12): KHÔNG thả nổi — float full dòng bị in đẩy sang trang sau còn lời giải chảy lên trước;
// ra khối thường, không tách trang, luôn đứng TRƯỚC lời giải.
const raGiai = (giaiHtml) => { if (hinhCho && /<svg[^>]*\sdata-w="100"/.test(hinhCho)) { html += `<div class="hinh-dai">${hinhCho}</div>${giaiHtml}`; hinhCho = null; rongCho = null; return }
  if (hinhCho) { const dw = hinhCho.match(/<svg[^>]*\sdata-w="(\d+)"/); html += `<div class="giai" style="--tl:${tiLe(hinhCho).toFixed(4)}${rongCho ? `;--w:min(40%,${rongCho}px)` : dw ? `;--w:${dw[1]}%` : ''}"><div class="giu"></div><div class="hinh-phai">${hinhCho}</div>${giaiHtml}</div>`; hinhCho = null; rongCho = null } else html += giaiHtml }
const xaHinh = () => { if (hinhCho) { html += `<div class="hinh">${hinhCho}</div>`; hinhCho = null } }
// Bản in: tiêu đề bài toán (### ) + Đề bài + câu đầu tiên gói trong .dau-bai — không để tiêu đề / đề / khung câu đứng trơ cuối trang.
let viTriH3 = -1, choDongDauBai = false
// Lời giải theo BƯỚC (Thùy 06/12, mẫu câu 11): "Bước N: <đích của bước>" = tiêu đề nhỏ; "- …" = một gạch đầu dòng (siêu ngắn);
// dòng thường = câu mở đầu ("Gọi F là …") hoặc câu kết ("Vậy …"). Lời giải không theo khuôn này thì hiện từng dòng như cũ.
// MỘT dòng chỉ suy ra MỘT lần (Thùy 06/12): "A ⇒ B ⇒ C" hiện thành "A ⇒ B" / xuống dòng "⇒ C".
// Cắt tại mọi \Rightarrow trừ cái đầu tiên; cắt giữa công thức thì đóng $ rồi mở lại $.
// Ngoại lệ (Thùy 06/12): chuỗi CỰC ĐƠN GIẢN thì giữ một dòng A ⇒ B ⇒ C — toàn ký hiệu (ngoài công thức không có chữ / lý do),
// không phân số, ngắn.
function cucDonGian(l) {
  const ngoaiCT = l.replace(/\$[^$]*\$/g, '').replace(/[\s,.;]/g, '')
  return ngoaiCT === '' && !/\\d?frac/.test(l) && l.length <= 70
}
function tachSuyRa(l) {
  if (cucDonGian(l)) return dongNgat(ngatBang(l))
  const manh = []
  let dau = 0, trongCT = false, gap = 0
  for (let i = 0; i < l.length; i++) {
    if (l[i] === '$' && l[i - 1] !== '\\') { trongCT = !trongCT; continue }
    if (!l.startsWith('\\Rightarrow', i) && !l.startsWith('\\Leftrightarrow', i)) continue
    if (gap++ === 0) continue
    if (trongCT && l[i - 1] === '$') { manh.push(l.slice(dau, i - 1).trimEnd()); dau = i - 1 }
    else if (trongCT) { manh.push(l.slice(dau, i).trimEnd() + '$'); manh.push(null); dau = i }
    else { manh.push(l.slice(dau, i).trimEnd()); dau = i }
  }
  manh.push(l.slice(dau))
  // null = mảnh sau phải mở lại công thức
  const out = []
  for (let k = 0; k < manh.length; k++) {
    if (manh[k] === null) { manh[k + 1] = '$' + manh[k + 1]; continue }
    out.push(manh[k])
  }
  return dongNgat(out.flatMap(ngatBang))
}

// ---- Ngắt dòng biến đổi dài (Thùy 06/12): "A = B = C = D" dài quá khổ ⇒ xuống dòng TRƯỚC dấu bằng (hoặc ⇔ ⇒),
// dòng sau bắt đầu bằng "= …". Xếp tham: dòng nào còn chỗ thì nhét thêm vế. Độ dài ước theo số ký tự HIỆN RA
// (phân số tính theo tử/mẫu dài hơn), vì lúc dựng không đo được bề rộng thật.
const RONG_DONG = 72
function lienNgoac(s, i) { // s[i] === '{' ⇒ vị trí sau '}' khớp
  let d = 0
  for (let j = i; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) return j + 1 }
  return s.length
}
function doDaiCT(s) {
  let n = 0
  for (let i = 0; i < s.length;) {
    const m = s.slice(i).match(/^\\(d?frac|tfrac)\s*/)
    if (m) {
      let j = i + m[0].length
      const a0 = j, a1 = lienNgoac(s, j); j = a1
      const b1 = lienNgoac(s, j)
      n += Math.max(doDaiCT(s.slice(a0 + 1, a1 - 1)), doDaiCT(s.slice(j + 1, b1 - 1))) + 0.6
      i = b1; continue
    }
    const c = s.slice(i).match(/^\\(left|right|displaystyle|limits|,|;|!|quad|qquad)/)
    if (c) { n += c[1].includes('quad') ? 1.5 : 0; i += c[0].length; continue }
    const lenh = s.slice(i).match(/^\\[a-zA-Z]+/)
    if (lenh) { n += /^\\(sqrt|text|mathrm|overline|widehat|hat|vec|mathbb)$/.test(lenh[0]) ? 0.4 : 1.1; i += lenh[0].length; continue }
    if ('{}'.includes(s[i])) { i++; continue }
    if (s[i] === '^' || s[i] === '_') { i++; if (s[i] === '{') { const k = lienNgoac(s, i); n += doDaiCT(s.slice(i + 1, k - 1)) * 0.6; i = k } else { n += 0.6; i++ } continue }
    n += /[=+\-<>]/.test(s[i]) ? 1.8 : s[i] === ' ' ? 0 : 1.05
    i++
  }
  return n
}
function doDaiDong(l) { return l.split(DOLA).reduce((t, p, i) => t + (i % 2 ? doDaiCT(p) : p.length), 0) }
// Cắt l thành các đơn vị: chữ (không cắt) và mảnh công thức tách ở quan hệ cấp ngoài cùng.
function ngatBang(l) {
  if (doDaiDong(l) <= RONG_DONG || /\\begin\{array\}/.test(l)) return [l]
  const dv = [] // {s, ct: số hiệu đoạn công thức | -1, qh: mở đầu bằng quan hệ}
  l.split(DOLA).forEach((p, i) => {
    if (i % 2 === 0) { if (p) dv.push({ s: p, ct: -1, qh: false }); return }
    // công thức ngắn: một khối, không cắt bên trong
    if (doDaiCT(p) < 30) { dv.push({ s: p, ct: i, qh: false, dauCT: true }); return }
    let d = 0, dau = 0, beg = 0
    for (let j = 0; j < p.length; j++) {
      if (p[j] === '{' || p[j] === '(' || p[j] === '[') d++
      else if (p[j] === '}' || p[j] === ')' || p[j] === ']') d--
      else if (p.startsWith('\\begin', j)) beg++
      else if (p.startsWith('\\end', j)) beg--
      if (d || beg) continue
      const qh = /[=<>]/.test(p[j]) || /^\\(Leftrightarrow|Rightarrow|le|ge|leq|geq)(?![a-zA-Z])/.test(p.slice(j))
      if (!qh || j === 0) continue
      dv.push({ s: p.slice(dau, j), ct: i, qh: dau > 0, dauCT: dau === 0 })
      dau = j
    }
    dv.push({ s: p.slice(dau), ct: i, qh: dau > 0, dauCT: dau === 0 })
  })
  // được xuống dòng trước một công thức DÀI đứng sau chữ (vd "… áp dụng Cô-si:" / công thức) — cả cụm công thức tính chung
  dv.forEach((u, k) => {
    if (!u.dauCT || k === 0 || dv[k - 1].ct >= 0) return
    const ca = dv.filter((x) => x.ct === u.ct).reduce((t, x) => t + doDaiCT(x.s), 0)
    if (ca > 15) u.qh = true
  })
  // xếp tham
  const dongs = [[]]
  let dai = 0
  for (const u of dv) {
    const w = u.ct < 0 ? u.s.length : doDaiCT(u.s)
    if (u.qh && dongs.at(-1).length && dai + w > RONG_DONG) { dongs.push([]); dai = 0 }
    dongs.at(-1).push(u); dai += w
  }
  return dongs.map((d) => {
    let s = '', ctMo = null
    for (const u of d) {
      if (u.ct !== ctMo && ctMo !== null) { s += DOLA; ctMo = null }
      if (u.ct >= 0 && ctMo === null) { s += DOLA; ctMo = u.ct }
      s += u.s
    }
    if (ctMo !== null) s += DOLA
    return s.trim()
  })
}
const dongNgat = (manh) => manh.map((m, k) => (k === 0 ? esc(m) : `<span class="tiep">${esc(m)}</span>`)).join('')

function dungLoiGiai(dong) {
  if (!dong.some((l) => /^Bước\s*\d+\s*:/.test(l))) {
    // ch.thutDieuKien (19/12, sổ Hình 7 HK2): các dòng điều kiện giữa "Xét … có:" và "Do đó …" thụt vào. Không bật ⇒ như cũ.
    let dk = false
    return dong.map((l) => {
      if (dk && /^(Do đó|Suy ra|Vậy|Nên)\s/.test(l)) dk = false
      const p = `<p${dk ? ' class="dk"' : ''}>${dongNgat(ngatBang(l))}</p>`
      if (ch.thutDieuKien && /^Xét\s.*có:$/.test(l)) dk = true
      return p
    }).join('')
  }
  let out = '', ul = false, trongBuoc = false
  const dongUl = () => { if (ul) { out += '</ul>'; ul = false } }
  const dongBuoc = () => { dongUl(); if (trongBuoc) { out += '</div>'; trongBuoc = false } }
  for (const l of dong) {
    const mb = l.match(/^Bước\s*(\d+)\s*:\s*(.*)$/)
    if (mb) { dongBuoc(); out += `<div class="buoc"><div class="buoc-dau"><span class="buoc-so">Bước ${mb[1]}</span><span class="buoc-ten">${esc(mb[2])}</span></div>`; trongBuoc = true; continue }
    if (/^- /.test(l)) { if (!ul) { out += '<ul class="gach">'; ul = true } out += /\\begin\{array\}/.test(l) ? `<li class="bang">${esc(l.slice(2))}</li>` : `<li>${tachSuyRa(l.slice(2))}</li>`; continue }
    const ket = /^Vậy\s/.test(l)
    dongBuoc(); out += `<p class="${ket ? 'ket' : 'mo'}">${tachSuyRa(l)}</p>`
  }
  dongBuoc()
  return out
}
const thieuThe = []
for (const doan of nguon.split(/\n[ \t]*\n/).map((d) => d.trim()).filter(Boolean)) {
  const dong = doan.split('\n')
  // Thùy 05/12: khung ##VD gọi là "Câu", số đếm NỐI TIẾP cả sổ tay — không đếm lại khi sang phần / mục mới.
  if (doan.startsWith('# ')) { xaHinh(); phanGon = !!ch.phanGon?.(doan.slice(2)); html += `<h1${neo(1, doan.slice(2))}>${esc(doan.slice(2))}</h1>`; continue }
  if (doan.startsWith('### ')) { xaHinh(); viTriH3 = html.length; html += `<h3${neo(3, doan.slice(4))}${phanGon && ch.sangTrang?.(doan.slice(4)) ? ' class="sang-trang"' : ''}>${esc(doan.slice(4))}</h3>`; continue }
  // Thùy 06/12: phần Hình đếm câu RIÊNG với phần Đại — dòng [ĐẾM CÂU LẠI] ngay dưới tiêu đề Phần ⇒ câu kế tiếp là Câu 1.
  if (doan === '[ĐẾM CÂU LẠI]') { soVd = 0; continue }
  const mh = doan.match(/^\[HÌNH: ([a-z0-9-]+)\]/)
  if (mh) { xaHinh(); hinhCho = HINH[mh[1]] ?? '(thiếu hình ' + mh[1] + ')'; continue }
  // Ảnh có sẵn (ảnh đề trong kho). Ảnh thường: góc trên phải lời giải như [HÌNH]. Ảnh DẸT (bảng, sơ đồ ngang): full dòng trong khung câu.
  const ma = doan.match(/^\[ẢNH: ([^\]]+)\]$/)
  if (ma) {
    xaHinh()
    const a = ANH[ma[1].trim()]
    if (!a) { thieuThe.push('thiếu ảnh ' + ma[1]); continue }
    coAnh = true
    const img = `<img src="${a.url}" alt="" data-tl="${(a.h / a.w).toFixed(4)}" style="max-width:${Math.round(a.w * 1.5)}px">`
    if (a.w >= 2.2 * a.h) anhRongCho = `<div class="anh-rong">${img}</div>`
    else { hinhCho = img; rongCho = Math.round(a.w * 1.5) }
    continue
  }
  const ky = Object.keys(THE).find((k) => dong[0].startsWith(k))
  if (!ky) { xaHinh(); thieuThe.push(doan.slice(0, 60)); html += `<p class="thieu">${esc(doan)}</p>`; continue }
  const [cls, nhan] = THE[ky]
  const tieuDe = dong[0].slice(ky.length).trim()
  const than = dong.slice(1)
  if (cls === 'pp') {
    // dòng đã ghi "Bước N: …" thì không đánh số tự động nữa (tránh "1. Bước 1:"), in đậm chữ "Bước N:"
    const daCoBuoc = than.every((l) => /^Bước\s*\d+\s*:/.test(l))
    ra(`<div class="khoi pp"><span class="tag">${nhan}</span><ol${daCoBuoc ? ' class="co-buoc"' : ''}>${than.map((l) => `<li>${daCoBuoc ? esc(l).replace(/^(Bước\s*\d+\s*:)/, '<b>$1</b>') : esc(l)}</li>`).join('')}</ol></div>`)
  } else if (cls === 'vd') {
    // `##VD <nhãn>` (thêm 16/12, sổ tay Hình 9 HK2 — phần Bổ đề): khung có nhãn riêng (vd "Chứng minh"), KHÔNG đếm làm Câu. `##VD` trơn như cũ.
    if (!tieuDe) soVd++
    const i = than.findIndex((l) => /^Bài giải:/.test(l))
    if (i < 0) thieuThe.push('Ví dụ thiếu "Bài giải": ' + than[0].slice(0, 50))
    const de = i < 0 ? than : than.slice(0, i), giai = i < 0 ? [] : than.slice(i + 1)
    // Một câu = khung câu + lời giải gói trong .cau (bản in giữ cả câu trên một trang).
    // Phương án trắc nghiệm: các dòng "A. …" "B. …" liền nhau ⇒ lưới 4 / 2 / 1 cột theo độ dài phương án dài nhất.
    const laPa = (l) => /^[A-D]\.\s/.test(l)
    const dePa = de.findIndex(laPa)
    const deChu = dePa < 0 ? de : de.slice(0, dePa), pa = dePa < 0 ? [] : de.slice(dePa)
    const dai = Math.max(0, ...pa.map((l) => doDaiDong(l)))
    if (pa.length) coPa = true
    const luoiPa = pa.length ? `<div class="pa c${dai <= 18 ? 4 : dai <= 38 ? 2 : 1}">${pa.map((l) => `<p><b>${l[0]}.</b> ${esc(l.slice(3))}</p>`).join('')}</div>` : ''
    html += `<div class="cau"><div class="khoi vd"><span class="tag">${tieuDe ? esc(tieuDe) : `Câu ${soVd}`}</span>${deChu.map(dongDe).join('')}${anhRongCho ?? ''}${luoiPa}</div>`
    anhRongCho = null
    // Thùy 06/12: bỏ chữ "Bài giải:" cho đỡ tốn dòng — lời giải đi ngay dưới khung câu.
    raGiai(`<div class="loi-giai">${dungLoiGiai(giai)}</div>`)
    html += '</div>'
    if (choDongDauBai) { html += '</div>'; choDongDauBai = false }
  } else if (cls === 'tc' && tieuDe === 'Đề bài') {
    if (viTriH3 >= 0 && !choDongDauBai) { html = html.slice(0, viTriH3) + '<div class="dau-bai">' + html.slice(viTriH3); choDongDauBai = true }
    html += `<div class="khoi tc"><span class="tag">Đề bài</span>${than.map((l) => `<p>${esc(l)}</p>`).join('')}</div>`
  } else {
    // dòng "kí hiệu :: nghĩa" (19/12, sổ Hình 7 HK2 — Thùy: khung lý thuyết nhìn là hiểu, không viết thành câu dài) ⇒ hai cột thẳng hàng
    let bang = false
    const dongKhung = than.map((l) => {
      const k = l.indexOf(' :: ')
      const mo = k >= 0 && !bang ? '<div class="kh">' : k < 0 && bang ? '</div>' : ''
      bang = k >= 0
      return mo + (k >= 0 ? `<span>${esc(l.slice(0, k))}</span><span>${esc(l.slice(k + 4))}</span>` : `<p>${esc(l)}</p>`)
    }).join('') + (bang ? '</div>' : '')
    ra(`<div class="khoi ${cls}"><span class="tag">${esc(tieuDe || nhan)}</span>${dongKhung}</div>`)
  }
}
xaHinh()
if (loiCt.length) console.log('⚠ Công thức lỗi:', loiCt)
if (thieuThe.length) console.log('⚠ Đoạn chưa đạt chuẩn thẻ:', thieuThe)

const trang = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${ch.title}</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.17.0/dist/katex.min.css">
<style>
body{font-family:"Times New Roman",serif;font-size:17px;line-height:1.75;color:#1c2733;max-width:860px;margin:0 auto;padding:24px 18px 80px;background:#fff}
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
.loi-giai{margin-top:8px}
.buoc{margin:8px 0 4px}.buoc-dau{display:flex;width:fit-content;max-width:100%;box-sizing:border-box;align-items:baseline;gap:8px;margin:0 0 3px;padding:4px 12px 4px 5px;border:1px solid #d6e2ec;border-radius:7px;background:#f5f9fc}
.buoc-so{flex:none;font:700 12px/1 Arial,sans-serif;color:#fff;background:#1f5f8b;border-radius:4px;padding:4px 7px;letter-spacing:.02em}
.buoc-ten{font-weight:bold;color:#1f3a5f}
ul.gach{list-style:none;margin:2px 0 4px;padding-left:7px}ul.gach li{position:relative;margin:5px 0;padding-left:15px}
ol.co-buoc{list-style:none;padding-left:0}ol.co-buoc b{color:#1f5f8b}.ct-ngan{white-space:nowrap}ul.gach li.bang::before{display:none}ul.gach li.bang{margin:6px 0}.tiep{display:block;padding-left:1.4em}ul.gach li::before{content:"";position:absolute;left:1px;top:.62em;width:7px;height:7px;background:#e08a1e;transform:rotate(45deg);border-radius:1.5px}
.buoc ul.gach{padding-left:15px}
p.dk{margin-left:30px}.kh{display:grid;grid-template-columns:fit-content(52%) minmax(0,1fr);gap:7px 22px;margin:6px 0;align-items:baseline}.kh>span:nth-child(odd){font-weight:bold;color:#1f5f8b}p.mo{margin:4px 0;font-style:italic;color:#33475b}p.ket{margin:8px 0 4px;font-weight:bold;color:#1f3a5f}
p.ket::before{content:"⟹ ";color:#b23a72}.bg{text-align:center;font-weight:bold;text-decoration:underline;margin-top:10px}
.hinh{text-align:center;margin:8px 0}.thieu{background:#ffe3e6}
/* Hình phải – chữ trái (Thùy 05/12). Màn hẹp (điện thoại) thì xếp chồng: hình trên, chữ dưới. */
.hang{display:grid;grid-template-columns:minmax(0,1fr) 40%;gap:18px;align-items:start;margin:12px 0}
.hang.gon{grid-template-columns:minmax(0,1fr) ${ch.rongHinhGon ?? 27}%}.hang .phai{position:sticky;top:12px;padding-top:14px}.hang .phai svg{width:100%;height:auto}
.hang .trai>.khoi:first-child{margin-top:12px}.hang .trai>.bg:first-child{margin-top:0}.hang .phai{padding-top:4px}
.giai::after{content:"";display:block;clear:both}
/* p có overflow ⇒ cả đoạn né hình; trong lời giải bỏ overflow để chữ chảy TỪNG DÒNG quanh hình */
.giai p{overflow:visible}
.giai{--w:40%}.giu{width:var(--w);height:0;padding-bottom:calc(var(--w) * var(--tl) + 10px);margin-bottom:calc(-1 * (var(--w) * var(--tl) + 10px))}
.hinh-phai{float:right;width:var(--w);margin:2px 0 8px 18px}.hinh-phai svg{width:100%;height:auto}
.hinh-dai{margin:6px 0 10px;break-inside:avoid;page-break-inside:avoid}.khoi.vd:has(+ .hinh-dai){break-after:avoid;page-break-after:avoid}.hinh-dai svg{display:block;width:100%;height:auto}
@media screen and (max-width:640px){.hinh-phai{float:none;width:100%;margin:0 0 8px}.giu{display:none}.hang{grid-template-columns:1fr}.hang .phai{order:-1;position:static}}
p,li{overflow-x:auto;overflow-y:hidden}.katex{font-size:1em}
/* Thùy 06/12: phông KaTeX (Computer Modern) bè, thấp cạnh Times ⇒ nhìn dẹt. Chữ cái + số trong công thức dùng Times như chữ thường; ký hiệu giữ phông KaTeX. */
.katex .mathnormal{font-family:"Times New Roman",serif;font-style:italic}.katex .mord:not(.mathnormal):not(.accent),.katex .mathrm,.katex .text{font-family:"Times New Roman",serif}
/* 	ext{…} tiếng Việt: KaTeX tách "ố" = o + dấu và tự đặt dấu theo số đo phông KaTeX ⇒ đổi phông là dấu lệch (trang 15, bảng). Giữ phông KaTeX cho chữ trong 	ext. */
.katex .text,.katex .text .mord{font-family:KaTeX_Main,"Times New Roman",serif !important}.katex .vn{font-family:"Times New Roman",serif !important;font-style:normal;white-space:nowrap}
/* Dấu "khác" (≠): KaTeX vẽ bằng nét gạch chéo riêng của phông KaTeX_Main đè lên dấu bằng; nét gạch nằm trong .mord nên bị đổi sang Times ⇒ hiện ô vuông đè dấu bằng (Thùy 11/12, câu 10 mục 1.13). Giữ phông KaTeX cho nét gạch. */
.katex .rlap .mrel{font-family:KaTeX_Main,serif}
.katex .mord.mathbb{font-family:KaTeX_AMS,serif !important}
${coAnh || coPa ? CSS_THEM : ''}${ch.mucLuc ? CSS_MUC_LUC : ''}${coYGiai ? '.y-giai b{color:#d1495b}\n' : ''}</style></head><body>
<div class="bia"><b>${ch.biaTieuDe}</b><span>${ch.biaPhu}</span></div>
${ch.mucLuc ? raMucLuc(dsMucLuc, esc) : ''}${html}
</body></html>`
writeFileSync(join(thuMuc, ch.canh ?? ch.nguon[0].trim().replace(/\.md$/, '.html')), trang, 'utf8')
// Bản thứ hai ở reports/ để mở qua máy chủ xem thử 'reports' (cổng 5291) — khung xem file không mở được file lớn.
writeFileSync(join(dirname(fileURLToPath(import.meta.url)), '../../reports/' + FILE_RA), trang, 'utf8')
console.log('Đã dựng', FILE_RA, '—', (nguon.match(/^##VD/gm) || []).length, 'ví dụ,', (nguon.match(/^### /gm) || []).length, 'mục,', loiCt.length, 'công thức lỗi')
}
