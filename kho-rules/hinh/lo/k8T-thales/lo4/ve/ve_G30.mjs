// ve_G30.mjs — hình VHB2 §16: VD37, VD38, BT 229–237 (trạm G30).
// Chạy từ thư mục repo:  node <TH>/ve/ve_G30.mjs   → <TH>/hinh_G30/*.svg + *.png
import { P, seg, segDash, tick, angleMark, rightAngle, dot, label, labelOut, num, bien, lerp, mid, inter, foot, trongTam, hinh, xuatTat, add, vec, mul, dist, goc, angleText }
  from 'file:///C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/scripts/anh/ve_hinh_lib.mjs'

const OUT = 'C:/Users/WBPC/AppData/Local/Temp/claude/s/697065144413/scratchpad/h8t4/hinh_G30'
const sub = (a, b) => P(a.x - b.x, a.y - b.y)
const unit = (v) => { const l = Math.hypot(v.x, v.y); return P(v.x / l, v.y / l) }
const diem = (pts) => pts.map(dot).join('')
const lb = (p, t, from, d = 20) => labelOut(p, t, from, d)
const near = (a, b, e = 0.05, m = 'sai dữ kiện') => console.assert(Math.abs(a - b) < e, m, a, b)
const OPT = { pad: 44, padDuoi: 52 }
const DO = (s) => `<g stroke="#d1495b">${s}</g>`                 // nét thêm của lời giải (đứt, đỏ)
const dut = (a, b) => DO(segDash(a, b))
// y toán học hướng LÊN → toạ độ màn hình
const mk = (k, ox, oy) => (x, y) => P(ox + k * x, oy - k * y)
// ký hiệu song song: n dấu ">" tại trung điểm đoạn ab
function chev(a, b, n = 1) {
  const m = mid(a, b), u = unit(sub(b, a)), nr = P(-u.y, u.x); let s = ''
  for (let i = 0; i < n; i++) {
    const c = add(m, mul(u, (i - (n - 1) / 2) * 8)), tip = add(c, mul(u, 4)), w1 = add(add(c, mul(u, -3)), mul(nr, 5)), w2 = add(add(c, mul(u, -3)), mul(nr, -5))
    s += seg(w1, tip) + seg(tip, w2)
  }
  return s
}
// chữ đứng / nghiêng cạnh một cạnh, lệch ra xa điểm `from`
function sNum(a, b, t, from, d = 18, size = 20, nghieng = false) {
  const m = mid(a, b), v = sub(foot(from, a, b), from), l = Math.hypot(v.x, v.y) || 1
  const p = P(m.x + v.x / l * d, m.y + v.y / l * d)
  return nghieng ? bien(p, t, 0, size * 0.34, size) : num(p, t, 0, size * 0.34, size)
}
// đường ghi kích thước (mũi tên mảnh) dưới đoạn ab, chữ t
function dim(a, b, t, from, off = 30, size = 20) {
  const m = mid(a, b), v = sub(foot(from, a, b), from), l = Math.hypot(v.x, v.y) || 1, n = P(v.x / l, v.y / l)
  const a2 = add(a, mul(n, off)), b2 = add(b, mul(n, off)), u = unit(sub(b2, a2))
  const e = (p) => { const nn = P(-u.y, u.x); return seg(add(p, mul(nn, 5)), add(p, mul(nn, -5))) }
  return seg(a2, b2) + e(a2) + e(b2) + num(add(mid(a2, b2), mul(n, 18)), t, 0, size * 0.34, size)
}

// ═══════════════ VD37 — tam giác ABC, AD phân giác, tia Cx: ∠DCx = ∠BAD, I = AD ∩ Cx ═══════════════
{
  const S = mk(44, 70, 220)
  const B = S(0, 0), C = S(7, 0)
  const cc = 5, bb = 6, a = 7
  const x = (cc * cc + a * a - bb * bb) / (2 * a), y = Math.sqrt(cc * cc - x * x)
  const A = S(x, y)
  const D = lerp(B, C, cc / (cc + bb))
  const gA = goc(A, B, D)
  // tia Cx: quay tia CB một góc gA về phía dưới BC (màn hình: y hướng xuống ⇒ thử hai dấu)
  const dirCB = unit(sub(B, C))
  const rotv = (v, deg) => { const t = deg * Math.PI / 180; return P(v.x * Math.cos(t) - v.y * Math.sin(t), v.x * Math.sin(t) + v.y * Math.cos(t)) }
  let X = null
  for (const s of [1, -1]) { const q = add(C, mul(rotv(dirCB, s * gA), 100)); if (q.y > C.y) X = q }
  const I = inter(A, D, C, X)
  near(goc(C, D, I), gA, 0.01, '∠DCx=∠BAD'); near(goc(A, B, D), goc(A, D, C), 0.01, 'AD phân giác')
  near(dist(A, D) * dist(D, I), dist(B, D) * dist(D, C), 1e-6 * 1e5, 'AD.DI=mn')
  const Cx = add(C, mul(unit(sub(I, C)), dist(C, I) + 34))
  const G = trongTam([A, B, C])
  const base = [seg(A, B), seg(B, C), seg(C, A), seg(A, I), seg(C, Cx), angleMark(A, B, D, 34, 1), angleMark(A, D, C, 42, 1), angleMark(C, D, I, 36, 1)]
  const lab = [lb(A, 'A', G, 20), lb(B, 'B', G, 24), lb(C, 'C', G, 24), label(D, 'D', 15, -10), label(I, 'I', 16, 16), label(Cx, 'x', -12, 14),
    sNum(A, B, 'c', C, 16, 22, true), sNum(A, C, 'b', B, 16, 22, true), sNum(B, D, 'm', A, 16, 22, true), sNum(D, C, 'n', A, 16, 22, true)]
  hinh('VHB2-VD37', [A, B, C, I, Cx], [base, diem([A, B, C, D, I]), lab], OPT)
}

// ═══════════════ VD38 — hình thang EFGH nội tiếp hình bình hành ABCD ═══════════════
{
  const S = mk(52, 100, 250)
  const A = S(1.5, 4.2), B = S(7.2, 4.2), D = S(0, 0.2), C = add(B, vec(A, D))
  const E = lerp(A, D, 0.3), G = lerp(B, C, 0.45), H = lerp(D, C, 0.4)
  const F = inter(A, B, E, add(E, vec(H, G)))
  console.assert(Math.abs((G.x - H.x) * (F.y - E.y) - (G.y - H.y) * (F.x - E.x)) < 1e-6, 'EF∥GH')
  const O = inter(E, G, F, H)
  const M = inter(A, D, G, H)
  const Gc = trongTam([A, B, C, D])
  // vị trí: D giữa A và M, H giữa M và G
  console.assert((D.x - A.x) * (M.x - D.x) > 0, 'D giữa A, M'); console.assert((H.x - M.x) * (G.x - H.x) > 0, 'H giữa M, G')
  const ch = [seg(A, B), seg(B, C), seg(C, D), seg(D, A), seg(E, F), seg(F, G), seg(G, H), seg(H, E), seg(E, G), seg(F, H), chev(E, F, 1), chev(H, G, 1)]
  const lab = [lb(A, 'A', Gc, 22), lb(B, 'B', Gc, 22), lb(C, 'C', Gc, 22), lb(D, 'D', Gc, 22), lb(E, 'E', Gc, 20), lb(F, 'F', Gc, 20), lb(G, 'G', Gc, 20), lb(H, 'H', Gc, 20),
    label(O, 'O', 17, -6)]
  hinh('VHB2-VD38', [A, B, C, D], [ch, diem([A, B, C, D, E, F, G, H, O]), lab], OPT)
  // hình lời giải: M = AD ∩ GH, đường AC (kết luận) đứt
  const lab2 = [...lab.slice(0, 7), label(H, 'H', 16, 22), label(O, 'O', 17, -6), lb(M, 'M', Gc, 22)]
  hinh('VHB2-VD38_lg', [A, B, C, D, M], [ch, dut(D, M), dut(H, M), dut(A, C), diem([A, B, C, D, E, F, G, H, O, M]), lab2,
    angleMark(E, A, F, 30, 1), angleMark(G, C, H, 30, 1), angleMark(E, A, O, 44, 2), angleMark(G, C, O, 44, 2)], OPT)
}

// ═══════════════ 229 — tứ giác ABCD: AB=4, BC=20, CD=25, DA=8, BD=10 ═══════════════
{
  const S = mk(17, 60, 160)
  const D = S(0, 0), C = S(25, 0)
  const xB = (100 - 400 + 625) / 50, yB = Math.sqrt(100 - xB * xB)
  const B = S(xB, yB), A = S(xB - 4, yB)
  near(dist(A, B) / 17, 4, 1e-6, 'AB'); near(dist(B, C) / 17, 20, 1e-6, 'BC'); near(dist(A, D) / 17, 8, 1e-6, 'AD'); near(dist(B, D) / 17, 10, 1e-6, 'BD')
  const G = trongTam([A, B, C, D])
  const lab = [lb(A, 'A', G, 22), lb(B, 'B', G, 22), lb(C, 'C', G, 22), lb(D, 'D', G, 22),
    sNum(A, B, '4', G, 16), sNum(B, C, '20', G, 18), sNum(C, D, '25', G, 18), sNum(D, A, '8', G, 16), sNum(B, D, '10', A, 16)]
  hinh('VHB2-229', [A, B, C, D], [seg(A, B), seg(B, C), seg(C, D), seg(D, A), seg(B, D), diem([A, B, C, D]), lab], OPT)
}

// ═══════════════ 230 — hai tam giác: ABC (8, 12, 18) và DEF (27, 18, 12) ═══════════════
{
  const k = 8.2, S1 = mk(k, 40, 190), S2 = mk(k, 40 + 18 * k + 95, 190)
  // ABC: đáy AC = 18, AB = 8, BC = 12
  const A = S1(0, 0), Cc = S1(18, 0), xB = (64 + 324 - 144) / 36, B = S1(xB, Math.sqrt(64 - xB * xB))
  // DEF: đáy DE = 27, DF = 12, EF = 18
  const D = S2(0, 0), E = S2(27, 0), xF = (144 + 729 - 324) / 54, F = S2(xF, Math.sqrt(144 - xF * xF))
  const g1 = trongTam([A, B, Cc]), g2 = trongTam([D, E, F])
  near(dist(A, B) / k, 8, 1e-6, 'AB'); near(dist(B, Cc) / k, 12, 1e-6, 'BC'); near(dist(A, Cc) / k, 18, 1e-6, 'CA')
  near(dist(D, E) / k, 27, 1e-6, 'DE'); near(dist(E, F) / k, 18, 1e-6, 'EF'); near(dist(D, F) / k, 12, 1e-6, 'FD')
  const lab = [lb(A, 'A', g1, 22), lb(B, 'B', g1, 22), lb(Cc, 'C', g1, 22), lb(D, 'D', g2, 22), lb(E, 'E', g2, 22), lb(F, 'F', g2, 22),
    sNum(A, B, '8', Cc, 14), sNum(B, Cc, '12', A, 16), sNum(A, Cc, '18', B, 16), sNum(D, E, '27', F, 16), sNum(E, F, '18', D, 16), sNum(D, F, '12', E, 16)]
  hinh('VHB2-230', [A, B, Cc, D, E, F], [seg(A, B), seg(B, Cc), seg(Cc, A), seg(D, E), seg(E, F), seg(F, D), diem([A, B, Cc, D, E, F]), lab], OPT)
}

// ═══════════════ 231 — a² = bc (BC=a, CA=b, AB=c); hình lời giải: ba đường cao AD, BE, CF ═══════════════
{
  const S = mk(52, 70, 260)
  const a = 6, b = 6.5, c = 36 / 6.5
  const B = S(0, 0), C = S(a, 0), x = (c * c + a * a - b * b) / (2 * a), A = S(x, Math.sqrt(c * c - x * x))
  near(a * a, b * c, 1e-9, 'a²=bc')
  const G = trongTam([A, B, C])
  const lab = [lb(A, 'A', G, 22), lb(B, 'B', G, 24), lb(C, 'C', G, 24), sNum(B, C, 'a', A, 18, 22, true), sNum(C, A, 'b', B, 16, 22, true), sNum(A, B, 'c', C, 16, 22, true)]
  const tg = [seg(A, B), seg(B, C), seg(C, A)]
  hinh('VHB2-231', [A, B, C], [tg, diem([A, B, C]), lab], OPT)
  const Dh = foot(A, B, C), Eh = foot(B, A, C), Fh = foot(C, A, B)
  console.assert(Eh.x < Math.max(A.x, C.x) + 1 && Fh.y < B.y + 1, 'chân đường cao')
  hinh('VHB2-231_lg', [A, B, C, Dh, Eh, Fh], [tg, dut(A, Dh), dut(B, Eh), dut(C, Fh),
    rightAngle(Dh, A, C, 11), rightAngle(Eh, B, C, 11), rightAngle(Fh, C, B, 11),
    diem([A, B, C, Dh, Eh, Fh]), lb(A, 'A', G, 22), lb(B, 'B', G, 24), lb(C, 'C', G, 24), lb(Dh, 'D', A, 22), lb(Eh, 'E', B, 22), lb(Fh, 'F', C, 22),
    sNum(B, C, 'a', A, 34, 22, true)], OPT)
}

// ═══════════════ 232 — AB=4, AC=6, BC=8; M trung điểm BC, D trung điểm BM ═══════════════
{
  const S = mk(44, 60, 170)
  const B = S(0, 0), C = S(8, 0), x = (16 + 64 - 36) / 16, A = S(x, Math.sqrt(16 - x * x))
  const M = lerp(B, C, 0.5), D = lerp(B, M, 0.5)
  const G = trongTam([A, B, C])
  hinh('VHB2-232', [A, B, C, P(B.x, B.y + 40)], [seg(A, B), seg(B, C), seg(C, A), seg(A, D), tick(B, D, 1, 0.5), tick(D, M, 1, 0.5), diem([A, B, C, M, D]),
    lb(A, 'A', G, 22), lb(B, 'B', G, 24), lb(C, 'C', G, 24), label(M, 'M', 4, 28), label(D, 'D', -4, 28),
    sNum(A, B, '4', C, 16), sNum(A, C, '6', B, 16), dim(B, C, '8', A, 46)], OPT)
}

// ═══════════════ 233 — AB=12, AC=18, BC=27, D ∈ BC, CD=12 ═══════════════
{
  const S = mk(15, 50, 140)
  const B = S(0, 0), C = S(27, 0), x = (144 + 729 - 324) / 54, A = S(x, Math.sqrt(144 - x * x))
  const D = lerp(C, B, 12 / 27)
  const G = trongTam([A, B, C])
  hinh('VHB2-233', [A, B, C, P(B.x, B.y + 56)], [seg(A, B), seg(B, C), seg(C, A), seg(A, D), diem([A, B, C, D]),
    lb(A, 'A', G, 22), lb(B, 'B', G, 24), lb(C, 'C', G, 24), label(D, 'D', 0, 28),
    sNum(A, B, '12', C, 16), sNum(A, C, '18', B, 16), sNum(D, C, '12', A, 20), dim(B, C, '27', A, 56)], OPT)
}

// ═══════════════ 234 — AB=4, AC=5, BC=6; hình lời giải: E trên tia đối của tia AB, AE=AC ═══════════════
{
  const S = mk(40, 70, 330)
  const B = S(0, 0), C = S(6, 0), x = (16 + 36 - 25) / 12, A = S(x, Math.sqrt(16 - x * x))
  const E = add(A, mul(vec(B, A), 5 / 4))
  near(dist(A, E) / 40, 5, 1e-6, 'AE'); near(dist(A, C) / 40, 5, 1e-6, 'AC')
  const G = trongTam([A, B, C])
  const tg = [seg(A, B), seg(B, C), seg(C, A)]
  const so = [sNum(A, B, '4', C, 16), sNum(A, C, '5', B, 16), sNum(B, C, '6', A, 18)]
  hinh('VHB2-234', [A, B, C], [tg, diem([A, B, C]), lb(A, 'A', G, 22), lb(B, 'B', G, 24), lb(C, 'C', G, 24), so], OPT)
  hinh('VHB2-234_lg', [A, B, C, E], [tg, seg(B, A), dut(A, E), dut(E, C), tick(A, C, 1, 0.5), tick(A, E, 1, 0.5),
    angleMark(C, A, B, 30, 1), angleMark(C, A, E, 38, 1), angleMark(E, A, C, 34, 1),
    diem([A, B, C, E]), lb(A, 'A', G, 22), lb(B, 'B', G, 24), lb(C, 'C', G, 24), lb(E, 'E', G, 22), so.slice(0, 1), sNum(B, C, '6', A, 18)], OPT)
}

// ═══════════════ 235 — hình thoi ABCD cạnh a, Â = 60°; đường thẳng qua C cắt AB, AD tại M, N ═══════════════
{
  const k = 56, S = mk(k, 60, 330)
  const a = 3, s3 = Math.sqrt(3)
  const A = S(0, 0), D = S(a, 0), B = S(a / 2, a * s3 / 2), C = S(1.5 * a, a * s3 / 2)
  const bm = 3.6, dn = a * a / bm
  const M = add(B, P(bm * Math.cos(Math.PI / 3) * k, -bm * Math.sin(Math.PI / 3) * k)), N = S(a + dn, 0)
  const cr = (M.x - C.x) * (N.y - C.y) - (M.y - C.y) * (N.x - C.x); near(cr / k / k, 0, 1e-6, 'M, C, N thẳng hàng')
  const K = inter(B, N, D, M)
  const G = trongTam([A, B, C, D])
  const thoi = [seg(A, B), seg(B, C), seg(C, D), seg(D, A), tick(A, B, 1, 0.5), tick(B, C, 1, 0.5), tick(C, D, 1, 0.5), tick(D, A, 1, 0.5)]
  const duong = [seg(A, M), seg(A, N), seg(M, N)]
  const goc60 = [angleMark(A, B, D, 30, 1), num(P(A.x + 56, A.y - 14), '60°', 0, 0, 19)]
  const lab = [lb(A, 'A', P(A.x + 40, A.y - 30), 22), lb(B, 'B', G, 22), lb(C, 'C', G, 24), lb(D, 'D', G, 22), lb(M, 'M', G, 22), lb(N, 'N', G, 22)]
  hinh('VHB2-235', [A, B, C, D, M, N], [thoi, seg(B, M), seg(D, N), seg(C, M), seg(C, N), goc60, diem([A, B, C, D, M, N]), lab], OPT)
  // hình ý b: thêm BN, DM, K; BD kẻ thêm (đứt)
  hinh('VHB2-235_b_lg', [A, B, C, D, M, N], [thoi, seg(B, M), seg(D, N), seg(C, M), seg(C, N), seg(B, N), seg(D, M), dut(B, D), goc60,
    angleMark(B, M, D, 22, 1), angleMark(D, B, N, 22, 1), angleMark(M, B, D, 30, 2), angleMark(B, D, N, 30, 2),
    diem([A, B, C, D, M, N, K]), lab, label(K, 'K', 17, -4)], OPT)
}

// ═══════════════ 236 — AB < AC, AD phân giác, trung trực AD cắt BC tại K ═══════════════
{
  const S = mk(52, 120, 270)
  const A = S(-1, Math.sqrt(15)), B = S(0, 0), C = S(6, 0), D = S(2, 0), K = S(-2, 0)
  near(dist(A, B) / 52, 4, 1e-6, 'AB'); near(dist(A, C) / 52, 8, 1e-6, 'AC'); near(dist(K, A), dist(K, D), 1e-6, 'KA=KD')
  const I = mid(A, D)
  near((D.x - A.x) * (K.x - I.x) + (D.y - A.y) * (K.y - I.y), 0, 1e-6, 'KI ⟂ AD')
  const G = trongTam([A, B, C])
  const lab = [lb(A, 'A', G, 22), label(B, 'B', 4, 30), lb(C, 'C', G, 24), label(D, 'D', 4, 30), label(K, 'K', 0, 30)]
  hinh('VHB2-236', [A, B, C, K], [seg(A, B), seg(B, C), seg(C, A), seg(A, D), seg(K, B), seg(K, I), seg(I, A), tick(A, I, 1, 0.5), tick(I, D, 1, 0.5),
    rightAngle(I, A, K, 11), angleMark(A, B, D, 34, 1), angleMark(A, D, C, 44, 1), diem([A, B, C, D, K]), lab], OPT)
}

// ═══════════════ 237 — AB ≤ AC, AD phân giác, tia Dx: ∠CDx = ∠BAC, Dx cắt AC tại E ═══════════════
{
  const S = mk(52, 60, 260)
  const ab = 5, ac = 7, bc = 8
  const B = S(0, 0), C = S(bc, 0), x = (ab * ab + bc * bc - ac * ac) / (2 * bc), A = S(x, Math.sqrt(ab * ab - x * x))
  const D = lerp(B, C, ab / (ab + ac)), alpha = goc(A, B, C)
  const rotv = (v, deg) => { const t = deg * Math.PI / 180; return P(v.x * Math.cos(t) - v.y * Math.sin(t), v.x * Math.sin(t) + v.y * Math.cos(t)) }
  let E = null
  for (const s of [1, -1]) { const X = add(D, mul(rotv(unit(sub(C, D)), s * alpha), 100)); if (X.y < D.y) E = inter(D, X, A, C) }
  near(goc(D, C, E), alpha, 0.01, '∠CDx=∠BAC'); near(dist(D, E), dist(D, B), 1e-6, 'DE=DB (kiểm, không vẽ dấu)')
  const Dx = add(D, mul(unit(sub(E, D)), dist(D, E) + 36))
  const G = trongTam([A, B, C])
  hinh('VHB2-237', [A, B, C, Dx], [seg(A, B), seg(B, C), seg(C, A), seg(A, D), seg(D, Dx),
    angleMark(A, B, D, 34, 1), angleMark(A, D, C, 42, 1), angleMark(A, B, C, 56, 2), angleMark(D, C, E, 34, 2),
    diem([A, B, C, D, E]), lb(A, 'A', G, 22), lb(B, 'B', G, 24), lb(C, 'C', G, 24), label(D, 'D', -2, 28), label(E, 'E', 16, -4), label(Dx, 'x', 14, 4)], OPT)
}

await xuatTat(OUT)
