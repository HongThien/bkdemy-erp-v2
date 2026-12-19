// Hình của Phần 2–5, vẽ bằng code từ số liệu trong đề. Gọi trong .md bằng dòng riêng [[H:ten]].
// Biểu đồ theo cùng cách vẽ của sổ Đại 7 (k7-hk2-so-tay/bieu-do.mjs). Hình chóp dùng boHinh: tên điểm tự tìm chỗ, không đè đường.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'
const XANH = '#1f6fa8', CAM = '#e08a2c', LUC = '#2f7d5b', DO = '#a03468', MUC = '#33404d', LUOI = '#dfe4ea', f = (x) => +x.toFixed(1), vn = (x) => String(x).replace('.', ',')
const chu = (x, y, t, o = '') => `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" ${o}>${t}</text>`
const khung = (h, ten, trong, w = 560, rong = w) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${ten}" style="display:block;width:100%;max-width:${rong}px;height:auto;margin:8px auto;background:#fff;border-radius:8px" font-family="'Times New Roman',serif" font-size="16" fill="${MUC}"><rect width="${w}" height="${h}" rx="8" fill="#fff"/>${trong}</svg>`
const tieuDe = (t, w = 560) => chu(w / 2, 24, t, 'font-weight="bold"')
const truc = (max, buoc, tren, day, dv) => { let s = `<text x="10" y="${tren - 14}" font-size="14" font-style="italic">${dv}</text>`; for (let v = 0; v <= max; v += buoc) { const y = day - (v / max) * (day - tren); s += `<line x1="46" x2="548" y1="${f(y)}" y2="${f(y)}" stroke="${v ? LUOI : MUC}"/><text x="40" y="${f(y + 5)}" text-anchor="end" font-size="14">${v}</text>` } return s }
const cot = ({ ten, dv, max, buoc, nhan, day: so, chuThich }) => {
  const T = 68, D = 250, b = 502 / nhan.length, k = so.length, r = Math.min(46, (b * 0.74) / k); let s = tieuDe(ten) + truc(max, buoc, T, D, dv)
  nhan.forEach((n, i) => { const c = 46 + b * (i + 0.5); so.forEach((d, j) => { const h = (d[i] / max) * (D - T), x = c + (j - k / 2) * r; s += `<rect x="${f(x + 1)}" y="${f(D - h)}" width="${f(r - 2)}" height="${f(h)}" fill="${j ? CAM : XANH}"/>` + chu(x + r / 2, D - h - 5, vn(d[i]), 'font-size="14"') }); s += chu(c, D + 20, n, 'font-size="15"') })
  if (chuThich) chuThich.forEach((t, j) => (s += `<rect x="${150 + j * 150}" y="284" width="16" height="12" fill="${j ? CAM : XANH}"/><text x="${172 + j * 150}" y="295" font-size="15">${t}</text>`))
  return khung(chuThich ? 306 : 284, ten, s)
}
const duong = ({ ten, dv, max, buoc, nhan, so }) => {
  const T = 68, D = 250, b = 502 / nhan.length, P = so.map((v, i) => [46 + b * (i + 0.5), D - (v / max) * (D - T)])
  return khung(284, ten, tieuDe(ten) + truc(max, buoc, T, D, dv) + `<polyline points="${P.map((p) => p.map(f).join()).join(' ')}" fill="none" stroke="${XANH}" stroke-width="2.5"/>` + P.map(([x, y], i) => `<circle cx="${f(x)}" cy="${f(y)}" r="4.5" fill="${XANH}"/>` + chu(x, y - 11, vn(so[i]), 'font-weight="bold" font-size="15"') + chu(x, D + 20, nhan[i], 'font-size="15"')).join(''))
}
const quat = ({ ten, phan }) => {
  const M = [XANH, CAM, LUC, DO], R = 92, cx = 130, cy = 138; if (phan.reduce((a, p) => a + p[1], 0) !== 100) throw new Error(ten)
  let g = -Math.PI / 2, s = tieuDe(ten, 440); const d = (a, r) => [cx + r * Math.cos(a), cy + r * Math.sin(a)]
  phan.forEach(([n, p], i) => { const e = g + (p / 50) * Math.PI, A = d(g, R), B = d(e, R), G = d((g + e) / 2, R * 0.64); s += `<path d="M${cx} ${cy}L${f(A[0])} ${f(A[1])}A${R} ${R} 0 ${p > 50 ? 1 : 0} 1 ${f(B[0])} ${f(B[1])}Z" fill="${M[i]}" stroke="#fff" stroke-width="2"/>` + chu(G[0], G[1] + 5, p + '%', 'fill="#fff" font-weight="bold" font-size="15"') + `<rect x="262" y="${76 + i * 32}" width="18" height="18" fill="${M[i]}"/><text x="290" y="${91 + i * 32}">${n}</text>`; g = e })
  return khung(246, ten, s, 440)
}
// ---- mặt phẳng toạ độ: lưới ô vuông 30, x từ x0 đến x1, y từ y0 đến y1
const toaDo = ({ x0, x1, y0, y1, dt = [], diem = [], to = null, ten }) => {
  const o = 30, L = 14, X = (x) => L + (x - x0) * o, Y = (y) => L + (y1 - y) * o, w = X(x1) + L + 8, h = Y(y0) + L; let s = ''
  for (let x = x0; x <= x1; x++) s += `<line x1="${X(x)}" x2="${X(x)}" y1="${Y(y1)}" y2="${Y(y0)}" stroke="${LUOI}"/>`
  for (let y = y0; y <= y1; y++) s += `<line x1="${X(x0)}" x2="${X(x1)}" y1="${Y(y)}" y2="${Y(y)}" stroke="${LUOI}"/>`
  if (to) s += `<polygon points="${to.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="#cfe3f7" fill-opacity=".7"/>`
  const mui = (a, b, c) => `<polygon points="${a} ${b} ${c}" fill="${MUC}"/>`
  s += `<line x1="${X(x0)}" x2="${X(x1) + 4}" y1="${Y(0)}" y2="${Y(0)}" stroke="${MUC}" stroke-width="1.6"/><line x1="${X(0)}" x2="${X(0)}" y1="${Y(y0)}" y2="${Y(y1) - 4}" stroke="${MUC}" stroke-width="1.6"/>`
  s += mui(`${X(x1) + 12},${Y(0)}`, `${X(x1) + 2},${Y(0) - 4}`, `${X(x1) + 2},${Y(0) + 4}`) + mui(`${X(0)},${Y(y1) - 12}`, `${X(0) - 4},${Y(y1) - 2}`, `${X(0) + 4},${Y(y1) - 2}`)
  const ng = 'font-style="italic"', nen = 'paint-order="stroke" stroke="#fff" stroke-width="4"'
  s += chu(X(x1) + 4, Y(0) + 18, 'x', ng) + chu(X(0) - 13, Y(y1) + 4, 'y', ng) + chu(X(0) - 9, Y(0) + 16, 'O', ng)
  for (let x = x0 + 1; x < x1; x++) if (x) s += `<line x1="${X(x)}" x2="${X(x)}" y1="${Y(0) - 3}" y2="${Y(0) + 3}" stroke="${MUC}"/>` + chu(X(x), Y(0) + 17, String(x).replace('-', '−'), `font-size="13" ${nen}`)
  for (let y = y0 + 1; y < y1; y++) if (y) s += `<line x1="${X(0) - 3}" x2="${X(0) + 3}" y1="${Y(y)}" y2="${Y(y)}" stroke="${MUC}"/>` + `<text x="${X(0) - 6}" y="${Y(y) + 4}" text-anchor="end" font-size="13" ${nen}>${String(y).replace('-', '−')}</text>`
  dt.forEach(({ a, b, ten: t, cho, mau }) => { // cắt đường thẳng trong khung lưới
    const q = [[x0, a * x0 + b], [x1, a * x1 + b], [(y0 - b) / a, y0], [(y1 - b) / a, y1]].filter(([x, y]) => x >= x0 - 1e-9 && x <= x1 + 1e-9 && y >= y0 - 1e-9 && y <= y1 + 1e-9).sort((p, r) => p[0] - r[0]), p = q[0], r = q[q.length - 1]
    s += `<line x1="${f(X(p[0]))}" y1="${f(Y(p[1]))}" x2="${f(X(r[0]))}" y2="${f(Y(r[1]))}" stroke="${mau}" stroke-width="2.2"/>`
    if (t) s += chu(X(cho[0]), Y(cho[1]), t, `fill="${mau}" font-weight="bold" font-size="15" ${nen}`)
  })
  diem.forEach(([x, y, t, dx, dy]) => { s += `<circle cx="${X(x)}" cy="${Y(y)}" r="4" fill="${DO}"/>` + (t ? chu(X(x) + dx, Y(y) + dy, t, `font-style="italic" fill="${DO}" font-weight="bold" ${nen}`) : '') })
  return khung(h, ten, s, w, Math.min(400, w * 1.15))
}
// ---- vòng quay chia n phần, số 1 ở trên, đánh theo chiều kim đồng hồ; mũi tên gắn ở tâm
const quay = (n) => {
  const R = 96, c = 110, M = ['#e8f1f8', '#fbe9d6'], d = (a, r) => [c + r * Math.cos(a), c + r * Math.sin(a)]; let s = ''
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + ((i - 0.5) * 2 * Math.PI) / n, b = a + (2 * Math.PI) / n, A = d(a, R), B = d(b, R), G = d((a + b) / 2, R * 0.8); s += `<path d="M${c} ${c}L${f(A[0])} ${f(A[1])}A${R} ${R} 0 0 1 ${f(B[0])} ${f(B[1])}Z" fill="${M[i % 2]}" stroke="${XANH}" stroke-width="1.4"/>` + chu(G[0], G[1] + 6, i + 1, 'font-weight="bold" font-size="17"') }
  const g = -Math.PI / 2 + (2 * Math.PI) / n, p = d(g, R * 0.62), q = [c - 0.16 * (p[0] - c), c - 0.16 * (p[1] - c)], u = [(p[0] - c) / (R * 0.62), (p[1] - c) / (R * 0.62)], k = [p[0] - u[0] * 13, p[1] - u[1] * 13]
  s += `<line x1="${f(q[0])}" y1="${f(q[1])}" x2="${f(k[0])}" y2="${f(k[1])}" stroke="${DO}" stroke-width="4"/><polygon points="${f(p[0])},${f(p[1])} ${f(k[0] - u[1] * 7)},${f(k[1] + u[0] * 7)} ${f(k[0] + u[1] * 7)},${f(k[1] - u[0] * 7)}" fill="${DO}"/><circle cx="${c}" cy="${c}" r="7" fill="${DO}"/>`
  return khung(220, `Đĩa tròn chia ${n} phần`, s, 220, 190)
}
const batGiac = () => { const c = 110, P = Array.from({ length: 8 }, (_, i) => [c + 86 * Math.cos(Math.PI / 8 + (i * Math.PI) / 4), c + 86 * Math.sin(Math.PI / 8 + (i * Math.PI) / 4)]); return khung(220, 'Tám người chơi đứng ở 8 đỉnh bát giác đều', `<polygon points="${P.map((p) => p.map(f).join()).join(' ')}" fill="#eef4f9" stroke="${XANH}" stroke-width="2"/>` + P.map((p) => `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="8" fill="${CAM}"/>`).join(''), 220, 170) }
const can = () => {
  const hop = (x, y, r, c, s, m) => `<polygon points="${x},${y} ${x + s},${y - s} ${x + r + s},${y - s} ${x + r},${y}" fill="${m[1]}" stroke="${MUC}"/><polygon points="${x + r},${y} ${x + r + s},${y - s} ${x + r + s},${y + c - s} ${x + r},${y + c}" fill="${m[2]}" stroke="${MUC}"/><rect x="${x}" y="${y}" width="${r}" height="${c}" fill="${m[0]}" stroke="${MUC}"/>`
  let s = hop(46, 58, 92, 66, 16, ['#8fb7d6', '#b9d3e7', '#6f9fc4']) + chu(92, 98, '90 g', 'font-weight="bold"') + hop(322, 84, 58, 40, 12, ['#f6d9b5', '#fbe9d6', '#eabf8c']) + chu(351, 110, '30 g', 'font-weight="bold"')
  for (let i = 0; i < 6; i++) s += `<circle cx="${405 + (i % 3) * 20}" cy="${i < 3 ? 94 : 114}" r="9" fill="${DO}"/>`
  s += `<rect x="30" y="124" width="140" height="7" rx="3" fill="${MUC}"/><rect x="310" y="124" width="150" height="7" rx="3" fill="${MUC}"/><path d="M100 131V150L240 162L385 150V131" fill="none" stroke="${MUC}" stroke-width="6"/><polygon points="240,150 205,206 275,206" fill="${MUC}"/><rect x="180" y="204" width="120" height="8" rx="3" fill="${MUC}"/>`
  return khung(222, 'Cân thăng bằng', s, 490, 430)
}
// ---- hình chóp: nét khuất vẽ đứt
const tg = (p, q, t = 0.5) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
const dv = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l, (q[1] - p[1]) / l] }
const XUNG = '#2c6fbb'
const boc = (h, kh, tam, w, ten) => `<div style="max-width:${w}px;margin:6px auto">${h.svg(kh, w, tam).replace('<svg ', `<svg role="img" aria-label="${ten}" style="display:block;width:100%;height:auto;background:#fff;border-radius:8px" `)}</div>`
// chữ số đo đứng cạnh một đoạn, tránh đường như tên điểm
const do3 = (h, p, t, huong) => h.ten(p, t, { mau: DO, huong, nghieng: false })
const chop3 = ({ rong = 210, duongCao = true, M = false, H = false, I = false, do: so = {}, ten = 'Hình chóp tam giác đều S.ABC' }) => {
  const h = boHinh({ co: 16 }), A = [20, 190], B = [86, 254], C = [262, 200], O = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], S = [O[0], 24], Mb = tg(B, C), Hb = tg(A, B), k = { dut: true, day: 1.4 }
  h.doan(A, C, k); h.doan(S, A).doan(S, B).doan(S, C).doan(A, B).doan(B, C)
  if (duongCao) { h.doan(S, O, { ...k, mau: XUNG }); h.vuong(O, [0, -1], dv(O, A), 8) }
  if (M || I) { if (M) { h.doan(A, Mb, k); h.vuong(Mb, dv(Mb, S), dv(Mb, C), 8) } h.doan(S, Mb, { mau: XUNG }) } if (I) { h.doan(A, Mb, k); h.doan(C, Hb, k) }
  if (H) { h.doan(S, Hb, { mau: XUNG }) } if (so.SMab) { h.doan(S, Hb, { mau: XUNG }); h.vuong(Hb, dv(Hb, S), dv(Hb, B), 8) }
  h.diem(S, 'S', { huong: 90 }).diem(A, 'A', { huong: 180 }).diem(B, 'B', { huong: 270 }).diem(C, 'C', { huong: 0 })
  if (duongCao) h.diem(O, 'O', { huong: 300 }); if (M) h.diem(Mb, 'M', { huong: 290 }); if (I) h.diem(Mb, 'I', { huong: 290 }); if (H) h.diem(Hb, 'H', { huong: 225 }); if (so.SMab) h.diem(Hb, 'M', { huong: 225 })
  if (so.BC) do3(h, tg(B, C, 0.6), so.BC, 280); if (so.SO) do3(h, tg(S, O, 0.42), so.SO, 0); if (so.AB) do3(h, tg(A, B, 0.45), so.AB, 225)
  return boc(h, [0, 0, 290, 282], O, rong, ten)
}
const chop4 = ({ rong = 222, M = false, cheo = true, do: so = {}, ten = 'Hình chóp tứ giác đều S.ABCD', cao = 160 }) => {
  const h = boHinh({ co: 16 }), A = [88, 40 + cao - 6], D = [282, 40 + cao - 6], B = [22, 40 + cao + 62], C = [216, 40 + cao + 62], O = tg(A, C), S = [O[0], 24], Mb = tg(B, C), k = { dut: true, day: 1.4 }
  h.doan(A, B, k).doan(A, D, k).doan(S, A, k); h.doan(S, B).doan(S, C).doan(S, D).doan(B, C).doan(C, D)
  if (cheo) h.doan(A, C, k).doan(B, D, k); h.doan(S, O, { ...k, mau: XUNG }); h.vuong(O, [0, -1], dv(O, C), 8)
  if (M) { h.doan(S, Mb, { mau: XUNG }).doan(O, Mb, k); h.vuong(Mb, dv(Mb, S), [1, 0], 8) }
  h.diem(S, 'S', { huong: 90 }).diem(A, 'A', { huong: 170 }).diem(B, 'B', { huong: 225 }).diem(C, 'C', { huong: 290 }).diem(D, 'D', { huong: 0 }).diem(O, 'O', { huong: 10 }); if (M) h.diem(Mb, 'M', { huong: 270 })
  if (so.SO) do3(h, tg(S, O, 0.5), so.SO, 0); if (so.SM) do3(h, tg(S, Mb, 0.62), so.SM, 180); if (so.BC) do3(h, tg(B, C, M ? 0.76 : 0.5), so.BC, 270); if (so.CD) do3(h, tg(C, D), so.CD, 315); if (so.SB) do3(h, tg(S, B, 0.55), so.SB, 160); if (so.SA) do3(h, tg(S, A, 0.62), so.SA, 170); if (so.SD) do3(h, tg(S, D, 0.5), so.SD, 20)
  return boc(h, [0, 0, 310, cao + 128], O, rong, ten)
}
const hopGo = () => {
  const h = boHinh({ co: 16 }), A = [84, 150], D = [250, 150], B = [30, 196], C = [196, 196], x = (p) => [p[0], p[1] + 84], O = tg(A, C), S = [O[0], 26], k = { dut: true, day: 1.4 }
  h.doan(A, B, k).doan(A, D, k).doan(S, A, k).doan(A, x(A), k).doan(x(A), x(B), k).doan(x(A), x(D), k).doan(S, O, { ...k, mau: XUNG })
  h.doan(S, B).doan(S, C).doan(S, D).doan(B, C).doan(C, D).doan(B, x(B)).doan(C, x(C)).doan(D, x(D)).doan(x(B), x(C)).doan(x(C), x(D))
  do3(h, tg(S, O, 0.6), '8 cm', 0); do3(h, tg(D, x(D)), '5 cm', 0); do3(h, tg(x(B), x(C)), '7,5 cm', 270); do3(h, tg(x(C), x(D)), '7,5 cm', 315)
  return boc(h, [0, 0, 310, 310], O, 215, 'Hộp gỗ gồm hình hộp chữ nhật và hình chóp tứ giác đều')
}
const THU = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'CN']
export const SO_LIEU = { 'tu-hoc': [162, 135, 170, 150, 180, 175, 190], 'so-ve': [123, 105, 151, 129, 166, 187, 175], 'nguoi-gia': [6.9, 7.2, 8.1, 8.7, 9.4, 9.9], 'cua-hang': [[400, 594, 285], [502, 628, 306]], than: [35.5, 38, 42.9, 47.5], qua: [20, 30, 35, 15], 'qua-cot': [60, 90, 105, 45], 'chieu-cao': [138, 143, 149, 157, 163, 170] }
const L = SO_LIEU
export const HINH = {
  can: can(), 'quay-8': quay(8), 'quay-12': quay(12), 'bat-giac': batGiac(),
  'toa-do': toaDo({ ten: 'Hình 1', x0: -5, x1: 5, y0: -4, y1: 5, diem: [[-3, 4, 'A', -13, -5], [-2, -2, 'B', -13, 14], [1, -3, 'C', 14, 12], [3, 0, 'D', 10, -9]] }),
  'dt-3563': toaDo({ ten: 'Đồ thị y = 2x + 4', x0: -4, x1: 3, y0: -2, y1: 6, dt: [{ a: 2, b: 4, mau: XANH, ten: 'y = 2x + 4', cho: [-2.2, 4.9] }], diem: [[0, 4, 'A', 14, 8], [-2, 0, 'B', -13, -6]] }),
  'dt-3538': toaDo({ ten: 'Đồ thị hai đường thẳng', x0: -3, x1: 6, y0: -2, y1: 6, dt: [{ a: 2, b: 3, mau: XANH, ten: '(d₁)', cho: [1.95, 5.35] }, { a: -1, b: 4, mau: CAM, ten: '(d₂)', cho: [4.1, -1.4] }], diem: [[0, 3, '', 0, 0], [-1, 1, '', 0, 0], [0, 4, '', 0, 0], [4, 0, '', 0, 0]] }),
  'dt-4505': toaDo({ ten: 'Đồ thị hai đường thẳng', x0: -5, x1: 4, y0: -2, y1: 5, to: [[1, 0], [-3, 0], [-1, 2]], dt: [{ a: -1, b: 1, mau: XANH, ten: '(d₁)', cho: [-3.35, 3.4] }, { a: 1, b: 3, mau: CAM, ten: '(d₂)', cho: [1.8, 3.9] }], diem: [[1, 0, 'A', 11, -9], [-3, 0, 'B', -11, -9], [-1, 2, 'C', 0, -11]] }),
  'chop-3': chop3({ M: true, rong: 250 }), 'chop-3807': chop3({ H: true, I: true }), 'chop-3808': chop3({ duongCao: false, do: { SMab: ' ', BC: '11 cm' }, ten: 'Hình chóp S.ABC, SM = 7 cm, BC = 11 cm' }), 'chop-521': chop3({ M: true, do: { AB: '12 cm' } }),
  'chop-4': chop4({ M: true, rong: 265 }), 'chop-25716': chop4({ do: { SO: '12 cm', CD: '6,5 cm' } }), 'chop-4p': chop4({ M: true, rong: 240 }), 'chop-25206': chop4({ M: true, cheo: false, do: { CD: '10 cm' } }), 'chop-3200': chop4({ do: { CD: '5√2 cm' } }), 'chop-3140': chop4({ M: true, cheo: false, cao: 130, do: { CD: '6 cm' } }), 'chop-3207': chop4({ M: true, cheo: false, cao: 120, do: { SB: '10 m', CD: '12 m' } }), 'hop-go': hopGo(),
  'tu-hoc': cot({ ten: 'Thời gian tự học tại nhà của bạn Tú', dv: 'Phút', max: 200, buoc: 50, nhan: THU, day: [L['tu-hoc']] }),
  'so-ve': duong({ ten: 'Số vé bán được trong tuần từ 13/2 đến 19/2', dv: 'Số vé', max: 200, buoc: 50, nhan: THU, so: L['so-ve'] }),
  'nguoi-gia': duong({ ten: 'Tỉ lệ người già (từ 60 tuổi trở lên) ở Việt Nam', dv: 'Tỉ lệ (%)', max: 12, buoc: 2, nhan: [1979, 1989, 1999, 2009, 2010, 2011], so: L['nguoi-gia'] }),
  'cua-hang': cot({ ten: 'Số sản phẩm bán được trong hai tháng đầu', dv: 'Số sản phẩm', max: 700, buoc: 100, nhan: ['An Bình', 'Hưng Thịnh', 'Thành Phát'], day: L['cua-hang'], chuThich: ['Tháng thứ nhất', 'Tháng thứ hai'] }),
  than: cot({ ten: 'Sản lượng sản xuất than ở tỉnh Quảng Ninh', dv: 'Triệu tấn', max: 50, buoc: 10, nhan: [2017, 2018, 2019, 2020], day: [L.than] }),
  qua: quat({ ten: 'Tỉ lệ mỗi loại quả bán được', phan: [['Lê', 20], ['Cam', 30], ['Ổi', 35], ['Táo', 15]] }),
  'qua-cot': cot({ ten: 'Khối lượng mỗi loại quả bán được', dv: 'Khối lượng (kg)', max: 120, buoc: 20, nhan: ['Lê', 'Cam', 'Ổi', 'Táo'], day: [L['qua-cot']] }),
  'chieu-cao': cot({ ten: 'Chiều cao của bạn nam từ 10 đến 15 tuổi', dv: 'Chiều cao (cm)', max: 180, buoc: 30, nhan: [10, 11, 12, 13, 14, 15].map((t) => t + ' tuổi'), day: [L['chieu-cao']] }),
}
// Sách bài tập (k8-hk2-sach-bai-tap/sua.mjs) vẽ bằng cùng các hàm này.
export { cot, duong, quat, toaDo, quay, chop3, chop4, khung, chu, tieuDe, truc }
