// ve_G33.mjs — hình VHB2 §17 (VD39, VD40, 257–264, 267a). Trạm G33.  Chạy từ repo:  node <TH>/ve/ve_G33.mjs   → <TH>/hinh_G33/
// Tên điểm đặt bằng bộ chọn chỗ tự viết (thử nhiều hướng × khoảng cách, tránh mọi đoạn / điểm / chữ đã có) — rồi chạy kiem_nhan.mjs làm cổng.
import { P, seg, segDash, tick, angleMark, rightAngle, dot, label, num, lerp, mid, inter, foot, dist, hinh, xuatTat }
  from 'file:///C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/scripts/anh/ve_hinh_lib.mjs'
import { doanCatKhung } from 'file:///C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/scripts/anh/nhan_khong_de.mjs'

const OUT = 'C:/Users/WBPC/AppData/Local/Temp/claude/s/697065144413/scratchpad/h8t4/hinh_G33'
let LOI = 0
const near = (a, b, m, e = 1e-6) => { if (Math.abs(a - b) > e * Math.max(1, Math.abs(a), Math.abs(b))) { LOI++; console.log('SAI dữ kiện:', m, a, b) } }
const ok = (c, m) => { if (!c) { LOI++; console.log('SAI dữ kiện:', m) } }
const V = (a, b) => P(b.x - a.x, b.y - a.y)
const unitv = (v) => { const l = Math.hypot(v.x, v.y); return P(v.x / l, v.y / l) }
const addv = (a, v, k = 1) => P(a.x + v.x * k, a.y + v.y * k)
const dotp = (u, v) => u.x * v.x + u.y * v.y
const crs = (u, v) => u.x * v.y - u.y * v.x
const H2 = (n, pts, body, o) => hinh(n, pts, body.flat(Infinity), o)
const RED = (s) => `<g stroke="#d1495b">${s}</g>`

// ───────── cảnh: ghi nhận đoạn / điểm / chữ để đặt tên điểm không đè ─────────
const CO = 26
const BR = (t) => [...t].reduce((s, ch) => s + CO * (/[A-Z]/.test(ch) ? 0.68 : /[a-z0-9]/.test(ch) ? 0.5 : /['′’]/.test(ch) ? 0.28 : 0.5), 0)
function Canh() {
  const S = [], D = [], N = [], B = []
  const lap = (a, b, c) => { S.push([[a.x, a.y], [b.x, b.y]]) }
  const h = {
    s(a, b) { lap(a, b); return seg(a, b) },
    d(a, b) { lap(a, b); return RED(segDash(a, b)) },
    ra(v, p, q, s = 12) { const u1 = unitv(V(v, p)), u2 = unitv(V(v, q)); const a = addv(v, u1, s), b = addv(v, u2, s), c = addv(a, u2, s); lap(a, c); lap(c, b); return rightAngle(v, p, q, s) },
    tk(a, b, n = 1, t = 0.5) { return tick(a, b, n, t) },
    num(p, t, dx = 0, dy = 0, size = 22) { const w = t.length * size * 0.5; B.push({ x0: p.x + dx - w / 2, x1: p.x + dx + w / 2, y0: p.y + dy - size * 0.72, y1: p.y + dy + size * 0.18 }); return num(p, t, dx, dy, size) },
    pt(p, ten, pref = null) { D.push([p.x, p.y]); if (ten) N.push({ p, ten, pref }); return dot(p) },
    khoang(p, t) { D.push([p.x, p.y]); },
    ten() {
      const tam = P(D.reduce((s, p) => s + p[0], 0) / D.length, D.reduce((s, p) => s + p[1], 0) / D.length)
      const dat = [], out = []
      const trong = (p, k, e) => p[0] >= k.x0 - e && p[0] <= k.x1 + e && p[1] >= k.y0 - e && p[1] <= k.y1 + e
      const chong = (a, b, e = 2) => !(a.x1 + e < b.x0 || b.x1 + e < a.x0 || a.y1 + e < b.y0 || b.y1 + e < a.y0)
      for (const n of N) {
        const w = BR(n.ten), hh = CO * 0.9
        const g0 = n.pref != null ? n.pref * Math.PI / 180 : Math.atan2(-(n.p.y - tam.y), n.p.x - tam.x)
        let tot = null, nhat = null, nhatLoi = 1e9
        outer: for (const kc of [8, 11, 15, 20, 26, 33]) {
          for (let i = 0; i < 24; i++) {
            const lech = Math.ceil(i / 2) * (i % 2 ? 1 : -1) * Math.PI / 12
            const g = g0 + lech, u = [Math.cos(g), -Math.sin(g)]
            const cx = n.p.x + u[0] * (kc + w / 2 * Math.abs(u[0])), cy = n.p.y + u[1] * (kc + hh / 2 * Math.abs(u[1]))
            const k = { x0: cx - w / 2, x1: cx + w / 2, y0: cy - hh / 2, y1: cy + hh / 2 }
            let loi = 0
            loi += S.filter(([a, b]) => doanCatKhung(a, b, k, 3)).length
            loi += D.filter((d) => (d[0] !== n.p.x || d[1] !== n.p.y) && trong(d, k, 6)).length
            loi += trong([n.p.x, n.p.y], k, 6) ? 1 : 0
            loi += dat.concat(B).filter((o) => chong(o, k)).length
            if (loi === 0) { tot = { cx, cy, k }; break outer }
            if (loi < nhatLoi) { nhatLoi = loi; nhat = { cx, cy, k } }
          }
        }
        const c = tot ?? nhat
        if (!tot) console.log(`⚠ tên "${n.ten}" chưa có chỗ trống hoàn toàn (còn ${nhatLoi} va chạm)`)
        dat.push(c.k)
        out.push(label(P(c.cx, c.cy + CO * 0.27), n.ten, 0, 0))
      }
      return out
    },
  }
  return h
}
const tong = (t) => t // giữ chỗ

// ═══════════════ VD39: ΔABC vuông tại A, AH ⊥ BC; AB=7,5 · AC=10 · BC=12,5 (chu vi AHB=18, AHC=24) ═══════════════
{
  const k = 30, S = (x, y) => P(100 + k * x, 300 - k * y)
  const A = S(0, 0), B = S(0, 7.5), C = S(10, 0), H = foot(A, B, C)
  const p = (X, Y, Z) => dist(X, Y) + dist(Y, Z) + dist(Z, X)
  near(p(A, H, B) / k, 18, 'chu vi AHB'); near(p(A, H, C) / k, 24, 'chu vi AHC'); near(dist(B, C) / k, 12.5, 'BC')
  const c = Canh()
  H2('VHB2-VD39', [A, B, C, H], [c.s(A, B), c.s(A, C), c.s(B, C), c.s(A, H), c.ra(A, B, C), c.ra(H, A, C),
    c.pt(A, 'A'), c.pt(B, 'B'), c.pt(C, 'C'), c.pt(H, 'H'), c.ten()])
}

// ═══════════════ VD40: ΔABH vuông tại H, AB=20, BH=12, C ∈ tia đối HB, AC=5/3 AH ═══════════════
{
  const k = 12, S = (x, y) => P(200 + k * x, 250 - k * y)
  const H = S(0, 0), B = S(-12, 0), A = S(0, 16), C = S(64 / 3, 0)
  near(dist(A, B) / k, 20, 'AB'); near(dist(A, C) / dist(A, H), 5 / 3, 'AC/AH')
  const c = Canh()
  H2('VHB2-VD40', [A, B, C, H], [c.s(A, B), c.s(B, C), c.s(A, C), c.s(A, H), c.ra(H, A, B),
    c.num(mid(A, B), '20', -22, 0), c.num(mid(B, H), '12', 0, 28),
    c.pt(A, 'A'), c.pt(B, 'B'), c.pt(C, 'C'), c.pt(H, 'H'), c.ten()])
}

// ═══════════════ 257: ΔABC vuông tại A, hình vuông EFGH nội tiếp (E∈AB, F∈AC, H,G∈BC), BH=2, GC=8 ═══════════════
{
  const k = 30, S = (x, y) => P(80 + k * x, 330 - k * y)
  const AB = 2.8 * Math.sqrt(5), AC = 5.6 * Math.sqrt(5)
  const A = S(0, 0), B = S(0, AB), C = S(AC, 0)
  const u = unitv(V(B, C)), n0 = unitv(V(B, A)); const n = unitv(addv(n0, u, -dotp(n0, u)))   // pháp tuyến đơn vị của BC hướng vào trong
  const H = addv(B, u, 2 * k), G = addv(C, u, -8 * k), E = addv(H, n, 4 * k), F = addv(G, n, 4 * k)
  near(dist(B, C) / k, 14, 'BC'); near(crs(V(A, B), V(A, E)), 0, 'E∈AB', 1e-3); near(crs(V(A, C), V(A, F)), 0, 'F∈AC', 1e-3)
  near(dist(E, F) / k, 4, 'EF'); near(dist(E, H) / k, 4, 'EH'); near(dist(H, G) / k, 4, 'HG'); near(dotp(V(E, F), V(E, H)), 0, 'EF⊥EH', 1e-3)
  const c = Canh()
  H2('VHB2-257', [A, B, C, E, F, G, H], [c.s(A, B), c.s(A, C), c.s(B, C), c.s(E, F), c.s(F, G), c.s(G, H), c.s(H, E),
    c.ra(A, B, C), c.ra(H, E, G), c.ra(G, F, H),
    c.num(mid(B, H), '2', 0, 30, 22), c.num(mid(G, C), '8', 0, 30, 22),
    c.pt(A, 'A'), c.pt(B, 'B'), c.pt(C, 'C'), c.pt(E, 'E'), c.pt(F, 'F'), c.pt(G, 'G'), c.pt(H, 'H'), c.ten()])
}

// ═══════════════ 258: hình bình hành ABCD; CE ⊥ AB, CF ⊥ AD; DH ⊥ AC, BK ⊥ AC ═══════════════
{
  const k = 60, S = (x, y) => P(150 + k * x, 90 - k * y)
  const A = S(0, 0), B = S(5, 0), D = S(-1.2, -3), C = P(B.x + D.x - A.x, B.y + D.y - A.y)
  const E = foot(C, A, B), F = foot(C, A, D), Hh = foot(D, A, C), K = foot(B, A, C)
  const c = Canh()
  H2('VHB2-258', [A, B, C, D, E, F, Hh, K], [c.s(A, B), c.s(B, C), c.s(C, D), c.s(D, A), c.s(A, C), c.s(C, E), c.s(C, F), c.s(D, Hh), c.s(B, K),
    c.ra(E, A, C, 10), c.ra(F, A, C, 10), c.ra(Hh, A, D, 10), c.ra(K, A, B, 10),
    c.pt(A, 'A'), c.pt(B, 'B'), c.pt(C, 'C'), c.pt(D, 'D'), c.pt(E, 'E'), c.pt(F, 'F'), c.pt(Hh, 'H'), c.pt(K, 'K'), c.ten()])
}

// ═══════════════ 259: tam giác nhọn ABC, BD ⊥ AC, CE ⊥ AB, H = BD ∩ CE ═══════════════
{
  const k = 44, S = (x, y) => P(60 + k * x, 330 - k * y)
  const B = S(0, 0), C = S(10, 0), A = S(3, 6.5)
  const D = foot(B, A, C), E = foot(C, A, B), H = inter(B, D, C, E), Kk = foot(H, B, C)
  ok(dotp(V(A, B), V(A, C)) > 0 && dotp(V(B, A), V(B, C)) > 0 && dotp(V(C, A), V(C, B)) > 0, '259 tam giác nhọn')
  const body = (lg) => { const c = Canh(); return [c.s(A, B), c.s(B, C), c.s(C, A), c.s(B, D), c.s(C, E), c.ra(D, B, A, 11), c.ra(E, C, A, 11),
    lg ? c.d(H, Kk) : '', lg ? c.ra(Kk, H, C, 11) : '',
    c.pt(A, 'A'), c.pt(B, 'B'), c.pt(C, 'C'), c.pt(D, 'D'), c.pt(E, 'E'), c.pt(H, 'H'), lg ? c.pt(Kk, 'K') : '', c.ten()] }
  H2('VHB2-259', [A, B, C, D, E, H], body(false))
  H2('VHB2-259_lg', [A, B, C, D, E, H, Kk], body(true))
}

// ═══════════════ 260: ΔABC (AB<AC); E, F hình chiếu của B, C trên phân giác At; K = FB ∩ CE ═══════════════
{
  const k = 36, S = (x, y) => P(120 + k * x, 150 - k * y)
  const B = S(0, 0), C = S(9, 0), A = S(0.5, Math.sqrt(8.75))
  near(dist(A, B) / k, 3, 'AB'); near(dist(A, C) / k, 9, 'AC')
  const d = unitv(addv(unitv(V(A, B)), unitv(V(A, C)))), At = addv(A, d, 100)
  const E = foot(B, A, At), F = foot(C, A, At), K = inter(B, F, C, E)
  ok(dist(A, E) < dist(A, F), '260 E giữa A,F')
  near(dotp(V(A, K), d), 0, 'AK ⊥ At (kiểm số, KHÔNG vẽ ở hình đề)', 1e-6 * k)
  const Ka = addv(A, V(K, A), 0.6)          // đầu mút nối dài về phía đối của K
  const body = (lg) => { const c = Canh(); return [c.s(A, B), c.s(B, C), c.s(C, A), c.s(A, F), c.s(K, F), c.s(K, C), c.ra(E, A, B, 10), c.ra(F, A, C, 10),
    lg ? c.d(K, Ka) : '', lg ? c.ra(A, K, F, 11) : '', angleMark(A, B, F, 24, 1), angleMark(A, F, C, 30, 1),
    c.pt(A, 'A'), c.pt(B, 'B'), c.pt(C, 'C'), c.pt(E, 'E'), c.pt(F, 'F'), c.pt(K, 'K'), c.ten()] }
  H2('VHB2-260', [A, B, C, E, F, K], body(false))
  H2('VHB2-260_lg', [A, B, C, E, F, K, Ka], body(true))
}

// ═══════════════ 261: ΔABC vuông tại A (AB<AC), AH ⊥ BC, AM trung tuyến; AH:AM = 12:13 ═══════════════
{
  const k = 15, S = (x, y) => P(80 + k * x, 290 - k * y)
  const A = S(0, 0), B = S(0, Math.sqrt(208)), C = S(Math.sqrt(468), 0)
  const H = foot(A, B, C), M = mid(B, C)
  near(dist(A, H) / dist(A, M), 12 / 13, 'AH:AM'); near(dist(B, H) / k, 8, 'BH'); ok(dist(B, H) < dist(B, M), 'H giữa B,M')
  const c = Canh()
  H2('VHB2-261', [A, B, C, H, M], [c.s(A, B), c.s(A, C), c.s(B, C), c.s(A, H), c.s(A, M), c.ra(A, B, C), c.ra(H, A, C), c.tk(B, M, 1, 0.22), c.tk(M, C, 1, 0.5),
    c.pt(A, 'A'), c.pt(B, 'B'), c.pt(C, 'C'), c.pt(H, 'H'), c.pt(M, 'M'), c.ten()])
}

// ═══════════════ 262: ΔABC vuông tại A, AC=3AB, D, E ∈ AC, AD=DE=EC ═══════════════
{
  const k = 130, S = (x, y) => P(60 + k * x, 200 - k * y)
  const A = S(0, 0), B = S(0, 1), D = S(1, 0), E = S(2, 0), C = S(3, 0)
  const c1 = Canh()
  H2('VHB2-262', [A, B, C, D, E], [c1.s(A, B), c1.s(A, C), c1.s(B, C), c1.s(B, E), c1.ra(A, B, C, 14),
    c1.tk(A, D, 1, 0.5), c1.tk(D, E, 1, 0.5), c1.tk(E, C, 1, 0.5),
    c1.pt(A, 'A'), c1.pt(B, 'B'), c1.pt(C, 'C'), c1.pt(D, 'D'), c1.pt(E, 'E'), c1.ten()])
  const c2 = Canh()
  H2('VHB2-262_lg', [A, B, C, D, E], [c2.s(A, B), c2.s(A, C), c2.s(B, C), c2.s(B, E), c2.d(B, D), c2.ra(A, B, C, 14),
    c2.tk(A, B, 1, 0.5), c2.tk(A, D, 1, 0.5), c2.tk(D, E, 1, 0.5), c2.tk(E, C, 1, 0.5),
    angleMark(C, B, A, 38, 1), angleMark(B, D, E, 40, 1),
    c2.pt(A, 'A'), c2.pt(B, 'B'), c2.pt(C, 'C'), c2.pt(D, 'D'), c2.pt(E, 'E'), c2.ten()])
}

// ═══════════════ 263: hình thang vuông ABCD (A=D=90°, AB∥CD), AB=4, DC=9, BC=13, M trung điểm AD ═══════════════
{
  const k = 24, S = (x, y) => P(60 + k * x, 310 - k * y)
  const D = S(0, 0), C = S(9, 0), A = S(0, 12), B = S(4, 12)
  near(dist(B, C) / k, 13, 'BC'); const M = mid(A, D)
  const Hh = foot(B, D, C), N = mid(B, C), K = foot(M, B, C)
  near(dist(M, K) / k, 6, 'MK=6'); near(dist(M, N) / k, 6.5, 'MN=6,5')
  const c1 = Canh()
  H2('VHB2-263', [A, B, C, D, M], [c1.s(A, B), c1.s(B, C), c1.s(C, D), c1.s(D, A), c1.ra(A, B, D, 12), c1.ra(D, A, C, 12),
    c1.num(mid(A, B), '4', 0, -10, 22), c1.num(lerp(D, C, 0.78), '9', 0, 28, 22), c1.num(mid(B, C), '13', 22, 0, 22), c1.tk(A, M, 1, 0.5), c1.tk(M, D, 1, 0.5),
    c1.pt(A, 'A'), c1.pt(B, 'B'), c1.pt(C, 'C'), c1.pt(D, 'D'), c1.pt(M, 'M'), c1.ten()])
  const c2 = Canh()
  H2('VHB2-263_lg', [A, B, C, D, M, Hh, N, K], [c2.s(A, B), c2.s(B, C), c2.s(C, D), c2.s(D, A), c2.ra(A, B, D, 12), c2.ra(D, A, C, 12),
    c2.d(B, Hh), c2.d(M, N), c2.d(M, K), c2.ra(Hh, B, C, 10), c2.ra(K, M, C, 10), c2.tk(A, M, 1, 0.5), c2.tk(M, D, 1, 0.5), c2.tk(B, N, 2, 0.5), c2.tk(N, C, 2, 0.5),
    c2.pt(A, 'A'), c2.pt(B, 'B'), c2.pt(C, 'C'), c2.pt(D, 'D'), c2.pt(M, 'M'), c2.pt(Hh, 'H'), c2.pt(N, 'N'), c2.pt(K, 'K'), c2.ten()])
}

// ═══════════════ 264: hình thang vuông ABCD (A=D=90°), AB=7, DC=13, BC=10; trung trực của BC cắt AD ở N ═══════════════
{
  const k = 26, S = (x, y) => P(70 + k * x, 230 - k * y)
  const D = S(0, 0), C = S(13, 0), A = S(0, 8), B = S(7, 8), M = mid(B, C)
  near(dist(B, C) / k, 10, 'BC')
  const N = inter(M, P(M.x + (C.y - B.y), M.y - (C.x - B.x)), A, D)               // đường qua M vuông góc BC cắt AD
  near(dotp(V(M, N), V(B, C)), 0, 'MN ⊥ BC', 1e-6 * k * k); near(dist(N, B), dist(N, C), 'N cách đều B, C'); near(dist(M, N) / k, 12.5, 'MN=12,5')
  const Hh = foot(B, D, C), Kk = foot(M, A, D), Pp = inter(M, N, B, Hh), Q = inter(M, Kk, B, Hh)
  const dn = Canh()
  const nen = (c) => [c.s(A, B), c.s(B, C), c.s(C, D), c.s(D, A), c.s(D, N), c.s(M, N), c.ra(A, B, D, 12), c.ra(D, A, C, 12), c.ra(M, C, N, 10),
    c.num(mid(A, B), '7', 0, -10, 22), c.num(lerp(D, C, 0.8), '13', 0, 28, 22), c.num(lerp(B, C, 0.18), '10', 26, 0, 22), c.tk(B, M, 1, 0.5), c.tk(M, C, 1, 0.5)]
  H2('VHB2-264', [A, B, C, D, M, N], [...nen(dn), dn.pt(A, 'A'), dn.pt(B, 'B'), dn.pt(C, 'C'), dn.pt(D, 'D'), dn.pt(M, 'M'), dn.pt(N, 'N'), dn.ten()])
  const lg = Canh()
  H2('VHB2-264_lg', [A, B, C, D, M, N, Hh, Kk], [...nen(lg), lg.d(B, Hh), lg.d(M, Kk), lg.ra(Hh, B, C, 10), lg.ra(Kk, M, A, 10), lg.ra(Q, M, B, 9),
    lg.pt(A, 'A'), lg.pt(B, 'B'), lg.pt(C, 'C'), lg.pt(D, 'D'), lg.pt(M, 'M'), lg.pt(N, 'N'), lg.pt(Hh, 'H'), lg.pt(Kk, 'K'), lg.pt(Pp, 'P'), lg.pt(Q, 'Q'), lg.ten()])
}

// ═══════════════ 267a: ΔABC, HCN DEGH (D∈AB, E∈AC, G,H∈BC), Ax ∥ BC, CK ⊥ Ax, I = BK ∩ DE ═══════════════
{
  const k = 40, S = (x, y) => P(50 + k * x, 300 - k * y)
  const B = S(0, 0), C = S(10, 0), A = S(3.5, 6), yy = 2.4
  const D = lerp(B, A, yy / 6), E = lerp(C, A, yy / 6), Hh = P(D.x, B.y), G = P(E.x, B.y), Kk = P(C.x, A.y), X = S(11.3, 6)
  const I = inter(B, Kk, D, E)
  near(dist(G, C), dist(D, I), 'GC=DI (kiểm số, KHÔNG vẽ ở hình)', 1e-6 * k)
  const c = Canh()
  H2('VHB2-267a', [A, B, C, D, E, G, Hh, Kk, X, I], [c.s(A, B), c.s(B, C), c.s(C, A), c.s(D, E), c.s(E, G), c.s(G, Hh), c.s(Hh, D), c.s(A, X), c.s(C, Kk), c.s(B, Kk),
    c.ra(Hh, D, G, 10), c.ra(G, E, Hh, 10), c.ra(Kk, A, C, 10),
    c.pt(A, 'A'), c.pt(B, 'B'), c.pt(C, 'C'), c.pt(D, 'D'), c.pt(E, 'E'), c.pt(G, 'G'), c.pt(Hh, 'H'), c.pt(Kk, 'K'), c.pt(I, 'I'), c.ten(), label(P(X.x + 4, X.y + 20), 'x', 0, 0)])
}

await xuatTat(OUT)
console.log(LOI ? `⚠ ${LOI} lỗi dữ kiện` : '✔ mọi dữ kiện dựng đúng')
