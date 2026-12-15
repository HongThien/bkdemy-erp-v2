// Vẽ lại hình — gói std69 G4 (Hình học K8–K9). node scripts/anh/ve_lai/std69-G4.mjs
import { readdirSync, readFileSync } from 'node:fs'
import { P, seg, segDash, tick, rightAngle, angleMark, dot, label, num, bien, angleText, sideText, labelOut, circle, poly, mid, lerp, foot, inter, doiXung, add, dist, goc, hinh, xuatTat } from '../ve_hinh_lib.mjs'
import { kiemSvg } from '../nhan_khong_de.mjs'

const RA = 'C:/Users/WBPC/bk-kho-lam-viec/ve-lai-std69/G4-hinh-k8k9/moi'
const chk = (c, m) => { if (!c) throw new Error('FAIL ' + m) }
const near = (a, b, e = 0.6) => Math.abs(a - b) < e

// HHC014561 — khúc sông: BB'=30, CC'=40, AC=90, x=AB; AB' ⟂ B'C', BC ∥ B'C'
{
  const u = 3
  const A = P(0, 0), Bp = P(0, 97.5 * u), B = P(0, 67.5 * u)
  const bc = Math.sqrt(130 * 130 - 97.5 * 97.5) * u
  const Cp = P(bc, 97.5 * u), C = lerp(A, Cp, 90 / 130)
  chk(near(C.y, B.y), '014561 BC ngang')
  hinh('HHC014561', [A, Bp, Cp], [
    seg(A, Bp), seg(A, Cp), seg(B, C), seg(Bp, Cp),
    rightAngle(Bp, A, Cp), rightAngle(B, A, C),
    dot(A), dot(B), dot(Bp), dot(C), dot(Cp),
    label(A, 'A', -16, -6), label(B, 'B', -18, -4), label(Bp, 'B′', -18, 14), label(C, 'C', 4, -12), label(Cp, 'C′', 18, 10),
    bien(mid(A, B), 'x', -22, 8), num(mid(B, Bp), '30 m', -36, 8),
    sideText(A, C, '90 m', Bp, 26), sideText(C, Cp, '40 m', Bp, 26),
  ], { pad: 62 })
}

// HHC014629 — DE=18, CD=25, AD=75; tam giác CAB vuông tại A, DE ⟂ AC
{
  const u = 4
  const A = P(0, 0), B = P(0, -72 * u), C = P(100 * u, 0), D = lerp(A, C, 0.75)
  const E = inter(B, C, D, P(D.x, D.y - 1))
  chk(near(dist(D, E), 18 * u), '014629 DE')
  hinh('HHC014629', [A, B, C, E], [
    seg(A, B), seg(A, C), seg(B, C), seg(D, E),
    rightAngle(A, B, C), rightAngle(D, A, E),
    dot(A), dot(B), dot(C), dot(D), dot(E),
    label(A, 'A', -16, 24), label(B, 'B', -16, 4), label(C, 'C', 18, 8), label(D, 'D', -6, 30), label(E, 'E', 20, -12),
    num(mid(D, E), '18 m', -34, 8), num(mid(D, C), '25 m', 4, 34), num(mid(A, D), '75 m', 0, 34),
  ], { pad: 56 })
}

// HHC014652 — OA=1, AC=4, AB=1,5; CD ∥ AB; O,B,D thẳng hàng (co giãn riêng trục x / y, góc vuông vẫn giữ)
{
  const sx = 70, sy = 40, ch = 7.5
  const O = P(0, 0), A = P(1 * sx, 0), C = P(5 * sx, 0), B = P(sx, -1.5 * sy), D = P(5 * sx, -ch * sy)
  chk(near((B.y - O.y) / (B.x - O.x), (D.y - O.y) / (D.x - O.x), 1e-6), '014652 O,B,D')
  hinh('HHC014652', [O, C, D], [
    seg(O, C), seg(A, B), seg(C, D), segDash(O, D),
    rightAngle(A, B, C),
    dot(O), dot(A), dot(C), dot(B), dot(D),
    label(O, 'O', -16, 22), label(A, 'A', 0, 32), label(C, 'C', 0, 32), label(B, 'B', -16, -2), label(D, 'D', -16, -2),
    num(mid(O, A), '1 m', 0, 32), num(mid(A, C), '4 m', 0, 32), num(mid(A, B), '1,5 m', 40, 8),
    num(mid(C, D), 'cây', 30, 8),
  ], { pad: 52 })
}

// HHC015525 — AC=4, EC=1, DE=3; tam giác CAB vuông tại A, ED ⟂ AC (đúng tỉ lệ, AB=12 không ghi)
{
  const u = 20
  const A = P(0, 0), C = P(4 * u, 0), B = P(0, -12 * u), E = P(3 * u, 0)
  const D = inter(B, C, E, P(E.x, -1))
  chk(near(dist(E, D), 3 * u), '015525 DE')
  hinh('HHC015525', [A, B, C, D, P(0, 60)], [
    seg(A, B), seg(A, C), seg(B, C), seg(E, D),
    rightAngle(A, B, C), rightAngle(E, A, D),
    dot(A), dot(B), dot(C), dot(D), dot(E),
    label(A, 'A', -16, 22), label(B, 'B', -16, 4), label(C, 'C', 20, 8), label(E, 'E', -12, 28), label(D, 'D', 18, -8),
    num(mid(E, D), '3 m', -26, 8), num(mid(E, C), '1 m', 10, 34),
    seg(P(0, 58), P(C.x, 58)), seg(P(0, 51), P(0, 65)), seg(P(C.x, 51), P(C.x, 65)), num(P(C.x / 2, 58), '4 m', 0, 28),
  ], { pad: 56, padDuoi: 70 })
}

// HHC015527 — cây thông: tam giác cân ABC, BC=120 cm, mỗi cạnh bên chia 4 phần bằng nhau
{
  const A = P(0, 0), B = P(-120, 300), C = P(120, 300)
  const G = lerp(A, B, 0.25), H = lerp(A, B, 0.5), I = lerp(A, B, 0.75)
  const F = lerp(A, C, 0.25), E = lerp(A, C, 0.5), D = lerp(A, C, 0.75)
  const tg = [A, G, H, I, B].map((p, i, a) => i < 4 ? tick(p, a[i + 1], 1) : '').join('')
    + [A, F, E, D, C].map((p, i, a) => i < 4 ? tick(p, a[i + 1], 1) : '').join('')
  const ctr = (p) => P(0, p.y)
  hinh('HHC015527', [A, B, C], [
    seg(A, B), seg(A, C), seg(B, C), seg(G, F), seg(H, E), seg(I, D), tg,
    dot(A), dot(B), dot(C), dot(G), dot(F), dot(H), dot(E), dot(I), dot(D),
    label(A, 'A', 0, -14), label(B, 'B', -16, 22), label(C, 'C', 16, 22),
    labelOut(G, 'G', ctr(G), 22), labelOut(H, 'H', ctr(H), 22), labelOut(I, 'I', ctr(I), 22),
    labelOut(F, 'F', ctr(F), 22), labelOut(E, 'E', ctr(E), 22), labelOut(D, 'D', ctr(D), 22),
    num(mid(B, C), '120 cm', 0, 36),
  ], { pad: 52 })
}

// HHC015552 — AB=BD=9, DE=16, góc vuông tại B và D; ao cá giữa B, C
{
  const u = 14
  const D = P(0, 0), A = P(0, -18 * u), B = P(0, -9 * u), E = P(16 * u, 0)
  const C = inter(A, E, B, P(1, B.y))
  hinh('HHC015552', [A, D, E], [
    seg(A, D), seg(A, E), seg(B, C), seg(D, E),
    rightAngle(B, C, D), rightAngle(D, A, E),
    dot(A), dot(B), dot(C), dot(D), dot(E),
    label(A, 'A', 0, -14), label(B, 'B', -18, 8), label(C, 'C', 18, -10), label(D, 'D', -18, 22), label(E, 'E', 16, 14),
    num(mid(A, B), '9 m', -34, 8), num(mid(B, D), '9 m', -34, 8), num(mid(D, E), '16 m', 0, 40),
    num(mid(B, C), 'ao cá', 0, 34, 20),
  ], { pad: 60 })
}

// HHC015566 — tam giác ABC vuông tại A (AB<AC), AH ⟂ BC, M trung điểm AC, E,F,K,Q,P,N,D theo đề
{
  const s = 240, b = 0.5
  const A = P(0, 0), C = P(s, 0), B = P(0, -s * b)
  const H = foot(A, B, C), M = mid(A, C)
  const E = inter(H, M, A, B), F = doiXung(E, M)
  const K = inter(F, add(F, P(H.x - A.x, H.y - A.y)), A, C)
  const Q = inter(H, P(H.x, H.y + 1), A, F)
  const Pt = inter(H, C, F, K)
  const N = mid(A, F)
  const D = inter(Q, Pt, F, C)
  chk(near(goc(H, A, C), 90), '015566 AH⟂BC')
  chk(E.y < B.y, '015566 E phía trên B')
  chk(near(Q.y, Pt.y, 0.01), '015566 PQ∥AC')
  chk(near(goc(A, B, C), 90), '015566 A vuông')
  hinh('HHC015566', [A, B, C, E, F, K, Pt], [
    seg(E, A), seg(B, C), seg(A, H), seg(A, K), seg(E, F), seg(E, C), seg(A, F), seg(C, F), seg(F, K),
    seg(H, Q), seg(Q, Pt),
    tick(A, M, 1, 0.5), tick(M, C, 1, 0.5), tick(E, M, 2, 0.2), tick(M, F, 2, 0.5),
    rightAngle(A, B, C, 14), rightAngle(H, A, C, 10),
    dot(A), dot(B), dot(C), dot(E), dot(F), dot(H), dot(M), dot(K), dot(Q), dot(Pt), dot(N), dot(D),
    label(E, 'E', -18, 4), label(B, 'B', -18, 6), label(A, 'A', -16, 22), label(H, 'H', -26, 16),
    label(M, 'M', -14, 26), label(C, 'C', 18, -12), label(K, 'K', 14, -12), label(Q, 'Q', -18, 20),
    label(N, 'N', -14, 26), label(D, 'D', -16, 24), label(Pt, 'P', 18, 20), label(F, 'F', 0, 32),
  ])
}

// HHC021799 — hình vuông ABCD, M trung điểm CD, G = AM ∩ BD
{
  const L = 260
  const A = P(0, 0), B = P(L, 0), C = P(L, L), D = P(0, L), M = mid(C, D)
  const G = inter(A, M, B, D)
  hinh('HHC021799', [A, B, C, D], [
    poly([A, B, C, D]), seg(B, D), seg(A, M),
    dot(A), dot(B), dot(C), dot(D), dot(M), dot(G),
    label(A, 'A', -16, -8), label(B, 'B', 16, -8), label(C, 'C', 16, 22), label(D, 'D', -16, 22),
    label(M, 'M', 0, 32), label(G, 'G', 20, 8),
  ])
}

// HHC003252 — hình a (gương treo bằng hai dây) + hình b (sơ đồ: OA=25 cm, góc AMO=30°), một ảnh hai hình
{
  const u = 3.2, R = 25 * u, MO = 50 * u, MA = 25 * Math.sqrt(3) * u
  const dir = P(-0.5, Math.sqrt(3) / 2)
  const mk = (ox) => {
    const O = P(ox, 0), M = P(ox, -MO)
    const A = P(M.x + MA * dir.x, M.y + MA * dir.y), B = P(M.x - MA * dir.x, M.y + MA * dir.y)
    return { O, M, A, B }
  }
  const a = mk(-150), b = mk(150)
  chk(near(dist(b.A, b.O), R), '003252 OA=R')
  chk(near(goc(b.M, b.A, b.O), 30, 0.01), '003252 góc 30')
  chk(near(goc(b.A, b.M, b.O), 90, 0.01), '003252 tiếp tuyến')
  hinh('HHC003252', [P(a.O.x - R, a.O.y + R), P(b.O.x + R, b.O.y + R), P(a.O.x - R, a.M.y), P(b.O.x + R, b.M.y)], [
    circle(a.O, R), circle(a.O, R - 10), seg(a.M, a.A), seg(a.M, a.B), dot(a.M),
    num(P(a.O.x, a.O.y + R), 'Hình a', 0, 42),
    circle(b.O, R), seg(b.M, b.A), seg(b.M, b.B), seg(b.O, b.A), seg(b.O, b.B), seg(b.M, b.O),
    dot(b.M), dot(b.O), dot(b.A), dot(b.B),
    label(b.M, 'M', 0, -14), label(b.A, 'A', -18, -4), label(b.B, 'B', 18, -4), label(b.O, 'O', 0, 28),
    angleMark(b.M, b.A, b.O, 40), angleText(b.M, b.A, b.O, '30°', 74, 17),
    sideText(b.O, b.A, '25 cm', b.M, 18, 20),
    num(P(b.O.x, b.O.y + R), 'Hình b', 0, 42),
  ], { pad: 50, padDuoi: 62 })
}

await xuatTat(RA)
for (const fn of readdirSync(RA).filter((x) => x.endsWith('.svg'))) {
  const loi = kiemSvg(readFileSync(`${RA}/${fn}`, 'utf8'))
  console.log(loi.length ? `⚠ ${fn}: ${loi.join(' | ')}` : `ok ${fn}`)
}
