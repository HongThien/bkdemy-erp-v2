// ve_moi/HH00170-G02.mjs — 6 hình đề bài HH00170 "Phương pháp cùng đường" + HH00172 "Dùng tiên đề Euclide"
//   (HHB001549, 1550, 1551, 1552, 1555, 1556), kho Hình–Học K7.
//   node scripts/anh/ve_moi/HH00170-G02.mjs "C:/Users/WBPC/bk-kho-lam-viec/ve-moi-hinh/HH00170-172-1612/G02-HH00170/moi"
import { mkdirSync, writeFileSync } from 'node:fs'
import { luu } from '../ve_hinh_lib.mjs'
import { boHinh, kiemSvg } from '../nhan_khong_de.mjs'

const dir = process.argv[2]
if (!dir) { console.error('Dùng: node scripts/anh/ve_moi/HH00170-G02.mjs <thu_muc_ra>'); process.exit(2) }
mkdirSync(dir, { recursive: true })

let nKiem = 0
const ok = (t, c) => { nKiem++; console.log(c ? '✔' : '✗', t); if (!c) process.exit(1) }
const eq = (a, b, e = 1e-6) => Math.abs(a - b) < e
const MAU = '#222'
const CO = 22

const S = (x, y) => [x, -y]
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]]
const add = (a, b) => [a[0] + b[0], a[1] + b[1]]
const mul = (v, k) => [v[0] * k, v[1] * k]
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
const unit = (v) => { const l = Math.hypot(v[0], v[1]); return [v[0] / l, v[1] / l] }
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const mid = (a, b) => lerp(a, b, 0.5)
const dot2 = (a, b) => a[0] * b[0] + a[1] * b[1]
const cross2 = (a, b) => a[0] * b[1] - a[1] * b[0]
const foot = (p, a, b) => { const d = sub(b, a); return lerp(a, b, dot2(sub(p, a), d) / dot2(d, d)) }
const inter = (a, b, c, d) => {
  const r = sub(b, a), s = sub(d, c), t = cross2(sub(c, a), s) / cross2(r, s)
  return add(a, mul(r, t))
}
const goc = (v, p, q) => { const u = unit(sub(p, v)), w = unit(sub(q, v)); return Math.acos(Math.max(-1, Math.min(1, dot2(u, w)))) * 180 / Math.PI }
const thang = (a, b, c) => Math.abs(cross2(sub(b, a), sub(c, a))) < 1e-6 * (1 + dist(a, b) * dist(a, c))
const vg = (a, b, c, d, e = 0.1) => Math.abs(dot2(sub(b, a), sub(d, c))) < e   // (b−a) ⟂ (d−c)
const giua = (p, a, b) => thang(a, p, b) && dot2(sub(p, a), sub(p, b)) < 0         // p nằm giữa a, b

function tick(h, p, q, n = 1, t = 0.5) {
  const d = unit(sub(q, p)), nr = [-d[1], d[0]], c = lerp(p, q, t)
  if (n <= 3) {
    for (let i = 0; i < n; i++) {
      const o = add(c, mul(d, (i - (n - 1) / 2) * 6))
      h.doan(add(o, mul(nr, 6.5)), add(o, mul(nr, -6.5)), { mau: MAU, day: 1.8 })
    }
  } else {
    const u = unit([d[0] - d[1], d[1] + d[0]]), v = unit([d[0] + d[1], d[1] - d[0]])
    h.doan(add(c, mul(u, 6)), add(c, mul(u, -6)), { mau: MAU, day: 1.8 })
    h.doan(add(c, mul(v, 6)), add(c, mul(v, -6)), { mau: MAU, day: 1.8 })
  }
}
function angleMark(h, v, p, q, r = 30, n = 1) {
  let t0 = Math.atan2(p[1] - v[1], p[0] - v[0]), t1 = Math.atan2(q[1] - v[1], q[0] - v[0])
  while (t1 - t0 > Math.PI) t1 -= 2 * Math.PI
  while (t1 - t0 < -Math.PI) t1 += 2 * Math.PI
  for (let i = 0; i < n; i++) h.cung(v, r + i * 6, t0, t1, { mau: MAU, day: 1.8 })
}
const rightAngle = (h, v, p, q, k = 11) => h.vuong(v, unit(sub(p, v)), unit(sub(q, v)), k)
const seg = (h, p, q) => h.doan(p, q, { mau: MAU, day: 2 })

const KET = []
async function xuat(ten, h, pts, tam, { pad = 40, padDuoi = 48, padTren = 36 } = {}) {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1])
  const x0 = Math.floor(Math.min(...xs) - pad), y0 = Math.floor(Math.min(...ys) - padTren)
  const w = Math.ceil(Math.max(...xs) + pad - x0), hh = Math.ceil(Math.max(...ys) + padDuoi - y0)
  ok(`${ten} khung ${w}×${hh} ≤ 560×450`, w <= 560 && hh <= 450)
  let svg = h.svg([x0, y0, w, hh], w, tam, CO)
  svg = svg.replace(/^<svg ([^>]*)>/, `<svg $1 height="${hh}"><rect x="${x0}" y="${y0}" width="${w}" height="${hh}" fill="#fff"/>`)
  writeFileSync(`${dir}/${ten}.svg`, svg)
  await luu(dir, ten, w, hh, svg)
  const loi = kiemSvg(svg.replace(/<rect [^>]*\/>/, ''))
  KET.push([ten, loi])
  console.log(loi.length ? `⚠ ${ten}: ${loi.join(' | ')}` : `✔ kiemSvg sạch ${ten}`)
}
const trongTam = (pts) => [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length]
const tamGiac = (h, ...p) => { for (let i = 0; i < p.length; i++) seg(h, p[i], p[(i + 1) % p.length]) }

// ════════ HHB001549 — △ABC vuông tại A, BM phân giác (M∈AC), MD⊥BC (D∈BC), MD cắt AB tại E; DH⊥AC (H), AK⊥DE (K), AK∩DH=N ════════
{
  const AB = 150, AC = 230
  const A = S(0, 0), B = S(0, AB), C = S(AC, 0)
  const BA = dist(B, A), BC = dist(B, C)
  const M = lerp(A, C, BA / (BA + BC))               // phân giác: AM/MC = BA/BC
  const D = foot(M, B, C)
  const E = inter(M, D, A, B)
  const H = foot(D, A, C)
  const K = foot(A, D, E)
  const N = inter(A, K, D, H)
  ok('1549 vuông tại A, AB đứng, AC ngang, không vuông cân', vg(A, B, A, C) && B[0] === A[0] && C[1] === A[1] && B[1] < A[1] && C[0] > A[0] && !eq(BA, dist(A, C), 5))
  ok('1549 M ∈ AC, BM phân giác ∠B', thang(A, M, C) && giua(M, A, C) && eq(goc(B, A, M), goc(B, M, C), 1e-6))
  ok('1549 D ∈ BC, MD ⊥ BC', thang(B, D, C) && vg(M, D, B, C))
  ok('1549 E ∈ đường AB, E ∈ đường MD (D, M, E thẳng hàng)', thang(M, D, E) && E[0] === 0 && thang(A, B, E))
  ok('1549 H ∈ AC, DH ⊥ AC', thang(A, H, C) && vg(D, H, A, C))
  ok('1549 K ∈ DE, AK ⊥ DE', thang(D, K, E) && vg(A, K, D, E))
  ok('1549 N ∈ AK, N ∈ DH', thang(A, K, N) && thang(D, H, N))
  ok('1549 (lời giải) K trên tia đối MD, H trên tia đối MA, H giữa M và C', dot2(sub(K, M), sub(D, M)) < 0 && dot2(sub(H, M), sub(A, M)) < 0 && giua(H, M, C))
  ok('1549 (kiểm, KHÔNG nối) B, M, N thẳng hàng', thang(B, M, N))
  ok('1549 (kiểm, KHÔNG đánh dấu) BA = BD, MA = MD', eq(dist(B, A), dist(B, D)) && eq(dist(M, A), dist(M, D)))
  const h = boHinh({ mau: MAU, co: CO })
  tamGiac(h, A, B, C)
  seg(h, B, M)
  seg(h, D, E)          // E – M – D (K nằm trên đoạn này)
  seg(h, A, N)          // A – K – N
  seg(h, D, N)          // D – H – N
  rightAngle(h, A, B, C)
  rightAngle(h, D, M, B, 10)
  rightAngle(h, H, D, A, 9)
  rightAngle(h, K, A, D, 9)
  angleMark(h, B, A, M, 36, 1); angleMark(h, B, M, D, 44, 1)
  const pts = [A, B, C, D, E, H, K, M, N]
  for (const [p, t] of [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D'], [E, 'E'], [M, 'M'], [H, 'H'], [K, 'K'], [N, 'N']]) h.diem(p, t)
  await xuat('HHB001549', h, pts, trongTam(pts))
}

// ════════ HHB001550 — △ABC cân tại A, AM phân giác; ME⊥AB, MF⊥AC; BN⊥AB, CN⊥AC, N = giao ════════
{
  const A = S(0, 170), B = S(-110, 0), C = S(110, 0), M = S(0, 0)
  const E = foot(M, A, B), F = foot(M, A, C)
  const pr = (a, b) => { const d = unit(sub(b, a)); return [-d[1], d[0]] }
  const N = inter(B, add(B, pr(A, B)), C, add(C, pr(A, C)))
  ok('1550 AB = AC, A trên, BC ngang, không đều', eq(dist(A, B), dist(A, C)) && B[1] === C[1] && A[1] < B[1] && !eq(dist(A, B), dist(B, C), 5))
  ok('1550 AM phân giác ∠BAC, M ∈ BC', thang(B, M, C) && giua(M, B, C) && eq(goc(A, B, M), goc(A, M, C), 1e-6))
  ok('1550 E ∈ AB, ME ⊥ AB', thang(A, E, B) && giua(E, A, B) && vg(M, E, A, B))
  ok('1550 F ∈ AC, MF ⊥ AC', thang(A, F, C) && giua(F, A, C) && vg(M, F, A, C))
  ok('1550 BN ⊥ AB, CN ⊥ AC', vg(B, N, A, B) && vg(C, N, A, C))
  ok('1550 (kiểm, KHÔNG nối) A, M, N thẳng hàng', thang(A, M, N))
  ok('1550 (kiểm, KHÔNG vẽ) EF ∥ BC, ME = MF', eq(cross2(sub(F, E), sub(C, B)), 0, 1e-3) && eq(dist(M, E), dist(M, F)))
  const h = boHinh({ mau: MAU, co: CO })
  tamGiac(h, A, B, C)
  seg(h, A, M); seg(h, M, E); seg(h, M, F)
  seg(h, B, N); seg(h, C, N)
  rightAngle(h, E, A, M, 9); rightAngle(h, F, A, M, 9)
  rightAngle(h, B, A, N, 10); rightAngle(h, C, A, N, 10)
  angleMark(h, A, B, M, 40, 1); angleMark(h, A, M, C, 48, 1)
  angleMark(h, B, A, C, 34, 1); angleMark(h, C, B, A, 34, 1)
  const pts = [A, B, C, M, E, F, N]
  for (const [p, t] of [[A, 'A'], [B, 'B'], [C, 'C'], [M, 'M'], [E, 'E'], [F, 'F'], [N, 'N']]) h.diem(p, t)
  await xuat('HHB001550', h, pts, trongTam(pts))
}

// ════════ HHB001551 — △ABC cân tại A; D, E trên tia đối BC, CB: BD = CE; M trung điểm BC; BH⊥AD, CK⊥AE; BH∩CK=N ════════
{
  const A = S(0, 170), B = S(-60, 0), C = S(60, 0), D = S(-130, 0), E = S(130, 0), M = S(0, 0)
  const H = foot(B, A, D), K = foot(C, A, E)
  const N = inter(B, H, C, K)
  ok('1551 AB = AC, A trên, BC ngang, không đều', eq(dist(A, B), dist(A, C)) && B[1] === C[1] && A[1] < B[1] && !eq(dist(A, B), dist(B, C), 5))
  ok('1551 D thuộc tia đối của BC (B giữa D, C), E thuộc tia đối của CB (C giữa B, E)', giua(B, D, C) && giua(C, B, E))
  ok('1551 BD = CE', eq(dist(B, D), dist(C, E)))
  ok('1551 M trung điểm BC', eq(dist(M, B), dist(M, C)) && thang(B, M, C))
  ok('1551 H ∈ AD, BH ⊥ AD (H giữa A, D)', giua(H, A, D) && vg(B, H, A, D))
  ok('1551 K ∈ AE, CK ⊥ AE (K giữa A, E)', giua(K, A, E) && vg(C, K, A, E))
  ok('1551 N = BH ∩ CK', thang(B, H, N) && thang(C, K, N))
  ok('1551 (kiểm, KHÔNG nối) A, M, N thẳng hàng', thang(A, M, N))
  const h = boHinh({ mau: MAU, co: CO })
  tamGiac(h, A, B, C)
  seg(h, D, B); seg(h, C, E)
  seg(h, A, D); seg(h, A, E)
  seg(h, H, N); seg(h, K, N)      // H – B – N, K – C – N
  rightAngle(h, H, A, B, 9); rightAngle(h, K, A, C, 9)
  tick(h, A, B, 1, 0.5); tick(h, A, C, 1, 0.5)
  tick(h, D, B, 2); tick(h, C, E, 2)
  tick(h, B, M, 3); tick(h, M, C, 3)
  const pts = [A, B, C, D, E, M, H, K, N]
  for (const [p, t] of [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D'], [E, 'E'], [M, 'M'], [H, 'H'], [K, 'K'], [N, 'N']]) h.diem(p, t)
  await xuat('HHB001551', h, pts, trongTam(pts))
}

// ════════ HHB001552 — △ABC vuông tại A; E ∈ BC, BE = BA; BD phân giác (D ∈ AC); I = BD∩AE; AH⊥BC; K = ED∩BA; M trung điểm KC ════════
{
  const A = S(0, 0), B = S(0, 130), C = S(200, 0)
  const BA = dist(B, A), BC = dist(B, C)
  const D = lerp(A, C, BA / (BA + BC))
  const E = lerp(B, C, BA / BC)
  const I = inter(B, D, A, E)
  const H = foot(A, B, C)
  const K = inter(E, D, A, B)
  const M = mid(K, C)
  ok('1552 vuông tại A, AB đứng, AC ngang, không vuông cân', vg(A, B, A, C) && B[0] === A[0] && C[1] === A[1] && B[1] < A[1] && C[0] > A[0] && !eq(BA, dist(A, C), 5))
  ok('1552 E ∈ BC, BE = BA', giua(E, B, C) && eq(dist(B, E), BA))
  ok('1552 BD phân giác ∠B, D ∈ AC', giua(D, A, C) && eq(goc(B, A, D), goc(B, D, C), 1e-6))
  ok('1552 I = BD ∩ AE', thang(B, I, D) && thang(A, I, E))
  ok('1552 H ∈ BC, AH ⊥ BC', thang(B, H, C) && vg(A, H, B, C))
  ok('1552 K ∈ ED, K ∈ đường BA, K khác phía B so với A', thang(E, D, K) && thang(B, A, K) && dot2(sub(B, A), sub(K, A)) < 0)
  ok('1552 M trung điểm KC', eq(dist(M, K), dist(M, C)) && thang(K, M, C))
  ok('1552 K, D, E theo thứ tự K–D–E', giua(D, K, E))
  ok('1552 (kiểm, KHÔNG nối) B, D, M thẳng hàng', thang(B, D, M))
  ok('1552 (kiểm, KHÔNG đánh dấu) BD ⊥ AE, DE ⊥ BC, AH ∥ DE', vg(B, D, A, E) && vg(D, E, B, C) && eq(cross2(sub(H, A), sub(E, D)), 0, 1e-3))
  const h = boHinh({ mau: MAU, co: CO })
  tamGiac(h, A, B, C)
  seg(h, B, D); seg(h, A, E); seg(h, A, H)
  seg(h, K, E)          // K – D – E
  seg(h, K, C)
  rightAngle(h, A, B, C)
  rightAngle(h, H, A, C, 9)
  angleMark(h, B, A, D, 36, 1); angleMark(h, B, D, E, 44, 1)
  seg(h, A, K); angleMark(h, A, B, E, 30, 1); angleMark(h, E, B, A, 26, 1); tick(h, K, M, 1); tick(h, M, C, 1)
  const pts = [A, B, C, D, E, I, H, K, M]
  for (const [p, t] of [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D'], [E, 'E'], [I, 'I'], [H, 'H'], [K, 'K'], [M, 'M']]) h.diem(p, t)
  await xuat('HHB001552', h, pts, trongTam(pts))
}

// ════════ HHB001555 — △ABC; M trung điểm BC; D ∈ tia đối MA, MD = MA; MI⊥AC (I), MK⊥BD (K) ════════
{
  const A = S(35, 150), B = S(-110, 0), C = S(125, 0)
  const M = mid(B, C)
  const D = sub(mul(M, 2), A)
  const I = foot(M, A, C), K = foot(M, B, D)
  ok('1555 tam giác thường nhọn, A trên, BC ngang', B[1] === C[1] && A[1] < B[1] && goc(A, B, C) < 90 && goc(B, A, C) < 90 && goc(C, A, B) < 90 && !eq(dist(A, B), dist(A, C), 5))
  ok('1555 M trung điểm BC', eq(dist(M, B), dist(M, C)) && thang(B, M, C))
  ok('1555 D thuộc tia đối MA, MD = MA', thang(A, M, D) && dot2(sub(A, M), sub(D, M)) < 0 && eq(dist(M, D), dist(M, A)))
  ok('1555 I ∈ AC, MI ⊥ AC', thang(A, I, C) && vg(M, I, A, C))
  ok('1555 K ∈ BD, MK ⊥ BD', thang(B, K, D) && vg(M, K, B, D))
  ok('1555 I, K nằm trên các đoạn AC, BD', giua(I, A, C) && giua(K, B, D))
  ok('1555 (kiểm, KHÔNG đánh dấu) AB = DC, BD ∥ AC, I, M, K thẳng hàng', eq(dist(A, B), dist(D, C)) && eq(cross2(sub(D, B), sub(C, A)), 0, 1e-3) && thang(I, M, K))
  const h = boHinh({ mau: MAU, co: CO })
  tamGiac(h, A, B, C)
  seg(h, A, D); seg(h, B, D); seg(h, C, D)
  seg(h, M, I); seg(h, M, K)
  rightAngle(h, I, M, A, 9); rightAngle(h, K, M, D, 9)
  tick(h, B, M, 1); tick(h, M, C, 1)
  tick(h, A, M, 2); tick(h, M, D, 2)
  const pts = [A, B, C, D, M, I, K]
  for (const [p, t] of [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D'], [M, 'M'], [I, 'I'], [K, 'K']]) h.diem(p, t)
  await xuat('HHB001555', h, pts, trongTam(pts))
}

// ════════ HHB001556 — △ABC vuông tại A (AB>AC); CD phân giác (D∈AB); E∈BC, CE=CA; d⊥AC tại C; AM∥CD, M∈d; BN⊥CD tại N, BN∩AC=K ════════
{
  const A = S(0, 0), B = S(0, 200), C = S(130, 0)
  const CA = dist(C, A), CB = dist(C, B)
  const D = lerp(A, B, CA / (CA + CB))
  const E = lerp(C, B, CA / CB)
  const N = foot(B, C, D)
  const K = inter(B, N, A, C)
  const dir = sub(D, C)
  const M = inter(A, add(A, dir), C, add(C, [0, 1]))
  const dTop = [C[0], C[1] - 55]
  ok('1556 vuông tại A, AB đứng, AC ngang, AB > AC rõ', vg(A, B, A, C) && B[0] === A[0] && C[1] === A[1] && B[1] < A[1] && C[0] > A[0] && dist(A, B) > dist(A, C) + 30)
  ok('1556 CD phân giác ∠ACB, D ∈ AB', giua(D, A, B) && eq(goc(C, A, D), goc(C, D, B), 1e-6))
  ok('1556 E ∈ BC, CE = CA', giua(E, C, B) && eq(dist(C, E), CA))
  ok('1556 d ⊥ AC tại C, M ∈ d (x = x_C), AM ∥ CD', M[0] === C[0] && eq(cross2(sub(M, A), dir), 0, 1e-3))
  ok('1556 M, D khác phía AC', (M[1] - A[1]) * (D[1] - A[1]) < 0)
  ok('1556 N ∈ CD, BN ⊥ CD', thang(C, D, N) && vg(B, N, C, D))
  ok('1556 K ∈ đường AC, K ∈ đường BN (K khác phía C so với A)', thang(B, N, K) && K[1] === A[1] && dot2(sub(K, A), sub(C, A)) < 0)
  ok('1556 (kiểm, KHÔNG nối) K, D, E thẳng hàng; (kiểm) CK = CB, DE ⊥ BC, AM = CD', thang(K, D, E) && eq(dist(C, K), CB) && vg(D, E, B, C) && eq(dist(A, M), dist(C, D)))
  const h = boHinh({ mau: MAU, co: CO })
  tamGiac(h, A, B, C)
  seg(h, C, N)            // C – D – N
  seg(h, D, E)
  seg(h, K, A)            // AC kéo dài tới K
  seg(h, B, K)            // B – N – K
  seg(h, A, M)
  seg(h, M, dTop)         // đường thẳng d
  rightAngle(h, A, B, C)
  rightAngle(h, C, A, M, 11)
  rightAngle(h, N, B, C, 9)
  angleMark(h, C, A, D, 36, 1); angleMark(h, C, D, E, 44, 1)
  tick(h, C, A, 1, 0.5); tick(h, C, E, 1, 0.5)
  const pts = [A, B, C, D, E, N, K, M, dTop]
  for (const [p, t] of [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D'], [E, 'E'], [N, 'N'], [K, 'K'], [M, 'M']]) h.diem(p, t)
  h.ten(dTop, 'd', { huong: 0 })
  await xuat('HHB001556', h, pts, trongTam(pts))
}

console.log(`\nTổng phép kiểm dữ kiện: ${nKiem}`)
for (const [ten, loi] of KET) console.log(`${ten}: ${loi.length ? 'ĐÈ — ' + loi.join(' | ') : 'sạch'}`)
