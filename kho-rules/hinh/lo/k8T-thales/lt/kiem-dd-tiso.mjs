// kiem-dd-tiso.mjs — máy kiểm mọi khẳng định trong lý thuyết + ví dụ bài HH00164 "Tỉ số đường cao, tỉ số diện tích hai tam giác đồng dạng"
// (lt/lt-dd-tiso.md, lt/vd-dd-tiso.md): toạ độ ngẫu nhiên nhiều bộ (phép đồng dạng = quay + có thể lật + co giãn + tịnh tiến) và dựng lại từng ví dụ.
//   node kho-rules/hinh/lo/k8T-thales/lt/kiem-dd-tiso.mjs
let ok = 0, fail = 0
const chk = (nhan, cond) => { if (cond) ok++; else { fail++; console.log('FAIL', nhan) } }
const near = (a, b, e = 1e-9) => Math.abs(a - b) < e * Math.max(1, Math.abs(a), Math.abs(b))
const eq = (nhan, a, b) => chk(nhan, near(a, b))
const P = (x, y) => ({ x, y })
const sub = (a, b) => P(a.x - b.x, a.y - b.y), lerp = (a, b, t) => P(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t)
const len = (u) => Math.hypot(u.x, u.y), cr = (u, v) => u.x * v.y - u.y * v.x, dt = (u, v) => u.x * v.x + u.y * v.y
const d = (a, b) => len(sub(a, b))
const R = (lo, hi) => lo + Math.random() * (hi - lo)
const par = (a, b, c, e) => near(cr(sub(b, a), sub(e, c)) / (d(a, b) * d(c, e)), 0, 1e-9)
const vg = (a, b, c, e) => near(dt(sub(b, a), sub(e, c)) / (d(a, b) * d(c, e)), 0, 1e-9)
const S = (a, b, c) => Math.abs(cr(sub(b, a), sub(c, a))) / 2
const foot = (p, a, b) => { const u = sub(b, a); return lerp(a, b, dt(sub(p, a), u) / dt(u, u)) }
const inter = (a, b, c, e) => { const r = sub(b, a), s = sub(e, c), k = cr(r, s); return lerp(a, b, cr(sub(c, a), s) / k) }
const goc = (v, p, q) => Math.acos(dt(sub(p, v), sub(q, v)) / (d(v, p) * d(v, q))) * 180 / Math.PI
const thang = (a, b, c) => near(cr(sub(b, a), sub(c, a)) / (d(a, b) * d(a, c)), 0, 1e-9)
const giua = (m, a, b) => thang(a, m, b) && near(d(a, m) + d(m, b), d(a, b))
// phép đồng dạng tỉ số k: quay góc t, lật nếu f, rồi tịnh tiến
const dongDang = (k, t, f, tx, ty) => (p) => { const y = f ? -p.y : p.y; return P(k * (p.x * Math.cos(t) - y * Math.sin(t)) + tx, k * (p.x * Math.sin(t) + y * Math.cos(t)) + ty) }
const chanPG = (A, B, C) => lerp(B, C, d(A, B) / (d(A, B) + d(A, C)))

// ── lý thuyết: đường cao, trung tuyến, phân giác, chu vi, diện tích ──
let tu = 0
for (let t = 0; t < 400; t++) {
  const A = P(R(-9, 9), R(-9, 9)), B = P(R(-9, 9), R(-9, 9)), C = P(R(-9, 9), R(-9, 9))
  if (S(A, B, C) < 2) continue
  const k = R(0.2, 3), f = dongDang(k, R(0, 6.3), Math.random() < 0.5, R(-20, 20), R(-20, 20))
  const A1 = f(A), B1 = f(B), C1 = f(C)
  eq('k = A′B′/AB', d(A1, B1) / d(A, B), k); eq('k = B′C′/BC', d(B1, C1) / d(B, C), k); eq('k = C′A′/CA', d(C1, A1) / d(C, A), k)
  eq('góc B′ = góc B', goc(B1, A1, C1), goc(B, A, C))
  const H = foot(A, B, C), H1 = foot(A1, B1, C1)
  eq('A′H′/AH = k', d(A1, H1) / d(A, H), k)
  if (goc(B, A, C) > 90) { tu++; chk('B tù ⇒ H trên tia đối của tia BC', giua(B, H, C)); eq('B tù: góc ABH = 180° − góc ABC = góc A′B′H′', goc(B, A, H), 180 - goc(B, A, C)); eq('B tù: góc A′B′H′', goc(B1, A1, H1), goc(B, A, H)) }
  else if (goc(C, A, B) < 90) { chk('B, C nhọn ⇒ H thuộc cạnh BC', giua(H, B, C)); eq('△A′B′H′ ∽ △ABH: A′B′/AB = B′H′/BH', d(B1, H1) / d(B, H), k) }
  const M = lerp(B, C, 0.5), M1 = lerp(B1, C1, 0.5)
  eq('B′M′/BM = k', d(B1, M1) / d(B, M), k); eq('A′M′/AM = k', d(A1, M1) / d(A, M), k)
  const D = chanPG(A, B, C), D1 = chanPG(A1, B1, C1)
  eq('AD phân giác', goc(A, B, D), goc(A, D, C)); eq('góc B′A′D′ = góc BAD', goc(A1, B1, D1), goc(A, B, D)); eq('A′D′/AD = k', d(A1, D1) / d(A, D), k)
  eq('tỉ số chu vi = k', (d(A1, B1) + d(B1, C1) + d(C1, A1)) / (d(A, B) + d(B, C) + d(C, A)), k)
  eq('S = ½ BC·AH', S(A, B, C), d(B, C) * d(A, H) / 2)
  eq('tỉ số diện tích = k²', S(A1, B1, C1) / S(A, B, C), k * k)
  chk('tỉ số diện tích ≠ k (khi k ≠ 1)', Math.abs(k - 1) < 1e-3 || !near(S(A1, B1, C1) / S(A, B, C), k, 1e-6))
  eq('đổi chiều: tỉ số 1/k', d(A, B) / d(A1, B1), 1 / k); eq('đổi chiều: diện tích 1/k²', S(A, B, C) / S(A1, B1, C1), 1 / (k * k))
  eq('biết tỉ số diện tích m ⇒ k = √m', Math.sqrt(S(A1, B1, C1) / S(A, B, C)), k)
  // đường song song với một cạnh
  const kk = R(0.1, 0.9), Dd = lerp(A, B, kk), E = lerp(A, C, kk)
  chk('DE ∥ BC', par(Dd, E, B, C)); eq('S_ADE = k²·S_ABC', S(A, Dd, E), kk * kk * S(A, B, C))
  eq('S_BDEC = (1 − k²)·S_ABC', S(A, B, C) - S(A, Dd, E), (1 - kk * kk) * S(A, B, C))
  chk('S_BDEC ≠ (1 − k)²·S, ≠ (1 − k)·S', !near(S(A, B, C) - S(A, Dd, E), (1 - kk) ** 2 * S(A, B, C), 1e-6) && !near(S(A, B, C) - S(A, Dd, E), (1 - kk) * S(A, B, C), 1e-6))
  const m = Math.ceil(R(0, 4)), n = m + Math.ceil(R(0, 5)), D2 = lerp(A, B, Math.sqrt(m / n)), E2 = lerp(A, C, Math.sqrt(m / n))
  eq('AD = AB·√(m/n) ⇒ S_ADE = (m/n)·S_ABC', S(A, D2, E2) / S(A, B, C), m / n)
}
chk('có bộ B tù được kiểm', tu > 10)

// ── hình chữ nhật / hình vuông nội tiếp ──
for (let t = 0; t < 300; t++) {
  const B = P(0, 0), C = P(R(4, 12), 0), A = P(R(0.5, C.x - 0.5), R(2, 10))       // H thuộc cạnh BC ⇒ góc B, C nhọn
  const a = d(B, C), H = foot(A, B, C), h = d(A, H)
  chk('B, C nhọn', goc(B, A, C) < 90 && goc(C, A, B) < 90)
  const y = R(0.05, 0.95) * h, M = lerp(A, B, (h - y) / h), N = lerp(A, C, (h - y) / h), Q = foot(M, B, C), Pp = foot(N, B, C), K = inter(A, H, M, N)
  chk('MNPQ hình chữ nhật', vg(M, N, M, Q) && vg(N, M, N, Pp) && near(d(M, N), d(Q, Pp)) && near(d(M, Q), y) && near(d(N, Pp), y))
  chk('P, Q thuộc cạnh BC', giua(Q, B, C) && giua(Pp, B, C))
  chk('AK ⊥ MN', vg(A, K, M, N)); eq('AK/AH = MN/BC', d(A, K) / h, d(M, N) / a); eq('KH = MQ', d(K, H), d(M, Q)); chk('MK ∥ QH, MQ ∥ KH', par(M, K, Q, H) || near(d(M, K), 0, 1e-9))
  eq('x/a + y/h = 1', d(M, N) / a + y / h, 1)
  const x = a * h / (a + h), Mv = lerp(A, B, (h - x) / h), Nv = lerp(A, C, (h - x) / h)
  eq('cạnh hình vuông = ah/(a+h)', d(Mv, Nv), x); eq('hình vuông: MQ = MN', d(Mv, foot(Mv, B, C)), d(Mv, Nv))
}

// ── đo bằng bóng nắng ──
for (let t = 0; t < 100; t++) {
  const s = P(R(0.3, 2), -R(0.3, 2))                                                 // hướng tia nắng
  const h1 = R(2, 30), h2 = R(0.5, 3), A = P(0, 0), B = P(0, h1), A1 = P(R(40, 60), 0), B1 = P(A1.x, h2)
  const C = P(B.x - B.y * s.x / s.y, 0), C1 = P(B1.x - B1.y * s.x / s.y, 0)          // giao của tia nắng qua đỉnh với mặt đất
  chk('BC ∥ B′C′', par(B, C, B1, C1)); eq('góc ACB = góc A′C′B′', goc(C, A, B), goc(C1, A1, B1))
  eq('AB = A′B′·AC/A′C′', d(A, B), d(A1, B1) * d(A, C) / d(A1, C1))
}

// ── ví dụ ──
{ // VD1: ABC 13–21–20, AH = 12; MNP = ABC × 1,5
  const B = P(0, 0), C = P(21, 0), A = P(5, 12), f = dongDang(1.5, 0.7, true, 3, -4), M = f(A), N = f(B), Pp = f(C)
  eq('VD1 AB', d(A, B), 13); eq('VD1 CA', d(C, A), 20); eq('VD1 AH', d(A, foot(A, B, C)), 12); eq('VD1 MN', d(M, N), 19.5)
  eq('VD1 k', d(A, B) / d(M, N), 2 / 3); eq('VD1 13/19,5', 13 / 19.5, 2 / 3)
  eq('VD1 chu vi ABC', 13 + 21 + 20, 54); eq('VD1 chu vi MNP', d(M, N) + d(N, Pp) + d(Pp, M), 81); eq('VD1 54 : 2/3', 54 / (2 / 3), 81)
  eq('VD1 MK', d(M, foot(M, N, Pp)), 18); eq('VD1 12 : 2/3', 12 / (2 / 3), 18)
  eq('VD1 S_ABC', S(A, B, C), 126); eq('VD1 ½·21·12', 21 * 12 / 2, 126); eq('VD1 S_MNP', S(M, N, Pp), 283.5); eq('VD1 126·9/4', 126 * 9 / 4, 283.5)
}
{ // VD2: ABC 13–14–15 (S 84), A′B′C′ = ABC × 1,5 (S 189)
  const B = P(0, 0), C = P(14, 0), A = P(5, 12), f = dongDang(1.5, 2.1, false, -7, 9), A1 = f(A), B1 = f(B), C1 = f(C)
  eq('VD2 S_ABC', S(A, B, C), 84); eq('VD2 S_A′B′C′', S(A1, B1, C1), 189); eq('VD2 84/189', 84 / 189, 4 / 9)
  const p = d(A, B) + d(B, C) + d(C, A), p1 = d(A1, B1) + d(B1, C1) + d(C1, A1)
  eq('VD2 tổng chu vi', p + p1, 105); eq('VD2 p', p, 42); eq('VD2 p′', p1, 63); eq('VD2 105/5', 105 / 5, 21)
  eq('VD2 B′C′', d(B1, C1), 21); eq('VD2 BC', d(B, C), 14); eq('VD2 2/3·21', 2 / 3 * 21, 14)
}
{ // VD3: AB = 12; a) AD = 8 ⇒ S_ADE : S_BDEC = 4 : 5; b) AD = 6√2 ⇒ hai phần bằng nhau
  for (let t = 0; t < 20; t++) {
    const A = P(0, 0), B = P(12, 0), C = P(R(-5, 15), R(3, 12))
    const D = lerp(A, B, 8 / 12), E = lerp(A, C, 8 / 12)
    eq('VD3a AD', d(A, D), 8); eq('VD3a 4:5', S(A, D, E) / (S(A, B, C) - S(A, D, E)), 4 / 5)
    const D2 = lerp(A, B, 6 * Math.SQRT2 / 12), E2 = lerp(A, C, 6 * Math.SQRT2 / 12)
    eq('VD3b hai phần bằng nhau', S(A, D2, E2), S(A, B, C) - S(A, D2, E2))
  }
  eq('VD3 4/(4+5)', 4 / 9, (2 / 3) ** 2); eq('VD3 √2/2·12', Math.SQRT2 / 2 * 12, 6 * Math.SQRT2)
}
{ // VD4: BC = 30, AH = 20 (H thuộc cạnh BC), hình vuông cạnh 12, S_AMN = 48
  for (const bh of [11, 3, 15, 27]) {
    const B = P(0, 0), C = P(30, 0), A = P(bh, 20), H = foot(A, B, C), M = lerp(A, B, 8 / 20), N = lerp(A, C, 8 / 20), Q = foot(M, B, C), Pp = foot(N, B, C)
    chk('VD4 tam giác nhọn', goc(A, B, C) < 90 && goc(B, A, C) < 90 && goc(C, A, B) < 90)
    eq('VD4 MN', d(M, N), 12); eq('VD4 MQ', d(M, Q), 12); eq('VD4 NP', d(N, Pp), 12); chk('VD4 P, Q thuộc cạnh BC', giua(Q, B, C) && giua(Pp, B, C))
    eq('VD4 S_ABC', S(A, B, C), 300); eq('VD4 S_AMN', S(A, M, N), 48); eq('VD4 KH = MQ', d(inter(A, H, M, N), H), 12)
  }
  eq('VD4 (20 − 12)/20 = 12/30', (20 - 12) / 20, 12 / 30); eq('VD4 600 = 50x', 600 / 50, 12); eq('VD4 4/25·300', 4 / 25 * 300, 48); eq('VD4 ah/(a+h)', 30 * 20 / 50, 12)
}
{ // VD5: AB = 1,5·9,6/1,2 = 12
  const A = P(0, 0), B = P(0, 12), C = P(9.6, 0), A1 = P(30, 0), B1 = P(30, 1.5), C1 = P(31.2, 0)
  chk('VD5 tia nắng song song', par(B, C, B1, C1)); eq('VD5 AB', 1.5 * 9.6 / 1.2, 12); eq('VD5 dựng lại', d(A, B), d(A1, B1) * d(A, C) / d(A1, C1))
}
{ // VD6: A(0;0), B(0;8), E(0;12), C(6;8), D(9;12)
  const A = P(0, 0), B = P(0, 8), E = P(0, 12), C = P(6, 8), D = P(9, 12)
  eq('VD6 BE', d(B, E), 4); eq('VD6 BC', d(B, C), 6); eq('VD6 ED', d(E, D), 9); chk('VD6 BC ⊥ AE, ED ⊥ AE', vg(B, C, A, E) && vg(E, D, A, E))
  chk('VD6 A, C, D thẳng hàng', thang(A, C, D)); chk('VD6 B nằm giữa A và E', giua(B, A, E)); eq('VD6 AB/AE = BC/ED', d(A, B) / d(A, E), d(B, C) / d(E, D))
  eq('VD6 AB', d(A, B), 8); eq('VD6 x/(x+4) = 2/3', 8 / 12, 2 / 3)
}
console.log(`kiem-dd-tiso: ${ok} phép kiểm đạt, ${fail} FAIL`)
process.exit(fail ? 1 : 0)
