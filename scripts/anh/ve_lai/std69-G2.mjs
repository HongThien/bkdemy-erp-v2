// Vẽ lại hình — gói std69 G2-dai (biểu đồ đường / cột kép / quạt / CO2).
//   node scripts/anh/ve_lai/std69-G2.mjs [<thu_muc_ra>]
// Biểu đồ vẽ bằng SVG tự dựng (không dùng seg/tick của thư viện hình học), ghi PNG 2x qua luu() của ve_hinh_lib.
import { luu } from '../ve_hinh_lib.mjs'

const RA = process.argv[2] || 'C:/Users/WBPC/bk-kho-lam-viec/ve-lai-std69/G2-dai/moi'
const FONT = `font-family="Arial, Helvetica, sans-serif"`
const BLUE = '#1f5fbf', GRID = '#d9dde3', INK = '#222'
const f = (n) => Math.round(n * 100) / 100
const sv = (W, H, body, defs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" ${FONT}><defs>${defs}</defs><rect width="${W}" height="${H}" fill="#fff"/>${body}</svg>`
const tx = (x, y, t, { size = 14, anchor = 'middle', w = 'normal', st = 'normal', fill = INK, rot, halo = false } = {}) =>
  `<text x="${f(x)}" y="${f(y)}" font-size="${size}" text-anchor="${anchor}" font-weight="${w}" font-style="${st}" fill="${fill}"${halo ? ' stroke="#fff" stroke-width="4" paint-order="stroke"' : ''}${rot ? ` transform="rotate(${rot} ${f(x)} ${f(y)})"` : ''}>${t}</text>`
const ln = (x1, y1, x2, y2, c = INK, w = 1.5, extra = '') => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}" ${extra}/>`
const dv = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '') // số liền, không tách nghìn (như ảnh cũ)

/** Khung trục: lưới ngang theo bước, nhãn trục tung, trục tung + trục hoành có mũi tên. Trả về { body, X(i), Y(v) }. */
function truc({ x0, y0, w, h, ymax, buoc, cats, size = 14, nhanNam }) {
  const Y = (v) => y0 + h - (v / ymax) * h
  const n = cats.length, X = (i) => x0 + (i + 0.5) * (w / n)
  let b = ''
  for (let v = 0; v <= ymax + 1e-9; v += buoc) {
    b += ln(x0, Y(v), x0 + w, Y(v), GRID, 1)
    b += tx(x0 - 8, Y(v) + 5, dv(v), { size, anchor: 'end' })
  }
  b += ln(x0, y0 - 6, x0, y0 + h, INK, 1.8) + `<path d="M ${x0 - 5} ${y0 - 2} L ${x0} ${y0 - 12} L ${x0 + 5} ${y0 - 2} Z" fill="${INK}"/>`
  b += ln(x0, y0 + h, x0 + w, y0 + h, INK, 1.8) + `<path d="M ${x0 + w - 2} ${y0 + h - 5} L ${x0 + w + 8} ${y0 + h} L ${x0 + w - 2} ${y0 + h + 5} Z" fill="${INK}"/>`
  cats.forEach((c, i) => { b += ln(X(i), y0 + h, X(i), y0 + h + 5, INK, 1.5) + tx(X(i), y0 + h + 22, c, { size }) })
  return { body: b, X, Y }
}

// ───────────────────────── T1080000001383 — CO2 Việt Nam (đường gấp khúc, 6 điểm) ─────────────────────────
{
  const W = 600, H = 430, cats = ['2000', '2005', '2010', '2015', '2020', '2023']
  const v = [51210, 92370, 151410, 220650, 343184, 372949]
  const { body, X, Y } = truc({ x0: 104, y0: 56, w: 470, h: 290, ymax: 400000, buoc: 50000, cats })
  let b = tx(W / 2, 28, 'Lượng khí thải CO₂ của Việt Nam', { size: 18, w: 'bold' }) + body
  b += tx(24, 200, 'Lượng khí thải CO₂ (nghìn tấn)', { size: 14, rot: -90 })
  b += tx(W / 2 + 20, 404, 'Năm', { size: 15, st: 'italic' })
  b += `<polyline points="${v.map((y, i) => `${f(X(i))},${f(Y(y))}`).join(' ')}" fill="none" stroke="${BLUE}" stroke-width="2.6" stroke-linejoin="round"/>`
  v.forEach((y, i) => { b += `<circle cx="${f(X(i))}" cy="${f(Y(y))}" r="5" fill="${BLUE}"/>` + tx(X(i) + 8, Y(y) - 12, y, { size: 14, anchor: 'end', halo: true }) })
  await luu(RA, 'T1080000001383', W, H, sv(W, H, b))
}

// ───────────────────────── T1080000001851 — doanh thu công ty A, B (hai biểu đồ đường, hai hàng) ─────────────────────────
{
  const W = 600, H = 440, cats = ['Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12']
  const panel = (oy, ten, v, ymax, buoc) => {
    const { body, X, Y } = truc({ x0: 52, y0: oy + 44, w: 518, h: 128, ymax, buoc, cats })
    let b = tx(W / 2, oy + 20, `Doanh thu 6 tháng cuối năm công ty ${ten} (đơn vị: tỉ đồng)`, { size: 16, w: 'bold' }) + body
    b += `<polyline points="${v.map((y, i) => `${f(X(i))},${f(Y(y))}`).join(' ')}" fill="none" stroke="${BLUE}" stroke-width="2.6" stroke-linejoin="round"/>`
    v.forEach((y, i) => { b += `<circle cx="${f(X(i))}" cy="${f(Y(y))}" r="4.5" fill="${BLUE}"/>` + tx(X(i), Y(y) - 10, y, { size: 14, halo: true }) })
    return b
  }
  const b = panel(0, 'A', [3, 5, 6, 6, 9, 11], 20, 5) + panel(222, 'B', [2, 4, 4, 5, 8, 10], 12, 2)
  await luu(RA, 'T1080000001851', W, H, sv(W, H, b))
}

// ───────────────────────── T1080000003083 — gia cầm TP.HCM / Kon Tum (đường ở trên, cột kép "?" ở dưới) ─────────────────────────
{
  const W = 620, H = 450, cats = ['2015', '2018', '2019', '2020']
  const hcm = [785, 375, 416, 447], kt = [853, 1431, 1608, 1698]
  const ymax = 2100, buoc = 300
  const khung = (oy) => {
    const t = truc({ x0: 64, y0: oy + 40, w: 490, h: 140, ymax, buoc, cats })
    return { ...t, ch: tx(8, oy + 18, 'Số lượng (nghìn con)', { size: 14, anchor: 'start', st: 'italic' }) + tx(W - 6, oy + 40 + 140 + 22, 'Năm', { size: 14, anchor: 'end', st: 'italic' }) }
  }
  let b = ''
  // — biểu đồ đoạn thẳng —
  {
    const { body, X, Y, ch } = khung(0)
    b += body + ch
    // chú giải (cùng hàng với nhãn trục tung)
    b += ln(300, 12, 328, 12, BLUE, 2.6) + `<path d="M 314 5 L 321 12 L 314 19 L 307 12 Z" fill="${BLUE}"/>` + tx(334, 17, 'TP. HCM', { anchor: 'start' })
    b += ln(430, 12, 458, 12, BLUE, 2.6) + `<circle cx="444" cy="12" r="5" fill="${BLUE}"/>` + tx(464, 17, 'Kon Tum', { anchor: 'start' })
    for (const [vals, kieu] of [[hcm, 'kim'], [kt, 'tron']]) {
      b += `<polyline points="${vals.map((y, i) => `${f(X(i))},${f(Y(y))}`).join(' ')}" fill="none" stroke="${BLUE}" stroke-width="2.6" stroke-linejoin="round"/>`
      vals.forEach((y, i) => {
        const cx = X(i), cy = Y(y)
        b += kieu === 'kim' ? `<path d="M ${f(cx)} ${f(cy - 7)} L ${f(cx + 7)} ${f(cy)} L ${f(cx)} ${f(cy + 7)} L ${f(cx - 7)} ${f(cy)} Z" fill="${BLUE}"/>` : `<circle cx="${f(cx)}" cy="${f(cy)}" r="5.5" fill="${BLUE}"/>`
        b += tx(cx, kieu === 'kim' && i === 0 ? cy + 24 : cy - 12, y, { size: 14, halo: true })
      })
    }
  }
  // — biểu đồ cột kép, ô "?" trên đầu cột —
  {
    const oy = 225
    const { body, X, Y, ch } = khung(oy)
    b += body + ch
    b += `<rect x="300" y="${oy + 5}" width="16" height="14" fill="${BLUE}"/>` + tx(322, oy + 17, 'TP. HCM', { anchor: 'start' })
    b += `<rect x="424" y="${oy + 5}" width="16" height="14" fill="#fff" stroke="${BLUE}" stroke-width="2"/>` + tx(446, oy + 17, 'Kon Tum', { anchor: 'start' })
    const bw = 34, gap = 3
    cats.forEach((_, i) => {
      const c = X(i)
      for (const [vals, dx, rong] of [[hcm, -(bw + gap / 2), false], [kt, gap / 2, true]]) {
        const x = c + dx, top = Y(vals[i])
        b += `<rect x="${f(x)}" y="${f(top)}" width="${bw}" height="${f(Y(0) - top)}" fill="${rong ? '#fff' : BLUE}" stroke="${BLUE}" stroke-width="2"/>`
        b += `<rect x="${f(x + bw / 2 - 12)}" y="${f(top - 26)}" width="24" height="21" fill="#fff" stroke="${BLUE}" stroke-width="1.5"/>` + tx(x + bw / 2, top - 10, '?', { size: 15, fill: BLUE })
      }
    })
  }
  await luu(RA, 'T1080000003083', W, H, sv(W, H, b))
}

// ───────────────────────── T1080000001659 — biểu đồ quạt gia cầm (Hình 2): Lợn 21% · Gà 32% · Vịt 47% ─────────────────────────
{
  const W = 540, H = 410, cx = 170, cy = 180, r = 150
  const defs = `<pattern id="soc" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="#fff"/><line x1="0" y1="0" x2="0" y2="9" stroke="${INK}" stroke-width="1.8"/></pattern>`
    + `<pattern id="cham" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#fff"/><circle cx="5" cy="5" r="1.7" fill="${INK}"/></pattern>`
  const phan = [{ ten: 'Lợn', p: 21, fill: 'url(#soc)' }, { ten: 'Gà', p: 32, fill: 'url(#cham)' }, { ten: 'Vịt', p: 47, fill: '#dde1e7' }]
  console.assert(phan.reduce((s, q) => s + q.p, 0) === 100)
  const pt = (deg, rr) => [cx + rr * Math.sin(deg * Math.PI / 180), cy - rr * Math.cos(deg * Math.PI / 180)]
  let b = '', a = 0
  for (const q of phan) {
    const a2 = a + q.p * 3.6, [x1, y1] = pt(a, r), [x2, y2] = pt(a2, r), [mx, my] = pt((a + a2) / 2, r * 0.62)
    b += `<path d="M ${cx} ${cy} L ${f(x1)} ${f(y1)} A ${r} ${r} 0 ${a2 - a > 180 ? 1 : 0} 1 ${f(x2)} ${f(y2)} Z" fill="${q.fill}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`
    q.m = [mx, my]; a = a2
  }
  for (const q of phan) b += tx(q.m[0], q.m[1] + 7, `${q.p}%`, { size: 21, halo: true })
  // chú giải
  phan.forEach((q, i) => {
    const y = 120 + i * 50
    b += `<rect x="372" y="${y}" width="46" height="30" fill="${q.fill}" stroke="${INK}" stroke-width="1.8"/>` + tx(432, y + 22, q.ten, { size: 18, anchor: 'start' })
  })
  b += tx(cx, 382, 'Hình 2', { size: 19, w: 'bold' })
  await luu(RA, 'T1080000001659', W, H, sv(W, H, b, defs))
}

console.log('xong →', RA)
