// kiem_G26.mjs — máy kiểm toạ độ cho trạm G26 (NDT Hình III §4, bài 28–36). node kiem_G26.mjs
// Mỗi bài: dựng toạ độ thoả đề (nhiều bộ ngẫu nhiên nếu đề tổng quát) rồi kiểm KẾT LUẬN và từng khẳng định trong lời giải.
let PASS = 0, FAIL = 0
const ok = (c, m) => { if (c) PASS++; else { FAIL++; console.log('FAIL:', m) } }
const eq = (a, b, m, e = 1e-7) => ok(Math.abs(a - b) < e * Math.max(1, Math.abs(a), Math.abs(b)), `${m}: ${a} vs ${b}`)

const P = (x, y) => ({ x, y })
const sub = (a, b) => P(a.x - b.x, a.y - b.y)
const add = (a, b) => P(a.x + b.x, a.y + b.y)
const mul = (a, k) => P(a.x * k, a.y * k)
const dotp = (a, b) => a.x * b.x + a.y * b.y
const cr = (a, b) => a.x * b.y - a.y * b.x
const len = (a) => Math.hypot(a.x, a.y)
const d = (a, b) => len(sub(a, b))
const lerp = (a, b, t) => add(a, mul(sub(b, a), t))
const mid = (a, b) => lerp(a, b, 0.5)
const inter = (a, b, c, e) => { const r = sub(b, a), s = sub(e, c), k = cr(r, s); return lerp(a, b, cr(sub(c, a), s) / k) }
const foot = (p, a, b) => { const v = sub(b, a); return lerp(a, b, dotp(sub(p, a), v) / dotp(v, v)) }
const par = (a, b, c, e) => Math.abs(cr(sub(b, a), sub(e, c))) < 1e-8 * len(sub(b, a)) * len(sub(e, c))
const perp = (a, b, c, e) => Math.abs(dotp(sub(b, a), sub(e, c))) < 1e-8 * len(sub(b, a)) * len(sub(e, c))
const coll = (a, b, c) => Math.abs(cr(sub(b, a), sub(c, a))) < 1e-8 * Math.max(1, d(a, b) * d(a, c))
const ang = (v, p, q) => Math.acos(Math.max(-1, Math.min(1, dotp(sub(p, v), sub(q, v)) / (d(v, p) * d(v, q))))) * 180 / Math.PI
const between = (a, x, b) => coll(a, x, b) && dotp(sub(a, x), sub(b, x)) < 0
const side = (a, b, p) => Math.sign(cr(sub(b, a), sub(p, a)))
const centroid = (a, b, c) => P((a.x + b.x + c.x) / 3, (a.y + b.y + c.y) / 3)
const lcg = (s) => () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296
const R = lcg(2612)
// tam giác ngẫu nhiên không suy biến, lệch
const tamGiac = () => { for (;;) { const A = P(R() * 10, R() * 10), B = P(R() * 10, R() * 10), C = P(R() * 10, R() * 10); if (Math.abs(cr(sub(B, A), sub(C, A))) > 8) return [A, B, C] } }
const nhon = ([A, B, C]) => ang(A, B, C) < 89 && ang(B, A, C) < 89 && ang(C, A, B) < 89

// ───────── 28: △ABC ∽ △A'B'C' ⇒ tỉ số chu vi = AB/A'B' ─────────
for (let i = 0; i < 60; i++) {
  const [A, B, C] = tamGiac(), k = 0.2 + R() * 3, th = R() * 6.28
  const rot = (p) => P(p.x * Math.cos(th) - p.y * Math.sin(th), p.x * Math.sin(th) + p.y * Math.cos(th))
  const A1 = rot(mul(A, k)), B1 = rot(mul(B, k)), C1 = rot(mul(C, k))
  const p = d(A, B) + d(B, C) + d(C, A), p1 = d(A1, B1) + d(B1, C1) + d(C1, A1)
  eq(d(A, B) / d(A1, B1), d(B, C) / d(B1, C1), '28 dãy tỉ số'); eq(d(B, C) / d(B1, C1), d(C, A) / d(C1, A1), '28 dãy tỉ số 2')
  eq(p / p1, d(A, B) / d(A1, B1), '28 tỉ số chu vi')
}

// ───────── 30: MN=9, MP=12, NP=15; RS=5, KR=3, KS=4 ⇒ ∠MNP = ∠KRS ─────────
{
  const MN = 9, MP = 12, NP = 15, RS = 5, KR = 3, KS = 4
  eq(MN / KR, 3, '30 MN/KR'); eq(MP / KS, 3, '30 MP/KS'); eq(NP / RS, 3, '30 NP/RS')
  // dựng toạ độ từ độ dài
  const M = P(0, 0), N = P(0, -MN), Pp = P(MP, 0)            // MN ⊥ MP vì 9²+12²=15²
  eq(d(N, Pp), NP, '30 NP')
  const K = P(0, 0), Rr = P(0, -KR), S = P(KS, 0)
  eq(d(Rr, S), RS, '30 RS')
  eq(ang(N, M, Pp), ang(Rr, K, S), '30 ∠MNP=∠KRS (cả hai tam giác vuông)')
  // tính góc bằng định lí cô-sin (độc lập với toạ độ trên)
  const gocN = Math.acos((MN * MN + NP * NP - MP * MP) / (2 * MN * NP)) * 180 / Math.PI
  const gocR = Math.acos((KR * KR + RS * RS - KS * KS) / (2 * KR * RS)) * 180 / Math.PI
  eq(gocN, gocR, '30 góc N = góc R (cô-sin)')
  eq(ang(N, M, Pp), gocN, '30 góc N toạ độ vs cô-sin')
}

// ───────── 31: AB=48, AC=20, BC=52; DE=6, DF=2,5, ∠EDF=90° ⇒ EF=6,5; ∠ACB=∠DFE ─────────
{
  const EF = Math.sqrt(6 * 6 + 2.5 * 2.5); eq(EF, 6.5, '31 EF=6,5'); eq(EF * EF, 42.25, '31 EF²')
  eq(48 / 6, 8, '31 AB/DE'); eq(20 / 2.5, 8, '31 AC/DF'); eq(52 / 6.5, 8, '31 BC/EF')
  const gocC = Math.acos((20 * 20 + 52 * 52 - 48 * 48) / (2 * 20 * 52)) * 180 / Math.PI
  const D = P(0, 0), E = P(0, -6), F = P(2.5, 0)
  eq(ang(F, D, E), gocC, '31 ∠DFE = ∠ACB (cô-sin)')
  // toạ độ △ABC
  const A = P(0, 0), B = P(0, -48), C = P(20, 0)
  eq(d(B, C), 52, '31 BC'); eq(ang(C, A, B), ang(F, D, E), '31 ∠ACB=∠DFE (toạ độ)')
  eq(ang(A, B, C), ang(D, E, F), '31 ∠ABC=∠DEF')
}

// ───────── 32: hình thang ABCD (AB∥CD), O = AC ∩ BD ⇒ OA/OC = OB/OD = AB/CD, △OAB ∽ △OCD ─────────
for (let i = 0; i < 60; i++) {
  const D = P(0, 0), C = P(4 + R() * 6, 0), h = 2 + R() * 5
  const AB = 1 + R() * 3, a0 = R() * 5 - 1
  const A = P(a0, h), B = P(a0 + AB, h)
  const cdd = d(C, D)
  const O = inter(A, C, B, D)
  ok(par(A, B, C, D), '32 AB∥CD')
  ok(between(A, O, C) && between(B, O, D), '32 O nằm giữa')
  eq(d(O, A) / d(O, C), d(O, B) / d(O, D), '32 OA/OC=OB/OD'); eq(d(O, A) / d(O, C), AB / cdd, '32 OA/OC=AB/CD')
  eq(ang(A, O, B), ang(C, O, D), '32 ∠AOB=∠COD'); eq(ang(O, A, B), ang(O, C, D), '32 ∠OAB=∠OCD'); eq(ang(O, B, A), ang(O, D, C), '32 ∠OBA=∠ODC')
}

// ───────── 33a: D, E, F trung điểm AB, BC, AC ⇒ △EFD ∽ △ABC (E↔A, F↔B, D↔C) ─────────
for (let i = 0; i < 60; i++) {
  const [A, B, C] = tamGiac(); const D = mid(A, B), E = mid(B, C), F = mid(A, C)
  eq(d(E, F), d(A, B) / 2, '33a EF=AB/2'); eq(d(F, D), d(B, C) / 2, '33a FD=BC/2'); eq(d(D, E), d(A, C) / 2, '33a DE=AC/2')
  ok(par(E, F, A, B) && par(F, D, B, C) && par(D, E, A, C), '33a song song')
  eq(ang(E, F, D), ang(A, B, C), '33a ∠EFD=∠ABC'); eq(ang(F, E, D), ang(B, A, C), '33a ∠FED=∠BAC'); eq(ang(D, E, F), ang(C, A, B), '33a')
  eq(ang(F, D, E), ang(B, C, A), '33a ∠FDE=∠BCA')
}

// ───────── 33b: M trong △ABC; A', B', C' trọng tâm MBC, MCA, MAB ⇒ A'B' = ⅔EF = ⅓AB, △ABC ∽ △A'B'C' ─────────
{
  let nTrenEF = 0
  for (let i = 0; i < 80; i++) {
    const [A, B, C] = tamGiac(); let u = R(), v = R(), w = R(); const s = u + v + w; u /= s; v /= s; w /= s
    const D = mid(A, B), E = mid(B, C), F = mid(A, C)
    let M = add(add(mul(A, u), mul(B, v)), mul(C, w))
    if (i % 10 === 9) { M = lerp(E, F, 0.2 + R() * 0.6); nTrenEF++ }            // ca biên: M nằm trên EF (giữa E, F)
    ok(side(A, B, M) === side(A, B, C) && side(B, C, M) === side(B, C, A) && side(C, A, M) === side(C, A, B), '33b M trong tam giác')
    const A1 = centroid(M, B, C), B1 = centroid(M, C, A), C1 = centroid(M, A, B)
    ok(coll(M, A1, E) && coll(M, B1, F) && coll(M, C1, D), '33b A′∈ME, B′∈MF, C′∈MD')
    eq(d(M, A1), (2 / 3) * d(M, E), '33b MA′=⅔ME'); eq(d(M, B1), (2 / 3) * d(M, F), '33b MB′=⅔MF'); eq(d(M, C1), (2 / 3) * d(M, D), '33b MC′=⅔MD')
    ok(par(A1, B1, E, F), '33b A′B′∥EF'); eq(d(A1, B1), (2 / 3) * d(E, F), '33b A′B′=⅔EF'); eq(d(B1, C1), (2 / 3) * d(F, D), '33b B′C′=⅔FD'); eq(d(C1, A1), (2 / 3) * d(D, E), '33b C′A′=⅔DE')
    eq(d(A1, B1) / d(A, B), 1 / 3, '33b A′B′/AB'); eq(d(B1, C1) / d(B, C), 1 / 3, '33b B′C′/BC'); eq(d(C1, A1) / d(C, A), 1 / 3, '33b C′A′/CA')
    eq(ang(A1, B1, C1), ang(A, B, C), '33b ∠A′B′C′=∠ABC'); eq(ang(B1, A1, C1), ang(B, A, C), '33b ∠B′A′C′=∠BAC')
    if (nTrenEF && i % 10 === 9) { ok(between(E, M, F), '33b M giữa E, F'); eq(d(A1, B1), d(M, A1) + d(M, B1), '33b A′B′=MA′+MB′ (ca M∈EF)') }
  }
}

// ───────── 34: tam giác nhọn ABC, AD, BE đường cao, H; AK ⊥ AB cắt BE tại K ⇒ △EAK ∽ △ECH ─────────
{
  let n = 0
  while (n < 70) {
    const T = tamGiac(); if (!nhon(T)) continue
    const [A, B, C] = T; n++
    const Dd = foot(A, B, C), E = foot(B, A, C), H = inter(A, Dd, B, E)
    const dirAK = P(-(B.y - A.y), B.x - A.x), K = inter(A, add(A, dirAK), B, E)
    ok(perp(A, K, A, B), '34 AK⊥AB'); ok(coll(B, E, K) && coll(B, H, E), '34 K∈BE')
    const Hc = foot(C, A, B); ok(coll(C, H, Hc) && perp(C, H, A, B), '34 CH⊥AB (H trực tâm)')
    ok(par(A, K, C, H), '34 AK∥CH')
    ok(between(A, E, C), '34 E giữa A, C'); ok(between(K, E, H), '34 E giữa K, H')
    eq(d(E, K) / d(E, H), d(E, A) / d(E, C), '34 EK/EH=EA/EC'); eq(d(E, A) / d(E, C), d(A, K) / d(C, H), '34 EA/EC=AK/CH')
    eq(ang(E, A, K), ang(E, C, H), '34 ∠EAK=∠ECH'); eq(ang(E, K, A), ang(E, H, C), '34 ∠EKA=∠EHC')
  }
}

// ───────── 36: AB=1,5; BC=2,5; CD=6; DA=5; AC=3 ⇒ △ABC ∽ △CAD ⇒ AB∥CD ─────────
{
  eq(1.5 / 3, 0.5, '36 AB/CA'); eq(2.5 / 5, 0.5, '36 BC/AD'); eq(3 / 6, 0.5, '36 CA/DC')
  const D = P(0, 0), C = P(6, 0)
  const ax = (25 - 9 + 36) / 12, ay = Math.sqrt(25 - ax * ax), A = P(ax, ay); eq(d(A, D), 5, '36 AD'); eq(d(A, C), 3, '36 AC')
  // B: AB=1,5, BC=2,5 — hai nghiệm đối xứng nhau qua AC
  const dd = d(A, C), a1 = (1.5 * 1.5 - 2.5 * 2.5 + dd * dd) / (2 * dd), h1 = Math.sqrt(1.5 * 1.5 - a1 * a1), u = mul(sub(C, A), 1 / dd), nv = P(-u.y, u.x)
  const B1 = add(add(A, mul(u, a1)), mul(nv, h1)), B2 = add(add(A, mul(u, a1)), mul(nv, -h1))
  const Bd = side(A, C, B1) !== side(A, C, D) ? B1 : B2          // B khác phía D đối với AC (tứ giác lồi)
  const Bs = Bd === B1 ? B2 : B1                                  // B cùng phía D
  eq(d(A, Bd), 1.5, '36 AB'); eq(d(Bd, C), 2.5, '36 BC'); ok(par(A, Bd, C, D), '36 AB∥CD (B khác phía D)')
  eq(ang(Bd, A, C), ang(A, C, D), '36 ∠BAC=∠ACD'); eq(ang(A, Bd, C), ang(C, A, D), '36 ∠ABC=∠CAD'); eq(ang(A, C, Bd), ang(C, D, A), '36 ∠ACB=∠CDA')
  // ca B cùng phía D: AB không song song CD ⇒ cần điều kiện "lồi"
  ok(!par(A, Bs, C, D), '36 (B cùng phía D) AB KHÔNG ∥ CD — nên phải có điều kiện lồi')
  // tứ giác A,Bs,C,D có phải đơn (không tự cắt) không?  cặp cạnh đối: AB×CD, BC×DA
  const cat = (p, q, r, s) => side(p, q, r) !== side(p, q, s) && side(r, s, p) !== side(r, s, q)
  console.log('36 ghi chú: B cùng phía D —', cat(A, Bs, C, D) || cat(Bs, C, D, A) ? 'tứ giác tự cắt (không phải tứ giác)' : 'tứ giác lõm HỢP LỆ ⇒ cần chữ "lồi" trong đề', '| side:', side(A, C, Bs), side(A, C, D))
}

// ───────── 35 (DE_SAU, chỉ kiểm đề đúng): a²=bc ⇒ h_a/a = h_b/c = h_c/b, tức △ABC ∽ tam giác có ba cạnh h_a, h_b, h_c ─────────
for (let i = 0; i < 60; i++) {
  const b = 2 + R() * 6, c = 2 + R() * 6, a = Math.sqrt(b * c)
  if (!(a + b > c && a + c > b && b + c > a)) continue
  // dựng △ABC: BC=a nằm ngang
  const B = P(0, 0), C = P(a, 0), x = (c * c - b * b + a * a) / (2 * a), A = P(x, Math.sqrt(c * c - x * x))
  const ha = d(A, foot(A, B, C)), hb = d(B, foot(B, A, C)), hc = d(C, foot(C, A, B))
  eq(ha / a, hb / c, '35 ha/a=hb/c'); eq(hb / c, hc / b, '35 hb/c=hc/b')
  ok(ha + hb > hc && ha + hc > hb && hb + hc > ha, '35 ba đường cao lập được tam giác')
}

console.log(`\nPASS ${PASS} · FAIL ${FAIL}`)
process.exit(FAIL ? 1 : 0)
