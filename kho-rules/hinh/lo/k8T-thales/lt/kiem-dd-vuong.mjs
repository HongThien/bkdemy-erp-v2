// kiem-dd-vuong.mjs — máy kiểm MỌI khẳng định trong lý thuyết + ví dụ bài HH00163 (lt/lt-dd-vuong.md, lt/vd-dd-vuong.md):
// toạ độ ngẫu nhiên nhiều bộ cho phần tổng quát, dựng lại từng ví dụ bằng toạ độ cho phần số.
//   node kho-rules/hinh/lo/k8T-thales/lt/kiem-dd-vuong.mjs
let ok = 0, fail = 0
const chk = (nhan, cond) => { if (cond) ok++; else { fail++; console.log('FAIL', nhan) } }
const near = (a, b, e = 1e-7) => Math.abs(a - b) < e * Math.max(1, Math.abs(a), Math.abs(b))
const eq = (nhan, a, b) => chk(nhan, near(a, b))
const P = (x, y) => ({ x, y })
const sub = (a, b) => P(a.x - b.x, a.y - b.y), add = (a, b) => P(a.x + b.x, a.y + b.y), mul = (v, k) => P(v.x * k, v.y * k)
const lerp = (a, b, t) => P(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t)
const dot = (u, v) => u.x * v.x + u.y * v.y, cr = (u, v) => u.x * v.y - u.y * v.x
const d = (a, b) => Math.hypot(a.x - b.x, a.y - b.y)
const goc = (v, p, q) => { const u = sub(p, v), w = sub(q, v); return Math.acos(Math.max(-1, Math.min(1, dot(u, w) / Math.hypot(u.x, u.y) / Math.hypot(w.x, w.y)))) }
const foot = (p, a, b) => { const u = sub(b, a); return lerp(a, b, dot(sub(p, a), u) / dot(u, u)) }
const inter = (a, b, c, e) => { const r = sub(b, a), s = sub(e, c); return lerp(a, b, cr(sub(c, a), s) / cr(r, s)) }
const giua = (x, a, b) => near(d(a, x) + d(x, b), d(a, b), 1e-9)        // x nằm trên đoạn ab
const vgoc = (a, v, b) => near(dot(sub(a, v), sub(b, v)), 0, 1e-9)        // góc avb vuông
const R = (lo, hi) => lo + Math.random() * (hi - lo)
const rot = (v, t) => P(v.x * Math.cos(t) - v.y * Math.sin(t), v.x * Math.sin(t) + v.y * Math.cos(t))
// hai tam giác XYZ, UVW đồng dạng theo thứ tự đỉnh: ba tỉ số cạnh bằng nhau và ba cặp góc bằng nhau
const dongDang = (X, Y, Z, U, V, W) => {
  const k = d(X, Y) / d(U, V)
  return near(d(Y, Z) / d(V, W), k) && near(d(X, Z) / d(U, W), k) && near(goc(X, Y, Z), goc(U, V, W)) && near(goc(Y, X, Z), goc(V, U, W)) && near(goc(Z, X, Y), goc(W, U, V))
}
// tam giác vuông tại A với hai cạnh góc vuông c = AB, b = AC, xoay ngẫu nhiên
const vuong = (c, b) => { const t = R(0, 6.28), A = P(R(-3, 3), R(-3, 3)); return { A, B: add(A, rot(P(0, c), t)), C: add(A, rot(P(b, 0), t)) } }

for (let lan = 0; lan < 400; lan++) {
  const c = R(1, 9), b = R(1, 9)
  if (Math.abs(b - c) < 0.05) continue
  const { A, B, C } = vuong(c, b)
  // Pythagore + đảo
  eq('Pythagore', d(B, C) ** 2, d(A, B) ** 2 + d(A, C) ** 2)
  { const X = P(0, 0), Y = P(R(1, 9), 0), Z = P(R(-5, 5), R(1, 9)); const vuongX = vgoc(Y, X, Z); chk('Pythagore đảo: BC²=AB²+AC² ⇔ vuông', near(d(Y, Z) ** 2, d(X, Y) ** 2 + d(X, Z) ** 2, 1e-9) === vuongX) }
  // ba trường hợp: dựng A′B′C′ vuông tại A′ theo từng giả thiết rồi kiểm đồng dạng với ABC
  const k = R(0.2, 3)
  { const A1 = P(0, 0), B1 = P(0, R(1, 9)), gB = goc(B, A, C)                       // TH1: dựng C′ trên tia A′x sao cho góc A′B′C′ = góc ABC
    let C1 = inter(B1, add(B1, rot(sub(A1, B1), gB)), A1, P(1, 0)); if (C1.x < 0) C1 = inter(B1, add(B1, rot(sub(A1, B1), -gB)), A1, P(1, 0))
    eq('TH1 góc B′ = góc B', goc(B1, A1, C1), gB); chk('TH1 vuông tại A′', vgoc(B1, A1, C1)); chk('TH1 đồng dạng', dongDang(A1, B1, C1, A, B, C)) }
  { const t = vuong(k * c, k * b); eq('TH2 hai cạnh góc vuông tỉ lệ', d(t.A, t.B) / c, d(t.A, t.C) / b); chk('TH2 đồng dạng', dongDang(t.A, t.B, t.C, A, B, C)) }
  { const a = d(B, C), a1 = k * a, c1 = k * c, b1 = Math.sqrt(a1 * a1 - c1 * c1), t = vuong(c1, b1)              // TH3: cạnh huyền & cạnh góc vuông tỉ lệ
    eq('TH3 giả thiết', d(t.B, t.C) / a, d(t.A, t.B) / c)
    eq('TH3 chứng minh: A′C′² = k²(BC²−AB²)', d(t.A, t.C) ** 2, k * k * (a * a - c * c)); eq('TH3 A′C′ = k·AC', d(t.A, t.C), k * b)
    chk('TH3 đồng dạng', dongDang(t.A, t.B, t.C, A, B, C)) }
  // CY: SSA không đủ với tam giác thường — B = (0,0), góc B = β, BA = 10, AC = s có hai vị trí C
  { const beta = R(0.3, 1.0), Bq = P(0, 0), Aq = P(10 * Math.cos(beta), 10 * Math.sin(beta)), h = 10 * Math.sin(beta), s = R(h + 0.5, 9.5)
    const x0 = 10 * Math.cos(beta), dx = Math.sqrt(s * s - h * h), C1 = P(x0 - dx, 0), C2 = P(x0 + dx, 0)
    if (C1.x > 0.1) chk('CY: hai cặp cạnh tỉ lệ + góc không xen giữa chưa đủ', near(d(Aq, C1), d(Aq, C2)) && !near(d(Bq, C1), d(Bq, C2)) && !dongDang(Aq, Bq, C1, Aq, Bq, C2)) }
  // đường cao AH
  const H = foot(A, B, C)
  chk('H nằm giữa B và C', giua(H, B, C))
  chk('△HBA ∽ △ABC', dongDang(H, B, A, A, B, C)); chk('△HAC ∽ △ABC', dongDang(H, A, C, A, B, C)); chk('△HBA ∽ △HAC', dongDang(H, B, A, H, A, C))
  eq('góc HBA = góc HAC', goc(B, H, A), goc(A, H, C)); eq('cùng phụ góc HAB', goc(B, H, A) + goc(A, B, H), Math.PI / 2); eq('HAC + HAB = 90°', goc(A, H, C) + goc(A, B, H), Math.PI / 2)
  chk('CY: △HAB ∽ △ABC SAI (không vuông cân)', !dongDang(H, A, B, A, B, C))
  const AB = d(A, B), AC = d(A, C), BC = d(B, C), AH = d(A, H), BH = d(B, H), CH = d(C, H)
  eq('HB/AB = BA/BC', BH / AB, AB / BC); eq('HC/AC = AC/BC', CH / AC, AC / BC); eq('HB/HA = HA/HC', BH / AH, AH / CH); eq('HA/AC = BA/BC', AH / AC, AB / BC)
  eq('AB² = BH·BC', AB ** 2, BH * BC); eq('AC² = CH·BC', AC ** 2, CH * BC); eq('AH² = BH·HC', AH ** 2, BH * CH); eq('AB·AC = AH·BC', AB * AC, AH * BC)
  eq('AH²·BC² = AB²·AC²', AH ** 2 * BC ** 2, AB ** 2 * AC ** 2); eq('1/AH² = 1/AB² + 1/AC²', 1 / AH ** 2, 1 / AB ** 2 + 1 / AC ** 2)
  eq('hệ quả AB²+AC² = BC(BH+CH)', AB ** 2 + AC ** 2, BC * (BH + CH)); eq('hệ quả AB²/AC² = BH/CH', AB ** 2 / AC ** 2, BH / CH)
  chk('CY: 1/AH = 1/AB + 1/AC là SAI', !near(1 / AH, 1 / AB + 1 / AC, 1e-4))
  // PP: MN·PQ = RS·UV ⇔ MN/RS = UV/PQ
  { const mn = R(1, 9), pq = R(1, 9), rs = R(1, 9), uv = mn * pq / rs; eq('PP đổi tích thành tỉ lệ thức', mn / rs, uv / pq) }
  // VD6: D, E hình chiếu của H trên AB, AC
  { const D = foot(H, A, B), E = foot(H, A, C)
    chk('VD6 D thuộc đoạn AB, E thuộc đoạn AC', giua(D, A, B) && giua(E, A, C))
    eq('VD6 AH² = AD·AB', AH ** 2, d(A, D) * AB); eq('VD6 AH² = AE·AC', AH ** 2, d(A, E) * AC); eq('VD6 AD·AB = AE·AC', d(A, D) * AB, d(A, E) * AC)
    eq('VD6 BH² = BD·BA', BH ** 2, d(B, D) * AB); eq('VD6 CH² = CE·CA', CH ** 2, d(C, E) * AC)
    eq('VD6 BD/CE = BH²/CH²·AC/AB', d(B, D) / d(C, E), BH ** 2 / CH ** 2 * AC / AB); eq('VD6 BD/CE = AB³/AC³', d(B, D) / d(C, E), AB ** 3 / AC ** 3) }
}
// hình hai đường cao + VD5: tam giác nhọn ngẫu nhiên
for (let lan = 0; lan < 400; lan++) {
  const A = P(R(-9, 9), R(-9, 9)), B = P(R(-9, 9), R(-9, 9)), C = P(R(-9, 9), R(-9, 9))
  if ([goc(A, B, C), goc(B, A, C), goc(C, A, B)].some((g) => g > Math.PI / 2 - 0.05 || g < 0.1)) continue
  const E = foot(B, A, C), F = foot(C, A, B), D = foot(A, B, C), H = inter(B, E, C, F)
  chk('E, F, D thuộc các cạnh', giua(E, A, C) && giua(F, A, B) && giua(D, B, C)); chk('H thuộc AD (ba đường cao đồng quy)', near(cr(sub(D, A), sub(H, A)), 0, 1e-9))
  chk('△ABE ∽ △ACF', dongDang(A, B, E, A, C, F)); eq('AE/AF = AB/AC', d(A, E) / d(A, F), d(A, B) / d(A, C)); eq('AE·AC = AF·AB', d(A, E) * d(A, C), d(A, F) * d(A, B))
  chk('△AEF ∽ △ABC', dongDang(A, E, F, A, B, C)); eq('góc AEF = góc ABC', goc(E, A, F), goc(B, A, C)); eq('góc AFE = góc ACB', goc(F, A, E), goc(C, A, B))
  chk('△HFB ∽ △HEC', dongDang(H, F, B, H, E, C)); eq('góc FHB = góc EHC', goc(H, F, B), goc(H, E, C)); eq('HB·HE = HC·HF', d(H, B) * d(H, E), d(H, C) * d(H, F))
  chk('△CBE ∽ △CAD', dongDang(C, B, E, C, A, D)); eq('CE/CB = CD/CA', d(C, E) / d(C, B), d(C, D) / d(C, A)); chk('△CED ∽ △CBA', dongDang(C, E, D, C, B, A))
  eq('góc CED = góc CBA', goc(E, C, D), goc(B, C, A)); eq('góc AEF = góc CED', goc(E, A, F), goc(E, C, D))
  eq('AEF + FEB = 90°', goc(E, A, F) + goc(E, F, B), Math.PI / 2); eq('CED + DEB = 90°', goc(E, C, D) + goc(E, D, B), Math.PI / 2)
  eq('VD5 EB phân giác góc DEF', goc(E, F, B), goc(E, D, B)); eq('VD5 tia EB nằm giữa EF, ED', goc(E, F, B) + goc(E, B, D), goc(E, F, D))
}
// ── số trong các ví dụ (dựng lại bằng toạ độ) ──
{ const A = P(0, 0), B = P(0, 20), C = P(15, 0), H = foot(A, B, C)                                       // VD1: AB = 20, BC = 25
  eq('VD1 BC = 25', d(B, C), 25); eq('VD1 BH = 400/25 = 16', d(B, H), 16); eq('VD1 400/25', 400 / 25, 16); eq('VD1 CH = 9', d(C, H), 9)
  eq('VD1 AH = 12', d(A, H), 12); eq('VD1 16·9 = 144', 16 * 9, 144); eq('VD1 AC = 15', d(A, C), 15); eq('VD1 9·25 = 225', 9 * 25, 225) }
{ const A = P(0, 0), B = P(0, 10), C = P(24, 0), M = P(0, 0), N = P(0, 15), Pp = P(36, 0)            // VD2
  eq('VD2 BC = 26', d(B, C), 26); eq('VD2 NP = 39', d(N, Pp), 39); eq('VD2 39/26 = 15/10 = 3/2', 39 / 26, 15 / 10); eq('VD2 3/2', 15 / 10, 1.5)
  eq('VD2 26²−10² = 576', 26 ** 2 - 10 ** 2, 576); eq('VD2 AC = 24', Math.sqrt(576), 24); eq('VD2 MP = 36', 1.5 * 24, 36)
  chk('VD2 △MNP ∽ △ABC', dongDang(M, N, Pp, A, B, C)); eq('VD2 góc MPN = góc ACB', goc(Pp, M, N), goc(C, A, B)) }
{ const D = P(0, 0), A = P(0, 6), B = P(4, 6), C = P(9, 0), I = inter(A, C, B, D)                    // VD3
  eq('VD3 AB/DA = AD/DC = 2/3', 4 / 6, 6 / 9); chk('VD3 △BAD ∽ △ADC', dongDang(B, A, D, A, D, C)); eq('VD3 góc ABD = góc DAC', goc(B, A, D), goc(A, D, C))
  eq('VD3 tia AC nằm giữa AB, AD', goc(A, B, C) + goc(A, C, D), Math.PI / 2); chk('VD3 I trên hai đường chéo', giua(I, A, C) && giua(I, B, D))
  chk('VD3 AC ⊥ BD', vgoc(A, I, B)); eq('VD3 góc AIB = 90°', goc(I, A, B), Math.PI / 2) }
{ const O = P(0, 0), A = P(-15, 0), C = P(15, 0), B = P(0, 8), D = P(0, -8), K = foot(O, A, B), M = foot(D, A, B)   // VD4
  eq('VD4 1/225 + 1/64 = 289/14400', 1 / 225 + 1 / 64, 289 / 14400); eq('VD4 OK = 120/17', d(O, K), 120 / 17); eq('VD4 √(14400/289) = 120/17', Math.sqrt(14400 / 289), 120 / 17)
  eq('VD4 cạnh hình thoi', d(A, B), d(B, C)); eq('VD4 AD = AB', d(A, D), d(A, B)); chk('VD4 M, K thuộc đoạn AB, K giữa M và B', giua(M, A, B) && giua(K, M, B))
  eq('VD4 K trung điểm BM', d(B, K), d(K, M)); eq('VD4 DM = 240/17', d(D, M), 240 / 17); eq('VD4 DM = 2·OK', d(D, M), 2 * d(O, K)) }
console.log(`kiem-dd-vuong: ${ok} phép kiểm đạt, ${fail} FAIL`)
process.exitCode = fail ? 1 : 0
