// ve_G26.mjs — hình trạm G26 (NDT Hình III §4, bài 28–36; bài 29 và 35 là DE_SAU nên không vẽ). node ve_G26.mjs → hinh_G26\
// Hình đề CHỈ giả thiết; hình lời giải (_lg) thêm đường / điểm phụ bằng NÉT ĐỨT ĐỎ.
import { P, seg, segDash, tick, angleMark, rightAngle, dot, label, labelOut, num, sideText, lerp, mid, inter, foot, trongTam, hinh, xuatTat, add, vec, mul, dist }
  from 'file:///C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/scripts/anh/ve_hinh_lib.mjs'

import { kiemSvg } from 'file:///C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/scripts/anh/nhan_khong_de.mjs'
const OUT = 'C:/Users/WBPC/AppData/Local/Temp/claude/s/697065144413/scratchpad/h8t4/hinh_G26'
const diem = (pts) => pts.map(dot).join('')
const lb = (p, t, from, d = 24) => labelOut(p, t, from, d)
const near = (a, b, e = 0.05, m = 'sai dữ kiện') => console.assert(Math.abs(a - b) < e, m, a, b)
const dd = (s) => `<g stroke="#d1495b">${s}</g>`                    // nét đứt đỏ
const unit = (v) => { const l = Math.hypot(v.x, v.y); return P(v.x / l, v.y / l) }
// dấu song song: chữ V nghiêng (›) đặt tại t của đoạn a→b
const songSong = (a, b, t = 0.5) => {
  const m = lerp(a, b, t), u = unit(vec(a, b)), n = P(-u.y, u.x)
  const p1 = add(add(m, mul(u, -5)), mul(n, 6)), p2 = add(m, mul(u, 4)), p3 = add(add(m, mul(u, -5)), mul(n, -6))
  return `<polyline points="${p1.x.toFixed(1)},${p1.y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)} ${p3.x.toFixed(1)},${p3.y.toFixed(1)}" fill="none"/>`
}
// tự đặt tên điểm: thử 32 hướng × vài khoảng quanh điểm, ưu tiên hướng ra xa tâm, lấy chỗ đầu tiên không đè đường / điểm / tên khác
const BE_RONG = (t, co) => [...t].reduce((a, ch) => a + co * (/[A-Z]/.test(ch) ? 0.68 : /[a-z0-9]/.test(ch) ? 0.5 : /['′’]/.test(ch) ? 0.28 : ch === '°' ? 0.4 : 0.5), 0)
const doiTrai = (svg) => svg.replace(/<text\b([^>]*)>([^<]*)<\/text>/g, (m, a, t) => {
  if (!/text-anchor="middle"/.test(a)) return m
  const co = Number((a.match(/font-size="([\d.]+)"/) || [])[1] ?? 15)
  return `<text${a.replace(/\sx="([-\d.]+)"/, (_, x) => ` x="${(Number(x) - BE_RONG(t, co) / 2).toFixed(2)}"`).replace(/\s*text-anchor="middle"/, '')}>${t}</text>`
})
function tuDat(body, ds, tam) {
  const da = []
  for (const [p, t, huong] of ds) {
    const g0 = huong != null ? huong * Math.PI / 180 : Math.atan2(-(p.y - tam.y), p.x - tam.x)
    let chon = null
    outer: for (const r of [16, 20, 25, 31, 38]) for (let i = 0; i < 32; i++) {
      const g = g0 + Math.ceil(i / 2) * (i % 2 ? 1 : -1) * Math.PI / 16
      const s = label(p, t, r * Math.cos(g), -r * Math.sin(g) + 9)
      const loi = kiemSvg(doiTrai(`<svg>${body}${da.join('')}${s}</svg>`)).filter((l) => l.startsWith('"' + t + '"'))
      if (!loi.length) { chon = s; break outer }
    }
    if (!chon) { console.warn('⚠ không đặt được tên', t); chon = label(p, t, 16, -6) }
    da.push(chon)
  }
  return da.join('')
}
const OPT = { pad: 46, padDuoi: 54 }

// ───────── 28: △ABC ∽ △A′B′C′ (hai tam giác lệch, các góc tương ứng đánh dấu như nhau) ─────────
{
  const A = P(95, 20), B = P(20, 200), C = P(235, 200), k = 0.62, x0 = 330
  const T = (p) => P(x0 + (p.x - 20) * k, 200 - (200 - p.y) * k)
  const A1 = T(A), B1 = T(B), C1 = T(C)
  const G = trongTam([A, B, C]), G1 = trongTam([A1, B1, C1])
  const co = [seg(A, B), seg(B, C), seg(C, A), seg(A1, B1), seg(B1, C1), seg(C1, A1)]
  const gocs = [angleMark(B, A, C, 26, 1), angleMark(A, B, C, 28, 2), angleMark(A, C, B, 28, 3),
    angleMark(B1, A1, C1, 20, 1), angleMark(A1, B1, C1, 22, 2), angleMark(A1, C1, B1, 22, 3)]
  hinh('NDT-H3-28', [A, B, C, A1, B1, C1], [co, gocs, diem([A, B, C, A1, B1, C1]),
    lb(A, 'A', G, 22), lb(B, 'B', G, 24), lb(C, 'C', G, 24), lb(A1, 'A′', G1, 22), lb(B1, 'B′', G1, 24), lb(C1, 'C′', G1, 24)], OPT)
}

// ───────── 30: △MNP (MN=9, MP=12, NP=15) và △RSK (RS=5, KR=3, KS=4) — dựng đúng số đo ─────────
{
  const s = 14, M = P(20, 200), N = P(20, 200 - 9 * s), Pp = P(20 + 12 * s, 200)
  near(dist(N, Pp), 15 * s, 1e-6, 'NP=15')
  const s2 = 28, K = P(300, 200), Rr = P(300, 200 - 3 * s2), S = P(300 + 4 * s2, 200)
  near(dist(Rr, S), 5 * s2, 1e-6, 'RS=5')
  const G = trongTam([M, N, Pp]), G2 = trongTam([K, Rr, S])
  hinh('NDT-H3-30', [M, N, Pp, K, Rr, S], [seg(M, N), seg(M, Pp), seg(N, Pp), seg(K, Rr), seg(K, S), seg(Rr, S),
    diem([M, N, Pp, K, Rr, S]),
    lb(M, 'M', G, 22), lb(N, 'N', G, 22), lb(Pp, 'P', G, 22), lb(K, 'K', G2, 22), lb(Rr, 'R', G2, 22), lb(S, 'S', G2, 22),
    sideText(M, N, '9', Pp, 18), sideText(M, Pp, '12', N, 20), sideText(N, Pp, '15', M, 20),
    sideText(K, Rr, '3', S, 18), sideText(K, S, '4', Rr, 20), sideText(Rr, S, '5', K, 20)], OPT)
}

// ───────── 31: △ABC (AB=48, AC=20, BC=52) và △DEF (DE=6, DF=2,5, góc D vuông) ─────────
{
  const s = 4.5, A = P(30, 260), B = P(30, 260 - 48 * s), C = P(30 + 20 * s, 260)
  near(dist(B, C), 52 * s, 1e-6, 'BC=52')
  const s2 = 24, D = P(250, 260), E = P(250, 260 - 6 * s2), F = P(250 + 2.5 * s2, 260)
  const G = trongTam([A, B, C]), G2 = trongTam([D, E, F])
  hinh('NDT-H3-31', [A, B, C, D, E, F], [seg(A, B), seg(A, C), seg(B, C), seg(D, E), seg(D, F), seg(E, F),
    rightAngle(D, E, F, 12), diem([A, B, C, D, E, F]),
    lb(A, 'A', G, 22), lb(B, 'B', G, 22), lb(C, 'C', G, 22), lb(D, 'D', G2, 22), lb(E, 'E', G2, 22), lb(F, 'F', G2, 22),
    sideText(A, B, '48', C, 18), sideText(A, C, '20', B, 20), sideText(B, C, '52', A, 20),
    sideText(D, E, '6', F, 18), sideText(D, F, '2,5', E, 20)], { pad: 50, padDuoi: 54 })
}

// ───────── 32: hình thang ABCD (AB ∥ CD), O = AC ∩ BD ─────────
{
  const D = P(20, 200), C = P(360, 200), A = P(120, 50), B = P(255, 50), O = inter(A, C, B, D)
  near(vec(A, B).y, vec(D, C).y, 1e-9, 'AB∥CD')
  const G = trongTam([A, B, C, D])
  hinh('NDT-H3-32', [A, B, C, D, O], [seg(A, B), seg(B, C), seg(C, D), seg(D, A), seg(A, C), seg(B, D),
    songSong(A, B, 0.5), songSong(D, C, 0.3), diem([A, B, C, D, O]),
    lb(A, 'A', G, 22), lb(B, 'B', G, 22), lb(C, 'C', G, 22), lb(D, 'D', G, 22), label(O, 'O', 4, 34)], OPT)
}

// ───────── 33a: D, E, F là trung điểm AB, BC, AC ─────────
{
  const A = P(150, 25), B = P(20, 230), C = P(380, 230)
  const D = mid(A, B), E = mid(B, C), F = mid(A, C), G = trongTam([A, B, C])
  hinh('NDT-H3-33a', [A, B, C], [seg(A, B), seg(B, C), seg(C, A), seg(D, E), seg(E, F), seg(F, D),
    tick(A, D, 1), tick(D, B, 1), tick(B, E, 2), tick(E, C, 2), tick(A, F, 3), tick(F, C, 3),
    diem([A, B, C, D, E, F]),
    lb(A, 'A', G, 22), lb(B, 'B', G, 24), lb(C, 'C', G, 24), lb(D, 'D', G, 22), lb(E, 'E', G, 24), lb(F, 'F', G, 22)], OPT)
}

// ───────── 33b: M trong △ABC; A′, B′, C′ là trọng tâm △MBC, △MCA, △MAB ─────────
{
  const A = P(190, 20), B = P(20, 320), C = P(470, 320), M = P(240, 215)
  const A1 = trongTam([M, B, C]), B1 = trongTam([M, C, A]), C1 = trongTam([M, A, B])
  const D = mid(A, B), E = mid(B, C), F = mid(C, A)
  near(dist(M, A1), 2 / 3 * dist(M, E), 1e-6, 'MA′=⅔ME'); near(dist(M, B1), 2 / 3 * dist(M, F), 1e-6, 'MB′=⅔MF'); near(dist(M, C1), 2 / 3 * dist(M, D), 1e-6, 'MC′=⅔MD')
  const goc = [seg(A, B), seg(B, C), seg(C, A), seg(M, A), seg(M, B), seg(M, C)]
  const G = trongTam([A, B, C])
  const b1 = [goc, diem([A, B, C, M, A1, B1, C1])].join('')
  hinh('NDT-H3-33b', [A, B, C], [b1, tuDat(b1, [[A, 'A', 90], [B, 'B', null], [C, 'C', null], [M, 'M', 20], [A1, 'A′', -90], [B1, 'B′', 0], [C1, 'C′', 180]], G)], OPT)
  const b2 = [goc, seg(A1, B1), seg(B1, C1), seg(C1, A1), dd(segDash(M, E) + segDash(M, F) + segDash(M, D) + segDash(E, F) + segDash(F, D) + segDash(D, E)),
    diem([A, B, C, M, A1, B1, C1, D, E, F])].join('')
  hinh('NDT-H3-33b_lg', [A, B, C], [b2, tuDat(b2, [[A, 'A', 90], [B, 'B', null], [C, 'C', null], [D, 'D', 180], [E, 'E', -90], [F, 'F', 0], [M, 'M', 90], [A1, 'A′', -60], [B1, 'B′', 30], [C1, 'C′', 150]], G)], OPT)
}

// ───────── 34: tam giác nhọn ABC, đường cao AD, BE cắt nhau tại H; AK ⊥ AB cắt BE tại K ─────────
{
  const A = P(150, 30), B = P(20, 330), C = P(400, 330)
  const Dd = foot(A, B, C), E = foot(B, A, C), H = inter(A, Dd, B, E)
  const nAB = P(-(B.y - A.y), B.x - A.x), K = inter(A, add(A, nAB), B, E)
  const Hc = foot(C, A, B), G = trongTam([A, B, C])
  near((K.x - A.x) * (B.x - A.x) + (K.y - A.y) * (B.y - A.y), 0, 1e-6, 'AK⊥AB')
  near(dist(E, K) / dist(E, H), dist(E, A) / dist(E, C), 1e-9, 'EK/EH=EA/EC')
  console.assert(K.x > A.x && K.y > A.y - 1, 'K vị trí')
  const co = [seg(A, B), seg(B, C), seg(C, A), seg(A, Dd), seg(B, K), seg(A, K),
    rightAngle(Dd, A, B, 13), rightAngle(E, B, A, 13), rightAngle(A, B, K, 13)]
  const L = [[A, 'A', 110], [B, 'B', null], [C, 'C', null], [Dd, 'D', -90], [E, 'E', 60], [H, 'H', 180], [K, 'K', 20]]
  const b1 = [co, diem([A, B, C, Dd, E, H, K])].join('')
  hinh('NDT-H3-34', [A, B, C, K], [b1, tuDat(b1, L, G)], OPT)
  const b2 = [co, dd(segDash(C, Hc)), rightAngle(Hc, C, B, 13), songSong(A, K, 0.5), dd(songSong(C, Hc, 0.25)), diem([A, B, C, Dd, E, H, K])].join('')
  hinh('NDT-H3-34_lg', [A, B, C, K], [b2, tuDat(b2, L, G)], OPT)
}

// ───────── 36: tứ giác lồi ABCD, AB=1,5; BC=2,5; CD=6; DA=5; AC=3 — dựng đúng số đo ─────────
{
  const s = 60, ox = 20, oy = 170, S = (x, y) => P(ox + s * x, oy - s * y)
  const ax = (25 - 9 + 36) / 12, ay = Math.sqrt(25 - ax * ax)
  const D = S(0, 0), C = S(6, 0), A = S(ax, ay), B = S(ax + 1.5, ay)
  near(dist(A, D), 5 * s, 1e-6, 'AD=5'); near(dist(A, C), 3 * s, 1e-6, 'AC=3'); near(dist(B, C), 2.5 * s, 1e-6, 'BC=2,5'); near(dist(A, B), 1.5 * s, 1e-6, 'AB=1,5')
  const G = trongTam([A, B, C, D])
  hinh('NDT-H3-36', [A, B, C, D], [seg(A, B), seg(B, C), seg(C, D), seg(D, A), seg(A, C), diem([A, B, C, D]),
    lb(A, 'A', G, 22), lb(B, 'B', G, 22), lb(C, 'C', G, 22), lb(D, 'D', G, 22),
    sideText(A, B, '1,5', D, 18), sideText(B, C, '2,5', D, 22), sideText(C, D, '6', A, 20), sideText(D, A, '5', C, 20), sideText(A, C, '3', D, 18)], OPT)
}

await xuatTat(OUT)
