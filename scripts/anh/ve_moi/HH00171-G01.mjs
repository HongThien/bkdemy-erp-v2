// ve_moi/HH00171-G01.mjs — 6 hình đề bài HH00171 "Phương pháp cộng góc" (HHB001510–HHB001515), kho Hình–Học K7.
//   node scripts/anh/ve_moi/HH00171-G01.mjs "C:/Users/WBPC/bk-kho-lam-viec/ve-moi-hinh/HH00171-1612/G01-HH00171/moi"
// Tên điểm đặt bằng boHinh() (nhan_khong_de.mjs); mỗi dữ kiện đề có một dòng kiểm số; cuối tệp chạy kiemSvg trên từng SVG.
import { mkdirSync, writeFileSync } from 'node:fs'
import { luu } from '../ve_hinh_lib.mjs'
import { boHinh, kiemSvg } from '../nhan_khong_de.mjs'

const dir = process.argv[2]
if (!dir) { console.error('Dùng: node scripts/anh/ve_moi/HH00171-G01.mjs <thu_muc_ra>'); process.exit(2) }
mkdirSync(dir, { recursive: true })

let nKiem = 0
const ok = (t, c) => { nKiem++; console.log(c ? '✔' : '✗', t); if (!c) process.exit(1) }
const eq = (a, b, e = 1e-6) => Math.abs(a - b) < e
const MAU = '#222'
const CO = 22

// ── vectơ trên toạ độ MÀN HÌNH (y xuống); người dựng hình đặt điểm theo toạ độ toán rồi đổi bằng S() ──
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
const cungPhia = (a, b, p, q) => cross2(sub(b, a), sub(p, a)) * cross2(sub(b, a), sub(q, a)) > 0

// ── ký hiệu qua boHinh ──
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
const along = (v, p, q, r) => add(v, mul(unit(add(unit(sub(p, v)), unit(sub(q, v)))), r)) // điểm trên phân giác góc pvq cách v r px

// ── xuất một hình ──
const KET = []
async function xuat(ten, h, pts, tam, { pad = 40, padDuoi = 48, padTren = 36 } = {}) {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1])
  const x0 = Math.floor(Math.min(...xs) - pad), y0 = Math.floor(Math.min(...ys) - padTren)
  const w = Math.ceil(Math.max(...xs) + pad - x0), hh = Math.ceil(Math.max(...ys) + padDuoi - y0)
  ok(`${ten} khung ${w}×${hh} ≤ 560×450`, w <= 560 && hh <= 450)
  let svg = h.svg([x0, y0, w, hh], w, tam, CO)
  svg = svg.replace(/^<svg ([^>]*)>/, `<svg $1 height="${hh}"><rect x="${x0}" y="${y0}" width="${w}" height="${hh}" fill="#fff"/>`)
  writeFileSync(`${dir}/${ten}.svg`, svg)
  await luu(dir, ten, w, hh, svg.replace(/^(<svg [^>]*?)>/, '$1>'))
  // kiểm: bỏ nền trắng (rect không phải vật cản)
  const loi = kiemSvg(svg.replace(/<rect [^>]*\/>/, ''))
  KET.push([ten, loi])
  console.log(loi.length ? `⚠ ${ten}: ${loi.join(' | ')}` : `✔ kiemSvg sạch ${ten}`)
}
const trongTam = (pts) => [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length]
const tamGiac = (h, ...p) => { for (let i = 0; i < p.length; i++) h.doan(p[i], p[(i + 1) % p.length], { mau: MAU, day: 2 }) }

// ════════ HHB001510 — △ABC, M trung điểm AB, N ∈ tia đối MC, MN = MC; E ∈ tia đối BN, BE = BN; F trung điểm BC ════════
{
  const A = S(60, 130), B = S(0, 0), C = S(220, 0)
  const M = mid(A, B)
  const N = sub(mul(M, 2), C)                 // M trung điểm CN ⇒ N đối xứng C qua M
  const E = sub(mul(B, 2), N)                 // B trung điểm NE
  const F = mid(B, C)
  ok('1510 M trung điểm AB', eq(dist(M, A), dist(M, B)) && thang(A, M, B))
  ok('1510 N thuộc tia đối MC (M nằm giữa C, N)', thang(C, M, N) && dot2(sub(C, M), sub(N, M)) < 0)
  ok('1510 MN = MC', eq(dist(M, N), dist(M, C)))
  ok('1510 E thuộc tia đối BN (B nằm giữa N, E)', thang(N, B, E) && dot2(sub(N, B), sub(E, B)) < 0)
  ok('1510 BE = BN', eq(dist(B, E), dist(B, N)))
  ok('1510 F trung điểm BC', eq(dist(F, B), dist(F, C)) && thang(B, F, C))
  ok('1510 tam giác thường (AB≠AC≠BC), A trên BC ngang', !eq(dist(A, B), dist(A, C), 1) && !eq(dist(A, B), dist(B, C), 1) && B[1] === C[1] && A[1] < B[1])
  ok('1510 (kiểm, KHÔNG nối) A, F, E thẳng hàng', thang(A, F, E))
  ok('1510 (kiểm, KHÔNG đánh dấu) NB ∥ AC, NB = AC', eq(cross2(sub(B, N), sub(C, A)), 0, 1e-6 * 1e5) && eq(dist(N, B), dist(A, C)))
  const h = boHinh({ mau: MAU, co: CO })
  tamGiac(h, A, B, C)
  h.doan(C, N, { mau: MAU, day: 2 })      // C → M → N
  h.doan(N, E, { mau: MAU, day: 2 })      // N → B → E
  tick(h, A, M, 1); tick(h, M, B, 1)
  tick(h, C, M, 2); tick(h, M, N, 2)
  tick(h, N, B, 3); tick(h, B, E, 3)
  tick(h, B, F, 4); tick(h, F, C, 4)
  for (const [p, t] of [[A, 'A'], [B, 'B'], [C, 'C'], [M, 'M'], [N, 'N'], [E, 'E'], [F, 'F']]) h.diem(p, t)
  const all = [A, B, C, M, N, E, F]
  await xuat('HHB001510', h, all, trongTam(all))
}

// ════════ HHB001511 / HHB001513 / HHB001515 — △ABC vuông tại A, BD phân giác, E ∈ BC, BE = BA ════════
// ban: 'I' (1511: thêm I = BD ∩ AE, vẽ AE) | '' (1513, 1515: chỉ giả thiết + F)
async function veVuong(ten, AB, AC, { coI = false, coF = true, chuaF = 'tia đối của tia AB, AF = CE' } = {}) {
  const A = S(0, 0), B = S(0, AB), C = S(AC, 0)
  const BC = dist(B, C), BA = dist(B, A), CA = dist(C, A)
  const D = lerp(A, C, BA / (BA + BC))                   // phân giác: AD/DC = BA/BC
  const E = lerp(B, C, BA / BC)                          // E ∈ BC, BE = BA
  const CE = dist(C, E)
  const F = [A[0], A[1] + CE]                            // tia đối AB (hướng xuống), AF = CE
  ok(`${ten} vuông tại A, AB đứng (B trên A), AC ngang (C bên phải A)`, eq(dot2(sub(B, A), sub(C, A)), 0) && B[0] === A[0] && C[1] === A[1] && B[1] < A[1] && C[0] > A[0])
  ok(`${ten} không vuông cân (AB ≠ AC)`, !eq(BA, CA, 5))
  ok(`${ten} D ∈ AC, BD phân giác ∠ABC`, thang(A, D, C) && D[0] > A[0] && D[0] < C[0] && eq(goc(B, A, D), goc(B, D, C), 1e-6))
  ok(`${ten} E ∈ BC (giữa B, C), BE = BA`, thang(B, E, C) && eq(dist(B, E), BA) && dist(B, E) < BC)
  if (coF) {
    ok(`${ten} F thuộc tia đối AB (A giữa B, F)`, thang(B, A, F) && dot2(sub(B, A), sub(F, A)) < 0)
    ok(`${ten} AF = CE`, eq(dist(A, F), CE))
    ok(`${ten} (kiểm, KHÔNG nối) F, D, E thẳng hàng`, thang(F, D, E))
  }
  let I = null
  if (coI) {
    I = inter(B, D, A, E)
    ok(`${ten} I = BD ∩ AE, I ∈ AE`, thang(A, I, E) && thang(B, I, D))
    ok(`${ten} (kiểm, KHÔNG đánh dấu) BD ⊥ AE, IA = IE`, eq(dot2(sub(D, B), sub(E, A)), 0, 1e-6 * 1e5) && eq(dist(I, A), dist(I, E), 1e-6 * 100))
  }
  const h = boHinh({ mau: MAU, co: CO })
  tamGiac(h, A, B, C)
  h.doan(B, D, { mau: MAU, day: 2 })
  if (coF) h.doan(A, F, { mau: MAU, day: 2 })
  if (coI) h.doan(A, E, { mau: MAU, day: 2 })
  rightAngle(h, A, B, C)
  angleMark(h, B, A, D, 36, 1); angleMark(h, B, D, E, 44, 1)   // BD phân giác: hai góc kề, hai bán kính khác nhau
  tick(h, B, A, 1, 0.5); tick(h, B, E, 1, 0.5)
  if (coF) { tick(h, A, F, 2); tick(h, C, E, 2) }
  const pts = [A, B, C, D, E]
  h.diem(A, 'A'); h.diem(B, 'B'); h.diem(C, 'C'); h.diem(D, 'D'); h.diem(E, 'E')
  if (coF) { h.diem(F, 'F'); pts.push(F) }
  if (coI) { h.diem(I, 'I'); pts.push(I) }
  await xuat(ten, h, pts, trongTam(pts))
}
await veVuong('HHB001511', 150, 230, { coI: true })
await veVuong('HHB001513', 140, 215, {})
await veVuong('HHB001515', 155, 240, {})

// ════════ HHB001512 — △ABC có AB < AC, AD phân giác (D ∈ BC), E ∈ AC: AE = AB, F ∈ tia AB: AF = AC ════════
{
  const A = S(90, 170), B = S(0, 0), C = S(300, 0)
  const AB = dist(A, B), AC = dist(A, C)
  const D = lerp(B, C, AB / (AB + AC))                  // phân giác: DB/DC = AB/AC
  const E = lerp(A, C, AB / AC)                         // AE = AB
  const F = add(A, mul(unit(sub(B, A)), AC))            // tia AB, AF = AC
  ok('1512 AB < AC (lệch rõ)', AB < AC - 40)
  ok('1512 tam giác nhọn, A trên BC ngang', goc(A, B, C) < 90 && goc(B, A, C) < 90 && goc(C, A, B) < 90 && B[1] === C[1] && A[1] < B[1])
  ok('1512 AD phân giác ∠BAC, D ∈ BC', thang(B, D, C) && D[0] > B[0] && D[0] < C[0] && eq(goc(A, B, D), goc(A, D, C), 1e-6))
  ok('1512 E ∈ cạnh AC, AE = AB', thang(A, E, C) && dist(A, E) < AC && eq(dist(A, E), AB))
  ok('1512 F ∈ tia AB (vượt B), AF = AC', thang(A, B, F) && dot2(sub(B, A), sub(F, A)) > 0 && dist(A, F) > AB && eq(dist(A, F), AC))
  ok('1512 (kiểm, KHÔNG nối) F, D, E thẳng hàng', thang(F, D, E))
  ok('1512 (kiểm, KHÔNG vẽ) BF = EC', eq(dist(B, F), dist(E, C)))
  const h = boHinh({ mau: MAU, co: CO })
  tamGiac(h, A, B, C)
  h.doan(B, F, { mau: MAU, day: 2 })      // AB kéo dài tới F
  h.doan(A, D, { mau: MAU, day: 2 })
  angleMark(h, A, B, D, 40, 1); angleMark(h, A, D, C, 50, 1)
  tick(h, A, B, 1); tick(h, A, E, 1)      // AB = AE
  const pts = [A, B, C, D, E, F]
  for (const [p, t] of [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D'], [E, 'E'], [F, 'F']]) h.diem(p, t)
  await xuat('HHB001512', h, pts, trongTam(pts))
}

// ════════ HHB001514 — △ABC vuông tại A, ∠B = 50°; Cx ⟂ AC khác phía B; D ∈ Cx, CD = AB; AH ⟂ BC, CK ⟂ AD; I trung điểm AC ════════
{
  const AB = 140, AC = AB * Math.tan(50 * Math.PI / 180)
  const A = S(0, 0), B = S(0, AB), C = S(AC, 0)
  const D = [C[0], C[1] + AB]                            // Cx ⟂ AC, phía dưới (khác phía B), CD = AB
  const Cx = [C[0], C[1] + AB + 38]                      // tia Cx kéo dài qua D
  const H = foot(A, B, C), K = foot(C, A, D), I = mid(A, C)
  ok('1514 vuông tại A, AB đứng, AC ngang, ∠B = 50°', eq(dot2(sub(B, A), sub(C, A)), 0) && B[0] === A[0] && C[1] === A[1] && B[1] < A[1] && eq(goc(B, A, C), 50, 1e-6))
  ok('1514 Cx ⟂ AC tại C, D thuộc Cx khác phía B so với AC, CD = AB', eq(dot2(sub(D, C), sub(A, C)), 0) && !cungPhia(A, C, B, D) && eq(dist(C, D), dist(A, B)))
  ok('1514 H ∈ BC, AH ⟂ BC', thang(B, H, C) && eq(dot2(sub(H, A), sub(C, B)), 0, 1e-6 * 1e5))
  ok('1514 K ∈ AD, CK ⟂ AD', thang(A, K, D) && eq(dot2(sub(K, C), sub(D, A)), 0, 1e-6 * 1e5))
  ok('1514 I trung điểm AC', eq(dist(I, A), dist(I, C)) && thang(A, I, C))
  ok('1514 H nằm trên đoạn BC, K trên đoạn AD', dot2(sub(H, B), sub(H, C)) < 0 && dot2(sub(K, A), sub(K, D)) < 0)
  ok('1514 (kiểm, KHÔNG nối) H, I, K thẳng hàng', thang(H, I, K))
  ok('1514 (kiểm, KHÔNG đánh dấu) AD ∥ BC, BH = DK', eq(cross2(sub(D, A), sub(C, B)), 0, 1e-6 * 1e5) && eq(dist(B, H), dist(D, K), 1e-6 * 100))
  const h = boHinh({ mau: MAU, co: CO })
  tamGiac(h, A, B, C)
  h.doan(C, Cx, { mau: MAU, day: 2 })
  h.doan(A, D, { mau: MAU, day: 2 })
  h.doan(A, H, { mau: MAU, day: 2 })
  h.doan(C, K, { mau: MAU, day: 2 })
  rightAngle(h, A, B, C); rightAngle(h, C, A, D)
  rightAngle(h, H, A, C, 9); rightAngle(h, K, C, A, 9)
  angleMark(h, B, A, C, 34, 1)
  tick(h, A, B, 1); tick(h, C, D, 1)
  tick(h, A, I, 2, 0.5); tick(h, I, C, 2, 0.5)
  const pts = [A, B, C, D, Cx, H, K, I]
  for (const [p, t] of [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D'], [H, 'H'], [K, 'K'], [I, 'I']]) h.diem(p, t)
  h.ten(Cx, 'x', { huong: 0 })
  h.ten(along(B, A, C, 50), '50°', { nghieng: false, huong: 270 })
  await xuat('HHB001514', h, pts, trongTam(pts))
}

console.log(`\nTổng phép kiểm dữ kiện: ${nKiem}`)
for (const [ten, loi] of KET) console.log(`${ten}: ${loi.length ? 'ĐÈ — ' + loi.join(' | ') : 'sạch'}`)
