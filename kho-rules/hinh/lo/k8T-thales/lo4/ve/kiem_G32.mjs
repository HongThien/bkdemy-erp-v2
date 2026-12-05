// kiem_G32.mjs — verify số cho VHB2-247 … 256 (§16, trạm G32). node kiem_G32.mjs
// Quy ước: an(p, v, q) = ∠pvq (đỉnh Ở GIỮA), tính theo độ.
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
const norm = (v) => mul(v, 1 / len(v))
const lcg = (s) => () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296
const simil = (A1, B1, C1, A2, B2, C2, msg) => { // △A1B1C1 ∽ △A2B2C2 (đỉnh tương ứng theo thứ tự): ba tỉ số cạnh bằng nhau
  const k = d(A1, B1) / d(A2, B2)
  eq(d(B1, C1) / d(B2, C2), k, msg + ' BC'); eq(d(C1, A1) / d(C2, A2), k, msg + ' CA')
}

// ───────── 247: AB<AC; BD, CE phân giác; Bx với ∠DBx=∠DCE (cùng phía A đối với BD); F = Bx∩DA; G = Bx∩CE ─────────
{
  const r = lcg(11); let n = 0
  for (let i = 0; i < 80; i++) {
    const a = 3 + r() * 5, B = P(0, 0), C = P(a, 0)
    const A = P(r() * a * 0.45 + 0.1, 1.5 + r() * 4)                 // A.x < a/2 ⇒ AB < AC
    const AB = d(A, B), AC = d(A, C), BC = a
    if (!(AB < AC)) continue
    const D = lerp(A, C, AB / (AB + BC)), E = lerp(A, B, AC / (AC + BC))
    const gC = an(A, C, E)                                           // ∠ACE = ∠DCE
    eq(an(D, C, E), gC, '247 ∠DCE=∠ACE'); eq(an(A, C, B), 2 * gC, '247 CE phân giác')
    const bd = norm(sub(D, B)), ba = norm(sub(A, B))
    const s = Math.sign(cr(bd, ba))                                  // phía của A đối với BD
    const X = add(B, rot(bd, s * gC))
    eq(an(D, B, X), gC, '247 ∠DBx=∠DCE'); ok(side(B, D, X) === side(B, D, A), '247 Bx cùng phía A')
    const F = inter(B, X, A, C), G = inter(B, X, C, E), I = inter(B, D, C, E)
    ok(between(A, F, D), '247 F nằm giữa A, D'); ok(between(C, G, E), '247 G thuộc đoạn CE'); ok(between(I, G, E), '247 G giữa I và E')
    ok(between(B, G, F), '247 G giữa B và F')
    const gB = an(A, B, C), gCc = an(A, C, B)
    ok(gB > gCc, '247 B>C'); ok(an(A, B, D) > an(D, B, F) + 1e-9, '247a ∠DBA>∠DBF')
    ok(d(C, G) < d(C, E), '247a CG<CE')
    ok(an(F, B, C) > an(F, C, B) + 1e-9, '247b ∠FBC>∠FCB'); eq(an(F, C, B), gCc, '247 ∠FCB=C'); eq(an(F, B, C), (gB + gCc) / 2, '247 ∠FBC=(B+C)/2')
    ok(d(C, F) > d(B, F), '247b CF>BF')
    eq(an(D, B, F), an(G, C, F), '247 ∠FBD=∠FCG'); eq(an(B, F, D), an(C, F, G), '247 góc F chung')   // △FBD∽△FCG (F↔F, B↔C, D↔G)
    eq(d(B, D) / d(C, G), d(B, F) / d(C, F), '247 BD/CG=BF/CF'); eq(d(F, B) / d(F, C), d(F, D) / d(F, G), '247 FB/FC=FD/FG')
    ok(d(B, D) < d(C, G), '247b BD<CG'); ok(d(B, D) < d(C, E), '247b BD<CE')
    n++
  }
  ok(n >= 50, '247 đủ bộ ' + n)
}

// ───────── 248a: AB=a, C đối xứng A qua B, DA=a, DC=2a, M trung điểm AB ⇒ DM=a ─────────
for (const a of [1, 2.5, 7, 0.4]) {
  const A = P(0, 0), B = P(a, 0), C = P(2 * a, 0), M = lerp(A, B, 0.5)
  const x = a * a / (2 * 2 * a)                                      // DA²−DC²+AC² = a²−4a²+4a² = a², chia 2·AC
  const y = Math.sqrt(a * a - x * x), D = P(x, y)
  eq(d(D, A), a, '248 DA'); eq(d(D, C), 2 * a, '248 DC')
  eq(d(A, M) / d(A, D), 0.5, '248 AM/AD=1/2'); eq(d(A, D) / d(A, C), 0.5, '248 AD/AC=1/2')
  eq(an(M, A, D), an(D, A, C), '248 góc A chung'); simil(M, A, D, D, A, C, '248 △MAD∽△DAC')
  eq(d(M, D) / d(D, C), 0.5, '248 MD/DC'); eq(d(M, D), a, '248a DM=a')
}

// ───────── 249: ABCD hbh, M trong, ∠MAB=∠MCB; G=(qua M ∥BC)∩AB, H=∩CD, F=(qua M ∥AB)∩BC ─────────
{
  const r = lcg(29); let n = 0
  for (let i = 0; i < 400 && n < 70; i++) {
    const u = P(3 + r() * 3, 0), alpha = 50 + r() * 80, v = mul(rot(P(1, 0), alpha), 2 + r() * 3)
    const A = P(0, 0), B = u, D = v, C = add(u, v)
    const th = 4 + r() * (Math.min(alpha, 180 - alpha) - 6)
    const dA = rot(norm(u), th), dC = rot(norm(mul(v, -1)), -th)
    const M = inter(A, add(A, dA), C, add(C, dC))
    if (!(side(A, B, M) === 1 && side(B, C, M) === 1 && side(C, D, M) === 1 && side(D, A, M) === 1)) continue
    eq(an(M, A, B), an(M, C, B), '249 ∠MAB=∠MCB')
    const G = inter(M, add(M, sub(C, B)), A, B), H = inter(M, add(M, sub(C, B)), D, C), F = inter(M, add(M, sub(B, A)), B, C)
    ok(between(A, G, B) && between(D, H, C) && between(B, F, C), '249 G,H,F trên cạnh'); ok(between(G, M, H), '249 M giữa G,H')
    eq(an(G, A, M), an(F, C, M), '249a ∠GAM=∠FCM'); eq(an(A, G, M), an(C, F, M), '249a ∠AGM=∠CFM')
    eq(an(A, G, M), an(A, B, C), '249 ∠AGM=∠ABC'); eq(an(C, F, M), an(A, B, C), '249 ∠CFM=∠ABC')
    simil(A, G, M, C, F, M, '249a △AGM∽△CFM')
    eq(d(A, G), d(D, H), '249 AG=DH'); eq(d(C, F), d(M, H), '249 CF=MH'); eq(d(M, G), d(B, F), '249 MG=BF')
    eq(d(D, H) / d(M, H), d(B, F) / d(M, F), '249b DH/MH=BF/MF')
    eq(an(D, H, M), an(B, F, M), '249b ∠DHM=∠BFM'); eq(an(D, H, M), an(D, A, B), '249b ∠DHM=∠A')
    eq(an(B, G, M), an(D, A, B), '249 ∠BGM=∠A (bù ∠AGM=∠B)'); eq(an(A, G, M) + an(B, G, M), 180, '249 kề bù')
    simil(D, H, M, B, F, M, '249b △DHM∽△BFM')
    eq(an(M, D, C), an(M, B, C), '249b ∠MDC=∠MBC'); eq(an(H, D, M), an(F, B, M), '249b ∠MDH=∠MBF')
    n++
  }
  ok(n >= 50, '249 đủ bộ ' + n)
}

// ───────── 250: cân tại A, BC=2a, M trung điểm BC, ∠DME=∠B ─────────
{
  const r = lcg(5); let n = 0
  for (let i = 0; i < 400 && n < 70; i++) {
    const a = 1 + r() * 3, h = a * (0.6 + r() * 2.5)
    const B = P(-a, 0), C = P(a, 0), A = P(0, h), M = P(0, 0)
    const gB = an(A, B, C)
    const D = lerp(B, A, 0.05 + r() * 0.9)
    const E = inter(A, C, M, add(M, rot(sub(D, M), -gB)))            // quay MD một góc B về phía C
    if (!between(A, E, C) || d(A, E) < 1e-6) continue
    eq(an(D, M, E), gB, '250 ∠DME=∠B')
    eq(d(B, D) * d(C, E), a * a, '250a BD·CE=a²')
    eq(an(B, D, M), an(C, M, E), '250a ∠BDM=∠CME'); simil(B, D, M, C, M, E, '250a △BDM∽△CME')
    eq(an(B, D, M), an(M, D, E), '250b ∠BDM=∠MDE'); eq(an(B, D, E), 2 * an(B, D, M), '250b DM phân giác BDE')
    eq(an(C, E, M), an(M, E, D), '250 ∠CEM=∠MED'); eq(an(C, E, D), 2 * an(C, E, M), '250 EM phân giác CED')
    simil(D, M, E, D, B, M, '250b △DME∽△DBM'); simil(E, M, D, E, C, M, '250 △EMD∽△ECM')
    ok(an(C, M, E) < 90 && an(B, M, D) < 90, '250 ∠CME, ∠BMD nhọn'); ok(an(M, D, E) < 90 && an(M, E, D) < 90, '250 ∠MDE, ∠MED nhọn')
    ok(side(D, M, B) !== side(D, M, E), '250b B, E khác phía DM')
    n++
  }
  ok(n >= 50, '250 đủ bộ ' + n)
  for (const a of [1, 1.7, 3]) for (const t of [0.3, 0.5, 0.7, 0.85]) {   // ý c: tam giác đều cạnh 2a
    const B = P(-a, 0), C = P(a, 0), A = P(0, a * Math.sqrt(3)), M = P(0, 0)
    const D = lerp(B, A, t), E = inter(A, C, M, add(M, rot(sub(D, M), -60)))
    if (!between(A, E, C)) continue
    const I = foot(M, A, B), K = foot(M, A, C), H = foot(M, D, E)
    ok(between(A, D, I) && between(A, E, K), '250c thứ tự A,D,I và A,E,K'); ok(between(D, H, E), '250c H giữa D,E')
    eq(d(D, H), d(D, I), '250c DH=DI'); eq(d(E, H), d(E, K), '250c EH=EK')
    eq(d(A, I), d(A, D) + d(D, I), '250c AI=AD+DI'); eq(d(A, K), d(A, E) + d(E, K), '250c AK=AE+EK')
    eq(d(A, I), d(A, K), '250c AI=AK'); eq(d(C, K), a / 2, '250c CK=a/2'); eq(d(A, K), 1.5 * a, '250c AK=1,5a')
    eq(d(A, D) + d(D, E) + d(E, A), 3 * a, '250c chu vi = 3a')
  }
}

// ───────── 251*: hình vuông ABCD, O tâm, G∈BC, H∈CD, ∠GOH=45°, M trung điểm AB ─────────
{
  const r = lcg(3); let n = 0
  for (let i = 0; i < 400 && n < 60; i++) {
    const s = 2 + r() * 4
    const A = P(0, s), B = P(s, s), C = P(s, 0), D = P(0, 0), O = P(s / 2, s / 2), M = lerp(A, B, 0.5)
    const G = lerp(B, C, 0.05 + r() * 0.9)
    let H = null
    for (const sg of [1, -1]) { const dir = rot(sub(G, O), sg * 45), h = inter(O, add(O, dir), D, C); if (dot(sub(h, O), dir) > 0 && between(D, h, C)) { H = h; break } }
    if (!H) continue
    eq(an(G, O, H), 45, '251 ∠GOH=45°')
    ok(side(O, D, H) === side(O, D, G) && side(O, H, D) !== side(O, H, G) && side(O, G, H) !== side(O, G, B), '251 thứ tự tia OD, OH, OG, OB')
    eq(an(H, O, D) + 45 + an(G, O, B), 180, '251a ∠HOD+45°+∠GOB=180°')
    eq(an(O, G, B), an(H, O, D), '251a ∠OGB=∠HOD'); eq(an(O, D, H), 45, '251 ∠ODH=45°'); eq(an(O, B, G), 45, '251 ∠OBG=45°')
    simil(H, O, D, O, G, B, '251a △HOD∽△OGB')
    eq(d(O, B), s / 2 * Math.SQRT2, '251 OB'); eq(d(H, D) * d(B, G), d(O, B) * d(O, D), '251b HD·BG=OB·OD'); eq(d(H, D) * d(B, G), s * s / 2, '251b =2a² (a=BM)')
    eq(d(H, D) / d(A, D), d(B, M) / d(B, G), '251b HD/AD=BM/BG'); eq(an(H, D, A), 90, '251 ∠D'); eq(an(M, B, G), 90, '251 ∠B')
    simil(H, D, A, M, B, G, '251b △HDA∽△MBG')
    eq(an(D, H, A), an(B, M, G), '251b ∠AHD=∠GMB'); eq(an(B, A, H), an(D, H, A), '251b ∠HAB=∠AHD (so le)')
    ok(par(M, G, A, H), '251b MG∥AH')
    n++
  }
  ok(n >= 40, '251 đủ bộ ' + n)
}

// ───────── 252: lục giác ABCDEF, ∠B=∠D=∠F, AB=BC, CD=DE, EF=FA; K đối xứng F qua AE ⇒ BCDK hbh ─────────
{
  const r = lcg(17); let n = 0; const dem = { AC_giua_AB_AK: 0, AK_giua_AB_AC: 0, khac: 0 }
  for (let i = 0; i < 80; i++) {
    const beta = 70 + r() * 90
    const A = P(0, 0), C = P(4 + r() * 3, 0.2 * r()), E = P(1 + r() * 3, 3 + r() * 3)    // A, C, E ngược chiều kim đồng hồ
    const apex = (X, Y) => { const m = lerp(X, Y, 0.5), t = d(X, Y) / 2 / Math.tan(beta / 2 * Math.PI / 180), nrm = norm(P(-(Y.y - X.y), Y.x - X.x)); return add(m, mul(nrm, -t)) }
    const B = apex(A, C), D = apex(C, E), F = apex(E, A)
    eq(d(A, B), d(B, C), '252 AB=BC'); eq(d(C, D), d(D, E), '252 CD=DE'); eq(d(E, F), d(F, A), '252 EF=FA')
    eq(an(B, A, C), an(B, C, A), '252 ∠BAC=∠BCA'); eq(an(A, B, C), beta, '252 ∠B'); eq(an(C, D, E), beta, '252 ∠D'); eq(an(E, F, A), beta, '252 ∠F')
    const K = add(F, mul(sub(foot(F, A, E), F), 2))
    eq(d(A, K), d(A, F), '252 AK=AF'); eq(d(E, K), d(E, F), '252 EK=EF'); eq(an(A, K, E), beta, '252 ∠AKE=β'); eq(d(K, A), d(K, E), '252 KA=KE')
    eq(an(K, A, E), an(B, A, C), '252 ∠KAE=∠BAC'); simil(A, B, C, A, K, E, '252 △ABC∽△AKE'); eq(d(A, B) / d(A, K), d(A, C) / d(A, E), '252 AB/AK=AC/AE')
    eq(an(B, A, K), an(C, A, E), '252 ∠BAK=∠CAE'); simil(B, A, K, C, A, E, '252 △BAK∽△CAE')
    eq(an(D, E, K), an(C, E, A), '252 ∠DEK=∠CEA'); eq(d(D, E) / d(E, K), d(C, E) / d(E, A), '252 DE/EK=CE/EA'); simil(D, E, K, C, E, A, '252 △DEK∽△CEA')
    simil(B, A, K, D, K, E, '252 △BAK∽△DKE (cùng ∽ △CAE)')
    eq(d(A, K) / d(K, E), 1, '252 tỉ số 1'); eq(d(B, A), d(D, K), '252 BA=DK'); eq(d(B, K), d(D, E), '252 BK=DE')
    eq(d(B, C), d(D, K), '252 BC=DK'); eq(d(C, D), d(B, K), '252 CD=BK')
    ok(par(B, C, D, K) && par(C, D, K, B), '252 BCDK hbh'); eq(K.x, B.x + D.x - C.x, '252 K=B+D−C (x)'); eq(K.y, B.y + D.y - C.y, '252 K=B+D−C (y)')
    ok(side(A, B, C) === side(A, K, E), '252 △ABC, △AKE cùng chiều')
    const aBK = an(B, A, K), aBC = an(B, A, C), aCK = an(C, A, K)
    if (Math.abs(aBK - (aBC + aCK)) < 1e-6) dem.AC_giua_AB_AK++; else if (Math.abs(aBC - (aBK + aCK)) < 1e-6) dem.AK_giua_AB_AC++; else dem.khac++
    n++
  }
  console.log('252 vị trí tia AC, AK:', JSON.stringify(dem), '· tổng', n)
  ok(n >= 50, '252 đủ bộ ' + n)
}

// ───────── 256: hai hình vuông ABCD, A'B'C'D' (C', D' ∈ AB) ⇒ AA', BB', CC', DD' đồng quy ─────────
{
  const r = lcg(41); let n = 0
  for (let i = 0; i < 300 && n < 60; i++) {
    const L = 3 + r() * 5, c = 0.3 + r() * (L / 2 - 0.5), dd = c + 0.3 + r() * (L - 2 * c - 0.5)
    if (!(c > 0 && dd > c && dd < L)) continue
    const A = P(0, 0), B = P(L, 0), C = P(L, L), D = P(0, L)
    const C1 = P(c, 0), D1 = P(dd, 0), s = dd - c, B1 = P(c, s), A1 = P(dd, s)
    const O = inter(A, A1, B, B1)
    ok(coll(C, O, C1), '256 C,O,C′ thẳng hàng'); ok(coll(D, O, D1), '256 D,O,D′ thẳng hàng')
    ok(between(A, O, A1) && between(B, O, B1), '256 O giữa A,A′ và B,B′'); ok(par(A1, B1, A, B), '256 A′B′∥AB')
    eq(d(O, A1) / d(O, A), s / L, '256 OA′/OA=A′B′/AB'); eq(d(O, B1) / d(O, B), s / L, '256 OB′/OB')
    eq(d(B1, C1) / d(B, C), s / L, '256 B′C′/BC'); ok(par(B1, C1, B, C), '256 B′C′∥BC')
    eq(an(O, B1, C1), an(O, B, C), '256 ∠OB′C′=∠OBC'); eq(an(B1, O, C1), an(B, O, C), '256 ∠B′OC′=∠BOC')
    ok(side(B, B1, C) !== side(B, B1, C1), '256 C, C′ khác phía BB′'); simil(O, B1, C1, O, B, C, '256 △OB′C′∽△OBC')
    ok(side(A, A1, D) !== side(A, A1, D1), '256 D, D′ khác phía AA′'); simil(O, A1, D1, O, A, D, '256 △OA′D′∽△OAD')
    n++
  }
  ok(n >= 40, '256 đủ bộ ' + n)
}

console.log(`${FAIL ? 'FAIL' : 'PASS'}: ${PASS} phép kiểm đạt, ${FAIL} FAIL`)
process.exit(FAIL ? 1 : 0)
