// kiem_G36.mjs — máy kiểm số cho TCHH Chuyên đề 6 (Bài 1–12), trạm G36.  node kiem_G36.mjs
let PASS = 0, FAIL = 0
const ok = (cond, msg) => { if (cond) PASS++; else { FAIL++; console.log('FAIL:', msg) } }
const eq = (a, b, msg, e = 1e-7) => ok(Math.abs(a - b) < e * Math.max(1, Math.abs(a), Math.abs(b)), `${msg}: ${a} vs ${b}`)
const bai = (t) => console.log('— ' + t)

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
const ang = (v, p, q) => Math.acos(dot(sub(p, v), sub(q, v)) / (d(v, p) * d(v, q))) * 180 / Math.PI
const between = (a, x, b) => coll(a, x, b) && dot(sub(a, x), sub(b, x)) < 0
const lcg = (s) => () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296
const rot = (v, deg) => { const t = deg * Math.PI / 180; return P(v.x * Math.cos(t) - v.y * Math.sin(t), v.x * Math.sin(t) + v.y * Math.cos(t)) }
const incentre = (A, B, C) => { const a = d(B, C), b = d(A, C), c = d(A, B); return mul(add(add(mul(A, a), mul(B, b)), mul(C, c)), 1 / (a + b + c)) }
const rinc = (A, B, C) => { const a = d(B, C), b = d(A, C), c = d(A, B), s = (a + b + c) / 2, S = Math.abs(cr(sub(B, A), sub(C, A))) / 2; return S / s }

// ───────── Bài 1 (KHAC): đề in BC = 2+√3 vô nghiệm; theo lời giải sách BC = 2+2√3 ⇒ B = 60°, C = 30° ─────────
bai('Bài 1')
{
  const a = 2 + Math.sqrt(3), s = a + 2                       // b + c = a + 2r (r = 1)
  const disc = s * s - 2 * (s * s - a * a)                    // b, c là nghiệm X² − sX + bc = 0, bc = (s² − a²)/2
  ok(disc < 0, '1: đề in BC=2+√3 không có tam giác (Δ<0)')
  const a2 = 2 + 2 * Math.sqrt(3), s2 = a2 + 2, bc2 = (s2 * s2 - a2 * a2) / 2, D2 = s2 * s2 - 4 * bc2
  ok(D2 > 0, '1: BC=2+2√3 có nghiệm')
  const c = (s2 - Math.sqrt(D2)) / 2, b = (s2 + Math.sqrt(D2)) / 2
  eq(c, 1 + Math.sqrt(3), '1: AB=1+√3'); eq(b, 3 + Math.sqrt(3), '1: AC=3+√3'); eq(c * c + b * b, a2 * a2, '1: Pythagore')
  const A = P(0, 0), B = P(0, c), C = P(b, 0)
  eq(rinc(A, B, C), 1, '1: r=1'); eq(ang(B, A, C), 60, '1: ∠B=60°'); eq(ang(C, A, B), 30, '1: ∠C=30°')
}

// ───────── Bài 2 (HH00129): BC² = 2·BC·AC + 4·AC² ⇒ ∠ABC = 18° ─────────
bai('Bài 2')
for (const AC of [1, 2.5, 0.7, 4, 13]) {
  const BC = AC * (1 + Math.sqrt(5)), AB = Math.sqrt(BC * BC - AC * AC)
  eq(BC * BC, 2 * BC * AC + 4 * AC * AC, '2: giả thiết')
  const A = P(0, 0), B = P(0, AB), C = P(AC, 0)
  eq(ang(B, A, C), 18, '2: ∠ABC=18°')
  const K = P(-AC, 0)                                          // K đối xứng C qua A
  const CK = d(C, K); eq(d(B, K), BC, '2: BK=BC'); ok(BC > CK, '2: BC>CK')
  eq(BC * BC, BC * CK + CK * CK, '2: BC² = BC·CK + CK²')
  const KD = CK * CK / BC; ok(KD < d(B, K), '2: KD<BK')
  const D = lerp(K, B, KD / d(K, B))                           // D ∈ BK, KD = CK²/BC
  eq(KD / CK, CK / BC, '2: KD/KC = KC/KB'); eq(ang(K, D, C), ang(K, C, B), '2: ∠KDC... c.g.c: góc K chung')
  eq(d(C, D), CK, '2: CD=CK'); eq(d(B, D), CK, '2: BD=CK'); eq(d(B, D), d(C, D), '2: DB=DC')
  ok(between(B, D, K), '2: D nằm giữa B, K')
  eq(ang(C, K, D), ang(B, K, C), '2: ∠KCD=∠KBC')
  eq(ang(C, D, B), ang(B, D, C), '2: ∠DCB=∠DBC'); eq(ang(C, B, K), 2 * ang(B, C, K), '2: ∠BCK=2β'); eq(ang(B, C, K), 36, '2: β=36°')
  eq(ang(B, A, C), ang(B, A, K), '2: BA phân giác'); eq(ang(B, C, K), 2 * ang(B, A, C), '2: ∠CBK=2∠ABC')
}

// ───────── Bài 3 (HH00163): BD=3, DA=5, BE=2 ⇒ EC=10 ─────────
bai('Bài 3')
{
  const B = P(0, 0), C = P(12, 0), cosB = 0.25, sinB = Math.sqrt(1 - cosB * cosB)
  const A = P(8 * cosB, 8 * sinB)
  const D = lerp(B, A, 3 / 8), E = foot(A, B, C)
  eq(d(B, D), 3, '3: BD'); eq(d(D, A), 5, '3: DA'); eq(d(B, E), 2, '3: BE'); ok(perp(C, D, B, A), '3: CD⊥AB'); ok(perp(A, E, B, C), '3: AE⊥BC')
  eq(d(E, C), 10, '3: EC=10'); eq(d(B, E) / d(B, D), d(B, A) / d(B, C), '3: BE/BD=BA/BC')
  ok(ang(A, B, C) < 90 && ang(B, A, C) < 90 && ang(C, A, B) < 90, '3: nhọn')
  ok(between(B, E, C) && between(A, D, B), '3: E ∈ BC, D ∈ AB')
}
// tổng quát: mọi tam giác nhọn cho BD, DA, BE ⇒ EC = BD... EC = (BA·BD)/BE − BE
{
  const r = lcg(3)
  for (let i = 0; i < 50; i++) {
    const B = P(0, 0), C = P(8 + r() * 5, 0), A = P(2.5 + r() * 4, 4 + r() * 5)
    if (!(ang(B, A, C) < 90 && ang(A, B, C) < 90 && ang(A, C, B) < 90)) { i--; continue }
    const D = foot(C, A, B), E = foot(A, B, C)
    eq(d(B, E) * d(C, B), d(B, D) * d(A, B), '3 tq: BE·BC = BD·BA')
  }
}

// ───────── Bài 4 (HH00127; đề chỉnh AB=DC=1): BD = ∛2 ─────────
bai('Bài 4')
{
  const x = Math.cbrt(2)
  ok(Math.abs(x ** 4 + 2 * x ** 3 - 2 * x - 4) < 1e-9, '4: nghiệm x⁴+2x³−2x−4')
  const A = P(0, 0), B = P(0, 1), AD = Math.sqrt(x * x - 1), D = P(AD, 0)
  eq(d(B, D), x, '4: BD=∛2')
  const C = add(D, mul(sub(D, B), 1 / d(B, D)))                // DC=1 trên tia BD
  eq(d(D, C), 1, '4: DC=1'); eq(ang(A, B, C), 120, '4: ∠BAC=120°'); eq(ang(A, B, D), 90, '4: ∠BAD=90°')
  const E = inter(A, C, D, add(D, sub(B, A)))                  // DE ∥ AB
  ok(par(D, E, A, B), '4: DE∥AB'); eq(d(D, E), 1 / (x + 1), '4: DE=1/(x+1)'); eq(ang(A, D, E), 30, '4: ∠DAE=30°'); eq(ang(D, A, E), 90, '4: ∠ADE=90°')
  eq(d(A, D), d(D, E) * Math.sqrt(3), '4: AD=DE√3'); eq(d(A, E), 2 * d(D, E), '4: AE=2DE')
  ok(between(B, D, C), '4: D trên cạnh BC')
  // đề in AD=DC=1 cho BD=2 (khác lời giải sách)
  const A2 = P(0, 0), D2 = P(1, 0), Bb = P(0, Math.sqrt(3)), C2 = add(D2, mul(sub(D2, Bb), 1 / d(Bb, D2)))
  eq(ang(A2, Bb, C2), 120, '4 (đề in): ∠BAC=120°'); eq(d(Bb, D2), 2, '4 (đề in): BD=2 (khác ∛2)')
}

// ───────── Bài 5 (HH00129): R=1, ∠A=45°, EF=1 ─────────
bai('Bài 5')
{
  const r = lcg(11); let n = 0
  while (n < 60) {
    const Bg = 50 + r() * 40, Cg = 135 - Bg                    // ∠B + ∠C = 135°
    if (!(Bg < 88 && Cg < 88)) continue
    const R = 1, O = P(0, 0)
    const pt = (deg) => P(R * Math.cos(deg * Math.PI / 180), R * Math.sin(deg * Math.PI / 180))
    const Bp = pt(-135), Cp = pt(-45), Ap = pt(-45 + 2 * Bg)   // cung AC (không chứa B) = 2∠B
    eq(ang(Ap, Bp, Cp), 45, '5: ∠A=45°'); eq(ang(Bp, Ap, Cp) + 0, Bg, '5: ∠B', 1e-6)
    const E = foot(Bp, Ap, Cp), F = foot(Cp, Ap, Bp)
    eq(d(E, F), 1, '5: EF=1'); eq(ang(O, Bp, Cp), 90, '5: ∠BOC=90°'); eq(d(Bp, Cp), Math.SQRT2, '5: BC=√2')
    eq(d(Ap, E), d(Ap, Bp) / Math.SQRT2, '5: AE=AB/√2'); eq(d(Ap, F), d(Ap, Cp) / Math.SQRT2, '5: AF=AC/√2')
    eq(d(Bp, E), d(Ap, E), '5: ABE vuông cân tại E')
    ok(between(Ap, E, Cp) && between(Ap, F, Bp), '5: E ∈ AC, F ∈ AB')
    n++
  }
}

// ───────── Bài 6 (nhiều ý, HH00129): tam giác vuông tại A, I tâm nội tiếp, D ∈ tia BA, BD=BC, H=BI∩CD ─────────
bai('Bài 6')
{
  const r = lcg(5)
  for (let i = 0; i < 60; i++) {
    const AB = 1.5 + r() * 4, AC = 1.5 + r() * 4
    const A = P(0, 0), B = P(0, AB), C = P(AC, 0), BC = d(B, C)
    const I = incentre(A, B, C), D = P(0, AB - BC), H = inter(B, I, C, D)
    ok(BC > AB && between(B, A, D), '6: A nằm giữa B, D')
    ok(between(C, H, D), '6: H ∈ CD'); eq(d(H, C), d(H, D), '6a: HC=HD'); ok(perp(B, H, C, D), '6a: BH⊥CD'); ok(between(B, I, H), '6: I giữa B, H')
    eq(d(I, C), d(I, D), '6a: IC=ID')
    eq(ang(I, B, C), 135, '6b: ∠BIC=135°'); eq(ang(I, C, D), 90, '6b: ∠CID=90°'); eq(ang(I, C, H), 45, '6b: ∠CIH=45°'); eq(ang(I, D, H), 45, '6c: ∠DIH=45°')
    eq(ang(I, D, B), 135, '6c: ∠DIB=135°'); eq(ang(A, D, I), 135, '6c: ∠DAI=135°')
    eq(d(D, I) ** 2, d(D, A) * d(D, B), '6c: DI²=DA·DB'); eq(d(C, I) ** 2, d(D, A) * d(D, B), '6c: CI²=DA·DB')
    eq(d(D, I) / d(D, A), d(D, B) / d(D, I), '6c: DI/DA=DB/DI')
    eq(ang(B, I, A) * 0 + ang(D, B, I), ang(D, I, A), '6c: ∠DBI=∠DIA')
  }
}

// ───────── Bài 7, 8 (KHAC) ─────────
bai('Bài 7, 8')
{
  const r = lcg(2)
  // 7: IB=√2, IC=2 ⇒ BC=√10
  const BC = Math.sqrt(10)
  // dựng tam giác vuông tại A có phân giác: B, C có IB=√2, IC=2  ⇒ ∠BIC=135°
  const I = P(0, 0), Bp = P(Math.sqrt(2), 0), Cp = rot(P(2, 0), 135)
  eq(d(Bp, Cp), BC, '7: BC=√10')
  // tam giác thật: tìm A vuông, kiểm IB, IC
  const a = BC, bb = 0
  // dựng ngược: với tam giác vuông có góc B=β, C=90−β; IB = r/sin(β/2), IC = r/sin(45°−β/2); chọn β thoả IB/IC = √2/2
  let lo = 1, hi = 89
  for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2, be = m * Math.PI / 180, ib = 1 / Math.sin(be / 2), ic = 1 / Math.sin(Math.PI / 4 - be / 2); if (ib / ic > Math.SQRT2 / 2) lo = m; else hi = m }
  const be = ((lo + hi) / 2) * Math.PI / 180, k = Math.SQRT2 * Math.sin(be / 2)              // IB = r/sin(β/2) = √2 ⇒ r = √2 sin(β/2)
  const AB = k * (1 / Math.tan(be / 2) + 1), AC = k * (1 / Math.tan(Math.PI / 4 - be / 2) + 1)
  const A = P(0, 0), B = P(0, AB), C = P(AC, 0), I2 = incentre(A, B, C)
  eq(d(I2, B), Math.SQRT2, '7: IB=√2', 1e-6); eq(d(I2, C), 2, '7: IC=2', 1e-6); eq(d(B, C), BC, '7: BC=√10', 1e-6)
  // 8: AB=7, CI=15√2 ⇒ BC=25
  const A8 = P(0, 0), B8 = P(0, 7), C8 = P(24, 0), I8 = incentre(A8, B8, C8)
  eq(d(I8, C8), 15 * Math.SQRT2, '8: CI=15√2'); eq(d(B8, C8), 25, '8: BC=25')
  // duy nhất: x²−7x−450=0 chỉ có nghiệm dương 25
  ok(25 * 25 - 7 * 25 - 450 === 0, '8: x=25')
  // lời giải: CH⊥BI cắt BA tại D, BD=BC, CD=2·CH... CH=15, CD=30, AD=x−7, AC²=x²−49
  const x = 25, Dd = P(0, 7 - x)                          // D ∈ tia BA, BD=BC
  eq(d(C8, Dd), 30, '8: CD=30'); eq(d(Dd, A8) ** 2 + d(A8, C8) ** 2, 900, '8: AD²+AC²=CD²')
}

// ───────── Bài 9, 11 (DE_SAU) ─────────
bai('Bài 9, 11')
{
  // 9: gấp hình chữ nhật 15×20 theo đường chéo: diện tích phần chung = 1875/16
  const A = P(0, 0), B = P(0, 15), C = P(20, 15), D = P(20, 0)
  const Fp = (() => { const h = foot(C, B, D); return P(2 * h.x - C.x, 2 * h.y - C.y) })()
  const G = inter(B, Fp, A, D)
  eq(d(B, G), 625 / 40, '9: BG=x=625/40'); eq(d(G, D), 625 / 40, '9: GD=x')
  eq(Math.abs(cr(sub(G, B), sub(D, B))) / 2, 1875 / 16, '9: S(BGD)=1875/16')
  // 11: 10, 17, 21 ⇒ 84
  const x = 15, y = 6
  eq(Math.sqrt(100 - 36), 8, '11: AH=8'); eq(21 * 8 / 2, 84, '11: S=84'); eq(Math.sqrt(24 * 14 * 7 * 3), 84, '11: Hê-rông')
}

// ───────── Bài 10 (HH00164): BD:BC = 3/4 hoặc 1/4 ─────────
bai('Bài 10')
{
  const r = lcg(9)
  for (const x of [0.25, 0.75]) for (let i = 0; i < 20; i++) {
    const B = P(0, 0), C = P(4 + r() * 3, 0), A = P(1 + r() * 3, 2 + r() * 3)
    const D = lerp(B, C, x), K = lerp(B, A, x), E = lerp(C, A, 1 - x)         // KD ∥ AC, DE ∥ AB
    ok(par(K, D, A, C) && par(D, E, A, B), '10: KD∥AC, DE∥AB')
    ok(par(A, K, E, D) && par(A, E, K, D), '10: AKDE hbh')
    const S = Math.abs(cr(sub(B, A), sub(C, A))) / 2, Sh = Math.abs(cr(sub(K, A), sub(E, A)))
    eq(Sh / S, 3 / 8, '10: S(AKDE)=3/8 S')
    const Sk = Math.abs(cr(sub(B, K), sub(D, K))) / 2, Se = Math.abs(cr(sub(D, E), sub(C, E))) / 2
    eq(Sk / S, x * x, '10: S(KBD)/S=x²'); eq(Se / S, (1 - x) ** 2, '10: S(EDC)/S=(1−x)²'); eq(Sk + Se + Sh, S, '10: S = tổng')
  }
  // chỉ có hai nghiệm: 16x²−16x+3 = 0
  for (const x of [0.25, 0.75]) ok(Math.abs(16 * x * x - 16 * x + 3) < 1e-12, '10: nghiệm')
  // vét lưới: mọi x ∈ (0,1) mà 2x(1−x) = 3/8
  let nghiem = []; for (let i = 1; i < 100000; i++) { const x = i / 100000; if (Math.abs(2 * x * (1 - x) - 3 / 8) < 2e-6) nghiem.push(x) }
  ok(nghiem.every((x) => Math.abs(x - 0.25) < 1e-4 || Math.abs(x - 0.75) < 1e-4), '10: vét lưới chỉ 1/4, 3/4')
}

// ───────── Bài 12 (DE_SAU): công thức Hê-rông ─────────
bai('Bài 12')
{
  const r = lcg(13)
  for (let i = 0; i < 60; i++) {
    const A = P(r() * 3, 3 + r() * 4), B = P(0, 0), C = P(6 + r() * 4, 0)
    const a = d(B, C), b = d(A, C), c = d(A, B), p = (a + b + c) / 2, S = Math.abs(cr(sub(B, A), sub(C, A))) / 2
    eq(S, Math.sqrt(p * (p - a) * (p - b) * (p - c)), '12: Hê-rông')
    const x = (a * a + b * b - c * c) / (2 * a); eq(x, d(C, foot(A, B, C)) * (between(B, foot(A, B, C), C) ? 1 : -1), '12: CH=(a²+b²−c²)/2a')
  }
}

console.log(`\nPASS ${PASS} · FAIL ${FAIL}`)
process.exit(FAIL ? 1 : 0)
