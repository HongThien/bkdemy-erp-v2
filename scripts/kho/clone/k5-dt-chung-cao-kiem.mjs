// ============================================================================
// k5-dt-chung-cao-kiem.mjs — BỘ KIỂM ĐỘC LẬP cho lô kho-rules/dai/clone/k5-dt-chung-cao.json (NDB03603 · NDB03604).
// Không import gì từ bộ sinh. Với từng câu:
//   (1) ĐỌC LẠI ĐỀ TỪ CHỮ (tên hình, đoạn nào dài bao nhiêu, diện tích hình nào, "gấp k lần", "bằng p/q", trung điểm, đề hỏi gì)
//   (2) GIẢI LẠI bằng phân số BigInt theo quan hệ hình học (chung chiều cao) — không theo các bước của lời giải — rồi so với `dap_an`
//   (3) tính lại TỪNG phép tính trong Phần 2 (× : + − ngoặc, \dfrac)                 (4) khuôn lời giải + bảng CẤM lớp 5 (spec-giai-bai mục Khối 5)
//   (5) HÌNH: số liệu vẽ khớp số giải được; nhãn trên hình chỉ là dữ kiện ĐỀ CHO, đặt đúng chỗ, không lộ đại lượng phải tìm.
//   node scripts/kho/clone/k5-dt-chung-cao-kiem.mjs [<lo.json>] [--tu-thu]        (--tu-thu: cố tình làm sai từng câu, đếm số lỗi bắt được)
// ============================================================================
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

// ── phân số ──────────────────────────────────────────────────────────────────────────────────────────────────────
const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a }
const F = (n, d = 1n) => { if (d === 0n) throw new Error('chia cho 0'); if (d < 0n) { n = -n; d = -d } const g = gcd(n, d) || 1n; return { n: n / g, d: d / g } }
const cong = (a, b) => F(a.n * b.d + b.n * a.d, a.d * b.d), tru = (a, b) => F(a.n * b.d - b.n * a.d, a.d * b.d)
const nhan = (a, b) => F(a.n * b.n, a.d * b.d), chia = (a, b) => F(a.n * b.d, a.d * b.n)
const bang = (a, b) => a.n === b.n && a.d === b.d, duong = (a) => a.n > 0n
const HAI = F(2n)
/** "12,5" → 25/2 */
function so(s) { const m = /^(\d+)(?:,(\d+))?$/.exec(String(s).trim()); if (!m) throw new Error(`không đọc được số "${s}"`); const tp = m[2] ?? ''; return F(BigInt(m[1] + tp), 10n ** BigInt(tp.length)) }
const soJs = (x) => F(BigInt(Math.round(x * 1000)), 1000n)
const chu = (a) => { const v = Number(a.n) / Number(a.d); return String(Math.round(v * 100) / 100).replace('.', ',') }

// ── tính lại một biểu thức LaTeX lớp 5 ───────────────────────────────────────────────────────────────────────────
function tinh(bt) {
  const tk = []; let s = bt.replace(/\s+/g, '')
  while (s.length) {
    let m
    if ((m = /^\\dfrac\{(\d+)\}\{(\d+)\}/.exec(s))) tk.push({ v: F(BigInt(m[1]), BigInt(m[2])) })
    else if ((m = /^\d+(?:,\d+)?/.exec(s))) tk.push({ v: so(m[0]) })
    else if ((m = /^\\times/.exec(s))) tk.push({ o: '*' })
    else if ((m = /^[:+\-()]/.exec(s))) tk.push({ o: m[0] })
    else throw new Error(`ký hiệu lạ trong phép tính: "${s.slice(0, 12)}"`)
    s = s.slice(m[0].length)
  }
  let i = 0
  const nguyenTo = () => { const t = tk[i++]; if (!t) throw new Error('phép tính cụt'); if (t.v) return t.v; if (t.o === '(') { const v = tong(); if (tk[i++]?.o !== ')') throw new Error('thiếu ngoặc đóng'); return v } throw new Error('phép tính sai cú pháp') }
  const tich = () => { let v = nguyenTo(); while (tk[i]?.o === '*' || tk[i]?.o === ':') { const o = tk[i++].o, w = nguyenTo(); v = o === '*' ? nhan(v, w) : chia(v, w) } return v }
  const tong = () => { let v = tich(); while (tk[i]?.o === '+' || tk[i]?.o === '-') { const o = tk[i++].o, w = tich(); v = o === '+' ? cong(v, w) : tru(v, w) } return v }
  const v = tong(); if (i !== tk.length) throw new Error('phép tính thừa ký hiệu'); return v
}

const khoa = (s) => [...s].sort().join('')
const DV = '(cm|dm|m)'

// ── đọc đề + giải lại ───────────────────────────────────────────────────────────────────────────────────────────
/** vòng suy: mỗi quan hệ còn đúng một ẩn thì giải ẩn đó; cuối cùng mọi quan hệ phải nghiệm đúng */
function suy(v, qh) {
  for (let lap = 0; lap < 12; lap++) for (const q of qh) q.giai(v)
  const loi = []
  for (const q of qh) { const r = q.dung(v); if (r === false) loi.push(`dữ kiện đề mâu thuẫn ở quan hệ "${q.ten}"`) }
  return loi
}
const qhTong = (ten, t, a, b) => ({ ten, giai: (v) => { if (v[a] && v[b] && !v[t]) v[t] = cong(v[a], v[b]); else if (v[t] && v[a] && !v[b]) v[b] = tru(v[t], v[a]); else if (v[t] && v[b] && !v[a]) v[a] = tru(v[t], v[b]) }, dung: (v) => (v[t] && v[a] && v[b] ? bang(v[t], cong(v[a], v[b])) : null) })
/** S = d × h : 2 */
const qhDT = (ten, S, d, h) => ({ ten, giai: (v) => { if (v[d] && v[h] && !v[S]) v[S] = chia(nhan(v[d], v[h]), HAI); else if (v[S] && v[d] && !v[h]) v[h] = chia(nhan(v[S], HAI), v[d]); else if (v[S] && v[h] && !v[d]) v[d] = chia(nhan(v[S], HAI), v[h]) }, dung: (v) => (v[S] && v[d] && v[h] ? bang(v[S], chia(nhan(v[d], v[h]), HAI)) : null) })

function docTamGiac(nd) {
  const loi = [], v = {}, cho = new Set(), dv = new Set()
  const mCa = /[Tt]am giác ([A-Z]{3})/.exec(nd); if (!mCa) return { loi: ['không thấy tên tam giác'] }
  const [X, Y, Z] = mCa[1]
  const mW = /[Đđ]iểm ([A-Z])\b/.exec(nd) ?? /Gọi ([A-Z]) là trung điểm/.exec(nd) ?? /, ([A-Z]) là trung điểm/.exec(nd) ?? /\(([A-Z]) nằm trên cạnh/.exec(nd)
  if (!mW) return { loi: ['không thấy điểm nằm trên cạnh'] }
  const W = mW[1]
  if (!new RegExp(`cạnh ${Y}${Z}`).test(nd)) loi.push(`đề không nói điểm ${W} nằm trên cạnh ${Y}${Z}`)
  const TEN = { [khoa(Y + W)]: 'dL', [khoa(W + Z)]: 'dR', [khoa(Y + Z)]: 'dA', [khoa(X + Y + W)]: 'SL', [khoa(X + W + Z)]: 'SR', [khoa(X + Y + Z)]: 'SA' }
  const dat = (k, val, nguon) => { if (!k) { loi.push(`tên lạ trong đề: ${nguon}`); return } if (v[k] && !bang(v[k], val)) loi.push(`đề cho ${k} hai giá trị khác nhau`); v[k] = val; cho.add(k) }
  for (const m of nd.matchAll(new RegExp(`([A-Z]{2}) dài (\\d+(?:,\\d+)?) ${DV}\\b(?! lần)`, 'g'))) { dat(TEN[khoa(m[1])], so(m[2]), m[1]); dv.add(m[3]) }
  for (const m of nd.matchAll(new RegExp(`diện tích (?:hình )?tam giác ([A-Z]{3}) là \\$(\\d+(?:,\\d+)?)\\\\,${DV}\\^2\\$`, 'g'))) { dat(TEN[khoa(m[1])], so(m[2]), m[1]); dv.add(m[3]) }
  for (const m of nd.matchAll(new RegExp(`tam giác ([A-Z]{3}) có diện tích là \\$(\\d+(?:,\\d+)?)\\\\,${DV}\\^2\\$`, 'g'))) { dat(TEN[khoa(m[1])], so(m[2]), m[1]); dv.add(m[3]) }
  let danhNghia = false
  const mG = /đoạn ([A-Z]{2}) dài gấp (\d+) lần đoạn ([A-Z]{2})/.exec(nd)
  if (mG) { dat(TEN[khoa(mG[3])], F(1n), mG[3]); dat(TEN[khoa(mG[1])], F(BigInt(mG[2])), mG[1]); danhNghia = true }
  const mP = /độ dài đoạn ([A-Z]{2}) bằng \$\\dfrac\{(\d+)\}\{(\d+)\}\$ độ dài (?:đoạn|cạnh) ([A-Z]{2})/.exec(nd)
  if (mP) { if (BigInt(mP[2]) >= BigInt(mP[3])) loi.push('phân số không nhỏ hơn 1'); dat(TEN[khoa(mP[1])], F(BigInt(mP[2])), mP[1]); dat(TEN[khoa(mP[4])], F(BigInt(mP[3])), mP[4]); danhNghia = true }
  const mT = /([A-Z]) là trung điểm của cạnh ([A-Z]{2})/.exec(nd)
  if (mT) { if (mT[1] !== W || khoa(mT[2]) !== khoa(Y + Z)) loi.push('trung điểm không phải của cạnh đáy'); dat('dL', F(1n), 'trung điểm'); dat('dR', F(1n), 'trung điểm'); danhNghia = true }
  loi.push(...suy(v, [qhTong('BC = BD + DC', 'dA', 'dL', 'dR'), qhTong('S lớn = tổng hai S nhỏ', 'SA', 'SL', 'SR'), qhDT('S trái', 'SL', 'dL', 'h'), qhDT('S phải', 'SR', 'dR', 'h'), qhDT('S lớn', 'SA', 'dA', 'h')]))
  for (const k of ['dL', 'dR', 'dA', 'SL', 'SR', 'SA', 'h']) { if (!v[k]) loi.push(`đề thiếu dữ kiện: không suy ra được ${k}`); else if (!duong(v[k])) loi.push(`${k} không dương`) }
  // đề hỏi gì (theo thứ tự xuất hiện)
  const phan = Object.fromEntries([...nd.matchAll(/phần ([^:,.()]+?) là tam giác ([A-Z]{3})/g)].map((m) => [m[1].trim(), m[2]]))
  const hoi = []
  const them = (vt, k, loai) => hoi.push({ vt, k, loai })
  for (const m of nd.matchAll(/Tính diện tích (?:hình )?tam giác ([A-Z]{3})(?: và diện tích tam giác ([A-Z]{3}))?/g)) { them(m.index, TEN[khoa(m[1])], 'S'); if (m[2]) them(m.index + 1, TEN[khoa(m[2])], 'S') }
  for (const m of nd.matchAll(/Tính độ dài đoạn ([A-Z]{2})/g)) { them(m.index, TEN[khoa(m[1])], 'd'); if (danhNghia) loi.push('đề không cho độ dài thật mà hỏi độ dài') }
  for (const m of nd.matchAll(/Tính chiều cao kẻ từ ([A-Z]) xuống cạnh ([A-Z]{2})/g)) { if (m[1] !== X || khoa(m[2]) !== khoa(Y + Z)) loi.push('chiều cao hỏi không phải chiều cao chung'); if (danhNghia) loi.push('đề không cho độ dài thật mà hỏi chiều cao'); them(m.index, 'h', 'd') }
  for (const m of nd.matchAll(/Tính diện tích phần ([^.]+)\./g)) them(m.index, TEN[khoa(phan[m[1].trim()] ?? '')], 'S')
  for (const m of nd.matchAll(/Tính diện tích cả /g)) them(m.index, 'SA', 'S')
  hoi.sort((a, b) => a.vt - b.vt)
  if (!hoi.length) loi.push('không đọc được đề hỏi gì')
  for (const q of hoi) { if (!q.k) loi.push('đề hỏi một hình không có trong bài'); else if (cho.has(q.k) && !danhNghia) loi.push(`đề hỏi ${q.k} là thứ đề đã cho`) }
  return { loi, v, cho, dv, hoi, danhNghia, ten: [X, Y, Z, W] }
}

function docHinhThang(nd) {
  const loi = [], v = {}, cho = new Set(), dv = new Set()
  const dat = (k, val) => { if (v[k] && !bang(v[k], val)) loi.push(`đề cho ${k} hai giá trị khác nhau`); v[k] = val; cho.add(k) }
  const mTh = /hình thang ([A-Z]{4})/.exec(nd)
  let ten = null, phia = 'C'
  if (mTh) {
    const [A, B, C, D] = mTh[1]
    const mBe = /đáy bé ([A-Z]{2})/.exec(nd), mLon = /đáy lớn ([A-Z]{2})/.exec(nd)
    if (mBe && khoa(mBe[1]) !== khoa(A + B)) loi.push('tên đáy bé không khớp tên hình thang')
    if (mLon && khoa(mLon[1]) !== khoa(D + C)) loi.push('tên đáy lớn không khớp tên hình thang')
    const mK = /Kéo dài đáy (bé|lớn) ([A-Z]{2}) về phía ([A-Z]) một đoạn ([A-Z]{2})(?: dài (\d+(?:,\d+)?) (cm|dm|m)\b)?/.exec(nd)
    if (!mK) return { loi: ['không đọc được câu "Kéo dài đáy … về phía … một đoạn …"'] }
    const day = mK[1] === 'bé' ? [A, B] : [D, C], P = mK[3], E = [...mK[4]].find((x) => x !== P)
    if (khoa(mK[2]) !== khoa(day.join(''))) loi.push('đáy được kéo dài không khớp tên')
    if (!day.includes(P) || !mK[4].includes(P) || !E || mTh[1].includes(E)) loi.push('đoạn kéo dài không xuất phát từ đầu mút của đáy')
    phia = mK[1] === 'bé' ? 'B' : P === C ? 'C' : 'D'
    if (mK[1] === 'bé' && P !== B) loi.push('chỉ kiểm được kéo dài đáy bé về phía B')
    const doi = { [A]: D, [D]: A, [B]: C, [C]: B }[P]                      // đỉnh ở đáy kia, cùng cạnh bên với P
    if (mK[5]) { dat('e', so(mK[5])); dv.add(mK[6]) }
    for (const m of nd.matchAll(new RegExp(`đáy (bé|lớn) [A-Z]{2} dài (\\d+(?:,\\d+)?) ${DV}\\b`, 'g'))) { dat(m[1] === 'bé' ? 'a' : 'b', so(m[2])); dv.add(m[3]) }
    const moiDung = khoa(mTh[1].replace(mK[1] === 'bé' ? '' : P, '') + E)   // hình thang mới: đáy lớn kéo dài ⇒ thay P bằng E; đáy bé kéo dài ⇒ không dùng
    for (const m of nd.matchAll(new RegExp(`diện tích hình thang ([A-Z]{4}) là \\$(\\d+(?:,\\d+)?)\\\\,${DV}\\^2\\$`, 'g'))) {
      if (khoa(m[1]) === khoa(mTh[1])) dat('S', so(m[2])); else if (khoa(m[1]) === moiDung && mK[1] === 'lớn') dat('Sm', so(m[2])); else loi.push(`hình thang ${m[1]} không có trong bài`)
      dv.add(m[3])
    }
    for (const m of nd.matchAll(new RegExp(`diện tích tam giác ([A-Z]{3}) là \\$(\\d+(?:,\\d+)?)\\\\,${DV}\\^2\\$`, 'g'))) { if (khoa(m[1]) !== khoa(P + E + doi)) loi.push(`tam giác ${m[1]} không phải tam giác chung chiều cao với hình thang`); dat('St', so(m[2])); dv.add(m[3]) }
    const mTg = /thì được tam giác ([A-Z]{3})/.exec(nd); if (mTg && khoa(mTg[1]) !== khoa(P + E + doi)) loi.push(`tam giác ${mTg[1]} không phải tam giác tạo bởi đoạn kéo dài`)
    ten = [A, B, C, D, E]
    var hoi = []
    const them = (vt, k, loai) => hoi.push({ vt, k, loai })
    for (const m of nd.matchAll(/Tính độ dài đáy (bé|lớn) ([A-Z]{2})/g)) them(m.index, m[1] === 'bé' ? 'a' : 'b', 'd')
    for (const m of nd.matchAll(/Tính độ dài đoạn ([A-Z]{2})/g)) { if (khoa(m[1]) !== khoa(P + E)) loi.push('đoạn được hỏi không phải đoạn kéo dài'); them(m.index, 'e', 'd') }
    for (const m of nd.matchAll(/Tính diện tích hình thang ([A-Z]{4})/g)) them(m.index, khoa(m[1]) === khoa(mTh[1]) ? 'S' : khoa(m[1]) === moiDung && mK[1] === 'lớn' ? 'Sm' : null, 'S')
    for (const m of nd.matchAll(/Tính diện tích tam giác ([A-Z]{3})/g)) { if (khoa(m[1]) !== khoa(P + E + doi)) loi.push('tam giác được hỏi không phải tam giác thêm'); them(m.index, 'St', 'S') }
    for (const m of nd.matchAll(/Tính chiều cao của hình thang ([A-Z]{4})/g)) them(m.index, 'h', 'd')
  } else {
    // bài lời văn: không tên đỉnh
    if (!/hình thang/.test(nd)) return { loi: ['không thấy hình thang'] }
    const m1 = new RegExp(`đáy bé dài (\\d+(?:,\\d+)?) ${DV}\\b`).exec(nd); if (m1) { dat('a', so(m1[1])); dv.add(m1[2]) }
    const m2 = new RegExp(`đáy lớn dài (\\d+(?:,\\d+)?) ${DV}\\b`).exec(nd); if (m2) { dat('b', so(m2[1])); dv.add(m2[2]) }
    const m3 = new RegExp(`kéo dài đáy lớn thêm (\\d+(?:,\\d+)?) ${DV}\\b`).exec(nd); if (m3) { dat('e', so(m3[1])); dv.add(m3[2]) } else loi.push('không thấy "kéo dài đáy lớn thêm …"')
    const m4 = new RegExp(`tăng thêm \\$(\\d+(?:,\\d+)?)\\\\,${DV}\\^2\\$`).exec(nd); if (m4) { dat('St', so(m4[1])); dv.add(m4[2]) } else loi.push('không thấy "diện tích tăng thêm …"')
    const m5 = new RegExp(`có diện tích \\$(\\d+(?:,\\d+)?)\\\\,${DV}\\^2\\$`).exec(nd); if (m5) { dat('S', so(m5[1])); dv.add(m5[2]) }
    var hoi = []
    let m
    if ((m = /Tính diện tích [^.]*lúc đầu/.exec(nd))) hoi.push({ vt: m.index, k: 'S', loai: 'S' })
    if ((m = /Tính độ dài đáy lớn/.exec(nd))) hoi.push({ vt: m.index, k: 'b', loai: 'd' })
  }
  const qhThang = (ten, S, extra) => ({ ten,
    giai: (v) => { const t = v.a && v.b ? cong(cong(v.a, v.b), extra && v.e ? v.e : F(0n)) : null; if (extra && !v.e) return
      if (t && v.h && !v[S]) v[S] = chia(nhan(t, v.h), HAI); else if (t && v[S] && !v.h) v.h = chia(nhan(v[S], HAI), t)
      else if (v[S] && v.h && !extra) { const tong = chia(nhan(v[S], HAI), v.h); if (v.a && !v.b) v.b = tru(tong, v.a); else if (v.b && !v.a) v.a = tru(tong, v.b) } },
    dung: (v) => (v[S] && v.a && v.b && v.h && (!extra || v.e) ? bang(v[S], chia(nhan(cong(cong(v.a, v.b), extra ? v.e : F(0n)), v.h), HAI)) : null) })
  loi.push(...suy(v, [qhThang('S hình thang', 'S', false), qhDT('S tam giác thêm', 'St', 'e', 'h'), qhTong('S mới = S + S thêm', 'Sm', 'S', 'St'), qhThang('S hình thang mới', 'Sm', true)]))
  for (const k of ['a', 'b', 'e', 'h', 'S', 'St', 'Sm']) { if (!v[k]) loi.push(`đề thiếu dữ kiện: không suy ra được ${k}`); else if (!duong(v[k])) loi.push(`${k} không dương`) }
  if (v.a && v.b && !(v.a.n * v.b.d < v.b.n * v.a.d)) loi.push('đáy bé không nhỏ hơn đáy lớn')
  hoi.sort((a, b) => a.vt - b.vt)
  if (!hoi.length) loi.push('không đọc được đề hỏi gì')
  for (const q of hoi) { if (!q.k) loi.push('đề hỏi một hình không có trong bài'); else if (cho.has(q.k)) loi.push(`đề hỏi ${q.k} là thứ đề đã cho`) }
  return { loi, v, cho, dv, hoi, ten, phia }
}

// ── kiểm một câu ────────────────────────────────────────────────────────────────────────────────────────────────
const CAM = [[/[⇒⇔∈≤≥∀∃]/, 'ký hiệu ⇒ ⇔ ∈ ≤ ≥'], [/\\(Rightarrow|Leftrightarrow|in\b|le\b|ge\b|leq|geq|cdot|widehat|angle|frac\{)/, 'lệnh LaTeX cấm (\\Rightarrow, \\cdot, \\frac, \\widehat…)'],
  [/chuyển vế|phương trình|[Gg]ọi [^.]{0,30}là \$?[a-z]\$?[ .,]/, 'gọi ẩn / chuyển vế / phương trình'], [/đồng dạng|tỉ số diện tích|định lí|Ta-lét|Thalès/i, 'kiến thức lớp trên']]

export function kiemCau(c) {
  const loi = []
  try {
    const nd = c.noi_dung ?? '', lg = c.loi_giai ?? '', tat = nd + '\n' + lg
    if (!['NDB03603', 'NDB03604'].includes(c.dang)) loi.push('dạng lạ')
    if (c.loai_cau !== 'tu_luan') loi.push('loai_cau phải là tu_luan')
    if (!/\(như hình vẽ\)/.test(nd)) loi.push('đề không ghi "(như hình vẽ)"')
    for (const [ten, s] of [['đề', nd], ['lời giải', lg], ['đáp án', c.dap_an ?? '']]) if ((s.match(/\$/g) ?? []).length % 2) loi.push(`${ten}: lẻ dấu $`)
    for (const [re, ten] of CAM) if (re.test(tat)) loi.push(`vi phạm bảng cấm lớp 5: ${ten}`)
    // chữ x / y / z làm ẩn: chỉ xét BÊN TRONG công thức (đoạn lẻ khi tách theo dấu $), bỏ qua lệnh LaTeX
    if (tat.split('$').some((doan, i) => i % 2 === 1 && /(?<![A-Za-z\\])[xyz](?![A-Za-z])/.test(doan))) loi.push('vi phạm bảng cấm lớp 5: chữ x / y làm ẩn trong công thức')
    // khuôn lời giải
    const moc = ['**Phần 1. Hướng dẫn**', '**Mấu chốt:**', '**Bước 1.**', '**Chú ý:**', '**Phần 2. Trình bày**', 'Bài giải', 'Đáp số:']
    let vt = -1
    for (const m of moc) { const i = lg.indexOf(m, vt + 1); if (i < 0) { loi.push(`lời giải thiếu / sai thứ tự mốc "${m}"`); break } vt = i }
    const p2 = lg.split('**Phần 2. Trình bày**')[1] ?? ''
    if (!p2.trim().endsWith(`Đáp số: ${c.dap_an}.`)) loi.push('dòng "Đáp số" không trùng dap_an')
    // (3) tính lại từng phép tính
    const kq = []
    for (const m of lg.matchAll(/\$([^$=]+)=(\d+(?:,\d+)?)\\,\((cm|dm|m)(\^2)?\)\$/g)) {
      let v; try { v = tinh(m[1]) } catch (e) { loi.push(`${e.message} — "${m[1]}"`); continue }
      if (!bang(v, so(m[2]))) loi.push(`phép tính sai: ${m[1]} = ${chu(v)}, lời giải ghi ${m[2]}`)
      kq.push({ v: so(m[2]), dv: m[3], S: !!m[4] })
    }
    if (kq.length < 1) loi.push('Phần 2 không có phép tính nào')
    for (const m of p2.matchAll(/\$[^$]*=[^$]*\$/g)) if (!/\\,\((cm|dm|m)(\^2)?\)\$$/.test(m[0])) loi.push(`phép tính không ghi đơn vị trong ngoặc: ${m[0]}`)
    // (1)(2) đọc đề, giải lại
    const d = c.dang === 'NDB03603' ? docTamGiac(nd) : docHinhThang(nd)
    loi.push(...d.loi)
    if (!d.v || !d.hoi?.length) return loi
    if (d.dv.size !== 1) loi.push(`đề dùng ${d.dv.size} đơn vị độ dài khác nhau`)
    const u = [...d.dv][0]
    // đáp án: đúng số, đúng đơn vị, đúng thứ tự
    const da = [...(c.dap_an ?? '').matchAll(/\$(\d+(?:,\d+)?)\\,(cm|dm|m)(\^2)?\$/g)]
    if (da.length !== d.hoi.length) loi.push(`đáp án có ${da.length} kết quả, đề hỏi ${d.hoi.length} điều`)
    else d.hoi.forEach((q, i) => {
      const dung = d.v[q.k]; if (!dung) return
      if (!bang(so(da[i][1]), dung)) loi.push(`ĐÁP ÁN SAI ở ý ${i + 1}: giải lại ra ${chu(dung)}, dap_an ghi ${da[i][1]}`)
      if (da[i][2] !== u) loi.push(`đáp án ý ${i + 1} sai đơn vị`)
      if (!!da[i][3] !== (q.loai === 'S')) loi.push(`đáp án ý ${i + 1}: lẫn đơn vị độ dài / diện tích`)
      if (!kq.some((k) => bang(k.v, dung) && k.S === (q.loai === 'S'))) loi.push(`Phần 2 không có dòng nào tính ra kết quả ý ${i + 1}`)
      if (dung.d !== 1n && 100n % dung.d !== 0n) loi.push(`đáp số ý ${i + 1} không viết gọn được thành số thập phân ≤ 2 chữ số`)
    })
    for (const k of kq) if (k.dv !== u) loi.push('phép tính dùng đơn vị khác đề')
    // (5) hình
    const h = c.hinh
    if (!h) { loi.push('thiếu số liệu hình'); return loi }
    const gt = (t) => { const m = /^(\d+(?:,\d+)?) (cm|dm|m)(²)?$/.exec(t ?? ''); return m ? { v: so(m[1]), dv: m[2], S: !!m[3] } : null }
    const nhanDung = (ten, t, k, laS) => { if (t == null) return; const g = gt(t); if (!g) { loi.push(`nhãn hình ${ten} sai khuôn: ${t}`); return } if (!d.cho.has(k)) loi.push(`hình LỘ đại lượng đề không cho (${ten} = ${t})`); else if (!bang(g.v, d.v[k])) loi.push(`nhãn hình ${ten} = ${t} khác đề`); if (g.dv !== u || g.S !== laS) loi.push(`nhãn hình ${ten} sai đơn vị`) }
    if (c.dang === 'NDB03603') {
      if (h.loai !== 'tg' || h.ten.join('') !== d.ten.join('')) loi.push('hình: tên đỉnh khác đề')
      if (!bang(chia(soJs(h.m), soJs(h.n)), chia(d.v.dL, d.v.dR))) loi.push('hình: tỉ lệ hai đoạn đáy khác đề')
      if (!d.danhNghia && (!bang(soJs(h.m), d.v.dL) || !bang(soJs(h.h), d.v.h))) loi.push('hình: số đo vẽ khác số giải được')
      if (d.danhNghia && (h.nhan.l || h.nhan.r || h.nhan.ca)) loi.push('hình ghi độ dài trong khi đề không cho độ dài')
      nhanDung('đoạn trái', h.nhan.l, 'dL', false); nhanDung('đoạn phải', h.nhan.r, 'dR', false); nhanDung('cả cạnh', h.nhan.ca, 'dA', false)
      nhanDung('S trái', h.nhan.sl, 'SL', true); nhanDung('S phải', h.nhan.sr, 'SR', true)
      if (!(h.ax > 0.15 && h.ax < 0.85) || Math.abs(h.ax - h.m / (h.m + h.n)) < 0.08) loi.push('hình: chân đường cao trùng điểm chia hoặc ra ngoài đáy')
    } else {
      if (h.loai !== 'th' || (h.ten ?? []).join('') !== (d.ten ?? []).join('')) loi.push('hình: tên đỉnh khác đề')
      if (h.phia !== d.phia) loi.push('hình: kéo dài sai phía')
      for (const k of ['a', 'b', 'e', 'h']) if (!bang(soJs(h[k]), d.v[k])) loi.push(`hình: ${k} vẽ khác số giải được`)
      nhanDung('đáy bé', h.nhan.a, 'a', false); nhanDung('đáy lớn', h.nhan.b, 'b', false); nhanDung('đoạn kéo dài', h.nhan.e, 'e', false)
      nhanDung('S hình thang', h.nhan.S, 'S', true); nhanDung('S tam giác', h.nhan.St, 'St', true)
      if (!(h.xa > 0 && h.xa + h.a < h.b)) loi.push('hình: đáy bé không nằm gọn phía trên đáy lớn')
    }
  } catch (e) { loi.push('bộ kiểm vấp: ' + e.message) }
  return loi
}

// ── chạy tay ────────────────────────────────────────────────────────────────────────────────────────────────────
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const tep = process.argv.slice(2).find((x) => !x.startsWith('--')) ?? 'kho-rules/dai/clone/k5-dt-chung-cao.json'
  const lo = JSON.parse(readFileSync(tep, 'utf8'))
  let sai = 0
  for (const c of lo) { const l = kiemCau(c); if (l.length) { sai++; console.log(`✘ ${c.id} ${c.mau}: ${l.join(' · ')}`) } }
  console.log(sai ? `\n${sai}/${lo.length} câu KHÔNG đạt` : `✔ ${lo.length}/${lo.length} câu đạt bộ kiểm độc lập`)
  if (process.argv.includes('--tu-thu')) {
    // cố tình làm sai: mỗi câu 6 kiểu — bộ kiểm phải bắt được hết
    const doiSo = (s, k = 0) => { let i = -1; return s.replace(/\d+(?:,\d+)?/g, (m) => (++i === k ? String(Number(m.replace(',', '.')) + 1).replace('.', ',') : m)) }
    const KIEU = {
      'đổi đáp án': (c) => ({ ...c, dap_an: doiSo(c.dap_an), loi_giai: c.loi_giai.replace(`Đáp số: ${c.dap_an}.`, `Đáp số: ${doiSo(c.dap_an)}.`) }),
      'đổi một số trong đề': (c) => { const m = [...c.noi_dung.matchAll(/(dài |là \$|tích \$|thêm \$?|gấp )(\d+(?:,\d+)?)/g)].at(-1); return m ? { ...c, noi_dung: c.noi_dung.slice(0, m.index) + m[1] + String(Number(m[2].replace(',', '.')) + 1).replace('.', ',') + c.noi_dung.slice(m.index + m[0].length) } : null },
      'đổi kết quả một phép tính': (c) => { const m = /=(\d+(?:,\d+)?)\\,\(/.exec(c.loi_giai); return { ...c, loi_giai: c.loi_giai.replace(m[0], `=${String(Number(m[1].replace(',', '.')) + 1).replace('.', ',')}\\,(`) } },
      'hình vẽ sai tỉ lệ': (c) => ({ ...c, hinh: c.hinh.loai === 'tg' ? { ...c.hinh, m: c.hinh.m + 1 } : { ...c.hinh, e: c.hinh.e + 1 } }),
      'hình lộ đáp số': (c) => { const n = { ...c.hinh.nhan }; const k = Object.keys(n).find((x) => n[x] == null); if (!k) return null; n[k] = /^[sS]/.test(k) ? '999 cm²' : '999 cm'; return { ...c, hinh: { ...c.hinh, nhan: n } } },
      'chèn ký hiệu cấm': (c) => ({ ...c, loi_giai: c.loi_giai.replace('Bài giải', 'Bài giải\n\nGọi chiều cao là $x$ ⇒ …') }),
    }
    console.log('\nTỰ THỬ (cố tình làm sai):')
    for (const [ten, fn] of Object.entries(KIEU)) { let thu = 0, bat = 0; for (const c of lo) { const s = fn(c); if (!s) continue; thu++; if (kiemCau(s).length) bat++ } console.log(`  ${bat === thu ? '✔' : '✘'} ${ten}: bắt ${bat}/${thu}`) }
  }
  process.exit(sai ? 1 : 0)
}
