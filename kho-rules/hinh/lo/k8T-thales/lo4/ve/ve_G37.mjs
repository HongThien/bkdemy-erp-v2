// ve_G37.mjs — hình cho 8 bài DE_SAU (TCHH-5.1, 5.8, 5.15, 3.II.8, 3.II.VD10, 3.II.16, 4.7, 4.12), trạm G37.
// Chạy từ thư mục repo:  node <TH>/ve/ve_G37.mjs  → <TH>/hinh_G37/*.png + *.svg
// Dựng bằng toạ độ (đúng dữ kiện, console.assert), tên điểm đặt bằng bộ giải greedy dùng chính cổng kiemSvg (không đè đường / chạm điểm / chồng tên).
import { P, seg, segDash, tick, angleMark, rightAngle, dot, label, num, lerp, inter, foot, add, mul, dist, hinh, xuatTat, trongTam }
  from 'file:///C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/scripts/anh/ve_hinh_lib.mjs'
import { kiemSvg } from 'file:///C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/scripts/anh/nhan_khong_de.mjs'

const OUT = 'C:/Users/WBPC/AppData/Local/Temp/claude/s/697065144413/scratchpad/h8t4/hinh_G37'
const RED = (s) => `<g stroke="#d1495b">${s}</g>`
const near = (a, b, e = 1e-6, m = 'sai dữ kiện') => console.assert(Math.abs(a - b) < e * Math.max(1, Math.abs(a), Math.abs(b)), m, a, b)
const cross2 = (a, b) => a.x * b.y - a.y * b.x
const dotp = (a, b) => a.x * b.x + a.y * b.y
const sb = (a, b) => P(a.x - b.x, a.y - b.y)
const gocDo = (p, v, q) => Math.acos(dotp(sb(p, v), sb(q, v)) / (dist(v, p) * dist(v, q))) * 180 / Math.PI   // ∠pvq
const between = (a, x, b) => Math.abs(cross2(sb(b, a), sb(x, a))) < 1e-6 * dist(a, b) * dist(a, x) + 1e-9 && dotp(sb(a, x), sb(b, x)) < 0
const rotP = (p, o, deg) => { const t = deg * Math.PI / 180, v = sb(p, o); return P(o.x + v.x * Math.cos(t) - v.y * Math.sin(t), o.y + v.x * Math.sin(t) + v.y * Math.cos(t)) }

// ── cổng "không đè" dùng khi đặt tên ──
const BE_RONG = (t, co) => [...t].reduce((s, ch) => s + co * (/[A-Z]/.test(ch) ? 0.68 : /[a-z0-9]/.test(ch) ? 0.5 : /['′’]/.test(ch) ? 0.28 : ch === '°' ? 0.4 : 0.5), 0)
const doiTrai = (svg) => svg.replace(/<text\b([^>]*)>([^<]*)<\/text>/g, (m, a, t) => {
  if (!/text-anchor="middle"/.test(a)) return m
  const co = Number((a.match(/font-size="([\d.]+)"/) || [])[1] ?? 15)
  return `<text${a.replace(/\sx="([-\d.]+)"/, (_, x) => ` x="${(Number(x) - BE_RONG(t, co) / 2).toFixed(2)}"`).replace(/\s*text-anchor="middle"/, '')}>${t}</text>`
})
const kiemNoi = (body) => kiemSvg(doiTrai(`<svg>${body}</svg>`))

// ── "Bản vẽ": gom nét, điểm, tên; xuất bằng hinh() ──
function Ve(ten, opt = {}) {
  const geo = [], pts = [], dots = [], labs = [], fixed = []
  const v = {
    seg: (a, b) => { geo.push(seg(a, b)); return v },
    dash: (a, b) => { geo.push(RED(segDash(a, b))); return v },
    redSeg: (a, b) => { geo.push(RED(seg(a, b))); return v },
    tick: (a, b, n = 1, t = 0.5) => { geo.push(tick(a, b, n, t)); return v },
    ang: (o, p, q, r = 30, n = 1, red = false) => { geo.push(red ? RED(angleMark(o, p, q, r, n)) : angleMark(o, p, q, r, n)); return v },
    right: (o, p, q, s = 14) => { geo.push(rightAngle(o, p, q, s)); return v },
    ext: (...ps) => { pts.push(...ps); return v },
    raw: (x) => { geo.push(x); return v },
    ptTam: (p, t, huong) => { dots.push(dot(p)); pts.push(p); labs.push({ p, t, huong, tam: 'W₉' }); return v },   // soát C: tên trùng với hình con bên cạnh ⇒ dò chỗ bằng tên tạm
    pt: (p, t, huong = null) => { dots.push(dot(p)); pts.push(p); if (t) labs.push({ p, t, huong }); return v },
    txt: (p, t, dx = 0, dy = 0, size = 22) => { fixed.push(num(p, t, dx, dy, size)); return v },
    emit: (centro = null) => {
      const c = centro ?? trongTam(pts)
      let body = geo.join('') + dots.join('') + fixed.join('')
      const base = kiemNoi(body).length
      for (const L of labs) {
        const h0 = L.huong ?? Math.atan2(-(L.p.y - c.y), L.p.x - c.x) * 180 / Math.PI
        let best = null
        outer: for (const r of [15, 18, 21, 25, 30, 36, 44, 54]) for (let i = 0; i < 24; i++) {
          const off = Math.ceil(i / 2) * (i % 2 ? 1 : -1) * 15, g = (h0 + off) * Math.PI / 180
          const tt = L.tam ?? L.t, el = label(P(L.p.x + r * Math.cos(g), L.p.y - r * Math.sin(g)), tt, 0, 7)
          if (!kiemNoi(body + el).some((x) => x.startsWith(`"${tt}"`))) { best = el.replace(`>${tt}<`, `>${L.t}<`); break outer }
        }
        if (!best) { console.warn(`⚠ ${ten}: không có chỗ cho tên ${L.t}`); best = label(P(L.p.x + 20, L.p.y - 20), L.t, 0, 7) }
        body += best
      }
      const labPts = labs.map((L) => P(L.p.x, L.p.y))
      hinh(ten, [...pts, ...labPts], [body], opt)
    },
  }
  return v
}
const Sx = (k, ox, oy) => (x, y) => P(ox + k * x, oy - k * y)
// mũi tên song song (soát C, theo ve_G29): n mũi trên đoạn ab
const muiTen = (a, b, n = 1, t = 0.5) => { let o = ''; for (let i = 0; i < n; i++) { const l = dist(a, b), dx = (b.x - a.x) / l, dy = (b.y - a.y) / l, c = lerp(a, b, t + (i - (n - 1) / 2) * 9 / l)
  o += `<path d="M ${(c.x - dx * 6 - dy * 6).toFixed(1)} ${(c.y - dy * 6 + dx * 6).toFixed(1)} L ${(c.x + dx * 2).toFixed(1)} ${(c.y + dy * 2).toFixed(1)} L ${(c.x - dx * 6 + dy * 6).toFixed(1)} ${(c.y - dy * 6 - dx * 6).toFixed(1)}" fill="none" stroke="#222" stroke-width="2"/>` } return o }

// ═══════════ TCHH-5.1 — ⊿ABC vuông tại C, BD = DE = EC, BC = 3AC ═══════════
{
  const S = Sx(125, 40, 160)
  const C = S(0, 0), E = S(1, 0), D = S(2, 0), B = S(3, 0), A = S(0, 1)
  near(dist(B, D), dist(D, E)); near(dist(D, E), dist(E, C)); near(dist(B, C), 3 * dist(A, C)); near(gocDo(A, C, B), 90)
  const f = Ve('TCHH-5-1')
  f.seg(C, B).seg(C, A).seg(A, B).seg(A, D).seg(A, E).right(C, A, B, 16)
    .tick(B, D, 1).tick(D, E, 1).tick(E, C, 1)
    .pt(A, 'A', 110).pt(B, 'B', 330).pt(C, 'C', 225).pt(D, 'D', 270).pt(E, 'E', 270)
  f.emit()
  // soát C: hình lời giải theo sách — F sao cho ACFD là hình bình hành
  const F = S(2, -1)
  near(dist(D, F), dist(A, C)); near(gocDo(B, F, E), 90); near(dist(lerp(A, F, 0.5), E), 0, 1e-6, 'E trung điểm AF')
  const g = Ve('TCHH-5-1_lg')
  g.seg(C, B).seg(C, A).seg(A, B).seg(A, D).seg(A, E).right(C, A, B, 16)
    .dash(E, F).dash(D, F).dash(B, F).dash(C, F).right(D, B, F, 13).right(F, B, E, 13)
    .tick(B, D, 1).tick(D, E, 1).tick(E, C, 1).tick(D, F, 1).tick(A, E, 2).tick(E, F, 2)
    .pt(A, 'A', 110).pt(B, 'B', 330).pt(C, 'C', 225).pt(D, 'D', 60).pt(E, 'E', 120).pt(F, 'F', 270)
  g.emit()
}

// ═══════════ TCHH-5.8 — tam giác nhọn ABC, đường cao AD, BE, CF; DEF ═══════════
{
  const S = Sx(75, 150, 330)
  const B = S(-3, 0), C = S(2.5, 0), A = S(0.6, 3.8)
  const D = foot(A, B, C), E = foot(B, A, C), F = foot(C, A, B)
  console.assert(between(B, D, C) && between(A, E, C) && between(A, F, B), 'chân đường cao trong cạnh')
  const H = inter(A, D, B, E)
  near(cross2(sb(F, C), sb(H, C)), 0, 1e-6, 'H thuộc CF')
  const f = Ve('TCHH-5-8')
  f.seg(A, B).seg(B, C).seg(C, A).seg(A, D).seg(B, E).seg(C, F).seg(D, E).seg(E, F).seg(F, D)
    .right(D, A, C, 13).right(E, B, C, 13).right(F, C, B, 13)
    .pt(A, 'A', 90).pt(B, 'B', 225).pt(C, 'C', 315).pt(D, 'D', 270).pt(E, 'E', 30).pt(F, 'F', 150)
  f.emit(trongTam([A, B, C]))
  const g = Ve('TCHH-5-8_lg')
  g.seg(A, B).seg(B, C).seg(C, A).seg(A, D).seg(B, E).seg(C, F).seg(D, E).seg(E, F).seg(F, D)
    .right(D, A, C, 13).right(E, B, C, 13).right(F, C, B, 13)
    .ang(F, A, E, 26, 1).ang(F, D, B, 26, 1).ang(F, E, C, 38, 2).ang(F, C, D, 38, 2)
    .pt(A, 'A', 90).pt(B, 'B', 225).pt(C, 'C', 315).pt(D, 'D', 270).pt(E, 'E', 30).pt(F, 'F', 150).pt(H, 'H', 300)
  g.emit(trongTam([A, B, C]))
}

// ═══════════ TCHH-5.15 — ngũ giác ABCDE: ∠BAC=∠CAD=∠DAE, ∠ABC=∠ACD=∠ADE ═══════════
{
  const al = 28, be = 72, c0 = 300
  const r = Math.sin(be * Math.PI / 180) / Math.sin((al + be) * Math.PI / 180)
  const A = P(260, 40)
  const dir = (k) => { const t = (222 + k * al) * Math.PI / 180; return P(Math.cos(t), -Math.sin(t)) }        // y hướng xuống: ngược dấu sin
  const at = (k, L) => P(A.x + dir(k).x * L, A.y + dir(k).y * L)
  const B = at(0, c0), C = at(1, c0 * r), D = at(2, c0 * r * r), E = at(3, c0 * r ** 3)
  near(gocDo(B, A, C), al); near(gocDo(C, A, D), al); near(gocDo(D, A, E), al)
  near(gocDo(A, B, C), be); near(gocDo(A, C, D), be); near(gocDo(A, D, E), be)
  const pts = [A, B, C, D, E]; let s0 = 0
  for (let k = 0; k < 5; k++) { const z = cross2(sb(pts[(k + 1) % 5], pts[k]), sb(pts[(k + 2) % 5], pts[(k + 1) % 5])); if (!s0) s0 = Math.sign(z); console.assert(Math.sign(z) === s0, 'ngũ giác lồi') }
  const M = inter(B, D, C, E), Pp = inter(B, D, A, C), Q = inter(C, E, A, D), I = lerp(C, D, 0.5)
  near(cross2(sb(M, A), sb(I, A)), 0, 1e-6, 'A, M, I thẳng hàng')
  const baseDe = (f) => f.seg(A, B).seg(B, C).seg(C, D).seg(D, E).seg(E, A).seg(A, C).seg(A, D).seg(B, D).seg(C, E)
    .ang(A, B, C, 44, 1).ang(A, C, D, 56, 1).ang(A, D, E, 44, 1)
    .ang(B, A, C, 30, 2).ang(C, A, D, 30, 2).ang(D, A, E, 30, 2)
  const f = Ve('TCHH-5-15')
  baseDe(f).pt(A, 'A', 90).pt(B, 'B', 180).pt(C, 'C', 225).pt(D, 'D', 315).pt(E, 'E', 0).pt(M, 'M', 270)
  f.emit()
  const g = Ve('TCHH-5-15_lg')
  baseDe(g).dash(Pp, Q).dash(A, I).ang(A, B, D, 38, 3).ang(A, C, E, 40, 3)
    .pt(A, 'A', 90).pt(B, 'B', 180).pt(C, 'C', 225).pt(D, 'D', 315).pt(E, 'E', 0).pt(M, 'M', 270).pt(Pp, 'P', 180).pt(Q, 'Q', 0).pt(I, 'I', 270)
  g.emit()
}

// ═══════════ TCHH-3.II.8 — hình thoi ABCD, ∠A = 60°, đường thẳng qua C cắt tia đối của BA, DA tại M, N ═══════════
{
  const S = Sx(170, 50, 300)
  const A = S(0, 0), D = S(1, 0), B = S(0.5, Math.sqrt(3) / 2), C = S(1.5, Math.sqrt(3) / 2)
  const M = lerp(A, B, 1.8), N = inter(M, C, A, D)
  const a = dist(A, B); near(dist(B, C), a); near(dist(C, D), a); near(dist(A, D), a); near(gocDo(B, A, D), 60)
  near(dist(M, B) * dist(D, N), a * a, 1e-6, 'BM·DN=a²'); near(cross2(sb(C, M), sb(N, M)), 0, 1e-6, 'M, C, N thẳng hàng')
  console.assert(between(A, B, M) && between(A, D, N) && between(M, C, N), 'vị trí M, N')
  const K = inter(B, N, D, M); console.assert(between(B, K, N) && between(D, K, M), 'K trong BN, DM')
  const f = Ve('TCHH-3-II-8')
  f.seg(A, B).seg(B, C).seg(C, D).seg(D, A).seg(B, M).seg(D, N).seg(M, N)
    .tick(A, B, 1).tick(B, C, 1).tick(C, D, 1).tick(D, A, 1).ang(A, D, B, 34, 1).txt(P(A.x + 52, A.y - 10), '60°', 0, 0, 20)
    .pt(A, 'A', 225).pt(B, 'B', 150).pt(C, 'C', 60).pt(D, 'D', 270).pt(M, 'M', 90).pt(N, 'N', 0)
  f.emit(trongTam([A, B, C, D]))
  const g = Ve('TCHH-3-II-8_b_lg')
  g.seg(A, B).seg(B, C).seg(C, D).seg(D, A).seg(B, M).seg(D, N).seg(M, N).dash(B, D).dash(B, N).dash(D, M)
    .tick(A, B, 1).tick(B, C, 1).tick(C, D, 1).tick(D, A, 1)
    .ang(M, B, D, 26, 2).ang(B, D, N, 26, 2).ang(B, M, D, 44, 1).ang(D, B, N, 40, 1)
    .pt(A, 'A', 225).pt(B, 'B', 150).pt(C, 'C', 60).pt(D, 'D', 270).pt(M, 'M', 90).pt(N, 'N', 0).pt(K, 'K', 90)
  g.emit(trongTam([A, B, C, D]))
}

// ═══════════ TCHH-3.II.VD10 — BE, CF đường cao; FH, EK ⊥ BC; HM ∥ AC, KN ∥ AB ═══════════
{
  const S = Sx(70, 120, 330)
  const B = S(-3, 0), C = S(2.6, 0), A = S(0.3, 4.0)
  const E = foot(B, A, C), F = foot(C, A, B), H = foot(F, B, C), K = foot(E, B, C)
  const M = inter(H, add(H, sb(C, A)), A, B), N = inter(K, add(K, sb(B, A)), A, C)
  console.assert(between(A, M, B) && between(A, N, C) && between(B, H, C) && between(B, K, C), 'vị trí')
  near(cross2(sb(M, H), sb(C, A)), 0, 1e-6, 'HM∥AC'); near(cross2(sb(N, K), sb(B, A)), 0, 1e-6, 'KN∥AB')
  const f = Ve('TCHH-3-II-VD10')
  f.seg(A, B).seg(B, C).seg(C, A).seg(B, E).seg(C, F).seg(F, H).seg(E, K).seg(H, M).seg(K, N)
    .right(E, B, C, 12).right(F, C, B, 12).right(H, F, C, 12).right(K, E, B, 12)
    .raw(muiTen(H, M, 1) + muiTen(C, A, 1, 0.3) + muiTen(K, N, 2) + muiTen(B, A, 2, 0.3))
    .pt(A, 'A', 90).pt(B, 'B', 225).pt(C, 'C', 315).pt(E, 'E', 20).pt(F, 'F', 160).pt(H, 'H', 270).pt(K, 'K', 270).pt(M, 'M', 150).pt(N, 'N', 20)
  f.emit(trongTam([A, B, C]))
  const g = Ve('TCHH-3-II-VD10_lg')
  g.seg(A, B).seg(B, C).seg(C, A).seg(B, E).seg(C, F).seg(F, H).seg(E, K).seg(H, M).seg(K, N).dash(E, F).dash(M, N)
    .right(E, B, C, 12).right(F, C, B, 12).right(H, F, C, 12).right(K, E, B, 12)
    .raw(muiTen(H, M, 1) + muiTen(C, A, 1, 0.3) + muiTen(K, N, 2) + muiTen(B, A, 2, 0.3))
    .pt(A, 'A', 90).pt(B, 'B', 225).pt(C, 'C', 315).pt(E, 'E', 20).pt(F, 'F', 160).pt(H, 'H', 270).pt(K, 'K', 270).pt(M, 'M', 150).pt(N, 'N', 20)
  g.emit(trongTam([A, B, C]))
}

// ═══════════ TCHH-3.II.16 — AH đường cao, D ∈ AH, E ∈ AB, F ∈ AC, ∠EDC = ∠FDB = 90° ═══════════
{
  const S = Sx(57, 230, 300)
  const B = S(-2.4, 0), C = S(2.8, 0), A = S(-0.6, 4.6), H = foot(A, B, C), D = lerp(H, A, 0.65)   // soát C: lệch hẳn (cũ A(0.3, 4.6) gần cân)
  const nC = P(-(C.y - D.y), C.x - D.x), nB = P(-(B.y - D.y), B.x - D.x)
  const E = inter(D, add(D, nC), A, B), F = inter(D, add(D, nB), A, C)
  console.assert(between(A, E, B) && between(A, F, C), 'E ∈ AB, F ∈ AC')
  near(gocDo(E, D, C), 90); near(gocDo(F, D, B), 90)
  const M = inter(D, E, B, C), N = inter(D, F, B, C), Pp = inter(D, add(D, sb(C, B)), A, B), Q = inter(D, add(D, sb(C, B)), A, C)
  console.assert(between(M, B, H) && between(H, C, N), 'M, B, H, C, N')
  const f = Ve('TCHH-3-II-16')
  f.seg(A, B).seg(B, C).seg(C, A).seg(A, H).seg(D, C).seg(D, B).seg(D, E).seg(D, F)
    .right(H, A, C, 12).right(D, E, C, 11).right(D, F, B, 19)
    .pt(A, 'A', 90).pt(B, 'B', 225).pt(C, 'C', 315).pt(H, 'H', 270).pt(D, 'D', 90).pt(E, 'E', 150).pt(F, 'F', 30)
  f.emit(trongTam([A, B, C]))
  const g = Ve('TCHH-3-II-16_lg')
  g.seg(A, B).seg(B, C).seg(C, A).seg(A, H).seg(D, C).seg(D, B).seg(D, E).seg(D, F)
    .right(H, A, C, 12).right(D, E, C, 11).right(D, F, B, 19)
    .dash(E, M).dash(F, N).dash(M, B).dash(C, N).dash(Pp, Q)
    .pt(A, 'A', 90).pt(B, 'B', 270).pt(C, 'C', 270).pt(H, 'H', 270).pt(D, 'D', 90).pt(E, 'E', 150).pt(F, 'F', 30)
    .pt(M, 'M', 270).pt(N, 'N', 270).pt(Pp, 'P', 150).pt(Q, 'Q', 30)
  g.emit(trongTam([A, B, C]))
}

// ═══════════ TCHH-4.7 — bốn đường thẳng, bốn trực tâm thẳng hàng; hình lời giải = bổ đề (trái) + ứng dụng (phải) ═══════════
{
  // cấu hình ứng dụng: tam giác ABC + đường thẳng d cắt BC, CA, AB tại D, E, F (toạ độ toán, y lên)
  const lines = (A, B, C, d1, d2) => ({ A, B, C, d1, d2 })
  const mt = (a, b, c) => { const D = inter(a, b, P(0, 0), P(0, 0)); return D }
  const hoTam = (a, b, c) => { const ha = foot(a, b, c), hb = foot(b, a, c); return inter(a, ha, b, hb) }
  const Am = P(0.578, 3.629), Bm = P(-2.019, 0), Cm = P(2.722, 0), d1 = P(-4, 2.1), d2 = P(4, -1.05)   // soát C: đổi d cho bốn trực tâm cách xa nhau (cũ d1(-4, 2.4966), d2(4, 0.004638): X₁ sát H)
  const Dm = inter(d1, d2, Bm, Cm), Em = inter(d1, d2, Cm, Am), Fm = inter(d1, d2, Am, Bm)
  const H0 = hoTam(Am, Bm, Cm), H1 = hoTam(Am, Em, Fm), H2 = hoTam(Bm, Fm, Dm), H3 = hoTam(Cm, Dm, Em)
  const col = (a, b, c) => Math.abs(cross2(sb(b, a), sb(c, a)))
  near(col(H0, H1, H2), 0, 1e-6, 'bốn trực tâm thẳng hàng'); near(col(H0, H1, H3), 0, 1e-6, 'bốn trực tâm thẳng hàng 2')
  console.log('4.7 toạ độ: D', Dm, 'E', Em, 'F', Fm, 'H', H0, 'H1', H1, 'H2', H2, 'H3', H3)
  // hình đề: bốn đường thẳng (không tên điểm)
  const k = 50, ox = 150, oy = 235
  const T = (p) => P(ox + k * p.x, oy - k * p.y)
  const kd = (p, q, e1 = 0.8, e2 = 0.8) => { const u = sb(q, p), l = Math.hypot(u.x, u.y); return [add(p, mul(u, -e1 / l)), add(q, mul(u, e2 / l))] }
  const doanDuong = (pts4) => { // đường thẳng đi qua các điểm (đã sắp theo thứ tự) kéo dài 0.8 hai đầu
    const s = [...pts4].sort((a, b) => a.x - b.x || a.y - b.y); return kd(s[0], s[s.length - 1])
  }
  const dBC = doanDuong([Bm, Dm, Cm]), dCA = doanDuong([Cm, Em, Am]), dAB = doanDuong([Am, Fm, Bm]), dd = doanDuong([Dm, Em, Fm])
  const f = Ve('TCHH-4-7')
  for (const [p, q] of [dBC, dCA, dAB, dd]) f.seg(T(p), T(q)).ext(T(p), T(q))
  f.emit()
  // hình lời giải: ứng dụng
  const ptsB = [Am, Bm, Cm, Dm, Em, Fm, H0, H1, H2, H3].map(T)
  const g = Ve('TCHH-4-7_lg')
  // soát C: thu nhỏ để hình ≤ 560px (cũ 755px) — hình phải tỉ lệ riêng kR
  const kR = 38, oxR = 50 + 130 + 48 + 3.0 * kR, oyR = 290 - 0.6 * kR
  const TB = (p) => P(oxR + kR * p.x, oyR - kR * p.y)
  const lineB = (pts4) => { const [p, q] = doanDuong(pts4); return [TB(p), TB(q)] }
  // soát C: tên như lời giải — trên d, điểm giữa là Y; đường qua X, Y, Z là a, b, c; X₁ = trực tâm tam giác không chứa a…
  const tren = [[Dm, H1, [Bm, Dm, Cm]], [Em, H2, [Cm, Em, Am]], [Fm, H3, [Am, Fm, Bm]]]
  const u = sb(d2, d1); tren.sort((p, q) => dotp(sb(p[0], d1), u) - dotp(sb(q[0], d1), u))
  const ten3 = [['X', 'X₁', 'a'], ['Y', 'Y₁', 'b'], ['Z', 'Z₁', 'c']]
  tren.forEach(([, , pts3], i) => { const [p, q] = lineB(pts3), l = dist(p, q); g.seg(p, q).ext(p, q).txt(P(q.x + (q.x - p.x) / l * 16, q.y + (q.y - p.y) / l * 16), ten3[i][2], 0, 7, 20) })
  { const [p, q] = lineB([Dm, Em, Fm]); g.seg(p, q).ext(p, q).txt(p, 'd', -12, -8, 20) }
  // đường thẳng chứa bốn trực tâm (đỏ nét đứt)
  const hs = [H0, H1, H2, H3].sort((a, b) => a.x - b.x)
  { const [p, q] = (() => { const u = sb(hs[3], hs[0]), l = Math.hypot(u.x, u.y); return [add(hs[0], mul(u, -0.5 / l)), add(hs[3], mul(u, 0.5 / l))] })(); g.dash(TB(p), TB(q)).ext(TB(p), TB(q)) }
  // soát C: tên điểm theo lời giải — d cắt a, b, c tại X, Y, Z (Y giữa); X₁, Y₁, Z₁ = trực tâm tam giác {b,c,d}, {a,c,d}, {a,b,d}
  g.pt(TB(Am), '').pt(TB(Bm), '').pt(TB(Cm), '').pt(TB(H0), 'H')
  tren.forEach(([q, h], i) => { g.pt(TB(q), ten3[i][0]).ptTam(TB(h), ten3[i][1]) })
  // (a) bổ đề: X, Y, Z trên một đường; U, V; X₁, Y₁, Z₁
  const ka = 130, oxa = 50, oya = 290
  const Ta = (x, y) => P(oxa + ka * x, oya - ka * y)
  const X = Ta(0, 0), Z = Ta(1, 0), Y = Ta(0.4, 0), U = Ta(0.8, 1.2), V = lerp(X, add(X, sb(U, Z)), 0.7)
  const Vv = P(X.x + (U.x - Z.x) * 0.7, X.y + (U.y - Z.y) * 0.7)
  const X1 = lerp(Z, U, 0.6), Z1 = lerp(X, Vv, 0.4), Y1 = inter(X, U, Z, Vv)
  near(cross2(sb(X1, Y1), sb(Z1, Y1)), 0, 1e-6, 'X₁, Y₁, Z₁ thẳng hàng'); near(cross2(sb(Y1, X), sb(X1, Y)), 0, 1e-6, 'XY₁ ∥ YX₁'); near(cross2(sb(Z1, Y), sb(Vv, Z)), 0, 1e-6, 'YZ₁ ∥ ZV')
  g.seg(X, Z).seg(X, U).seg(Z, Vv).seg(X, Vv).seg(Z, U).seg(Y, X1).seg(Y, Z1).dash(X1, Z1)
    .pt(X, 'X', 225).pt(Y, 'Y', 270).pt(Z, 'Z', 315).pt(U, 'U', 60).pt(Vv, 'V', 120).pt(X1, 'X₁', 0).pt(Z1, 'Z₁', 180).pt(Y1, 'Y₁', 90)
  g.txt(P(oxa + 60, oya + 52), 'Dựng thêm U, V', 0, 0, 18).txt(P(TB(Am).x, oya + 52), 'Bốn trực tâm', 0, 0, 18)
  g.emit(P(oxa + 200, oya - 90))
}

// ═══════════ TCHH-4.12 — hình bình hành ABCD, P, Q hình chiếu của C trên AB, AD; M = PQ ∩ BD ═══════════
{
  const k = 44, ox = 130, oy = 120
  const S = (x, y) => P(ox + k * x, oy - k * y)
  const a = 6.2, d = 4, al = 115 * Math.PI / 180
  const A = S(0, 0), B = S(a, 0), Dm = P(d * Math.cos(al), -d * Math.sin(al)), D = S(Dm.x, Dm.y), C = S(a + Dm.x, Dm.y)
  const Pp = foot(C, A, B), Q = foot(C, A, D), M = inter(Pp, Q, B, D), Bp = foot(B, A, C), Dp = foot(D, A, C)
  console.assert(between(A, Pp, B) && between(A, Q, D) && between(A, Bp, C) && between(A, Dp, C), 'vị trí P, Q, B′, D′')
  near(dist(A, B), dist(D, C)); near(dist(A, D), dist(B, C)); near(gocDo(M, C, A), 90, 1e-6, 'CM ⊥ CA'); near(gocDo(B, Pp, C), 90); near(gocDo(D, Q, C), 90)
  const base = (f) => f.seg(A, B).seg(B, C).seg(C, D).seg(D, A).seg(C, Pp).seg(C, Q).seg(Q, M).seg(D, M).right(Pp, C, B, 12).right(Q, C, D, 12)
  const f = Ve('TCHH-4-12')
  base(f).pt(A, 'A', 135).pt(B, 'B', 60).pt(C, 'C', 300).pt(D, 'D', 225).pt(Pp, 'P', 100).pt(Q, 'Q', 160).pt(M, 'M', 60)
  f.emit(trongTam([A, B, C, D]))
  const g = Ve('TCHH-4-12_lg')
  base(g).dash(A, C).dash(B, Bp).dash(D, Dp).dash(C, M).right(Bp, B, A, 12).right(Dp, D, C, 12)
    .pt(A, 'A', 135).pt(B, 'B', 60).pt(C, 'C', 300).pt(D, 'D', 225).pt(Pp, 'P', 100).pt(Q, 'Q', 160).pt(M, 'M', 60).pt(Bp, 'B′', 60).pt(Dp, 'D′', 270)
  g.emit(trongTam([A, B, C, D]))
}

await xuatTat(OUT)
