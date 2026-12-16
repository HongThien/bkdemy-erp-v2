// ve_moi/HH00172-G03.mjs — 5 hình đề bài HH00172 "Dùng tiên đề Euclide" (HHB001557–60, HHB002006), kho Hình–Học K7.
//   node scripts/anh/ve_moi/HH00172-G03.mjs "C:/Users/WBPC/bk-kho-lam-viec/ve-moi-hinh/HH00170-172-1612/G03-HH00172/moi"
import { mkdirSync, writeFileSync } from 'node:fs'
import { luu } from '../ve_hinh_lib.mjs'
import { boHinh, kiemSvg } from '../nhan_khong_de.mjs'

const dir = process.argv[2]
if (!dir) { console.error('Dùng: node scripts/anh/ve_moi/HH00172-G03.mjs <thu_muc_ra>'); process.exit(2) }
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
const song2 = (a, b, c, d) => Math.abs(cross2(sub(b, a), sub(d, c))) < 1e-6 * (1 + dist(a, b) * dist(c, d))
const vuong = (a, b, c, d) => Math.abs(dot2(sub(b, a), sub(d, c))) < 1e-6 * (1 + dist(a, b) * dist(c, d))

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
const L = (h, a, b) => h.doan(a, b, { mau: MAU, day: 2 })
const tamGiac = (h, ...p) => { for (let i = 0; i < p.length; i++) L(h, p[i], p[(i + 1) % p.length]) }
const nhan = (h, m) => { for (const [p, t] of m) h.diem(p, t) }

// ════════ HHB001557 ════════
{
  const B = S(0, 0), C = S(220, 0), A = S(80, 150)
  const H = foot(A, B, C), K = sub(mul(H, 2), A)
  const E = mid(B, C), D = sub(mul(E, 2), A)
  const I = inter(B, D, C, K), N = mid(K, D)
  const AB = dist(A, B), AC = dist(A, C)
  ok('1557 AB < AC (lệch rõ)', AB < AC - 20)
  ok('1557 tam giác nhọn, BC ngang, A trên', goc(A, B, C) < 90 && goc(B, A, C) < 90 && goc(C, A, B) < 90 && B[1] === C[1] && A[1] < B[1])
  ok('1557 H ∈ BC, AH ⊥ BC', thang(B, H, C) && dot2(sub(H, B), sub(H, C)) < 0 && vuong(A, H, B, C))
  ok('1557 H trung điểm AK', eq(dist(H, A), dist(H, K)) && thang(A, H, K))
  ok('1557 E trung điểm BC', eq(dist(E, B), dist(E, C)))
  ok('1557 E trung điểm AD (D trên tia đối EA, ED = EA)', eq(dist(E, A), dist(E, D)) && thang(A, E, D) && dot2(sub(A, E), sub(D, E)) < 0)
  ok('1557 I = BD ∩ CK', thang(B, I, D) && thang(C, I, K))
  ok('1557 N trung điểm KD', eq(dist(N, K), dist(N, D)) && thang(K, N, D))
  ok('1557 (kiểm, KHÔNG vẽ) DK ∥ BC', song2(D, K, B, C))
  ok('1557 (kiểm, KHÔNG vẽ) BD = AC = CK', eq(dist(B, D), AC) && eq(dist(C, K), AC))
  ok('1557 (kiểm, KHÔNG nối) E, I, N thẳng hàng', thang(E, I, N))
  const h = boHinh({ mau: MAU, co: CO })
  tamGiac(h, A, B, C)
  L(h, A, K); L(h, A, D); L(h, B, D); L(h, C, K); L(h, K, D)
  rightAngle(h, H, A, C)
  tick(h, A, H, 1); tick(h, H, K, 1)
  tick(h, B, E, 2); tick(h, E, C, 2)
  tick(h, A, E, 3); tick(h, E, D, 3)
  tick(h, K, N, 4); tick(h, N, D, 4)
  nhan(h, [[A, 'A'], [B, 'B'], [C, 'C'], [H, 'H'], [K, 'K'], [E, 'E'], [D, 'D'], [I, 'I'], [N, 'N']])
  const all = [A, B, C, H, K, E, D, I, N]
  await xuat('HHB001557', h, all, trongTam(all))
}

// ════════ HHB001558 ════════
{
  const B = S(0, 0), C = S(200, 0), A = S(60, 110)
  const M = mid(A, C), D = sub(mul(M, 2), B)
  const N = mid(A, B), K = sub(mul(N, 2), C)
  const E = foot(C, A, D), F = foot(A, B, C)
  ok('1558 AB < AC (lệch rõ)', dist(A, B) < dist(A, C) - 20)
  ok('1558 tam giác thường, BC ngang, A trên', B[1] === C[1] && A[1] < B[1] && !eq(dist(A, B), dist(B, C), 5))
  ok('1558 M trung điểm AC', eq(dist(M, A), dist(M, C)))
  ok('1558 D thuộc tia đối MB, MD = MB', thang(B, M, D) && dot2(sub(B, M), sub(D, M)) < 0 && eq(dist(M, D), dist(M, B)))
  ok('1558 N trung điểm AB', eq(dist(N, A), dist(N, B)))
  ok('1558 K thuộc tia đối NC, NK = NC', thang(C, N, K) && dot2(sub(C, N), sub(K, N)) < 0 && eq(dist(N, K), dist(N, C)))
  ok('1558 E ∈ AD, CE ⊥ AD, E nằm trên đoạn AD', thang(A, E, D) && vuong(C, E, A, D) && dot2(sub(E, A), sub(E, D)) < 0)
  ok('1558 F ∈ BC, AF ⊥ BC, F trên đoạn BC', thang(B, F, C) && vuong(A, F, B, C) && dot2(sub(F, B), sub(F, C)) < 0)
  ok('1558 (kiểm, KHÔNG vẽ) AD ∥ BC, AD = BC, D–A–K thẳng hàng, DE = BF', song2(A, D, B, C) && eq(dist(A, D), dist(B, C)) && thang(D, A, K) && eq(dist(D, E), dist(B, F)))
  const h = boHinh({ mau: MAU, co: CO })
  tamGiac(h, A, B, C)
  L(h, B, D); L(h, C, K); L(h, A, D); L(h, C, E); L(h, A, F)
  rightAngle(h, E, C, A, 9); rightAngle(h, F, A, C, 9)
  tick(h, A, M, 1); tick(h, M, C, 1)
  tick(h, B, M, 2, 0.28); tick(h, M, D, 2)
  tick(h, A, N, 3); tick(h, N, B, 3)
  tick(h, C, N, 4); tick(h, N, K, 4)
  nhan(h, [[A, 'A'], [B, 'B'], [C, 'C'], [M, 'M'], [D, 'D'], [N, 'N'], [K, 'K'], [E, 'E'], [F, 'F']])
  const all = [A, B, C, M, D, N, K, E, F]
  await xuat('HHB001558', h, all, trongTam(all))
}

// ════════ HHB001559 ════════
{
  const rad = Math.PI / 180, t = 35 * rad
  const A = S(0, 0), ux = [-Math.sin(t), Math.cos(t)], uy = [Math.sin(t), Math.cos(t)]   // màn hình: A trên, Ax xuống trái, Ay xuống phải, Az thẳng xuống
  const len = 200
  const B = mul(ux, len), C = mul(uy, len)
  const D = lerp(B, C, 0.5)
  const M = foot(D, A, B)
  const N = add(A, mul(unit(sub(C, A)), dist(A, M)))
  const K = mid(C, N), E = sub(mul(K, 2), D)
  const Xe = mul(ux, len + 45), Ye = mul(uy, len + 45), Ze = add(D, [0, 45])
  ok('1559 góc xAy nhọn (70°)', eq(goc(A, B, C), 70, 1e-6))
  ok('1559 AB = AC', eq(dist(A, B), dist(A, C)))
  ok('1559 Az phân giác, cắt BC tại D (D trên đoạn BC)', thang(B, D, C) && eq(goc(D, A, B), goc(D, A, C), 1e-6) && Math.abs(D[0] - A[0]) < 1e-9 && eq(B[1], C[1]) && A[1] < B[1])
  ok('1559 hai góc đáy ABC = ACB', eq(goc(B, A, C), goc(C, A, B), 1e-6))
  ok('1559 M ∈ AB, DM ⊥ AB', thang(A, M, B) && dist(A, M) < dist(A, B) && vuong(D, M, A, B))
  ok('1559 N ∈ cạnh AC, AN = AM', thang(A, N, C) && dist(A, N) < dist(A, C) && eq(dist(A, N), dist(A, M)))
  ok('1559 K trung điểm CN', eq(dist(K, C), dist(K, N)) && thang(C, K, N))
  ok('1559 E thuộc tia đối KD, KE = KD', thang(D, K, E) && dot2(sub(D, K), sub(E, K)) < 0 && eq(dist(K, E), dist(K, D)))
  ok('1559 (kiểm, KHÔNG vẽ) DN ⊥ AC, AD ⊥ BC, M–N–E thẳng hàng, MN ∥ BC', vuong(D, N, A, C) && vuong(A, D, B, C) && thang(M, N, E) && song2(M, N, B, C))
  const h = boHinh({ mau: MAU, co: CO })
  L(h, A, Xe); L(h, A, Ye); L(h, A, Ze); L(h, B, C)
  L(h, D, M); L(h, D, N); L(h, D, E)
  rightAngle(h, M, D, A, 10)
  angleMark(h, A, B, D, 34, 1); angleMark(h, A, D, C, 42, 1)
  angleMark(h, B, A, C, 30, 1); angleMark(h, C, A, B, 30, 1)   // ∠ABC = ∠ACB (AB = AC)
  tick(h, A, M, 2, 0.5); tick(h, A, N, 2, 0.5)
  tick(h, C, K, 3); tick(h, K, N, 3)
  tick(h, D, K, 4); tick(h, K, E, 4)
  nhan(h, [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D'], [M, 'M'], [N, 'N'], [K, 'K'], [E, 'E']])
  h.ten(Xe, 'x', { huong: 0 }); h.ten(Ye, 'y', { huong: 0 }); h.ten(Ze, 'z', { huong: 0 })
  const all = [A, Xe, Ye, Ze, B, C, D, M, N, K, E]
  await xuat('HHB001559', h, all, trongTam(all))
}

// ════════ HHB001560 ════════
{
  const B = S(0, 0), C = S(210, 0), A = S(60, 130)
  const E = mid(B, C), D = sub(mul(E, 2), A)
  const I = foot(E, A, C), K = foot(E, B, D)
  ok('1560 tam giác thường (AB, AC, BC đôi một khác nhau rõ)', dist(A, B) < dist(A, C) - 20 && dist(A, C) < dist(B, C) - 5 && B[1] === C[1] && A[1] < B[1])
  ok('1560 E trung điểm BC', eq(dist(E, B), dist(E, C)))
  ok('1560 D thuộc tia đối EA, ED = EA', thang(A, E, D) && dot2(sub(A, E), sub(D, E)) < 0 && eq(dist(E, D), dist(E, A)))
  ok('1560 I ∈ AC (trên đoạn), EI ⊥ AC', thang(A, I, C) && dot2(sub(I, A), sub(I, C)) < 0 && vuong(E, I, A, C))
  ok('1560 K ∈ BD (trên đoạn), EK ⊥ BD', thang(B, K, D) && dot2(sub(K, B), sub(K, D)) < 0 && vuong(E, K, B, D))
  ok('1560 (kiểm, KHÔNG vẽ) AC ∥ BD, I–E–K thẳng hàng', song2(A, C, B, D) && thang(I, E, K))
  const h = boHinh({ mau: MAU, co: CO })
  tamGiac(h, A, B, C)
  L(h, A, D); L(h, B, D); L(h, C, D); L(h, E, I); L(h, E, K)
  rightAngle(h, I, E, C, 9); rightAngle(h, K, E, B, 9)
  tick(h, B, E, 1); tick(h, E, C, 1)
  tick(h, A, E, 2); tick(h, E, D, 2)
  nhan(h, [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D'], [E, 'E'], [I, 'I'], [K, 'K']])
  const all = [A, B, C, D, E, I, K]
  await xuat('HHB001560', h, all, trongTam(all))
}

// ════════ HHB002006 ════════
{
  const B = S(0, 0), C = S(220, 0), A = S(70, 120)
  const D = mid(A, C), E = mid(A, B)
  const M = sub(mul(D, 2), B), N = sub(mul(E, 2), C)
  ok('2006 tam giác thường, BC ngang, A trên', B[1] === C[1] && A[1] < B[1] && !eq(dist(A, B), dist(A, C), 10) && !eq(dist(A, B), dist(B, C), 10))
  ok('2006 D trung điểm AC, E trung điểm AB', eq(dist(D, A), dist(D, C)) && eq(dist(E, A), dist(E, B)))
  ok('2006 M thuộc tia đối DB, DM = DB', thang(B, D, M) && dot2(sub(B, D), sub(M, D)) < 0 && eq(dist(D, M), dist(D, B)))
  ok('2006 N thuộc tia đối EC, EN = EC', thang(C, E, N) && dot2(sub(C, E), sub(N, E)) < 0 && eq(dist(E, N), dist(E, C)))
  ok('2006 (kiểm, KHÔNG vẽ) AM = BC, AM ∥ BC, A trung điểm MN', eq(dist(A, M), dist(B, C)) && song2(A, M, B, C) && eq(dist(A, M), dist(A, N)) && thang(M, A, N))
  const h = boHinh({ mau: MAU, co: CO })
  tamGiac(h, A, B, C)
  L(h, B, M); L(h, C, N); L(h, A, M)
  tick(h, A, D, 1); tick(h, D, C, 1)
  tick(h, B, D, 2); tick(h, D, M, 2)
  tick(h, A, E, 3); tick(h, E, B, 3)
  tick(h, C, E, 4); tick(h, E, N, 4)
  nhan(h, [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D'], [E, 'E'], [M, 'M'], [N, 'N']])
  const all = [A, B, C, D, E, M, N]
  await xuat('HHB002006', h, all, trongTam(all))
}

console.log(`\nTổng phép kiểm dữ kiện: ${nKiem}`)
for (const [ten, loi] of KET) console.log(`${ten}: ${loi.length ? 'ĐÈ — ' + loi.join(' | ') : 'sạch'}`)
