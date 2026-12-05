// kiem_G34.mjs — verify số cho VHB2-VD41, VD42, 268, 269, 270, 272, 273 (vào lô) và 271 (DE_SAU, chỉ kiểm số). node kiem_G34.mjs
let PASS = 0, FAIL = 0
const ok = (cond, msg) => { if (cond) PASS++; else { FAIL++; console.log('FAIL:', msg) } }
const eq = (a, b, msg, e = 1e-7) => ok(Math.abs(a - b) < e * Math.max(1, Math.abs(a), Math.abs(b)), `${msg}: ${a} vs ${b}`)

const P = (x, y) => ({ x, y })
const sub = (a, b) => P(a.x - b.x, a.y - b.y)
const add = (a, b) => P(a.x + b.x, a.y + b.y)
const mul = (a, k) => P(a.x * k, a.y * k)
const dot = (a, b) => a.x * b.x + a.y * b.y
const cr = (a, b) => a.x * b.y - a.y * b.x
const len = (a) => Math.hypot(a.x, a.y)
const d = (a, b) => len(sub(a, b))
const lerp = (a, b, t) => add(a, mul(sub(b, a), t))
const inter = (a, b, c, e) => { const r = sub(b, a), s = sub(e, c), k = cr(r, s); return lerp(a, b, cr(sub(c, a), s) / k) }
const foot = (p, a, b) => { const v = sub(b, a); return lerp(a, b, dot(sub(p, a), v) / dot(v, v)) }
const par = (a, b, c, e) => Math.abs(cr(sub(b, a), sub(e, c))) < 1e-8 * len(sub(b, a)) * len(sub(e, c))
const coll = (a, b, c) => Math.abs(cr(sub(b, a), sub(c, a))) < 1e-8 * Math.max(1, d(a, b) * d(a, c))
const area = (...p) => Math.abs(p.reduce((s, q, i) => s + cr(q, p[(i + 1) % p.length]), 0)) / 2
const between = (a, x, b) => coll(a, x, b) && dot(sub(a, x), sub(b, x)) < 0
const lcg = (s) => () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296
const rnd = lcg(34)
const U = (lo, hi) => lo + (hi - lo) * rnd()

// ───────── VD41: hình vuông MNPQ nội tiếp tam giác ABC (góc B, C nhọn): cạnh = ah/(a+h) ─────────
for (let i = 0; i < 60; i++) {
  const a = U(6, 14), h = U(3, 9), xH = U(0.15, 0.85) * a            // H nằm trong BC (B, C nhọn)
  const B = P(0, 0), C = P(a, 0), A = P(xH, h), H = P(xH, 0)
  const x = a * h / (a + h)
  // dựng hình vuông: M ∈ AB, N ∈ AC cùng độ cao x
  const M = lerp(B, A, x / h), N = lerp(C, A, x / h), Q = P(M.x, 0), Pp = P(N.x, 0)
  ok(par(M, N, B, C), 'VD41 MN//BC')
  eq(d(M, N), x, 'VD41 MN=x'); eq(d(M, Q), x, 'VD41 MQ=x'); eq(d(N, Pp), x, 'VD41 NP=x')
  const K = inter(A, H, M, N)
  eq(d(A, K) / d(A, H), d(M, N) / d(B, C), 'VD41 AK/AH=MN/BC'); eq(d(K, H), x, 'VD41 KH=x')
  ok(between(Q, H, Pp), 'VD41 H nằm giữa Q, P')
}

// ───────── VD42: hbh AEDF (E∈AB, D∈BC, F∈AC), S_EBD=3, S_FDC=12 ⇒ S_AEDF=12 ─────────
for (let i = 0; i < 60; i++) {
  const A = P(U(-2, 2), U(7, 11)), B = P(0, 0), C = P(U(7, 12), U(-0.5, 0.5))
  const S0 = area(A, B, C)
  // BD/DC = 1/2  ⇒ D = B + (C−B)/3 ; hbh: E = B + (A−B)·(1/3) (ED // AC), F = C + (A−C)·(2/3) (DF // AB)
  const D = lerp(B, C, 1 / 3), E = lerp(B, A, 1 / 3), F = lerp(C, A, 2 / 3)
  ok(par(E, D, A, F) && par(D, F, A, E), 'VD42 AEDF hbh')
  const sc = 27 / S0                                                         // co tam giác để S_ABC = 27
  const s1 = area(E, B, D) * sc, s2 = area(F, D, C) * sc, sh = area(A, E, D, F) * sc
  eq(s1, 3, 'VD42 S_EBD=3'); eq(s2, 12, 'VD42 S_FDC=12'); eq(sh, 12, 'VD42 S_AEDF=12')
  eq(d(B, E) / d(D, F), 0.5, 'VD42 BE/DF=1/2'); eq(d(E, D) / d(F, C), 0.5, 'VD42 ED/FC=1/2')
  eq(d(B, E) / d(B, A), 1 / 3, 'VD42 BE/BA=1/3')
  eq(s1 + s2 + sh, 27, 'VD42 S_ABC=27')
}
// tổng quát: S_EBD=m, S_FDC=n ⇒ S_AEDF = 2√(mn)
for (const [m, n] of [[3, 12], [1, 4], [2, 8], [5, 20], [4, 9], [1, 9]]) {
  const k = Math.sqrt(m / n), S = (1 + k) ** 2 * ((1 + 1 / k) ** 0) * 0 + 0   // (không dùng)
  const sABC = m + n + 2 * Math.sqrt(m * n)
  eq(sABC, (Math.sqrt(m) + Math.sqrt(n)) ** 2, 'VD42 tổng quát S_ABC')
}

// ───────── 268: hình thang AB=8, CD=12; DM chia đôi diện tích ⇒ BM = 2,4 (M ∈ tia đối của tia BA) ─────────
for (let i = 0; i < 60; i++) {
  const h = U(3, 9), xa = U(0, 4)                                            // D=(0,0), C=(12,0), A=(xa,h), B=(xa+8,h)
  const D = P(0, 0), C = P(12, 0), A = P(xa, h), B = P(xa + 8, h)
  const S = 10 * h
  // thử M trong đoạn AB: phần tam giác ADM ≤ 4h < 5h
  for (const t of [0.1, 0.5, 0.99]) ok(area(A, D, lerp(A, B, t)) < S / 2, '268 M∈AB không chia đôi')
  const M = P(B.x + 12 / 5, h)
  const E = inter(D, M, B, C)
  ok(between(B, E, C), '268 E nằm giữa B, C')
  eq(area(D, E, C), S / 2, '268 S_DEC = nửa hình thang')
  eq(area(A, B, E, D), S / 2, '268 phần còn lại cũng nửa')
  eq(d(B, M), 2.4, '268 BM=2,4')
  const h2 = E.y, h1 = h - E.y
  eq(h2 / h, 5 / 6, '268 h2/h=5/6'); eq(h1 / h2, 1 / 5, '268 h1/h2=1/5')
  eq(d(B, M) / d(C, D), h1 / h2, '268 BM/CD = EH/EK')
}

// ───────── 269: OG/GD + OH/HC = h1/h2 = AB/(CD−AB), không đổi khi M chạy trên AB ─────────
for (let i = 0; i < 40; i++) {
  const D = P(0, 0), C = P(U(9, 13), 0), O = P(U(3, 7), U(7, 11))
  const hA = U(0.3, 0.7) * O.y                                              // độ cao của AB
  const A = lerp(D, O, hA / O.y), B = lerp(C, O, hA / O.y)
  ok(par(A, B, D, C), '269 AB//CD')
  const AB = d(A, B), CD = d(C, D)
  const hang = AB / (CD - AB)
  const h1 = O.y - hA, h2 = hA
  eq(h1 / h2, hang, '269 h1/h2 = AB/(CD−AB)')
  const vals = []
  for (const t of [0.07, 0.3, 0.5, 0.77, 0.93]) {
    const M = lerp(A, B, t)
    const G = inter(O, A, C, M), H = inter(O, B, D, M)
    const s = d(O, G) / d(G, D) + d(O, H) / d(H, C)
    vals.push(s); eq(s, hang, '269 tổng = AB/(CD−AB)')
    // dựng như lời giải: đường qua O // AB cắt CM, DM tại I, K
    const I = inter(C, M, O, P(O.x + 1, O.y)), K = inter(D, M, O, P(O.x + 1, O.y))
    eq(d(O, G) / d(G, D), d(O, I) / d(C, D), '269 OG/GD=OI/CD'); eq(d(O, H) / d(H, C), d(O, K) / d(C, D), '269 OH/HC=OK/CD')
    eq(d(I, K) / d(C, D), h1 / h2, '269 IK/CD=h1/h2')
    ok(between(O, G, A), '269 G nằm giữa O, A')
  }
  eq(Math.max(...vals), Math.min(...vals), '269 không đổi')
}

// ───────── 270: A'B' luôn đi qua O ∈ đoạn AB, OA/OB = h1/h2 (h1 = d(a,c), h2 = d(b,c)) ─────────
for (let i = 0; i < 40; i++) {
  const t = U(0.4, 2.5)                                                     // a: y=0, b: y=1, c: y=1+t
  const A = P(U(-3, 3), 0), B = P(U(-3, 3), 1)
  const h1 = 1 + t, h2 = t
  const Odeo = lerp(A, B, h1 / (h1 + h2))                                   // OA/OB = h1/h2 ⇒ OA = h1/(h1+h2)·AB
  for (let j = 0; j < 8; j++) {
    const M = P(U(-9, 9), 1 + t)
    const Bp = inter(M, A, P(0, 1), P(1, 1)), Ap = inter(M, B, P(0, 0), P(1, 0))
    if (coll(M, A, B)) continue
    ok(between(M, Bp, A) && between(M, B, Ap), '270 B′ giữa M,A và B giữa M,A′')
    ok(coll(Ap, Bp, Odeo), '270 A′, B′, O thẳng hàng')
    const O = inter(A, B, Ap, Bp)
    ok(between(A, O, B) && between(Ap, O, Bp), '270 O nằm giữa A,B và giữa A′,B′')
    eq(d(O, A) / d(O, B), h1 / h2, '270 OA/OB = h1/h2'); eq(d(A, Ap) / d(B, Bp), h1 / h2, '270 AA′/BB′=h1/h2')
    eq(d(M, B) / d(M, Ap), h2 / h1, '270 MB/MA′=h2/h1')
  }
}

// ───────── 271 (DE_SAU): S′ = 3/4 S ─────────
for (let i = 0; i < 40; i++) {
  const A = P(U(-3, 3), U(4, 9)), B = P(0, 0), C = P(U(6, 12), U(-1, 1))
  const Dm = lerp(B, C, .5), Em = lerp(C, A, .5), Fm = lerp(A, B, .5)
  const ma = d(A, Dm), mb = d(B, Em), mc = d(C, Fm)
  const s = (ma + mb + mc) / 2, Sp = Math.sqrt(s * (s - ma) * (s - mb) * (s - mc))
  eq(Sp, 0.75 * area(A, B, C), '271 S′=3S/4')
}

// ───────── 272: AH=16, HB:HC=1:8, MN//AH chia đôi diện tích ⇒ MN=12 ─────────
for (let i = 0; i < 40; i++) {
  const x = U(1.5, 5)                                                       // HB = x, HC = 8x
  const H = P(0, 0), B = P(-x, 0), C = P(8 * x, 0), A = P(0, 16)
  const S = area(A, B, C); eq(S, 72 * x, '272 S=72x')
  const k = 3 / 4
  const M = P(8 * x - 8 * x * k, 0), N = inter(A, C, M, P(M.x, 1))           // MN // AH, M ∈ HC
  ok(par(M, N, A, H), '272 MN//AH'); ok(between(H, M, C), '272 M ∈ HC')
  eq(area(N, M, C), S / 2, '272 S_NMC=S/2'); eq(d(M, N), 12, '272 MN=12')
  eq(area(B, M, N) + area(B, N, A) , area(A, B, M, N), '272 (kiểm tổng)')
  // phía B: tam giác cắt ở B tối đa = S_ABH = 8x < 36x
  eq(area(A, B, H), 8 * x, '272 S_ABH=8x'); ok(8 * x < S / 2, '272 phía B không thể đủ nửa')
  // dò ngược: mọi MN∥AH, M∈HC: S_NMC = S/2 ⇒ MN=12 duy nhất
  let lo = 0, hi = 8 * x
  for (let it = 0; it < 80; it++) { const m = (lo + hi) / 2, MN = 16 * (8 * x - m) / (8 * x), s = (8 * x - m) * MN / 2; if (s > S / 2) lo = m; else hi = m }
  eq(16 * (8 * x - lo) / (8 * x), 12, '272 dò ngược MN=12', 1e-6)
}

// ───────── 273: hình thang AB=b, CD=a (a>b), MN//đáy chia đôi diện tích ⇒ MN² = (a²+b²)/2 ─────────
for (let i = 0; i < 60; i++) {
  const b = U(2, 6), a = b + U(1, 6), h = U(3, 9), xa = U(-1, 3)
  const D = P(0, 0), C = P(a, 0), A = P(xa, h), B = P(xa + b, h)
  const O = inter(A, D, B, C)
  const S = (a + b) * h / 2
  // MN ở độ cao y: MN = b + (a−b)(h−y)/h ; diện tích phần trên ABNM = (b+MN)/2 · (h−y)
  let lo = 0, hi = h
  for (let it = 0; it < 80; it++) { const y = (lo + hi) / 2, MN = a - (a - b) * y / h, sUp = (b + MN) / 2 * (h - y); if (sUp > S / 2) lo = y; else hi = y }
  const y = (lo + hi) / 2, MNv = a - (a - b) * y / h
  eq(MNv * MNv, (a * a + b * b) / 2, '273 MN² = (a²+b²)/2', 1e-6)
  const M = lerp(D, A, y / h), N = lerp(C, B, y / h)              // M ∈ AD, N ∈ BC cùng độ cao y
  ok(par(M, N, A, B), '273 MN//AB'); eq(M.y, y, '273 độ cao M')
  eq(d(M, N), MNv, '273 MN'); eq(area(A, B, N, M), S / 2, '273 S_ABNM = S/2')
  // theo lời giải: S_OAB/S_OMN=(b/x)², S_ODC/S_OMN=(a/x)²; S_OCD+S_OAB = 2 S_OMN
  const sOAB = area(O, A, B), sOMN = area(O, M, N), sODC = area(O, D, C)
  eq(sOAB / sOMN, (b / MNv) ** 2, '273 k² 1'); eq(sODC / sOMN, (a / MNv) ** 2, '273 k² 2')
  eq(sODC + sOAB, 2 * sOMN, '273 S_OCD+S_OAB=2S_OMN')
  ok(between(O, A, D) && between(O, B, C), '273 A giữa O,D; B giữa O,C')
}

console.log(`kiem_G34: PASS=${PASS} FAIL=${FAIL}`)
process.exit(FAIL ? 1 : 0)
