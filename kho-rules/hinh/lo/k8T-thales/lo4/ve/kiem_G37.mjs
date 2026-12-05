// kiem_G37.mjs — verify số cho 8 bài DE_SAU (TCHH-5.1, 5.8, 5.15, 3.II.8, 3.II.VD10, 3.II.16, 4.7, 4.12), trạm G37.
// Chạy: node kiem_G37.mjs — mỗi khẳng định của lời giải (từng ô sơ đồ) được thử trên toạ độ ngẫu nhiên; ≥ 50 bộ mỗi bài.
// Ký hiệu: an(X,Y,Z) = ∠XYZ (đỉnh ở GIỮA), tính bằng độ.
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
const perp = (a, b, c, e) => Math.abs(dot(sub(b, a), sub(e, c))) < 1e-8 * len(sub(b, a)) * len(sub(e, c))
const an = (p, v, q) => Math.acos(Math.max(-1, Math.min(1, dot(sub(p, v), sub(q, v)) / (d(v, p) * d(v, q))))) * 180 / Math.PI
const between = (a, x, b) => coll(a, x, b) && dot(sub(a, x), sub(b, x)) < 0           // x nằm giữa a, b
const rot = (v, deg) => { const t = deg * Math.PI / 180; return P(v.x * Math.cos(t) - v.y * Math.sin(t), v.x * Math.sin(t) + v.y * Math.cos(t)) }
const ortho = (a, b, c) => inter(a, foot(a, b, c), b, foot(b, a, c))
const lcg = (s) => () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296
const incenter = (a, b, c) => { const la = d(b, c), lb = d(c, a), lc = d(a, b), s = la + lb + lc; return P((la * a.x + lb * b.x + lc * c.x) / s, (la * a.y + lb * b.y + lc * c.y) / s) }
const nhon = (R) => { for (;;) { const A = P(R() * 8 - 1, 4 + R() * 3), B = P(-3 - R() * 3, 0), C = P(2 + R() * 5, 0); if (an(B, A, C) < 88 && an(A, B, C) < 88 && an(A, C, B) < 88) return { A, B, C } } }
const R = lcg(20251205)

// ───────── TCHH-5.1 (→ HH00163, soát C: theo sách — điểm F, ACFD hình bình hành) ─────────
for (let i = 0; i < 60; i++) {
  const a = 0.5 + R() * 6, th = R() * 360, flip = R() < 0.5 ? -1 : 1
  const C = P(0, 0), A = rot(P(0, flip * a), th), B = rot(P(3 * a, 0), th), E = rot(P(a, 0), th), D = rot(P(2 * a, 0), th)
  eq(d(B, D), d(D, E), '5.1 BD=DE'); eq(d(D, E), d(E, C), '5.1 DE=EC'); eq(d(B, C), 3 * d(A, C), '5.1 BC=3AC'); eq(an(A, C, B), 90, '5.1 ∠C=90°')
  ok(between(B, D, E) && between(D, E, C), '5.1 thứ tự B, D, E, C')
  eq(an(A, E, C), 45, '5.1 n1 ∠AEC=45°'); eq(an(E, A, C), 45, '5.1 n1 ∠EAC=45°')
  const F = sub(add(C, D), A)                                   // ACFD hình bình hành: F = C + D − A
  ok(par(A, C, D, F), '5.1 n2 DF∥AC'); eq(d(D, F), d(A, C), '5.1 n2 DF=AC'); ok(perp(D, F, B, C), '5.1 n2 DF⊥BC')
  eq(d(D, F), d(D, B), '5.1 n2 DF=DB'); eq(d(D, F), d(D, E), '5.1 n2 DF=DE')
  eq(an(D, F, B), 45, '5.1 n3 ∠DFB=45°'); eq(an(D, F, E), 45, '5.1 n3 ∠DFE=45°'); eq(an(B, F, E), 90, '5.1 n3 ∠BFE=90°')
  ok(cr(sub(D, F), sub(B, F)) * cr(sub(D, F), sub(E, F)) < 0, '5.1 n3 tia FD nằm giữa FB, FE')
  eq(d(lerp(A, F, 0.5), E), 0, '5.1 n4 E trung điểm AF', 1e-9); ok(between(A, E, F), '5.1 n4 E giữa A, F')
  eq(d(F, A), 2 * Math.SQRT2 * a, '5.1 n5 FA=2a√2'); eq(d(F, B), Math.SQRT2 * a, '5.1 n5 FB=a√2'); eq(d(C, D), 2 * a, '5.1 n5 CD=2a')
  eq(d(F, A) / d(F, B), 2, '5.1 n5 FA/FB=2'); eq(d(C, D) / d(C, A), 2, '5.1 n5 CD/CA=2')
  eq(an(A, F, B), 90, '5.1 n6 ∠AFB=90°'); eq(an(D, C, A), 90, '5.1 n6 ∠DCA=90°')
  eq(d(F, A) / d(C, D), d(F, B) / d(C, A), '5.1 n6 FA/CD=FB/CA'); eq(d(A, B) / d(D, A), d(F, A) / d(C, D), '5.1 n6 AB/DA cùng tỉ số')
  eq(an(F, A, B), an(C, D, A), '5.1 n7 ∠FAB=∠CDA'); eq(an(F, A, B), an(E, A, B), '5.1 n7 ∠FAB=∠EAB')
  eq(an(B, A, E) + an(E, A, C), an(B, A, C), '5.1 n8 tia AE nằm giữa AB, AC'); eq(an(B, A, C) + an(A, B, C), 90, '5.1 n8 ∠BAC+∠ABC=90°')
  eq(an(A, E, C) + an(A, D, C) + an(A, B, C), 90, '5.1 n8 kết luận')
}

// ───────── TCHH-5.8 (→ HH00163): tâm nội tiếp △DEF = H ⇒ H = trực tâm ─────────
for (let i = 0; i < 60; i++) {
  const { A, B, C } = nhon(R)
  const D = foot(A, B, C), E = foot(B, C, A), F = foot(C, A, B)
  ok(between(B, D, C) && between(C, E, A) && between(A, F, B), '5.8 chân đường cao nằm trong cạnh')
  eq(d(A, E) / d(A, F), d(A, B) / d(A, C), '5.8 n1 AE/AF=AB/AC (△ABE∼△ACF)'); eq(d(A, E) / d(A, B), d(A, F) / d(A, C), '5.8 n1 AE/AB=AF/AC')
  eq(an(A, F, E), an(A, C, B), '5.8 n1 ∠AFE=∠ACB'); eq(an(A, E, F), an(A, B, C), '5.8 n1 ∠AEF=∠ABC')
  eq(d(B, D) / d(B, F), d(B, A) / d(B, C), '5.8 n2 BD/BF=BA/BC'); eq(an(B, F, D), an(B, C, A), '5.8 n2 ∠BFD=∠BCA'); eq(an(B, D, F), an(B, A, C), '5.8 n2 ∠BDF=∠BAC')
  eq(d(C, D) / d(C, E), d(C, A) / d(C, B), '5.8 n3 CD/CE=CA/CB'); eq(an(C, D, E), an(C, A, B), '5.8 n3 ∠CDE=∠CAB'); eq(an(C, E, D), an(C, B, A), '5.8 n3 ∠CED=∠CBA')
  eq(an(A, F, E), an(B, F, D), '5.8 n4 ∠AFE=∠BFD')
  eq(an(E, F, C), 90 - an(A, F, E), '5.8 n4 ∠EFC=90°−∠AFE'); eq(an(D, F, C), 90 - an(B, F, D), '5.8 n4 ∠DFC=90°−∠BFD')
  eq(an(E, F, C), an(C, F, D), '5.8 n4 ∠EFC=∠CFD'); eq(an(E, F, C) + an(C, F, D), an(E, F, D), '5.8 n4 tia FC nằm trong góc DFE')
  ok(cr(sub(C, F), sub(E, F)) * cr(sub(C, F), sub(D, F)) < 0, '5.8 n4 E, D khác phía đường FC')
  eq(an(A, E, F), an(C, E, D), '5.8 n5 ∠AEF=∠CED'); eq(an(F, E, B), an(B, E, D), '5.8 n5 ∠FEB=∠BED (EB phân giác)'); ok(cr(sub(B, E), sub(F, E)) * cr(sub(B, E), sub(D, E)) < 0, '5.8 n5 F, D khác phía EB')
  const H = ortho(A, B, C), I = incenter(D, E, F)
  eq(H.x, I.x, '5.8 n6 trực tâm trùng tâm nội tiếp △DEF (x)'); eq(H.y, I.y, '5.8 n6 (y)')
  ok(coll(F, H, C) && coll(E, H, B) && coll(D, H, A), '5.8 n6 H thuộc CF, BE, AD')
}

// ───────── TCHH-5.15 (→ HH00129) ─────────
{
  let soBo = 0, dung = 0
  for (let i = 0; i < 200 && dung < 60; i++) {
    const al = 18 + R() * 20, be = 45 + R() * 60, c0 = 3 + R() * 3, th0 = R() * 360
    const r = Math.sin(be * Math.PI / 180) / Math.sin((al + be) * Math.PI / 180)
    const dirn = (k) => rot(P(1, 0), th0 + k * al)
    const A = P(0, 0), B = mul(dirn(0), c0), C = mul(dirn(1), c0 * r), D = mul(dirn(2), c0 * r * r), E = mul(dirn(3), c0 * r ** 3)
    const pts = [A, B, C, D, E]; let lo = true, s0 = 0
    for (let k = 0; k < 5; k++) { const z = cr(sub(pts[(k + 1) % 5], pts[k]), sub(pts[(k + 2) % 5], pts[(k + 1) % 5])); if (!s0) s0 = Math.sign(z); else if (Math.sign(z) !== s0) lo = false }
    if (!lo) { soBo++; continue }
    dung++
    eq(an(B, A, C), an(C, A, D), '5.15 gt ∠BAC=∠CAD'); eq(an(C, A, D), an(D, A, E), '5.15 gt ∠CAD=∠DAE')
    eq(an(A, B, C), an(A, C, D), '5.15 gt ∠ABC=∠ACD'); eq(an(A, C, D), an(A, D, E), '5.15 gt ∠ACD=∠ADE')
    eq(d(A, B) / d(A, C), d(A, C) / d(A, D), '5.15 n1 AB/AC=AC/AD'); eq(d(A, C) / d(A, D), d(A, D) / d(A, E), '5.15 n1 AC/AD=AD/AE')
    eq(an(B, A, D), an(B, A, C) + an(C, A, D), '5.15 n2 tia AC nằm giữa AB, AD'); eq(an(C, A, E), an(C, A, D) + an(D, A, E), '5.15 n2 tia AD nằm giữa AC, AE')
    eq(an(B, A, D), an(C, A, E), '5.15 n2 ∠BAD=∠CAE')
    eq(d(A, B) / d(A, C), d(A, D) / d(A, E), '5.15 n3 AB/AC=AD/AE'); eq(an(A, B, D), an(A, C, E), '5.15 n3 ∠ABD=∠ACE')
    const Pp = inter(B, D, A, C), Q = inter(C, E, A, D)
    ok(between(A, Pp, C) && between(A, Q, D), '5.15 P ∈ đoạn AC, Q ∈ đoạn AD')
    eq(an(B, A, Pp), an(C, A, Q), '5.15 n4 ∠BAP=∠CAQ'); eq(an(A, B, Pp), an(A, C, Q), '5.15 n4 ∠ABP=∠ACQ'); eq(d(A, Pp) / d(A, Q), d(A, B) / d(A, C), '5.15 n4 AP/AQ=AB/AC')
    eq(d(A, Pp) / d(A, C), d(A, Q) / d(A, D), '5.15 n5 AP/AC=AQ/AD'); ok(par(Pp, Q, C, D), '5.15 n5 PQ∥CD')
    const M = inter(B, D, C, E), I = lerp(C, D, 0.5)
    ok(coll(Pp, M, D) && coll(C, M, Q), '5.15 n6 M = PD ∩ QC'); ok(coll(A, M, I), '5.15 n6 A, M, trung điểm CD thẳng hàng')
  }
  ok(dung >= 50, '5.15 đủ ≥ 50 bộ lồi: ' + dung)
  console.log('  5.15: bỏ', soBo, 'bộ không lồi · dùng', dung)
}

// ───────── TCHH-3.II.8 (→ HH00129): hình thoi ABCD, ∠A = 60°, M, N ─────────
for (let i = 0; i < 60; i++) {
  const a = 0.5 + R() * 5, th = R() * 360, s = 1.15 + R() * 3
  const A = P(0, 0), D = rot(P(a, 0), th), B = rot(P(a * 0.5, a * Math.sqrt(3) / 2), th), C = add(B, sub(D, A))
  eq(an(B, A, D), 60, '8 ∠A=60°'); eq(d(A, B), d(B, C), '8 AB=BC'); eq(d(A, B), d(A, D), '8 AB=AD')
  const M = lerp(A, B, s), N = inter(M, C, A, D)
  ok(between(A, B, M) && between(A, D, N) && between(M, C, N), '8 B nằm giữa A,M · D nằm giữa A,N · C nằm giữa M,N')
  ok(par(B, C, A, N) && par(C, D, A, M), '8 BC∥AN, CD∥AM')
  eq(d(M, B) / d(B, A), d(M, C) / d(C, N), '8a n1 MB/BA=CM/CN'); eq(d(M, C) / d(C, N), d(A, D) / d(D, N), '8a n2 CM/CN=AD/DN')
  eq(d(M, B) * d(D, N), a * a, '8a n3 BM·DN=a²')
  const K = inter(B, N, D, M)
  ok(between(B, K, N) && between(D, K, M), '8b K nằm giữa B,N và giữa D,M')
  eq(d(B, D), a, '8b BD=a (⊿ABD đều)'); eq(an(M, B, D), 120, '8b ∠MBD=120°'); eq(an(B, D, N), 120, '8b ∠BDN=120°')
  eq(d(M, B) / d(B, D), d(B, D) / d(D, N), '8b MB/BD=BD/DN')
  eq(an(B, M, D), an(D, B, N), '8b ∠BMD=∠DBN (△MBD∼△BDN)'); eq(d(M, D) / d(B, N), d(M, B) / d(B, D), '8b MD/BN=MB/BD (tương ứng)')
  eq(an(K, B, D), an(N, B, D), '8b ∠KBD=∠DBN (K thuộc BN)'); eq(an(B, M, D), an(K, B, D), '8b ∠BMD=∠KBD'); eq(an(M, D, B), an(B, D, K), '8b ∠MDB=∠BDK (K thuộc DM)')
  eq(an(B, K, D), an(M, B, D), '8b △MBD∼△BKD ⇒ ∠BKD=∠MBD'); eq(an(B, K, D), 120, '8b ∠BKD=120°')
}

// ───────── TCHH-3.II.VD10 (→ HH00163) ─────────
for (let i = 0; i < 60; i++) {
  const { A, B, C } = nhon(R)
  const E = foot(B, A, C), F = foot(C, A, B), H = foot(F, B, C), K = foot(E, B, C)
  const M = inter(H, add(H, sub(C, A)), A, B), N = inter(K, add(K, sub(B, A)), A, C)
  ok(between(A, M, B) && between(A, N, C), 'VD10 M ∈ AB, N ∈ AC')
  eq(d(A, M) / d(A, B), d(C, H) / d(C, B), 'VD10 n1 AM/AB=CH/CB'); eq(d(A, N) / d(A, C), d(B, K) / d(B, C), 'VD10 n1 AN/AC=BK/BC')
  eq(d(A, M) / d(A, N), (d(A, B) / d(A, C)) * (d(C, H) / d(B, K)), 'VD10 n1 AM/AN=(AB/AC)(CH/BK)')
  eq(d(B, E) ** 2, d(B, K) * d(B, C), 'VD10 n2 BE²=BK·BC'); eq(d(C, F) ** 2, d(C, H) * d(C, B), 'VD10 n2 CF²=CH·CB')
  eq(d(C, H) / d(B, K), d(C, F) ** 2 / d(B, E) ** 2, 'VD10 n3 CH/BK=CF²/BE²')
  eq(d(A, M) / d(A, N), (d(A, B) / d(A, C)) * (d(C, F) ** 2 / d(B, E) ** 2), 'VD10 n4 AM/AN=(AB/AC)(CF²/BE²)')
  eq(an(B, A, E), an(C, A, F), 'VD10 n5 ∠A chung'); eq(d(A, B) / d(A, C), d(B, E) / d(C, F), 'VD10 n5 AB/AC=BE/CF'); eq(d(B, E) / d(C, F), d(A, E) / d(A, F), 'VD10 n5 BE/CF=AE/AF')
  eq(d(A, M) / d(A, N), d(C, F) / d(B, E), 'VD10 n6 AM/AN=CF/BE'); eq(d(C, F) / d(B, E), d(A, F) / d(A, E), 'VD10 n6 CF/BE=AF/AE')
  eq(d(A, M) / d(A, F), d(A, N) / d(A, E), 'VD10 n7 AM/AF=AN/AE'); ok(par(M, N, F, E), 'VD10 n7 MN∥EF')
}

// ───────── TCHH-3.II.16 (→ HH00163) ─────────
{
  let dung = 0
  for (let i = 0; i < 4000 && dung < 60; i++) {
    const { A, B, C } = nhon(R)
    const H = foot(A, B, C), D = lerp(A, H, 0.05 + R() * 0.9)
    const nC = P(-(C.y - D.y), C.x - D.x), nB = P(-(B.y - D.y), B.x - D.x)           // phương vuông góc DC, DB
    const E = inter(D, add(D, nC), A, B), F = inter(D, add(D, nB), A, C)
    if (!(between(A, E, B) && between(A, F, C))) continue
    dung++
    eq(an(E, D, C), 90, '16 ∠EDC=90°'); eq(an(F, D, B), 90, '16 ∠FDB=90°')
    const M = inter(D, E, B, C), N = inter(D, F, B, C)
    ok(between(M, B, H) && between(B, H, C) && between(H, C, N), '16 thứ tự M,B,H,C,N')
    ok(between(D, E, M) && between(D, F, N), '16 E nằm giữa D,M · F nằm giữa D,N')
    eq(d(H, D) ** 2, d(H, M) * d(H, C), '16 n1 HD²=HM·HC'); eq(d(H, D) ** 2, d(H, B) * d(H, N), '16 n2 HD²=HB·HN')
    eq(d(H, B) / d(H, M), d(H, C) / d(H, N), '16 n3 HB/HM=HC/HN'); eq(d(H, B) / d(B, M), d(H, C) / d(C, N), '16 n3 HB/BM=HC/CN')
    const Pp = inter(D, add(D, sub(C, B)), A, B), Q = inter(D, add(D, sub(C, B)), A, C)
    ok(between(A, Pp, B) && between(A, Q, C), '16 P, Q trong cạnh')
    eq(d(Pp, D) / d(B, M), d(E, D) / d(E, M), '16 n4 PD/BM=ED/EM'); eq(d(Pp, D) / d(B, H), d(A, D) / d(A, H), '16 n4 PD/BH=AD/AH')
    eq(d(B, H) / d(B, M), (d(E, D) / d(E, M)) * (d(A, H) / d(A, D)), '16 n4 BH/BM=(ED/EM)(AH/AD)')
    eq(d(Q, D) / d(C, N), d(F, D) / d(F, N), '16 n5 QD/CN=FD/FN'); eq(d(Q, D) / d(C, H), d(A, D) / d(A, H), '16 n5 QD/CH=AD/AH')
    eq(d(C, H) / d(C, N), (d(F, D) / d(F, N)) * (d(A, H) / d(A, D)), '16 n5 CH/CN=(FD/FN)(AH/AD)')
    eq(d(E, D) / d(E, M), d(F, D) / d(F, N), '16 n6 ED/EM=FD/FN')
    eq(d(E, D) / d(D, M), d(F, D) / d(D, N), '16 n7 ED/DM=FD/DN'); ok(par(E, F, B, C), '16 n7 EF∥BC')
  }
  ok(dung >= 50, '16 đủ ≥ 50 bộ hợp lệ: ' + dung)
}

// ───────── TCHH-4.7 (→ HH00127): bốn đường thẳng ⇒ bốn trực tâm thẳng hàng; bổ đề + ứng dụng ─────────
{
  const dg = (p, q) => ({ p, q })
  const giao = (l, m) => inter(l.p, l.q, m.p, m.q)
  const hoTamTG = (l1, l2, l3) => ortho(giao(l1, l2), giao(l2, l3), giao(l1, l3))
  // Kiểm cho đường thứ t là "cát tuyến", ba đường còn lại tạo tam giác; điểm U_k = (đường k) ∩ (cát tuyến); đối tác của U_k = trực tâm tam giác tạo bởi 3 đường trừ đường k
  const kiemBoDe = (L, t, nhan) => {
    const tr = [0, 1, 2, 3].filter((k) => k !== t)
    const pt = tr.map((k) => giao(L[k], L[t]))
    const ptn = tr.map((k) => hoTamTG(...[0, 1, 2, 3].filter((j) => j !== k).map((j) => L[j])))
    const v = sub(L[t].q, L[t].p), s = pt.map((p) => dot(sub(p, L[t].p), v))
    const [ix, iy, iz] = [0, 1, 2].sort((i, j) => s[i] - s[j])
    const X = pt[ix], Y = pt[iy], Z = pt[iz], X1 = ptn[ix], Y1 = ptn[iy], Z1 = ptn[iz]
    ok(between(X, Y, Z), nhan + ' Y nằm giữa X,Z')
    ok(par(X, Y1, Y, X1) && par(Y, Z1, Z, Y1) && par(Z, X1, X, Z1), nhan + ' gt bổ đề: XY1∥YX1, YZ1∥ZY1, ZX1∥XZ1')
    const U = inter(X, Y1, Z, X1), V = inter(Z, Y1, X, Z1)
    ok(par(X, V, Z, U), nhan + ' n1 XV∥ZU'); const Yb = inter(X, U, Z, V); eq(Yb.x, Y1.x, nhan + ' n1 Y1=XU∩ZV (x)'); eq(Yb.y, Y1.y, nhan + ' n1 (y)')
    ok(coll(Z, X1, U) && coll(X, Z1, V), nhan + ' X1∈ZU, Z1∈XV')
    eq(d(Z, X1) / d(Z, U), d(Z, Y) / d(Z, X), nhan + ' n2 ZX1/ZU=ZY/ZX'); eq(d(X, Z1) / d(X, V), d(X, Y) / d(X, Z), nhan + ' n2 XZ1/XV=XY/XZ')
    eq(d(U, X1) / d(U, Z), d(X, Y) / d(X, Z), nhan + ' n2 UX1/UZ=XY/XZ')
    eq(d(Y1, X) / d(Y1, U), d(X, V) / d(Z, U), nhan + ' n3 Y1X/Y1U=XV/ZU (đồng hồ cát)')
    ok(coll(X1, Y1, Z1), nhan + ' n3 X1,Y1,Z1 thẳng hàng')
    return [X1, Y1, Z1]
  }
  let dung = 0
  for (let i = 0; i < 80; i++) {
    const rd = () => P(R() * 10 - 5, R() * 10 - 5)
    const L = [dg(rd(), rd()), dg(rd(), rd()), dg(rd(), rd()), dg(rd(), rd())]
    dung++
    const Ht = [0, 1, 2, 3].map((o) => hoTamTG(...[0, 1, 2, 3].filter((k) => k !== o).map((k) => L[k])))
    for (let t = 0; t < 4; t++) {
      const tt = kiemBoDe(L, t, `4.7[t=${t}]`)
      ok(tt.every((q) => Ht.some((h) => d(h, q) < 1e-7)), '4.7 ba điểm của bổ đề là trực tâm của ba tam giác chứa L[t]')
    }
    ok(coll(Ht[0], Ht[1], Ht[2]) && coll(Ht[0], Ht[1], Ht[3]), '4.7 bốn trực tâm thẳng hàng')
  }
  ok(dung >= 50, '4.7 ≥ 50 bộ')
}

// ───────── TCHH-4.12 (→ HH00163): hình bình hành ABCD (∠A tù), P, Q hình chiếu của C ─────────
{
  let dung = 0, thu = 0
  while (dung < 60 && thu < 8000) {
    thu++
    const a = 2 + R() * 4, dd = 2 + R() * 4, al = 100 + R() * 45, th = R() * 360
    if (Math.abs(a - dd) < 0.3) continue
    const A = P(0, 0), B = rot(P(a, 0), th), D = rot(mul(P(Math.cos(al * Math.PI / 180), Math.sin(al * Math.PI / 180)), dd), th), C = add(B, D)
    const Pp = foot(C, A, B), Q = foot(C, A, D)
    if (!(between(A, Pp, B) && between(A, Q, D))) continue
    const Bp = foot(B, A, C), Dp = foot(D, A, C)
    ok(between(A, Bp, C) && between(A, Dp, C), '12 B′, D′ nằm trong đoạn AC (soát C: chứng minh từ góc nhọn, không lọc)')
    dung++
    const M = inter(Pp, Q, B, D)
    eq(an(A, B, C), an(A, D, C), '12 ∠ABC=∠ADC'); eq(an(C, B, Pp), an(C, D, Q), '12 n1 ∠CBP=∠CDQ'); eq(an(B, Pp, C), 90, '12 ∠CPB=90°'); eq(an(D, Q, C), 90, '12 ∠CQD=90°')
    eq(d(Pp, B) / d(Q, D), d(C, B) / d(C, D), '12 n1 PB/QD=CB/CD'); eq(d(C, Pp) / d(C, Q), d(C, B) / d(C, D), '12 n1 CP/CQ=CB/CD')
    eq((d(Pp, A) / d(Pp, B)) * (d(M, B) / d(M, D)) * (d(Q, D) / d(Q, A)), 1, '12 n2 Mê-nê-la-uýt cho △ABD, cát tuyến PQM')
    ok(!between(B, M, D), '12 n2 M nằm ngoài đoạn BD')
    eq(d(M, B) / d(M, D), (d(C, B) * d(Q, A)) / (d(C, D) * d(Pp, A)), '12 n2 MB/MD=CB·QA/(CD·PA)')
    eq(an(B, C, Bp), an(C, A, Q), '12 n3 ∠BCB′=∠CAQ'); eq(an(D, C, Dp), an(C, A, Pp), '12 n3 ∠DCD′=∠CAP')
    eq(d(C, Bp), d(C, B) * d(A, Q) / d(A, C), '12 n3 CB′=CB·AQ/AC'); eq(d(C, Dp), d(C, D) * d(A, Pp) / d(A, C), '12 n3 CD′=CD·AP/AC')
    eq(d(C, Bp) / d(C, Dp), d(M, B) / d(M, D), '12 n3 CB′/CD′=MB/MD')
    const Mp = foot(M, A, C)
    ok(par(B, Bp, M, Mp) && par(D, Dp, M, Mp), '12 n4 BB′∥MM′∥DD′')
    eq(d(Mp, Bp) / d(Mp, Dp), d(M, B) / d(M, D), '12 n4 M′B′/M′D′=MB/MD')
    ok(!between(Bp, Mp, Dp) && !between(Bp, C, Dp), '12 n5 C, M′ nằm ngoài đoạn B′D′')
    eq(Mp.x, C.x, '12 n5 M′=C (x)'); eq(Mp.y, C.y, '12 n5 M′=C (y)'); ok(perp(C, M, C, A), '12 CM⊥CA')
  }
  ok(dung >= 50, '4.12 đủ ≥ 50 bộ: ' + dung)
}

console.log(`\nPASS ${PASS} · FAIL ${FAIL}`)
process.exit(FAIL ? 1 : 0)
