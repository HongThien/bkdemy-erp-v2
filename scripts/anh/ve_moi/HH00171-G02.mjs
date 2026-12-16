// HH00171-G02.mjs — 5 hình đề cho bài HH00171 "Phương pháp cộng góc" (gói G02-HH00171).
//   node scripts/anh/ve_moi/HH00171-G02.mjs "<gói>/moi"
// Hình đề: đủ giả thiết + điểm/đường mà câu hỏi các ý dựng; KHÔNG vẽ điều phải chứng minh (không nối sẵn 3 điểm thẳng hàng…).
// Tên điểm đặt tự động bằng chính bộ kiểm kiemSvg (nhan_khong_de.mjs): thử nhiều chỗ, lấy chỗ không đè nét.
import { P, seg, tick, angleMark, rightAngle, dot as _dot, hinh, xuatTat, dist, mid, ray, goc, lerp, inter, rot, foot, bisector, doiXung } from '../ve_hinh_lib.mjs'
import { kiemSvg } from '../nhan_khong_de.mjs'

const dir = process.argv[2]
if (!dir) { console.error('Dùng: node scripts/anh/ve_moi/HH00171-G02.mjs <thu_muc_ra>'); process.exit(2) }
let SOKIEM = 0
const ok = (t, c) => { SOKIEM++; console.log(c ? '✔' : '✗', t); if (!c) process.exit(1) }
const eq = (a, b, e = 1e-6) => Math.abs(a - b) < e
const thang = (a, b, c) => Math.abs((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x)) < 1e-6
const sub = (a, b) => P(a.x - b.x, a.y - b.y)
const dotp = (u, v) => u.x * v.x + u.y * v.y
const dot = (p) => `<circle cx="${p.x.toFixed(2)}" cy="${p.y.toFixed(2)}" r="4" fill="#222" stroke="none"/>`   // r ≤ 4 để kiemSvg coi là điểm
const pts = (...a) => a.map(dot).join('')
const unitV = (a, b) => { const d = dist(a, b); return P((b.x - a.x) / d, (b.y - a.y) / d) }
const along = (a, b, L) => { const u = unitV(a, b); return P(a.x + u.x * L, a.y + u.y * L) }
// dấu song song (hai chữ V nhỏ) đặt giữa đoạn a→b
const chev = (a, b, t = 0.5) => {
  const m = lerp(a, b, t), u = unitV(a, b), n = P(-u.y, u.x), s = 6
  const one = (o) => { const c = P(m.x + u.x * o, m.y + u.y * o); const p1 = P(c.x - u.x * s + n.x * s, c.y - u.y * s + n.y * s), p2 = P(c.x - u.x * s - n.x * s, c.y - u.y * s - n.y * s); return seg(p1, c) + seg(p2, c) }
  return one(-3)
}

// ── đặt tên tự động ──
const rongChu = (t, co) => [...t].reduce((s, ch) => s + co * (/[A-Z]/.test(ch) ? 0.68 : /[a-z0-9]/.test(ch) ? 0.5 : ch === '°' ? 0.4 : 0.5), 0)
function dat(base, daDat, p, t, pref, { co = 24, nghieng = true } = {}) {
  const w = rongChu(t, co), h = co * 0.9
  for (const d of [7, 10, 14, 18, 23, 29, 36]) {
    for (let k = 0; k < 24; k++) {
      const a = (pref + Math.ceil(k / 2) * (k % 2 ? 1 : -1) * 15) * Math.PI / 180, u = [Math.cos(a), -Math.sin(a)]
      const cx = p.x + u[0] * (d + w / 2 * Math.abs(u[0])), cy = p.y + u[1] * (d + h / 2 * Math.abs(u[1]))
      const x = cx - w / 2, y = cy + h / 2 - co * 0.18
      const tx = `<text x="${x.toFixed(2)}" y="${y.toFixed(2)}" font-size="${co}" font-family="Times New Roman, serif"${nghieng ? ' font-style="italic"' : ''} fill="#111" stroke="none">${t}</text>`
      const loi = kiemSvg(base + daDat.map((o) => o.tx).join('') + tx)
      if (!loi.some((l) => l.startsWith(`"${t}"`))) return { tx, c: [P(x, y - h), P(x + w, y + 4)] }
    }
  }
  throw new Error(`Không đặt được tên "${t}"`)
}
// tên các điểm: ra xa tâm hình; ghi chú pref riêng qua ghiDe = { X: góc }
function xong(ten, M, tamPts, base, dsTen, extra = []) {
  const tam = P(tamPts.reduce((s, p) => s + p.x, 0) / tamPts.length, tamPts.reduce((s, p) => s + p.y, 0) / tamPts.length)
  const daDat = []
  for (const [t, p, pref, op] of dsTen) {
    const pr = pref ?? (Math.atan2(-(p.y - tam.y), p.x - tam.x) * 180 / Math.PI)
    daDat.push(dat(base, daDat, p, t, pr, op))
  }
  const loi = kiemSvg(base + daDat.map((o) => o.tx).join(''))
  console.log(`kiemSvg ${ten}: ${loi.length ? 'CÒN ĐÈ ' + JSON.stringify(loi) : 'sạch'}`)
  if (loi.length) process.exit(1)
  const all = [...Object.values(M), ...daDat.flatMap((o) => o.c), ...extra]
  hinh(ten, all, [base, ...daDat.map((o) => o.tx)])
}

// ═════ HHB001516 ═════
{
  const A = P(70, 215), B = P(70, 70), C = P(70 + 215, 215)     // vuông tại A: AB đứng (170), AC ngang (250)
  const D = inter(B, bisector(B, A, C, 100), A, C)
  const E = along(B, C, dist(B, A))
  const CE = dist(C, E), F = P(A.x, A.y + CE)                     // tia đối AB (xuống dưới A), AF = CE
  const M = inter(E, rot(A, E, 90), A, C)
  ok('1 vuông tại A', eq(dotp(sub(B, A), sub(C, A)), 0))
  ok('1 AB đứng, AC ngang', B.x === A.x && C.y === A.y && B.y < A.y && C.x > A.x)
  ok('1 AB ≠ AC (không vuông cân)', Math.abs(dist(A, B) - dist(A, C)) > 40)
  ok('1 D ∈ AC, BD phân giác ∠ABC', eq(D.y, A.y) && D.x > A.x && D.x < C.x && eq(goc(B, A, D), goc(B, D, E)) && eq(goc(B, A, D) * 2, goc(B, A, C)))
  ok('1 E ∈ tia BC, BE = BA, E nằm giữa B,C', thang(B, E, C) && eq(dist(B, E), dist(B, A)) && dist(B, E) < dist(B, C))
  ok('1 F ∈ tia đối AB, AF = CE', thang(B, A, F) && F.y > A.y && eq(dist(A, F), dist(C, E)))
  ok('1 EM ⊥ EA, M ∈ AC', eq(dotp(sub(M, E), sub(A, E)), 0) && eq(M.y, A.y))
  ok('1 (kiểm, KHÔNG vẽ) DA = DE, M đối xứng A qua D (DM = DE)', eq(dist(D, A), dist(D, E)) && eq(dist(D, M), dist(D, E)))
  ok('1 (kiểm, KHÔNG vẽ) EM ∥ BD', eq((M.x - E.x) * (D.y - B.y), (M.y - E.y) * (D.x - B.x)))
  ok('1 (kiểm, KHÔNG nối) F, D, E thẳng hàng', thang(F, D, E))
  const base = [
    seg(B, A), seg(A, F), seg(A, M), seg(B, C), seg(B, D), seg(D, E), seg(A, E), seg(E, M),
    rightAngle(A, B, C, 14), rightAngle(E, A, M, 12),
    angleMark(B, A, D, 34), angleMark(B, D, E, 44),
    tick(B, A, 1), tick(B, E, 1), tick(A, F, 2), tick(E, C, 2),
    pts(A, B, C, D, E, F, M),
  ].join('')
  xong('HHB001516', { A, B, C, D, E, F, M }, [A, B, C, F], base,
    [['A', A, 200], ['B', B, 110], ['C', C, 0], ['D', D, 270], ['E', E, 60], ['F', F, 270], ['M', M, 300]])
}


// ═════ HHB001517 ═════
{
  const BI = 105, AI = BI / Math.tan(40 * Math.PI / 180)           // ∠BEI = 40° với BE = AI ⇒ BI/AI = tan40° (giải ra rồi dựng đúng)
  const I = P(160, 200), B = P(I.x - BI, I.y), C = P(I.x + BI, I.y), A = P(I.x, I.y - AI)
  const D = doiXung(A, I)
  const E = P(B.x, B.y + AI)                                        // BE ⊥ BC tại B, cùng phía D (dưới BC), BE = AI
  const O = mid(B, I)
  ok('2 AB = AC', eq(dist(A, B), dist(A, C)))
  ok('2 I trung điểm BC', eq(dist(I, B), dist(I, C)) && thang(B, I, C))
  ok('2 D ∈ tia đối IA, IA = ID', thang(A, I, D) && eq(dist(I, A), dist(I, D)) && D.y > I.y)
  ok('2 BE ⊥ BC, E cùng phía D, BE = AI', eq(dotp(sub(E, B), sub(C, B)), 0) && E.y > B.y && eq(dist(B, E), dist(A, I)))
  ok('2 O trung điểm BI', eq(dist(O, B), dist(O, I)) && thang(B, O, I))
  ok('2 ∠BEI = 40°', eq(goc(E, B, I), 40, 1e-6))
  ok('2 tam giác ABC nhọn', goc(A, B, C) < 90 && goc(B, A, C) < 90)
  ok('2 (kiểm, KHÔNG nối) A, O, E thẳng hàng', thang(A, O, E))
  ok('2 (kiểm, KHÔNG vẽ) ∠ACB = 50°', eq(goc(C, A, B), 50, 1e-6))
  const base = [
    seg(A, B), seg(A, C), seg(B, C), seg(A, D), seg(B, E), seg(E, I),
    rightAngle(B, E, C, 13), angleMark(E, B, I, 50),
    tick(A, B, 1), tick(A, C, 1), tick(A, I, 3), tick(I, D, 3), tick(B, E, 3),
    tick(B, O, 4, 0.75), tick(O, I, 4, 0.25),
    pts(A, B, C, D, E, I, O),
  ].join('')
  const g40 = bisector(E, B, I, 78)
  xong('HHB001517', { A, B, C, D, E, I, O }, [A, B, C, D, E], base,
    [['A', A, 90], ['B', B, 160], ['C', C, 20], ['D', D, 270], ['E', E, 200], ['I', I, 300], ['O', O, 100],
     ['40°', g40, 20, { co: 20, nghieng: false }]])
}

// ═════ HHB001518 ═════
{
  const O = P(230, 190)
  const A = ray(O, 15, 165), B = ray(O, 80, 125), C = doiXung(A, O), D = doiXung(B, O)
  const H = lerp(O, A, 0.35)
  const K = inter(D, P(D.x + (H.x - B.x), D.y + (H.y - B.y)), O, C)
  const M = lerp(B, A, 0.4), N = lerp(D, C, 0.4)
  ok('3 tam giác OAB nhọn', goc(O, A, B) < 90 && goc(A, O, B) < 90 && goc(B, O, A) < 90)
  ok('3 C ∈ tia đối OA, OC = OA', thang(A, O, C) && eq(dotp(sub(A, O), sub(C, O)) < 0 ? 1 : 0, 1) && eq(dist(O, C), dist(O, A)))
  ok('3 D ∈ tia đối OB, OD = OB', thang(B, O, D) && dotp(sub(B, O), sub(D, O)) < 0 && eq(dist(O, D), dist(O, B)))
  ok('3 H ∈ đoạn OA, H không trùng điểm đặc biệt', thang(O, H, A) && dist(O, H) < dist(O, A) && Math.abs(dist(O, H) - dist(O, A) / 2) > 20)
  ok('3 DK ∥ BH', eq((K.x - D.x) * (H.y - B.y), (K.y - D.y) * (H.x - B.x), 1e-5))
  ok('3 K ∈ OC', thang(O, K, C) && dotp(sub(K, O), sub(C, O)) > 0)
  ok('3 M ∈ đoạn AB (tia AB và tia BA), N ∈ đoạn DC', thang(A, M, B) && thang(D, N, C) && dist(A, M) + dist(M, B) - dist(A, B) < 1e-6)
  ok('3 BM = DN', eq(dist(B, M), dist(D, N)))
  ok('3 (kiểm, KHÔNG nối) M, O, N thẳng hàng', thang(M, O, N))
  ok('3 (kiểm, KHÔNG vẽ) BH = DK', eq(dist(B, H), dist(D, K)))
  const base = [
    seg(A, C), seg(B, D), seg(A, B), seg(C, D), seg(B, H), seg(D, K),
    tick(O, A, 1, 0.8), tick(O, C, 1, 0.8), tick(O, B, 2), tick(O, D, 2), tick(B, M, 3), tick(D, N, 3),
    chev(B, H), chev(K, D),
    pts(O, A, B, C, D, H, K, M, N),
  ].join('')
  xong('HHB001518', { O, A, B, C, D, H, K, M, N }, [O, A, B, C, D], base,
    [['O', O, 190], ['A', A, 20], ['B', B, 90], ['C', C, 200], ['D', D, 270], ['H', H, 300], ['K', K, 60], ['M', M, 60], ['N', N, 250]])
}

// ═════ HHB002004 ═════
{
  const B = P(60, 300), C = P(320, 300), A = P(190, 90)
  const D = inter(A, bisector(A, B, C, 100), B, C)
  const K = P(C.x, A.y), I = mid(A, C)
  const X = P(C.x, K.y - 40), Y = P(K.x + 45, K.y)
  ok('4 AB = AC', eq(dist(A, B), dist(A, C)))
  ok('4 AD phân giác ∠A, D ∈ BC', eq(goc(A, B, D), goc(A, D, C)) && eq(D.y, B.y) && D.x > B.x && D.x < C.x)
  ok('4 Cx ⊥ BC, cùng nửa mặt phẳng với A', eq(X.x, C.x) && X.y < C.y && A.y < B.y)
  ok('4 Ay ∥ BC, về phía C của AB', eq(Y.y, A.y) && Y.x > A.x)
  ok('4 K = Ay ∩ Cx', eq(K.x, C.x) && eq(K.y, A.y))
  ok('4 I trung điểm AC', eq(dist(I, A), dist(I, C)) && thang(A, I, C))
  ok('4 (kiểm, KHÔNG nối) D, I, K thẳng hàng và ID = IK', thang(D, I, K) && eq(dist(I, D), dist(I, K)))
  ok('4 (kiểm, KHÔNG vẽ) AD ⊥ BC', eq(dotp(sub(A, D), sub(C, B)), 0, 1e-6))
  const base = [
    seg(A, B), seg(A, C), seg(B, C), seg(A, D), seg(C, X), seg(A, Y),
    rightAngle(C, B, K, 13), angleMark(A, B, D, 32), angleMark(A, D, C, 42),
    angleMark(B, A, C, 32), angleMark(C, A, B, 32), tick(A, I, 2), tick(I, C, 2, 0.4),
    chev(A, Y, 0.35), chev(B, D, 0.4),
    pts(A, B, C, D, K, I),
  ].join('')
  xong('HHB002004', { A, B, C, D, K, I, X, Y }, [A, B, C, K], base,
    [['A', A, 150], ['B', B, 200], ['C', C, 300], ['D', D, 270], ['K', K, 45], ['I', I, 0],
     ['x', X, 90], ['y', Y, 20]])
}

// ═════ HHB002005 ═════
{
  const AM = 150, th = 40 * Math.PI / 180
  const A = P(290, 70), M = P(290, 70 + AM), B = P(290 - AM * Math.tan(th), M.y), C = P(290 + AM * Math.tan(th), M.y)
  const vAB = sub(B, A)
  const P_ = inter(M, P(M.x - vAB.y, M.y + vAB.x), A, P(A.x - 100, A.y))
  const Q = reflect_(P_, A, M)
  const E = foot(M, A, B), F = foot(M, A, C)
  const T0 = P(P_.x - 40, A.y)
  ok('5 AB = AC', eq(dist(A, B), dist(A, C)))
  ok('5 tam giác nhọn, A trên BC ngang', goc(A, B, C) < 90 && goc(B, A, C) < 90 && A.y < B.y && B.y === C.y)
  ok('5 AM phân giác ∠BAC, M ∈ BC', eq(goc(A, B, M), goc(A, M, C)) && thang(B, M, C))
  const Z = P(A.x + (A.x - C.x), A.y + (A.y - C.y))                // tia đối AC
  ok('5 At phân giác góc ngoài ∠BAz, cùng phía B so với AC', eq(goc(A, B, P_), goc(A, P_, Z), 1e-6) && (P_.x - A.x) * (B.x - A.x) > 0)
  ok('5 MP ⊥ AB, P ∈ At', eq(dotp(sub(P_, M), sub(B, A)), 0, 1e-6) && eq(P_.y, A.y))
  ok('5 MQ ⊥ AC, MQ = MP', eq(dotp(sub(Q, M), sub(C, A)), 0, 1e-6) && eq(dist(M, Q), dist(M, P_)))
  ok('5 P, Q khác phía AM', (P_.x - A.x) * (Q.x - A.x) < 0)
  ok('5 (kiểm, KHÔNG nối) A trung điểm PQ; At ∥ BC', thang(P_, A, Q) && eq(dist(A, P_), dist(A, Q)) && eq(P_.y, B.y - AM))
  const base = [
    seg(A, B), seg(A, C), seg(B, C), seg(A, M), seg(A, T0), seg(M, P_), seg(M, Q),
    angleMark(A, B, M, 30), angleMark(A, M, C, 40),
    rightAngle(E, A, M, 11), rightAngle(F, A, M, 11),
    tick(A, B, 1, 0.45), tick(A, C, 1, 0.45), tick(M, P_, 2, 0.55), tick(M, Q, 2, 0.55),
    pts(A, B, C, M, P_, Q),
  ].join('')
  xong('HHB002005', { A, B, C, M, P_, Q, T0 }, [A, B, C, M], base,
    [['A', A, 90], ['B', B, 200], ['C', C, 340], ['M', M, 270], ['P', P_, 120], ['Q', Q, 60], ['t', T0, 160]])
}
function reflect_(p, a, b) { const h = foot(p, a, b); return P(2 * h.x - p.x, 2 * h.y - p.y) }

await xuatTat(dir)
console.log(`Số phép kiểm dữ kiện: ${SOKIEM}`)
