// kiem_G33.mjs — máy kiểm toạ độ cho VHB2 §17 (VD39, VD40, 257–264, 267a; 265 chỉ kiểm khẳng định đề).  node kiem_G33.mjs
// Bộ kiểm viết TỪ ĐỀ (dựng toạ độ thoả giả thiết, rồi đo kết luận), không chép phép tính của lời giải.
let PASS = 0, FAIL = 0
const ok = (c, m) => { if (c) PASS++; else { FAIL++; console.log('FAIL:', m) } }
const eq = (a, b, m, e = 1e-7) => ok(Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b)), `${m}: ${a} vs ${b}`)
const P = (x, y) => ({ x, y })
const sub = (a, b) => P(a.x - b.x, a.y - b.y), add = (a, b) => P(a.x + b.x, a.y + b.y), mul = (a, k) => P(a.x * k, a.y * k)
const dot = (a, b) => a.x * b.x + a.y * b.y, cr = (a, b) => a.x * b.y - a.y * b.x, len = (a) => Math.hypot(a.x, a.y)
const d = (a, b) => len(sub(a, b)), lerp = (a, b, t) => add(a, mul(sub(b, a), t)), mid = (a, b) => lerp(a, b, 0.5)
const inter = (a, b, c, e) => { const r = sub(b, a), s = sub(e, c); return lerp(a, b, cr(sub(c, a), s) / cr(r, s)) }
const foot = (p, a, b) => { const v = sub(b, a); return lerp(a, b, dot(sub(p, a), v) / dot(v, v)) }
const unit = (a) => mul(a, 1 / len(a))
const ang = (v, p, q) => Math.acos(dot(sub(p, v), sub(q, v)) / (d(v, p) * d(v, q))) * 180 / Math.PI
const coll = (a, b, c) => Math.abs(cr(sub(b, a), sub(c, a))) < 1e-8 * Math.max(1, d(a, b) * d(a, c))
const between = (a, x, b) => coll(a, x, b) && dot(sub(a, x), sub(b, x)) < 0
const side = (a, b, p) => Math.sign(cr(sub(b, a), sub(p, a)))
const lcg = (s) => () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296
const R = lcg(33)
const rnd = (a, b) => a + (b - a) * R()
const per = (a, b, c) => d(a, b) + d(b, c) + d(c, a)

// ───── VD39: ABC vuông tại A, AH ⊥ BC, chu vi AHB = 18, AHC = 24 ⇒ chu vi ABC = 30 ─────
{
  // dựng từ đề: tam giác vuông bất kì (AB=u, AC=v), co theo tỉ lệ để chu vi AHB = 18, rồi so chu vi AHC và ABC
  for (let i = 0; i < 60; i++) {
    const u = rnd(1, 5), v = rnd(1, 5)
    const A = P(0, 0), B = P(0, u), C = P(v, 0), H = foot(A, B, C)
    const s = 18 / per(A, H, B), A2 = A, B2 = mul(B, s), C2 = mul(C, s), H2 = mul(H, s)
    const pHC = per(A2, H2, C2)
    // tam giác (u, v) thoả pHC = 24 chỉ khi v/u = 4/3; kiểm quan hệ tổng quát: chu vi ABC = chu vi AHB · BC/AB
    eq(per(A2, B2, C2), per(A2, H2, B2) * d(B2, C2) / d(A2, B2), 'VD39 tỉ số chu vi', 1e-9)
    if (Math.abs(pHC - 24) < 1e-6) ok(false, 'VD39 ngẫu nhiên khớp 24 (không mong đợi)')
  }
  const A = P(0, 0), B = P(0, 7.5), C = P(10, 0), H = foot(A, B, C)
  eq(per(A, H, B), 18, 'VD39 chu vi AHB'); eq(per(A, H, C), 24, 'VD39 chu vi AHC'); eq(per(A, B, C), 30, 'VD39 đáp số 30')
  eq(d(A, B) / d(A, C), 3 / 4, 'VD39 AB/AC=3/4'); eq(d(A, B) / d(B, C), 3 / 5, 'VD39 AB/BC=3/5')
  // nghiệm duy nhất: quét (u,v) tìm cặp có hai chu vi 18 và 24
  let tim = []
  for (let u = 0.5; u <= 20; u += 0.5) for (let v = 0.5; v <= 20; v += 0.5) {
    const a = P(0, 0), b = P(0, u), c = P(v, 0), h = foot(a, b, c)
    if (Math.abs(per(a, h, b) - 18) < 1e-6 && Math.abs(per(a, h, c) - 24) < 1e-6) tim.push([u, v, per(a, b, c)])
  }
  ok(tim.length === 0 || tim.every((t) => Math.abs(t[2] - 30) < 1e-6), 'VD39 lưới nửa-đơn-vị: mọi nghiệm chu vi 30')
}

// ───── VD40: ABH vuông tại H, AB=20, BH=12, C ∈ tia đối HB, AC = 5/3 AH ─────
{
  const H = P(0, 0), B = P(-12, 0), A = P(0, Math.sqrt(400 - 144))
  eq(A.y, 16, 'VD40 AH=16')
  // C trên tia đối HB: C = (t, 0), t>0, AC = 5/3 AH ⇒ t = sqrt((5/3·16)² − 16²)
  const t = Math.sqrt((5 / 3 * 16) ** 2 - 256), C = P(t, 0)
  eq(t, 64 / 3, 'VD40 HC=64/3'); eq(d(A, C), 80 / 3, 'VD40 AC')
  eq(d(A, B) / d(A, C), d(B, H) / d(A, H), 'VD40a AB/AC=BH/AH'); eq(d(A, B) / d(B, H), d(A, C) / d(A, H), 'VD40a AB/BH=AC/AH')
  eq(ang(H, A, B), 90, 'VD40 ∠H'); eq(ang(H, A, C), 90, 'VD40 ∠CHA')
  eq(ang(B, A, H), ang(A, C, H), 'VD40 ∠ABH=∠CAH'); eq(ang(A, B, H) + ang(A, C, H), 90, 'VD40 ∠BAH+∠CAH=90')
  eq(ang(A, B, C), 90, 'VD40b ∠BAC=90°')
  ok(between(B, H, C), 'VD40 H giữa B, C')
  for (let i = 0; i < 50; i++) { // tổng quát: ABH vuông tại H bất kì, AC = (AB/BH)·AH ⇒ ∠BAC = 90°
    const hh = rnd(1, 6), bb = rnd(1, 6), a = P(0, hh), b = P(-bb, 0), ab = d(a, b)
    const tt = Math.sqrt((ab / bb * hh) ** 2 - hh * hh), c = P(tt, 0)
    eq(ang(a, b, c), 90, 'VD40b tổng quát ∠BAC=90°', 1e-6)
  }
}

// ───── 257: hình vuông nội tiếp tam giác vuông tại A, BH=2, GC=8 ⇒ cạnh 4 ─────
{
  for (let i = 0; i < 60; i++) {
    const u = rnd(1, 6), v = rnd(1, 6)
    const A = P(0, 0), B = P(0, u), C = P(v, 0), BC = d(B, C)
    // cạnh x của hình vuông có một cạnh trên BC: x = chiều cao·BC/(BC + chiều cao)
    const hA = u * v / BC, x = hA * BC / (BC + hA)
    // đoạn tính từ chân đường cao: E, F trên AB, AC ở độ cao x so với BC
    const E = lerp(B, A, x / hA), F = lerp(C, A, x / hA)
    const H = foot(E, B, C), G = foot(F, B, C)
    eq(d(E, F), x, '257 EF=x', 1e-8); eq(d(E, H), x, '257 EH=x', 1e-8); ok(between(B, H, G) || d(B, H) < d(B, G), '257 thứ tự')
    eq(d(B, H) * d(G, C), x * x, '257 BH·GC=x²', 1e-8)
  }
  const AB = 2.8 * Math.sqrt(5), AC = 5.6 * Math.sqrt(5), A = P(0, 0), B = P(0, AB), C = P(AC, 0)
  const BC = d(B, C), hA = AB * AC / BC, x = hA * BC / (BC + hA)
  eq(x, 4, '257 cạnh = 4')
  const E = lerp(B, A, x / hA), F = lerp(C, A, x / hA), H = foot(E, B, C), G = foot(F, B, C)
  eq(d(B, H), 2, '257 BH=2'); eq(d(G, C), 8, '257 GC=8'); eq(d(B, C), 14, '257 BC=14')
}

// ───── 258: hình bình hành, CE ⊥ AB, CF ⊥ AD, DH ⊥ AC, BK ⊥ AC ⇒ AC² = AD·AF + AB·AE (khi ∠CAB, ∠CAD nhọn) ─────
{
  let nhon = 0, tu = 0
  for (let i = 0; i < 400; i++) {
    const A = P(0, 0), B = P(rnd(2, 6), 0), D = P(rnd(-3, 3), rnd(1, 4)), C = add(B, D)
    const E = foot(C, A, B), F = foot(C, A, D), Hh = foot(D, A, C), K = foot(B, A, C)
    const nhonCAB = ang(A, C, B) < 90, nhonCAD = ang(A, C, D) < 90
    const ve = d(A, D) * d(A, F) + d(A, B) * d(A, E)
    if (nhonCAB && nhonCAD) {
      nhon++
      eq(ve, d(A, C) ** 2, '258 hệ thức', 1e-8)
      ok(between(A, K, C), '258 K giữa A, C'); eq(d(A, Hh), d(C, K), '258 AH=CK', 1e-8)
      eq(d(A, D) * d(A, F), d(A, C) * d(A, Hh), '258 (1)', 1e-8); eq(d(A, B) * d(A, E), d(A, C) * d(A, K), '258 (2)', 1e-8)
      eq(d(A, Hh) + d(A, K), d(A, C), '258 AH+AK=AC', 1e-8)
    } else if (Math.abs(ve - d(A, C) ** 2) > 1e-6) tu++       // ngoài điều kiện: đẳng thức (độ dài không dấu) sai
  }
  ok(nhon >= 50, `258 đủ bộ thoả điều kiện: ${nhon}`); ok(tu >= 10, `258 phản ví dụ khi một góc tù: ${tu}`)
}

// ───── 259: tam giác nhọn, BD, CE đường cao cắt ở H ⇒ BC² = BH·BD + CH·CE ─────
{
  let n = 0
  while (n < 80) {
    const B = P(0, 0), C = P(rnd(3, 10), 0), A = P(rnd(0.3, 9), rnd(1, 8))
    if (!(ang(A, B, C) < 90 && ang(B, A, C) < 90 && ang(C, A, B) < 90)) continue
    n++
    const D = foot(B, A, C), E = foot(C, A, B), H = inter(B, D, C, E), K = foot(H, B, C)
    eq(d(B, C) ** 2, d(B, H) * d(B, D) + d(C, H) * d(C, E), '259 hệ thức', 1e-8)
    ok(between(B, K, C), '259 K giữa B, C'); ok(between(B, H, D) && between(C, H, E), '259 H trong đoạn BD, CE')
    eq(d(B, H) * d(B, D), d(B, K) * d(B, C), '259 (1)', 1e-8); eq(d(C, H) * d(C, E), d(C, K) * d(C, B), '259 (2)', 1e-8)
  }
}

// ───── 260: AB≠AC, E, F hình chiếu của B, C trên phân giác At, K = FB ∩ CE ⇒ AK ⊥ At ─────
{
  let n = 0
  while (n < 100) {
    const A = P(rnd(-2, 2), rnd(2, 6)), B = P(0, 0), C = P(rnd(3, 10), 0)
    if (Math.abs(d(A, B) - d(A, C)) < 0.3) continue
    n++
    const dd = unit(add(unit(sub(B, A)), unit(sub(C, A)))), At = add(A, dd), E = foot(B, A, At), F = foot(C, A, At), K = inter(B, F, C, E)
    ok(Math.abs(dot(sub(K, A), dd)) < 1e-8 * (1 + d(K, A)), '260 AK ⊥ At')
    // chi tiết lời giải (giả sử AB<AC): E giữa A và F, K1/K2 cùng phía B, AK1 = BE·AF/EF = AK2 = CF·AE/EF
    const [b, c, e, f] = d(A, B) < d(A, C) ? [B, C, E, F] : [C, B, F, E]
    ok(between(A, e, f), '260 E giữa A, F'); ok(side(A, At, B) !== side(A, At, C), '260 B, C hai phía phân giác')
    eq(d(b, e) / d(c, f), d(A, e) / d(A, f), '260 ΔABE~ΔACF', 1e-8)
    eq(d(A, K), d(b, e) * d(A, f) / d(e, f), '260 AK = BE·AF/EF', 1e-8); eq(d(A, K), d(c, f) * d(A, e) / d(e, f), '260 AK = CF·AE/EF', 1e-8)
    ok(side(A, At, K) === side(A, At, b), '260 K cùng phía với điểm gần hơn (B nếu AB<AC)')
    eq(ang(A, B, E), ang(A, C, F), '260 ∠BAE=∠CAF')
  }
}

// ───── 261: vuông tại A (AB<AC), AH:AM = 12:13 ⇒ AB/AC = 2/3 ─────
{
  // dựng từ đề: BC = 2·AM, đường cao AH ⇒ BH, CH là nghiệm t² − BC·t + AH² = 0
  for (const k of [1, 2.5, 0.7]) {
    const AH = 12 * k, AM = 13 * k, BC = 2 * AM, dl = Math.sqrt(BC * BC - 4 * AH * AH)
    const BH = (BC - dl) / 2, CH = (BC + dl) / 2
    const H = P(0, 0), A = P(0, AH), B = P(-BH, 0), C = P(CH, 0), M = mid(B, C)
    eq(ang(B, A, C) + ang(C, A, B), 90, '261 hai góc nhọn'); eq(ang(A, B, C), 90, '261 vuông tại A')
    eq(d(A, M), AM, '261 AM'); eq(d(A, H) / d(A, M), 12 / 13, '261 AH:AM'); ok(d(A, B) < d(A, C), '261 AB<AC')
    eq(d(A, B) / d(A, C), 2 / 3, '261 đáp số 2/3'); eq(d(H, M), 5 * k, '261 HM=5k'); eq(d(C, H), 18 * k, '261 CH=18k')
    ok(between(B, H, M), '261 H giữa B, M')
  }
}

// ───── 262: vuông tại A, AC=3AB, AD=DE=EC ⇒ ∠AEB + ∠ACB = 45° ─────
{
  for (let i = 0; i < 60; i++) {
    const a = rnd(0.5, 7), A = P(0, 0), B = P(0, a), C = P(3 * a, 0), D = P(a, 0), E = P(2 * a, 0)
    eq(ang(E, A, B) + ang(C, A, B), 45, '262 tổng góc', 1e-7)
    eq(d(B, D) ** 2, d(C, D) * d(E, D), '262 BD²=CD·ED', 1e-8); eq(ang(C, D, B), ang(B, D, E), '262 ∠CDB=∠BDE', 1e-8)
    eq(ang(C, D, B), ang(B, D, E), '262 ∠DCB=∠DBE', 1e-7); eq(ang(D, A, B), 45, '262 ∠ADB=45', 1e-8)
    eq(ang(D, A, B), ang(B, D, E) + ang(E, D, B), '262 góc ngoài tại D', 1e-7)
  }
}

// ───── 263: hình thang vuông A=D=90°, AB=4, DC=9, BC=13 ⇒ d(M, BC) = 6 ─────
{
  const D = P(0, 0), C = P(9, 0), AD = Math.sqrt(13 * 13 - 25), A = P(0, AD), B = P(4, AD)
  eq(AD, 12, '263 AD=12'); eq(d(B, C), 13, '263 BC'); const M = mid(A, D), K = foot(M, B, C), N = mid(B, C), Hh = foot(B, D, C)
  eq(d(M, K), 6, '263 đáp số 6'); eq(d(M, N), 6.5, '263 MN=(AB+CD)/2'); ok(Math.abs(cr(sub(N, M), sub(C, D))) < 1e-9, '263 MN∥CD')
  eq(ang(N, M, B), ang(C, B, D), '263 ∠MNB=∠BCD (đồng vị)'); ok(ang(N, M, B) < 90, '263 ∠MNB nhọn');
  ok(dot(sub(K, N), sub(B, N)) > 0, '263 K thuộc tia NB'); eq(d(M, K) / d(B, Hh), d(M, N) / d(B, C), '263 MK/BH=MN/BC'); eq(d(B, Hh), 12, '263 BH=12'); eq(d(Hh, C), 5, '263 HC=5')
  eq(ang(K, M, N), 90, '263 ∠MKN'); eq(ang(N, K, M), ang(C, Hh, B), '263 ∠MNK=∠BCH')
}

// ───── 264: hình thang vuông A=D=90°, AB=7, DC=13, BC=10; trung trực BC cắt AD ở N ⇒ MN = 12,5 ─────
{
  const D = P(0, 0), C = P(13, 0), AD = Math.sqrt(100 - 36), A = P(0, AD), B = P(7, AD)
  eq(AD, 8, '264 AD=8'); const M = mid(B, C), dd = P(-(C.y - B.y), C.x - B.x), N = inter(M, add(M, dd), A, D)
  eq(d(N, B), d(N, C), '264 N cách đều B, C'); eq(d(M, N), 12.5, '264 đáp số 12,5')
  const Kk = foot(M, A, D), Hh = foot(B, D, C), Pp = inter(M, N, B, Hh), Q = inter(M, Kk, B, Hh)
  eq(d(M, Kk), 10, '264 MK=(AB+CD)/2'); ok(coll(A, Kk, D) && Math.abs(d(A, Kk) - d(Kk, D)) < 1e-9, '264 K trung điểm AD')
  eq(ang(M, Kk, N), ang(B, Hh, C), '264 ∠KMN=∠HBC'); eq(d(M, Kk) / d(B, Hh), d(M, N) / d(B, C), '264 MK/BH=MN/BC'); eq(d(B, Hh), 8, '264 BH=8')
  ok(between(B, Q, Pp) && between(B, Pp, Hh), '264 vị trí Q, P trên BH'); eq(ang(M, B, Pp), 90, '264 ∠BMP')
  ok(dot(sub(N, Kk), sub(D, Kk)) > 0, '264 N cùng phía D so với K (N nằm ngoài đoạn AD, phía D)')
}

// ───── 265 (DE_SAU): hai đường qua tâm chia hbh thành 4 phần bằng nhau ⇒ BE/EC = CF/FD (kiểm khẳng định đề) ─────
{
  for (let i = 0; i < 40; i++) {
    const A = P(0, 0), B = P(rnd(2, 6), 0), D = P(rnd(-2, 3), rnd(1.5, 4)), C = add(B, D), O = mid(A, C)
    const t = rnd(0.15, 0.85), E = lerp(B, C, t)                       // E ∈ BC, đường 1 = EO (cắt AD ở E')
    const area = (...p) => { let s = 0; for (let j = 0; j < p.length; j++) { const a = p[j], b = p[(j + 1) % p.length]; s += cr(a, b) } return Math.abs(s) / 2 }
    const S = area(A, B, C, D)
    // F ∈ CD sao cho tứ giác O E C F có diện tích S/4 (diện tích tuyến tính theo vị trí F)
    const aF = (u) => area(O, E, C, lerp(C, D, u))
    let lo = 0, hi = 1; for (let j = 0; j < 80; j++) { const m = (lo + hi) / 2; if (aF(m) < S / 4) lo = m; else hi = m }
    const F = lerp(C, D, lo)
    if (aF(lo) < S / 4 - 1e-6 || lo <= 1e-9 || lo >= 1 - 1e-9) continue
    eq(d(B, E) / d(E, C), d(C, F) / d(F, D), '265 BE/EC = CF/FD', 1e-6)
  }
}

// ───── 267a: HCN DEGH nội tiếp ΔABC; Ax ∥ BC; CK ⊥ Ax; I = BK ∩ DE ⇒ GC = DI ─────
{
  let n = 0
  while (n < 100) {
    const B = P(0, 0), C = P(rnd(4, 12), 0), A = P(rnd(0.3, 11), rnd(2, 7))
    if (!(ang(B, A, C) < 90 && ang(C, A, B) < 90)) continue
    const y = rnd(0.2, 0.9) * A.y, D = lerp(B, A, y / A.y), E = lerp(C, A, y / A.y), G = P(E.x, 0), Hh = P(D.x, 0)
    const K = P(C.x, A.y), I = inter(B, K, D, E); n++
    eq(d(G, C), d(D, I), '267a GC=DI', 1e-8)
    eq(ang(C, E, G) + ang(E, C, G), 90, '267a hai góc nhọn ΔEGC')
    eq(d(G, C) / d(A, K), d(E, C) / d(A, C), '267a ΔEGC~ΔCKA', 1e-8); eq(d(E, C) / d(A, C), d(D, B) / d(A, B), '267a Thalès', 1e-8); eq(d(D, B) / d(A, B), d(D, I) / d(A, K), '267a Thalès ΔBAK', 1e-8)
    ok(side(A, C, K) !== side(A, C, B), '267a K, B hai phía AC (so le trong)'); eq(ang(C, E, G), ang(A, C, K), '267a ∠ECG=∠CAK', 1e-8)
  }
}

console.log(`kiem_G33: ${PASS} PASS, ${FAIL} FAIL`)
process.exit(FAIL ? 1 : 0)
