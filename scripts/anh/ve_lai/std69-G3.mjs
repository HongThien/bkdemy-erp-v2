// Vẽ lại hình — gói std69 G3-hinh-k6k7 (Hình học K6–K7).
//   node scripts/anh/ve_lai/std69-G3.mjs [<thu_muc_ra>]
import { P, seg, tick, angleMark, rightAngle, ray, rot, lerp, dot, label, num, bien, angleText, angleBien, labelOut, poly, fill, goc, dist, hinh, xuatTat } from '../ve_hinh_lib.mjs'

const RA = process.argv[2] || 'C:/Users/WBPC/bk-kho-lam-viec/ve-lai-std69/G3-hinh-k6k7/moi'
const KHUNG = (w, h) => [P(0, 0), P(w, h)]
const OPT = { pad: 0, padDuoi: 0 }
const cap = (p, t, size = 26) => num(p, `<tspan font-weight="bold">${t}</tspan>`, 0, 0, size)

// ───────── HHC002908 — bốn hình A–D, tia Ot trong góc xOy (xOy = 120° ở cả bốn hình) ─────────
{
  const body = []
  const ca = [['A', 50, 70], ['B', 70, 50], ['C', 60, 60], ['D', 65, 55]]   // [nhãn, yOt, tOx]
  ca.forEach(([ten, yOt, tOx], i) => {
    const ox = (i % 2) * 260, oy = Math.floor(i / 2) * 200
    const O = P(ox + 90, oy + 150)
    const x = ray(O, 0, 140), t = ray(O, tOx, 135), y = ray(O, tOx + yOt, 135)
    console.assert(Math.abs(goc(O, t, y) - yOt) < 1e-6 && Math.abs(goc(O, x, t) - tOx) < 1e-6)
    body.push(seg(O, x), seg(O, t), seg(O, y), dot(O),
      angleMark(O, t, y, 30), angleMark(O, x, t, 42),
      angleText(O, t, y, `${yOt}°`, 82, 20), angleText(O, x, t, `${tOx}°`, 92, 20),
      label(O, 'O', 0, 28), labelOut(x, 'x', O, 16), labelOut(t, 't', O, 18), labelOut(y, 'y', O, 18),
      cap(P(ox + 18, oy + 182), `${ten}.`))
  })
  hinh('HHC002908', KHUNG(520, 400), body, OPT)
}

// ───────── HHC002909 — d có phải trung trực của AB? Bốn phương án A–D ─────────
{
  const body = []
  const ca = [
    ['A', { t: 0.3, nghieng: 65, vuong: false, bang: false }],
    ['B', { t: 0.5, nghieng: 90, vuong: true, bang: true }],
    ['C', { t: 0.5, nghieng: 55, vuong: false, bang: true }],
    ['D', { t: 0.85, nghieng: 90, vuong: true, bang: false }],
  ]
  ca.forEach(([ten, c], i) => {
    const ox = (i % 2) * 260, oy = Math.floor(i / 2) * 200
    const A = P(ox + 30, oy + 125), B = P(ox + 230, oy + 125)
    const M = lerp(A, B, c.t)
    const duoi = ray(M, c.nghieng + 180, 38), tren = ray(M, c.nghieng, 90)
    body.push(seg(A, B), seg(duoi, tren), dot(A), dot(B), dot(M),
      label(A, 'A', 0, 30), label(B, 'B', 0, 30), label(tren, 'd', c.nghieng === 90 ? 16 : 20, c.nghieng === 90 ? 6 : 6))
    if (c.bang) body.push(tick(A, M, 1, 0.5), tick(M, B, 1, 0.5))
    if (c.vuong) body.push(rightAngle(M, B, tren, 14))
    body.push(cap(P(ox + 130, oy + 185), `${ten}.`))
  })
  hinh('HHC002909', KHUNG(520, 400), body, OPT)
}

// ───────── HHC002955 — Hình 1 (tam giác vuông, C = 30°), Hình 2 (G, E, F thẳng hàng, GED = 140°) ─────────
{
  const body = []
  // Hình 1
  {
    const A = P(40, 215), C = ray(A, 0, 190), B = ray(A, 90, 190 * Math.tan(Math.PI / 6))
    console.assert(Math.abs(goc(C, A, B) - 30) < 1e-6)
    body.push(seg(A, B), seg(A, C), seg(B, C), dot(A), dot(B), dot(C), rightAngle(A, B, C, 14),
      angleMark(C, A, B, 46), angleText(C, A, B, '30°', 80, 20),
      label(A, 'A', -16, 22), label(B, 'B', 0, -14), label(C, 'C', 18, 8),
      num(P(135, 30), '<tspan font-style="italic" font-weight="bold">Hình 1:</tspan> Tính số đo góc B', 0, 0, 20))
  }
  // Hình 2: E giữa G, F; GED = 140° ⇒ DEF = 40°; EDF = DFE = x = 70° (DE = EF)
  {
    const E = P(350, 215), G = P(E.x - 62, E.y), F = P(E.x + 150, E.y), D = ray(E, 40, 150)
    console.assert(Math.abs(goc(E, G, D) - 140) < 1e-6 && Math.abs(goc(D, E, F) - goc(F, E, D)) < 1e-6)
    body.push(seg(G, F), seg(E, D), seg(D, F), dot(G), dot(E), dot(F), dot(D),
      angleMark(E, G, D, 32), angleText(E, G, D, '140°', 58, 20),
      angleBien(D, E, F, 'x', 40, 22), angleBien(F, E, D, 'x', 40, 22),
      label(G, 'G', 0, 28), label(E, 'E', 0, 28), label(F, 'F', 8, 28), label(D, 'D', 4, -14),
      num(P(395, 30), '<tspan font-style="italic" font-weight="bold">Hình 2:</tspan> Tính số đo góc x', 0, 0, 20))
  }
  body.push(`<line x1="270" y1="8" x2="270" y2="262" stroke="#999" stroke-width="1"/>`)
  hinh('HHC002955', KHUNG(540, 270), body, OPT)
}

// ───────── HHC022205 — hai tam giác bằng nhau: AB=DE (1 gạch), BC=EF (2 gạch), CA=FD (3 gạch) ─────────
{
  const body = []
  const dung = (ox, [na, nb, nc]) => {
    const k = 0.85, B = P(ox, 190), C = P(ox + 240 * k, 190), A = P(ox + 53 * k, 190 - 127.5 * k)
    const tam = P((A.x + B.x + C.x) / 3, (A.y + B.y + C.y) / 3)
    body.push(seg(A, B), seg(B, C), seg(C, A), tick(A, B, 1), tick(B, C, 2), tick(C, A, 3),
      labelOut(A, na, tam, 28), label(B, nb, -14, 32), label(C, nc, 14, 32))
  }
  dung(48, ['A', 'B', 'C'])
  dung(322, ['D', 'E', 'F'])
  hinh('HHC022205', KHUNG(560, 250), body, OPT)
}

// ───────── HHC022137 — bốn hình: chữ S · bông tuyết · hình thang cân · tam giác ─────────
{
  const body = []
  const o = (i) => P((i % 2) * 260 + 130, Math.floor(i / 2) * 200 + 82)
  const nhan = (i, t) => num(P((i % 2) * 260 + 130, Math.floor(i / 2) * 200 + 185), t, 0, 0, 22)
  // (1) chữ S — đối xứng tâm
  {
    const c = o(0), r = 30, s = 12 // r: bán kính hai nửa vòng
    const a = (deg) => [r * Math.cos(deg * Math.PI / 180), -r * Math.sin(deg * Math.PI / 180)]
    const [x1, y1] = a(40), cx = c.x, cy = c.y
    // nửa vòng trên tâm (0,-r), nửa vòng dưới tâm (0,r); điểm đầu/cuối đối xứng qua tâm
    const sx = cx + x1, sy = cy - r + y1
    const ex = cx - x1, ey = cy + r - y1
    body.push(`<path d="M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${r} ${r} 0 1 0 ${cx} ${cy} A ${r} ${r} 0 1 1 ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="#444" stroke-width="22" stroke-linecap="round"/>`)
  }
  // (2) bông tuyết sáu nhánh
  {
    const c = o(1), L = 80, ps = []
    for (let k = 0; k < 6; k++) {
      const dir = k * 60, tip = ray(c, dir, L)
      body.push(seg(c, tip))
      for (const [d, l] of [[0.38, 0.3], [0.68, 0.24]]) {
        const base = ray(c, dir, L * d)
        body.push(seg(base, ray(base, dir + 50, L * l)), seg(base, ray(base, dir - 50, L * l)))
      }
    }
  }
  // (3) hình thang cân
  {
    const c = o(2), dd = 75, hh = 50
    const pts = [P(c.x - 45, c.y - hh), P(c.x + 45, c.y - hh), P(c.x + dd, c.y + hh), P(c.x - dd, c.y + hh)]
    body.push(fill(pts, '#dedede'), poly(pts))
  }
  // (4) tam giác (cân)
  {
    const c = o(3)
    const pts = [P(c.x, c.y - 55), P(c.x + 70, c.y + 50), P(c.x - 70, c.y + 50)]
    body.push(fill(pts, '#dedede'), poly(pts))
  }
  for (let i = 0; i < 4; i++) body.push(nhan(i, `Hình (${i + 1})`))
  hinh('HHC022137', KHUNG(520, 400), body, OPT)
}

// ───────── HHC022165 — mảnh vườn 12 m × 8 m, hai lối đi rộng 1 m (30 px = 1 m) ─────────
{
  const u = 30, X0 = 70, Y0 = 55
  const R = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`
  const rectF = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#hach)" stroke="none"/>`
  const vx = X0 + 2 * u, hy = Y0 + 5 * u
  const body = [
    `<defs><pattern id="hach" patternUnits="userSpaceOnUse" width="9" height="9" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="9" stroke="#222" stroke-width="1.6"/></pattern></defs>`,
    rectF(vx, Y0, u, 8 * u), rectF(X0, hy, 12 * u, u),
    R(X0, Y0, 12 * u, 8 * u), R(vx, Y0, u, 8 * u), R(X0, hy, 12 * u, u),
    num(P(vx + u / 2, Y0 - 14), '1 m', 0, 0, 24),
    num(P(X0 - 36, hy + u / 2 + 8), '1 m', 0, 0, 24),
    num(P(X0 + 12 * u + 40, Y0 + 4 * u + 8), '8 m', 0, 0, 24),
    num(P(X0 + 6 * u, Y0 + 8 * u + 34), '12 m', 0, 0, 24),
  ]
  hinh('HHC022165', KHUNG(X0 + 12 * u + 80, Y0 + 8 * u + 52), body, OPT)
}

await xuatTat(RA)
