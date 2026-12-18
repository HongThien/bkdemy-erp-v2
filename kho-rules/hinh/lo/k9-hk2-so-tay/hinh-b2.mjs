// Hình vẽ bằng code cho SỔ TAY HÌNH HỌC KÌ 2 TOÁN 9 — nhóm b2: Bài toán B4, B5, B6 (Mô hình B — đường kính vuông góc với dây).
// Mỗi ##VD một hình (id `<bài toán>-c<số thứ tự câu>`). Điều phải chứng minh tô ĐỎ, đường kẻ thêm nét đứt đỏ.
// Mỗi bài toán có khối kiem(…) thử bằng số mọi điều phải chứng minh — sai dữ kiện là dừng.
import { XANH, DO, giua, doiXung, chan, cat, vuongGoc, thangHang, kiem, ve, vien } from '../../../../scripts/so-tay/ve-hinh.mjs'

const O = [0, 0], A = [-1, 0], B = [1, 0]
const ang = (d) => [Math.cos(d * Math.PI / 180), Math.sin(d * Math.PI / 180)]
const dai = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1])
const bang = (x, y) => Math.abs(x - y) < 1e-9
const songSong = (a, b, c, d) => bang((b[0] - a[0]) * (d[1] - c[1]), (b[1] - a[1]) * (d[0] - c[0]))
const tich = (p, q, r) => (q[0] - p[0]) * (r[0] - p[0]) + (q[1] - p[1]) * (r[1] - p[1])        // (pq).(pr)
const gocRad = (p, o, q) => Math.acos(tich(o, p, q) / (dai(o, p) * dai(o, q)))                   // góc poq
const kc = (p, a, b) => Math.abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / dai(a, b)   // khoảng cách p tới đường ab
// Bốn điểm cùng thuộc một đường tròn?
const chungTron = (...q) => {
  const h = (p) => [p[0], p[1], p[0] * p[0] + p[1] * p[1], 1]
  const M = q.map(h)
  const det = (m) => m.length === 1 ? m[0][0] : m[0].reduce((s, v, j) => s + (j % 2 ? -1 : 1) * v * det(m.slice(1).map((r) => r.filter((_, k) => k !== j))), 0)
  return Math.abs(det(M)) < 1e-9
}
// Đầu kia của đường kính qua p của đường tròn ngoại tiếp tam giác pqr.
const dauKinh = (p, q, r) => {
  const d = 2 * (p[0] * (q[1] - r[1]) + q[0] * (r[1] - p[1]) + r[0] * (p[1] - q[1])), f = (a) => a[0] * a[0] + a[1] * a[1]
  const o = [(f(p) * (q[1] - r[1]) + f(q) * (r[1] - p[1]) + f(r) * (p[1] - q[1])) / d, (f(p) * (r[0] - q[0]) + f(q) * (p[0] - r[0]) + f(r) * (q[0] - p[0])) / d]
  return { o, r: dai(o, p), l: [2 * o[0] - p[0], 2 * o[1] - p[1]] }
}
// Giao điểm thứ hai của đường thẳng PQ với đường tròn (O;1), biết P nằm trên đường tròn.
const tron2 = (P, Q) => { const d = [Q[0] - P[0], Q[1] - P[1]], t = -2 * (P[0] * d[0] + P[1] * d[1]) / (d[0] * d[0] + d[1] * d[1]); return [P[0] + t * d[0], P[1] + t * d[1]] }
// Hướng ưu tiên cho tên điểm: mặc định hướng ra ngoài tâm O.
const lab = (P, ten, ghi = {}) => ten.split(' ').map((t) => {
  const k = t.replace('!', ''), p = P[k]
  const g = ghi[k] != null ? ghi[k] : (Math.hypot(p[0], p[1]) < 0.2 ? -60 : Math.round(Math.atan2(p[1], p[0]) * 180 / Math.PI))
  return t + ':' + g
}).join(' ')
const nen = (P, o = {}) => ve(P, { them: vien(O, 1), ...o }).tron(O, 1)

export const HINH_B2 = {}

// ───────── B4 — AC ∩ BD = E trong đường tròn, EH ⊥ AB ─────────
{
  const C = ang(105), D = ang(150)
  const E = cat(A, C, B, D), H = [E[0], 0]
  const F = tron2(D, H)
  const P = chan(F, D, A), Q = chan(F, D, B), I = cat(A, B, C, F)
  kiem(vuongGoc(A, D, E) && vuongGoc(A, H, E) && vuongGoc(B, C, E) && vuongGoc(B, H, E), 'b4 các góc vuông')
  kiem(chungTron(A, H, E, D) && chungTron(B, H, E, C), 'b4 c1 AHED, BHEC nội tiếp')
  kiem(bang(dai(A, E) * dai(A, C), dai(A, H) * dai(A, B)), 'b4 c1 AE.AC = AH.AB')
  kiem(bang(dai(A, E) * dai(A, C) + dai(B, E) * dai(B, D), 4), 'b4 c2 tổng = 4R²')
  kiem(bang(kc(E, H, C), kc(E, H, D)) && bang(kc(E, H, C), kc(E, C, D)), 'b4 c3 E tâm nội tiếp HCD')
  kiem(thangHang(D, H, F) && bang(F[0], C[0]) && bang(F[1], -C[1]), 'b4 F đối xứng C qua AB')
  kiem(songSong(E, H, C, F), 'b4 c4 EH // CF')
  kiem(songSong(P, Q, D, C), 'b4 c6 PQ // DC')
  kiem(thangHang(P, Q, I), 'b4 c7 AB, CF, PQ đồng quy')
  const T = giua(P, Q)
  kiem(bang(dai(T, D), dai(T, P)) && bang(T[0], giua(D, F)[0]), 'b4 FPDQ hình chữ nhật')

  const PT = { A, B, C, D, E, H }
  const lb = (s, g) => lab(PT, s, { A: 200, B: -20, C: 70, D: 140, E: 80, H: -90, ...g })
  HINH_B2['b4-c1'] = nen(PT).dam(A, B).doan(A, C).doan(B, D).doan(E, H).doan(A, D).doan(B, C)
    .do(A, D).do(B, C).vuong(D, A, E).vuong(C, B, E).vuong(H, A, E).vuong(H, B, E)
    .diem(lb('A B C D E H')).xong()
  HINH_B2['b4-c2'] = nen(PT).vuong(D, A, E).vuong(C, B, E).vuong(H, A, E).do(A, B).doan(A, C).doan(B, D).doan(E, H).doan(A, D).doan(B, C)
    .diem(lb('A B C D E H')).xong()
  HINH_B2['b4-c3'] = nen(PT).dam(A, B).doan(A, E).doan(B, E).dam(H, C).dam(H, D).dam(C, D)
    .do(C, E).do(D, E).do(H, E).goc(D, C, E, 1, DO, 17).goc(D, E, H, 1, DO, 21)
    .diem(lb('A B C D E! H', { E: 100, C: 60 })).xong()
  const P4 = { A, B, C, D, E, H, F }
  HINH_B2['b4-c4'] = nen(P4).dam(A, B).doan(A, C).doan(B, D).doan(B, C).doan(D, F).do(E, H).do(C, F)
    .goc(H, D, E, 1, XANH, 14).goc(F, D, C, 1, XANH, 18)
    .diem(lab(P4, 'A B C D E H F', { A: 200, B: -20, C: 70, D: 140, E: 80, H: -90 })).xong()
}
{ // AC = R: C ở 120°, D ở 150°
  const C = ang(120), D = ang(150)
  const E = cat(A, C, B, D), H = [E[0], 0], F = tron2(D, H), I = cat(A, B, C, F)
  kiem(bang(dai(A, C), 1) && songSong(E, H, C, F), 'b4 c5 AC = R, EH // CF')
  kiem(bang(dai(B, C), dai(C, F)) && bang(dai(C, F), dai(F, B)), 'b4 c5 BCF đều')
  const P = { A, B, C, D, E, H, F, I, O }
  HINH_B2['b4-c5'] = nen(P).dam(A, B).doan(A, C).nhat(B, D).nhat(D, F).nhat(E, H).net(O, C)
    .gach(A, C).gach(O, A).gach(O, C).do(B, C).do(C, F).do(B, F).vuong(I, A, C)
    .diem(lab(P, 'A B C! D E H F! I O', { A: 200, B: -20, C: 90, D: 160, E: 60, H: -90, I: 20, O: -90 })).xong()
}
{ // hình chiếu P, Q của F trên DA, DB
  const C = ang(105), D = ang(150)
  const E = cat(A, C, B, D), H = [E[0], 0], F = tron2(D, H), P = chan(F, D, A), Q = chan(F, D, B), I = cat(A, B, C, F)
  const PT = { A, B, C, D, F, P, Q }
  HINH_B2['b4-c6'] = nen(PT, { cao: 320 }).dam(A, B).doan(D, P).doan(D, B).doan(D, F).doan(F, P).doan(F, Q).nhat(C, F)
    .do(P, Q).do(D, C).vuong(P, D, F).vuong(Q, D, F).vuong(D, A, B)
    .diem(lab(PT, 'A B C! D F P! Q', { A: 200, B: -20, C: 80, D: 140, F: -100, P: 170, Q: -30 })).xong()
  const P7 = { A, B, C, D, F, P, Q, I }
  HINH_B2['b4-c7'] = nen(P7, { cao: 320 }).do(A, B).doan(D, P).doan(D, B).doan(D, F).doan(F, P).doan(F, Q).do(C, F).do(P, Q).nhat(D, C)
    .diem(lab(P7, 'A B C D F P Q I!', { A: 200, B: -20, C: 80, D: 140, F: -100, P: 170, Q: -30, I: 45 })).xong()
}
{ // biến thể S ngoài đường tròn
  const S = [0.35, 2.2], M = tron2(A, S), N = tron2(B, S), K = cat(A, N, B, M), L = chan(S, A, B), I = giua(S, K)
  kiem(vuongGoc(A, M, B) && vuongGoc(A, N, B), 'b4 c8 góc nội tiếp chắn nửa đường tròn')
  kiem(Math.abs(tich(S, K, [S[0] + 1, S[1]]) * 0) < 1 && Math.abs((K[0] - S[0]) * (B[0] - A[0]) + (K[1] - S[1]) * (B[1] - A[1])) < 1e-9, 'b4 c8 SK ⊥ AB')
  kiem(vuongGoc(O, M, I) && vuongGoc(O, N, I), 'b4 c9 IM, IN là tiếp tuyến')
  const P = { A, B, S, M, N, K, O }
  HINH_B2['b4-c8'] = nen(P, { cao: 330 }).dam(A, B).doan(S, A).doan(S, B).doan(A, N).doan(B, M)
    .vuong(M, S, B).vuong(N, S, A).do(S, L).vuong(L, S, B, DO)
    .diem(lab(P, 'A B S M N K!', { A: 200, B: -20, S: 90, M: 150, N: 30, K: -60 })).xong()
  const P9 = { A, B, S, M, N, K, O, I }
  HINH_B2['b4-c9'] = nen(P9, { cao: 330 }).dam(A, B).doan(S, A).doan(S, B).doan(A, N).doan(B, M).doan(S, K).do(I, M).net(O, M).vuong(M, I, O, DO)
    .diem(lab(P9, 'A B S M N K I! O', { A: 200, B: -20, S: 90, M: 150, N: 30, K: -60, I: 60, O: -90 })).xong()
}

// ───────── B5 — hai đường kính AB ⊥ CD ─────────
{
  const C = [0, 1], D = [0, -1], M = ang(35)
  const E = cat(A, M, C, D), F = cat(M, D, A, B), S = cat(C, M, A, B)
  const N = cat(B, M, D, [1, -1]), K = tron2(C, F)
  kiem(vuongGoc(A, M, B), 'b5 AMB vuông')
  kiem(chungTron(O, E, M, B) && chungTron(O, C, M, F), 'b5 c1 OEMB, OCMF nội tiếp')
  kiem(bang(dai(A, E) * dai(A, M), 2), 'b5 c2 AE.AM = 2R²')
  kiem(chungTron(M, N, D, E) && songSong(E, N, C, B), 'b5 c3 MNDE nội tiếp, EN // CB')
  kiem(bang(dai(A, M) * dai(B, N), 2) && bang(dai(A, E), dai(B, N)), 'b5 c4 AM.BN = 2R²')
  kiem(thangHang(S, K, D) && bang(dai(S, F) * dai(S, O), dai(S, K) * dai(S, D)), 'b5 c5 S, K, D thẳng hàng, SF.SO = SK.SD')
  kiem(bang(dai(C, B) ** 2, dai(C, M) * dai(C, S)), 'b5 c6 CB² = CM.CS')
  const ar = Math.abs((B[0] - C[0]) * (N[1] - C[1]) - (B[1] - C[1]) * (N[0] - C[0])) / 2
  kiem(bang(ar, dai(C, E) / 2) && ar < 0.5, 'b5 c7 S(BNC) = R.CE/2 < R²/2')
  const T = [1, -1]
  const lb = (P, s, g) => lab(P, s, g)

  const P1 = { A, B, C, D, M, E, F, O }
  HINH_B2['b5-c1'] = nen(P1).dam(A, B).dam(C, D).doan(A, M).doan(D, M).doan(C, M).doan(B, M)
    .vuong(O, A, C).vuong(M, E, B).vuong(M, C, F).do(E, B).do(C, F)
    .diem(lb(P1, 'A B C D M E F O', { E: 130, F: -50, O: -135, M: 40 })).xong()
  HINH_B2['b5-c2'] = nen(P1).dam(A, B).dam(C, D).doan(A, M).doan(D, M).doan(C, M).doan(B, M).do(A, E).do(A, M)
    .diem(lb(P1, 'A B C D M E F O', { E: 130, F: -50, O: -135, M: 40 })).xong()
  const P3 = { A, B, C, D, M, E, N, O }
  HINH_B2['b5-c3'] = nen(P3).dam(A, B).dam(C, D).doan(A, M).doan(B, N).doan(D, N).doan(C, B).nhat(D, M)
    .do(E, N).do(C, B).vuong(D, E, N).vuong(M, E, N).goc(E, D, N, 1, XANH, 12)
    .diem(lb(P3, 'A B C D M E N O', { E: 120, N: -20, O: -135, M: 60 })).xong()
  HINH_B2['b5-c4'] = nen(P3).dam(A, B).dam(C, D).doan(A, M).doan(B, N).doan(D, N).nhat(E, N).do(A, M).do(B, N).net(B, T)
    .vuong(T, B, D, DO).vuong(O, B, D)
    .diem(lb(P3, 'A B C D M E N O', { E: 120, N: -20, O: -135, M: 60 })).xong()
  const P5 = { A, B, C, D, M, F, S, K, O }
  HINH_B2['b5-c5'] = nen(P5, { rong: 340 }).dam(A, B).dam(C, D).doan(C, S).doan(D, M).doan(C, K).do(S, D)
    .vuong(O, A, C).vuong(M, C, D)
    .diem(lb(P5, 'A B C D M F S K! O', { F: 110, S: 60, K: -30, O: -135, M: 130 })).xong()
  const k6 = dauKinh(B, M, S), L = k6.l
  kiem(bang(gocRad(C, B, M), gocRad(B, S, M)) && bang(gocRad(B, L, M), gocRad(B, S, M)) && vuongGoc(B, M, L) && vuongGoc(C, B, L), 'b5 c6 ∠CBM = ∠CSB = ∠BLM, CB ⊥ BL')
  const P6 = { A, B, C, D, M, S, O, L }
  HINH_B2['b5-c6'] = nen(P6, { rong: 340, them: [...vien(O, 1), ...vien(k6.o, k6.r)] }).dam(A, B).doan(B, S).dam(C, D).doan(C, S).doan(M, B).doan(D, M).tronNet(k6.o, k6.r).do(C, B).net(B, L).net(L, M)
    .vuong(M, B, L, DO, 7).goc(B, C, M, 1, DO, 22).goc(S, B, M, 1, XANH, 20).goc(L, B, M, 1, XANH, 18)
    .diem(lb(P6, 'A B C D M S O L', { B: -60, S: -20, O: -135, M: 100, L: 60 })).xong()
  const P7 = { A, B, C, D, M, E, N, O }
  HINH_B2['b5-c7'] = nen(P7).dam(A, B).dam(C, D).doan(A, M).doan(B, N).doan(D, N).doan(E, N).do(C, B).do(B, N).do(C, N).do(C, E)
    .diem(lb(P7, 'A B C D M E N O', { E: 120, N: -20, O: -135, M: 60 })).xong()
}
{ // Q, V, I thẳng hàng (I trung điểm OB)
  const C = [0, 1], D = [0, -1], I = [0.5, 0], G = tron2(C, I), V = chan(O, B, D), Q = cat(A, D, B, G)
  kiem(thangHang(Q, V, I), 'b5 c8 Q, V, I thẳng hàng')
  const U5 = chan(I, A, C), Q5 = cat(I, [I[0], 1], A, D)
  kiem(bang(dai(I, U5) / dai(U5, C), 3) && bang(dai(I, Q5) / dai(I, B), 3) && bang(gocRad(A, C, I), gocRad(I, B, Q5)) && bang(gocRad(A, B, G), gocRad(A, C, G)) && thangHang(B, G, Q5), 'b5 c8 △CUI ∽ △BIQ\', ∠ABG = ∠ACG')
  const P = { A, B, C, D, I, G, V, Q, O }
  HINH_B2['b5-c8'] = nen(P, { cao: 330 }).dam(A, B).dam(C, D).doan(C, G).doan(A, Q).doan(B, Q).doan(O, V)
    .do(Q, I).vuong(I, B, Q)
    .diem(lab(P, 'A B C D I G V! Q! O', { A: 200, B: 20, I: 100, V: 30, Q: -90, O: 120, G: -20 })).xong()
}
{ // câu 9–11: CH ⊥ AM, MD ∩ BC = X
  const C = [0, 1], D = [0, -1], M = ang(35), E = cat(A, M, C, D), H = chan(C, A, M), X = cat(M, D, B, C)
  kiem(chungTron(A, C, H, O), 'b5 c9 A, C, H, O cùng thuộc đường tròn')
  kiem(songSong(O, H, D, M) && bang(gocRad(C, O, H), gocRad(H, O, M)), 'b5 c10 OH // DM, OH phân giác COM')
  kiem(chungTron(C, E, X, M) && songSong(E, X, A, B), 'b5 c11 CEXM nội tiếp, EX // AB')
  const P = { A, B, C, D, M, E, H, O }
  HINH_B2['b5-c9'] = nen(P).dam(A, B).dam(C, D).doan(A, M).doan(C, H).doan(D, M).nhat(C, M).do(A, C).do(O, H).vuong(H, A, C)
    .diem(lab(P, 'A B C D M E H! O', { E: 120, H: 100, O: -135, M: 40 })).xong()
  HINH_B2['b5-c10'] = nen(P).dam(A, B).dam(C, D).doan(A, M).doan(C, H).doan(C, M).doan(O, M).do(O, H).do(D, M).goc(O, C, H, 1, DO, 16).goc(O, H, M, 1, DO, 20)
    .diem(lab(P, 'A B C D M E H O', { E: 120, H: 100, O: -135, M: 40 })).xong()
  const P11 = { A, B, C, D, M, E, X, O }
  HINH_B2['b5-c11'] = nen(P11).dam(A, B).dam(C, D).doan(A, M).doan(D, M).doan(C, B).nhat(C, M).do(E, X).do(C, M).net(C, M)
    .diem(lab(P11, 'A B C D M E X O', { E: 150, X: -40, O: -135, M: 40 })).xong()
}
{ // câu 12–15: P trên tia đối của tia CA
  const C = [0, 1], D = [0, -1]
  const Pp = [1.4, 2.4], L = chan(C, B, Pp), Y = cat(C, B, O, L), Z = tron2(D, Pp)
  kiem(vuongGoc(C, L, Pp) && chungTron(B, O, C, L), 'b5 c12 BOCL nội tiếp')
  kiem(bang(gocRad(B, L, O), gocRad(O, L, C)), 'b5 c13 LO phân giác BLC')
  kiem(bang(dai(C, Y) * dai(C, L), dai(L, Pp) * dai(Y, B)), 'b5 c14 CY.CL = LP.YB')
  kiem(thangHang(Y, Z, Pp) && vuongGoc(C, Z, Pp) && bang(Math.hypot(Z[0], Z[1]), 1), 'b5 c15 Y, Z, P thẳng hàng')
  const lb = (P, s, g = {}) => lab(P, s, { A: 200, B: -20, C: 150, D: -90, ...g })
  const P12 = { A, B, C, D, O, P: Pp, L }
  const dung = (P, cao = 360) => nen(P, { cao, rong: 300 }).dam(A, B).dam(C, D).doan(A, Pp).doan(B, Pp).doan(C, L)
  HINH_B2['b5-c12'] = dung(P12).do(B, C).vuong(L, C, B).vuong(O, B, C)
    .diem(lb(P12, 'A B C D O P L', { P: 60, L: 10, O: -135 })).xong()
  const P13 = { A, B, C, D, O, P: Pp, L }
  HINH_B2['b5-c13'] = dung(P13).doan(B, C).nhat(C, L).do(L, O).vuong(L, C, B).goc(L, B, O, 1, DO, 14).goc(L, O, C, 1, DO, 18)
    .diem(lb(P13, 'A B C D O P L!', { P: 60, L: 10, O: -135 })).xong()
  const P14 = { A, B, C, D, O, P: Pp, L, Y }
  HINH_B2['b5-c14'] = dung(P14).doan(B, C).doan(O, L).do(C, Y).do(C, L).do(L, Pp).do(Y, B).vuong(L, C, B)
    .diem(lb(P14, 'A B C D O P L Y', { P: 60, L: 10, O: -135, Y: -40 })).xong()
  const P15 = { A, B, C, D, O, P: Pp, L, Y, Z }
  HINH_B2['b5-c15'] = dung(P15).doan(B, C).doan(O, L).net(D, B).net(D, Z).do(Y, Z).do(Z, Pp).tronNet(giua(C, Pp), dai(C, Pp) / 2)
    .diem(lb(P15, 'A B C D O P L Y! Z!', { P: 60, L: 10, O: -135, Y: -40, Z: 20 })).xong()
}

// ───────── B6 — K chính giữa cung BC, đường kính KS ─────────
{
  const Bb = [-0.8, -0.6], Cc = [0.8, -0.6], K = [0, -1], S = [0, 1], Mm = [0, -0.6], Aa = ang(120)
  const D = cat(Aa, K, Bb, Cc), I = [K[0] + (Aa[0] - K[0]) / dai(Aa, K) * dai(K, Bb), K[1] + (Aa[1] - K[1]) / dai(Aa, K) * dai(K, Bb)]
  const X = ang(20), Y = ang(160), X1 = cat(K, X, Bb, Cc), Y1 = cat(K, Y, Bb, Cc)
  const bis = [Aa[0] + Cc[0], Aa[1] + Cc[1]], Qd = [bis[0] / Math.hypot(...bis), bis[1] / Math.hypot(...bis)]
  const Q = cat(Aa, S, O, Qd), T = giua(Aa, D)
  kiem(dai(Aa, Bb) < dai(Aa, Cc), 'b6 AB < AC')
  kiem(bang(gocRad(Bb, Aa, K), gocRad(K, Aa, Cc)) && vuongGoc(O, Mm, Cc) && bang(dai(Bb, Mm), dai(Mm, Cc)), 'b6 c1')
  kiem(chungTron(Aa, D, Mm, S), 'b6 c2 ADMS nội tiếp')
  kiem(bang(dai(K, Bb) ** 2, dai(K, D) * dai(K, Aa)), 'b6 c3 KB² = KD.KA')
  kiem(bang(dai(Aa, Bb) * dai(Aa, Cc), dai(Aa, D) * dai(Aa, K)), 'b6 c4 AB.AC = AD.AK')
  kiem(bang(dai(K, I), dai(K, Bb)) && bang(kc(I, Aa, Bb), kc(I, Bb, Cc)) && bang(kc(I, Bb, Cc), kc(I, Cc, Aa)), 'b6 c5 I tâm nội tiếp')
  kiem(chungTron(X1, Y1, Y, X), 'b6 c6 X\'Y\'YX nội tiếp')
  kiem(bang(dai(Aa, O) / dai(D, Bb), dai(O, Q) / dai(Bb, Aa)) && bang(dai(O, Q) / dai(Bb, Aa), dai(Aa, Q) / dai(D, Aa)), 'b6 c7 AOQ ~ DBA')
  kiem(Math.abs(tich(T, Cc, [T[0] + (K[0] - Q[0]), T[1] + (K[1] - Q[1])])) < 1e-9, 'b6 c8 CT ⊥ QK')
  const X8 = chan(Cc, Aa, K), W8 = cat(Cc, T, Q, K), giuaD = (p, a, b) => (p[0] - a[0]) * (p[0] - b[0]) + (p[1] - a[1]) * (p[1] - b[1]) < 0
  kiem(bang(2 * dai(Aa, Q) * dai(X8, Cc), dai(Aa, Cc) ** 2) && bang(2 * dai(Aa, K) * dai(X8, T), dai(Aa, Cc) ** 2) && bang(gocRad(X8, T, Cc), gocRad(Aa, Q, K)) && giuaD(X8, Aa, K) && giuaD(T, Aa, X8) && giuaD(W8, T, Cc) && giuaD(W8, K, Q), 'b6 c8 △TXC ∽ △QAK')
  const nenB = (P) => nen(P).daGiac([Aa, Bb, Cc])
  const lb = (P, s, g = {}) => lab(P, s, { A: 120, B: 200, C: -20, K: -90, S: 90, M: 20, D: 60, ...g })
  const P1 = { A: Aa, B: Bb, C: Cc, K, S, M: Mm, O, D }
  HINH_B2['b6-c1'] = nenB(P1).doan(K, S).do(A_K(Aa, K)[0], A_K(Aa, K)[1]).doan(K, Bb).doan(K, Cc).goc(Aa, Bb, K, 1, DO, 22).goc(Aa, K, Cc, 1, DO, 22)
    .vuong(Mm, K, Bb, DO, 8).gach(Bb, Mm, 1, DO).gach(Mm, Cc, 1, DO)
    .diem(lb(P1, 'A B C K S M O D', { O: 10, M: 20, D: 110 })).xong()
  HINH_B2['b6-c2'] = nenB(P1).doan(K, S).doan(A_K(Aa, K)[0], A_K(Aa, K)[1]).doan(Aa, S).do(Aa, D).do(D, S).do(Aa, S)
    .vuong(Aa, D, S).vuong(Mm, D, S)
    .diem(lb(P1, 'A B C K S M D', { M: 20, D: 110 })).xong()
  const k3 = dauKinh(Bb, Aa, D), L = k3.l, P3 = { A: Aa, B: Bb, C: Cc, K, D, L }
  kiem(bang(gocRad(K, Bb, D), gocRad(Bb, Aa, D)) && bang(gocRad(Bb, L, D), gocRad(Bb, Aa, D)) && vuongGoc(Bb, D, L) && vuongGoc(K, Bb, L), 'b6 c3 ∠KBD = ∠BAD = ∠BLD, KB ⊥ BL')
  HINH_B2['b6-c3'] = nen(P3, { them: [...vien(O, 1), ...vien(k3.o, k3.r)] }).daGiac([Aa, Bb, Cc]).tronNet(k3.o, k3.r).doan(K, Cc).do(K, Bb).do(K, D).do(K, Aa).net(Bb, L).net(L, D).vuong(D, Bb, L, DO, 7).goc(Bb, K, D, 1, XANH, 18).goc(Aa, Bb, D, 1, XANH, 18).goc(L, Bb, D, 1, XANH, 18)
    .diem(lb(P3, 'A B C K D L', { D: -60, L: 100 })).xong()
  HINH_B2['b6-c4'] = nenB(P1).doan(A_K(Aa, K)[0], A_K(Aa, K)[1]).doan(K, Cc).doan(K, Bb).do(Aa, Bb).do(Aa, Cc).do(Aa, D).do(D, K)
    .diem(lb(P1, 'A B C K D', { D: 110 })).xong()
  const P5 = { A: Aa, B: Bb, C: Cc, K, I, D }
  HINH_B2['b6-c5'] = nenB(P5).doan(A_K(Aa, K)[0], A_K(Aa, K)[1]).doan(K, Bb).doan(K, Cc).doan(Bb, I).do(K, I).do(K, Bb).do(K, Cc)
    .gach(K, Bb, 2, DO).gach(K, Cc, 2, DO).gach(K, I, 2, DO).goc(Aa, Bb, K, 1, XANH, 22).goc(Bb, I, K, 1, DO, 14).goc(K, Bb, I, 1, DO, 14)
    .diem(lab(P5, 'A B C K I! D', { A: 120, B: 200, C: -20, K: -90, I: 60, D: -60 })).xong()
  const P6 = { A: Aa, B: Bb, C: Cc, K, X, Y, "X'": X1, "Y'": Y1 }
  HINH_B2['b6-c6'] = nenB(P6).doan(K, X).doan(K, Y).doan(X, Y).do(X, X1).do(Y, Y1).do(X1, Y1).nhat(K, Bb).nhat(K, Cc)
    .diem(lab(P6, "A B C K X Y X' Y'", { A: 110, B: 200, C: -20, K: -90, X: 20, Y: 160, "X'": -50, "Y'": -130 })).xong()
  const P7 = { A: Aa, B: Bb, C: Cc, K, S, M: Mm, O, D, Q }
  HINH_B2['b6-c7'] = nenB(P7).doan(K, S).doan(A_K(Aa, K)[0], A_K(Aa, K)[1]).doan(Aa, Q).doan(O, Aa).doan(O, Cc).doan(O, Q)
    .do(Aa, O).do(O, Q).do(Aa, Q).do(D, Bb).do(Bb, Aa).do(D, Aa).goc(O, Aa, Q, 1, DO, 15).goc(D, Bb, Aa, 1, DO, 15)
    .diem(lab(P7, 'A B C K S O D Q', { A: 130, B: 200, C: -20, K: -90, S: 90, O: -120, D: 60, Q: 30 })).xong()
  const P8 = { A: Aa, B: Bb, C: Cc, K, S, O, D, Q, T, X: chan(Cc, Aa, K), W: cat(Cc, T, Q, K) }
  HINH_B2['b6-c8'] = nenB(P8).doan(K, S).doan(A_K(Aa, K)[0], A_K(Aa, K)[1]).doan(Aa, Q).doan(O, Q).nhat(O, Aa).nhat(O, Cc).doan(Q, K)
    .do(Cc, T).do(Q, K).net(Q, Cc).net(Cc, chan(Cc, Aa, K)).vuong(Aa, D, Q).vuong(chan(Cc, Aa, K), Cc, K, DO, 6).vuong(cat(Cc, T, Q, K), Cc, K, DO, 6)
    .diem(lab(P8, 'A B C K S O D Q T! X W', { A: 130, B: 200, C: -20, K: -90, S: 90, O: -120, D: 60, Q: 30, T: 160, X: 0, W: -30 })).xong()
}
function A_K(a, k) { return [a, k] }
