// kiem_G29.mjs — kiểm số cho NDT-H3.55 … H3.63 (trạm G29). node kiem_G29.mjs
let PASS = 0, FAIL = 0
const dem = {}
let cur = ''
const ok = (cond, msg) => { dem[cur] = dem[cur] || [0, 0]; if (cond) { PASS++; dem[cur][0]++ } else { FAIL++; dem[cur][1]++; console.log('FAIL:', cur, msg) } }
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
const ang = (v, p, q) => Math.acos(Math.max(-1, Math.min(1, dot(sub(p, v), sub(q, v)) / (d(v, p) * d(v, q))))) * 180 / Math.PI
const A3 = (p, v, q) => ang(v, p, q)   // ∠PVQ, đỉnh ở GIỮA
const between = (a, x, b) => coll(a, x, b) && dot(sub(a, x), sub(b, x)) < 0
const side = (a, b, p) => Math.sign(cr(sub(b, a), sub(p, a)))
const area = (a, b, c) => Math.abs(cr(sub(b, a), sub(c, a))) / 2
const lcg = (s) => () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296
const similar = (A, B, C, A1, B1, C1, msg) => {                 // △ABC ∽ △A1B1C1 (đúng thứ tự đỉnh) theo tỉ số bằng nhau của 3 cặp cạnh
  const k = d(A1, B1) / d(A, B)
  eq(d(B1, C1) / d(B, C), k, msg + ' (BC)'); eq(d(C1, A1) / d(C, A), k, msg + ' (CA)')
  return k
}

// ───────── 55: ABC vuông tại A, D ∈ AC, DE ⊥ BC (E ∈ BC), F = DE ∩ AB ─────────
cur = '55'
{
  const r = lcg(55)
  for (let i = 0; i < 60; i++) {
    const b = 2 + 3 * r(), c = 2 + 4 * r(), dd = (0.15 + 0.7 * r()) * c
    const A = P(0, 0), B = P(0, b), C = P(c, 0), D = P(dd, 0)
    const E = foot(D, B, C)
    const dir = P(b, c)                                           // vuông góc với BC = (c, −b)
    const F = inter(D, add(D, dir), A, B)
    ok(perp(D, E, B, C), '55 DE⊥BC'); ok(coll(F, D, E), '55 F,D,E thẳng hàng')
    ok(between(F, D, E), '55 D nằm giữa F, E'); ok(between(A, D, C), '55 D nằm giữa A, C')
    ok(side(A, C, F) !== side(A, C, E), '55 F, E khác phía AC'); ok(between(B, E, C), '55 E nằm giữa B, C')
    // ý a: △DAF ∽ △DEC (D↔D, A↔E, F↔C)
    eq(ang(A, D, F), 90, '55a ∠DAF=90'); eq(ang(E, D, C), 90, '55a ∠DEC=90'); eq(ang(D, A, F), ang(D, E, C), '55a ∠ADF=∠EDC')
    similar(D, A, F, D, E, C, '55a △DAF∽△DEC')
    // ý b: △ABC ∽ △EDC (A↔E, B↔D, C↔C)
    similar(A, B, C, E, D, C, '55b △ABC∽△EDC'); eq(ang(C, A, B), ang(C, E, D), '55b góc C chung')
    ok(between(C, E, B) || E.x > 0, '55b E thuộc tia CB')
  }
}

// ───────── 56: △ABC∽△DEF, 3-4-5, S_DEF=4 ⇒ DE=√6 ─────────
cur = '56'
{
  const A = P(0, 0), B = P(0, 3), C = P(4, 0)
  eq(d(B, C), 5, '56 BC=5'); eq(ang(A, B, C), 90, '56 vuông tại A'); eq(area(A, B, C), 6, '56 S_ABC')
  const DE = Math.sqrt(6), k = DE / 3
  const D = P(0, 0), E = P(0, 3 * k), F = P(4 * k, 0)
  eq(area(D, E, F), 4, '56 S_DEF=4'); eq(d(D, E), Math.sqrt(6), '56 DE=√6')
  similar(A, B, C, D, E, F, '56 ∽'); eq(area(A, B, C) / area(D, E, F), (d(A, B) / d(D, E)) ** 2, '56 tỉ số diện tích = (AB/DE)²')
  eq(DE * DE, 4 * 9 / 6, '56 DE²=6')
}

// ───────── 57: vuông tại A, AH⊥BC, BH=5,4, HC=9,6 ⇒ AH=7,2; S=54 ─────────
cur = '57'
{
  const BH = 5.4, HC = 9.6, AH = Math.sqrt(BH * HC)
  eq(AH, 7.2, '57 AH=7,2', 1e-12)
  const H = P(0, 0), B = P(-BH, 0), C = P(HC, 0), A = P(0, AH)
  eq(ang(A, B, C), 90, '57 vuông tại A'); ok(perp(A, H, B, C), '57 AH⊥BC'); eq(area(A, B, C), 54, '57 S=54')
  eq(0.5 * AH * (BH + HC), 54, '57 ½·AH·BC')
  similar(H, A, B, H, C, A, '57 △HAB∽△HCA'); eq(A3(A, H, B), 90, '57 ∠AHB=90')
  eq(A3(A, B, H) + A3(A, C, H), 90, '57 B + C = 90°')

}

// ───────── 58: hai tam giác nhọn, A'H'/A'B' = AH/AB, A'H'/A'C' = AH/AC ⇒ △ABC∽△A'B'C' ─────────
cur = '58'
{
  const r = lcg(58)
  let n = 0
  while (n < 60) {
    const B = P(0, 0), C = P(4 + 2 * r(), 0), A = P(0.6 + (C.x - 1.2) * r(), 2 + 3 * r())
    // nhọn?
    if (!(ang(A, B, C) < 89 && ang(B, A, C) < 89 && ang(C, A, B) < 89)) continue
    n++
    const H = foot(A, B, C)
    // dựng △A'B'C' thoả hai tỉ lệ thức: chọn B', C' trên một đường thẳng, A' sao cho sin B' = sin B, sin C' = sin C (B', C' nhọn)
    const s = 0.4 + 1.2 * r(), tx = 3 * r()
    const B1 = P(tx, 0), C1 = P(tx + d(B, C) * s, 0)
    const A1 = add(B1, mul(sub(A, B), s))                      // đồng dạng tỉ số s: thoả hai tỉ lệ thức (kiểm ở dưới)
    const H1 = foot(A1, B1, C1)
    eq(d(A1, H1) / d(A1, B1), d(A, H) / d(A, B), '58 A′H′/A′B′=AH/AB'); eq(d(A1, H1) / d(A1, C1), d(A, H) / d(A, C), '58 A′H′/A′C′=AH/AC')
    // ngược lại: MỌI bộ (A′,B′,C′) nhọn thoả hai tỉ lệ thức đều đồng dạng — dựng bằng góc B′, C′ từ sin
    const sB = Math.asin(d(A, H) / d(A, B)) , sC = Math.asin(d(A, H) / d(A, C))   // B′, C′ nhọn nên đúng bằng B, C
    const hh = 1 + 2 * r(), Bp = P(0, 0), Cp = P(hh / Math.tan(sB) + hh / Math.tan(sC), 0), Ap = P(hh / Math.tan(sB), hh)
    eq(d(Ap, foot(Ap, Bp, Cp)) / d(Ap, Bp), d(A, H) / d(A, B), '58 dựng ngược 1'); eq(d(Ap, foot(Ap, Bp, Cp)) / d(Ap, Cp), d(A, H) / d(A, C), '58 dựng ngược 2')
    similar(A, B, C, Ap, Bp, Cp, '58b △ABC∽△A′B′C′')
    // ý a
    const Hp = foot(Ap, Bp, Cp)
    similar(H, A, B, Hp, Ap, Bp, '58a △HAB∽△H′A′B′'); similar(H, A, C, Hp, Ap, Cp, '58a △HAC∽△H′A′C′')
    ok(between(B, H, C) && between(Bp, Hp, Cp), '58 H nằm giữa B, C')

    eq(A3(B, A, H) + A3(H, A, C), A3(B, A, C), '58 tia AH nằm trong góc A')
    eq(A3(H, B, A), A3(C, B, A), '58 ∠HBA=∠ABC'); eq(A3(H, C, A), A3(B, C, A), '58 ∠HCA=∠ACB')
  }
}

// ───────── 59: nhọn ABC, BD, CE đường cao, H, M = AH∩BC ⇒ MH·MA = MB·MC ─────────
cur = '59'
{
  const r = lcg(59)
  let n = 0
  while (n < 60) {
    const B = P(0, 0), C = P(4 + 3 * r(), 0), A = P(0.5 + (C.x - 1) * r(), 2 + 3 * r())
    if (!(ang(A, B, C) < 89 && ang(B, A, C) < 89 && ang(C, A, B) < 89)) continue
    n++
    const D = foot(B, A, C), E = foot(C, A, B)
    const H = inter(B, D, C, E), M = inter(A, H, B, C)
    ok(perp(A, M, B, C), '59 AM⊥BC'); ok(between(A, H, M), '59 H nằm giữa A, M'); ok(between(B, M, C), '59 M nằm giữa B, C')
    eq(d(M, H) * d(M, A), d(M, B) * d(M, C), '59 MH·MA=MB·MC')
    similar(M, B, H, M, A, C, '59 △MBH∽△MAC'); eq(A3(B, M, H), 90, '59 ∠BMH=90'); eq(A3(M, B, H), A3(M, A, C), '59 ∠MBH=∠MAC')
    eq(A3(M, B, H), 90 - A3(A, C, B), '59 ∠MBH=90°−∠ACB'); eq(A3(M, A, C), 90 - A3(A, C, B), '59 ∠MAC=90°−∠ACB')
    ok(between(A, D, C), '59 D thuộc cạnh AC')
  }
}

// ───────── 60: ABC vuông tại A, D ∈ AC, d qua C ∥ BD, BE ⊥ d ⇒ △BAE ∽ △DBC ─────────
cur = '60'
{
  const r = lcg(60)
  for (let i = 0; i < 60; i++) {
    const b = 2 + 3 * r(), c = 2.5 + 4 * r(), dd = (0.15 + 0.7 * r()) * c
    const A = P(0, 0), B = P(0, b), C = P(c, 0), D = P(dd, 0)
    const dv = sub(D, B), E = foot(B, C, add(C, dv))
    ok(perp(B, E, C, add(C, dv)), '60 BE⊥d'); ok(par(B, D, C, E), '60 d∥BD')
    // đường phụ: BF ∥ AC, F ∈ d
    const F = inter(B, add(B, P(1, 0)), C, add(C, dv))
    ok(par(B, F, D, C) && par(F, C, B, D), '60 BDCF hình bình hành'); eq(d(B, F), d(D, C), '60 BF=DC')
    eq(A3(B, D, C), A3(B, F, C), '60 ∠BDC=∠BFC'); ok(A3(B, D, C) > 90, '60 ∠BDC tù'); eq(A3(B, D, C), 90 + A3(A, B, D), '60 ∠BDC=90°+∠ABD')
    ok(between(E, F, C), '60 F nằm giữa E, C')
    eq(A3(A, D, B), A3(E, F, B), '60 ∠ADB=∠EFB')
    similar(A, B, D, E, B, F, '60 △ABD∽△EBF')                         // A↔E, B↔B, D↔F
    eq(d(B, A) / d(B, D), d(B, E) / d(D, C), '60 BA/BD=BE/DC')
    eq(A3(D, B, E), 90, '60 BE⊥BD'); ok(side(B, D, A) !== side(B, D, C) && side(B, D, E) === side(B, D, C), '60 vị trí A, E, C đối với BD')
    eq(A3(A, B, E), A3(A, B, D) + 90, '60 ∠ABE=∠ABD+90°'); eq(A3(A, B, E), A3(B, D, C), '60 ∠ABE=∠BDC')
    similar(B, A, E, D, B, C, '60 △BAE∽△DBC')
  }
}

// ───────── 61: hbh ABCD, AC đường chéo lớn, CE⊥AB, CF⊥AD ⇒ AB·AE + AD·AF = AC² ─────────
cur = '61'
{
  const r = lcg(61)
  let n = 0
  while (n < 60) {
    const A = P(0, 0), Dd = P(3 + 3 * r(), 0), th = (30 + 60 * r()) * Math.PI / 180, ab = 1.5 + 3 * r()
    const B = P(ab * Math.cos(th), ab * Math.sin(th)), C = add(B, sub(Dd, A))
    if (!(d(A, C) > d(B, Dd))) continue
    n++
    const E = foot(C, A, B), F = foot(C, A, Dd), G = foot(B, A, C)
    ok(A3(B, A, Dd) < 90, '61 ∠A nhọn'); ok(A3(A, B, C) > 90, '61 ∠B tù (AC lớn)')
    ok(between(A, G, C), '61 G nằm giữa A, C'); ok(between(A, B, E), '61 E thuộc tia AB'); ok(between(A, Dd, F), '61 F thuộc tia AD')
    eq(d(A, B) * d(A, E) + d(A, Dd) * d(A, F), d(A, C) ** 2, '61 AB·AE+AD·AF=AC²')
    eq(d(A, B) * d(A, E), d(A, C) * d(A, G), '61 AB·AE=AC·AG'); eq(d(A, Dd) * d(A, F), d(A, C) * d(C, G), '61 AD·AF=AC·CG')
    similar(A, B, G, A, C, E, '61 △ABG∽△ACE'); similar(C, B, G, A, C, F, '61 △CBG∽△ACF')
    eq(A3(B, C, G), A3(C, A, F), '61 ∠BCG=∠CAF')
  }
}

// ───────── 62: hình thang AB∥CD, AB=m<CD=n, PQ∥, S_ABQP=S_PQCD ⇒ PQ²=(m²+n²)/2 ─────────
cur = '62'
{
  const r = lcg(62)
  for (let i = 0; i < 60; i++) {
    const m = 1 + 2 * r(), n = m + 0.5 + 3 * r(), h = 2 + 2 * r(), dx = -1 + 3 * r()
    const D = P(0, 0), C = P(n, 0), A = P(dx, h), B = P(dx + m, h)
    const PQ = Math.sqrt((m * m + n * n) / 2), t = (PQ - m) / (n - m)         // vị trí P, Q cách AB một tỉ lệ t
    const Pp = lerp(A, D, t), Q = lerp(B, C, t)
    ok(par(A, B, Pp, Q) && par(Pp, Q, D, C), '62 PQ∥AB∥CD'); eq(d(Pp, Q), PQ, '62 PQ dựng đúng')
    const S1 = (m + PQ) / 2 * (t * h), S2 = (PQ + n) / 2 * ((1 - t) * h)
    eq(S1, S2, '62 S_ABQP=S_PQCD')
    // ngược lại: nghiệm duy nhất — với P, Q bất kì thoả S bằng nhau thì PQ² = (m²+n²)/2 (giải tìm t)
    const M = inter(A, D, B, C)
    ok(between(M, A, D) && between(M, B, C) && between(M, Pp, D), '62 thứ tự M, A, P, D')
    const SMAB = area(M, A, B), SMPQ = area(M, Pp, Q), SMDC = area(M, D, C)
    eq(SMAB / SMPQ, (m / PQ) ** 2, '62 S_MAB/S_MPQ=m²/PQ²'); eq(SMDC / SMPQ, (n / PQ) ** 2, '62 S_MDC/S_MPQ=n²/PQ²')
    eq(SMAB + SMDC, 2 * SMPQ, '62 S_MAB+S_MDC=2S_MPQ'); eq(SMPQ - SMAB, S1, '62 S_ABQP=S_MPQ−S_MAB')
    similar(M, A, B, M, Pp, Q, '62 △MAB∽△MPQ'); similar(M, D, C, M, Pp, Q, '62 △MDC∽△MPQ')
  }
}

// ───────── 63: nhọn ABC, A=60°, BD, CE đường cao ⇒ S_ADE = ¼ S_ABC ─────────
cur = '63'
{
  const r = lcg(63)
  let n = 0
  while (n < 60) {
    const AB = 3 + 3 * r(), AC = 3 + 3 * r()
    const A = P(0, 0), B = P(AB, 0), C = P(AC * Math.cos(Math.PI / 3), AC * Math.sin(Math.PI / 3))
    if (!(A3(B, A, C) > 59.99 && A3(A, B, C) < 89 && A3(A, C, B) < 89)) continue
    n++
    const D = foot(B, A, C), E = foot(C, A, B)
    ok(between(A, D, C) && between(A, E, B), '63 D, E thuộc cạnh'); eq(A3(B, A, C), 60, '63 ∠A=60')
    eq(d(A, D), d(A, B) / 2, '63 AD=AB/2'); eq(d(A, E), d(A, C) / 2, '63 AE=AC/2'); eq(A3(A, B, D), 30, '63 ∠ABD=30'); eq(A3(A, C, E), 30, '63 ∠ACE=30')
    similar(A, D, E, A, B, C, '63 △ADE∽△ABC'); eq(area(A, D, E), area(A, B, C) / 4, '63 S_ADE=¼S_ABC')
  }
}

for (const k of Object.keys(dem)) console.log(`${dem[k][1] ? 'FAIL' : 'PASS'}  NDT-H3.${k}  ${dem[k][0]} phép đúng, ${dem[k][1]} sai`)
console.log(`TỔNG: ${PASS} PASS, ${FAIL} FAIL`)
process.exit(FAIL ? 1 : 0)
