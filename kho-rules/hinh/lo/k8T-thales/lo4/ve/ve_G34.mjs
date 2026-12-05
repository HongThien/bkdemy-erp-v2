// ve_G34.mjs — hình VHB2 §18: VD41, VD42, 268, 269, 270, 272, 273 (trạm G34; 271 → DE_SAU không vẽ).
// Chạy: node ve_G34.mjs  → hinh_G34\
import { P, seg, segDash, tick, angleMark, rightAngle, dot, label, labelOut, num, bien, lerp, inter, foot, hinh, xuatTat, add, vec, mul, dist, goc, trongTam }
  from 'file:///C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/scripts/anh/ve_hinh_lib.mjs'

const OUT = 'C:/Users/WBPC/AppData/Local/Temp/claude/s/697065144413/scratchpad/h8t4/hinh_G34'
const diem = (pts) => pts.map(dot).join('')
const lb = (p, t, from, d = 24) => labelOut(p, t, from, d)
const ro = (s) => `<g stroke="#d1495b">${s}</g>`            // nét thêm của lời giải: đứt đỏ
const rd = (a, b) => ro(segDash(a, b))
const near = (a, b, e = 0.05, m = 'sai dữ kiện') => console.assert(Math.abs(a - b) < e, m, a, b)
const OPT = { pad: 44, padDuoi: 52 }
const S = (k, ox, oy) => (x, y) => P(ox + k * x, oy - k * y)          // toạ độ toán học (y hướng lên) → màn hình
const par = (a, b, c, d) => Math.abs((b.x - a.x) * (d.y - c.y) - (b.y - a.y) * (d.x - c.x)) < 1e-6 * dist(a, b) * dist(c, d)
const area = (...p) => Math.abs(p.reduce((s, q, i) => s + (q.x * p[(i + 1) % p.length].y - q.y * p[(i + 1) % p.length].x), 0)) / 2

// ───────── VD41: hình vuông MNPQ nội tiếp tam giác ABC (B, C nhọn), BC=a, AH=h ─────────
{
  const s = S(40, 60, 300)
  const a = 10, h = 6, xH = 3.5, x = a * h / (a + h)
  const B = s(0, 0), C = s(a, 0), A = s(xH, h), H = s(xH, 0)
  const M = lerp(B, A, x / h), N = lerp(C, A, x / h), Q = P(M.x, B.y), Pp = P(N.x, B.y)
  const K = inter(A, H, M, N)
  near(dist(M, N) / 40, x, 1e-6, 'cạnh MN'); near(dist(M, Q) / 40, x, 1e-6, 'MQ'); near(dist(N, Pp) / 40, x, 1e-6, 'NP'); near(dist(K, H) / 40, x, 1e-6, 'KH')
  console.assert(par(M, N, B, C), 'MN//BC')
  const goc90 = [rightAngle(H, A, C, 11), rightAngle(Q, M, B, 11), rightAngle(Pp, N, C, 11)]
  const co = [seg(A, B), seg(B, C), seg(C, A), seg(M, N), seg(M, Q), seg(N, Pp), seg(A, H)]
  const G = trongTam([A, B, C])
  const nhan = [label(A, 'A', 0, -14), lb(B, 'B', G, 22), lb(C, 'C', G, 22), label(H, 'H', 0, 30), label(Q, 'Q', -2, 30), label(Pp, 'P', 2, 30), label(M, 'M', -20, -2), label(N, 'N', 22, -2)]
  hinh('VHB2-VD41', [A, B, C], [co, goc90, diem([A, B, C, H, M, N, Q, Pp]), nhan], OPT)
  hinh('VHB2-VD41_lg', [A, B, C], [co, goc90, tick(N, Pp, 1, 0.5), tick(K, H, 1, 0.5), rightAngle(K, H, N, 11), diem([A, B, C, H, M, N, Q, Pp, K]),
    label(A, 'A', 0, -14), lb(B, 'B', G, 22), lb(C, 'C', G, 22), label(H, 'H', 0, 30), label(Q, 'Q', -2, 30), label(Pp, 'P', 2, 30), label(M, 'M', -20, -2), label(N, 'N', 22, -2), label(K, 'K', -16, -12)], OPT)
}

// ───────── VD42: hình bình hành AEDF nội tiếp tam giác ABC; S_EBD=3, S_FDC=12 ─────────
{
  const s = S(40, 50, 330)
  const A = s(4, 7.5), B = s(0, 0), C = s(11, 0)
  const D = lerp(B, C, 1 / 3), E = lerp(B, A, 1 / 3), F = lerp(C, A, 2 / 3)
  console.assert(par(E, D, A, F) && par(D, F, A, E), 'AEDF hbh')
  const sc = 27 / area(A, B, C)
  near(area(E, B, D) * sc, 3, 1e-6, 'S_EBD'); near(area(F, D, C) * sc, 12, 1e-6, 'S_FDC'); near(area(A, E, D, F) * sc, 12, 1e-6, 'S_AEDF')
  const G = trongTam([A, B, C])
  const co = [seg(A, B), seg(B, C), seg(C, A), seg(E, D), seg(D, F), tick(A, E, 1), tick(F, D, 1), tick(A, F, 2), tick(E, D, 2)]
  const sa = (p, t) => num(p, t, 0, 6, 20)
  const t1 = trongTam([E, B, D]), t2 = trongTam([F, D, C])
  hinh('VHB2-VD42', [A, B, C], [co, diem([A, B, C, D, E, F]),
    label(A, 'A', 0, -14), lb(B, 'B', G, 22), lb(C, 'C', G, 22), lb(D, 'D', A, 24), lb(E, 'E', G, 22), lb(F, 'F', G, 22),
    sa(P(t1.x - 4, t1.y), '3 cm²'), sa(P(t2.x, t2.y), '12 cm²')], OPT)
}

// ───────── 268: hình thang AB=8, CD=12 (AB ∥ CD) ─────────
{
  const k = 36, s = S(k, 70, 300)
  const D = s(0, 0), C = s(12, 0), A = s(1, 7), B = s(9, 7)
  near(dist(A, B) / k, 8, 1e-6, 'AB=8'); near(dist(C, D) / k, 12, 1e-6, 'CD=12'); console.assert(par(A, B, D, C), 'AB//CD')
  const co = [seg(A, B), seg(B, C), seg(C, D), seg(D, A)]
  const G = trongTam([A, B, C, D])
  const dd = [label(A, 'A', -12, -12), label(B, 'B', 12, -12), lb(C, 'C', G, 24), lb(D, 'D', G, 24), num(mid2(A, B), '8 cm', 0, -12, 20), num(mid2(D, C), '12 cm', 0, 34, 20)]
  hinh('VHB2-268', [A, B, C, D], [co, diem([A, B, C, D]), dd], OPT)
  // lời giải: M ∈ tia đối BA, BM=2,4 ; E = DM ∩ BC ; H, K hình chiếu của E trên AB, CD
  const M = s(9 + 2.4, 7), E = inter(D, M, B, C), Hh = P(E.x, B.y), Kk = P(E.x, D.y)
  near(area(D, E, C), area(A, B, C, D) / 2, 1e-6, 'S_DEC = nửa'); near(Math.abs(E.y - D.y) / k, 35 / 6, 1e-6, 'h2')
  const dd2 = [label(A, 'A', -12, -12), label(B, 'B', -6, -14), label(M, 'M', 14, -12), lb(C, 'C', G, 24), lb(D, 'D', G, 24), label(E, 'E', 26, 24), label(Hh, 'H', 6, -14), label(Kk, 'K', 0, 32)]
  hinh('VHB2-268_lg', [A, B, C, D, M], [co, ro(segDash(B, M)), ro(segDash(D, M)), ro(segDash(Hh, Kk)), rightAngle(Hh, M, Kk, 10), rightAngle(Kk, C, Hh, 10),
    diem([A, B, C, D, M, E, Hh, Kk]), dd2], OPT)
}
function mid2(a, b) { return P((a.x + b.x) / 2, (a.y + b.y) / 2) }

// ───────── 269: hình thang ABCD, O = AD ∩ BC, M ∈ AB, G = OA ∩ CM, H = OB ∩ DM ─────────
{
  const k = 34, s = S(k, 150, 400)
  const D = s(0, 0), C = s(10, 0), O = s(4.2, 9)
  const A = lerp(D, O, 4 / 9), B = lerp(C, O, 4 / 9), M = lerp(A, B, 0.42)
  console.assert(par(A, B, D, C), 'AB//CD')
  const G = inter(O, A, C, M), Hh = inter(O, B, D, M)
  const I = inter(C, M, O, P(O.x + 1, O.y)), K = inter(D, M, O, P(O.x + 1, O.y))
  // kiểm: tổng OG/GD + OH/HC = AB/(CD−AB)
  near(dist(O, G) / dist(G, D) + dist(O, Hh) / dist(Hh, C), dist(A, B) / (dist(C, D) - dist(A, B)), 1e-9, 'tổng không đổi')
  near(dist(I, K) / dist(C, D), Math.abs(A.y - O.y) / Math.abs(D.y - A.y), 1e-9, 'IK/CD=h1/h2')
  const co = [seg(O, D), seg(O, C), seg(A, B), seg(D, C), seg(C, G), seg(D, Hh)]
  const G0 = trongTam([A, B, C, D])
  const nhan = [lb(O, 'O', G0, 24), lb(D, 'D', G0, 24), lb(C, 'C', G0, 24), label(A, 'A', -22, 6), label(B, 'B', 22, 6), label(M, 'M', 0, 30), label(G, 'G', -20, -2), label(Hh, 'H', 20, -2)]
  hinh('VHB2-269', [O, D, C], [co, diem([O, D, C, A, B, M, G, Hh]), nhan], OPT)
  hinh('VHB2-269_lg', [O, D, C, I, K], [co, rd(G, I), rd(Hh, K), rd(I, K), diem([O, D, C, A, B, M, G, Hh, I, K]),
    lb(O, 'O', G0, 22), lb(D, 'D', G0, 24), lb(C, 'C', G0, 24), label(A, 'A', -22, 8), label(B, 'B', 22, 8), label(M, 'M', 0, 30), label(G, 'G', 28, 0), label(Hh, 'H', -22, 6), lb(I, 'I', O, 22), lb(K, 'K', O, 22)], OPT)
}

// ───────── 270: a ∥ b ∥ c ; A ∈ a, B ∈ b, M ∈ c ; B' = MA ∩ b, A' = MB ∩ a ─────────
{
  const k = 38, s = S(k, 70, 320)
  const yb = 2.2, yc = 4.2
  const A = s(1, 0), B = s(7, yb), M = s(3.2, yc)
  const Bp = inter(M, A, s(0, yb), s(1, yb)), Ap = inter(M, B, s(0, 0), s(1, 0))
  const x0 = -0.2, x1 = 12.2
  const dA = [seg(s(x0, 0), s(x1, 0)), seg(s(x0, yb), s(x1, yb)), seg(s(x0, yc), s(x1, yc))]
  const O = inter(A, B, Ap, Bp)
  const h1 = yc, h2 = yc - yb
  near(dist(O, A) / dist(O, B), h1 / h2, 1e-9, 'OA/OB=h1/h2'); near(dist(A, Ap) / dist(B, Bp), h1 / h2, 1e-9, 'AA′/BB′')
  const co = [...dA, seg(M, A), seg(M, Ap)]
  const nhan = [label(s(x0, 0), 'a', -16, 8), label(s(x0, yb), 'b', -16, 8), label(s(x0, yc), 'c', -16, 8),
    label(A, 'A', -4, 30), label(Ap, 'A′', 4, 30), label(B, 'B', 14, -10), label(Bp, 'B′', -22, -8), label(M, 'M', 0, -14)]
  const pts = [s(x0, 0), s(x1, 0), s(x1, yc), s(x0, yc), M, A, Ap]
  hinh('VHB2-270', pts, [co, diem([A, Ap, B, Bp, M]), nhan], OPT)
  const Pq = P(M.x, A.y), Qq = P(M.x, B.y)
  hinh('VHB2-270_lg', pts, [co, rd(A, B), rd(Ap, Bp), rd(M, Pq), rightAngle(Pq, M, A, 10), rightAngle(Qq, M, B, 10), diem([A, Ap, B, Bp, M, O, Pq, Qq]),
    ...nhan.slice(0, 3), label(A, 'A', -4, 30), label(Ap, 'A′', 4, 30), label(B, 'B', 18, -10), label(Bp, 'B′', -24, -8), label(M, 'M', 0, -14),
    label(O, 'O', 4, 28), label(Pq, 'P', 0, 30), label(Qq, 'Q', 24, -14)], OPT)
}

// ───────── 272: tam giác ABC, AH=16, HB:HC=1:8, MN ∥ AH chia đôi diện tích (MN=12) ─────────
{
  const k = 13, s = S(k, 70, 320)
  const x = 3
  const H = s(0, 0), B = s(-x, 0), C = s(8 * x, 0), A = s(0, 16)
  const M = s(8 * x * (1 - 3 / 4), 0), N = inter(A, C, M, P(M.x, M.y - 1))
  near(dist(M, N) / k, 12, 1e-6, 'MN=12'); near(area(N, M, C), area(A, B, C) / 2, 1e-6, 'S_NMC = nửa')
  const co = [seg(A, B), seg(B, C), seg(C, A), seg(A, H), rightAngle(H, A, C, 11)]
  const G = trongTam([A, B, C])
  const nhan = [label(A, 'A', 0, -14), lb(B, 'B', G, 24), lb(C, 'C', G, 24), label(H, 'H', 0, 30), num(P(H.x + 20, (A.y + H.y) / 2), '16', 0, 6, 20)]
  hinh('VHB2-272', [A, B, C], [co, diem([A, B, C, H]), nhan], OPT)
  hinh('VHB2-272_lg', [A, B, C], [co, rd(M, N), rightAngle(M, N, C, 11), diem([A, B, C, H, M, N]),
    label(A, 'A', 0, -14), lb(B, 'B', G, 24), lb(C, 'C', G, 24), label(H, 'H', -4, 30), num(P(H.x + 20, (A.y + H.y) / 2), '16', 0, 6, 20), label(M, 'M', 4, 30), label(N, 'N', 20, -6)], OPT)
}

// ───────── 273: hình thang ABCD, AB=b, CD=a (a>b), MN ∥ đáy chia đôi diện tích ─────────
{
  const k = 28, s = S(k, 90, 330)
  const a = 10, b = 4, h = 6
  const D = s(0, 0), C = s(a, 0), A = s(1.5, h), B = s(1.5 + b, h)
  const MNv = Math.sqrt((a * a + b * b) / 2), y = (a - MNv) * h / (a - b)
  const M = lerp(D, A, y / h), N = lerp(C, B, y / h)
  console.assert(par(M, N, A, B), 'MN//AB'); near(dist(M, N) / k, MNv, 1e-9, 'MN'); near(area(A, B, N, M), area(A, B, C, D) / 2, 1e-6, 'chia đôi')
  const O = inter(A, D, B, C)
  const co = [seg(A, B), seg(B, C), seg(C, D), seg(D, A), seg(M, N)]
  const G = trongTam([A, B, C, D])
  const nhan = [lb(A, 'A', G, 24), lb(B, 'B', G, 24), lb(C, 'C', G, 24), lb(D, 'D', G, 24), label(M, 'M', -20, 4), label(N, 'N', 20, 4),
    bien(mid2(A, B), 'b', 0, -14), bien(mid2(D, C), 'a', 0, 40)]
  hinh('VHB2-273', [A, B, C, D], [co, diem([A, B, C, D, M, N]), nhan], OPT)
  hinh('VHB2-273_lg', [O, C, D], [co, rd(A, O), rd(B, O), diem([A, B, C, D, M, N, O]),
    lb(A, 'A', G, 24), lb(B, 'B', G, 24), lb(C, 'C', G, 24), lb(D, 'D', G, 24), label(M, 'M', -20, 4), label(N, 'N', 20, 4), lb(O, 'O', G, 24),
    bien(mid2(A, B), 'b', 0, -14), bien(mid2(D, C), 'a', 0, 40), bien(mid2(M, N), 'x', 0, 24)], OPT)
}

await xuatTat(OUT)
