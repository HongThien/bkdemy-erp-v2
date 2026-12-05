// kiem_G31.mjs — máy kiểm toạ độ cho trạm G31 (VHB2 §16 bài tập 238–246). Chạy: node kiem_G31.mjs   (in PASS/FAIL từng bài)
let FAIL = 0, PHEP = 0
const rnd = (a, b) => a + Math.random() * (b - a)
const P = (x, y) => ({ x, y })
const add = (a, b) => P(a.x + b.x, a.y + b.y), sub = (a, b) => P(a.x - b.x, a.y - b.y), mul = (a, k) => P(a.x * k, a.y * k)
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y)
const dot = (a, b) => a.x * b.x + a.y * b.y, cr = (a, b) => a.x * b.y - a.y * b.x
const unit = (a) => mul(a, 1 / Math.hypot(a.x, a.y))
const lerp = (a, b, t) => add(a, mul(sub(b, a), t))
const ang = (p, v, q) => { const u = unit(sub(p, v)), w = unit(sub(q, v)); return Math.acos(Math.max(-1, Math.min(1, dot(u, w)))) * 180 / Math.PI }
const inter = (a, b, c, d) => { const r = sub(b, a), s = sub(d, c), t = cr(sub(c, a), s) / cr(r, s); return add(a, mul(r, t)) }
const foot = (p, a, b) => { const d = sub(b, a); return add(a, mul(d, dot(sub(p, a), d) / dot(d, d))) }
const bisIn = (v, p, q) => add(v, unit(add(unit(sub(p, v)), unit(sub(q, v)))))        // điểm trên phân giác trong tại v
const bisOut = (v, p, q) => add(v, unit(sub(unit(sub(p, v)), unit(sub(q, v)))))         // điểm trên phân giác ngoài tại v
const ok = (c, m) => { PHEP++; if (!c) { FAIL++; console.log('   FAIL:', m) } }
const gan = (a, b, e = 1e-7) => Math.abs(a - b) < e * Math.max(1, Math.abs(a), Math.abs(b))
const bai = (ten, f) => { const f0 = FAIL; f(); console.log(`${FAIL === f0 ? 'PASS' : 'FAIL'} ${ten}`) }
const tamGiac = () => { // tam giác nhọn ngẫu nhiên, lệch
  for (;;) { const B = P(0, 0), C = P(rnd(4, 7), 0), A = P(rnd(0.5, 6), rnd(2.5, 6)); if (ang(A, B, C) < 85 && ang(B, A, C) < 85 && ang(A, C, B) < 85 && Math.abs(ang(B, A, C) - ang(A, C, B)) > 5) return { A, B, C } }
}
const dongDang = (X, Y, Z, x, y, z) => gan(ang(Y, X, Z), ang(y, x, z)) && gan(ang(X, Y, Z), ang(x, y, z)) && gan(ang(X, Z, Y), ang(x, z, y))

// ───── 238 ─────
bai('VHB2-238 (a: ABD~EBA · b: a²=b²+c²)', () => {
  for (let i = 0; i < 60; i++) {
    const c = rnd(1.5, 5), b = rnd(1.5, 6), A = P(0, 0), B = P(0, c), C = P(b, 0), a = dist(B, C)
    const u = unit(sub(B, C)), D = add(C, mul(u, b)), E = sub(C, mul(u, b))
    ok(gan(dist(C, D), b) && gan(dist(C, E), b), 'CD=CE=CA')
    ok(gan(ang(D, A, E), 90), 'DAE=90')
    ok(gan(ang(B, A, D), ang(C, A, E)), 'A1=A2')
    ok(gan(ang(B, A, D), ang(B, E, A)), 'BAD=BEA')
    ok(dongDang(A, B, D, E, B, A), 'ABD~EBA')            // A↔E, B↔B, D↔A
    ok(gan(dist(B, D), a - b) && gan(dist(B, E), a + b), 'BD=a-b, BE=a+b')
    ok(gan(c * c, (a + b) * (a - b)), 'c²=(a+b)(a-b)')
    ok(gan(a * a, b * b + c * c), 'a²=b²+c²')
    ok(gan(dist(A, B) / dist(E, B), dist(B, D) / dist(B, A)), 'AB/EB=BD/BA')
  }
})

// ───── 239 (DE_SAU, kiểm số cho chắc đề) ─────
bai('VHB2-239 (DE_SAU: AD² < AB·AC · AD²=AB·AE, E∈AC)', () => {
  for (let i = 0; i < 60; i++) {
    const { A, B, C } = tamGiac(), t = dist(A, B) / (dist(A, B) + dist(A, C)), D = lerp(B, C, t)   // AD phân giác: BD/DC=AB/AC
    ok(gan(ang(B, A, D), ang(D, A, C)), 'AD phân giác')
    ok(dist(A, D) ** 2 < dist(A, B) * dist(A, C), 'AD²<AB·AC')
    // E trên AC với ∠ADE=∠B
    const AE = dist(A, D) ** 2 / dist(A, B), E = add(A, mul(unit(sub(C, A)), AE))
    ok(gan(ang(A, D, E), ang(A, B, C)), 'ADE=B')
    ok(AE < dist(A, C), 'AE<AC')
  }
})

// ───── 240 ─────
const dungB2C = (c, a) => { // B=2C, AB=c, BC=a  ⇒ b²=c(c+a)
  const b = Math.sqrt(c * (c + a)), B = P(0, 0), C = P(a, 0)
  const cosB = (a * a + c * c - b * b) / (2 * a * c), A = P(c * cosB, c * Math.sqrt(1 - cosB * cosB)); return { A, B, C, b }
}
bai('VHB2-240 (a: AC=6 · b: (a,b,c)=(5,6,4))', () => {
  for (let i = 0; i < 50; i++) {
    const c = rnd(2, 6), a = c * rnd(0.6, 1.4), { A, B, C } = dungB2C(c, a)
    ok(gan(ang(A, B, C), 2 * ang(A, C, B)), 'B=2C')
    const D = add(B, mul(unit(sub(B, A)), a))                      // tia đối BA, BD=BC
    ok(gan(ang(A, D, C), ang(A, C, B)), 'ADC=ACB')
    ok(dongDang(A, C, D, A, B, C), 'ACD~ABC')                       // A↔A, C↔B, D↔C
    ok(gan(dist(A, C) ** 2, dist(A, B) * dist(A, D)), 'AC²=AB·AD')
  }
  { const { A, B, C } = dungB2C(4, 5); ok(gan(dist(A, C), 6), 'AC=6') }
  // b: vét cạn (a,b,c) ba số tự nhiên liên tiếp (mọi hoán vị), tam giác có B=2C
  const tim = []
  for (let n = 1; n <= 400; n++) for (const [a, b, c] of [[n, n + 1, n + 2], [n, n + 2, n + 1], [n + 1, n, n + 2], [n + 1, n + 2, n], [n + 2, n, n + 1], [n + 2, n + 1, n]]) {
    if (!(a + b > c && a + c > b && b + c > a)) continue
    const A = Math.acos((b * b + c * c - a * a) / (2 * b * c)), B = Math.acos((a * a + c * c - b * b) / (2 * a * c)), C = Math.acos((a * a + b * b - c * c) / (2 * a * b))
    if (Math.abs(B - 2 * C) < 1e-9) tim.push([a, b, c])
  }
  ok(tim.length === 1 && tim[0].join() === '5,6,4', 'vét cạn b: ' + JSON.stringify(tim))
  // hai trường hợp loại: (3,2,1) suy biến; c(a-4)=4 ⇒ c∈{1,2,4}
  ok(!(2 + 1 > 3), '(3,2,1) suy biến')
  ok([1, 2, 4].every((c) => (4 / c + 4) === 4 / c + 4) && [1, 2, 3, 4, 5, 6, 7, 8].filter((c) => 4 % c === 0).join() === '1,2,4', 'ước của 4')
  // thử lại: tam giác 4,5,6 có B=2C (đúng chiều đảo)
  { const a = 5, b = 6, c = 4, B = Math.acos((a * a + c * c - b * b) / (2 * a * c)), C = Math.acos((a * a + b * b - c * c) / (2 * a * b)); ok(gan(B, 2 * C), '4,5,6 có B=2C') }
})

// ───── 241 ─────
bai('VHB2-241 (BD=6, CD=4)', () => {
  const A = P(0, 0), B = P(-2.5, -Math.sqrt(400 - 6.25)), C = P(2.5, -Math.sqrt(400 - 6.25))
  ok(gan(dist(A, B), 20) && gan(dist(A, C), 20) && gan(dist(B, C), 5), 'đề')
  const D = lerp(A, C, 0.5)
  let lo = 0, hi = 1; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2, d = lerp(A, C, m); (ang(A, B, d) < ang(d, B, C) ? lo = m : hi = m) }
  const Dp = lerp(A, C, (lo + hi) / 2)
  ok(gan(dist(Dp, C), 4, 1e-6), 'CD=4'); ok(gan(dist(B, Dp), 6, 1e-6), 'BD=6')
  // cách 2: phân giác CE của ΔCBD
  let l2 = 0, h2 = 1; for (let i = 0; i < 80; i++) { const m = (l2 + h2) / 2, e = lerp(B, Dp, m); (ang(Dp, C, e) > ang(e, C, B) ? l2 = m : h2 = m) }
  const E = lerp(B, Dp, (l2 + h2) / 2)
  ok(gan(ang(Dp, C, E), ang(E, C, B), 1e-5) && gan(ang(E, C, B), ang(C, B, Dp), 1e-5), 'DCE=ECB=CBD')
  ok(gan(dist(E, B), dist(E, C), 1e-5), 'EB=EC')
  ok(dongDang(C, E, Dp, B, C, Dp), 'CED~BCD')
  ok(gan(dist(Dp, E) / dist(Dp, C), dist(Dp, C) / dist(Dp, B), 1e-5) && gan(dist(Dp, E) + dist(E, B), dist(Dp, B), 1e-5), 'ED/CD=CD/BD; x+y=BD')
  ok(gan(dist(Dp, B) ** 2, 4 * 9, 1e-6), 'BD²=CD(CD+CB)')
})

// ───── 242 ─────
bai('VHB2-242 (a: DBK~EKC · b: DE²=4BD·CE)', () => {
  for (let i = 0; i < 60; i++) {
    const { A, B, C } = tamGiac()
    const K = inter(B, bisOut(B, A, C), C, bisOut(C, A, B))
    // K cách đều ba đường thẳng; AK phân giác trong
    const dBC = dist(K, foot(K, B, C)), dAB = dist(K, foot(K, A, B)), dAC = dist(K, foot(K, A, C))
    ok(gan(dBC, dAB) && gan(dBC, dAC), 'K cách đều')
    ok(gan(ang(B, A, K), ang(K, A, C)), 'AK phân giác A')
    const n = P(-(K.y - A.y), K.x - A.x)                              // ⟂ AK
    const D = inter(A, B, K, add(K, n)), E = inter(A, C, K, add(K, n))
    ok(dist(A, D) > dist(A, B) && dist(A, E) > dist(A, C) && dot(sub(B, A), sub(D, A)) > 0, 'B giữa A,D · C giữa A,E')
    ok(gan(dist(K, D), dist(K, E)) && gan(dist(A, D), dist(A, E)), 'KD=KE, AD=AE')
    ok(gan(ang(D, B, K), ang(K, B, C)) && gan(ang(K, C, B), ang(K, C, E)), 'β, γ')
    const al = ang(B, D, K); ok(gan(al, ang(C, E, K)), 'D=E=α')
    ok(gan(al + ang(D, B, K) + ang(K, C, E), 180), 'α+β+γ=180')
    ok(gan(ang(C, K, E), ang(D, B, K)), 'CKE=β')
    ok(dongDang(D, B, K, E, K, C), 'DBK~EKC')                           // D↔E, B↔K, K↔C
    ok(gan(dist(D, E) ** 2, 4 * dist(B, D) * dist(C, E)), 'DE²=4BD·CE')
  }
})

// ───── 243 ─────
bai('VHB2-243 (BDM~CME)', () => {
  let dem = 0
  for (let i = 0; i < 400 && dem < 60; i++) {
    const al = rnd(45, 80) * Math.PI / 180, bd = rnd(3, 6), B = P(-bd, 0), C = P(bd, 0), A = P(0, bd * Math.tan(al))
    const M = lerp(B, C, rnd(0.15, 0.85)), D = lerp(B, A, rnd(0.2, 0.9))
    // E ∈ CA sao cho ∠DME=α: quay tia MD một góc α về phía C (tia MD nằm trên BC phía trên)
    const th = Math.atan2(D.y - M.y, D.x - M.x) - al, dir = P(Math.cos(th), Math.sin(th))
    const E = inter(M, add(M, dir), C, A)
    const t = dot(sub(E, C), sub(A, C)) / dot(sub(A, C), sub(A, C))
    if (!(t > 0.02 && t < 0.98)) continue
    dem++
    ok(gan(ang(D, M, E), al * 180 / Math.PI, 1e-6), 'DME=α')
    ok(gan(ang(B, M, D) + ang(D, M, E) + ang(E, M, C), 180, 1e-6), 'thứ tự tia MB,MD,ME,MC')
    ok(gan(ang(B, D, M), ang(C, M, E), 1e-6), 'BDM=CME')
    ok(dongDang(B, D, M, C, M, E), 'BDM~CME')
  }
  ok(dem >= 50, 'đủ 50 bộ: ' + dem)
})

// ───── 244 (TRÙNG câu đã có trong kho: kiểm số cho chắc) ─────
bai('VHB2-244 (TRUNG — kiểm số DE+DF=2AM, K trung điểm EF)', () => {
  for (let i = 0; i < 50; i++) {
    const { A, B, C } = tamGiac(), M = lerp(B, C, 0.5), D = lerp(B, C, rnd(0.1, 0.9))
    const E = inter(A, B, D, add(D, sub(M, A))), F = inter(A, C, D, add(D, sub(M, A)))
    ok(gan(dist(D, E) + dist(D, F), 2 * dist(A, M)), 'DE+DF=2AM')
    const K = inter(A, add(A, sub(C, B)), E, F); ok(gan(dist(K, E), dist(K, F)), 'K trung điểm EF')
  }
})

// ───── 245 ─────
bai('VHB2-245 (aa′=bb′+cc′ · dựng ΔADE=ΔA′B′C′)', () => {
  for (let i = 0; i < 60; i++) {
    const A1 = rnd(50, 85), B1 = rnd(20, A1 - 10), lam = rnd(0.6, 1.8)
    const tri = (Aº, Bº, R) => { const C = 180 - Aº - Bº, r = Math.PI / 180; return { a: 2 * R * Math.sin(Aº * r), b: 2 * R * Math.sin(Bº * r), c: 2 * R * Math.sin(C * r) } }
    const T1 = tri(A1, B1, 1), T2 = tri(180 - A1, B1, lam), { a, b, c } = T1, a2 = T2.a, b2 = T2.b, c2 = T2.c
    ok(gan(a * a2, b * b2 + c * c2), 'aa′=bb′+cc′')
    // dựng hình: A gốc, C trên trục x, B theo toạ độ; D trên tia đối AC (AD=c′), E trên tia AB (AE=b′)
    const A = P(0, 0), C = P(b, 0), B = P(c * Math.cos(A1 * Math.PI / 180), c * Math.sin(A1 * Math.PI / 180))
    ok(gan(dist(B, C), a), 'BC=a')
    const D = P(-c2, 0), E = mul(unit(B), b2)
    ok(gan(ang(D, A, E), 180 - A1), 'DAE=A′'); ok(gan(dist(D, E), a2), 'DE=a′'); ok(gan(ang(A, D, E), B1), 'ADE=B′=B')
    const F = inter(A, C, E, add(E, sub(C, B)))                       // EF ∥ BC, F ∈ đường thẳng AC
    ok(gan(dist(A, E) / dist(A, B), dist(A, F) / dist(A, C)) && F.x > 0, 'AE/AB=AF/AC, F ∈ tia AC')
    ok(gan(b * b2, c * dist(A, F)), 'bb′=c·AF')
    ok(gan(ang(A, B, C), ang(E, D, F)) && gan(ang(A, C, B), ang(E, F, D)), 'ABC~EDF (g.g)')
    ok(gan(a * a2, c * (dist(A, F) + c2)), 'aa′=c(AF+c′)')
  }
})

// ───── 246 ─────
bai('VHB2-246 (a: AIM~ABI · b: AM/BN=(AI/BI)²)', () => {
  for (let i = 0; i < 60; i++) {
    const { A, B, C } = tamGiac()
    const I = inter(A, bisIn(A, B, C), B, bisIn(B, A, C))
    const n = P(-(I.y - C.y), I.x - C.x)                                 // ⟂ CI tại I
    const M = inter(A, C, I, add(I, n)), N = inter(B, C, I, add(I, n))
    const tm = dot(sub(M, A), sub(C, A)) / dot(sub(C, A), sub(C, A)), tn = dot(sub(N, B), sub(C, B)) / dot(sub(C, B), sub(C, B))
    ok(tm > 0 && tm < 1 && tn > 0 && tn < 1, 'M∈AC, N∈BC')
    ok(gan(ang(I, M, C), 90 - ang(A, C, B) / 2), 'IMC=90-C/2')
    ok(gan(ang(A, I, M), ang(A, B, C) / 2), 'AIM=B/2')
    ok(gan(ang(A, I, M), ang(A, B, I)), 'AIM=ABI')
    ok(dongDang(A, I, M, A, B, I), 'AIM~ABI')
    ok(gan(dist(A, I) ** 2, dist(A, M) * dist(A, B)), 'AI²=AM·AB')
    ok(gan(ang(B, I, N), ang(B, A, C) / 2) && gan(ang(I, N, C), 90 - ang(A, C, B) / 2), 'BIN=A/2')
    ok(dongDang(B, I, N, B, A, I), 'BIN~BAI')
    ok(gan(dist(B, I) ** 2, dist(B, N) * dist(B, A)), 'BI²=BN·BA')
    ok(gan(dist(A, M) / dist(B, N), (dist(A, I) / dist(B, I)) ** 2), 'AM/BN=(AI/BI)²')
  }
})

console.log(`\n${PHEP} phép kiểm · ${FAIL} FAIL`)
process.exit(FAIL ? 1 : 0)
