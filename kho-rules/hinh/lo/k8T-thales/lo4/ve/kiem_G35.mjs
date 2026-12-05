// kiem_G35.mjs — máy kiểm toạ độ cho VHB2 §18 BT274–279 + §19 VD43, BT280, BT281 (trạm G35).
//   node kiem_G35.mjs   → in PASS/FAIL từng bài, phải 0 FAIL
let PASS = 0, FAIL = 0
const ok = (c, m) => { if (c) PASS++; else { FAIL++; console.log('  FAIL:', m) } }
const eq = (a, b, m, e = 1e-7) => ok(Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b)), `${m}: ${a} vs ${b}`)
const bai = (t, f) => { const f0 = FAIL; f(); console.log(`${FAIL === f0 ? 'PASS' : 'FAIL'}  ${t}`) }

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
const foot = (p, a, b) => { const v = sub(b, a); return lerp(a, b, dot(sub(p, a), v) / dot(v, v)) }
const par = (a, b, c, e) => Math.abs(cr(sub(b, a), sub(e, c))) < 1e-9 * len(sub(b, a)) * len(sub(e, c))
const perp = (a, b, c, e) => Math.abs(dot(sub(b, a), sub(e, c))) < 1e-9 * len(sub(b, a)) * len(sub(e, c))
const coll = (a, b, c) => Math.abs(cr(sub(b, a), sub(c, a))) < 1e-9 * Math.max(1, d(a, b) * d(a, c))
const between = (a, x, b) => coll(a, x, b) && dot(sub(a, x), sub(b, x)) < 0
const ang = (v, p, q) => Math.acos(dot(sub(p, v), sub(q, v)) / (d(v, p) * d(v, q))) * 180 / Math.PI
const area = (...pts) => Math.abs(pts.reduce((s, p, i) => s + cr(p, pts[(i + 1) % pts.length]), 0)) / 2
const rot = (v, deg) => { const t = deg * Math.PI / 180; return P(v.x * Math.cos(t) - v.y * Math.sin(t), v.x * Math.sin(t) + v.y * Math.cos(t)) }
const lcg = (s) => () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296
const bis = (v, p, q) => { const u = mul(sub(p, v), 1 / d(v, p)), w = mul(sub(q, v), 1 / d(v, q)); return add(v, add(u, w)) } // điểm trên phân giác

// ───────── 274: hình vuông cạnh s, E, F trung điểm AD, DC; I = AF∩BE, H = AF∩BD; S(EIHD) = 7/15 khi s = 2 ─────────
bai('VHB2-274', () => {
  for (const s of [2, 1, 3.7, 5]) {
    const D = P(0, 0), C = P(s, 0), B = P(s, s), A = P(0, s)
    const E = mid(A, D), F = mid(D, C)
    const I = inter(A, F, B, E), H = inter(A, F, B, D)
    ok(perp(A, F, B, E), '274 AF⊥BE')
    ok(d(A, E) === d(D, F), '274 AE=DF')
    const k = s / 2
    // ΔAIE ∽ ΔADF (g.g) tỉ số AE/AF
    eq(area(A, I, E) / area(A, D, F), (d(A, E) / d(A, F)) ** 2, '274 S_AIE/S_ADF = (AE/AF)²')
    eq(d(A, E) / d(A, F) , 1 / Math.sqrt(5), '274 AE/AF=1/√5')
    eq(area(A, I, E), area(A, D, F) / 5, '274 S_AIE = S_ADF/5')
    // ΔDHF ∽ ΔBHA tỉ số 1/2
    eq(d(D, F) / d(B, A), 0.5, '274 DF/AB=1/2'); eq(d(H, F) / d(H, A), 0.5, '274 HF/HA=1/2'); eq(d(H, D) / d(H, B), 0.5, '274 HD/HB=1/2')
    const K = P(H.x, 0), L = P(H.x, s)
    ok(Math.abs(K.y - D.y) < 1e-12 && Math.abs(L.y - A.y) < 1e-12, '274 K∈DC, L∈AB')
    eq(d(H, K), s / 3, '274 HK=s/3 (=2/3 khi s=2)')
    eq(d(H, K) + d(H, L), s, '274 HK+HL=AD')
    eq(d(H, K) / d(H, L), 0.5, '274 HK/HL=1/2')
    eq(area(D, H, F), 0.5 * d(D, F) * d(H, K), '274 S_DHF=½·DF·HK')
    // thứ tự A, I, H, F
    ok(between(A, I, H) && between(I, H, F), '274 thứ tự A,I,H,F')
    eq(d(A, I) / d(A, F), 2 / 5, '274 AI/AF=2/5'); eq(d(A, H) / d(A, F), 2 / 3, '274 AH/AF=2/3')
    // diện tích tứ giác EIHD (shoelace) = 7/60 s²
    eq(area(E, I, H, D), 7 / 60 * s * s, '274 S(EIHD)=7s²/60')
    eq(area(E, I, H, D), area(A, D, F) - area(A, I, E) - area(D, H, F), '274 S = S_ADF − S_AIE − S_DHF')
    if (s === 2) { eq(area(E, I, H, D), 7 / 15, '274 đáp số 7/15'); eq(area(A, D, F), 1, '274 S_ADF=1'); eq(area(D, H, F), 1 / 3, '274 S_DHF=1/3') }
  }
})

// ───────── 275: x(k²−1)=18, k, x ∈ N ─────────
bai('VHB2-275', () => {
  const nghiem = []
  for (let k = 1; k <= 2000; k++) for (let x = 1; x <= 2000; x++) if (x * (k * k - 1) === 18) nghiem.push([k, x])
  ok(nghiem.length === 1 && nghiem[0][0] === 2 && nghiem[0][1] === 6, '275 nghiệm duy nhất k=2,x=6: ' + JSON.stringify(nghiem))
  const uoc = [1, 2, 3, 6, 9, 18]; const k2 = uoc.map((u) => u + 1)
  ok(k2.join() === '2,3,4,7,10,19' && k2.filter((v) => Number.isInteger(Math.sqrt(v))).join() === '4', '275 chỉ k²=4')
  // tồn tại tam giác cạnh 3 diện tích 6 (3-4-5); lớn gấp đôi: diện tích 24, hiệu 18
  const A = P(0, 0), B = P(3, 0), C = P(0, 4)
  eq(area(A, B, C), 6, '275 S nhỏ=6'); const k = 2
  eq(area(mul(A, k), mul(B, k), mul(C, k)), 24, '275 S lớn=24'); eq(24 - 6, 18, '275 hiệu 18')
  // tam giác vẽ trong hình (không vuông): đáy 3, cao 4
  const A2 = P(0, 0), B2 = P(3, 0), C2 = P(1, 4); eq(area(A2, B2, C2), 6, '275 tam giác hình S=6'); eq(d(A2, B2), 3, '275 cạnh 3')
})

// ───────── 276: B=60°, C=20°, BC=a; D trung điểm AC; E∈CB, CE=CD; S_ECD+S_ABD = a²√3/16 (a=4 ⇒ √3) ─────────
bai('VHB2-276', () => {
  for (const a of [4, 1, 2.5, 7]) {
    const B = P(0, 0), C = P(a, 0)
    // A: góc B=60°, góc C=20° ⇒ A = B + c·(cos60, sin60), c = AB = a·sin20/sin100
    const c = a * Math.sin(20 * Math.PI / 180) / Math.sin(100 * Math.PI / 180)
    const A = P(c * Math.cos(Math.PI / 3), c * Math.sin(Math.PI / 3))
    eq(ang(B, A, C), 60, '276 B=60'); eq(ang(C, A, B), 20, '276 C=20'); eq(ang(A, B, C), 100, '276 A=100')
    const D = mid(A, C), E = lerp(C, B, d(C, D) / a)
    ok(between(B, E, C), '276 E trong cạnh CB'); eq(d(C, E), d(C, D), '276 CE=CD')
    const tong = area(E, C, D) + area(A, B, D)
    eq(tong, a * a * Math.sqrt(3) / 16, '276 tổng = a²√3/16')
    if (a === 4) eq(tong, Math.sqrt(3), '276 đáp số √3')
    // dựng: F đều BCF cùng phía A; A ∈ BF; AB<BF/2; G∈BF, FG=AB
    const F = P(a / 2, a * Math.sqrt(3) / 2)
    ok(coll(B, A, F) && between(B, A, F), '276 A∈đoạn BF')
    const Pm = mid(B, F); eq(ang(C, B, Pm), 30, '276 ∠BCP=30°'); ok(ang(C, B, A) < 30, '276 ∠BCA<30° ⇒ A giữa B và P'); ok(between(B, A, Pm), '276 A giữa B, trung điểm BF')
    ok(d(A, B) < d(A, F), '276 AB<AF')
    const G = lerp(F, B, d(A, B) / d(F, B))
    ok(between(A, G, F) && between(B, A, G), '276 thứ tự B,A,G,F')
    eq(d(F, G), d(A, B), '276 FG=AB'); eq(d(C, G), d(C, A), '276 CG=CA (ΔABC=ΔGFC)')
    eq(ang(F, G, C), 60, '276 ∠GFC=60'); eq(ang(C, F, G), 20, '276 ∠GCF=20'); eq(ang(C, A, G), 20, '276 ∠ACG=20')
    // ΔCED ∽ ΔCAG (c.g.c) tỉ số 1/2
    eq(d(C, E) / d(C, A), 0.5, '276 CE/CA=1/2'); eq(d(C, D) / d(C, G), 0.5, '276 CD/CG=1/2'); eq(ang(C, E, D), 20, '276 ∠ECD=20')
    eq(area(C, E, D), area(C, A, G) / 4, '276 S_CED=S_CAG/4')
    eq(area(A, B, D), area(A, B, C) / 2, '276 S_ABD=S_ABC/2'); eq(area(A, B, C), area(G, F, C), '276 S_ABC=S_GFC')
    eq(area(A, B, C) + area(A, C, G) + area(G, F, C), area(B, C, F), '276 ghép ΔBCF')
    eq(area(B, C, F), a * a * Math.sqrt(3) / 4, '276 S_BCF=a²√3/4')
    eq(tong, area(B, C, F) / 4, '276 tổng = S_BCF/4')
  }
})

// ───────── 277: cân tại A, AH:HE=7:1 ⇒ AI:IE=3:1 ─────────
bai('VHB2-277', () => {
  const R = lcg(77)
  for (let t = 0; t < 60; t++) {
    const b = 0.5 + 4 * R(), h = Math.sqrt(8) * b
    const E = P(0, 0), A = P(0, h), B = P(-b, 0), C = P(b, 0)
    // trực tâm
    const H = inter(B, foot(B, A, C), A, E)
    eq(d(A, H) / d(H, E), 7, '277 AH:HE=7:1'); eq(d(A, E) / d(H, E), 8, '277 AE=8HE')
    const K = foot(B, A, C); ok(coll(B, H, K), '277 K ∈ BH')
    // tâm nội tiếp I
    const a = d(B, C), bb = d(A, C), c = d(A, B)
    const I = P((a * A.x + bb * B.x + c * C.x) / (a + bb + c), (a * A.y + bb * B.y + c * C.y) / (a + bb + c))
    ok(between(A, I, E), '277 I ∈ AE')
    eq(d(A, I) / d(I, E), 3, '277 AI:IE=3')
    // ΔAEB ∽ ΔBEH: ∠EAB=∠EBH; BE²=AE·HE
    eq(ang(A, E, B), ang(B, E, H), '277 ∠AEB=∠BEH=90')
    eq(ang(A, B, E), 90 - ang(B, A, E), '277 phụ')
    eq(ang(E, A, B), ang(E, B, H), '277 ∠EAB=∠EBH')
    eq(d(B, E) ** 2, d(A, E) * d(H, E), '277 BE²=AE·HE'); eq(d(A, B) / d(B, E), 3, '277 AB/BE=3')
    // BI là phân giác ∠ABE
    eq(d(A, I) / d(I, E), d(A, B) / d(B, E), '277 AI/IE=AB/BE')
  }
})

// ───────── 278: AI=IK=KB, BD=DE=EC, AF=FG=GC; M=AD∩BF, N=BG∩CK, P=AE∩CI ─────────
bai('VHB2-278', () => {
  const R = lcg(278)
  for (let t = 0; t < 80; t++) {
    const A = P(R() * 6, 5 + R() * 4), B = P(-2 - R() * 3, R() * 2), C = P(6 + R() * 3, R() * 2)
    if (area(A, B, C) < 5) continue
    const I = lerp(A, B, 1 / 3), K = lerp(A, B, 2 / 3), D = lerp(B, C, 1 / 3), E = lerp(B, C, 2 / 3), F = lerp(A, C, 1 / 3), G = lerp(A, C, 2 / 3)
    const M = inter(A, D, B, F), N = inter(B, G, C, K), Pp = inter(A, E, C, I)
    // n1..n3
    ok(par(K, G, B, C), '278 KG∥BC'); eq(d(K, G), 2 / 3 * d(B, C), '278 KG=2/3BC')
    ok(par(E, I, C, A), '278 EI∥CA'); eq(d(E, I), 2 / 3 * d(C, A), '278 EI=2/3CA')
    ok(par(D, F, A, B), '278 DF∥AB'); eq(d(D, F), 2 / 3 * d(A, B), '278 DF=2/3AB')
    // n4: N
    eq(d(N, K) / d(N, C), 2 / 3, '278 NK/NC=2/3'); eq(d(C, N), 3 / 5 * d(C, K), '278 CN=3/5CK')
    eq(d(N, G) / d(N, B), 2 / 3, '278 NG/NB=2/3'); eq(d(B, N), 3 / 5 * d(B, G), '278 BN=3/5BG')
    // n5: P
    eq(d(Pp, I) / d(Pp, C), 2 / 3, '278 PI/PC=2/3'); eq(d(C, Pp), 3 / 5 * d(C, I), '278 CP=3/5CI')
    eq(d(Pp, E) / d(Pp, A), 2 / 3, '278 PE/PA=2/3'); eq(d(A, Pp), 3 / 5 * d(A, E), '278 AP=3/5AE')
    // n6: M
    eq(d(M, D) / d(M, A), 2 / 3, '278 MD/MA=2/3'); eq(d(A, M), 3 / 5 * d(A, D), '278 AM=3/5AD')
    eq(d(M, F) / d(M, B), 2 / 3, '278 MF/MB=2/3'); eq(d(B, M), 3 / 5 * d(B, F), '278 BM=3/5BF')
    // n7..n9
    ok(par(N, Pp, A, B), '278 NP∥AB'); eq(d(N, Pp), d(A, B) / 5, '278 NP=AB/5'); ok(par(N, Pp, I, K), '278 NP∥IK')
    ok(par(Pp, M, B, C), '278 PM∥BC'); eq(d(Pp, M), d(B, C) / 5, '278 PM=BC/5'); ok(par(Pp, M, D, E), '278 PM∥DE')
    ok(par(M, N, A, C), '278 MN∥AC'); eq(d(M, N), d(A, C) / 5, '278 MN=AC/5'); ok(par(M, N, F, G), '278 MN∥FG')
    eq(area(M, N, Pp), area(A, B, C) / 25, '278 S_MNP=S_ABC/25')
    eq(d(I, K), d(A, B) / 3, '278 IK=AB/3'); eq(d(D, E), d(B, C) / 3, '278 DE=BC/3'); eq(d(F, G), d(A, C) / 3, '278 FG=AC/3')
  }
})

// ───────── 279: tam giác vuông tại A (đề in "vuông cân" ⇒ mâu thuẫn); AD=15, HF=20 ⇒ AB=30, AC=60√2, S=900√2 ─────────
const dung279 = (b, c) => {
  // A góc dưới trái, AB thẳng đứng (B trên), AC nằm ngang; y hướng lên
  const A = P(0, 0), B = P(0, b), C = P(c, 0)
  const BC = d(B, C), e = c * b / (b + BC)
  const E = P(e, 0)                                     // chân phân giác BE
  // đường ⟂ BE tại E: hướng (b, e)  (BE = (e, -b))
  const dir = P(b, e)
  const D = add(E, mul(dir, -e / b))                    // cắt AB (x=0)
  const H = foot(A, B, C), Fz = foot(E, B, C)
  const G = inter(E, add(E, dir), B, C)
  return { A, B, C, E, D, H, F: Fz, G, BC }
}
bai('VHB2-279', () => {
  const b = 30, c = 60 * Math.SQRT2
  const { A, B, C, E, D, H, F, G, BC } = dung279(b, c)
  eq(BC, 90, '279 BC=90'); ok(Math.abs(D.x) < 1e-9 && D.y < 0, '279 D trên tia đối của tia AB')
  ok(perp(B, E, D, G), '279 DG⊥BE'); ok(coll(D, E, G), '279 D,E,G thẳng hàng'); ok(between(B, G, C), '279 G∈cạnh BC')
  ok(perp(E, F, B, C), '279 EF⊥BC'); ok(perp(A, H, B, C), '279 AH⊥BC')
  eq(d(A, D), 15, '279 AD=15'); eq(d(H, F), 20, '279 HF=20')
  // ΔBDG cân tại B, E trung điểm DG
  eq(d(B, D), d(B, G), '279 BD=BG'); eq(d(D, E), d(E, G), '279 ED=EG')
  // N: EN∥BC, N ∈ AB, N trung điểm BD, NE=ND
  const dB = P(C.x - B.x, C.y - B.y)
  const N = inter(E, add(E, dB), A, B)
  ok(between(A, N, B), '279 N ∈ đoạn AB'); ok(between(D, A, N) && between(D, N, B), '279 D,A,N,B theo thứ tự')
  eq(d(N, D), d(N, B), '279 N trung điểm DB'); eq(d(N, E), d(N, D), '279 NE=ND'); eq(d(A, N), 7.5, '279 AN=7,5'); eq(d(N, E), 22.5, '279 NE=22,5')
  const M = inter(A, H, N, E)
  ok(perp(A, M, N, E), '279 AM⊥NE'); ok(between(N, M, E), '279 M∈đoạn NE'); eq(d(M, E), 20, '279 EM=20=HF')
  // hình bình hành MEFH
  ok(par(M, E, H, F) && par(M, H, E, F), '279 MEFH hình bình hành')
  eq(d(A, N) ** 2, d(N, M) * d(N, E), '279 AN²=NM·NE'); eq(d(N, M), d(N, E) - 20, '279 NM=NE−EM'); eq(d(A, E) ** 2, d(E, M) * d(E, N), '279 AE²=EM·EN')
  eq(d(A, E), 15 * Math.SQRT2, '279 AE=15√2'); eq(d(A, B), 2 * 7.5 + 15, '279 AB=2x+15=30'); eq(d(A, C) / d(A, E), d(A, B) / d(A, N), '279 AC/AE=AB/AN=4')
  eq(d(A, B) / d(A, N), 4, '279 tỉ số 4'); eq(d(A, C), 60 * Math.SQRT2, '279 AC=60√2')
  eq(area(A, B, C), 900 * Math.SQRT2, '279 S=900√2'); eq(900 * Math.SQRT2, 1272.792206, '279 ≈1272,79', 1e-6)
  // duy nhất: quét lưới (AB, AC) tìm mọi cặp thoả AD=15, HF=20
  let best = []
  for (let bb = 1; bb <= 120; bb += 0.25) for (let cc = 1; cc <= 300; cc += 0.25) {
    const q = dung279(bb, cc); const err = Math.abs(d(q.A, q.D) - 15) + Math.abs(d(q.H, q.F) - 20)
    if (err < 0.25) best.push([bb, cc, err])
  }
  const gan = best.filter((x) => Math.abs(x[0] - 30) < 2 && Math.abs(x[1] - 84.85) < 4)
  ok(best.length > 0 && gan.length === best.length, `279 mọi nghiệm xấp xỉ nằm quanh (30; 84,85): ${best.length} ô, ${gan.length} ô gần`)
  // vuông cân ⇒ AD/HF = 2−√2 với mọi cỡ (mâu thuẫn 15/20 = 0,75)
  for (const s of [10, 30, 77]) { const q = dung279(s, s); eq(d(q.A, q.D) / d(q.H, q.F), 2 - Math.SQRT2, '279 cân ⇒ AD/HF=2−√2') }
  ok(Math.abs(15 / 20 - (2 - Math.SQRT2)) > 0.1, '279 15/20 ≠ 2−√2 ⇒ đề in "vuông cân" mâu thuẫn')
  // đáp số 2028 của sách (AB=65, AC=104): không thoả đề
  const q = dung279(65, 104); ok(Math.abs(d(q.A, q.D) - 15) > 1 || Math.abs(d(q.H, q.F) - 20) > 1, '279 bộ (65;104) của sách không thoả AD=15, HF=20')
})

// ───────── VD43: ngọn đèn ─────────
bai('VHB2-VD43', () => {
  const x = 3.84, a = 1.6
  // H=(0,0); A=(0,x). B=(-0.56,0), C=(0.84,0); D=B−0.4, E=C+0.6
  const H = P(0, 0), A = P(0, x), B = P(-0.56, 0), C = P(0.84, 0), D = P(B.x - 0.4, 0), E = P(C.x + 0.6, 0)
  const B1 = P(B.x, a), C1 = P(C.x, a)
  eq(d(B, C), 1.4, 'VD43 BC=1,4'); ok(coll(A, B1, D), 'VD43 A,B′,D thẳng hàng'); ok(coll(A, C1, E), 'VD43 A,C′,E thẳng hàng')
  eq(d(B, D), 0.4, 'VD43 BD'); eq(d(C, E), 0.6, 'VD43 CE'); ok(between(B, H, C), 'VD43 H giữa B,C')
  eq(d(B1, C1), 1.4, 'VD43 B′C′=BC'); eq(d(D, E), 2.4, 'VD43 DE=2,4')
  const I = P(0, a); ok(coll(B1, I, C1), 'VD43 I∈B′C′'); eq(d(I, H), a, 'VD43 IH=1,6')
  eq((x - a) / x, 7 / 12, 'VD43 AI/AH=7/12'); eq(d(B1, C1) / d(D, E), 7 / 12, 'VD43 B′C′/DE=7/12')
  eq(d(A, B1) / d(A, D), 7 / 12, 'VD43 k=7/12')
  // giải ngược từ dữ kiện: (x−1,6)/x=7/12 ⇒ x=3,84; và nếu H không giữa B,C thì ra giá trị khác (12,8) ⇒ cần "H giữa B,C"
  eq(19.2 / 5, 3.84, 'VD43 x=3,84'); eq(0.125 * 12.8 - 0.2, 1.4, 'VD43 trường hợp cùng phía cho 12,8 (loại bằng "H giữa B,C")')
})

// ───────── 280 ─────────
bai('VHB2-280', () => {
  const O = P(0, 0), k = 0.4, L = 200, BC = 0.05                       // mét
  // que thẳng đứng cách mắt 0,4 m: B=(0,4; -BC/2)... dựng theo đồng dạng: nhà cao h
  const h = 25
  const B = P(k, -BC / 2), C = P(k, BC / 2), Pp = P(L, -h / 2), Q = P(L, h / 2)
  ok(coll(O, B, Pp) && coll(O, C, Q), '280 O,B,P và O,C,Q thẳng hàng')
  ok(par(B, C, Pp, Q), '280 BC∥PQ'); eq(d(Pp, Q) / d(B, C), L / k, '280 PQ/BC = OL/OK = 500')
  eq(500 * 5, 2500, '280 2500 cm'); eq(2500 / 100, 25, '280 25 m'); eq(d(Pp, Q), 25, '280 PQ=25 m'); eq(200 / 0.4, 500, '280 tỉ số 500')
})

// ───────── 281 ─────────
bai('VHB2-281', () => {
  const DE = 0.8, AB = 0.9, BC = 0.2
  const AD = AB * DE / BC; eq(AD, 3.6, '281 AD=3,6'); eq(AD - AB, 2.7, '281 BD=2,7')
  const D = P(0, 0), E = P(DE, 0), A = P(0, AD), B = P(0, AD - AB), C = P(BC, AD - AB)
  ok(coll(A, C, E), '281 A,C,E thẳng hàng'); ok(par(B, C, D, E), '281 BC∥DE'); eq(d(A, B) / d(A, D), d(B, C) / d(D, E), '281 AB/AD=BC/DE')
  eq(d(B, D), 2.7, '281 BD=2,7 (toạ độ)')
})

console.log(`\nTỔNG: ${PASS} phép kiểm đạt, ${FAIL} FAIL`)
process.exit(FAIL ? 1 : 0)
