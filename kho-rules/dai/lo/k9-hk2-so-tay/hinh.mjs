// Đồ thị của sổ tay Đại 9 HK2, vẽ bằng code: parabol y = ax² và đường thẳng y = mx + n trên lưới đơn vị thật.
import { HINH_TT } from './hinh-thuc-te.mjs'
const so = (x) => (Number.isInteger(x) ? String(x) : null), am = (t) => String(t).replace('-', '−')
/** x, y = [từ, đến]; a = hệ số parabol; d = [m, n]; diem = [{ t, x, y, dx, dy }]; to = đa giác tô; do = các đoạn nét đứt [[x1,y1,x2,y2]] */
export function doThi({ x: [x0, x1], y: [y0, y1], a, d, diem = [], to, doan = [], dut = [], vachX, vachY, nhanP, nhanD, u = 30, uy = u, w = 40 }) {
  const L = 22, W = (x1 - x0) * u + 2 * L, H = (y1 - y0) * uy + 2 * L, X = (x) => +(L + (x - x0) * u).toFixed(1), Y = (y) => +(L + (y1 - y) * uy).toFixed(1)
  const co = 15 * Math.max(1, W / 270), chu = (x, y, t, o = {}) => `<text x="${(X(x) + (o.dx ?? 0)).toFixed(1)}" y="${(Y(y) + (o.dy ?? 0)).toFixed(1)}" font-size="${(o.co ?? co).toFixed(1)}" text-anchor="${o.neo ?? 'middle'}" ${o.dam ? 'font-weight="bold"' : ''} ${o.nghieng === false ? '' : 'font-style="italic"'} fill="${o.mau ?? '#1b2430'}" stroke="#fff" stroke-width="3.5" paint-order="stroke">${am(t)}</text>`
  const doanS = ([p, q, r, s], k) => `<line x1="${X(p)}" y1="${Y(q)}" x2="${X(r)}" y2="${Y(s)}" ${k}/>`, o = []
  for (let i = Math.ceil(x0); i <= x1; i++) o.push(doanS([i, y0, i, y1], 'stroke="#e4e9ef" stroke-width="1"')); for (let i = Math.ceil(y0); i <= y1; i++) o.push(doanS([x0, i, x1, i], 'stroke="#e4e9ef" stroke-width="1"'))
  if (to) o.push(`<polygon points="${to.map(([p, q]) => X(p) + ',' + Y(q)).join(' ')}" fill="#f7d9d4" stroke="#c0392b" stroke-width="1.6"/>`)
  o.push(`<g stroke="#1b2430" stroke-width="1.4" fill="#1b2430"><line x1="${X(x0) - 8}" y1="${Y(0)}" x2="${X(x1) + 10}" y2="${Y(0)}"/><path d="M${X(x1) + 17} ${Y(0)}l-9 -4v8z" stroke="none"/><line x1="${X(0)}" y1="${Y(y0) + 8}" x2="${X(0)}" y2="${Y(y1) - 10}"/><path d="M${X(0)} ${Y(y1) - 17}l-4 9h8z" stroke="none"/></g>`)
  if (a) { const hi = Math.min(Math.sqrt((a > 0 ? y1 + 0.45 : y0 - 0.45) / a), 99), tu = Math.max(-hi, x0 - 0.3), den = Math.min(hi, x1 + 0.3), n = 60; o.push(`<path d="M${Array.from({ length: n + 1 }, (_, i) => { const x = tu + (den - tu) * i / n; return X(x) + ' ' + Y(a * x * x) }).join('L')}" fill="none" stroke="#1f5fa8" stroke-width="2.4"/>`) }
  if (d) { const [m, b] = d, cat = [x0 - 0.3, x1 + 0.3].map((x) => [x, m * x + b]).map(([x, y]) => { const yy = Math.max(y0 - 0.45, Math.min(y1 + 0.45, y)); return m ? [(yy - b) / m, yy] : [x, y] }); o.push(doanS([...cat[0], ...cat[1]], 'stroke="#2f7d5b" stroke-width="2.2"')) }
  for (const s of dut) o.push(doanS(s, 'stroke="#5b6775" stroke-width="1.3" stroke-dasharray="5 4"')); for (const s of doan) o.push(doanS(s, 'stroke="#c0392b" stroke-width="2"'))
  for (const i of vachX ?? []) o.push(chu(i, 0, so(i) ?? i, { dy: co * 1.02, co: co * 0.82, nghieng: false })); for (const i of vachY ?? []) o.push(chu(0, i, so(i) ?? i, { dx: -6, dy: co * 0.3, neo: 'end', co: co * 0.82, nghieng: false }))
  for (const p of diem) o.push(`<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3.6" fill="#c0392b"/>`, p.t ? chu(p.x, p.y, p.t, { dx: p.dx ?? 10, dy: p.dy ?? -8, dam: true }) : '')
  o.push(chu(0, 0, 'O', { dx: -9, dy: co * 1.02 }), chu(x1, 0, 'x', { dx: 14, dy: co * 1.02 }), chu(0, y1, 'y', { dx: -13, dy: -8 }))
  if (nhanP) o.push(chu(nhanP[0], nhanP[1], nhanP[2] ?? '(P)', { mau: '#1f5fa8' })); if (nhanD) o.push(chu(nhanD[0], nhanD[1], nhanD[2] ?? '(d)', { mau: '#2f7d5b' }))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" data-w="${w}" data-tl="${(H / W).toFixed(4)}" font-family="Times New Roman,serif">${o.join('')}</svg>`
}
export const HINH = {
  h2450: doThi({ x: [-3, 4], y: [-1, 9], a: 1, d: [4, -3], vachX: [-2, -1, 1, 2, 3], vachY: [1, 4, 9], diem: [{ x: -2, y: 4 }, { x: -1, y: 1 }, { x: 0, y: 0 }, { x: 1, y: 1 }, { x: 2, y: 4 }, { x: 3, y: 9 }], dut: [[-2, 0, -2, 4], [-2, 4, 2, 4], [2, 0, 2, 4], [-1, 0, -1, 1], [-1, 1, 1, 1], [1, 0, 1, 1], [3, 0, 3, 9], [0, 9, 3, 9]], nhanP: [-2.2, 7], nhanD: [3.3, 7], w: 36 }),
  h3678: doThi({ x: [-3, 3], y: [-1, 4], a: 0.5, d: [0, 2], vachX: [-2, 2], to: [[0, 0], [-2, 2], [2, 2]], diem: [{ t: 'A', x: -2, y: 2, dx: -8, dy: -9 }, { t: 'B', x: 2, y: 2, dx: 9, dy: -9 }, { t: 'C', x: 0, y: 2, dx: 11, dy: -8 }], dut: [[-2, 0, -2, 2], [2, 0, 2, 2]], nhanP: [-2.2, 3.6], nhanD: [2.85, 1.5], w: 38 }),
  'h15-5': doThi({ x: [-4, 3], y: [-1, 7], a: 3, d: [1, 4], vachX: [-4, -1, 1], to: [[0, 0], [-1, 3], [4 / 3, 16 / 3]], doan: [[0, 0, 0, 4]], diem: [{ t: 'A', x: -1, y: 3, dx: -13, dy: 4 }, { t: 'B', x: 4 / 3, y: 16 / 3, dx: 13, dy: 8 }, { t: 'C', x: 0, y: 4, dx: -9, dy: -8 }], dut: [[-1, 0, -1, 3]], nhanP: [-2, 6.3], nhanD: [-2.9, 1.9], w: 40 }),
  'h15-4': doThi({ x: [-4, 3], y: [-1, 10], a: 1, d: [-2, 3], vachX: [], vachY: [1, 3, 9], to: [[1, 0], [1, 1], [-3, 9], [-3, 0]], diem: [{ t: 'A', x: 1, y: 1, dx: 13, dy: 0 }, { t: 'B', x: -3, y: 9, dx: -12, dy: 4 }, { t: 'M', x: 1, y: 0, dx: 6, dy: 19 }, { t: 'N', x: -3, y: 0, dx: 0, dy: 19 }], nhanP: [1.9, 7.5, 'y = x²'], nhanD: [-1.3, 8.3, 'y = -2x + 3'], w: 38 }),
  cong: doThi({ x: [-6, 6], y: [-9, 0], a: -0.25, vachX: [], vachY: [-9], to: null, diem: [{ t: 'A', x: 6, y: -9, dx: 13, dy: 4 }, { t: 'B', x: -6, y: -9, dx: -13, dy: 4 }], dut: [[-6, -9, 6, -9], [6, 0, 6, -9], [-6, 0, -6, -9]], u: 22, w: 38 }),
  h2525: doThi({ x: [-3, 3], y: [-1, 5], a: 0.5, vachX: [-2, -1, 1, 2], vachY: [2], diem: [{ x: -2, y: 2 }, { x: -1, y: 0.5 }, { x: 0, y: 0 }, { x: 1, y: 0.5 }, { x: 2, y: 2 }], dut: [[-2, 0, -2, 2], [-2, 2, 2, 2], [2, 0, 2, 2]], w: 36 }),
  h3782: doThi({ x: [-3, 3], y: [-5, 1], a: -0.5, vachX: [], vachY: [-2], diem: [{ x: -2, y: -2 }, { x: -1, y: -0.5 }, { x: 0, y: 0 }, { x: 1, y: -0.5 }, { x: 2, y: -2 }], dut: [[-2, 0, -2, -2], [-2, -2, 2, -2], [2, 0, 2, -2]], w: 36 }),
  ...HINH_TT,
}
