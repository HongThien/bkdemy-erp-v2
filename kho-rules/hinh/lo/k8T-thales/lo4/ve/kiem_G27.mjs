// kiem_G27.mjs — máy kiểm số cho NDT-H3.37 … 45 (trạm G27). node kiem_G27.mjs  → in PASS/FAIL từng bài, phải 0 FAIL.
// Dựng toạ độ từ ĐỀ (không chép phép tính của lời giải), nhiều bộ số ngẫu nhiên khi đề tổng quát.
// Quy ước: ang(v, p, q) = góc tại đỉnh v giữa hai tia vp, vq (độ). ∠ABC = ang(B, A, C).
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
const mid = (a, b) => lerp(a, b, 0.5)
const inter = (a, b, c, e) => { const r = sub(b, a), s = sub(e, c), k = cr(r, s); return lerp(a, b, cr(sub(c, a), s) / k) }
const ang = (v, p, q) => Math.acos(Math.max(-1, Math.min(1, dot(sub(p, v), sub(q, v)) / (d(v, p) * d(v, q))))) * 180 / Math.PI
const par = (a, b, c, e) => Math.abs(cr(sub(b, a), sub(e, c))) < 1e-8 * len(sub(b, a)) * len(sub(e, c))
const perp = (a, b, c, e) => Math.abs(dot(sub(b, a), sub(e, c))) < 1e-8 * len(sub(b, a)) * len(sub(e, c))
const coll = (a, b, c) => Math.abs(cr(sub(b, a), sub(c, a))) < 1e-8 * Math.max(1, d(a, b) * d(a, c))
const between = (a, x, b) => coll(a, x, b) && dot(sub(a, x), sub(b, x)) < 0
const side = (a, b, p) => Math.sign(cr(sub(b, a), sub(p, a)))
const rot = (v, deg) => { const t = deg * Math.PI / 180; return P(v.x * Math.cos(t) - v.y * Math.sin(t), v.x * Math.sin(t) + v.y * Math.cos(t)) }
const lcg = (s) => () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296
const R = lcg(20251205)
const rnd = (a, b) => a + (b - a) * R()
const tamGiac = (ab, ac, bc) => { const x = (ab * ab - ac * ac + bc * bc) / (2 * bc); return [P(x, Math.sqrt(Math.max(0, ab * ab - x * x))), P(0, 0), P(bc, 0)] }   // [A, B, C]
const dongDang = (A, B, C, D, E, F, msg) => {                  // ΔABC ∽ ΔDEF theo đúng thứ tự đỉnh; trả tỉ số k = DE/AB
  const k = d(D, E) / d(A, B)
  eq(d(E, F) / d(B, C), k, msg + ' tỉ số BC'); eq(d(F, D) / d(C, A), k, msg + ' tỉ số CA')
  eq(ang(A, B, C), ang(D, E, F), msg + ' ∠A=∠D'); eq(ang(B, A, C), ang(E, D, F), msg + ' ∠B=∠E'); eq(ang(C, A, B), ang(F, D, E), msg + ' ∠C=∠F')
  return k
}
const bai = (ten, f) => { const f0 = FAIL, p0 = PASS; f(); console.log(`${FAIL === f0 ? 'PASS' : 'FAIL'}  ${ten}  (${PASS - p0} phép kiểm)`) }

// ───────── 37: góc xAy bất kì; AB=3, AC=10 trên Ax; AD=5, AE=6 trên Ay ─────────
bai('NDT-H3.37 (a: ΔABE∽ΔADC; b: BE/DC=3/5)', () => {
  for (let i = 0; i < 60; i++) {
    const th = rnd(5, 175), A = P(0, 0), ux = P(1, 0), uy = rot(P(1, 0), th)
    const B = mul(ux, 3), C = mul(ux, 10), D = mul(uy, 5), E = mul(uy, 6)
    eq(ang(A, B, E), ang(A, D, C), '37a ∠BAE=∠DAC'); eq(d(A, B) / d(A, D), d(A, E) / d(A, C), '37a AB/AD=AE/AC')
    dongDang(A, B, E, A, D, C, '37a ΔABE∽ΔADC')
    eq(d(B, E) / d(D, C), 3 / 5, '37b BE/DC=3/5')
  }
})

// ───────── 38: AB=4, AC=6; D ∈ tia đối AB (AD=3), E ∈ tia đối AC (AE=2); ∠ABC=∠AED ─────────
bai('NDT-H3.38 (∠ABC=∠AED)', () => {
  for (let i = 0; i < 60; i++) {
    const [A, B, C] = tamGiac(4, 6, rnd(2.1, 9.9))
    const D = add(A, mul(sub(A, B), 3 / 4)), E = add(A, mul(sub(A, C), 2 / 6))
    ok(between(B, A, D) && between(C, A, E), '38 A giữa B,D và C,E')
    eq(d(A, D), 3, '38 AD=3'); eq(d(A, E), 2, '38 AE=2')
    eq(ang(A, B, C), ang(A, E, D), '38 ∠BAC=∠EAD (đối đỉnh)')
    eq(d(A, B) / d(A, E), d(A, C) / d(A, D), '38 AB/AE=AC/AD'); eq(d(A, B) / d(A, E), 2, '38 tỉ số 2')
    dongDang(A, B, C, A, E, D, '38 ΔABC∽ΔAED')
    eq(ang(B, A, C), ang(E, A, D), '38 ∠ABC=∠AED')
  }
})

// ───────── 39: AB=3, BC=4,5; D ∈ BC, BD=2; ∠BAD=∠ACB ─────────
bai('NDT-H3.39 (∠BAD=∠ACB)', () => {
  for (let i = 0; i < 60; i++) {
    const [A, B, C] = tamGiac(3, rnd(1.55, 7.45), 4.5)
    const D = lerp(B, C, 2 / 4.5)
    ok(between(B, D, C), '39 D trong BC'); eq(d(B, D), 2, '39 BD=2')
    eq(d(B, A) / d(B, C), d(B, D) / d(B, A), '39 BA/BC=BD/BA'); eq(d(B, A) / d(B, C), 2 / 3, '39 tỉ số 2/3')
    dongDang(B, A, D, B, C, A, '39 ΔBAD∽ΔBCA')
    eq(ang(A, B, D), ang(C, A, B), '39 ∠BAD=∠ACB')
  }
})

// ───────── 40: ΔABC ∽ ΔDEF, trung tuyến AM, DN ⇒ AB/DE = AM/DN ─────────
bai('NDT-H3.40 (AB/DE=AM/DN)', () => {
  for (let i = 0; i < 60; i++) {
    const A = P(rnd(-3, 3), rnd(-3, 3)), B = P(rnd(-3, 3), rnd(-3, 3)), C = P(rnd(-3, 3), rnd(-3, 3))
    if (Math.abs(cr(sub(B, A), sub(C, A))) < 0.5) continue
    const s = rnd(0.3, 3), th = rnd(0, 360), t = P(rnd(-5, 5), rnd(-5, 5)), gp = R() < 0.5 ? -1 : 1   // gp = −1: phép đối xứng (đồng dạng nghịch)
    const f = (p) => add(mul(rot(P(gp * p.x, p.y), th), s), t)
    const D = f(A), E = f(B), F = f(C)
    dongDang(A, B, C, D, E, F, '40 ΔABC∽ΔDEF')
    const M = mid(B, C), N = mid(E, F)
    eq(d(B, M) / d(E, N), d(B, C) / d(E, F), '40 BM/EN=BC/EF')
    eq(ang(B, A, M), ang(E, D, N), '40 ∠ABM=∠DEN')
    dongDang(A, B, M, D, E, N, '40 ΔABM∽ΔDEN')
    eq(d(A, B) / d(D, E), d(A, M) / d(D, N), '40 AB/DE=AM/DN')
  }
})

// ───────── 41: hình thang ABCD (AB∥CD), AC²=AB·CD ⇒ ∠ABC=∠CAD ─────────
bai('NDT-H3.41 (∠ABC=∠CAD)', () => {
  let dem = 0
  for (let i = 0; i < 400 && dem < 60; i++) {
    const a = rnd(1, 4), c = rnd(a + 0.3, 9), AC = Math.sqrt(a * c), phi = rnd(5, 175) * Math.PI / 180
    const D = P(0, 0), C = P(c, 0), A = P(c - AC * Math.cos(phi), AC * Math.sin(phi)), B = add(A, P(a, 0))
    const cs = [cr(sub(B, A), sub(C, B)), cr(sub(C, B), sub(D, C)), cr(sub(D, C), sub(A, D)), cr(sub(A, D), sub(B, A))]
    if (!(cs.every((x) => x > 1e-9) || cs.every((x) => x < -1e-9))) continue            // ABCD phải là tứ giác lồi (hình thang thật)
    dem++
    ok(par(A, B, D, C), '41 AB∥CD'); eq(d(A, C) ** 2, d(A, B) * d(D, C), '41 AC²=AB·CD')
    eq(ang(A, B, C), ang(C, A, D), '41 ∠BAC=∠ACD (so le trong)')
    eq(d(A, B) / d(C, A), d(A, C) / d(C, D), '41 AB/CA=AC/CD')
    dongDang(A, B, C, C, A, D, '41 ΔABC∽ΔCAD')
    eq(ang(B, A, C), ang(A, C, D), '41 ∠ABC=∠CAD')
  }
  ok(dem >= 50, `41 đủ bộ số (${dem})`)
})

// ───────── 42: AB=2,5; AC=2; BC=3 ⇒ ∠A=2∠B (dựng D ∈ tia đối AC, AD=AB) ─────────
bai('NDT-H3.42 (∠A=2∠B)', () => {
  const [A, B, C] = tamGiac(2.5, 2, 3)
  eq(ang(A, B, C), 2 * ang(B, A, C), '42 ∠A=2∠B')
  const D = add(A, mul(sub(A, C), 2.5 / 2))
  ok(between(C, A, D), '42 A giữa C,D'); eq(d(A, D), d(A, B), '42 AD=AB'); eq(d(C, D), 4.5, '42 CD=4,5')
  eq(ang(B, A, D), ang(D, A, B), '42 ∠ABD=∠ADB')
  eq(ang(A, B, C), ang(B, A, D) + ang(D, A, B), '42 ∠BAC=∠ABD+∠ADB (góc ngoài)')
  eq(d(C, A) / d(C, B), d(C, B) / d(C, D), '42 CA/CB=CB/CD'); eq(d(C, A) / d(C, B), 2 / 3, '42 tỉ số 2/3')
  dongDang(C, A, B, C, B, D, '42 ΔCAB∽ΔCBD')
  eq(ang(B, A, C), ang(D, A, B), '42 ∠ABC=∠ADB')
  for (let i = 0; i < 50; i++) {                                // hình tam giác đổi chỗ / quay: tỉ số góc không đổi
    const th = rnd(0, 360), f = (p) => rot(p, th)
    eq(ang(f(A), f(B), f(C)), 2 * ang(f(B), f(A), f(C)), '42 ∠A=2∠B (quay)')
  }
})

// ───────── 43: hình chữ nhật ABCD, AD=2DC, M ∈ AB, DE phân giác ∠CDM (E ∈ BC) ⇒ DM=AM+2EC ─────────
bai('NDT-H3.43 (DM=AM+2EC)', () => {
  for (let i = 0; i < 80; i++) {
    const h = rnd(0.8, 3), m = rnd(0.05, 0.95) * h
    const A = P(0, 0), B = P(0, h), C = P(2 * h, h), D = P(2 * h, 0), M = P(0, m)
    eq(d(A, D), 2 * d(D, C), '43 AD=2DC')
    const u1 = mul(sub(C, D), 1 / d(C, D)), u2 = mul(sub(M, D), 1 / d(M, D)), E = inter(D, add(D, add(u1, u2)), B, C)
    ok(between(B, E, C), '43 E trong BC'); eq(ang(D, C, E), ang(D, E, M), '43 DE phân giác')
    eq(d(D, M), d(A, M) + 2 * d(E, C), '43 DM=AM+2EC')
    const F = P(C.x + m / 2, C.y)
    ok(between(E, C, F), '43 C giữa E,F'); eq(d(C, F), d(A, M) / 2, '43 CF=AM/2')
    dongDang(D, C, F, D, A, M, '43 ΔDCF∽ΔDAM')
    eq(d(D, M), 2 * d(D, F), '43 DM=2DF'); eq(ang(D, C, F), ang(D, A, M), '43 ∠CDF=∠ADM')
    eq(ang(D, A, M), 90 - ang(D, C, M), '43 ∠ADM=90°−∠CDM')
    eq(ang(D, C, E), ang(D, C, M) / 2, '43 ∠CDE=½∠CDM')
    eq(ang(D, E, F), 90 - ang(D, C, M) / 2, '43 ∠EDF=90°−½∠CDM'); eq(ang(D, A, E), 90 - ang(D, C, M) / 2, '43 ∠ADE=90°−½∠CDM')
    eq(ang(D, E, F), ang(D, A, E), '43 ∠EDF=∠ADE')
    eq(ang(E, D, F), ang(D, A, E), '43 ∠DEF=∠ADE (so le trong)'); ok(side(D, E, A) !== side(D, E, F), '43 A, F khác phía DE')
    eq(d(F, D), d(F, E), '43 FD=FE'); eq(d(E, F), d(E, C) + d(C, F), '43 EF=EC+CF')
  }
})

// ───────── 44: DE_SAU (cực trị) — không soạn lời giải, không kiểm ─────────

// ───────── 45: ΔABC đều, M ∈ AB, N ∈ BC, BM=BN; G trọng tâm ΔBMN, I trung điểm AN, P trung điểm MN ─────────
bai('NDT-H3.45 (a: ΔGPI∽ΔGNC; b: IC⊥GI)', () => {
  for (let i = 0; i < 80; i++) {
    const s = rnd(3, 9), t = rnd(0.12, 0.95) * s
    const B = P(0, 0), C = P(s, 0), A = P(s / 2, s * Math.sqrt(3) / 2), M = P(t / 2, t * Math.sqrt(3) / 2), N = P(t, 0)
    eq(d(A, B), d(B, C), '45 ABC đều'); eq(d(B, C), d(C, A), '45 ABC đều'); eq(d(B, M), d(B, N), '45 BM=BN')
    ok(between(A, M, B) && between(B, N, C), '45 M,N trong cạnh')
    const G = P((B.x + M.x + N.x) / 3, (B.y + M.y + N.y) / 3), Pm = mid(M, N), I = mid(A, N)
    eq(d(M, N), d(B, M), '45 ΔBMN đều (MN=BM)')
    ok(perp(G, Pm, M, N), '45 GP⊥MN'); eq(ang(N, G, B), 30, '45 ∠GNB=30°'); eq(ang(N, G, Pm), 30, '45 ∠GNP=30°')
    eq(d(G, Pm), d(G, N) / 2, '45 GP=GN/2'); eq(ang(G, Pm, N), 60, '45 ∠PGN=60°')
    ok(par(Pm, I, A, M), '45 PI∥AM'); eq(d(Pm, I), d(A, M) / 2, '45 PI=AM/2'); eq(d(A, M), d(N, C), '45 AM=NC'); eq(d(Pm, I), d(N, C) / 2, '45 PI=NC/2')
    ok(side(M, N, I) === side(M, N, A) && side(M, N, B) !== side(M, N, I) && side(M, N, G) !== side(M, N, I), '45 vị trí phía MN')
    eq(ang(Pm, M, I), 60, '45 ∠MPI=60°'); eq(ang(Pm, G, M), 90, '45 ∠GPM=90°')
    eq(ang(Pm, G, I), 150, '45 ∠GPI=150°'); eq(ang(N, G, C), 150, '45 ∠GNC=150°')
    eq(d(G, Pm) / d(G, N), d(Pm, I) / d(N, C), '45 GP/GN=PI/NC'); eq(d(G, Pm) / d(G, N), 0.5, '45 tỉ số 1/2')
    dongDang(G, Pm, I, G, N, C, '45a ΔGPI∽ΔGNC')
    ok(Math.sign(cr(sub(Pm, G), sub(I, G))) === Math.sign(cr(sub(N, G), sub(C, G))), '45 đồng dạng thuận (cùng hướng)')
    // ý b
    eq(d(G, I) / d(G, C), 0.5, '45b GI/GC=1/2'); eq(ang(G, I, Pm), ang(G, C, N), '45b ∠IGP=∠CGN')
    eq(ang(G, I, C), ang(G, I, Pm) + ang(G, Pm, C), '45b ∠IGC=∠IGP+∠PGC'); eq(ang(G, C, N) + ang(G, Pm, C), ang(G, Pm, N), '45b ∠CGN+∠PGC=∠PGN')
    eq(ang(G, I, C), 60, '45b ∠IGC=60°')
    const D = sub(mul(I, 2), G)
    eq(d(I, D), d(I, G), '45b ID=IG'); ok(between(G, I, D), '45b I giữa G,D'); eq(d(G, D), d(G, C), '45b GD=GC')
    eq(ang(G, D, C), 60, '45b ∠DGC=60°'); eq(d(C, D), d(G, C), '45b ΔGCD đều')
    eq(ang(I, G, C), 90, '45b ∠GIC=90°'); ok(perp(C, I, G, I), '45b IC⊥GI')
  }
})

console.log(`\nTỔNG: ${PASS} phép kiểm, ${FAIL} FAIL`)
process.exit(FAIL ? 1 : 0)
