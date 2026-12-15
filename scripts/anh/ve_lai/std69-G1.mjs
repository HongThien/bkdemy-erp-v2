// Vẽ lại hình — gói std69-G1 (Đại K7: biểu đồ cột / đường / bảng số liệu).
//   node scripts/anh/ve_lai/std69-G1.mjs [<thu_muc_ra>]
import { P, hinh, xuatTat } from '../ve_hinh_lib.mjs'

const RA = process.argv[2] || 'C:/Users/WBPC/bk-kho-lam-viec/ve-lai-std69/G1-dai/moi'
const FONT = "Arial, Helvetica, sans-serif"
const tx = (x, y, t, { size = 14, anchor = 'middle', bold = false, rot = 0, halo = false, fill = '#111' } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${fill}" stroke="${halo ? '#fff' : 'none'}" ${halo ? 'stroke-width="4" paint-order="stroke" stroke-linejoin="round"' : ''} font-family="${FONT}" font-size="${size}" ${bold ? 'font-weight="bold"' : ''} ${rot ? `transform="rotate(${rot} ${x} ${y})"` : ''}>${t}</text>`
const ln = (x1, y1, x2, y2, col = '#222', w = 2, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" ${extra}/>`
const khung = (nome, W, H, body) => hinh(nome, [P(0, 0), P(W, H)], body, { pad: 0, padDuoi: 0 })

// ───────── T1070000003618 — biểu đồ cột doanh thu Đầm Sen ─────────
{
  const W = 520, H = 400, L = 72, R = 504, top = 64, bot = 324
  const sc = (v) => bot - (v / 250) * (bot - top)
  let b = ''
  for (let v = 0; v <= 250; v += 50) {
    b += ln(L, sc(v), R, sc(v), v === 0 ? '#222' : '#d0d0d0', v === 0 ? 2 : 1)
    b += tx(L - 8, sc(v) + 5, v, { anchor: 'end' })
  }
  b += ln(L, top - 10, L, bot, '#222', 2)
  b += tx(L, 46, 'Tỉ đồng', { anchor: 'middle', bold: true, size: 15 })
  b += tx(288, 24, 'Doanh thu bán hàng và dịch vụ công viên nước Đầm Sen', { size: 15, bold: true })
  const d = [[2018, 216.7], [2019, 219.5], [2020, 84.3], [2021, 25.2]]
  const slot = (R - L) / 4
  d.forEach(([n, v], i) => {
    const cx = L + slot * (i + 0.5), bw = 62
    b += `<rect x="${cx - bw / 2}" y="${sc(v)}" width="${bw}" height="${bot - sc(v)}" fill="#4472c4" stroke="none"/>`
    b += tx(cx, sc(v) - 8, String(v).replace('.', ','), { bold: true })
    b += tx(cx, bot + 22, n)
  })
  b += tx(288, 376, 'Năm', { bold: true, size: 15 })
  khung('T1070000003618', W, H, b)
}

// ───────── bảng chung ─────────
function bang(ten, cols, rows, { rowH = 42, size = 16, boldFirstCol = true } = {}) {
  const W = cols.reduce((s, c) => s + c, 0), H = rowH * rows.length
  let b = `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="#fff" stroke="#222" stroke-width="2"/>`
  let x = 0
  cols.forEach((c, i) => { x += c; if (i < cols.length - 1) b += ln(x, 0, x, H) })
  for (let r = 1; r < rows.length; r++) b += ln(0, r * rowH, W, r * rowH)
  rows.forEach((row, r) => {
    let cx = 0
    row.forEach((t, i) => {
      const first = i === 0
      b += tx(cx + cols[i] / 2, r * rowH + rowH / 2 + size * 0.35, t, { size, bold: first && boldFirstCol })
      cx += cols[i]
    })
  })
  khung(ten, W + 2, H + 2, `<g transform="translate(1,1)">${b}</g>`)
}

// ───────── T1070000003901 — bảng doanh thu 6 tháng cuối năm ─────────
bang('T1070000003901', [216, 52, 52, 52, 52, 52, 52],
  [['Tháng', '7', '8', '9', '10', '11', '12'], ['Doanh thu (triệu đồng)', '60', '55', '72', '56', '70', '85']], { size: 16 })

// ───────── T1070000003985 — bảng sở thích đá cầu ─────────
bang('T1070000003985', [96, 112, 140, 84, 100],
  [['Sở thích', 'Không thích', 'Không quan tâm', 'Thích', 'Rất thích'], ['Số bạn nữ', '2', '3', '9', '7']], { size: 16 })

// ───────── T1070000003931 — biểu đồ đoạn thẳng số vụ tai nạn giao thông ─────────
{
  const W = 520, H = 380, L = 76, R = 500, top = 84, bot = 318
  const sc = (v) => bot - (v / 25000) * (bot - top)
  let b = ''
  for (let v = 0; v <= 25000; v += 5000) {
    b += ln(L, sc(v), R, sc(v), v === 0 ? '#222' : '#d0d0d0', v === 0 ? 2 : 1)
    b += tx(L - 8, sc(v) + 5, v, { anchor: 'end' })
  }
  b += ln(L, top - 6, L, bot, '#222', 2)
  b += tx(260, 24, 'Số vụ tai nạn giao thông', { size: 16, bold: true })
  b += tx(260, 46, 'giai đoạn từ năm 2016 - 2020', { size: 16, bold: true })
  const d = [[2016, 21589], [2017, 20080], [2018, 18736], [2019, 17621], [2020, 14510]]
  const xs = d.map((_, i) => L + 56 + i * ((R - L - 80) / 4))
  b += `<polyline points="${d.map(([, v], i) => `${xs[i]},${sc(v)}`).join(' ')}" fill="none" stroke="#2f5aa8" stroke-width="3" stroke-linejoin="round"/>`
  d.forEach(([n, v], i) => {
    b += `<circle cx="${xs[i]}" cy="${sc(v)}" r="5" fill="#2f5aa8" stroke="none"/>`
    const lab = i === 4 ? tx(xs[i], sc(v) - 12, v, { bold: true, halo: true }) : tx(xs[i], sc(v) - 12, v, { bold: true, halo: true })
    b += lab
    b += tx(xs[i], bot + 24, n)
  })
  b += tx(260, 364, 'Năm', { bold: true, size: 15 })
  khung('T1070000003931', W, H, b)
}

// ───────── T1070000003987 — biểu đồ đoạn thẳng doanh thu theo tháng (điểm 12 không nhãn số) ─────────
{
  const W = 520, H = 372, L = 76, R = 508, top = 24, bot = 300
  const sc = (v) => bot - ((v - 20) / 80) * (bot - top)
  let b = ''
  for (let v = 20; v <= 100; v += 10) {
    b += ln(L, sc(v), R, sc(v), v === 20 ? '#222' : '#d0d0d0', v === 20 ? 2 : 1)
    b += tx(L - 8, sc(v) + 5, v, { anchor: 'end' })
  }
  b += ln(L, top - 6, L, bot, '#222', 2)
  b += tx(18, (top + bot) / 2, 'Triệu đồng', { bold: true, size: 15, rot: -90 })
  const val = [52, 54, 56, 68, 50, 64, 60, 70, 62, 52, 70, 98]   // tháng 12: không nhãn, cao hơn mọi điểm khác (lời giải)
  const xs = val.map((_, i) => L + 28 + i * 36)
  b += `<polyline points="${val.map((v, i) => `${xs[i]},${sc(v)}`).join(' ')}" fill="none" stroke="#2f5aa8" stroke-width="3" stroke-linejoin="round"/>`
  const duoi = new Set([4, 6, 8, 9])   // chỉ số 0-based: tháng 5, 7, 9, 10 (đáy) ghi nhãn phía dưới
  val.forEach((v, i) => {
    b += `<circle cx="${xs[i]}" cy="${sc(v)}" r="5" fill="#2f5aa8" stroke="none"/>`
    if (i === 11) { b += ln(xs[i], bot, xs[i], bot + 5); return }
    b += ln(xs[i], bot, xs[i], bot + 5)
    b += tx(xs[i], bot + 24, i + 1)
    if (i === 10) b += tx(xs[i] - 17, sc(v) - 4, v, { bold: true, halo: true })
    else b += tx(xs[i], sc(v) + (duoi.has(i) ? 25 : -12), v, { bold: true, halo: true })
  })
  b += tx(290, 352, 'Tháng', { bold: true, size: 15 })
  khung('T1070000003987', W, H, b)
}

await xuatTat(RA)
