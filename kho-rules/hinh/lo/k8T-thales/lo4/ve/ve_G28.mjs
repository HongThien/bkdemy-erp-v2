// ve_G28.mjs — hình NDT Hình III §6 (bài 46–54) cho trạm G28, lô 4 Hình 8T.
// Chạy từ repo:  node "<TH>/ve/ve_G28.mjs"   → <TH>/hinh_G28/*.svg + *.png
// Tên điểm KHÔNG đặt tay: datNhan() thử 24 hướng × 6 khoảng cách quanh điểm, dùng chính kiemSvg() của cổng làm giám khảo.
import { P, seg, segDash, tick, angleMark, rightAngle, dot, lerp, inter, foot, trongTam, hinh, xuatTat, add, dist, goc }
  from 'file:///C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/scripts/anh/ve_hinh_lib.mjs'
import { kiemSvg } from 'file:///C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/scripts/anh/nhan_khong_de.mjs'

const OUT = 'C:/Users/WBPC/AppData/Local/Temp/claude/s/697065144413/scratchpad/h8t4/hinh_G28'
const OPT = { pad: 46, padDuoi: 50 }
const CO = 24
const sub = (a, b) => P(a.x - b.x, a.y - b.y)
const dt = (a, b) => a.x * b.x + a.y * b.y
const near = (a, b, e = 1e-6, m = 'sai dữ kiện') => console.assert(Math.abs(a - b) < e, m, a, b)
const red = (s) => `<g stroke="#d1495b">${s}</g>`
const mk = (k, ox, oy) => (x, y) => P(ox + k * x, oy - k * y)       // toạ độ toán học → toạ độ ảnh

// ───────── đặt tên điểm bằng bộ giám khảo ─────────
const BE = (t, co) => [...t].reduce((s, ch) => s + co * (/[A-Z]/.test(ch) ? 0.68 : /[a-z0-9]/.test(ch) ? 0.5 : /['′’]/.test(ch) ? 0.28 : ch === '°' ? 0.4 : 0.5), 0)
const doiTrai = (svg) => svg.replace(/<rect\b[^>]*fill="#fff"[^>]*\/>/g, '').replace(/<text\b([^>]*)>([^<]*)<\/text>/g, (m, a, t) => {
  if (!/text-anchor="middle"/.test(a)) return m
  const co = Number((a.match(/font-size="([\d.]+)"/) || [])[1] ?? 15)
  return `<text${a.replace(/\sx="([-\d.]+)"/, (_, x) => ` x="${(Number(x) - BE(t, co) / 2).toFixed(2)}"`).replace(/\s*text-anchor="middle"/, '')}>${t}</text>`
})
const chuNghieng = (x, y, t) => `<text x="${x.toFixed(2)}" y="${y.toFixed(2)}" text-anchor="middle" fill="#111" stroke="none" font-family="'Times New Roman',Times,serif" font-style="italic" font-size="${CO}">${t}</text>`
const chuDung = (p, t, size = 21) => `<text x="${p.x.toFixed(2)}" y="${(p.y + size * 0.34).toFixed(2)}" text-anchor="middle" fill="#111" stroke="none" font-family="'Times New Roman',Times,serif" font-size="${size}">${t}</text>`
function datNhan(body, items, tam) {
  const out = []
  const cham = (xs) => kiemSvg(doiTrai(xs.join(''))).length
  for (const it of items) {
    const base = cham([...body, ...out])
    const g0 = it.huong ?? Math.atan2(-(it.p.y - tam.y), it.p.x - tam.x) * 180 / Math.PI
    let chon = null, tamThoi = null
    outer: for (const d of (it.d ?? [14, 18, 23, 29, 36, 44])) {
      for (let i = 0; i < 24; i++) {
        const lech = Math.ceil(i / 2) * (i % 2 ? 1 : -1) * 15
        const g = (g0 + lech) * Math.PI / 180
        const cx = it.p.x + d * Math.cos(g), cy = it.p.y - d * Math.sin(g)
        const s = chuNghieng(cx, cy + CO * 0.32, it.t)
        const n = cham([...body, ...out, s])
        if (n <= base) { chon = s; break outer }
        tamThoi ??= s
      }
    }
    if (!chon) console.warn(`⚠ không tìm được chỗ cho tên "${it.t}"`)
    out.push(chon ?? tamThoi)
  }
  return out
}
// body = các nét; diem = [{p,t,huong?,chau?}]; tam = điểm đẩy tên ra xa
function ve(ten, pts, body, diem, tam = trongTam(pts)) {
  const chau = diem.filter((d) => d.chau !== false).map((d) => dot(d.p))
  const all = [...body, ...chau]
  const nh = datNhan(all, diem, tam)
  hinh(ten, [...pts, ...diem.map((d) => d.p)], [...all, ...nh], OPT)
}
const D = (p, t, o = {}) => ({ p, t, ...o })

// ═════════ 46a: hai tam giác cho hai góc ═════════
{
  const k = 46, S = mk(k, 40, 150)
  const B = S(0, 0), C = S(4.6, 0), a = 4.6 * Math.sin(60 * Math.PI / 180) / Math.sin(80 * Math.PI / 180)
  const A = S(a * Math.cos(40 * Math.PI / 180), a * Math.sin(40 * Math.PI / 180))
  near(goc(A, B, C), 80, 1e-6); near(goc(B, A, C), 40, 1e-6); near(goc(C, A, B), 60, 1e-6)
  const E = S(6.2, 0), F = S(6.2 + 3.4, 0), de = 3.4 * Math.sin(40 * Math.PI / 180) / Math.sin(80 * Math.PI / 180)
  const Dd = S(6.2 + de * Math.cos(60 * Math.PI / 180), de * Math.sin(60 * Math.PI / 180))
  near(goc(Dd, E, F), 80, 1e-6); near(goc(E, Dd, F), 60, 1e-6); near(goc(F, Dd, E), 40, 1e-6)
  const body = [seg(A, B), seg(B, C), seg(C, A), seg(Dd, E), seg(E, F), seg(F, Dd),
    angleMark(A, B, C, 26, 1), angleMark(B, A, C, 32, 1), angleMark(Dd, E, F, 24, 1), angleMark(E, Dd, F, 30, 1),
    chuDung(add(A, P(0, 40)), '80°'), chuDung(add(B, P(66, -24)), '40°'), chuDung(add(Dd, P(0, 38)), '80°'), chuDung(add(E, P(44, -25)), '60°')]
  ve('NDT-H3-46a', [A, B, C, Dd, E, F], body, [D(A, 'A'), D(B, 'B'), D(C, 'C'), D(Dd, 'D'), D(E, 'E'), D(F, 'F')], P((A.x + Dd.x) / 2, B.y - 20))
}

// ═════════ 46b: ∆ABC ∽ ∆DEF, hai phân giác BM, EN ═════════
{
  const S = mk(50, 40, 160)
  const B = S(0, 0), C = S(4.4, 0), A = S(1.3, 2.6)
  const q = 0.68, T = P(S(6.0, 0).x, S(0, 0).y)               // ∆DEF = ∆ABC thu về tỉ số 0,68, dời sang phải
  const mp = (p) => P(T.x + (p.x - B.x) * q, T.y + (p.y - B.y) * q)
  const E = mp(B), F = mp(C), Dd = mp(A)
  const bis = (a, b, c) => lerp(a, c, dist(b, a) / (dist(b, a) + dist(b, c)))   // chân phân giác kẻ từ b xuống ac
  const M = bis(A, B, C), N = bis(Dd, E, F)
  near(goc(B, A, M), goc(B, M, C), 1e-6, 'BM phân giác')
  near(goc(E, Dd, N), goc(E, N, F), 1e-6, 'EN phân giác')
  const body = [seg(A, B), seg(B, C), seg(C, A), seg(B, M), seg(Dd, E), seg(E, F), seg(F, Dd), seg(E, N),
    angleMark(B, A, M, 30, 1), angleMark(B, M, C, 38, 1), angleMark(E, Dd, N, 24, 1), angleMark(E, N, F, 31, 1)]
  ve('NDT-H3-46b', [A, B, C, Dd, E, F, M, N], body,
    [D(A, 'A'), D(B, 'B'), D(C, 'C'), D(M, 'M'), D(Dd, 'D'), D(E, 'E'), D(F, 'F'), D(N, 'N')], P((A.x + Dd.x) / 2, B.y - 20))
}

// ═════════ 47: B ∈ AC, D ∈ AE, ∠ACD = ∠AEB ═════════
{
  const S = mk(54, 30, 150)
  const A = S(6.2, 0)
  const pol = (r, deg) => S(6.2 + r * Math.cos(deg * Math.PI / 180), r * Math.sin(deg * Math.PI / 180))
  const C = pol(5.6, 152), E = pol(4.9, 208)
  const AC = dist(A, C), AE = dist(A, E)
  const AB = 0.58 * AC, AD = AB * AC / AE
  const Bp = lerp(A, C, AB / AC), Dp = lerp(A, E, AD / AE)
  near(goc(C, A, Dp), goc(E, A, Bp), 1e-6, '∠ACD=∠AEB')
  console.assert(AD < AE && AB < AC)
  const body = [seg(A, C), seg(A, E), seg(C, Dp), seg(E, Bp), angleMark(C, A, Dp, 36, 1), angleMark(E, A, Bp, 36, 1)]
  ve('NDT-H3-47', [A, C, E], body, [D(A, 'A'), D(C, 'C'), D(E, 'E'), D(Bp, 'B', { huong: 90 }), D(Dp, 'D', { huong: 270 })], P(A.x - 120, A.y))
}

// ═════════ 48: tứ giác ABCD, ∠BAC = ∠BDC (bốn đỉnh trên một đường tròn, không vẽ đường tròn) ═════════
{
  const S = mk(1, 0, 0), R = 112, cx = 210, cy = 160
  const pc = (deg) => P(cx + R * Math.cos(deg * Math.PI / 180), cy - R * Math.sin(deg * Math.PI / 180))
  const A = pc(128), B = pc(28), C = pc(-62), Dd = pc(205)
  const M = inter(A, C, B, Dd)
  near(goc(A, B, C), goc(Dd, B, C), 1e-6, '∠BAC=∠BDC')
  const body = [seg(A, B), seg(B, C), seg(C, Dd), seg(Dd, A), seg(A, C), seg(B, Dd), angleMark(A, B, C, 30, 1), angleMark(Dd, B, C, 30, 1)]
  ve('NDT-H3-48', [A, B, C, Dd], body, [D(A, 'A'), D(B, 'B'), D(C, 'C'), D(Dd, 'D'), D(M, 'M', { huong: 90 })], P(cx, cy))
}

// ═════════ 49: tam giác nhọn, hai đường cao BD, CE cắt nhau tại H ═════════
{
  const S = mk(60, 40, 235)
  const B = S(0, 0), C = S(5, 0), A = S(1.8, 3.6)
  const Dd = foot(B, A, C), E = foot(C, A, B), H = inter(B, Dd, C, E)
  near(dt(sub(B, Dd), sub(A, C)), 0, 1e-6); near(dt(sub(C, E), sub(A, B)), 0, 1e-6)
  const body = [seg(A, B), seg(B, C), seg(C, A), seg(B, Dd), seg(C, E), rightAngle(Dd, B, C, 11), rightAngle(E, C, B, 11)]
  ve('NDT-H3-49', [A, B, C], body, [D(A, 'A'), D(B, 'B'), D(C, 'C'), D(Dd, 'D'), D(E, 'E'), D(H, 'H', { huong: 100 })])
}

// ═════════ 50: ∆ABC vuông tại A, đường cao AH (A góc dưới trái, AB đứng, AC ngang) ═════════
{
  const S = mk(66, 40, 230)
  const A = S(0, 0), B = S(0, 3.1), C = S(4.6, 0)
  const H = foot(A, B, C)
  near(dt(sub(H, A), sub(C, B)), 0, 1e-6)
  const body = [seg(A, B), seg(B, C), seg(C, A), seg(A, H), rightAngle(A, B, C, 14), rightAngle(H, A, C, 12)]
  ve('NDT-H3-50', [A, B, C], body, [D(A, 'A', { huong: 225 }), D(B, 'B'), D(C, 'C'), D(H, 'H', { huong: 300 })])
}

// ═════════ 51: tam giác nhọn, ba đường cao AD, BE, CF cắt nhau tại H (+ hình lời giải a, b) ═════════
{
  const S = mk(62, 40, 250)
  const B = S(0, 0), C = S(5, 0), A = S(1.7, 3.9)
  const Dd = foot(A, B, C), E = foot(B, A, C), F = foot(C, A, B), H = inter(A, Dd, B, E)
  near(dt(sub(A, Dd), sub(C, B)), 0, 1e-6); near(dt(sub(B, E), sub(C, A)), 0, 1e-6); near(dt(sub(C, F), sub(B, A)), 0, 1e-6)
  console.assert(dist(H, C) > 0 && H.y < B.y && H.y > A.y)
  const goc3 = [seg(A, B), seg(B, C), seg(C, A), seg(A, Dd), seg(B, E), seg(C, F),
    rightAngle(Dd, A, C, 10), rightAngle(E, B, A, 10), rightAngle(F, C, B, 10)]
  const nh = [D(A, 'A'), D(B, 'B'), D(C, 'C'), D(Dd, 'D'), D(E, 'E', { huong: 20 }), D(F, 'F', { huong: 160 }), D(H, 'H', { huong: 80 })]
  ve('NDT-H3-51', [A, B, C], goc3, nh)
  ve('NDT-H3-51_a_lg', [A, B, C], [...goc3, red(segDash(E, F))], nh)
  ve('NDT-H3-51_b_lg', [A, B, C], [...goc3, red(segDash(E, F) + segDash(F, Dd) + segDash(Dd, E))], nh)
}

// ═════════ 52a: AD phân giác trong; hình lời giải thêm E trên tia AD ═════════
{
  const S = mk(60, 40, 215)
  const B = S(0, 0), C = S(5, 0), A = S(1.4, 3.3)
  const AB = dist(A, B), AC = dist(A, C)
  const Dd = lerp(B, C, AB / (AB + AC))
  near(goc(A, B, Dd), goc(A, Dd, C), 1e-6, 'AD phân giác')
  const base = [seg(A, B), seg(B, C), seg(C, A), seg(A, Dd), angleMark(A, B, Dd, 34, 1), angleMark(A, Dd, C, 42, 1)]
  const nh = [D(A, 'A'), D(B, 'B'), D(C, 'C'), D(Dd, 'D')]
  ve('NDT-H3-52a', [A, B, C], base, nh)
  // E thứ hai của đường thẳng AD với đường tròn ngoại tiếp ABC (∠AEB = ∠ACB)
  const ux = (B.x - A.x), uy = (B.y - A.y), vx = (C.x - A.x), vy = (C.y - A.y), dd = 2 * (ux * vy - uy * vx)
  const O = P(A.x + (vy * (ux * ux + uy * uy) - uy * (vx * vx + vy * vy)) / dd, A.y + (ux * (vx * vx + vy * vy) - vx * (ux * ux + uy * uy)) / dd)
  const w = sub(Dd, A), t = 2 * dt(sub(O, A), w) / dt(w, w), E = P(A.x + t * w.x, A.y + t * w.y)
  near(goc(E, A, B), goc(C, A, B), 1e-6, '∠AEB=∠ACB'); console.assert(t > 1, 'D giữa A và E')
  near(dist(A, Dd) * dist(Dd, E), dist(B, Dd) * dist(Dd, C), 1e-6, 'AD·DE=DB·DC')
  ve('NDT-H3-52a_lg', [A, B, C, E], [...base, red(segDash(Dd, E) + segDash(B, E)),
    angleMark(E, A, B, 30, 2), angleMark(C, A, B, 30, 2), angleMark(Dd, B, E, 26, 3), angleMark(Dd, A, C, 26, 3)],
  [...nh, D(E, 'E')])
}

// ═════════ 52b: AD phân giác ngoài tại A (D ∈ BC, ngoài đoạn BC phía C); hình lời giải thêm E trên tia DA ═════════
{
  const S = mk(48, 30, 230)
  const B = S(0, 0), C = S(4, 0), A = S(3.75, 2.49)
  const AB = dist(A, B), AC = dist(A, C), BC = dist(B, C)
  console.assert(AB > AC)
  const Dd = P(C.x + BC * AC / (AB - AC), C.y)               // DB/DC = AB/AC, D ngoài đoạn BC phía C
  near(dist(Dd, B) / dist(Dd, C), AB / AC, 1e-9, 'DB/DC=AB/AC')
  const x = P(A.x + (A.x - B.x) * 0.38, A.y + (A.y - B.y) * 0.38)            // tia Ax đối của tia AB
  near(goc(A, C, Dd), goc(A, Dd, x), 1e-6, 'AD phân giác góc ngoài')
  const base = [seg(A, B), seg(B, Dd), seg(C, A), seg(A, Dd), seg(A, x), angleMark(A, C, Dd, 30, 1), angleMark(A, Dd, x, 38, 1)]
  const nh = [D(A, 'A'), D(B, 'B'), D(C, 'C', { huong: 270 }), D(Dd, 'D'), D(x, 'x', { chau: false, huong: 40 })]
  ve('NDT-H3-52b', [A, B, Dd, x], base, nh)
  const DA = sub(A, Dd), DB = dist(Dd, B) * dist(Dd, C) / dist(Dd, A)           // DA·DE = DB·DC
  const E = P(Dd.x + DA.x / dist(Dd, A) * DB, Dd.y + DA.y / dist(Dd, A) * DB)
  console.assert(dist(Dd, E) > dist(Dd, A), 'A giữa D và E')
  near(goc(E, A, B), goc(C, A, Dd), 1e-6, '∠AEB=∠ACD')
  ve('NDT-H3-52b_lg', [A, B, Dd, x, E], [...base.slice(0, 5), red(segDash(A, E) + segDash(B, E)),
    angleMark(A, C, Dd, 30, 1), angleMark(A, Dd, x, 38, 1), angleMark(E, A, B, 28, 2), angleMark(C, A, Dd, 28, 2)],
  [...nh, D(E, 'E')])
}

// ═════════ 53: ABCD có ∠ABC = ∠ADC, E = AB ∩ CD (A giữa B, E; D giữa C, E); hình lời giải thêm tia Ex, điểm N ═════════
{
  const k = 66, S = mk(k, 70, 330)
  const Bm = P(0, 0), Cm = P(5, 0), Em = P(1, 4)
  const ang = (v, p, q) => { const a = sub(p, v), b = sub(q, v); return Math.acos(dt(a, b) / Math.hypot(a.x, a.y) / Math.hypot(b.x, b.y)) * 180 / Math.PI }
  const s = 0.3, Am = lerp(Bm, Em, s), tb = ang(Bm, Am, Cm)
  let lo = 0.5, hi = 0.99
  const f = (u) => ang(lerp(Cm, Em, u), Am, Cm) - tb
  console.assert(f(lo) > 0 && f(hi) < 0, 'nghiệm bị kẹp')
  for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m }
  const Dm = lerp(Cm, Em, (lo + hi) / 2)
  const B = S(Bm.x, Bm.y), C = S(Cm.x, Cm.y), E = S(Em.x, Em.y), A = S(Am.x, Am.y), Dd = S(Dm.x, Dm.y)
  near(goc(B, A, C), goc(Dd, A, C), 1e-6, '∠ABC=∠ADC')
  console.assert(goc(B, A, C) + goc(C, B, Dd) < 180, '∠B+∠C<180')
  const base = [seg(B, E), seg(C, E), seg(B, C), seg(A, Dd), seg(A, C), angleMark(B, A, C, 30, 2), angleMark(Dd, A, C, 30, 2)]
  const nh = [D(A, 'A', { huong: 180 }), D(B, 'B'), D(C, 'C'), D(Dd, 'D', { huong: 0 }), D(E, 'E')]
  ve('NDT-H3-53', [A, B, C, E], base, nh, P((B.x + C.x) / 2, (B.y + E.y) / 2))
  // N: A giữa C và N, AN = AB·AE/AC  ⇒ ∆ABC ∽ ∆ANE
  const u = sub(A, C), lenu = Math.hypot(u.x, u.y), AN = dist(A, B) * dist(A, E) / dist(A, C)
  const N = P(A.x + u.x / lenu * AN, A.y + u.y / lenu * AN)
  near(goc(E, A, N), goc(C, A, B), 1e-6, '∠AEN=∠ACB')
  ve('NDT-H3-53_lg', [A, B, C, E, N], [...base.slice(0, 5), red(segDash(A, N) + segDash(N, E)),
    angleMark(B, A, C, 30, 2), angleMark(Dd, A, C, 30, 2), angleMark(C, A, B, 26, 1), angleMark(E, A, N, 26, 1),
    angleMark(A, B, C, 24, 3)],
  [...nh, D(N, 'N', { huong: 200 })], P((B.x + C.x) / 2, (B.y + E.y) / 2))
}

// ═════════ 54a: hình vuông ABCD, M ∈ AB, BH ⊥ CM, HN ⊥ DH, N ∈ BC ═════════
{
  const S = mk(250, 50, 300)
  const Am = P(0, 1), Bm = P(1, 1), Cm = P(1, 0), Dm = P(0, 0), Mm = P(0.34, 1)
  const Hm = foot(Bm, Cm, Mm)
  const nyv = Hm.y - (1 - Hm.x) * Hm.x / Hm.y                                    // (N−H)·(H−D) = 0 với N = (1, y)
  const Nm = P(1, nyv)
  const A = S(Am.x, Am.y), B = S(Bm.x, Bm.y), C = S(Cm.x, Cm.y), Dd = S(Dm.x, Dm.y), M = S(Mm.x, Mm.y), H = S(Hm.x, Hm.y), N = S(Nm.x, Nm.y)
  near(dt(sub(N, H), sub(H, Dd)), 0, 1e-6, 'HN⊥DH'); near(dt(sub(B, H), sub(C, M)), 0, 1e-6, 'BH⊥CM')
  console.assert(nyv > 0 && nyv < 1)
  const body = [seg(A, B), seg(B, C), seg(C, Dd), seg(Dd, A), seg(C, M), seg(B, H), seg(Dd, H), seg(H, N),
    rightAngle(A, B, Dd, 11), rightAngle(B, A, C, 11), rightAngle(C, B, Dd, 11), rightAngle(Dd, A, C, 11),
    rightAngle(H, C, B, 8), rightAngle(H, Dd, N, 15)]
  ve('NDT-H3-54a', [A, B, C, Dd], body, [D(A, 'A'), D(B, 'B'), D(C, 'C'), D(Dd, 'D'), D(M, 'M', { huong: 90 }), D(H, 'H', { huong: 150 }), D(N, 'N', { huong: 0 })])
}

// ═════════ 54b: ∆ABC (AB=2, AC=3, BC=4 là bộ ba cạnh duy nhất thoả đề), D ∈ BC, CD = CA ═════════
{
  const S = mk(84, 40, 170)
  const B = S(0, 0), C = S(4, 0), Ax = (4 - 9 + 16) / 8
  const A = S(Ax, Math.sqrt(4 - Ax * Ax))
  const Dd = S(1, 0)
  near(dist(A, B), 2 * 84, 1e-6); near(dist(A, C), 3 * 84, 1e-6); near(dist(C, Dd), dist(C, A), 1e-6, 'CD=CA')
  const body = [seg(A, B), seg(B, C), seg(C, A), seg(A, Dd), tick(C, A, 1, 0.5), tick(C, Dd, 1, 0.5)]
  ve('NDT-H3-54b', [A, B, C], body, [D(A, 'A'), D(B, 'B'), D(C, 'C'), D(Dd, 'D', { huong: 270 })])
}

await xuatTat(OUT)
