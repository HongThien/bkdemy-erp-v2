// kiem_G28.mjs — máy kiểm số cho NDT Hình III §6, bài 46–54 (trạm G28). node kiem_G28.mjs
// Mỗi bài: dựng toạ độ thoả đề (nhiều bộ số ngẫu nhiên), kiểm từng mệnh đề của lời giải (đồng dạng đúng THỨ TỰ đỉnh, hệ thức, góc, đáp số).
let PASS = 0, FAIL = 0
const ok = (c, m) => { if (c) PASS++; else { FAIL++; console.log('FAIL:', m) } }
const eq = (a, b, m, e = 1e-7) => ok(Math.abs(a - b) < e * Math.max(1, Math.abs(a), Math.abs(b)), `${m}: ${a} vs ${b}`)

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
const ang = (v, p, q) => Math.acos(Math.max(-1, Math.min(1, dot(sub(p, v), sub(q, v)) / (d(v, p) * d(v, q))))) * 180 / Math.PI   // ∠pvq (đỉnh v)
const coll = (a, b, c) => Math.abs(cr(sub(b, a), sub(c, a))) < 1e-8 * Math.max(1, d(a, b) * d(a, c))
const between = (a, x, b) => coll(a, x, b) && dot(sub(a, x), sub(b, x)) < 0
const lcg = (s) => () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296
const R = lcg(28)
const rr = (a, b) => a + (b - a) * R()
const rad = (g) => g * Math.PI / 180
const rot = (v, deg) => P(v.x * Math.cos(rad(deg)) - v.y * Math.sin(rad(deg)), v.x * Math.sin(rad(deg)) + v.y * Math.cos(rad(deg)))
const tamGiacNhon = () => { for (;;) { const A = P(rr(0.5, 4.5), rr(2.5, 5)), B = P(0, 0), C = P(rr(4, 6.5), 0); if (ang(A, B, C) < 85 && ang(B, A, C) < 85 && ang(C, A, B) < 85 && Math.abs(d(A, B) - d(A, C)) > 0.2) return [A, B, C] } }
const tamGiacBatKy = () => { for (;;) { const A = P(rr(-1, 6), rr(1.5, 5)), B = P(0, 0), C = P(rr(3, 6.5), 0); if (Math.abs(d(A, B) - d(A, C)) > 0.25) return [A, B, C] } }
// ∆X1Y1Z1 ∽ ∆X2Y2Z2 theo ĐÚNG thứ tự đỉnh: ba tỉ số cạnh tương ứng bằng nhau
const dongDang = (X1, Y1, Z1, X2, Y2, Z2) => { const a = d(X2, Y2) / d(X1, Y1), b = d(Y2, Z2) / d(Y1, Z1), c = d(X2, Z2) / d(X1, Z1); return Math.abs(a - b) < 1e-7 * a && Math.abs(a - c) < 1e-7 * a }
const tamGiacTheoGoc = (a, b, k) => { const B = P(0, 0), C = P(k, 0), AB = k * Math.sin(rad(180 - a - b)) / Math.sin(rad(a)); return [add(B, P(AB * Math.cos(rad(b)), AB * Math.sin(rad(b)))), B, C] }   // ∠A=a, ∠B=b
const ngoaiTiep = (A, B, C) => { const ux = B.x - A.x, uy = B.y - A.y, vx = C.x - A.x, vy = C.y - A.y, dd = 2 * (ux * vy - uy * vx)
  return P(A.x + (vy * (ux * ux + uy * uy) - uy * (vx * vx + vy * vy)) / dd, A.y + (ux * (vx * vx + vy * vy) - vx * (ux * ux + uy * uy)) / dd) }

// ───────── 46a ─────────
for (let i = 0; i < 60; i++) {
  const A_ = rr(50, 100), B_ = rr(20, 60), C_ = 180 - A_ - B_                      // ABC: ∠A=A_, ∠B=B_ ; DEF: ∠D=A_, ∠E=C_ (số liệu đề)
  const [A, B, C] = tamGiacTheoGoc(A_, B_, rr(3, 5)), [Dd, E, F] = tamGiacTheoGoc(A_, C_, rr(3, 5))
  eq(ang(A, B, C), A_, '46a ∠A'); eq(ang(B, A, C), B_, '46a ∠B'); eq(ang(Dd, E, F), A_, '46a ∠D'); eq(ang(E, Dd, F), C_, '46a ∠E')
  eq(ang(C, A, B), C_, '46a ∠C=∠E (tổng ba góc)'); ok(dongDang(A, B, C, Dd, F, E), '46a ∆ABC∽∆DFE (đúng thứ tự đỉnh)')
  if (Math.abs(B_ - C_) > 1) ok(!dongDang(A, B, C, Dd, E, F), '46a thứ tự ABC–DEF của sách KHÔNG đúng')
}
// ───────── 46b ─────────
for (let i = 0; i < 60; i++) {
  const [A, B, C] = tamGiacNhon(), k = rr(0.4, 2.2), th = rr(0, 360), T = P(rr(7, 9), rr(-1, 1))
  const f = (p) => add(T, rot(mul(p, k), th)), Dd = f(A), E = f(B), F = f(C)
  ok(dongDang(A, B, C, Dd, E, F), '46b ∆ABC∽∆DEF')
  const M = lerp(A, C, d(B, A) / (d(B, A) + d(B, C))), N = lerp(Dd, F, d(E, Dd) / (d(E, Dd) + d(E, F)))
  eq(ang(B, A, M), ang(B, M, C), '46b BM phân giác'); eq(ang(E, Dd, N), ang(E, N, F), '46b EN phân giác')
  eq(ang(A, B, C), ang(Dd, E, F), '46b ∠A=∠D'); eq(ang(B, A, C), ang(E, Dd, F), '46b ∠B=∠E')
  eq(ang(B, A, M), ang(E, Dd, N), '46b ∠ABM=∠DEN'); eq(ang(A, B, M), ang(Dd, E, N), '46b ∠BAM=∠EDN')
  ok(dongDang(A, B, M, Dd, E, N), '46b ∆ABM∽∆DEN')
}
// ───────── 47 ─────────
for (let i = 0; i < 60; i++) {
  const A = P(0, 0), a1 = rr(0, 360), a2 = a1 + rr(25, 150) * (R() < 0.5 ? 1 : -1)
  const C = mul(P(Math.cos(rad(a1)), Math.sin(rad(a1))), rr(3, 6)), E = mul(P(Math.cos(rad(a2)), Math.sin(rad(a2))), rr(3, 6))
  const B = lerp(A, C, rr(0.2, 0.9))
  // D xác định bởi góc: ∠ACD = ∠AEB (độc lập với hệ thức cần chứng minh), tìm bằng chia đôi
  const g = (t) => ang(C, A, lerp(A, E, t)) - ang(E, A, B)
  let lo = 1e-9, hi = 1 - 1e-9
  if (g(lo) * g(hi) >= 0) { i--; continue }
  for (let k = 0; k < 200; k++) { const m = (lo + hi) / 2; if (g(lo) * g(m) <= 0) hi = m; else lo = m }
  const Dd = lerp(A, E, lo)
  eq(ang(C, A, Dd), ang(E, A, B), '47 ∠ACD=∠AEB (gt)')
  ok(dongDang(A, B, E, A, Dd, C), '47 ∆ABE∽∆ADC'); eq(d(A, B) * d(A, C), d(A, Dd) * d(A, E), '47 AB·AC=AD·AE', 1e-6)
}
// ───────── 48 ─────────
for (let i = 0; i < 60; i++) {
  const r = rr(2, 4), pc = (g) => P(r * Math.cos(rad(g)), r * Math.sin(rad(g)))
  const g0 = rr(0, 360), c = [g0, g0 - rr(40, 90), g0 - rr(130, 180), g0 - rr(230, 290)]
  const [A, B, C, Dd] = c.map(pc), M = inter(A, C, B, Dd)
  eq(ang(A, B, C), ang(Dd, B, C), '48 ∠BAC=∠BDC (gt)')
  ok(between(A, M, C) && between(B, M, Dd), '48 M giữa hai đường chéo')
  eq(ang(A, B, M), ang(Dd, C, M), '48a ∠MAB=∠MDC'); eq(ang(M, A, B), ang(M, Dd, C), '48a ∠AMB=∠DMC')
  ok(dongDang(M, A, B, M, Dd, C), '48a ∆MAB∽∆MDC')
  eq(d(M, A) / d(M, Dd), d(M, B) / d(M, C), '48b MA/MD=MB/MC'); eq(d(M, A) / d(M, B), d(M, Dd) / d(M, C), '48b MA/MB=MD/MC')
  eq(ang(M, A, Dd), ang(M, B, C), '48b ∠AMD=∠BMC'); ok(dongDang(M, A, Dd, M, B, C), '48b ∆MAD∽∆MBC')
}
// ───────── 49 ─────────
for (let i = 0; i < 60; i++) {
  const [A, B, C] = tamGiacNhon(), Dd = foot(B, A, C), E = foot(C, A, B), H = inter(B, Dd, C, E)
  ok(between(A, Dd, C) && between(A, E, B), '49 D,E trong cạnh'); ok(between(B, H, Dd) && between(C, H, E), '49 H giữa')
  eq(ang(Dd, A, B), 90, '49 ∠ADB'); eq(ang(E, A, C), 90, '49 ∠AEC'); ok(dongDang(A, Dd, B, A, E, C), '49a ∆ADB∽∆AEC')
  eq(ang(H, E, B), ang(H, Dd, C), '49b ∠EHB=∠DHC (đối đỉnh)'); ok(dongDang(H, E, B, H, Dd, C), '49b ∆HEB∽∆HDC')
  eq(d(H, B) * d(H, Dd), d(H, C) * d(H, E), '49c HB·HD=HC·HE')
}
// ───────── 50 (HH00163) ─────────
for (let i = 0; i < 60; i++) {
  const A = P(0, 0), B = P(0, rr(1.5, 5)), C = P(rr(1.5, 6), 0), H = foot(A, B, C)
  ok(between(B, H, C), '50 H giữa B, C'); ok(dongDang(A, B, C, H, B, A), '50a ∆ABC∽∆HBA'); eq(d(A, B) ** 2, d(B, H) * d(B, C), '50a AB²=BH·BC')
  eq(ang(H, A, B), 90, '50b ∠AHB=90°'); eq(ang(H, C, A), 90, '50b ∠CHA=90°')
  eq(ang(A, H, B) + ang(A, H, C), ang(A, B, C), '50b ∠HAB+∠HAC=∠BAC'); eq(ang(A, H, B), ang(C, H, A), '50b ∠HAB=∠HCA (cùng phụ ∠HAC)')
  ok(dongDang(H, A, B, H, C, A), '50b ∆HAB∽∆HCA'); eq(d(A, H) ** 2, d(B, H) * d(H, C), '50b AH²=BH·HC')
}
// ───────── 51 ─────────
for (let i = 0; i < 60; i++) {
  const [A, B, C] = tamGiacNhon(), Dd = foot(A, B, C), E = foot(B, A, C), F = foot(C, A, B), H = inter(A, Dd, B, E)
  ok(between(B, Dd, C) && between(A, E, C) && between(A, F, B), '51 chân đường cao trong cạnh'); ok(between(B, H, E) && between(A, H, Dd) && between(C, H, F), '51 H trong')
  ok(dongDang(A, E, B, A, F, C), '51a ∆AEB∽∆AFC'); eq(d(A, E) / d(A, B), d(A, F) / d(A, C), '51a AE/AB=AF/AC'); ok(dongDang(A, E, F, A, B, C), '51a ∆AEF∽∆ABC')
  ok(dongDang(C, Dd, A, C, E, B), '51b ∆CDA∽∆CEB'); ok(dongDang(C, Dd, E, C, A, B), '51b ∆CDE∽∆CAB')
  ok(dongDang(B, Dd, A, B, F, C), '51b ∆BDA∽∆BFC'); ok(dongDang(B, Dd, F, B, A, C), '51b ∆BDF∽∆BAC')
  eq(ang(E, A, F), ang(B, A, C), '51b ∠AEF=∠ABC'); eq(ang(E, Dd, C), ang(B, A, C), '51b ∠DEC=∠ABC')
  eq(ang(F, A, E), ang(C, A, B), '51b ∠AFE=∠ACB'); eq(ang(F, B, Dd), ang(C, A, B), '51b ∠BFD=∠ACB')
  eq(ang(E, A, F) + ang(E, H, F), 90, '51b ∠AEF+∠HEF=90°'); eq(ang(E, Dd, C) + ang(E, H, Dd), 90, '51b ∠DEC+∠HED=90°')
  eq(ang(E, H, F), ang(E, H, Dd), '51b EH phân giác ∠DEF'); eq(ang(F, H, E), ang(F, H, Dd), '51b FH phân giác ∠DFE'); eq(ang(Dd, H, E), ang(Dd, H, F), '51b DH phân giác ∠EDF')
  ok(dongDang(B, Dd, H, B, E, C), '51c ∆BDH∽∆BEC'); eq(d(B, H) * d(B, E), d(B, Dd) * d(B, C), '51c BH·BE=BD·BC')
  ok(dongDang(C, Dd, H, C, F, B), '51c ∆CDH∽∆CFB'); eq(d(C, H) * d(C, F), d(C, Dd) * d(C, B), '51c CH·CF=CD·CB')
  eq(d(B, H) * d(B, E) + d(C, H) * d(C, F), d(B, C) ** 2, '51c BH·BE+CH·CF=BC²')
}
// ───────── 52a ─────────
for (let i = 0; i < 60; i++) {
  const [A, B, C] = tamGiacBatKy(), Dd = lerp(B, C, d(A, B) / (d(A, B) + d(A, C)))
  eq(ang(A, B, Dd), ang(A, Dd, C), '52a AD phân giác')
  const O = ngoaiTiep(A, B, C), w = sub(Dd, A), t = 2 * dot(sub(O, A), w) / dot(w, w), E = add(A, mul(w, t))       // E: giao thứ hai của AD với đường tròn ngoại tiếp
  ok(between(A, Dd, E), '52a D giữa A, E'); eq(ang(E, A, B), ang(C, A, B), '52a ∠AEB=∠ACB')
  eq(ang(A, B, E), ang(A, Dd, C), '52a ∠BAE=∠DAC'); ok(dongDang(A, B, E, A, Dd, C), '52a ∆ABE∽∆ADC'); eq(d(A, B) * d(A, C), d(A, Dd) * d(A, E), '52a AB·AC=AD·AE')
  eq(ang(Dd, B, E), ang(Dd, A, C), '52a ∠BDE=∠ADC (đối đỉnh)'); eq(ang(E, B, Dd), ang(C, A, Dd), '52a ∠BED=∠ACD'); ok(dongDang(B, Dd, E, A, Dd, C), '52a ∆BDE∽∆ADC')
  eq(d(A, Dd) * d(Dd, E), d(B, Dd) * d(Dd, C), '52a AD·DE=DB·DC'); eq(d(A, Dd) ** 2, d(A, B) * d(A, C) - d(B, Dd) * d(Dd, C), '52a AD²=AB·AC−DB·DC')
}
// ───────── 52b ─────────
for (let i = 0; i < 80; i++) {
  const [A, B, C] = tamGiacBatKy(), t = d(A, B) / (d(A, B) - d(A, C)), Dd = lerp(B, C, t)                                  // DB/DC = AB/AC, D ngoài đoạn BC
  eq(d(Dd, B) / d(Dd, C), d(A, B) / d(A, C), '52b DB/DC=AB/AC'); ok(!between(B, Dd, C), '52b D ngoài đoạn BC')
  const x = add(A, sub(A, B))                                                                                                // Ax đối tia AB
  eq(ang(A, C, Dd), ang(A, Dd, x), '52b AD phân giác ngoài (∠CAD=∠DAx)')
  const DE = d(Dd, B) * d(Dd, C) / d(Dd, A), E = add(Dd, mul(sub(A, Dd), DE / d(Dd, A)))
  ok(between(Dd, A, E), '52b A giữa D, E'); eq(ang(E, A, B), ang(C, A, Dd), '52b ∠AEB=∠ACD')
  eq(ang(A, B, E), ang(A, Dd, x), '52b ∠BAE=∠DAx (đối đỉnh)'); eq(ang(A, B, E), ang(A, C, Dd), '52b ∠BAE=∠DAC')
  ok(dongDang(A, B, E, A, Dd, C), '52b ∆ABE∽∆ADC'); eq(d(A, B) * d(A, C), d(A, Dd) * d(A, E), '52b AB·AC=AD·AE')
  ok(dongDang(A, C, Dd, B, E, Dd), '52b ∆ACD∽∆BED'); eq(d(A, Dd) * d(Dd, E), d(B, Dd) * d(Dd, C), '52b AD·DE=DB·DC')
  eq(d(A, E), d(Dd, E) - d(Dd, A), '52b AE=DE−AD'); eq(d(A, Dd) ** 2, d(B, Dd) * d(Dd, C) - d(A, B) * d(A, C), '52b AD²=DB·DC−AB·AC')
}
// ───────── 53 ─────────
let n53 = 0
for (let i = 0; i < 400 && n53 < 60; i++) {
  const B = P(0, 0), C = P(rr(4, 6), 0), E = P(rr(0.3, 3), rr(3, 5)), A = lerp(B, E, rr(0.25, 0.65)), tb = ang(B, A, C)
  const f = (u) => ang(Dd0(u), A, C) - tb
  const Dd0 = (u) => lerp(C, E, u)
  let lo = 0.3, hi = 0.99
  if (f(lo) * f(hi) >= 0) continue
  for (let k = 0; k < 200; k++) { const m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m }
  const Dd = Dd0(lo); n53++
  eq(ang(B, A, C), ang(Dd, A, C), '53 ∠ABC=∠ADC (gt)'); ok(ang(B, A, C) + ang(C, B, Dd) < 180, '53 ∠B+∠C<180°')
  ok(between(B, A, E) && between(C, Dd, E), '53 A giữa B, E; D giữa C, E'); ok(coll(A, B, E) && coll(C, Dd, E), '53 E=AB∩CD')
  const th = ang(C, A, B)
  let N = null
  for (const sg of [1, -1]) { const dirv = rot(sub(A, E), sg * th), cand = inter(E, add(E, dirv), C, A); if (cr(sub(B, A), sub(cand, A)) * cr(sub(B, A), sub(C, A)) < 0) N = cand }
  ok(N !== null, '53 dựng được N'); if (!N) continue
  ok(between(C, A, N), '53 A giữa C, N'); eq(ang(E, A, N), ang(C, A, B), '53 ∠AEN=∠ACB')
  eq(ang(A, N, E), ang(A, B, C), '53 ∠NAE=∠BAC (đối đỉnh)')
  ok(dongDang(A, B, C, A, N, E), '53 ∆ABC∽∆ANE'); eq(d(A, B) * d(A, E), d(A, C) * d(A, N), '53 AB·AE=AC·AN')
  eq(ang(N, A, E), ang(B, A, C), '53 ∠ANE=∠ABC'); eq(ang(Dd, A, C), ang(N, C, E), '53 ∠ADC=∠CNE'); ok(dongDang(C, Dd, A, C, N, E), '53 ∆CDA∽∆CNE'); eq(d(C, Dd) * d(C, E), d(A, C) * d(C, N), '53 CD·CE=AC·CN')
  eq(d(C, N), d(C, A) + d(A, N), '53 CN=CA+AN'); eq(d(A, C) ** 2, d(C, Dd) * d(C, E) - d(A, B) * d(A, E), '53 AC²=CD·CE−AB·AE')
}
ok(n53 >= 50, `53 chỉ dựng được ${n53} bộ số`)
// ───────── 54a ─────────
for (let i = 0; i < 60; i++) {
  const s = rr(1, 3), th = rr(0, 360), T = P(rr(-2, 2), rr(-2, 2)), tf = (p) => add(T, rot(mul(p, s), th))
  const A = tf(P(0, 1)), B = tf(P(1, 1)), C = tf(P(1, 0)), Dd = tf(P(0, 0)), M = lerp(A, B, rr(0.05, 0.95))
  const H = foot(B, C, M)
  // N ∈ BC với HN ⊥ DH: N = B + t(C−B), (N−H)·(H−D) = 0
  const v = sub(C, B), t = dot(sub(H, B), sub(H, Dd)) / dot(v, sub(H, Dd)), N = add(B, mul(v, t))
  ok(between(B, N, C), '54a N giữa B, C'); eq(dot(sub(N, H), sub(H, Dd)), 0, '54a HN⊥DH', 1e-9)
  eq(ang(H, B, C), 90, '54a ∠BHC=90°'); eq(ang(H, Dd, N), 90, '54a ∠DHN=90°')
  eq(ang(H, Dd, C) + ang(H, C, N), ang(H, Dd, N), '54a ∠DHC+∠CHN=∠DHN (HC nằm giữa HD, HN)'); eq(ang(H, C, N) + ang(H, N, B), ang(H, C, B), '54a ∠CHN+∠NHB=∠CHB (HN nằm giữa HC, HB)')
  eq(ang(H, Dd, C), ang(H, N, B), '54a ∠DHC=∠NHB'); eq(ang(C, Dd, H), ang(B, N, H), '54a ∠DCH=∠NBH')
  eq(ang(C, Dd, H) + ang(C, H, B), ang(C, Dd, B), '54a ∠DCH+∠HCB=∠DCB'); eq(ang(C, Dd, B), 90, '54a ∠DCB=90°')
  ok(dongDang(Dd, H, C, N, H, B), '54a ∆DHC∽∆NHB')
  // ý b
  eq(ang(B, M, H) + ang(B, H, C), ang(B, M, C), '54b ∠MBH+∠HBC=∠MBC'); eq(ang(B, M, C), 90, '54b ∠MBC=90°'); eq(ang(M, B, H), ang(B, H, C), '54b ∠BMH=∠HBC'); eq(ang(H, M, B), 90, '54b ∠MHB=90°')
  ok(dongDang(M, B, H, B, C, H), '54b ∆MBH∽∆BCH'); eq(d(M, B) / d(B, C), d(H, B) / d(H, C), '54b MB/BC=HB/HC'); eq(d(N, B) / d(Dd, C), d(H, B) / d(H, C), '54b NB/DC=HB/HC')
  eq(d(M, B), d(N, B), '54b MB=NB'); eq(d(A, M), d(N, C), '54b AM=NC'); eq(d(A, M) * d(N, B), d(N, C) * d(M, B), '54b AM·NB=NC·MB')
}
// ───────── 54b ─────────
// (a) mọi tam giác có ∠A = ∠B + 2∠C: D ∈ BC, CD = CA ⇒ ∠BAD = ∠C, ∆BAD∽∆BCA, AB² = BC·BD
for (let i = 0; i < 60; i++) {
  const Cg = rr(8, 55), Bg = (180 - 3 * Cg) / 2, Ag = Bg + 2 * Cg
  const [A, B, C] = tamGiacTheoGoc(Ag, Bg, rr(3, 6)).map((p, k, a) => p)      // ∠A=Ag, ∠B=Bg ⇒ ∠C=Cg
  eq(ang(C, A, B), Cg, '54b ∠C'); eq(ang(A, B, C), ang(B, A, C) + 2 * ang(C, A, B), '54b ∠A=∠B+2∠C (gt)')
  ok(d(B, C) > d(A, C) && d(B, C) > d(A, B), '54b BC lớn nhất')
  const Dd = lerp(C, B, d(C, A) / d(C, B))
  ok(between(B, Dd, C), '54b D trong cạnh BC'); eq(d(C, Dd), d(C, A), '54b CD=CA')
  eq(ang(A, C, Dd), (180 - ang(C, A, B)) / 2, '54b ∠CAD=(180°−∠C)/2'); eq(ang(A, C, Dd), (ang(A, B, C) + ang(B, A, C)) / 2, '54b ∠CAD=(∠A+∠B)/2'); eq(ang(A, C, Dd), ang(Dd, A, C), '54b ∠CAD=∠CDA')
  eq(ang(A, B, Dd), ang(C, A, B), '54b ∠BAD=∠C'); ok(dongDang(B, A, Dd, B, C, A), '54b ∆BAD∽∆BCA'); eq(d(A, B) ** 2, d(B, C) * d(B, Dd), '54b AB²=BC·BD')
}
// (b) ba cạnh là ba số tự nhiên liên tiếp: vét cạn mọi cách gán cạnh (AB, AC, BC) với n ≤ 300 ⇒ chỉ còn AB=2, AC=3, BC=4
const nghiem = []
for (let n = 1; n <= 300; n++) {
  const v = [n, n + 1, n + 2]
  for (const [ab, ac, bc] of [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map((p) => p.map((i) => v[i]))) {
    if (ab + ac <= bc || ab + bc <= ac || ac + bc <= ab) continue
    const cosA = (ab * ab + ac * ac - bc * bc) / (2 * ab * ac), cosB = (ab * ab + bc * bc - ac * ac) / (2 * ab * bc), cosC = (ac * ac + bc * bc - ab * ab) / (2 * ac * bc)
    const Ag = Math.acos(cosA) * 180 / Math.PI, Bg = Math.acos(cosB) * 180 / Math.PI, Cg = Math.acos(cosC) * 180 / Math.PI
    if (Math.abs(Ag - Bg - 2 * Cg) < 1e-9) nghiem.push(`AB=${ab} AC=${ac} BC=${bc}`)
  }
}
ok(nghiem.length === 1 && nghiem[0] === 'AB=2 AC=3 BC=4', `54b vét cạn: ${nghiem.join(' | ')}`)
{ // hai trường hợp của lời giải: x²=3 vô nghiệm tự nhiên; y² = y + 2 ⇒ y = 2
  const tH1 = []; for (let x = 1; x <= 300; x++) if ((x + 1) ** 2 === (x + 2) * 2) tH1.push(x)
  const tH2 = []; for (let y = 1; y <= 300; y++) if (y * y === (y + 2) * 1) tH2.push(y)
  ok(tH1.length === 0, '54b TH1 (AC<AB) vô nghiệm'); ok(tH2.length === 1 && tH2[0] === 2, '54b TH2 (AB<AC) y=2')
  // thử lại tam giác 2, 3, 4: D ∈ BC, CD=CA=3, BD=1, BA/BC = BD/BA = 1/2
  const B = P(0, 0), C = P(4, 0), Ax = (4 - 9 + 16) / 8, A = P(Ax, Math.sqrt(4 - Ax * Ax)), Dd = P(1, 0)
  eq(d(A, B), 2, '54b AB=2'); eq(d(A, C), 3, '54b AC=3'); eq(d(B, Dd), 1, '54b BD=1'); eq(d(C, Dd), 3, '54b CD=CA')
  eq(d(B, A) / d(B, C), d(B, Dd) / d(B, A), '54b BA/BC=BD/BA'); ok(dongDang(B, A, Dd, B, C, A), '54b ∆BAD∽∆BCA (c.g.c)')
  eq(ang(A, B, C), ang(B, A, C) + 2 * ang(C, A, B), '54b ∠A=∠B+2∠C với 2, 3, 4')
}
console.log(`PASS ${PASS} · FAIL ${FAIL}`)
process.exit(FAIL ? 1 : 0)
