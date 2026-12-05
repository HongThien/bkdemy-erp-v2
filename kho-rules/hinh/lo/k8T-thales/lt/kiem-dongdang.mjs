// kiem-dongdang.mjs — máy kiểm mọi khẳng định trong lý thuyết + ví dụ bài HH00129 "Tam giác đồng dạng — ba trường hợp" (lt/lt-dongdang.md, lt/vd-dongdang.md).
//   node kho-rules/hinh/lo/k8T-thales/lt/kiem-dongdang.mjs        → in số phép kiểm đạt / FAIL; phải 0 FAIL
// Toạ độ ngẫu nhiên (nhiều bộ) cho mọi định lí, tính chất, bẫy ở ##CY; ví dụ: dựng lại từ đúng số liệu đề rồi đo.
let ok = 0, fail = 0
const chk = (nhan, cond) => { if (cond) ok++; else { fail++; if (fail < 40) console.log('FAIL', nhan) } }
const near = (a, b, e = 1e-7) => Math.abs(a - b) < e * Math.max(1, Math.abs(a), Math.abs(b))
const P = (x, y) => ({ x, y })
const sub = (a, b) => P(a.x - b.x, a.y - b.y), add = (a, b) => P(a.x + b.x, a.y + b.y), mul = (v, k) => P(v.x * k, v.y * k)
const lerp = (a, b, t) => P(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t), mid = (a, b) => lerp(a, b, 0.5)
const len = (u) => Math.hypot(u.x, u.y), d = (a, b) => len(sub(a, b)), cr = (u, v) => u.x * v.y - u.y * v.x, dt = (u, v) => u.x * v.x + u.y * v.y
const unit = (v) => mul(v, 1 / len(v))
const goc = (v, p, q) => Math.acos(Math.max(-1, Math.min(1, dt(unit(sub(p, v)), unit(sub(q, v))))))     // radian
const par = (a, b, c, e) => near(cr(unit(sub(b, a)), unit(sub(e, c))), 0, 1e-8)
const R = (lo, hi) => lo + Math.random() * (hi - lo)
const rotV = (v, t) => P(v.x * Math.cos(t) - v.y * Math.sin(t), v.x * Math.sin(t) + v.y * Math.cos(t))
const inter = (a, b, c, e) => { const r = sub(b, a), s = sub(e, c), k = cr(r, s); return lerp(a, b, cr(sub(c, a), s) / k) }
const tamGiac = () => { for (;;) { const A = P(R(-5, 5), R(-5, 5)), B = P(R(-9, 9), R(-9, 9)), C = P(R(-9, 9), R(-9, 9)); if (Math.abs(cr(sub(B, A), sub(C, A))) > 8 && Math.min(goc(A, B, C), goc(B, A, C), goc(C, A, B)) > 0.15) return [A, B, C] } }
// phép đồng dạng: quay θ, (có thể) lật, nhân k, tịnh tiến
const dongDang = (k, t, lat, o) => (p) => add(o, mul(rotV(lat ? P(p.x, -p.y) : p, t), k))
// kiểm △XYZ ∽ △UVW theo thứ tự đỉnh: 3 cặp góc bằng nhau + 3 tỉ số cạnh bằng nhau; trả tỉ số
const dd = ([X, Y, Z], [U, V, W]) => {
  const k = d(X, Y) / d(U, V)
  return near(goc(X, Y, Z), goc(U, V, W)) && near(goc(Y, X, Z), goc(V, U, W)) && near(goc(Z, X, Y), goc(W, U, V)) && near(d(Y, Z) / d(V, W), k) && near(d(Z, X) / d(W, U), k) ? k : null
}
// dựng tam giác từ ba cạnh: X tại o, Y theo hướng t, Z ở một phía (lat)
const tuBaCanh = (xy, yz, zx, o, t, lat) => { const cx = (xy * xy + zx * zx - yz * yz) / (2 * xy), h = Math.sqrt(zx * zx - cx * cx); const X = o, Y = add(o, rotV(P(xy, 0), t)), Z = add(o, rotV(P(cx, lat ? -h : h), t)); return [X, Y, Z] }
// tìm s ∈ (lo, hi) để f(s) = 0 bằng chia đôi (f đổi dấu)
const chiaDoi = (f, lo, hi) => { let a = lo, b = hi, fa = f(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = f(m); if (Math.sign(fm) === Math.sign(fa)) { a = m; fa = fm } else b = m } return (a + b) / 2 }

for (let lan = 0; lan < 400; lan++) {
  const [A, B, C] = tamGiac()
  // ĐN + tỉ số đồng dạng + tỉ số chu vi
  const k = R(0.2, 3), f = dongDang(k, R(0, 6.3), Math.random() < 0.5, P(R(-9, 9), R(-9, 9)))
  const [A1, B1, C1] = [f(A), f(B), f(C)]
  const kk = dd([A1, B1, C1], [A, B, C])
  chk('ĐN: phép đồng dạng cho △A′B′C′ ∽ △ABC tỉ số k', kk !== null && near(kk, k))
  chk('TC: tỉ số chu vi = k', near((d(A1, B1) + d(B1, C1) + d(C1, A1)) / (d(A, B) + d(B, C) + d(C, A)), k))
  chk('TC phản xạ', near(dd([A, B, C], [A, B, C]), 1))
  chk('TC đối xứng: tỉ số 1/k', near(dd([A, B, C], [A1, B1, C1]), 1 / k))
  const k2 = R(0.2, 3), g = dongDang(k2, R(0, 6.3), Math.random() < 0.5, P(R(-9, 9), R(-9, 9)))
  const [A2, B2, C2] = [g(A1), g(B1), g(C1)]                                  // △A2B2C2 ∽ △A1B1C1 tỉ số k2
  chk('TC bắc cầu: tỉ số k1k2', near(dd([A2, B2, C2], [A, B, C]), k * k2))
  chk('ĐN: thứ tự đỉnh sai thì tỉ số sai (tam giác lệch)', dd([A1, C1, B1], [A, B, C]) === null)
  // ĐL cơ bản: cạnh · kéo dài cùng phía · đồng hồ cát
  for (const t of [R(0.1, 0.9), R(1.1, 3), R(-3, -0.1)]) {
    const M = lerp(A, B, t), N = lerp(A, C, t)
    chk('ĐL: MN ∥ BC', par(M, N, B, C))
    chk('ĐL: △AMN ∽ △ABC', near(dd([A, M, N], [A, B, C]), Math.abs(t)))
    if (t > 0) chk('đồng vị: góc AMN = góc ABC', near(goc(M, A, N), goc(B, A, C)))
    if (t < 0) chk('đồng hồ cát: A nằm giữa B, M và góc MAN = góc BAC (đối đỉnh)', near(d(B, M), d(A, B) + d(A, M)) && near(goc(A, M, N), goc(A, B, C)))
  }
  // c.c.c: A′B′C′ dựng từ ba cạnh tỉ lệ, đặt tuỳ ý (kể cả lật) ⇒ đồng dạng; chứng minh: AM = A′B′, MN ∥ BC ⇒ AN = A′C′, MN = B′C′
  { const q = R(0.2, 0.95), [X, Y, Z] = tuBaCanh(q * d(A, B), q * d(B, C), q * d(C, A), P(R(-9, 9), R(-9, 9)), R(0, 6.3), Math.random() < 0.5)
    chk('c.c.c', near(dd([X, Y, Z], [A, B, C]), q))
    const M = lerp(A, B, d(X, Y) / d(A, B)), N = lerp(A, C, d(X, Y) / d(A, B))
    chk('c.c.c cm: AM = A′B′, AN = A′C′, MN = B′C′', near(d(A, M), d(X, Y)) && near(d(A, N), d(X, Z)) && near(d(M, N), d(Y, Z)))
    chk('c.c.c cm: △AMN = △A′B′C′ (cùng góc)', near(goc(A, M, N), goc(X, Y, Z)) && near(goc(M, A, N), goc(Y, X, Z))) }
  // c.g.c: góc A′ = góc A, A′B′ = qAB, A′C′ = qAC ⇒ đồng dạng
  { const q = R(0.2, 3), o = P(R(-9, 9), R(-9, 9)), t = R(0, 6.3), lat = Math.random() < 0.5
    const h = (p) => add(o, rotV(mul(lat ? P(p.x - A.x, -(p.y - A.y)) : sub(p, A), q), t))
    const [X, Y, Z] = [o, h(B), h(C)]
    chk('c.g.c dựng đúng giả thiết', near(goc(X, Y, Z), goc(A, B, C)) && near(d(X, Y) / d(A, B), d(X, Z) / d(A, C)))
    chk('c.g.c', near(dd([X, Y, Z], [A, B, C]), q))
    if (q < 1) { const M = lerp(A, B, q), N = lerp(A, C, q); chk('c.g.c cm: AN = A′C′', near(d(A, N), d(X, Z)) && near(d(M, N), d(Y, Z))) } }
  // g.g: góc A′ = góc A, góc B′ = góc B, độ dài A′B′ tuỳ ý ⇒ đồng dạng
  { const L = R(1, 15), o = P(R(-9, 9), R(-9, 9)), t = R(0, 6.3)
    const X = o, Y = add(o, rotV(P(L, 0), t)), a = goc(A, B, C), b = goc(B, A, C)
    const Z = inter(X, add(X, rotV(P(1, 0), t + a)), Y, add(Y, rotV(P(-1, 0), t - b)))
    chk('g.g dựng đúng giả thiết', near(goc(X, Y, Z), a) && near(goc(Y, X, Z), b))
    chk('g.g', near(dd([X, Y, Z], [A, B, C]), L / d(A, B)))
    chk('g.g: góc thứ ba bằng nhau', near(goc(Z, X, Y), goc(C, A, B))) }
  // Bẫy c.g.c: hai cặp cạnh tỉ lệ + góc KHÔNG xen giữa bằng nhau mà không đồng dạng (ca hai giao điểm)
  { const Cc = C, Bb = B, Aa = A                                                       // góc tại C cố định; BA = BA2, A2 ∈ tia CA
    const u = unit(sub(Aa, Cc)), w = sub(Bb, Cc), p = dt(w, u), disc = p * p - (dt(w, w) - d(Aa, Bb) ** 2)
    if (disc > 1e-6) { const s1 = p - Math.sqrt(disc), s2 = p + Math.sqrt(disc), A2 = add(Cc, mul(u, Math.abs(s1 - d(Aa, Cc)) < 1e-6 ? s2 : s1))
      if (dt(sub(A2, Cc), u) > 1e-6 && d(A2, Aa) > 1e-3) {
        chk('CY c.g.c: BA2 = BA, BC chung, góc C chung', near(d(Bb, A2), d(Bb, Aa)) && near(goc(Cc, Bb, A2), goc(Cc, Bb, Aa)))
        const hoanVi = [[Aa, Bb, Cc], [Aa, Cc, Bb], [Bb, Aa, Cc], [Bb, Cc, Aa], [Cc, Aa, Bb], [Cc, Bb, Aa]]
        chk('CY c.g.c: hai tam giác đó KHÔNG đồng dạng (mọi cách xếp đỉnh)', hoanVi.every((h) => dd([A2, Bb, Cc], h) === null))
      } } }
  // Chung góc / đối đỉnh: góc ADE = góc ACB ⇔ AD·AB = AE·AC ⇔ △ADE ∽ △ACB
  for (const s of [1, -1]) {
    const tD = s * R(0.15, 2.5), D = lerp(A, B, tD), E = lerp(A, C, s * d(A, D) * d(A, B) / d(A, C) ** 2)
    chk('hệ quả: tích ⇒ góc ADE = góc ACB', near(goc(D, A, E), goc(C, A, B)))
    chk('hệ quả: tích ⇒ △ADE ∽ △ACB', dd([A, D, E], [A, C, B]) !== null)
    // chiều ngược: tìm E trên tia (AC hoặc tia đối) sao cho góc ADE = góc ACB, rồi kiểm tích
    const Ef = (z) => lerp(A, C, s * z), z0 = chiaDoi((z) => goc(D, A, Ef(z)) - goc(C, A, B), 1e-6, 1e5)
    chk('hệ quả: góc ⇒ tích AD·AB = AE·AC', near(d(A, D) * d(A, B), d(A, Ef(z0)) * d(A, C), 1e-6))
    chk('CY: DE nói chung không song song BC', Math.abs(d(A, B) - d(A, C)) < 1e-3 || !par(D, E, B, C))
    chk('CY: △ADE KHÔNG ∽ △ABC (trừ khi AB = AC)', Math.abs(d(A, B) - d(A, C)) < 1e-3 || dd([A, D, E], [A, B, C]) === null)
  }
  // MA² = MB·MC ⇔ góc MAB = góc MCA (B giữa M, C — cần MA < MC)
  { let [M, Aa, Cc] = [A, B, C]; if (d(M, Aa) > d(M, Cc)) [Aa, Cc] = [Cc, Aa]
    if (d(M, Aa) < d(M, Cc) - 1e-3) {
      const Bb = lerp(M, Cc, d(M, Aa) ** 2 / d(M, Cc) ** 2)
      chk('MA² = MB·MC ⇒ góc MAB = góc MCA', near(goc(Aa, M, Bb), goc(Cc, M, Aa)) && dd([M, Aa, Bb], [M, Cc, Aa]) !== null)
      const z = chiaDoi((x) => goc(Aa, M, lerp(M, Cc, x)) - goc(Cc, M, Aa), 1e-9, 1)
      chk('góc MAB = góc MCA ⇒ MA² = MB·MC', near(d(M, lerp(M, Cc, z)) * d(M, Cc), d(M, Aa) ** 2, 1e-6))
    } }
  // VD5: D ∈ cạnh AB, E ∈ cạnh AC, góc ADE = góc ACB; AK phân giác; I = AK ∩ DE ⇒ ID/IE = KC/KB
  { const D = lerp(A, B, R(0.1, 0.95)), tE = d(A, D) * d(A, B) / d(A, C) ** 2
    if (tE < 1) { const E = lerp(A, C, tE), K = lerp(B, C, d(A, B) / (d(A, B) + d(A, C))), I = inter(A, K, D, E)
      chk('VD5 góc ADE = góc ACB', near(goc(D, A, E), goc(C, A, B)))
      chk('VD5 AK phân giác', near(goc(A, B, K), goc(A, K, C)))
      chk('VD5 I nằm giữa D và E', near(d(D, I) + d(I, E), d(D, E)))
      chk('VD5 ID/IE = KC/KB', near(d(I, D) / d(I, E), d(K, C) / d(K, B))) } }
  // VD6: AB < BC, D ∈ cạnh BC, góc BAD = góc BCA; M, N trung điểm AD, AC ⇒ AB² = BD·BC, góc ABM = góc CBN
  { if (d(A, B) < d(B, C)) {
      const z = chiaDoi((x) => goc(A, B, lerp(B, C, x)) - goc(C, B, A), 1e-9, 1 - 1e-9), D = lerp(B, C, z)
      chk('VD6 tồn tại D trên cạnh BC', near(goc(A, B, D), goc(C, B, A), 1e-6) && z > 0 && z < 1)
      chk('VD6 AB² = BD·BC', near(d(A, B) ** 2, d(B, D) * d(B, C), 1e-6))
      const M = mid(A, D), N = mid(A, C)
      chk('VD6 △BAM ∽ △BCN', near(d(B, A) / d(B, C), d(A, M) / d(C, N), 1e-6) && near(goc(A, B, M), goc(C, B, N), 1e-6))
      chk('VD6 góc ABM = góc CBN', near(goc(B, A, M), goc(B, C, N), 1e-6)) } }
}
// ── ví dụ với số liệu đề ──
const eq = (nhan, a, b) => chk(nhan, near(a, b, 1e-9))
{ // VD1: ABC (AB 8, BC 12, CA 10), DEF (DE 15, EF 18, FD 12) ⇒ △ABC ∽ △DFE, k = 2/3
  const [A, B, C] = tuBaCanh(8, 12, 10, P(0, 0), 0.3, false), [D, E, F] = tuBaCanh(15, 18, 12, P(5, 5), 1.7, true)
  eq('VD1 AB', d(A, B), 8); eq('VD1 BC', d(B, C), 12); eq('VD1 CA', d(C, A), 10); eq('VD1 DE', d(D, E), 15); eq('VD1 EF', d(E, F), 18); eq('VD1 FD', d(F, D), 12)
  chk('VD1 △ABC ∽ △DFE tỉ số 2/3', near(dd([A, B, C], [D, F, E]), 2 / 3))
  chk('VD1 △ABC KHÔNG ∽ △DEF', dd([A, B, C], [D, E, F]) === null)
  chk('VD1 góc ABC = góc DFE', near(goc(B, A, C), goc(F, D, E)))
  eq('VD1 chu vi', (8 + 12 + 10) / (15 + 18 + 12), 2 / 3); eq('VD1 30', 8 + 12 + 10, 30); eq('VD1 45', 15 + 18 + 12, 45)
  eq('VD1 tỉ số', 8 / 12, 2 / 3); eq('VD1 tỉ số 2', 10 / 15, 2 / 3); eq('VD1 tỉ số 3', 12 / 18, 2 / 3) }
{ // VD2: AB 9, AC 12, BC 10, AD 4, AE 3
  const [A, B, C] = tuBaCanh(9, 10, 12, P(0, 0), 0.4, false), D = lerp(A, B, 4 / 9), E = lerp(A, C, 3 / 12)
  eq('VD2 AC', d(A, C), 12); eq('VD2 BC', d(B, C), 10)
  chk('VD2 △ADE ∽ △ACB tỉ số 1/3', near(dd([A, D, E], [A, C, B]), 1 / 3))
  eq('VD2 DE = 10/3', d(D, E), 10 / 3); chk('VD2 góc ADE = góc ACB', near(goc(D, A, E), goc(C, A, B)))
  eq('VD2 AD·AB', 4 * 9, 36); eq('VD2 AE·AC', 3 * 12, 36); chk('VD2 DE không ∥ BC', !par(D, E, B, C)); chk('VD2 4/9 ≠ 1/4', 4 / 9 !== 1 / 4) }
{ // VD3: AB 6, AC 9, BC 12, D ∈ AC, góc ABD = góc ACB ⇒ AD 4, DC 5, BD 8
  const [A, B, C] = tuBaCanh(6, 12, 9, P(0, 0), 0.2, false)
  const z = chiaDoi((x) => goc(B, A, lerp(A, C, x)) - goc(C, A, B), 1e-9, 1 - 1e-9), D = lerp(A, C, z)
  eq('VD3 AC', d(A, C), 9); chk('VD3 AD = 4', near(d(A, D), 4, 1e-7)); chk('VD3 DC = 5', near(d(D, C), 5, 1e-7)); chk('VD3 BD = 8', near(d(B, D), 8, 1e-7))
  eq('VD3 36/9', 36 / 9, 4); eq('VD3 2/3·12', 2 / 3 * 12, 8) }
{ // VD4: hình thang AB ∥ CD, AB 4, CD 9, BD 6, AD 5 ⇒ △ABD ∽ △BDC, góc DAB = góc DBC, BC = 7,5
  const h = Math.sqrt(25 - 0.625 ** 2), D = P(0, 0), C = P(9, 0), A = P(-0.625, h), B = P(3.375, h)
  eq('VD4 AB', d(A, B), 4); eq('VD4 BD', d(B, D), 6); eq('VD4 AD', d(A, D), 5); chk('VD4 AB ∥ CD', par(A, B, D, C))
  chk('VD4 △ABD ∽ △BDC tỉ số 2/3', near(dd([A, B, D], [B, D, C]), 2 / 3))
  chk('VD4 góc DAB = góc DBC', near(goc(A, D, B), goc(B, D, C))); eq('VD4 BC = 7,5', d(B, C), 7.5)
  chk('VD4 góc ABD = góc BDC', near(goc(B, A, D), goc(D, B, C))) }
console.log(`kiem-dongdang: ${ok} phép kiểm đạt, ${fail} FAIL`)
process.exitCode = fail ? 1 : 0
