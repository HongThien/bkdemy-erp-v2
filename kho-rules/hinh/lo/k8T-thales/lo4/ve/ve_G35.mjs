// ve_G35.mjs — hình VHB2 §18 BT274–279 + §19 VD43, BT280, BT281 (trạm G35).
// Chạy từ thư mục repo:  node <TH>\ve\ve_G35.mjs   → <TH>\hinh_G35\*.svg + *.png
import { P, seg, segDash, tick, angleMark, rightAngle, dot, label, num, lerp, mid, inter, foot, hinh, xuatTat, add, dist, goc, trongTam, angleText }
  from 'file:///C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/scripts/anh/ve_hinh_lib.mjs'
import { doanCatKhung } from 'file:///C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/scripts/anh/nhan_khong_de.mjs'

const OUT = 'C:/Users/WBPC/AppData/Local/Temp/claude/s/697065144413/scratchpad/h8t4/hinh_G35'
const near = (a, b, e = 0.05, m = 'sai dữ kiện') => console.assert(Math.abs(a - b) < e, m, a, b)
const OPT = { pad: 46, padDuoi: 56 }
const CO = 26
const rong = (t) => [...t].reduce((s, ch) => s + CO * (/[A-Z]/.test(ch) ? 0.68 : /[a-z0-9]/.test(ch) ? 0.5 : /['′’]/.test(ch) ? 0.28 : 0.5), 0)

// ── bộ dựng hình có đặt tên điểm tự tránh nét (cùng cách kiểm của kiem_nhan.mjs) ──
class Fig {
  constructor() { this.body = []; this.segs = []; this.pts = []; this.noms = []; this.hop = [] }
  L(a, b) { this.body.push(seg(a, b)); this.segs.push([[a.x, a.y], [b.x, b.y]]); this.pts.push(a, b) }
  D(a, b) { this.body.push(`<g stroke="#d1495b">${segDash(a, b)}</g>`); this.segs.push([[a.x, a.y], [b.x, b.y]]); this.pts.push(a, b) }
  raw(s) { this.body.push(s) }
  tickM(a, b, n = 1, t = 0.5) { this.body.push(tick(a, b, n, t)); const m = lerp(a, b, t); this.hop.push({ x0: m.x - 12, y0: m.y - 12, x1: m.x + 12, y1: m.y + 12 }) }
  RA(v, p, q, s = 12) { this.body.push(rightAngle(v, p, q, s)); const u = (x) => { const l = dist(x, v); return P((x.x - v.x) / l, (x.y - v.y) / l) }, a = u(p), b = u(q)
    const c = P(v.x + (a.x + b.x) * s, v.y + (a.y + b.y) * s); this.hop.push({ x0: Math.min(v.x, c.x) - 1, y0: Math.min(v.y, c.y) - 1, x1: Math.max(v.x, c.x) + 1, y1: Math.max(v.y, c.y) + 1 }) }
  AM(v, p, q, r = 26, n = 1) { this.body.push(angleMark(v, p, q, r, n)); const R = r + 6 * (n - 1)
    const a = Math.atan2(p.y - v.y, p.x - v.x), b = Math.atan2(q.y - v.y, q.x - v.x); let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI
    for (let i = 0; i < 12; i++) { const t0 = a + d * i / 12, t1 = a + d * (i + 1) / 12
      this.segs.push([[v.x + R * Math.cos(t0), v.y + R * Math.sin(t0)], [v.x + R * Math.cos(t1), v.y + R * Math.sin(t1)]]) } }
  N(p, t, dx = 0, dy = 0, size = 22) { this.body.push(num(p, t, dx, dy, size)); const w = [...t].reduce((s, ch) => s + size * (/[A-Z]/.test(ch) ? 0.68 : 0.5), 0)
    this.hop.push({ x0: p.x + dx - w / 2 - 2, y0: p.y + dy - size * 0.75, x1: p.x + dx + w / 2 + 2, y1: p.y + dy + size * 0.22 }); this.pts.push(P(p.x + dx - w / 2, p.y + dy - size), P(p.x + dx + w / 2, p.y + dy + 6)) }
  // điểm có chấm + tên; huong = góc ưu tiên (độ, 0 phải, 90 lên); null = ra xa tâm
  pt(p, ten, huong = null, chamDiem = true) { if (chamDiem) this.body.push(dot(p)); this.pts.push(p); if (ten) this.noms.push({ p, ten, huong }); this.allPts = (this.allPts ?? []).concat([p]) }
  nhanXong(tam) {
    const dat = [], dots = this.allPts ?? []
    const chong = (a, b) => !(a.x1 < b.x0 || b.x1 < a.x0 || a.y1 < b.y0 || b.y1 < a.y0)
    for (const n of this.noms) {
      const w = rong(n.ten), hc = CO * 0.9
      const g0 = n.huong != null ? n.huong * Math.PI / 180 : Math.atan2(-(n.p.y - tam.y), n.p.x - tam.x)
      let chon = null
      outer: for (const kc of [6, 8, 10, 13, 17, 22, 28, 34]) for (let i = 0; i < 32; i++) {
        const g = g0 + Math.ceil(i / 2) * (i % 2 ? 1 : -1) * Math.PI / 16, u = [Math.cos(g), -Math.sin(g)]
        const cx = n.p.x + u[0] * (kc + w / 2 * Math.abs(u[0])), cy = n.p.y + u[1] * (kc + hc / 2 * Math.abs(u[1]))
        const k = { x0: cx - w / 2, y0: cy - hc / 2 - 1, x1: cx + w / 2, y1: cy + hc / 2 + 1 }
        if (this.segs.some(([a, b]) => doanCatKhung(a, b, k, 2))) continue
        { const nx = Math.max(k.x0, Math.min(n.p.x, k.x1)), ny = Math.max(k.y0, Math.min(n.p.y, k.y1)); if (Math.hypot(nx - n.p.x, ny - n.p.y) < 8) continue }
        if (dots.some((d) => d !== n.p && (d.x > k.x0 - 5 && d.x < k.x1 + 5 && d.y > k.y0 - 5 && d.y < k.y1 + 5))) continue
        if (dat.some((o) => chong(o, { x0: k.x0 - 1, y0: k.y0 - 1, x1: k.x1 + 1, y1: k.y1 + 1 })) || this.hop.some((o) => chong(o, k))) continue
        chon = { k, cx, cy }; break outer
      }
      if (!chon) { console.warn(`⚠ không có chỗ cho tên ${n.ten}`); const cx = n.p.x + 14, cy = n.p.y - 14; chon = { k: { x0: cx - w / 2, y0: cy - hc / 2, x1: cx + w / 2, y1: cy + hc / 2 }, cx, cy } }
      dat.push(chon.k)
      this.body.push(label(P(chon.cx, chon.cy + hc / 2 - CO * 0.18), n.ten, 0, 0))
    }
  }
  xuat(ten, tam, opt = OPT) { this.nhanXong(tam); hinh(ten, this.pts, this.body, opt) }
}
const dotAll = (F, ...ps) => ps
const diem = (F, p, t, h) => F.pt(p, t, h)

// ═════════════ BT274: hình vuông ABCD cạnh 2 cm, E, F trung điểm AD, DC; I = AF∩BE, H = AF∩BD ═════════════
{
  const k = 100, ox = 70, oy = 260, S = (x, y) => P(ox + k * x, oy - k * y)
  const A = S(0, 2), B = S(2, 2), C = S(2, 0), D = S(0, 0), E = S(0, 1), Fp = S(1, 0)
  const I = inter(A, Fp, B, E), H = inter(A, Fp, B, D)
  const K = P(H.x, D.y), L = P(H.x, A.y)
  near((I.x - ox) / k, 0.4); near((H.x - ox) / k, 2 / 3)
  const tam = mid(A, C)
  const co = (F) => {
    F.L(A, B); F.L(B, C); F.L(C, D); F.L(D, A); F.L(A, Fp); F.L(B, E); F.L(B, D)
    F.RA(A, B, D, 13); F.RA(B, A, C, 13); F.RA(C, B, D, 13); F.RA(D, A, C, 13)
    F.tickM(A, B, 1, 0.5); F.tickM(B, C, 1, 0.5)
    F.tickM(A, E, 2, 0.5); F.tickM(E, D, 2, 0.5); F.tickM(D, Fp, 2, 0.5); F.tickM(Fp, C, 2, 0.5)
    F.N(P(mid(A, B).x, A.y - 22), '2 cm', 0, 0, 20)
  }
  {
    const F = new Fig(); co(F)
    for (const [p, t] of [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D'], [E, 'E'], [Fp, 'F'], [I, 'I'], [H, 'H']]) F.pt(p, t)
    F.xuat('VHB2-274', tam)
  }
  {
    const F = new Fig(); co(F)
    F.D(L, K); F.RA(K, D, H, 11); F.RA(L, A, H, 11)
    F.RA(I, A, E, 11)
    for (const [p, t] of [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D'], [E, 'E'], [Fp, 'F'], [I, 'I'], [H, 'H'], [K, 'K'], [L, 'L']]) F.pt(p, t)
    F.xuat('VHB2-274_lg', tam)
  }
}

// ═════════════ BT275: hai tam giác đồng dạng (cạnh 3 cm, diện tích 6 cm²; lớn gấp đôi) ═════════════
{
  const k = 32, ox = 50, oy = 300
  const S = (x, y, s = 1, dx = 0) => P(ox + dx + k * s * x, oy - k * s * y)
  const a1 = S(0, 0), b1 = S(3, 0), c1 = S(1, 4)
  const dx2 = 3 * k + 70
  const a2 = S(0, 0, 2, dx2), b2 = S(3, 0, 2, dx2), c2 = S(1, 4, 2, dx2)
  near(goc(a1, b1, c1), goc(a2, b2, c2), 1e-6); near(goc(b1, a1, c1), goc(b2, a2, c2), 1e-6)
  const F = new Fig()
  for (const [a, b, c, r] of [[a1, b1, c1, 20], [a2, b2, c2, 26]]) {
    F.L(a, b); F.L(b, c); F.L(c, a)
    F.AM(a, b, c, r, 1); F.AM(b, c, a, r, 2); F.AM(c, a, b, r, 3)
  }
  F.N(P((a1.x + b1.x) / 2, a1.y + 24), '3 cm', 0, 0, 20)
  F.N(P((a1.x + b1.x) / 2, a1.y + 52), 'tam giác nhỏ', 0, 0, 20)
  F.N(P((a2.x + b2.x) / 2, a2.y + 28), 'tam giác lớn', 0, 0, 20)
  F.xuat('VHB2-275', P(0, 0), { pad: 40, padDuoi: 40 })
}

// ═════════════ BT276: tam giác ABC có B=60°, C=20°, BC=4; D trung điểm AC; E∈CB, CE=CD ═════════════
{
  const k = 84, ox = 60, oy = 300, S = (x, y) => P(ox + k * x, oy - k * y)
  const B = S(0, 0), C = S(4, 0)
  const c = 4 * Math.sin(20 * Math.PI / 180) / Math.sin(100 * Math.PI / 180)
  const A = S(c * Math.cos(Math.PI / 3), c * Math.sin(Math.PI / 3))
  near(goc(B, A, C), 60, 1e-6); near(goc(C, A, B), 20, 1e-6)
  const D = mid(A, C), E = lerp(C, B, dist(C, D) / dist(B, C))
  const Fq = S(2, 2 * Math.sqrt(3))
  const G = lerp(Fq, B, dist(A, B) / dist(Fq, B))
  near(dist(C, E), dist(C, D), 1e-6); near(dist(Fq, G), dist(A, B), 1e-6); near(dist(C, G), dist(C, A), 1e-6)
  const co = (F) => {
    F.L(A, B); F.L(B, C); F.L(C, A); F.L(B, D); F.L(E, D)
    F.tickM(A, D, 1, 0.5); F.tickM(D, C, 1, 0.5); F.tickM(C, E, 1, 0.8)
  }
  {
    const F = new Fig(); co(F)
    F.AM(B, C, A, 36, 1); F.N(P(B.x + 62, B.y - 26), '60°', 0, 0, 19)
    F.AM(C, A, B, 46, 1); F.N(P(C.x - 92, C.y - 8), '20°', 0, 0, 16)
    F.N(P(mid(B, C).x + 30, B.y + 28), '4 cm', 0, 0, 20)
    for (const [p, t, h] of [[A, 'A', 110], [B, 'B', 225], [C, 'C', 315], [D, 'D', 60], [E, 'E', 270]]) F.pt(p, t, h)
    F.xuat('VHB2-276', trongTam([A, B, C]))
  }
  {
    const F = new Fig(); co(F)
    const Q = foot(B, A, C)                                   // soát B: lời giải kẻ BQ ⊥ AC (Q trên tia đối của tia AC)
    near((Q.x - A.x) * (C.x - A.x) + (Q.y - A.y) * (C.y - A.y) < 0 ? 1 : 0, 1, 1e-9)
    F.D(A, Fq); F.D(B, Fq); F.D(C, Fq); F.D(C, G); F.D(A, Q); F.D(B, Q); F.RA(Q, B, A, 9)
    F.tickM(A, B, 2, 0.5); F.tickM(G, Fq, 2, 0.5)
    F.AM(C, A, B, 36, 1); F.AM(C, G, A, 52, 1); F.AM(C, Fq, G, 36, 1)
    for (const [p, t, h] of [[A, 'A', 0], [B, 'B', 225], [C, 'C', 315], [D, 'D', 20], [E, 'E', 270], [Fq, 'F', 90], [G, 'G', 160], [Q, 'Q', 180]]) F.pt(p, t, h)
    F.xuat('VHB2-276_lg', trongTam([B, C, Fq]))
  }
}

// ═════════════ BT277: tam giác ABC cân tại A, trực tâm H chia đường cao AE theo tỉ số 7:1 ═════════════
{
  const b = 1, h = Math.sqrt(8) * b, k = 78, ox = 150, oy = 280, S = (x, y) => P(ox + k * x, oy - k * y)
  const E = S(0, 0), A = S(0, h), B = S(-b, 0), C = S(b, 0), H = S(0, h / 8)
  near(dist(A, H) / dist(H, E), 7, 1e-6)
  const a = dist(B, C), bb = dist(A, C), cc = dist(A, B)
  const I = P((a * A.x + bb * B.x + cc * C.x) / (a + bb + cc), (a * A.y + bb * B.y + cc * C.y) / (a + bb + cc))
  const Kf = foot(B, A, C)
  near(dist(A, I) / dist(I, E), 3, 1e-6)
  const co = (F) => { F.L(A, B); F.L(B, C); F.L(C, A); F.L(A, E); F.RA(E, A, C, 12); F.tickM(A, B, 1, 0.5); F.tickM(A, C, 1, 0.5) }
  {
    const F = new Fig(); co(F)
    for (const [p, t, h2] of [[A, 'A', 90], [B, 'B', 225], [C, 'C', 315], [E, 'E', 270], [H, 'H', 0]]) F.pt(p, t, h2)
    F.xuat('VHB2-277', trongTam([A, B, C]))
  }
  {
    const F = new Fig(); co(F)
    F.D(B, Kf); F.D(B, I); F.RA(Kf, B, A, 11)
    F.AM(A, E, B, 30, 2); F.AM(B, E, H, 36, 2)
    F.AM(B, A, I, 52, 1); F.AM(B, I, C, 60, 1)
    for (const [p, t, h2] of [[A, 'A', 90], [B, 'B', 225], [C, 'C', 315], [E, 'E', 270], [H, 'H', 0], [I, 'I', 0], [Kf, 'K', 30]]) F.pt(p, t, h2)
    F.xuat('VHB2-277_lg', trongTam([A, B, C]))
  }
}

// ═════════════ BT278: AI=IK=KB, BD=DE=EC, AF=FG=GC; M=AD∩BF, N=BG∩CK, P=AE∩CI ═════════════
{
  const A = P(190, 40), B = P(40, 350), C = P(450, 350)
  const I = lerp(A, B, 1 / 3), K = lerp(A, B, 2 / 3), D = lerp(B, C, 1 / 3), E = lerp(B, C, 2 / 3), Fq = lerp(A, C, 1 / 3), G = lerp(A, C, 2 / 3)
  const M = inter(A, D, B, Fq), N = inter(B, G, C, K), Pp = inter(A, E, C, I)
  near(dist(N, Pp), dist(A, B) / 5, 1e-6)
  const tam = trongTam([A, B, C])
  const co = (F) => {
    F.L(A, B); F.L(B, C); F.L(C, A)
    F.L(A, D); F.L(B, Fq); F.L(B, G); F.L(C, K); F.L(A, E); F.L(C, I)
    F.tickM(A, I, 1, 0.5); F.tickM(I, K, 1, 0.5); F.tickM(K, B, 1, 0.5)
    F.tickM(B, D, 2, 0.5); F.tickM(D, E, 2, 0.5); F.tickM(E, C, 2, 0.5)
    F.tickM(A, Fq, 3, 0.5); F.tickM(Fq, G, 3, 0.5); F.tickM(G, C, 3, 0.5)
  }
  const nhan = (F) => {
    for (const [p, t, h] of [[A, 'A', 90], [B, 'B', 225], [C, 'C', 315], [I, 'I', 180], [K, 'K', 180], [D, 'D', 270], [E, 'E', 270], [Fq, 'F', 0], [G, 'G', 0], [M, 'M', 135], [N, 'N', 270], [Pp, 'P', 45]]) F.pt(p, t, h)
  }
  { const F = new Fig(); co(F); nhan(F); F.xuat('VHB2-278', tam) }
  { const F = new Fig(); co(F); F.D(K, G); F.D(E, I); F.D(D, Fq); nhan(F); F.xuat('VHB2-278_a_lg', tam) }
  { const F = new Fig(); co(F); F.D(M, N); F.D(N, Pp); F.D(Pp, M); nhan(F); F.xuat('VHB2-278_b_lg', tam) }
}

// ═════════════ BT279: tam giác ABC vuông tại A (A góc dưới trái, AB đứng), AH cao, BE phân giác, DG⊥BE tại E ═════════════
{
  const b = 30, c = 60 * Math.SQRT2, k = 4.6, ox = 70, oy = 190, S = (x, y) => P(ox + k * x, oy - k * y)
  const A = S(0, 0), B = S(0, b), C = S(c, 0)
  const BC = Math.hypot(b, c), e = c * b / (b + BC)
  const E = S(e, 0), dirv = P(b, e)
  const D = S(0, -e * e / b)
  const dd = Math.hypot(D.x - E.x, D.y - E.y)
  const G = inter(E, D, B, C), H = foot(A, B, C), Fq = foot(E, B, C)
  const N = inter(E, P(E.x + (C.x - B.x), E.y + (C.y - B.y)), A, B), M = inter(A, H, N, E)
  near(dist(A, D) / k, 15, 1e-6); near(dist(H, Fq) / k, 20, 1e-6)
  const tam = trongTam([A, B, C])
  const co = (F) => {
    F.L(A, B); F.L(A, C); F.L(B, C); F.L(B, E); F.L(A, H); F.L(D, G); F.L(E, Fq); F.L(D, A)
    F.RA(A, B, C, 12); F.RA(H, A, C, 11); F.RA(Fq, E, C, 11)
    const ue = P((B.x - E.x) / dist(B, E), (B.y - E.y) / dist(B, E)), ug = P((G.x - E.x) / dist(G, E), (G.y - E.y) / dist(G, E))
    F.RA(E, B, G, 11)
    F.AM(B, A, E, 34, 1); F.AM(B, E, C, 42, 1)
  }
  const nom = (F, extra = []) => {
    for (const [p, t, h] of [[A, 'A', 225], [B, 'B', 135], [C, 'C', 315], [E, 'E', 100], [D, 'D', 225], [G, 'G', 315], [H, 'H', 270], [Fq, 'F', 270], ...extra]) F.pt(p, t, h)
  }
  {
    const F = new Fig(); co(F)
    F.N(P(A.x - 44, (A.y + D.y) / 2 + 6), '15 cm', 0, 0, 18)
    { const vx = C.x - B.x, vy = C.y - B.y, l = Math.hypot(vx, vy); let nx = -vy / l, ny = vx / l; const m = mid(H, Fq); if ((m.x - A.x) * nx + (m.y - A.y) * ny < 0) { nx = -nx; ny = -ny } F.N(P(m.x + nx * 24, m.y + ny * 24 + 6), '20 cm', 0, 0, 18) }
    nom(F); F.xuat('VHB2-279', tam)
  }
  {
    const F = new Fig(); co(F)
    F.D(E, N); F.RA(M, A, N, 10); F.tickM(D, E, 1, 0.5); F.tickM(E, G, 1, 0.5)
    F.N(P(A.x - 44, (A.y + D.y) / 2 + 6), '15 cm', 0, 0, 18)
    { const vx = C.x - B.x, vy = C.y - B.y, l = Math.hypot(vx, vy); let nx = -vy / l, ny = vx / l; const m = mid(H, Fq); if ((m.x - A.x) * nx + (m.y - A.y) * ny < 0) { nx = -nx; ny = -ny } F.N(P(m.x + nx * 24, m.y + ny * 24 + 6), '20 cm', 0, 0, 18) }
    nom(F, [[N, 'N', 180], [M, 'M', 80]]); F.xuat('VHB2-279_lg', tam)
  }
}

// ═════════════ VD43: ngọn đèn A, cọc BB′ và CC′ dài 1,6 m; bóng BD = 0,4 m, CE = 0,6 m; BC = 1,4 m ═════════════
{
  const k = 66, ox = 140, oy = 330, S = (x, y) => P(ox + k * x, oy - k * y)
  const H = S(0, 0), A = S(0, 3.84), B = S(-0.56, 0), C = S(0.84, 0), D = S(-0.96, 0), E = S(1.44, 0), B1 = S(-0.56, 1.6), C1 = S(0.84, 1.6), I = S(0, 1.6)
  const co = (F) => {
    F.L(D, E); F.L(A, H); F.L(B, B1); F.L(C, C1); F.L(A, D); F.L(A, E)
    F.RA(B, B1, C, 11); F.RA(C, C1, B, 11); F.RA(H, A, C, 11)
    // thước đo dưới đất
    const y = oy + 50
    for (const [p, q, t] of [[D, B, '0,4 m'], [B, C, '1,4 m'], [C, E, '0,6 m']]) {
      const a = P(p.x, y), bq = P(q.x, y)
      F.raw(seg(a, bq)); F.raw(seg(P(a.x, y - 5), P(a.x, y + 5))); F.raw(seg(P(bq.x, y - 5), P(bq.x, y + 5)))
      F.segs.push([[a.x, a.y], [bq.x, bq.y]])
      F.N(P((a.x + bq.x) / 2, y + 22), t, 0, 0, 17)
    }
    { const x = D.x - 26; F.raw(seg(P(x, oy), P(x, B1.y))); F.raw(seg(P(x - 5, oy), P(x + 5, oy))); F.raw(seg(P(x - 5, B1.y), P(x + 5, B1.y))); F.segs.push([[x, oy], [x, B1.y]]); F.N(P(x - 22, (oy + B1.y) / 2 + 6), '1,6 m', 0, 0, 17) }
    F.tickM(B, B1, 1, 0.5); F.tickM(C, C1, 1, 0.5)
  }
  const nom = (F, extra = []) => { for (const [p, t, h] of [[A, 'A', 60], [H, 'H', 270], [B, 'B', 270], [C, 'C', 270], [D, 'D', 270], [E, 'E', 270], [B1, "B′", 135], [C1, "C′", 45], ...extra]) F.pt(p, t, h) }
  { const F = new Fig(); co(F); nom(F); F.xuat('VHB2-VD43', P(ox, oy - 150), { pad: 46, padDuoi: 40 }) }
  { const F = new Fig(); co(F); F.D(B1, C1); F.RA(I, A, C1, 10); nom(F, [[I, 'I', 135]]); F.xuat('VHB2-VD43_lg', P(ox, oy - 150), { pad: 46, padDuoi: 40 }) }
}

// ═════════════ BT280: người đứng cách nhà 200 m, que dài 5 cm cách mắt 40 cm vừa che hết nhà ═════════════
{
  const O = P(60, 200), xq = 150, xn = 410
  const hq = 30, hn = hq * (xn - O.x) / (xq - O.x)               // sơ đồ không theo tỉ lệ
  const B = P(xq, O.y + hq), Cq = P(xq, O.y - hq), Pn = P(xn, O.y + hn), Qn = P(xn, O.y - hn)
  const K = P(xq, O.y), L = P(xn, O.y)
  near((Pn.y - O.y) / (B.y - O.y), (xn - O.x) / (xq - O.x), 1e-6)
  const thuoc = (F, a, b, y, t) => { F.raw(seg(P(a, y), P(b, y))); F.raw(seg(P(a, y - 5), P(a, y + 5))); F.raw(seg(P(b, y - 5), P(b, y + 5))); F.segs.push([[a, y], [b, y]]); F.N(P((a + b) / 2, y + 24), t, 0, 0, 18) }
  const yd = O.y + hn + 34
  {
    const F = new Fig(); F.L(B, Cq); F.L(Pn, Qn); F.L(O, Qn); F.L(O, Pn)
    F.body.push(dot(O)); F.pts.push(O)
    F.raw(`<g stroke-dasharray="3 5" stroke-width="1.2">${seg(O, L)}</g>`); F.segs.push([[O.x, O.y], [L.x, L.y]])
    F.N(P(O.x - 6, O.y - 22), 'mắt', 0, 0, 20)
    F.N(P(xq - 40, B.y + 24), 'que 5 cm', 0, 0, 20)
    F.N(P(xn, Qn.y - 16), 'ngôi nhà', 0, 0, 20)
    thuoc(F, O.x, xq, O.y + 76, '40 cm'); thuoc(F, O.x, xn, yd, '200 m')
    F.N(P(240, Qn.y + 8), '(hình không theo tỉ lệ)', 0, 0, 16)
    hinh('VHB2-280', [O, B, Cq, Pn, Qn, P(O.x, yd + 40), P(O.x - 30, O.y), P(xn + 70, Qn.y - 30)], F.body, { pad: 30, padDuoi: 20 })
  }
  {
    const F = new Fig(); F.L(B, Cq); F.L(Pn, Qn); F.L(O, Qn); F.L(O, Pn)
    F.D(O, L); F.RA(K, Cq, O, 10); F.RA(L, Qn, O, 10)
    thuoc(F, O.x, xq, O.y + 76, '40 cm'); thuoc(F, O.x, xn, yd, '200 m')
    F.N(P(xq - 40, Pn.y - Pn.y + B.y + 24), '5 cm', 0, 0, 18)
    for (const [p, t, h] of [[O, 'O', 180], [B, 'B', 315], [Cq, 'C', 135], [Pn, 'P', 315], [Qn, 'Q', 45], [K, 'K', 60], [L, 'L', 45]]) F.pt(p, t, h)
    F.xuat('VHB2-280_lg', P(250, 200), { pad: 36, padDuoi: 20 })
  }
}

// ═════════════ BT281: giếng nước DE = 0,8 m; A, B, D thẳng hàng; BC ∥ DE; A, C, E thẳng hàng; AB = 0,9; BC = 0,2 ═════════════
{
  const k = 80, ox = 110, oy = 345, S = (x, y) => P(ox + k * x, oy - k * y)
  const AD = 3.6
  const D = S(0, 0), E = S(0.8, 0), A = S(0, AD), B = S(0, AD - 0.9), Cc = S(0.2, AD - 0.9), T = S(0.8, AD)
  near(dist(A, B) / k, 0.9); near(dist(B, Cc) / k, 0.2)
  const F = new Fig()
  F.L(A, D); F.L(T, E); F.L(D, E); F.L(B, S(0.8, AD - 0.9)); F.L(A, E)
  F.RA(D, A, E, 11)
  F.N(P(A.x - 38, (A.y + B.y) / 2 + 6), '0,9 m', 0, 0, 18)
  F.N(P(mid(Cc, S(0.8, AD - 0.9)).x, B.y - 9), '0,2 m', 0, 0, 14)
  F.N(P(mid(D, E).x, D.y + 38), '0,8 m', 0, 0, 18)
  for (const [p, t, h] of [[A, 'A', 135], [B, 'B', 180], [Cc, 'C', 315], [D, 'D', 225], [E, 'E', 315]]) F.pt(p, t, h)
  F.xuat('VHB2-281', P(ox + 40, oy - 150), { pad: 56, padDuoi: 30 })
}

await xuatTat(OUT)
