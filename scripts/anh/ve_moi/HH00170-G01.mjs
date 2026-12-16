// ve_moi/HH00170-G01.mjs — 6 hình đề bài HH00170 "Phương pháp cùng đường" (HHB001543–HHB001548).
//   node scripts/anh/ve_moi/HH00170-G01.mjs "C:/Users/WBPC/bk-kho-lam-viec/ve-moi-hinh/HH00171-1612/G01-HH00171/moi"
// Tên điểm đặt bằng boHinh() (nhan_khong_de.mjs); mỗi dữ kiện đề có một dòng kiểm số; cuối tệp chạy kiemSvg trên từng SVG.
import { mkdirSync, writeFileSync } from 'node:fs'
import { luu } from '../ve_hinh_lib.mjs'
import { boHinh, kiemSvg } from '../nhan_khong_de.mjs'

const dir = process.argv[2]
if (!dir) { console.error('Dùng: node scripts/anh/ve_moi/HH00170-G01.mjs <thu_muc_ra>'); process.exit(2) }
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

const dau = (h, p, t) => h.diem(p, t)
const bis = (v, p, q) => along(v, p, q, 100)            // điểm trên phân giác góc pvq (để dựng giao)
const duoiHinh = (...a) => a

// ════════ HHB001543 — △ABC (AB<AC), AD phân giác, E ∈ AC: AE=AB; F = tia AB ∩ ED; H trung điểm CF ════════
{
  const A = S(70, 170), B = S(0, 0), C = S(300, 0)
  const AB = dist(A, B), AC = dist(A, C)
  const D = lerp(B, C, AB / (AB + AC))
  const E = lerp(A, C, AB / AC)
  const F = inter(E, D, A, B)
  const H = mid(C, F)
  ok('1543 AB < AC lệch rõ, nhọn, A trên BC ngang', AB < AC - 60 && goc(A, B, C) < 90 && goc(B, A, C) < 90 && goc(C, A, B) < 90 && B[1] === C[1] && A[1] < B[1])
  ok('1543 D ∈ BC, AD phân giác', thang(B, D, C) && D[0] > B[0] && D[0] < C[0] && eq(goc(A, B, D), goc(A, D, C), 1e-6))
  ok('1543 E ∈ cạnh AC, AE = AB', thang(A, E, C) && dist(A, E) < AC && eq(dist(A, E), AB))
  ok('1543 F ∈ tia AB (qua B), F ∈ ED, D giữa E, F', thang(A, B, F) && dot2(sub(B, A), sub(F, A)) > 0 && dist(A, F) > AB && thang(E, D, F) && dot2(sub(E, D), sub(F, D)) < 0)
  ok('1543 H trung điểm CF', eq(dist(H, C), dist(H, F)) && thang(C, H, F))
  ok('1543 (kiểm, KHÔNG nối) A, D, H thẳng hàng', thang(A, D, H))
  ok('1543 (kiểm, KHÔNG đánh dấu) DB = DE', eq(dist(D, B), dist(D, E)))
  const h = boHinh({ mau: MAU, co: CO })
  tamGiac(h, A, B, C)
  h.doan(A, D, { mau: MAU, day: 2 }); h.doan(B, F, { mau: MAU, day: 2 })
  h.doan(E, F, { mau: MAU, day: 2 }); h.doan(C, F, { mau: MAU, day: 2 })
  angleMark(h, A, B, D, 36, 1); angleMark(h, A, D, E, 44, 1)
  tick(h, A, B, 1); tick(h, A, E, 1)
  tick(h, C, H, 2); tick(h, H, F, 2)
  const pts = [A, B, C, D, E, F, H]
  for (const [p, t] of [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D'], [E, 'E'], [F, 'F'], [H, 'H']]) h.diem(p, t)
  await xuat('HHB001543', h, pts, trongTam(pts))
}

// ════════ HHB001544 — △ABC (AB<BC), D ∈ tia BA: BD=BC; phân giác B cắt AC ở E; K trung điểm DC; AH ⟂ DC ════════
{
  const B = S(0, 0), C = S(270, 0), A = S(50, 112)
  const AB = dist(A, B), BC = dist(B, C)
  const D = add(B, mul(unit(sub(A, B)), BC))
  const E = inter(B, bis(B, A, C), A, C)
  const K = mid(D, C)
  const H = foot(A, D, C)
  ok('1544 AB < BC lệch rõ, tam giác thường', AB < BC - 60 && !eq(dist(A, C), BC, 5) && !eq(dist(A, C), AB, 5))
  ok('1544 D ∈ tia BA (qua A), BD = BC', thang(B, A, D) && dot2(sub(A, B), sub(D, B)) > 0 && dist(B, D) > AB && eq(dist(B, D), BC))
  ok('1544 E ∈ cạnh AC, BE phân giác ∠ABC', thang(A, E, C) && dot2(sub(E, A), sub(E, C)) < 0 && eq(goc(B, A, E), goc(B, E, C), 1e-6) )
  ok('1544 K trung điểm DC', eq(dist(K, D), dist(K, C)) && thang(D, K, C))
  ok('1544 H ∈ DC, AH ⟂ DC, H thuộc đoạn DC', thang(D, H, C) && eq(dot2(sub(H, A), sub(C, D)), 0, 1e-6 * 1e5) && dot2(sub(H, D), sub(H, C)) < 0)
  ok('1544 (kiểm, KHÔNG nối) B, K, E thẳng hàng; EK ⟂ DC', thang(B, K, E) && eq(dot2(sub(K, E), sub(C, D)), 0, 1e-6 * 1e5))
  ok('1544 E nằm giữa B và K (BE không chạm K)', dot2(sub(E, B), sub(E, K)) < 0)
  const h = boHinh({ mau: MAU, co: CO })
  tamGiac(h, A, B, C)
  h.doan(A, D, { mau: MAU, day: 2 }); h.doan(D, C, { mau: MAU, day: 2 })
  h.doan(B, E, { mau: MAU, day: 2 }); h.doan(A, H, { mau: MAU, day: 2 })
  angleMark(h, B, A, E, 40, 1); angleMark(h, B, E, C, 50, 1)
  angleMark(h, D, B, C, 30, 2); angleMark(h, C, B, D, 30, 2)   // hai góc đáy tam giác cân BDC
  rightAngle(h, H, A, C, 9)
  const pts = [A, B, C, D, E, K, H]
  for (const [p, t] of [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D'], [E, 'E'], [K, 'K'], [H, 'H']]) h.diem(p, t)
  await xuat('HHB001544', h, pts, trongTam(pts))
}

// ════════ HHB001545 — △ABC cân tại A; BD ⟂ AC, CE ⟂ AB; O = BD ∩ CE; H trung điểm BC ════════
{
  const A = S(0, 175), B = S(-115, 0), C = S(115, 0)
  const D = foot(B, A, C), E = foot(C, A, B)
  const O = inter(B, D, C, E), H = mid(B, C)
  ok('1545 AB = AC, không đều, nhọn, A trên BC ngang', eq(dist(A, B), dist(A, C)) && !eq(dist(A, B), dist(B, C), 5) && goc(A, B, C) < 90 && goc(B, A, C) < 90 && B[1] === C[1] && A[1] < B[1])
  ok('1545 D ∈ cạnh AC, BD ⟂ AC', thang(A, D, C) && dot2(sub(D, A), sub(D, C)) < 0 && eq(dot2(sub(D, B), sub(C, A)), 0, 1e-6 * 1e5))
  ok('1545 E ∈ cạnh AB, CE ⟂ AB', thang(A, E, B) && dot2(sub(E, A), sub(E, B)) < 0 && eq(dot2(sub(E, C), sub(B, A)), 0, 1e-6 * 1e5))
  ok('1545 O = BD ∩ CE', thang(B, O, D) && thang(C, O, E))
  ok('1545 H trung điểm BC', eq(dist(H, B), dist(H, C)) && thang(B, H, C))
  ok('1545 (kiểm, KHÔNG nối) A, O, H thẳng hàng; (KHÔNG đánh dấu) BO = CO', thang(A, O, H) && eq(dist(B, O), dist(C, O)))
  const h = boHinh({ mau: MAU, co: CO })
  tamGiac(h, A, B, C)
  h.doan(B, D, { mau: MAU, day: 2 }); h.doan(C, E, { mau: MAU, day: 2 })
  rightAngle(h, D, B, A, 9); rightAngle(h, E, C, A, 9)
  angleMark(h, B, A, C, 30, 1); angleMark(h, C, A, B, 30, 1)   // hai góc đáy
  tick(h, B, H, 2); tick(h, H, C, 2)
  const pts = [A, B, C, D, E, O, H]
  for (const [p, t] of [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D'], [E, 'E'], [O, 'O'], [H, 'H']]) h.diem(p, t)
  await xuat('HHB001545', h, pts, trongTam(pts))
}

// ════════ HHB001546 — △ABC cân tại A; D ∈ tia đối AB, E ∈ tia đối AC, AE = AD; I trung điểm BC; O = BE ∩ CD ════════
{
  const A = S(0, 130), B = S(-110, 0), C = S(110, 0)
  const AB = dist(A, B), AC = dist(A, C)
  const t = 0.35
  const D = add(A, mul(sub(A, B), t)), E = add(A, mul(sub(A, C), t))
  const I = mid(B, C)
  const O = inter(B, E, C, D)
  ok('1546 AB = AC, A trên BC ngang, không đều', eq(AB, AC) && !eq(AB, dist(B, C), 5) && B[1] === C[1] && A[1] < B[1])
  ok('1546 A giữa B, D và A giữa C, E', thang(B, A, D) && dot2(sub(B, A), sub(D, A)) < 0 && thang(C, A, E) && dot2(sub(C, A), sub(E, A)) < 0)
  ok('1546 AE = AD', eq(dist(A, E), dist(A, D)))
  ok('1546 I trung điểm BC', eq(dist(I, B), dist(I, C)) && thang(B, I, C))
  ok('1546 O = BE ∩ CD (O ngoài các đoạn, trên tia BE, CD)', thang(B, E, O) && thang(C, D, O) && dot2(sub(E, B), sub(O, E)) > 0 && dot2(sub(D, C), sub(O, D)) > 0)
  ok('1546 (kiểm, KHÔNG nối) O, A, I thẳng hàng; (KHÔNG đánh dấu) DE ∥ BC, BE = CD', thang(O, A, I) && eq(cross2(sub(E, D), sub(C, B)), 0, 1e-6 * 1e5) && eq(dist(B, E), dist(C, D)))
  const h = boHinh({ mau: MAU, co: CO })
  tamGiac(h, A, B, C)
  h.doan(A, D, { mau: MAU, day: 2 }); h.doan(A, E, { mau: MAU, day: 2 })
  h.doan(B, O, { mau: MAU, day: 2 }); h.doan(C, O, { mau: MAU, day: 2 })
  h.doan(D, E, { mau: MAU, day: 2 })
  tick(h, A, B, 1, 0.5); tick(h, A, C, 1, 0.5)
  tick(h, A, D, 2); tick(h, A, E, 2)
  tick(h, B, I, 3); tick(h, I, C, 3)
  const pts = [A, B, C, D, E, I, O]
  for (const [p, tt] of [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D'], [E, 'E'], [I, 'I'], [O, 'O']]) h.diem(p, tt)
  await xuat('HHB001546', h, pts, trongTam(pts))
}

// ════════ HHB001547 — △ABC vuông tại A (AB>AC), AH ⟂ BC, D ∈ tia đối HA: HD=HA; DM ∥ AC (M ∈ BC); BN ⟂ AM (N ∈ tia AM) ════════
{
  const A = S(0, 0), B = S(0, 240), C = S(180, 0)
  const H = foot(A, B, C), D = sub(mul(H, 2), A)
  const M = inter(D, add(D, [1, 0]), B, C)
  const N = foot(B, A, M)
  ok('1547 vuông tại A, AB đứng (B trên A), AC ngang (C bên phải), AB > AC rõ', eq(dot2(sub(B, A), sub(C, A)), 0) && B[0] === A[0] && C[1] === A[1] && B[1] < A[1] && C[0] > A[0] && dist(A, B) > dist(A, C) + 30)
  ok('1547 H ∈ BC, AH ⟂ BC', thang(B, H, C) && eq(dot2(sub(H, A), sub(C, B)), 0, 1e-6 * 1e5) && dot2(sub(H, B), sub(H, C)) < 0)
  ok('1547 D thuộc tia đối HA (H giữa A, D), HD = HA', thang(A, H, D) && dot2(sub(A, H), sub(D, H)) < 0 && eq(dist(H, D), dist(H, A)))
  ok('1547 M ∈ BC, DM ∥ AC', thang(B, M, C) && eq(M[1], D[1]) && dot2(sub(M, B), sub(M, C)) < 0)
  ok('1547 N ∈ tia AM, BN ⟂ AM', thang(A, M, N) && dot2(sub(M, A), sub(N, A)) > 0 && eq(dot2(sub(N, B), sub(M, A)), 0, 1e-6 * 1e5))
  ok('1547 (kiểm, KHÔNG nối) B, N, D thẳng hàng; (KHÔNG đánh dấu) CB phân giác ACD', thang(B, N, D) && eq(goc(C, A, B), goc(C, B, D), 1e-6))
  const h = boHinh({ mau: MAU, co: CO })
  tamGiac(h, A, B, C)
  h.doan(A, D, { mau: MAU, day: 2 }); h.doan(C, D, { mau: MAU, day: 2 })
  h.doan(D, M, { mau: MAU, day: 2 }); h.doan(A, N, { mau: MAU, day: 2 }); h.doan(B, N, { mau: MAU, day: 2 })
  rightAngle(h, A, B, C); rightAngle(h, H, A, C, 9); rightAngle(h, N, B, A, 9)
  tick(h, A, H, 1); tick(h, H, D, 1)
  const pts = [A, B, C, D, H, M, N]
  for (const [p, t] of [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D'], [H, 'H'], [M, 'M'], [N, 'N']]) h.diem(p, t)
  await xuat('HHB001547', h, pts, trongTam(pts))
}

// ════════ HHB001548 — △MAB nhọn (MA<MB), C ∈ cạnh MB: MC=MA; phân giác ∠AMB cắt AB ở E; F = MA ∩ CE; H trung điểm FB ════════
{
  const A = S(0, 0), B = S(300, 0), M = S(110, 190)
  const MA = dist(M, A), MB = dist(M, B)
  const C = add(M, mul(unit(sub(B, M)), MA))
  const E = inter(M, bis(M, A, B), A, B)
  const F = inter(C, E, M, A)
  const H = mid(F, B)
  ok('1548 nhọn, MA < MB lệch rõ, AB ngang', goc(M, A, B) < 90 && goc(A, M, B) < 90 && goc(B, M, A) < 90 && MA < MB - 30 && A[1] === B[1])
  ok('1548 C ∈ cạnh MB, MC = MA', thang(M, C, B) && dist(M, C) < MB && eq(dist(M, C), MA))
  ok('1548 E ∈ cạnh AB, ME phân giác ∠AMB', thang(A, E, B) && dot2(sub(E, A), sub(E, B)) < 0 && eq(goc(M, A, E), goc(M, E, B), 1e-6))
  ok('1548 F = MA ∩ CE, E giữa C, F; A giữa M, F', thang(M, A, F) && thang(C, E, F) && dot2(sub(C, E), sub(F, E)) < 0 && dot2(sub(M, A), sub(F, A)) < 0)
  ok('1548 H trung điểm FB', eq(dist(H, F), dist(H, B)) && thang(F, H, B))
  ok('1548 (kiểm, KHÔNG nối) M, E, H thẳng hàng; (KHÔNG đánh dấu) EA = EC', thang(M, E, H) && eq(dist(E, A), dist(E, C)))
  const h = boHinh({ mau: MAU, co: CO })
  tamGiac(h, M, A, B)
  h.doan(M, E, { mau: MAU, day: 2 }); h.doan(A, F, { mau: MAU, day: 2 })
  h.doan(C, F, { mau: MAU, day: 2 }); h.doan(F, B, { mau: MAU, day: 2 })
  angleMark(h, M, A, E, 40, 1); angleMark(h, M, E, B, 50, 1)
  tick(h, M, A, 1); tick(h, M, C, 1)
  tick(h, F, H, 2); tick(h, H, B, 2)
  const pts = [M, A, B, C, E, F, H]
  for (const [p, t] of [[M, 'M'], [A, 'A'], [B, 'B'], [C, 'C'], [E, 'E'], [F, 'F'], [H, 'H']]) h.diem(p, t)
  await xuat('HHB001548', h, pts, trongTam(pts))
}

console.log(`\nTổng phép kiểm dữ kiện: ${nKiem}`)
for (const [ten, loi] of KET) console.log(`${ten}: ${loi.length ? 'ĐÈ — ' + loi.join(' | ') : 'sạch'}`)
