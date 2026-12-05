// kiem_G30.mjs — verify số cho VHB2 §16: VD37, VD38, BT 229–237 (trạm G30). node kiem_G30.mjs
// Quy ước: an(p, v, q) = số đo góc ∠pvq (đỉnh v ở giữa).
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
const an = (p, v, q) => Math.acos(Math.max(-1, Math.min(1, dot(sub(p, v), sub(q, v)) / (d(v, p) * d(v, q))))) * 180 / Math.PI
const between = (a, x, b) => coll(a, x, b) && dot(sub(a, x), sub(b, x)) < 0
const side = (a, b, p) => Math.sign(cr(sub(b, a), sub(p, a)))
const rot = (v, deg) => { const t = deg * Math.PI / 180; return P(v.x * Math.cos(t) - v.y * Math.sin(t), v.x * Math.sin(t) + v.y * Math.cos(t)) }
const lcg = (s) => () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296
const tamGiac = (a, b, c) => { // B=(0,0), C=(a,0), A phía trên; BC=a, CA=b, AB=c
  const x = (c * c + a * a - b * b) / (2 * a), y = Math.sqrt(Math.max(0, c * c - x * x)); return { A: P(x, y), B: P(0, 0), C: P(a, 0) }
}
const R = lcg(30)

// ───────── VD37: AD phân giác, tia Cx: ∠DCx = ∠BAD (Cx khác phía A đối với BC), I = AD ∩ Cx ─────────
for (let i = 0; i < 80; i++) {
  const a = 3 + R() * 6, b = 3 + R() * 6, c = 3 + R() * 6
  if (a + b <= c + 0.2 || a + c <= b + 0.2 || b + c <= a + 0.2) continue
  const { A, B, C } = tamGiac(a, b, c)
  const D = lerp(B, C, c / (b + c))                     // BD/DC = AB/AC
  const m = d(D, B), n = d(D, C)
  eq(an(B, A, D), an(D, A, C), 'VD37 AD phân giác')
  const gA = an(B, A, D)
  let I = null
  for (const s of [1, -1]) {
    const X = add(C, rot(sub(B, C), s * gA))
    if (side(B, C, X) !== side(B, C, A)) I = inter(A, D, C, X)
  }
  ok(I && between(A, D, I), 'VD37 D nằm giữa A và I')
  eq(an(D, C, I), gA, 'VD37 ∠DCI=∠BAD')
  // ý a: ΔABD ∽ ΔCID (g.g)
  eq(an(B, A, D), an(D, C, I), 'VD37a ∠BAD=∠ICD'); eq(an(A, D, B), an(I, D, C), 'VD37a ∠BDA=∠IDC (đối đỉnh)')
  eq(an(A, B, D), an(C, I, D), 'VD37a ∠B=∠I'); eq(d(A, D) / d(B, D), d(C, D) / d(I, D), 'VD37a AD/BD=CD/ID')
  eq(d(A, D) * d(D, I), m * n, 'VD37a AD·DI=mn')
  // ý b: ΔABD ∽ ΔAIC (g.g)
  eq(an(B, A, D), an(I, A, C), 'VD37b ∠BAD=∠IAC'); eq(an(A, B, D), an(A, I, C), 'VD37b ∠B=∠I')
  eq(d(A, B) / d(A, I), d(A, D) / d(A, C), 'VD37b AB/AI=AD/AC'); eq(d(A, D) * d(A, I), b * c, 'VD37b AD·AI=bc')
  eq(d(A, I), d(A, D) + d(D, I), 'VD37b AI=AD+DI'); eq(d(A, D) ** 2, b * c - m * n, 'VD37b AD²=bc−mn')
}

// ───────── VD38: ABCD hbh ⊃ hình thang EFGH (E∈AD, F∈AB, G∈BC, H∈CD, EF∥GH) ⇒ A, O, C thẳng hàng ─────────
{
  let dem = 0
  for (let i = 0; i < 6000 && dem < 100; i++) {
    const u = P(3 + R() * 4, (R() - 0.5) * 2), v = P((R() - 0.5) * 3, 2.5 + R() * 3)
    const A = P(0, 0), B = add(A, u), D = add(A, v), C = add(B, v)
    const E = lerp(A, D, 0.1 + 0.8 * R()), F = lerp(A, B, 0.1 + 0.8 * R()), H = lerp(D, C, 0.1 + 0.8 * R())
    const G = inter(B, C, H, add(H, sub(F, E)))               // G ∈ BC, GH ∥ EF
    if (!between(B, G, C)) continue
    if (dot(sub(F, E), sub(H, G)) >= 0) continue              // EFGH lồi ⇒ EF, GH ngược hướng
    const cs = [cr(sub(F, E), sub(G, F)), cr(sub(G, F), sub(H, G)), cr(sub(H, G), sub(E, H)), cr(sub(E, H), sub(F, E))]
    if (!(cs.every((x) => x > 0) || cs.every((x) => x < 0))) continue
    dem++
    ok(par(E, F, G, H), 'VD38 EF∥GH')
    const O = inter(E, G, F, H)
    ok(between(E, O, G) && between(F, O, H), 'VD38 O nằm trong hai đường chéo')
    ok(coll(A, O, C), 'VD38 A,O,C thẳng hàng')
    const M = inter(A, D, G, H)
    ok(between(A, D, M) && between(M, H, G), 'VD38 D giữa A,M; H giữa M,G')
    eq(an(A, E, F), an(A, M, G), 'VD38 ∠AEF=∠AMG (đồng vị)')
    eq(an(C, G, M), an(A, M, G), 'VD38 ∠CGM=∠AMG (so le trong)')
    eq(an(A, E, F), an(C, G, H), 'VD38 ∠AEF=∠CGH')
    eq(an(E, A, F), an(G, C, H), 'VD38 ∠A=∠C')
    eq(an(A, E, F), an(C, G, H), 'VD38 ΔAEF∽ΔCGH góc'); eq(d(A, E) / d(C, G), d(E, F) / d(G, H), 'VD38 AE/CG=EF/GH')
    eq(an(F, E, G) + 0, an(E, G, H), 'VD38 ∠FEG=∠EGH (so le trong)')
    eq(d(O, E) / d(O, G), d(E, F) / d(G, H), 'VD38 OE/OG=EF/GH')
    eq(d(A, E) / d(C, G), d(O, E) / d(O, G), 'VD38 AE/CG=OE/OG')
    eq(an(A, E, O), an(C, G, O), 'VD38 ∠AEO=∠CGO (so le trong)')
    eq(an(A, O, E), an(C, O, G), 'VD38 ∠AOE=∠COG')
    eq(an(A, O, E) + an(A, O, G), 180, 'VD38 ∠AOE+∠AOG=180')
    ok(side(E, G, A) !== side(E, G, C), 'VD38 A, C khác phía EG')
  }
  ok(dem >= 80, `VD38 đủ bộ số (${dem})`)
}

// ───────── 229 ─────────
{
  const D = P(0, 0), C = P(25, 0)
  const xB = (100 - 400 + 625) / 50, yB = Math.sqrt(100 - xB * xB)
  const B = P(xB, yB), A = P(xB - 4, yB)
  eq(d(A, B), 4, '229 AB'); eq(d(B, C), 20, '229 BC'); eq(d(C, D), 25, '229 CD'); eq(d(A, D), 8, '229 AD'); eq(d(B, D), 10, '229 BD')
  ok(par(A, B, C, D), '229 AB∥CD')
  eq(4 / 10, 10 / 25, '229 AB/BD=BD/DC'); eq(4 / 10, 8 / 20, '229 AB/BD=AD/BC')
  eq(an(A, B, D), an(B, D, C), '229 ∠ABD=∠BDC (ΔABD∽ΔBDC: A↔B, B↔D, D↔C)')
  eq(an(B, A, D), an(D, B, C), '229 ∠BAD=∠DBC'); eq(an(A, D, B), an(B, C, D), '229 ∠ADB=∠BCD')
  ok(side(B, D, A) !== side(B, D, C), '229 A, C khác phía BD')
  // bộ không lồi (A, C cùng phía BD) cũng thoả độ dài ⇒ đề cần "tứ giác lồi"
  const Bb = P(0, 0), Dd = P(10, 0), A1 = P(2.6, Math.sqrt(16 - 2.6 * 2.6)), C1 = P(-6.25, Math.sqrt(400 - 6.25 * 6.25))
  eq(d(Bb, A1), 4, '229 (không lồi) AB'); eq(d(Dd, A1), 8, '229 (không lồi) AD'); eq(d(Bb, C1), 20, '229 (không lồi) BC'); eq(d(Dd, C1), 25, '229 (không lồi) CD', 1e-6)
  ok(side(Bb, Dd, A1) === side(Bb, Dd, C1), '229 bộ không lồi có A, C cùng phía BD')
  ok(!par(A1, Bb, C1, Dd), '229 bộ không lồi KHÔNG có AB∥CD ⇒ cần điều kiện lồi')
}

// ───────── 230 ─────────
{
  const A = P(0, 0), B = P(8, 0)
  const x = (64 + 324 - 144) / 16, y = Math.sqrt(324 - x * x)   // AB=8, CA=18, BC=12
  const C = P(x, y); eq(d(B, C), 12, '230 BC'); eq(d(A, C), 18, '230 CA')
  const D = P(0, 0), F = P(12, 0)
  const x2 = (144 + 729 - 324) / 24, y2 = Math.sqrt(729 - x2 * x2)  // DF=12, ED=27, FE=18
  const E = P(x2, y2); eq(d(D, E), 27, '230 ED'); eq(d(F, E), 18, '230 FE')
  eq(8 / 12, 12 / 18, '230 AB/DF=BC/FE'); eq(12 / 18, 18 / 27, '230 BC/FE=CA/ED'); eq(8 / 12, 18 / 27, '230 AB/DF=CA/ED')
  eq(an(B, A, C), an(F, D, E), '230 ∠A=∠D'); eq(an(A, B, C), an(D, F, E), '230 ∠B=∠F'); eq(an(A, C, B), an(D, E, F), '230 ∠C=∠E')
  ok(d(B, C) === d(D, F) || Math.abs(d(B, C) - d(D, F)) < 1e-9, '230 BC=DF=12'); eq(d(A, C), d(F, E), '230 CA=FE=18')
  ok(Math.abs(d(A, B) - d(D, E)) > 1, '230 tam giác không bằng nhau')
}

// ───────── 231: a² = bc ⇒ ha/a = hb/c = hc/b ─────────
for (let i = 0; i < 80; i++) {
  const b = 2 + R() * 6, c = 2 + R() * 6, a = Math.sqrt(b * c)
  if (a + b <= c + 0.1 || a + c <= b + 0.1 || b + c <= a + 0.1) continue
  const { A, B, C } = tamGiac(a, b, c)
  const ha = d(A, foot(A, B, C)), hb = d(B, foot(B, A, C)), hc = d(C, foot(C, A, B))
  eq(a * ha, b * hb, '231 a·ha=b·hb'); eq(a * ha, c * hc, '231 a·ha=c·hc')
  eq(ha / a, hb / c, '231 ha/a=hb/c'); eq(ha / a, hc / b, '231 ha/a=hc/b')
  const k = ha / a
  ok(hb + hc > ha && ha + hc > hb && ha + hb > hc, '231 tam giác (ha,hb,hc) tồn tại')
  eq(hb, k * c, '231 hb=kc'); eq(hc, k * b, '231 hc=kb')
}
// ví dụ số của hình: a=6, b=5, c=7,2
{
  const { A, B, C } = tamGiac(6, 5, 7.2); eq(36, 5 * 7.2, '231 a²=bc ví dụ')
  ok(d(A, B) > 0 && d(A, C) > 0, '231 tam giác ví dụ')
}

// ───────── 232 ─────────
{
  const { A, B, C } = tamGiac(8, 6, 4)       // BC=8, CA=6, AB=4
  const M = lerp(B, C, 0.5), D = lerp(B, M, 0.5)
  eq(d(B, D), 2, '232 BD=2'); eq(4 / 8, 2 / 4, '232 BA/BC=BD/BA')
  eq(an(A, B, D), an(C, B, A), '232 ∠B chung')
  eq(an(B, D, A), an(B, A, C), '232 ∠BDA=∠BAC (ΔABD∽ΔCBA)')
  eq(d(A, D) / d(C, A), 0.5, '232 AD/CA=1/2'); eq(d(A, D), 3, '232 AD=3 (số)')
}
// ───────── 233 ─────────
{
  const { A, B, C } = tamGiac(27, 18, 12)    // BC=27, CA=18, AB=12
  const D = lerp(C, B, 12 / 27)
  eq(d(C, D), 12, '233 CD=12'); eq(12 / 18, 18 / 27, '233 CD/CA=CA/CB')
  eq(an(A, C, D), an(B, C, A), '233 ∠C chung')
  eq(an(C, D, A), an(C, A, B), '233 ∠CDA=∠CAB (ΔCDA∽ΔCAB)')
  eq(d(D, A) / d(A, B), 2 / 3, '233 DA/AB=2/3'); eq(d(A, D), 8, '233 AD=8 (số)')
}
// ───────── 234 ─────────
{
  const { A, B, C } = tamGiac(6, 5, 4)
  eq(an(B, A, C), 2 * an(A, C, B), '234 ∠A=2∠C')
  const E = add(A, mul(sub(A, B), 5 / 4))             // E trên tia đối của tia AB, AE=5
  eq(d(A, E), 5, '234 AE=5'); ok(between(B, A, E), '234 A giữa B,E'); eq(d(B, E), 9, '234 BE=9')
  eq(4 / 6, 6 / 9, '234 BA/BC=BC/BE'); eq(an(A, B, C), an(C, B, E), '234 ∠B chung')
  eq(an(B, C, A), an(B, E, C), '234 ∠ACB=∠BEC (ΔBAC∽ΔBCE)')
  eq(an(A, C, E), an(A, E, C), '234 ΔACE cân tại A'); eq(an(B, A, C), an(A, C, E) + an(A, E, C), '234 góc ngoài ∠BAC=∠ACE+∠E')
  eq(an(A, C, E), an(B, E, C) * 1, '234 ∠ACE=∠E')
}
// ───────── 235 ─────────
for (const m of [0.4, 0.8, 1, 1.6, 2.5, 3.1]) {
  const a = 1
  const A = P(0, 0), D = P(a, 0), B = P(a / 2, a * Math.sqrt(3) / 2), C = add(B, D)
  eq(d(A, B), a, '235 AB=a'); eq(an(B, A, D), 60, '235 ∠A=60'); eq(d(B, D), a, '235 BD=a')
  const u = P(Math.cos(Math.PI / 3), Math.sin(Math.PI / 3)); const M = add(B, mul(u, m))  // M trên tia đối của tia BA
  ok(between(A, B, M), '235 B giữa A,M')
  const N = inter(M, C, A, D)
  ok(between(A, D, N), '235 D giữa A,N'); ok(coll(M, C, N), '235 M,C,N thẳng hàng')
  eq(d(B, M) * d(D, N), a * a, '235a BM·DN=a²')
  eq(an(M, B, C), 60, '235a ∠MBC=60'); eq(an(C, D, N), 60, '235a ∠CDN=60')
  eq(an(M, C, B), an(C, N, D), '235a ∠MCB=∠CND (đồng vị, BC∥DN)')
  eq(d(B, M) / d(C, D), d(B, C) / d(D, N), '235a MB/CD=BC/DN')
  eq(an(M, B, D), 120, '235b ∠MBD=120'); eq(an(B, D, N), 120, '235b ∠BDN=120')
  eq(d(B, M) / d(B, D), d(B, D) / d(D, N), '235b BM/BD=BD/DN')
  eq(an(B, M, D), an(D, B, N), '235b ∠BMD=∠DBN')
  const K = inter(B, N, D, M)
  ok(between(B, K, N) && between(D, K, M), '235b K nằm trong BN và DM')
  eq(an(K, B, D), an(B, M, D), '235b ∠KBD=∠BMD'); eq(an(B, D, K), an(B, D, M), '235b ∠BDK=∠BDM')
  eq(an(B, K, D), 120, '235b ∠BKD=120')
}
// ───────── 236 ─────────
for (let i = 0; i < 80; i++) {
  const a = 4 + R() * 6, ab = 2 + R() * 3, ac = ab * (1.1 + R() * 2)
  if (ab + a <= ac + 0.2 || ab + ac <= a + 0.2 || ac + a <= ab + 0.2) continue
  const { A, B, C } = tamGiac(a, ac, ab)
  const D = lerp(B, C, ab / (ab + ac))
  const mid = lerp(A, D, 0.5), nd = P(-(D.y - A.y), D.x - A.x)
  const K = inter(mid, add(mid, nd), B, C)
  eq(d(K, A), d(K, D), '236 KA=KD')
  ok(an(A, B, C) > an(A, C, B), '236 ∠B>∠C')
  eq(an(A, D, B), an(B, A, D) + an(A, C, B), '236 ∠ADB=∠BAD+∠C')
  ok(an(A, D, B) < 90 && an(A, D, C) > 90, '236 ∠ADB nhọn, ∠ADC tù')
  ok(between(K, B, D), '236 B giữa K và D')
  eq(an(K, D, A), an(K, A, D), '236 ∠KDA=∠KAD'); ok(an(K, A, D) > an(B, A, D), '236 ∠KAD>∠BAD')
  eq(an(K, A, B), an(K, C, A), '236a ∠KAB=∠KCA'); eq(an(A, K, B), an(C, K, A), '236a ∠K chung')
  eq(d(K, B) / d(K, A), d(A, B) / d(C, A), '236a KB/KA=AB/AC')
}
{
  const A = P(-1, Math.sqrt(15)), B = P(0, 0), C = P(6, 0), D = P(2, 0), K = P(-2, 0)
  eq(d(A, B), 4, '236 AB=4'); eq(d(A, C), 8, '236 AC=8'); eq(d(K, A), 4, '236 KA=4'); eq(d(K, D), 4, '236b KD=4')
  eq(d(B, D) / d(D, C), d(A, B) / d(A, C), '236 BD/DC=AB/AC'); eq(d(K, B), 2, '236 KB=2')
  eq(an(B, A, D), an(D, A, C), '236 AD phân giác')
  const m = lerp(A, D, 0.5); eq(dot(sub(D, A), sub(K, m)), 0, '236 K trên trung trực AD', 1e-6)
}
// ───────── 237 ─────────
{
  let dem = 0
  for (let i = 0; i < 300; i++) {
    const a = 4 + R() * 5, ab = 2 + R() * 4, ac = ab * (1.0 + R() * 1.6)
    if (ab + a <= ac + 0.2 || ab + ac <= a + 0.2 || ac + a <= ab + 0.2) continue
    const { A, B, C } = tamGiac(a, ac, ab)
    const D = lerp(B, C, ab / (ab + ac)), alpha = an(B, A, C)
    let E = null
    for (const s of [1, -1]) {
      const X = add(D, rot(sub(C, D), s * alpha))
      if (side(B, C, X) === side(B, C, A)) E = inter(D, X, A, C)
    }
    if (!E || !between(A, E, C)) continue
    dem++
    eq(an(C, D, E), alpha, '237 ∠CDE=∠BAC')
    eq(an(A, B, C) * 0 + an(B, A, C), an(E, D, C), '237a ∠A=∠CDE')
    eq(an(B, C, A), an(E, C, D), '237a ∠C chung')
    eq(an(A, B, C), an(D, E, C), '237a ∠B=∠DEC'); eq(d(A, B) / d(D, E), d(A, C) / d(D, C), '237a AB/DE=AC/DC')
    eq(d(D, E) / d(D, C), d(A, B) / d(A, C), '237b DE/DC=AB/AC'); eq(d(D, B) / d(D, C), d(A, B) / d(A, C), '237b DB/DC=AB/AC')
    eq(d(D, E), d(D, B), '237b DE=DB')
  }
  ok(dem >= 40, `237 đủ bộ số (${dem})`)
}
console.log(`${PASS} PASS, ${FAIL} FAIL`)
console.log(FAIL ? 'CÓ FAIL' : 'OK — 0 FAIL')
