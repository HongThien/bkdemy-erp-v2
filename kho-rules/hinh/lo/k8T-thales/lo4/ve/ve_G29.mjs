// ve_G29.mjs — hình NDT Hình III §7, bài 55–63 (trạm G29). Chạy từ repo:  node <TH>/ve/ve_G29.mjs  → hinh_G29\
import { P, seg, segDash, tick, angleMark, rightAngle, dot, label, num, bien, sideText, lerp, inter, foot, hinh, xuatTat, add, mul, dist, goc, mid, angleText }
  from 'file:///C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/scripts/anh/ve_hinh_lib.mjs'

const OUT = 'C:/Users/WBPC/AppData/Local/Temp/claude/s/697065144413/scratchpad/h8t4/hinh_G29'
const RED = (s) => `<g stroke="#d1495b">${s}</g>`
const diem = (pts) => pts.map(dot).join('')
// tên điểm: đặt tâm chữ cách p một đoạn d theo hướng deg (toán học: 0 = phải, 90 = lên)
const lab = (p, t, deg, d = 25) => label(P(p.x + d * Math.cos(deg * Math.PI / 180), p.y - d * Math.sin(deg * Math.PI / 180)), t, 0, 9)
const near = (a, b, e = 0.05, m = 'sai dữ kiện') => console.assert(Math.abs(a - b) < e, m, a, b)
const OPT = { pad: 44, padDuoi: 48 }
const S = (ox, oy, k) => (x, y) => P(ox + k * x, oy - k * y)
const cr = (a, b) => a.x * b.y - a.y * b.x
const sub = (a, b) => P(a.x - b.x, a.y - b.y)
const par = (a, b, c, d) => Math.abs(cr(sub(b, a), sub(d, c))) < 1e-6 * dist(a, b) * dist(c, d)
// mũi tên ký hiệu song song tại điểm lerp(a, b, t), hướng a→b (soát A)
const muiTen = (a, b, t = 0.5) => { const c = lerp(a, b, t), l = dist(a, b), dx = (b.x - a.x) / l, dy = (b.y - a.y) / l
  return `<path d="M ${(c.x - dx * 6 - dy * 6).toFixed(1)} ${(c.y - dy * 6 + dx * 6).toFixed(1)} L ${(c.x + dx * 2).toFixed(1)} ${(c.y + dy * 2).toFixed(1)} L ${(c.x - dx * 6 + dy * 6).toFixed(1)} ${(c.y - dy * 6 - dx * 6).toFixed(1)}" fill="none" stroke="#222" stroke-width="2"/>` }
const perp = (a, b, c, d) => Math.abs((b.x - a.x) * (d.x - c.x) + (b.y - a.y) * (d.y - c.y)) < 1e-6 * dist(a, b) * dist(c, d)

// ───────── 55: ABC vuông tại A, D ∈ AC, DE ⊥ BC, F = DE ∩ AB (F trên tia đối của tia AB) ─────────
{
  const s = S(80, 250, 54)
  const b = 3.2, c = 4.4, dd = 1.5
  const A = s(0, 0), B = s(0, b), C = s(c, 0), D = s(dd, 0)
  const E = foot(D, B, C), F = inter(D, add(D, P(b, -c)), A, B)
  near(dist(E, B) + dist(E, C), dist(B, C), 1e-6, 'E ∈ BC'); console.assert(perp(D, E, B, C), 'DE⊥BC')
  near(dist(F, D) + dist(D, E), dist(F, E), 1e-6, 'D nằm giữa F, E')
  const goc90 = [rightAngle(A, B, C, 14), rightAngle(E, D, C, 12)]
  const base = [seg(A, B), seg(A, C), seg(B, C), seg(F, A), seg(F, E)]
  const nhan = [lab(A, 'A', 215, 26), lab(B, 'B', 100, 24), lab(C, 'C', 20, 26), lab(D, 'D', 285, 26), lab(E, 'E', 35, 26), lab(F, 'F', 240, 26)]
  hinh('NDT-H3-55', [A, B, C, D, E, F], [base, goc90, diem([A, B, C, D, E, F]), nhan], OPT)
  // ý a: ∠DAF = ∠DEC = 90°, ∠ADF = ∠EDC (đối đỉnh)
  hinh('NDT-H3-55_a_lg', [A, B, C, D, E, F], [base, rightAngle(A, F, C, 14), rightAngle(E, D, C, 12), angleMark(D, A, F, 30, 1), angleMark(D, E, C, 30, 1), diem([A, B, C, D, E, F]), nhan], OPT)
  // ý b: ∠BAC = ∠DEC = 90°, góc C chung
  hinh('NDT-H3-55_b_lg', [A, B, C, D, E, F], [base, goc90, angleMark(C, B, A, 34, 1), diem([A, B, C, D, E, F]), nhan], OPT)
}

// ───────── 56: △ABC (3-4-5) ∽ △DEF theo đúng tỉ lệ; S_DEF = 4 ─────────
{
  const k1 = 38, k2 = k1 * Math.sqrt(6) / 3
  const A = P(60, 200), B = P(60, 200 - 3 * k1), C = P(60 + 4 * k1, 200)
  const ox = 60 + 4 * k1 + 80
  const D = P(ox, 200), E = P(ox, 200 - 3 * k2), F = P(ox + 4 * k2, 200)
  near(dist(D, E), Math.sqrt(6) * k1, 1e-6, 'DE'); near(dist(E, F) / dist(B, C), k2 / k1, 1e-9, 'EF'); near(dist(D, F) / dist(A, C), k2 / k1, 1e-9, 'DF')
  const o1 = [seg(A, B), seg(B, C), seg(C, A)], o2 = [seg(D, E), seg(E, F), seg(F, D)]
  const nh = [lab(A, 'A', 225, 24), lab(B, 'B', 100, 24), lab(C, 'C', 315, 26), lab(D, 'D', 225, 24), lab(E, 'E', 100, 24), lab(F, 'F', 315, 26)]
  const so = [sideText(A, B, '3', C, 22, 20), sideText(A, C, '4', B, 22, 20), sideText(B, C, '5', A, 20, 20), num(P((D.x + F.x) / 2 - 8, 200 + 54), 'S = 4 cm²', 0, 0, 20)]
  hinh('NDT-H3-56', [A, B, C, D, E, F, P(F.x, 200 + 50)], [o1, o2, diem([A, B, C, D, E, F]), nh, so], { pad: 40, padDuoi: 56 })
}

// ───────── 57: vuông tại A, AH ⊥ BC, BH = 5,4, HC = 9,6 (đúng tỉ lệ 9-12-15, AH = 7,2) ─────────
{
  const s = S(60, 290, 30)
  const A = s(0, 0), B = s(0, 9), C = s(12, 0)
  const H = foot(A, B, C)
  near(dist(B, H) / 30, 5.4, 1e-6, 'BH=5,4'); near(dist(H, C) / 30, 9.6, 1e-6, 'HC=9,6'); near(dist(A, H) / 30, 7.2, 1e-6, 'AH=7,2')
  const nh = [lab(A, 'A', 215, 26), lab(B, 'B', 100, 24), lab(C, 'C', 20, 26), lab(H, 'H', 60, 24)]
  hinh('NDT-H3-57', [A, B, C, H], [seg(A, B), seg(A, C), seg(B, C), seg(A, H), rightAngle(A, B, C, 14), rightAngle(H, A, C, 12),
    sideText(B, H, '5,4', A, 22, 20), sideText(H, C, '9,6', A, 24, 20), diem([A, B, C, H]), nh], OPT)
}

// ───────── 58: hai tam giác nhọn ABC, A′B′C′ có đường cao AH, A′H′ (A′H′/A′B′ = AH/AB, A′H′/A′C′ = AH/AC) ─────────
{
  const k = 42, s = S(50, 220, k)
  const B = s(0, 0), C = s(5, 0), A = s(1.5, 3.4)
  const H = foot(A, B, C)
  const q = 0.72, ox = 50 + 5 * k + 100
  const mk = (p) => P(ox + (p.x - B.x) * q, 220 + (p.y - B.y) * q)
  const B1 = mk(B), C1 = mk(C), A1 = mk(A), H1 = foot(A1, B1, C1)
  near(dist(A1, H1) / dist(A1, B1), dist(A, H) / dist(A, B), 1e-9, 'tỉ lệ 1'); near(dist(A1, H1) / dist(A1, C1), dist(A, H) / dist(A, C), 1e-9, 'tỉ lệ 2')
  const t1 = [seg(A, B), seg(B, C), seg(C, A), seg(A, H), rightAngle(H, A, C, 12)], t2 = [seg(A1, B1), seg(B1, C1), seg(C1, A1), seg(A1, H1), rightAngle(H1, A1, C1, 10)]
  const nh = [lab(A, 'A', 90, 24), lab(B, 'B', 225, 26), lab(C, 'C', 315, 26), lab(H, 'H', 270, 24), lab(A1, 'A′', 90, 26), lab(B1, 'B′', 225, 28), lab(C1, 'C′', 315, 28), lab(H1, 'H′', 270, 26)]
  const pts = [A, B, C, A1, B1, C1]
  hinh('NDT-H3-58', pts, [t1, t2, diem([A, B, C, H, A1, B1, C1, H1]), nh], OPT)
  hinh('NDT-H3-58_b_lg', pts, [t1, t2, angleMark(B, A, C, 30, 1), angleMark(B1, A1, C1, 26, 1), angleMark(C, B, A, 30, 2), angleMark(C1, B1, A1, 26, 2), diem([A, B, C, H, A1, B1, C1, H1]), nh], OPT)
}

// ───────── 59: nhọn ABC, BD, CE đường cao, H, M = AH ∩ BC ─────────
{
  const k = 52, s = S(60, 250, k)
  const B = s(0, 0), C = s(5.2, 0), A = s(1.6, 3.8)
  const D = foot(B, A, C), E = foot(C, A, B), H = inter(B, D, C, E), M = inter(A, H, B, C)
  console.assert(perp(A, M, B, C), 'AM⊥BC'); near(dist(M, H) * dist(M, A), dist(M, B) * dist(M, C), 1e-6, 'MH·MA=MB·MC')
  const base = [seg(A, B), seg(B, C), seg(C, A), seg(B, D), seg(C, E), seg(A, M)]
  const nh = [lab(A, 'A', 90, 24), lab(B, 'B', 225, 26), lab(C, 'C', 315, 26), lab(D, 'D', 25, 26), lab(E, 'E', 155, 26), lab(H, 'H', 300, 22), lab(M, 'M', 270, 24)]
  const dd = [A, B, C, D, E, H, M]
  hinh('NDT-H3-59', dd, [base, rightAngle(D, B, A, 12), rightAngle(E, C, A, 12), diem(dd), nh], OPT)
  hinh('NDT-H3-59_lg', dd, [base, rightAngle(D, B, A, 12), rightAngle(E, C, A, 12), rightAngle(M, A, C, 12), angleMark(B, M, H, 34, 1), angleMark(A, M, C, 40, 1), diem(dd), nh], OPT)
}

// ───────── 60: ABC vuông tại A, D ∈ AC, d qua C ∥ BD, BE ⊥ d tại E; (lời giải: BF ∥ AC, F ∈ d) ─────────
{
  const k = 56, s = S(60, 300, k)
  const b = 3.4, c = 5, dd = 2.2
  const A = s(0, 0), B = s(0, b), C = s(c, 0), D = s(dd, 0)
  const dv = sub(D, B), E = foot(B, C, add(C, dv))
  const F = inter(B, add(B, P(1, 0)), C, add(C, dv))
  console.assert(par(B, D, C, E) && perp(B, E, C, E), 'd∥BD, BE⊥d'); near(dist(F, B), dist(D, C), 1e-6, 'BF=DC')
  console.assert(Math.abs(dist(E, F) + dist(F, C) - dist(E, C)) < 1e-6, 'F nằm giữa E, C')
  const Cx = add(C, mul(sub(C, E), 0.22))                              // phần kéo dài của d qua C
  const base = [seg(A, B), seg(A, C), seg(B, D), seg(B, E), seg(E, Cx), muiTen(B, D, 0.5), muiTen(E, C, 0.72)]
  const nh = [lab(A, 'A', 215, 26), lab(B, 'B', 150, 26), lab(C, 'C', 345, 26), lab(D, 'D', 270, 24), lab(E, 'E', 90, 24), label(add(Cx, P(14, 4)), 'd', 0, 8)]
  const pts = [A, B, C, D, E, Cx]
  hinh('NDT-H3-60', pts, [base, rightAngle(A, B, C, 14), rightAngle(E, B, C, 12), diem([A, B, C, D, E]), nh], OPT)
  hinh('NDT-H3-60_lg', [...pts, F], [base, RED(segDash(B, F)), rightAngle(A, B, C, 14), rightAngle(E, B, C, 12),
    angleMark(D, A, B, 28, 1), angleMark(F, E, B, 28, 1), tick(D, C, 1, 0.5), tick(B, F, 1, 0.5),
    diem([A, B, C, D, E, F]), nh, lab(F, 'F', 25, 24)], OPT)
}

// ───────── 61: hình bình hành ABCD (AC chéo lớn), CE ⊥ AB, CF ⊥ AD; (lời giải: BG ⊥ AC) ─────────
{
  const k = 58, s = S(50, 290, k)
  const A = s(0, 0), D = s(4.6, 0), B = s(1.4, 2.6), C = add(B, sub(D, A))
  const E = foot(C, A, B), F = foot(C, A, D), G = foot(B, A, C)
  near(dist(A, B) * dist(A, E) + dist(A, D) * dist(A, F), dist(A, C) ** 2, 1e-6 * dist(A, C) ** 2, 'AB·AE+AD·AF=AC²')
  const base = [seg(A, E), seg(A, F), seg(B, C), seg(C, D), seg(A, C), seg(C, E), seg(C, F), rightAngle(E, A, C, 12), rightAngle(F, A, C, 12)]
  const nh = [lab(A, 'A', 215, 26), lab(B, 'B', 150, 26), lab(C, 'C', 45, 26), lab(D, 'D', 270, 24), lab(E, 'E', 110, 26), lab(F, 'F', 315, 26)]
  const pts = [A, B, C, D, E, F]
  hinh('NDT-H3-61', pts, [base, diem(pts), nh], OPT)
  const O = mid(A, C)                                                  // soát A: lời giải dùng O = giao hai đường chéo
  near(dist(O, B), dist(O, D), 1e-9, 'O trung điểm BD'); console.assert(dist(A, C) > dist(B, D), 'AC chéo lớn')
  hinh('NDT-H3-61_lg', [...pts, G], [base, RED(segDash(B, G) + segDash(B, D)), rightAngle(G, B, C, 11), angleMark(A, B, C, 40, 1), angleMark(C, B, A, 34, 2), angleMark(A, C, F, 40, 2),
    diem([...pts, G, O]), nh, lab(G, 'G', 290, 24), lab(O, 'O', 80, 22)], OPT)
}

// ───────── 62: hình thang ABCD (AB ∥ CD, AB = m < CD = n), PQ ∥ AB, S_ABQP = S_PQCD; (lời giải: M = AD ∩ BC) ─────────
{
  const k = 60, s = S(50, 330, k)
  const m = 2.2, n = 4.6, h = 2.6
  const D = s(0, 0), C = s(n, 0), A = s(0.7, h), B = s(0.7 + m, h)
  const PQ = Math.sqrt((m * m + n * n) / 2), t = (PQ - m) / (n - m)
  const Pp = lerp(A, D, t), Q = lerp(B, C, t)
  near(dist(Pp, Q) / k, PQ, 1e-6, 'PQ'); console.assert(par(A, B, Pp, Q) && par(Pp, Q, D, C), 'PQ ∥ AB ∥ CD')
  const sa = (m + PQ) / 2 * (t * h), sb = (PQ + n) / 2 * ((1 - t) * h); near(sa, sb, 1e-9, 'S_ABQP = S_PQCD')
  const M = inter(A, D, B, C)
  const base = [seg(A, B), seg(B, C), seg(C, D), seg(D, A), seg(Pp, Q), muiTen(A, B), muiTen(Pp, Q), muiTen(D, C)]
  const nh = [lab(A, 'A', 135, 26), lab(B, 'B', 45, 26), lab(C, 'C', 315, 26), lab(D, 'D', 225, 26), lab(Pp, 'P', 180, 24), lab(Q, 'Q', 0, 24)]
  const ten = [bien(P((A.x + B.x) / 2, A.y - 22), 'm', 0, 8, 22), bien(P((D.x + C.x) / 2, D.y + 32), 'n', 0, 8, 22)]
  hinh('NDT-H3-62', [A, B, C, D], [base, diem([A, B, C, D, Pp, Q]), nh, ten], OPT)
  hinh('NDT-H3-62_lg', [A, B, C, D, M], [base, RED(segDash(A, M) + segDash(B, M)), diem([A, B, C, D, Pp, Q, M]), nh, lab(M, 'M', 90, 24)], OPT)
}

// ───────── 63: nhọn ABC, ∠A = 60°, BD, CE đường cao ─────────
{
  const k = 52, s = S(60, 270, k)
  const AB = 5.4, AC = 4.4, BC = Math.sqrt(AB * AB + AC * AC - AB * AC)
  const cB = (AB * AB + BC * BC - AC * AC) / (2 * AB * BC)
  const B = s(0, 0), C = s(BC, 0), A = s(AB * cB, AB * Math.sqrt(1 - cB * cB))
  near(goc(A, B, C), 60, 1e-6, '∠A=60'); console.assert(goc(B, A, C) < 89 && goc(C, A, B) < 89, 'nhọn')
  const D = foot(B, A, C), E = foot(C, A, B)
  near(dist(A, D), dist(A, B) / 2, 1e-6, 'AD=AB/2'); near(dist(A, E), dist(A, C) / 2, 1e-6, 'AE=AC/2')
  const base = [seg(A, B), seg(B, C), seg(C, A), seg(B, D), seg(C, E), seg(D, E), rightAngle(D, B, A, 11), rightAngle(E, C, A, 11)]
  const nh = [lab(A, 'A', 80, 26), lab(B, 'B', 225, 26), lab(C, 'C', 315, 26), lab(D, 'D', 20, 26), lab(E, 'E', 160, 26)]
  const pts = [A, B, C, D, E]
  hinh('NDT-H3-63', pts, [base, angleMark(A, B, C, 36, 1), angleText(A, B, C, '60°', 66, 18), diem(pts), nh], OPT)
  hinh('NDT-H3-63_lg', pts, [base, angleMark(A, B, C, 36, 1), angleText(A, B, C, '60°', 66, 18), angleMark(B, A, D, 36, 1), angleText(B, A, D, '30°', 62, 16),
    angleMark(C, A, E, 36, 1), angleText(C, A, E, '30°', 62, 16), diem(pts), nh], OPT)
}

await xuatTat(OUT)
