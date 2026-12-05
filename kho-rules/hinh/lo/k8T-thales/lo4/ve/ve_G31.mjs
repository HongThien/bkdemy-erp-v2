// ve_G31.mjs — hình VHB2 §16 bài tập 238, 240, 241, 242, 243, 245, 246 (trạm G31; 239 → DE_SAU, 244 → TRUNG: không vẽ).
// Chạy: node ve_G31.mjs   → ..\hinh_G31\      Quy ước trong tệp này: arc(p, v, q, r, n) = cung góc ∠pvq (đỉnh Ở GIỮA); ang3 cũng vậy.
import { P, seg, segDash, tick, angleMark, rightAngle, dot, label, labelOut, num, bien, lerp, inter, foot, mid, hinh, xuatTat, add, mul, dist, goc, trongTam }
  from 'file:///C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/scripts/anh/ve_hinh_lib.mjs'

const OUT = 'C:/Users/WBPC/AppData/Local/Temp/claude/s/697065144413/scratchpad/h8t4/hinh_G31'
const diem = (pts) => pts.map(dot).join('')
const lb = (p, t, from, d = 24) => labelOut(p, t, from, d)
const near = (a, b, e = 0.05, m = 'sai dữ kiện') => console.assert(Math.abs(a - b) < e, m, a, b)
const ang3 = (p, v, q) => goc(v, p, q)                                   // ∠pvq
const arc = (p, v, q, r, n = 1) => angleMark(v, p, q, r, n)             // cung ∠pvq
const ra = (p, v, q, s = 12) => rightAngle(v, p, q, s)                   // ô vuông ∠pvq
const unit = (v) => { const l = Math.hypot(v.x, v.y); return P(v.x / l, v.y / l) }
const sub = (a, b) => P(a.x - b.x, a.y - b.y)
const OPT = { pad: 44, padDuoi: 52 }
const dutDo = (...pq) => `<g stroke="#d1495b">${pq.map(([a, b]) => segDash(a, b)).join('')}</g>`
const S = (k, ox, oy) => (x, y) => P(ox + k * x, oy - k * y)

// ───────── 238 ─────────  ΔABC vuông tại A (AB đứng, AC ngang), D ∈ CB, CD = CA, E đối xứng D qua C
{
  const s = S(55, 60, 250), c = 3.2, b = 4.2
  const A = s(0, 0), B = s(0, c), C = s(b, 0)
  const u = unit(sub(B, C)), D = add(C, mul(u, b * 55)), E = sub(C, mul(u, b * 55))
  near(dist(C, D) / 55, b, 1e-9); near(dist(C, E) / 55, b, 1e-9); near(ang3(B, A, C), 90, 1e-6)
  const G = trongTam([A, B, C])
  const nhan = [label(A, 'A', -20, 8), lb(B, 'B', G, 24), label(C, 'C', 18, -10), label(D, 'D', 18, -8), lb(E, 'E', G, 24)]
  const hh = [seg(A, B), seg(A, C), seg(B, E), seg(A, D), seg(A, E), tick(C, A, 1, 0.5), tick(C, D, 1, 0.5), tick(C, E, 1, 0.5)]
  hinh('VHB2-238', [A, B, E, C, D], [hh, ra(B, A, C, 14), diem([A, B, C, D, E]), nhan], OPT)
  // lời giải ý a: ∠BAD = ∠CAE = ∠CEA, ∠DAE vuông
  hinh('VHB2-238_a_lg', [A, B, E, C, D], [hh, ra(B, A, C, 14), ra(D, A, E, 26),
    arc(B, A, D, 34, 1), arc(C, A, E, 40, 1), arc(A, E, C, 44, 1), diem([A, B, C, D, E]), nhan], OPT)
}

// ───────── 240 ─────────  B = 2C; lg có D trên tia đối BA, BD = BC
{
  const c = 4, a = 5, b = Math.sqrt(c * (c + a))
  const cosB = (a * a + c * c - b * b) / (2 * a * c)
  const mk = (k, ox, oy) => { const s = S(k, ox, oy); return { B: s(0, 0), C: s(a, 0), A: s(c * cosB, c * Math.sqrt(1 - cosB * cosB)) } }
  { const { A, B, C } = mk(56, 60, 250), G = trongTam([A, B, C])
    near(ang3(A, B, C), 2 * ang3(A, C, B), 1e-6, 'B=2C')
    hinh('VHB2-240', [A, B, C], [seg(A, B), seg(B, C), seg(C, A), arc(A, B, C, 26, 2), arc(A, C, B, 30, 1),
      diem([A, B, C]), label(A, 'A', 6, -16), lb(B, 'B', G, 24), lb(C, 'C', G, 24)], OPT) }
  for (const kieu of ['a', 'b']) {
    const { A, B, C } = mk(34, 150, 150), G = trongTam([A, B, C])
    const D = add(B, mul(unit(sub(B, A)), dist(B, C)))
    near(dist(B, D), dist(B, C), 1e-6); near(ang3(A, D, C), ang3(A, C, B), 1e-6, 'ADC=ACB')
    const G2 = trongTam([A, B, C, D])
    const so = kieu === 'a'
      ? [num(mid(A, B), '4', -22, 6, 20), num(mid(B, C), '5', 0, 26, 20)]
      : [bien(mid(A, B), 'c', -20, 6, 22), bien(mid(B, C), 'a', 0, 26, 22), bien(mid(A, C), 'b', 20, 0, 22)]
    hinh(`VHB2-240_${kieu}_lg`, [A, B, C, D], [seg(A, B), seg(B, C), seg(C, A), dutDo([B, D], [C, D]),
      tick(B, C, 1, 0.5), tick(B, D, 1, 0.5),
      arc(A, B, C, 24, 2), arc(A, C, B, 30, 1), arc(A, D, C, 40, 1),
      diem([A, B, C, D]), label(A, 'A', 6, -16), lb(B, 'B', G2, 26), lb(C, 'C', G2, 24), lb(D, 'D', G2, 26), so], { pad: 40, padDuoi: 46 })
  }
}

// ───────── 241 ─────────  ΔABC cân tại A, BC = 5, AC = 20, phân giác BD
{
  const k = 16, s = S(k, 70, 40), h = Math.sqrt(400 - 6.25)
  const A = s(0, 0), B = s(-2.5, -h), C = s(2.5, -h)
  const D = lerp(C, A, 4 / 20)                        // DC = 4 (tính chất đường phân giác: DA/DC = BA/BC = 4)
  let lo = 0, hi = 1; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2, d = lerp(A, C, m); (ang3(A, B, d) < ang3(d, B, C) ? lo = m : hi = m) }
  near(dist(D, lerp(A, C, (lo + hi) / 2)) / k, 0, 1e-4, 'BD phân giác')
  const G = trongTam([A, B, C])
  const nhan = [label(A, 'A', 0, -14), lb(B, 'B', G, 22), lb(C, 'C', G, 22), label(D, 'D', 18, 6)]
  const chung = [seg(A, B), seg(B, C), seg(C, A), seg(B, D), tick(A, B, 1, 0.5), tick(A, C, 1, 0.3),
    arc(A, B, D, 26, 1), arc(D, B, C, 34, 1), diem([A, B, C, D])]
  hinh('VHB2-241', [A, B, C], [chung, nhan, num(mid(B, C), '5', 0, 26, 20), num(mid(A, C), '20', 22, 0, 20)], { pad: 40, padDuoi: 48 })
  // lg: phân giác CE của ΔCBD (E ∈ BD), EB = EC
  const E = lerp(B, D, 5 / 9)
  near(ang3(D, C, E), ang3(E, C, B), 1e-6, 'CE phân giác'); near(ang3(E, C, B), ang3(C, B, D), 1e-6, 'ECB=CBD'); near(dist(E, B), dist(E, C), 1e-6, 'EB=EC')
  hinh('VHB2-241_lg', [A, B, C], [seg(A, B), seg(B, C), seg(C, A), seg(B, D), dutDo([C, E]),
    tick(A, B, 1, 0.5), tick(A, C, 1, 0.3),
    arc(A, B, D, 26, 1), arc(D, B, C, 34, 1), arc(D, C, E, 18, 1), arc(E, C, B, 26, 1),
    tick(E, B, 2, 0.5), tick(E, C, 2, 0.5),
    diem([A, B, C, D, E]), nhan.slice(0, 3), label(D, 'D', 18, 6), label(E, 'E', -14, -8)], { pad: 40, padDuoi: 48 })
}

// ───────── 242 ─────────  K = giao hai phân giác NGOÀI tại B, C; đường qua K vuông góc AK cắt AB, AC ở D, E
{
  const B0 = P(0, 0), C0 = P(4.2, 0), A0 = P(0.5, 4.8)
  const bisOut = (v, p, q) => { const u1 = unit(sub(p, v)), u2 = unit(sub(q, v)); return add(v, unit(P(u1.x - u2.x, u1.y - u2.y))) }
  const K0 = inter(B0, bisOut(B0, A0, C0), C0, bisOut(C0, A0, B0))
  const nrm = P(-(K0.y - A0.y), K0.x - A0.x)
  const D0 = inter(A0, B0, K0, add(K0, nrm)), E0 = inter(A0, C0, K0, add(K0, nrm))
  const xs = [A0, B0, C0, K0, D0, E0].map((p) => p.x), ys = [A0, B0, C0, K0, D0, E0].map((p) => p.y)
  console.log('242 khung toán học', Math.min(...xs).toFixed(2), Math.max(...xs).toFixed(2), Math.min(...ys).toFixed(2), Math.max(...ys).toFixed(2))
  const k = 34, minx = Math.min(...xs), maxy = Math.max(...ys), s = (p) => P(60 + k * (p.x - minx), 40 + k * (maxy - p.y))
  const [A, B, C, K, D, E] = [A0, B0, C0, K0, D0, E0].map(s)
  near(dist(D, K), dist(E, K), 1e-6, 'KD=KE'); near(ang3(K, A, B), ang3(K, A, C), 1e-6, 'AK phân giác')
  near(ang3(D, B, K), ang3(K, B, C), 1e-6, 'DBK=KBC'); near(ang3(K, C, B), ang3(K, C, E), 1e-6, 'KCB=KCE')
  const P1 = foot(K, A, B), Q1 = foot(K, A, C), R1 = foot(K, B, C)
  const Gc = trongTam([A, B, C])
  const nhan = [label(A, 'A', 0, -14), lb(B, 'B', K, 26), lb(C, 'C', K, 26), lb(D, 'D', Gc, 24), lb(E, 'E', Gc, 24), label(K, 'K', 4, 30)]
  const hh = [seg(A, D), seg(A, E), seg(D, E), seg(B, C), seg(B, K), seg(C, K), seg(A, K), ra(A, K, D, 14)]
  // phân giác ngoài: ∠DBK = ∠KBC (n=1), ∠KCB = ∠KCE (n=2)
  hinh('VHB2-242', [A, B, C, K, D, E], [hh, arc(D, B, K, 30, 1), arc(K, B, C, 38, 1), arc(B, C, K, 30, 2), arc(K, C, E, 38, 2), diem([A, B, C, D, E, K]), nhan], OPT)
  hinh('VHB2-242_a_lg', [A, B, C, K, D, E], [hh, dutDo([K, P1], [K, Q1], [K, R1]),
    ra(K, P1, A, 10), ra(K, Q1, A, 10), ra(K, R1, B, 10),
    tick(K, P1, 1, 0.5), tick(K, Q1, 1, 0.5), tick(K, R1, 1, 0.5),
    arc(B, A, K, 44, 3), arc(K, A, C, 50, 3),
    diem([A, B, C, D, E, K, P1, Q1, R1]), nhan, label(P1, 'P', -18, 4), label(Q1, 'Q', 18, 4), label(R1, 'R', 18, 24)], OPT)
  // ý b: α = ∠BDK = ∠CEK (1) · β = ∠DBK = ∠CKE (2) · γ = ∠DKB = ∠KCE (3) · KD = KE
  hinh('VHB2-242_b_lg', [A, B, C, K, D, E], [hh, tick(K, D, 1, 0.5), tick(K, E, 1, 0.5),
    arc(B, D, K, 30, 1), arc(C, E, K, 30, 1), arc(D, B, K, 36, 2), arc(C, K, E, 36, 2), arc(D, K, B, 46, 3), arc(K, C, E, 46, 3),
    diem([A, B, C, D, E, K]), nhan], OPT)
}

// ───────── 243 ─────────  ΔABC cân tại A, góc đáy α; D ∈ AB, M ∈ BC, E ∈ CA, ∠DME = α
{
  const al = 66 * Math.PI / 180, bd = 4.2, h = bd * Math.tan(al), k = 34, s = S(k, 60 + bd * k, 40 + h * k)
  const A = s(0, 0), B = s(-bd, -h), C = s(bd, -h)
  let M, D, E
  for (const [tm, td] of [[0.36, 0.45], [0.4, 0.5], [0.45, 0.5]]) {
    M = lerp(B, C, tm); D = lerp(B, A, td)
    const th = Math.atan2(D.y - M.y, D.x - M.x) + al                 // màn hình y xuống: quay về phía C
    E = inter(M, P(M.x + Math.cos(th), M.y + Math.sin(th)), C, A)
    const t = ((E.x - C.x) * (A.x - C.x) + (E.y - C.y) * (A.y - C.y)) / ((A.x - C.x) ** 2 + (A.y - C.y) ** 2)
    if (t > 0.1 && t < 0.9) break
  }
  near(ang3(D, M, E), 66, 1e-6, 'DME=α'); near(ang3(B, D, M), ang3(C, M, E), 1e-6, 'BDM=CME')
  const G = trongTam([A, B, C])
  const nhan = [label(A, 'A', 0, -14), lb(B, 'B', G, 24), lb(C, 'C', G, 24), lb(D, 'D', G, 24), lb(E, 'E', G, 24), label(M, 'M', 0, 34)]
  const hh = [seg(A, B), seg(B, C), seg(C, A), seg(D, M), seg(M, E),
    arc(A, B, C, 40, 1), arc(A, C, B, 40, 1), arc(D, M, E, 28, 1)]
  hinh('VHB2-243', [A, B, C], [hh, diem([A, B, C, D, E, M]), nhan], OPT)
  hinh('VHB2-243_lg', [A, B, C], [hh, arc(B, D, M, 30, 2), arc(C, M, E, 36, 2), diem([A, B, C, D, E, M]), nhan], OPT)
}

// ───────── 245 ─────────  ΔABC và ΔA′B′C′: ∠A + ∠A′ = 180°, ∠B = ∠B′
{
  const r = Math.PI / 180, sinD = (x) => Math.sin(x * r)
  const A1 = 70, B1 = 50, C1 = 60, a = 5, b = a * sinD(B1) / sinD(A1), c = a * sinD(C1) / sinD(A1)
  const A2 = 110, C2 = 20, a2 = 4.4, b2 = a2 * sinD(B1) / sinD(A2), c2 = a2 * sinD(C2) / sinD(A2)
  const k = 38
  const mk = (ox, oy, aa, cc) => { const s = S(k, ox, oy); return { B: s(0, 0), C: s(aa, 0), A: s(cc * Math.cos(B1 * r), cc * Math.sin(B1 * r)) } }
  const T1 = mk(50, 200, a, c), T2 = mk(50 + 7.6 * k, 200, a2, c2)
  near(ang3(T1.B, T1.A, T1.C), A1, 1e-6); near(ang3(T2.B, T2.A, T2.C), A2, 1e-6); near(ang3(T1.A, T1.B, T1.C), 50, 1e-6); near(ang3(T2.A, T2.B, T2.C), 50, 1e-6)
  const g1 = trongTam([T1.A, T1.B, T1.C]), g2 = trongTam([T2.A, T2.B, T2.C])
  const ten = (T, g, a1, b1, c1) => [label(T.A, a1, 0, -14), lb(T.B, b1, g, 24), lb(T.C, c1, g, 24)]
  hinh('VHB2-245', [T1.A, T1.B, T1.C, T2.A, T2.B, T2.C], [
    seg(T1.A, T1.B), seg(T1.B, T1.C), seg(T1.C, T1.A), seg(T2.A, T2.B), seg(T2.B, T2.C), seg(T2.C, T2.A),
    arc(T1.A, T1.B, T1.C, 30, 2), arc(T2.A, T2.B, T2.C, 30, 2),
    diem([T1.A, T1.B, T1.C, T2.A, T2.B, T2.C]), ten(T1, g1, 'A', 'B', 'C'), ten(T2, g2, 'A′', 'B′', 'C′'),
    bien(P((T1.B.x + T2.C.x) / 2, T1.B.y + 44), '∠A + ∠A′ = 180°', 0, 0, 22)], { pad: 44, padDuoi: 64 })
  // lg: D trên tia đối của tia AC (AD = c′), E trên tia AB (AE = b′), EF ∥ BC (F ∈ AC) — BC nằm ngang, A trên
  const s = S(54, 70, 270), B = s(0, 0), C = s(a, 0), A = s(c * Math.cos(B1 * r), c * Math.sin(B1 * r))
  const uAC = unit(sub(A, C)), D = add(A, mul(uAC, c2 * 54)), E = add(A, mul(unit(sub(B, A)), b2 * 54))
  const F = inter(A, C, E, add(E, sub(C, B)))
  near(dist(A, D) / 54, c2, 1e-9); near(dist(A, E) / 54, b2, 1e-9); near(ang3(D, A, E), 180 - A1, 1e-6); near(ang3(A, D, E), B1, 1e-6); near(dist(D, E) / 54, a2, 1e-6)
  near(ang3(A, F, E), ang3(A, C, B), 1e-6, 'AFE=ACB')
  const G = trongTam([A, B, C, D])
  hinh('VHB2-245_lg', [A, B, C, D, E, F], [seg(A, B), seg(B, C), seg(C, A), dutDo([A, D], [D, E], [E, F]),
    arc(A, B, C, 34, 2), arc(A, D, E, 34, 2), arc(A, C, B, 36, 1), arc(A, F, E, 30, 1),
    diem([A, B, C, D, E, F]), label(A, 'A', 20, -8), lb(B, 'B', G, 24), lb(C, 'C', G, 24), lb(D, 'D', G, 24), lb(E, 'E', C, 22), label(F, 'F', 18, -6)], OPT)
}

// ───────── 246 ─────────  I = tâm nội tiếp; đường qua I vuông góc CI cắt AC, BC ở M, N
{
  const s = S(46, 70, 290), B = s(0, 0), C = s(6.4, 0), A = s(2.0, 4.8)
  const Ct = (v, p, q) => { const u1 = unit(sub(p, v)), u2 = unit(sub(q, v)); return add(v, unit(add(u1, u2))) }
  const I = inter(A, Ct(A, B, C), B, Ct(B, A, C))
  const n = P(-(I.y - C.y), I.x - C.x)
  const M = inter(A, C, I, add(I, n)), N = inter(B, C, I, add(I, n))
  near(ang3(A, I, M), ang3(A, B, C) / 2, 1e-6, 'AIM=B/2'); near(ang3(B, I, N), ang3(B, A, C) / 2, 1e-6, 'BIN=A/2')
  const G = trongTam([A, B, C])
  const nhan = [label(A, 'A', 0, -14), lb(B, 'B', G, 24), lb(C, 'C', G, 24), lb(M, 'M', G, 24), lb(N, 'N', G, 24), label(I, 'I', 10, 34)]
  const hh = [seg(A, B), seg(B, C), seg(C, A), seg(A, I), seg(B, I), seg(C, I), seg(M, N), ra(C, I, M, 12)]
  hinh('VHB2-246', [A, B, C], [hh, arc(B, A, I, 34, 1), arc(I, A, C, 40, 1), arc(A, B, I, 36, 2), arc(I, B, C, 42, 2), arc(A, C, I, 36, 3), arc(I, C, B, 42, 3),
    diem([A, B, C, M, N, I]), nhan], OPT)
  hinh('VHB2-246_a_lg', [A, B, C], [hh, arc(B, A, I, 34, 1), arc(I, A, M, 40, 1), arc(A, B, I, 36, 2), arc(A, I, M, 36, 2),
    diem([A, B, C, M, N, I]), nhan], OPT)
  hinh('VHB2-246_b_lg', [A, B, C], [hh, arc(B, A, I, 34, 1), arc(B, I, N, 34, 1), arc(A, B, I, 36, 2), arc(I, B, N, 42, 2),
    diem([A, B, C, M, N, I]), nhan], OPT)
}

await xuatTat(OUT)
