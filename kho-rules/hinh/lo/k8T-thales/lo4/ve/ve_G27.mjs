// ve_G27.mjs — hình NDT Hình chương III §5 (Trường hợp đồng dạng thứ hai), bài 37–43, 45 (bài 44 → DE_SAU không vẽ).
// Chạy từ repo:  node <TH>\ve\ve_G27.mjs   → <TH>\hinh_G27\
import { P, seg, segDash, tick, angleMark, rightAngle, dot, label, num, lerp, mid, inter, foot, hinh, xuatTat, add, vec, mul, dist, goc }
  from 'file:///C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/scripts/anh/ve_hinh_lib.mjs'
import { doanCatKhung } from 'file:///C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/scripts/anh/nhan_khong_de.mjs'

const OUT = 'C:/Users/WBPC/AppData/Local/Temp/claude/s/697065144413/scratchpad/h8t4/hinh_G27'
const near = (a, b, e = 1e-6, m = 'sai dữ kiện') => console.assert(Math.abs(a - b) < e, m, a, b)
const ROI = (a, b) => `<g stroke="#d1495b">${segDash(a, b)}</g>`           // nét thêm của lời giải: đứt đỏ
const DO = (s) => `<g stroke="#d1495b" fill="none">${s}</g>`

// ───────── bộ đặt tên điểm không đè đường (gom đoạn / cung / chấm của chính hình, thử 32 hướng × 6 khoảng) ─────────
const BE = (t, co) => [...t].reduce((s, ch) => s + co * (/[A-Z]/.test(ch) ? 0.68 : /[a-z0-9]/.test(ch) ? 0.5 : /['′’]/.test(ch) ? 0.28 : ch === '°' ? 0.4 : 0.5), 0)
const CO = 26
function fig(ten, opt = { pad: 44, padDuoi: 52 }) {
  const body = [], segs = [], dots = [], names = [], boxes = [], pts = []
  const A2 = (p) => [p.x, p.y]
  const rec = (a, b) => segs.push([A2(a), A2(b)])
  const F = {
    pts,
    s(a, b) { body.push(seg(a, b)); rec(a, b); pts.push(a, b); return F },
    d(a, b) { body.push(ROI(a, b)); rec(a, b); pts.push(a, b); return F },                 // đứt đỏ
    raw(svg) { body.push(svg); return F },
    ang(v, p, q, r = 30, n = 1, red = false) {
      const s = angleMark(v, p, q, r, n); body.push(red ? DO(s) : s)
      const a1 = Math.atan2(p.y - v.y, p.x - v.x); let a2 = Math.atan2(q.y - v.y, q.x - v.x), d = a2 - a1
      while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI
      for (let i = 0; i < n; i++) { const rr = r + i * 6; let prev = null
        for (let j = 0; j <= 16; j++) { const t = a1 + d * j / 16, c = P(v.x + rr * Math.cos(t), v.y + rr * Math.sin(t)); if (prev) rec(prev, c); prev = c } }
      return F
    },
    right(v, p, q, s = 14) {
      body.push(rightAngle(v, p, q, s))
      const u1 = vec(v, p), u2 = vec(v, q), l1 = Math.hypot(u1.x, u1.y), l2 = Math.hypot(u2.x, u2.y)
      const a = P(v.x + u1.x / l1 * s, v.y + u1.y / l1 * s), b = P(v.x + u2.x / l2 * s, v.y + u2.y / l2 * s), c = P(a.x + u2.x / l2 * s, a.y + u2.y / l2 * s)
      rec(a, c); rec(c, b); return F
    },
    tk(a, b, n = 1, t = 0.5) { body.push(tick(a, b, n, t)); return F },
    // điểm có chấm + tên; huong = hướng ưu tiên (độ, 0 phải, 90 lên) nếu muốn
    p(pt, ten, huong = null) { body.push(dot(pt)); dots.push(A2(pt)); pts.push(pt); if (ten) names.push({ pt, ten, huong }); return F },
    nm(pt, ten, huong = null) { pts.push(pt); names.push({ pt, ten, huong }); return F },     // tên không chấm (đầu tia x, y)
    txt(pt, t, size = 22) { const w = BE(t, size); body.push(num(pt, t, 0, size * 0.34, size)); boxes.push({ x0: pt.x - w / 2, y0: pt.y - size * 0.4, x1: pt.x + w / 2, y1: pt.y + size * 0.4 }); pts.push(pt); return F },
    end(tam) {
      const cx = tam ? tam.x : pts.reduce((s, p) => s + p.x, 0) / pts.length, cy = tam ? tam.y : pts.reduce((s, p) => s + p.y, 0) / pts.length
      const khungChong = (a, b, dem = 2) => !(a.x1 + dem < b.x0 || b.x1 + dem < a.x0 || a.y1 + dem < b.y0 || b.y1 + dem < a.y0)
      const trongK = (p, k, e = 0) => p[0] >= k.x0 - e && p[0] <= k.x1 + e && p[1] >= k.y0 - e && p[1] <= k.y1 + e
      for (const n of names) {
        const w = BE(n.ten, CO)
        const g0 = n.huong != null ? n.huong * Math.PI / 180 : Math.atan2(-(n.pt.y - cy), n.pt.x - cx)
        let tot = null, ít = null
        out: for (const kc of [13, 16, 19, 23, 28, 34, 42]) for (let i = 0; i < 32; i++) {
          const g = g0 + Math.ceil(i / 2) * (i % 2 ? 1 : -1) * Math.PI / 16, u = [Math.cos(g), -Math.sin(g)]
          const mx = n.pt.x + u[0] * (kc + w / 2 * Math.abs(u[0])), my = n.pt.y + u[1] * (kc + 11.7 * Math.abs(u[1]))
          const k = { x0: mx - w / 2, x1: mx + w / 2, y0: my - 11.7, y1: my + 11.7 }
          const hit = segs.some(([a, b]) => doanCatKhung(a, b, k, 2)) || dots.some((d) => (d[0] !== n.pt.x || d[1] !== n.pt.y) && trongK(d, k, 6)) || trongK([n.pt.x, n.pt.y], k, 2) || boxes.some((o) => khungChong(o, k))
          if (!hit) { tot = { mx, my, k }; break out }
          if (!ít) ít = { mx, my, k }
        }
        const c = tot ?? ít
        if (!tot) console.warn(`⚠ ${ten}: tên "${n.ten}" không tìm được chỗ trống`)
        boxes.push(c.k); pts.push(P(c.mx, c.my))
        body.push(label(P(c.mx, c.my), n.ten, 0, 7.02))
      }
      hinh(ten, pts, body, opt)
    },
  }
  return F
}
const S = (ox, oy, k) => (x, y) => P(ox + k * x, oy - k * y)       // toạ độ toán học (cm, y lên) → màn hình

// ═════ Bài 37: góc xAy, AB=3, AC=10 trên Ax; AD=5, AE=6 trên Ay ═════
{
  const k = 36, th = 52 * Math.PI / 180
  const A = P(70, 330), onx = (t) => P(A.x + k * t, A.y), ony = (t) => P(A.x + k * t * Math.cos(th), A.y - k * t * Math.sin(th))
  const B = onx(3), C = onx(10), D = ony(5), E = ony(6)
  near(dist(A, B) / k, 3); near(dist(A, C) / k, 10); near(dist(A, D) / k, 5); near(dist(A, E) / k, 6)
  const X = onx(11.3), Y = ony(7.4)
  const f = fig('NDT-H3-37')
  f.s(A, X).s(A, Y).s(B, E).s(D, C)
  f.p(A, 'A', 225).p(B, 'B', 270).p(C, 'C', 270).p(D, 'D', 150).p(E, 'E', 130).nm(X, 'x', 0).nm(Y, 'y', 60)
  f.end(P(200, 250))
}

// ═════ Bài 38: ΔABC (AB=4, AC=6, BC=5), D ∈ tia đối AB (AD=3), E ∈ tia đối AC (AE=2) ═════
{
  const k = 34, S0 = S(120, 300, k)
  const ab = 4, ac = 6, bc = 5
  const ax = (ab * ab - ac * ac + bc * bc) / (2 * bc), ay = Math.sqrt(ab * ab - ax * ax)
  const B = S0(0, 0), C = S0(bc, 0), A = S0(ax, ay)
  const D = P(A.x + (A.x - B.x) * 3 / 4, A.y + (A.y - B.y) * 3 / 4), E = P(A.x + (A.x - C.x) * 2 / 6, A.y + (A.y - C.y) * 2 / 6)
  near(dist(A, B) / k, 4); near(dist(A, C) / k, 6); near(dist(A, D) / k, 3); near(dist(A, E) / k, 2)
  near(goc(B, A, C), goc(E, A, D), 1e-6, '∠ABC=∠AED (đúng thật trên hình)')
  const f = fig('NDT-H3-38')
  f.s(B, D).s(C, E).s(B, C).s(D, E)
  f.p(A, 'A', 0).p(B, 'B').p(C, 'C').p(D, 'D').p(E, 'E')
  f.end()
}

// ═════ Bài 39: ΔABC (AB=3, BC=4,5, AC=4,2), D ∈ BC, BD=2 ═════
{
  const k = 62, S0 = S(60, 250, k)
  const ab = 3, bc = 4.5, ac = 4.2
  const ax = (ab * ab - ac * ac + bc * bc) / (2 * bc), ay = Math.sqrt(ab * ab - ax * ax)
  const B = S0(0, 0), C = S0(bc, 0), A = S0(ax, ay), D = S0(2, 0)
  near(dist(A, C) / k, ac)
  near(goc(A, B, D), goc(C, A, B), 1e-6, '∠BAD=∠ACB (đúng thật)')
  const f = fig('NDT-H3-39')
  f.s(A, B).s(B, C).s(C, A).s(A, D)
  f.p(A, 'A', 90).p(B, 'B').p(C, 'C').p(D, 'D', 270)
  f.end()
}

// ═════ Bài 40: ΔABC ∽ ΔDEF, trung tuyến AM, DN ═════
{
  const k = 40, S0 = S(40, 270, k)
  const bc = 5, ax = 1.7, ay = 3.2
  const B = S0(0, 0), C = S0(bc, 0), A = S0(ax, ay)
  const r = 0.64, ox = 6.2                                   // ΔDEF = ΔABC thu theo r = 0,64 rồi dời sang phải
  const E = S0(ox, 0), Fp = S0(ox + bc * r, 0), D = S0(ox + ax * r, ay * r)
  const M = mid(B, C), N = mid(E, Fp)
  near(dist(D, E) / dist(A, B), r); near(dist(D, Fp) / dist(A, C), r); near(dist(E, Fp) / dist(B, C), r)
  const f = fig('NDT-H3-40')
  f.s(A, B).s(B, C).s(C, A).s(A, M).s(D, E).s(E, Fp).s(Fp, D).s(D, N)
  f.tk(B, M, 1).tk(M, C, 1).tk(E, N, 2).tk(N, Fp, 2)
  f.p(A, 'A').p(B, 'B').p(C, 'C').p(M, 'M', 270).p(D, 'D').p(E, 'E').p(Fp, 'F').p(N, 'N', 270)
  f.end()
}

// ═════ Bài 41: hình thang ABCD (AB ∥ CD), AC² = AB·CD ═════
{
  const k = 40, S0 = S(40, 160, k)
  const ab = 3, cd = 6.75, ac = Math.sqrt(ab * cd)             // AC = 4,5
  const ax = 3.2, ay = Math.sqrt(ac * ac - (cd - ax) ** 2)
  const D = S0(0, 0), C = S0(cd, 0), A = S0(ax, ay), B = S0(ax + ab, ay)
  near(dist(A, C) ** 2, dist(A, B) * dist(D, C), 1e-6, 'AC²=AB·CD')
  near(goc(B, A, C), goc(A, C, D), 1e-6, '∠ABC=∠CAD (đúng thật)')
  const par = (a, b) => { const m = mid(a, b), u = vec(a, b), l = Math.hypot(u.x, u.y), dx = u.x / l, dy = u.y / l
    const ch = (c) => `<path d="M ${(c.x - dx * 6 - dy * 6).toFixed(1)} ${(c.y - dy * 6 + dx * 6).toFixed(1)} L ${(c.x + dx * 2).toFixed(1)} ${c.y.toFixed(1)} L ${(c.x - dx * 6 + dy * 6).toFixed(1)} ${(c.y - dy * 6 - dx * 6).toFixed(1)}" fill="none"/>`
    return ch(P(m.x - 3, m.y)) }
  const f = fig('NDT-H3-41')
  f.s(A, B).s(B, C).s(C, D).s(D, A).s(A, C)
  f.raw(par(A, B)).raw(par(D, C))
  f.p(A, 'A', 135).p(B, 'B', 45).p(C, 'C', 315).p(D, 'D', 225)
  f.end()
}

// ═════ Bài 42: ΔABC (AB=2,5; AC=2; BC=3) — hình đề + hình lời giải (D ∈ tia đối AC, AD=AB) ═════
{
  const k = 62, S0 = S(150, 330, k)
  const ab = 2.5, ac = 2, bc = 3
  const ax = (ab * ab - ac * ac + bc * bc) / (2 * bc), ay = Math.sqrt(ab * ab - ax * ax)
  const B = S0(0, 0), C = S0(bc, 0), A = S0(ax, ay)
  const D = P(A.x + (A.x - C.x) * ab / ac, A.y + (A.y - C.y) * ab / ac)
  near(dist(A, D) / k, ab); near(dist(A, B) / k, ab)
  near(goc(A, B, C), 2 * goc(B, A, C), 1e-6, '∠A=2∠B (đúng thật)')
  near(goc(B, A, C), goc(D, A, B), 1e-6)
  const f = fig('NDT-H3-42')
  f.s(A, B).s(B, C).s(C, A)
  f.p(A, 'A', 90).p(B, 'B').p(C, 'C')
  f.end()
  const g = fig('NDT-H3-42_lg')
  g.s(A, B).s(B, C).s(C, D).d(A, D).d(B, D).tk(A, B, 1, 0.55).raw(DO(tick(A, D, 1, 0.5)))
  g.ang(B, A, D, 30, 1).ang(D, A, B, 36, 1)
  g.ang(B, C, A, 52, 2)
  g.p(A, 'A', 0).p(B, 'B').p(C, 'C').p(D, 'D')
  g.end()
}

// ═════ Bài 43: hình chữ nhật ABCD (AD=2DC), M ∈ AB, DE phân giác ∠CDM, E ∈ BC ═════
{
  const k = 62, S0 = S(50, 220, k)
  const h = 1.6, w = 3.2, am = 0.9                              // DC = AB = 1,6 ; AD = BC = 3,2 ; AM = 0,9
  const A = S0(0, 0), B = S0(0, h), C = S0(w, h), D = S0(w, 0), M = S0(0, am)
  // E = giao BC với phân giác ∠CDM (D→C và D→M)
  const u1 = P(0, -1), u2 = vec(D, M), l2 = Math.hypot(u2.x, u2.y), bs = P(u1.x + u2.x / l2, u1.y + u2.y / l2)
  const E = inter(D, add(D, bs), B, C)
  near(goc(D, C, E), goc(D, E, M), 1e-6, 'DE phân giác')
  const Fp = P(C.x + k * am / 2, C.y)                           // CF = AM/2 (tia đối CB)
  const f = fig('NDT-H3-43')
  f.s(A, B).s(B, C).s(C, D).s(D, A).s(D, M).s(D, E)
  f.right(A, B, D, 12).right(B, A, C, 12).right(C, B, D, 12).right(D, A, C, 12)
  f.ang(D, C, E, 40, 1).ang(D, E, M, 40, 1)
  f.p(A, 'A', 225).p(B, 'B', 135).p(C, 'C', 45).p(D, 'D', 315).p(M, 'M', 180).p(E, 'E', 90)
  f.end()
  const g = fig('NDT-H3-43_lg')
  g.s(A, B).s(B, C).s(C, D).s(D, A).s(D, M).s(D, E).d(C, Fp).d(D, Fp)   // soát A: CF là phần vẽ thêm ⇒ đứt đỏ
  g.right(A, B, D, 12).right(C, Fp, D, 12)
  g.ang(D, A, M, 34, 1).ang(D, C, Fp, 34, 1)
  g.ang(D, M, E, 46, 2).ang(D, E, C, 46, 2)
  g.ang(E, D, Fp, 30, 3).ang(D, E, Fp, 62, 3)
  g.p(A, 'A', 225).p(B, 'B', 135).p(C, 'C', 45).p(D, 'D', 315).p(M, 'M', 180).p(E, 'E', 90).p(Fp, 'F', 0)
  g.end()
}

// ═════ Bài 45: ΔABC đều, M ∈ AB, N ∈ BC, BM = BN; G trọng tâm ΔBMN, I trung điểm AN, P trung điểm MN ═════
{
  const k = 46, S0 = S(60, 300, k)
  const s = 6.4, t = 2.4
  const B = S0(0, 0), C = S0(s, 0), A = S0(s / 2, s * Math.sqrt(3) / 2)
  const M = S0(t / 2, t * Math.sqrt(3) / 2), N = S0(t, 0)
  const G = P((B.x + M.x + N.x) / 3, (B.y + M.y + N.y) / 3), Pm = mid(M, N), I = mid(A, N)
  const D = P(2 * I.x - G.x, 2 * I.y - G.y)
  near(dist(B, M), dist(B, N)); near(goc(B, M, N), 60, 1e-6)
  near(dist(G, Pm) * 2, dist(G, N), 1e-6, 'GP=GN/2')
  near(goc(Pm, G, I), 150, 1e-6, '∠GPI=150°')
  near(goc(G, I, C), 60, 1e-6, '∠IGC=60°')
  near(goc(I, C, G), 90, 1e-6, 'IC⊥GI')
  const dd = (f) => f
  const base = (f) => {
    f.s(A, B).s(B, C).s(C, A).s(M, N).s(A, N)
    f.ang(A, B, C, 20, 2).ang(B, C, A, 20, 2).ang(C, A, B, 20, 2)   // soát A: tam giác đều đánh dấu 3 góc (gạch cũ rơi lên đoạn con AM, BN)
    f.tk(B, M, 2, 0.5).tk(B, N, 2, 0.5)
    f.tk(M, Pm, 3, 0.5).tk(Pm, N, 3, 0.5)
    f.tk(A, I, 4, 0.5).tk(I, N, 4, 0.5)
  }
  const f = fig('NDT-H3-45')
  base(f)
  f.p(A, 'A', 90).p(B, 'B', 225).p(C, 'C', 315).p(M, 'M', 150).p(N, 'N', 270).p(G, 'G', 200).p(Pm, 'P', 300).p(I, 'I', 40)
  f.end()
  const a = fig('NDT-H3-45_a_lg')
  base(a)
  a.d(G, Pm).d(Pm, I).d(I, G).d(G, N).d(G, C)
  a.right(Pm, G, M, 10)
  a.ang(N, G, B, 24, 1).ang(N, G, Pm, 30, 1)
  a.ang(Pm, G, I, 22, 3).ang(N, G, C, 16, 3)
  a.p(A, 'A', 90).p(B, 'B', 225).p(C, 'C', 315).p(M, 'M', 150).p(N, 'N', 270).p(G, 'G', 200).p(Pm, 'P', 300).p(I, 'I', 40)
  a.end()
  const b = fig('NDT-H3-45_b_lg')
  base(b)
  b.d(G, Pm).d(G, C).d(G, N).d(I, C).d(G, D).d(C, D).tk(G, I, 5, 0.5).tk(I, D, 5, 0.5)
  b.p(A, 'A', 90).p(B, 'B', 225).p(C, 'C', 315).p(M, 'M', 150).p(N, 'N', 270).p(G, 'G', 200).p(Pm, 'P', 300).p(I, 'I', 40).p(D, 'D', 60)
  b.end()
}

await xuatTat(OUT)
