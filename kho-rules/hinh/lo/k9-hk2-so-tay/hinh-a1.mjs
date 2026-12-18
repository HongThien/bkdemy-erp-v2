// Hình vẽ bằng code cho SỔ TAY HÌNH HỌC KÌ 2 — TOÁN 9 · Phần 2, Mô hình A (bài toán A1, A2, A3). Mỗi ##VD một hình riêng: id `a<k>-c<số thứ tự ##VD trong bài toán>`.
// Toạ độ tính từ giả thiết: (O;R) với R = 1, B, C cố định (BC = R√3, ∠A = 60°), A trên cung lớn BC; mọi điều phải chứng minh đều thử bằng số (kiem) — sai là dừng.
import { XANH, DO, NHAT, giua, chan, cat, vuongGoc, thangHang, kiem, ve, vien } from '../../../../scripts/so-tay/ve-hinh.mjs'

const RAD = Math.PI / 180
const toa = (t) => [Math.cos(t * RAD), Math.sin(t * RAD)]
const dai = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1])
const bang = (x, y) => Math.abs(x - y) < 1e-9
const songSong = (a, b, c, d) => bang((b[0] - a[0]) * (d[1] - c[1]), (b[1] - a[1]) * (d[0] - c[0]))
const goc = (p, q, r) => { const u = [p[0] - q[0], p[1] - q[1]], v = [r[0] - q[0], r[1] - q[1]]; return Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) / RAD }
const tamNgoai = (a, b, c) => {
  const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]))
  const f = (p) => p[0] * p[0] + p[1] * p[1]
  return [(f(a) * (b[1] - c[1]) + f(b) * (c[1] - a[1]) + f(c) * (a[1] - b[1])) / d, (f(a) * (c[0] - b[0]) + f(b) * (a[0] - c[0]) + f(c) * (b[0] - a[0])) / d]
}
const dongTron = (a, b, c, d) => { const o = tamNgoai(a, b, c); return bang(dai(o, a), dai(o, d)) }
const cong = (p, q) => [p[0] + q[0], p[1] + q[1]]
const tru = (p, q) => [p[0] - q[0], p[1] - q[1]]
const nhan = (p, k) => [p[0] * k, p[1] * k]
const xoay90 = (p) => [-p[1], p[0]]
const vec = (p) => { const l = Math.hypot(p[0], p[1]); return [p[0] / l, p[1] / l] }
const cungPhia = (a, b, p, q) => ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) * ((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])) > 0
const nam = (p, a, b) => thangHang(a, b, p) && (p[0] - a[0]) * (p[0] - b[0]) + (p[1] - a[1]) * (p[1] - b[1]) < 0   // p nằm giữa a, b
const lanHai = (p, q) => { const d = tru(q, p), t = -2 * (p[0] * d[0] + p[1] * d[1]) / (d[0] * d[0] + d[1] * d[1]); return cong(p, nhan(d, t)) }   // giao thứ hai của đường thẳng pq với (O), p ∈ (O)
const vuongTai = (p, q, r) => Math.abs((q[0] - p[0]) * (r[0] - p[0]) + (q[1] - p[1]) * (r[1] - p[1])) < 1e-9   // ∠qpr = 90°

const O = [0, 0]
// Giả thiết gốc: B = 200°, C = 320° (BC = R√3, ∠A = 60°), A ở góc `ta` trên cung lớn BC.
function dung(ta = 100) {
  const A = toa(ta), B = toa(200), C = toa(320)
  const D = chan(A, B, C), E = chan(B, A, C), F = chan(C, A, B), H = cat(A, D, B, E), M = giua(B, C), J = giua(A, H)
  return { A, B, C, D, E, F, H, M, J }
}
// Khung hình: (O) vẽ nhạt nếu câu không dùng, đậm nếu có dùng; them = điểm phải nằm trong khung.
const khung = (P, ro = false, them = []) => {
  const b = ve(P, { them: [...vien(O, 1), ...them] })
  return ro ? b.tron(O, 1) : b.tron(O, 1, { mau: NHAT, day: 1.1 })
}
const HONG = '#f9d5da', LAM = '#cfe3f7'

export const HINH_A1 = {}
const HINH_A2 = HINH_A1, HINH_A3 = HINH_A1   // A1, A2, A3 cùng một nhóm — một bảng id hình

// ════════════════ Bài toán A1 ════════════════
const a1 = (() => {
  const { A, B, C, D, E, F, H, M, J } = dung()
  const P = lanHai(B, E), Q = lanHai(C, F)
  kiem(dongTron(B, C, E, F) && dongTron(A, E, H, F), 'a1 BCEF, AEHF nội tiếp')
  kiem(dongTron(A, B, D, E) && dongTron(A, C, D, F), 'a1 ABDE, ACDF nội tiếp')
  kiem(dongTron(B, D, H, F) && dongTron(C, D, H, E), 'a1 BDHF, CDHE nội tiếp')
  kiem(bang(dai(A, E) * dai(A, C), dai(A, F) * dai(A, B)) && bang(dai(A, E) * dai(A, C), dai(A, H) * dai(A, D)), 'a1 AE·AC = AF·AB = AH·AD')
  kiem(bang(dai(H, A) * dai(H, D), dai(H, B) * dai(H, E)) && bang(dai(H, B) * dai(H, E), dai(H, C) * dai(H, F)), 'a1 HA·HD = HB·HE = HC·HF')
  kiem(bang(dai(D, B) * dai(D, C), dai(D, A) * dai(D, H)) && bang(goc(D, B, H), goc(D, A, C)), 'a1 DB·DC = DA·DH')
  kiem(bang(dai(A, E) / dai(A, B), dai(A, F) / dai(A, C)) && bang(dai(A, E) / dai(A, B), dai(E, F) / dai(B, C)), 'a1 △AEF ∽ △ABC')
  kiem(bang(dai(H, E) / dai(H, C), dai(H, F) / dai(H, B)) && bang(dai(H, E) / dai(H, C), dai(E, F) / dai(B, C)), 'a1 △HEF ∽ △HCB')
  const dd = (a, b, c, x, y, z) => bang(dai(a, b) / dai(x, y), dai(b, c) / dai(y, z)) && bang(dai(a, b) / dai(x, y), dai(a, c) / dai(x, z))
  const tich = (...v) => v.every(([p, q, r]) => bang(dai(p, q) * dai(p, r), dai(v[0][0], v[0][1]) * dai(v[0][0], v[0][2])))
  kiem(dd(B, F, C, B, D, A) && dd(B, D, H, B, E, C) && tich([B, F, A], [B, D, C], [B, H, E]), 'a1 câu 3 đỉnh B')
  kiem(dd(C, D, A, C, E, B) && dd(C, E, H, C, F, A) && tich([C, D, B], [C, E, A], [C, H, F]), 'a1 câu 3 đỉnh C')
  kiem(dd(E, A, H, E, B, C) && tich([E, A, C], [E, B, H]) && dd(F, A, H, F, C, B) && tich([F, A, B], [F, C, H]), 'a1 câu 5 chân E, F')
  kiem(dd(B, D, F, B, A, C) && dd(H, D, F, H, C, A) && dd(C, D, E, C, A, B) && dd(H, D, E, H, B, A), 'a1 câu 6 đỉnh B, C')
  kiem(bang(goc(F, D, H), goc(H, D, E)) && bang(goc(D, E, H), goc(H, E, F)) && bang(goc(E, F, H), goc(H, F, D)), 'a1 H là tâm nội tiếp DEF')
  const K = nhan(A, -1)      // AK là đường kính
  kiem(bang(goc(A, E, F), goc(A, B, C)) && bang(goc(A, B, C), goc(A, K, C)) && vuongTai(C, A, K) && bang(goc(A, E, F) + goc(K, A, C), 90), 'a1 ∠AEF = ∠AKC, ∠AEF + ∠KAC = 90°')
  kiem(bang(dai(A, E) / dai(A, F), dai(A, B) / dai(A, C)) && bang(dai(A, E) / dai(A, D), dai(A, H) / dai(A, C)) && bang(dai(H, A) / dai(H, B), dai(H, E) / dai(H, D)) && bang(dai(H, B) / dai(H, C), dai(H, F) / dai(H, E)), 'a1 c4, c5 các cặp tam giác đồng dạng')
  kiem(Math.abs(A[0] * (F[0] - E[0]) + A[1] * (F[1] - E[1])) < 1e-9, 'a1 OA ⊥ EF')
  kiem(Math.abs(B[0] * (F[0] - D[0]) + B[1] * (F[1] - D[1])) < 1e-9 && Math.abs(C[0] * (E[0] - D[0]) + C[1] * (E[1] - D[1])) < 1e-9, 'a1 OB ⊥ DF, OC ⊥ DE')
  kiem(songSong(E, F, P, Q) && Math.abs(A[0] * (P[0] - Q[0]) + A[1] * (P[1] - Q[1])) < 1e-9 && bang(dai(A, P), dai(A, Q)), 'a1 EF ∥ PQ, OA ⊥ PQ, AP = AQ')
  kiem(cungPhia(B, E, F, Q) && nam(E, B, P) && bang(goc(Q, P, B), goc(F, E, B)), 'a1 E giữa B, P; F, Q cùng phía BE; ∠QPB = ∠FEB')
  kiem(bang(dai(M, E), dai(M, F)) && bang(goc(F, E, M), goc(B, A, C)), 'a1 ME = MF, ∠FEM = ∠BAC')
  kiem(vuongTai(E, J, M) && vuongTai(F, J, M) && bang(dai(J, E), dai(J, A)) && bang(goc(J, E, A) + goc(J, E, M) + goc(M, E, C), 180), 'a1 ME, MF tiếp tuyến (AEHF)')
  kiem(bang(dai(B, C), Math.sqrt(3)) && bang(dai(A, H), 1) && bang(dai(A, H), 2 * dai(O, M)) && bang(dai(O, M), 0.5), 'a1 BC = R√3 ⇒ OM = R/2, AH = R')
  const t110 = dung(110), t80 = dung(80)
  kiem(bang(goc(t110.A, t110.C, t110.B), 45) && bang(dai(t110.A, t110.E), dai(t110.E, t110.H)) && bang(0.5 * dai(t110.A, t110.E) * dai(t110.E, t110.H), 0.25), 'a1 S_AEH lớn nhất = R²/4 khi ∠C = 45°')
  kiem(0.5 * dai(A, E) * dai(E, H) < 0.25 - 1e-6 && dai(D, H) * dai(D, A) < 0.75 - 1e-6, 'a1 ở vị trí khác nhỏ hơn')
  kiem(bang(dai(t80.D, t80.M), 0) && bang(dai(t80.D, t80.H) * dai(t80.D, t80.A), 0.75), 'a1 DH·DA lớn nhất = 3R²/4 khi D ≡ M')
  const hb = vec(tru(B, H)), hf = vec(tru(F, H)), pg = cong(hb, hf)
  const U = cat(H, cong(H, pg), A, B), V = cat(H, cong(H, pg), A, C), I = giua(U, V)
  kiem(nam(U, A, B) && nam(V, A, C) && nam(H, U, V), 'a1 U ∈ AB, V ∈ AC, H ∈ UV')
  kiem(bang(dai(A, U), dai(A, V)) && bang(goc(A, U, V), 90 - goc(B, A, C) / 2), 'a1 △AUV cân tại A')
  kiem(dongTron(A, F, H, I) && bang(dai(J, I), dai(J, A)) && songSong(I, J, A, O), 'a1 AFHI nội tiếp, IJ ∥ AO')
  kiem(bang(goc(B, A, D), goc(O, A, C)) && bang(goc(B, A, I), goc(I, A, C)) && bang(goc(H, A, I), goc(I, A, O)), 'a1 AI phân giác, AD và AO đẳng giác')
  const OC = tru(C, O), X1 = cat(E, cong(E, xoay90(OC)), B, C)
  kiem(bang(dai(X1, D), 0) && thangHang(A, H, X1) && Math.abs((E[0] - D[0]) * C[0] + (E[1] - D[1]) * C[1]) < 1e-9, 'a1 OC ⊥ DE, X ≡ D, A, H, X thẳng hàng')
  const N9 = giua(O, H)
  kiem(dongTron(D, E, F, M) && bang(dai(N9, M), 0.5) && bang(dai(N9, D), 0.5) && bang(goc(E, D, F), goc(E, M, F)) && bang(goc(E, D, F), 180 - 2 * goc(B, A, C)), 'a1 (DEF) qua M cố định')
  kiem(bang(dai(A, H) / dai(A, D) + dai(B, H) / dai(B, E) + dai(C, H) / dai(C, F), 2), 'a1 AH/AD + BH/BE + CH/CF = 2')
  kiem(bang(goc(P, A, C), goc(D, A, C)) && bang(goc(Q, A, B), goc(D, A, B)) && bang(dai(E, H), dai(E, P)) && bang(dai(F, H), dai(F, Q)) && bang(dai(P, Q), 2 * dai(E, F)) && dai(E, F) < dai(A, H) - 1e-6, 'a1 E, F trung điểm HP, HQ; PQ = 2EF < 2AH')
  const G = cat(J, cong(J, xoay90(tru(J, B))), A, C), L = nhan(B, -1)
  kiem(vuongTai(J, B, G) && vuongTai(E, B, G) && dongTron(B, J, E, G) && cungPhia(B, J, E, G), 'a1 B, J, E, G thuộc đường tròn đường kính BG')
  kiem(bang(goc(J, G, B), goc(E, C, B)) && bang(goc(J, E, B), goc(J, G, B)) && bang(goc(J, E, H), goc(J, H, E)) && bang(goc(A, H, E), goc(E, C, D)), 'a1 ∠JGB = ∠ECB')
  kiem(bang(dai(G, L), dai(G, C)) && songSong(A, H, C, L) && vuongTai(A, B, L), 'a1 GL = GC')
  const huong = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]))
  kiem(huong(B, J, G) === huong(B, A, L), 'a1 △BJG, △BAL cùng hướng (tam giác xoay)')
  kiem(bang(goc(B, G, J), goc(B, L, A)) && bang(goc(J, B, G), goc(A, B, L)) && bang(goc(A, B, J), goc(L, B, G)) && bang(goc(B, L, G), goc(B, A, D)) && bang(goc(B, L, C), goc(B, A, C)), 'a1 △BJG ∽ △BAL, △BAJ ∽ △BLG')
  kiem(bang(goc(G, L, C), goc(G, C, L)) && bang(goc(G, L, C), 90 - goc(A, C, B)) && bang(goc(G, C, L), goc(D, A, C)), 'a1 ∠GLC = ∠GCL = 90° − ∠C')
  const S = nhan(M, 1 / (dai(O, M) * dai(O, M)))
  kiem(vuongTai(B, O, S) && vuongTai(C, O, S) && thangHang(O, M, S), 'a1 SB, SC là tiếp tuyến')
  const N = cat(J, M, E, F), eF = tru(F, E)
  const K1 = cat(S, cong(S, eF), A, B), T = cat(S, cong(S, eF), A, C)
  kiem(songSong(J, M, A, O) && bang(dai(J, M), 1) && vuongTai(N, J, E) && bang(dai(N, E), dai(N, F)), 'a1 JM ∥ AO, N trung điểm EF')
  kiem(bang(goc(O, B, A), 90 - goc(A, C, B)) && bang(goc(O, C, A), 90 - goc(A, B, C)) && vuongTai(D, J, M), 'a1 ∠OBA = 90° − ∠C, ∠OCA = 90° − ∠B, ∠JDM = 90°')
  kiem(thangHang(A, N, S), 'a1 A, N, S thẳng hàng')
  kiem(bang(dai(S, T), dai(S, C)) && bang(goc(S, T, C), goc(S, C, T)) && bang(goc(S, C, T), goc(A, B, C)) && bang(goc(S, T, C), goc(A, E, F)) && nam(C, A, T), 'a1 △TSC cân tại S')
  kiem(bang(dai(S, K1), dai(S, B)) && bang(dai(S, K1), dai(S, T)) && bang(goc(S, K1, B), goc(S, B, K1)) && bang(goc(S, K1, B), goc(A, C, B)) && bang(goc(S, B, K1), goc(A, C, B)) && nam(B, A, K1), 'a1 SK = SB = ST')
  return { A, B, C, D, E, F, H, M, J, P, Q, U, V, I, X1, N9, G, L, S, N, K1, T, K, t110, t80 }
})()

// ════════════════ Bài toán A2 ════════════════
const a2 = (() => {
  const { A, B, C, D, E, F, H, M } = dung()
  const K = nhan(A, -1), Pp = cat(E, F, A, D), Ii = cat(A, K, B, C), Nn = giua(E, F)
  kiem(bang(goc(A, B, D), goc(A, K, C)) && bang(dai(A, B) * dai(A, C), dai(A, D) * dai(A, K)) && bang(dai(A, B) * dai(A, C), 2 * dai(A, D)) && vuongTai(C, A, K), 'a2 △ADB ∽ △ACK, AB·AC = AD·AK = 2R·AD')
  kiem(bang(goc(B, A, D), goc(O, A, C)) && bang(goc(A, B, O), goc(D, A, C)), 'a2 ∠BAD = ∠OAC, ∠ABO = ∠DAC')
  kiem(bang(goc(E, A, H), goc(B, A, K)) && vuongTai(B, A, K) && bang(dai(A, E) * dai(A, K), dai(A, B) * dai(A, H)), 'a2 AE·AK = AB·AH')
  kiem(songSong(B, H, C, K) && songSong(C, H, B, K) && bang(dai(M, H), dai(M, K)) && thangHang(H, M, K) && bang(dai(A, H), 2 * dai(O, M)), 'a2 BHCK hình bình hành, H, M, K thẳng hàng, AH = 2OM')
  kiem(nam(Pp, A, H) && nam(Ii, A, K) && bang(goc(Pp, A, E), goc(Ii, A, B)) && bang(goc(A, E, Pp), goc(A, B, Ii)) && bang(goc(A, E, F), goc(A, E, Pp)) && songSong(Pp, Ii, H, K), 'a2 △APE ∽ △AIB, PI ∥ HK')
  kiem(bang(dai(A, Nn) / dai(A, M), dai(A, E) / dai(A, B)) && bang(dai(A, E) / dai(A, B), dai(O, M)) && bang(dai(A, M) * dai(O, M) / dai(A, Nn), 1), 'a2 R = AM·OM/AN')
  return { A, B, C, D, E, F, H, M, K, Pp, Ii, Nn }
})()

// ════════════════ Bài toán A3 ════════════════
const a3 = (() => {
  const { A, B, C, D, E, M } = dung()
  const K = nhan(A, -1), F = chan(B, A, K), G = chan(C, A, K), Nn = giua(A, B), Ii = cat(Nn, M, D, F)
  kiem(dongTron(A, B, D, E) && dongTron(A, B, D, F) && bang(dai(Nn, F), dai(Nn, A)) && vuongTai(F, A, B), 'a3 A, B, D, E, F thuộc đường tròn đường kính AB')
  kiem(bang(dai(A, B) * dai(A, C), dai(A, D) * dai(A, K)) && bang(goc(A, B, D), goc(A, K, C)), 'a3 AB·AC = AD·AK')
  kiem(bang(goc(D, F, K), goc(A, B, D)) && bang(goc(D, F, K), goc(A, K, C)) && !cungPhia(A, K, D, C) && songSong(D, F, C, K) && vuongTai(C, A, K) && Math.abs((F[0] - D[0]) * (C[0] - A[0]) + (F[1] - D[1]) * (C[1] - A[1])) < 1e-9 && songSong(D, F, B, E), 'a3 DF ∥ CK, DF ⊥ AC, DF ∥ BE')
  kiem(dongTron(B, O, F, M) && vuongTai(F, B, O) && vuongTai(M, B, O) && songSong(Nn, M, A, C) && Math.abs((Nn[0] - M[0]) * (F[0] - D[0]) + (Nn[1] - M[1]) * (F[1] - D[1])) < 1e-9 && bang(dai(M, D), dai(M, F)), 'a3 BOFM nội tiếp, MD = MF')
  kiem(thangHang(E, F, M) && nam(F, E, M) && bang(goc(B, F, E), 180 - goc(B, A, E)) && bang(goc(B, F, M), goc(B, O, M)) && bang(goc(B, O, M), goc(B, A, C)) && !cungPhia(B, F, E, M), 'a3 E, F, M thẳng hàng')
  kiem(bang(dai(M, D), dai(M, G)) && bang(dai(M, F), dai(M, G)) && vuongTai(giua(F, G), M, A), 'a3 MD = MF = MG')
  kiem(bang(dai(A, B) * dai(F, Ii), dai(A, F) * dai(F, M)) && bang(goc(A, B, F), goc(F, M, Ii)) && bang(goc(A, B, F), goc(F, E, C)) && bang(goc(F, M, Nn), goc(F, E, C)) && !cungPhia(E, M, Nn, C) && bang(dai(F, Ii), dai(D, Ii)) && vuongTai(Ii, F, M), 'a3 AB·FI = AF·FM')
  return { A, B, C, D, E, M, K, F, G, Nn, Ii }
})()

// ════════════════ Hình — A1 ════════════════
{
  const { A, B, C, D, E, F, H, M, J, P, Q, U, V, I, X1, N9, G, L, S, N, K1, T, K, t110, t80 } = a1
  const tg = (b) => b.daGiac([A, B, C])
  const r = (p, q) => dai(p, q) / 2
  const NB = giua(B, H), NC = giua(C, H), NAB = giua(A, B), NAC = giua(A, C)
  const P3 = 'A:90 B:200 C:-20 D:-90 E:30 F:150 H:60'

  HINH_A1['a1-c1'] = tg(khung({ A, B, C, D, E, F, H }, false, [...vien(M, r(B, C)), ...vien(NAB, r(A, B)), ...vien(NAC, r(A, C))]))
    .doan(A, D).doan(B, E).doan(C, F).vuong(D, A, B).vuong(E, B, A).vuong(F, C, A)
    .tronNet(M, r(B, C)).tronNet(NAB, r(A, B)).tronNet(NAC, r(A, C)).diem(P3).xong()

  HINH_A1['a1-c2'] = tg(khung({ A, B, C, D, E, F, H }, false, [...vien(J, r(A, H)), ...vien(NB, r(B, H)), ...vien(NC, r(C, H))]))
    .doan(A, D).doan(B, E).doan(C, F).vuong(D, A, B).vuong(E, B, A).vuong(F, C, A)
    .tronNet(J, r(A, H)).tronNet(NB, r(B, H)).tronNet(NC, r(C, H)).diem(P3).xong()

  HINH_A1['a1-c4'] = tg(khung({ A, B, C, D, E, F, H }))
    .doan(A, D).doan(B, E).doan(C, F).vuong(D, A, B).vuong(E, B, A).vuong(F, C, A)
    .do(A, E).do(A, F).do(A, H).diem(P3).xong()

  HINH_A1['a1-c5'] = tg(khung({ A, B, C, D, E, F, H }))
    .do(A, D).do(B, E).do(C, F).vuong(D, A, B).vuong(E, B, A).vuong(F, C, A)
    .diem(P3).xong()

  HINH_A1['a1-c6'] = tg(khung({ A, B, C, D, E, F, H }))
    .vung([D, B, H], LAM).vung([D, A, C], HONG, 0.7).doan(B, E).doan(C, F).doan(A, D).vuong(D, A, B).vuong(E, B, A).vuong(F, C, A)
    .do(D, B).do(D, C).do(D, A).goc(B, D, H, 1, DO, 20).goc(A, D, C, 1, DO, 20)
    .diem(P3).xong()

  HINH_A1['a1-c7'] = tg(khung({ A, B, C, D, E, F, H }))
    .vung([A, E, F], LAM, 0.7).nhat(A, D).doan(B, E).doan(C, F).vuong(E, B, A).vuong(F, C, A).do(E, F).do(B, C)
    .goc(E, A, F, 1, DO, 16).goc(B, A, C, 1, DO, 16).goc(E, H, F, 2, DO, 14).goc(C, H, B, 2, DO, 14)
    .diem(P3).xong()

  HINH_A1['a1-c8'] = tg(khung({ A, B, C, D, E, F, H }))
    .doan(A, D).doan(B, E).doan(C, F).net(D, E).net(E, F).net(F, D)
    .goc(D, F, H, 1, DO, 14).goc(D, H, E, 1, DO, 14).goc(E, D, H, 2, DO, 14).goc(E, H, F, 2, DO, 14).goc(F, E, H, 3, DO, 14).goc(F, H, D, 3, DO, 14)
    .diem('A:90 B:200 C:-20 D:-90 E:30 F:150 H!:60').xong()

  HINH_A1['a1-c9'] = (() => {
    const T0 = cat(O, A, E, F)
    return tg(khung({ A, B, C, D, E, F, O, K }, true))
      .nhat(A, D).doan(B, E).doan(C, F).net(O, K).net(K, C).vuong(C, A, K, DO).do(O, A).do(E, F).vuong(T0, A, E, DO)
      .goc(E, A, F, 1, XANH, 14).goc(B, A, C, 1, XANH, 18).goc(K, A, C, 1, XANH, 18)
      .diem('A:90 B:200 C:-20 D:-100 E:30 F:150 O:-30 K:-80').xong()
  })()

  HINH_A1['a1-c10'] = (() => {
    const T1 = cat(O, A, P, Q)
    return tg(khung({ A, B, C, E, F, O, P, Q }, true))
      .nhat(A, D).doan(B, P).doan(C, Q).doan(E, F).do(O, A).do(E, F).do(P, Q).vuong(T1, A, P, DO)
      .goc(P, Q, E, 1, DO, 14).goc(E, F, B, 1, DO, 14)
      .diem('A:90 B:200 C:-20 E:30 F:150 O:-30 P:40 Q:140').xong()
  })()

  HINH_A1['a1-c11'] = tg(khung({ A, B, C, E, F, M }))
    .nhat(A, D).doan(B, E).doan(C, F).doan(E, F).vuong(E, B, C).vuong(F, B, C)
    .do(M, E).do(M, F).gach(M, E, 2, DO).gach(M, F, 2, DO).goc(E, F, M, 1, DO, 14).goc(A, B, C, 1, DO, 14)
    .diem('A:90 B:200 C:-20 E:30 F:150 M:-90').xong()

  HINH_A1['a1-c12'] = tg(khung({ A, B, C, E, F, H, M, J }, false, vien(J, r(A, H))))
    .nhat(A, D).doan(B, E).doan(C, F).tron(J, r(A, H)).net(J, E).net(J, F).do(M, E).do(M, F).vuong(E, J, M, DO).vuong(F, J, M, DO)
    .diem('A:90 B:200 C:-20 E:30 F:150 H:-100 M:-90 J:60').xong()

  HINH_A1['a1-c13'] = tg(khung({ A, B, C, D, H, M, O }, true))
    .doan(A, D).nhat(B, E).nhat(C, F).vuong(D, A, B).net(O, M).gach(M, B, 1).gach(M, C, 1).do(A, H)
    .diem('A:90 B:200 C:-20 D:-100 H:-30 M:-80 O:150').xong()

  HINH_A1['a1-c14'] = (() => {
    const { A, B, C, D, E, H } = t110
    return ve({ A, B, C, D, E, H }, { them: vien(O, 1) }).tron(O, 1, { mau: NHAT, day: 1.1 }).daGiac([A, B, C])
      .vung([A, E, H], HONG, 0.8).doan(A, D).doan(B, E).vuong(E, A, B).do(A, H).do(E, H).do(A, E).gach(A, E, 2, DO).gach(E, H, 2, DO).goc(A, E, H, 1, DO, 17)
      .diem('A:90 B:200 C:-20 D:-90 E:30 H:-60').xong()
  })()

  HINH_A1['a1-c15'] = (() => {
    const { A, B, C, D, H } = t80
    return ve({ A, B, C, D, H }, { them: vien(O, 1) }).tron(O, 1, { mau: NHAT, day: 1.1 }).daGiac([A, B, C])
      .nhat(B, chan(B, A, C)).nhat(C, chan(C, A, B)).vuong(D, A, B).do(D, A).gach(D, B, 1).gach(D, C, 1)
      .diem('A:90 B:200 C:-20 D:-90 H:-30').xong()
  })()

  HINH_A1['a1-c16'] = tg(khung({ A, B, C, F, H, O, U, V, I, J }, true, vien(J, r(A, H))))
    .nhat(A, D).doan(B, E).doan(C, F).doan(U, V).doan(A, H).net(A, I).tronNet(J, r(A, H)).do(I, J).do(A, O)
    .do(A, U).do(A, V).gach(A, U, 2, DO).gach(A, V, 2, DO)
    .diem('A:90 B:200 C:-20 F:150 H:-90 O:-30 U:170 V:20 I:50 J:100').xong()

  HINH_A1['a1-c18'] = tg(khung({ A, B, C, D, E, F, H, J, M }, false, vien(N9, 0.5)))
    .doan(A, D).nhat(B, E).nhat(C, F).tronNet(N9, 0.5).net(J, M).net(J, E).net(J, F).net(M, E).net(M, F)
    .vuong(E, J, M, DO).vuong(F, J, M, DO).vuong(D, J, M)
    .diem('A:90 B:200 C:-20 D:-100 E:30 F:150 H:180 J:70 M!:-60').xong()

  HINH_A1['a1-c19'] = tg(khung({ A, B, C, D, E, F, H }))
    .vung([H, B, C], HONG, 0.8).do(A, D).do(B, E).do(C, F).vuong(D, A, B).vuong(E, B, A).vuong(F, C, A).diem(P3).xong()

  HINH_A1['a1-c20'] = tg(khung({ A, B, C, E, F, H, P, Q }, true, vien(J, r(A, H))))
    .nhat(A, D).doan(B, P).doan(C, Q).doan(A, H).net(A, P).net(A, Q).net(E, F).tronNet(J, r(A, H)).do(P, Q).do(A, H)
    .gach(H, E, 1, DO).gach(E, P, 1, DO).gach(H, F, 2, DO).gach(F, Q, 2, DO)
    .diem('A:90 B:200 C:-20 E:30 F:150 H:-90 P:40 Q:140').xong()

  HINH_A1['a1-c21'] = tg(khung({ A, B, C, E, H, J, G }, false, vien(giua(B, G), r(B, G))))
    .nhat(A, D).doan(B, E).nhat(C, F).doan(A, H).doan(B, J).doan(J, G).vuong(J, B, G).vuong(E, B, C).tronNet(giua(B, G), r(B, G))
    .goc(G, J, B, 1, DO, 15).goc(C, A, B, 1, DO, 15)
    .diem('A:90 B:200 C:-20 E:30 H:-100 J:100 G:-30').xong()

  HINH_A1['a1-c22'] = tg(khung({ A, B, C, H, J, G, L, O }, true))
    .doan(A, D).nhat(B, E).nhat(C, F).doan(B, L).doan(B, J).doan(J, G).vuong(J, B, G).vuong(A, B, L).net(A, L).net(C, L)
    .do(G, L).do(G, C).gach(G, L, 2, DO).gach(G, C, 2, DO)
    .diem('A:90 B:200 C:-20 H:-60 J:110 G:-100 L:-30 O:100').xong()

  HINH_A1['a1-c23'] = (() => {
    return tg(khung({ A, B, C, E, F, J, M, N, O, S, K: K1, T }, true))
      .nhat(A, D).nhat(B, E).nhat(C, F).doan(S, B).doan(S, C).doan(S, O).net(O, B).net(O, A).vuong(B, O, S).doan(E, F).doan(J, M).net(K1, T).net(B, K1).net(C, T).do(A, S).vuong(M, C, S)
      .diem('A:90 B:200 C:-20 E:30 F:150 J:100 M:-90 N!:60 O:-30 S:0 K:180 T:-90').xong()
  })()

  HINH_A1['a1-c24'] = tg(khung({ A, B, C, E, F, O, S, T }))
    .nhat(A, D).nhat(B, E).nhat(C, F).doan(E, F).doan(S, B).doan(S, C).net(O, A).net(O, C).vuong(C, O, S, DO).doan(C, T).do(S, T).do(S, C).gach(S, T, 2, DO).gach(S, C, 2, DO)
    .goc(T, S, C, 1, DO, 16).goc(C, S, T, 1, DO, 16)
    .diem('A:90 B:200 C:-20 E:30 F:150 O:-90 S:0 T:-90').xong()
}

// ════════════════ Hình — A2 ════════════════
{
  const { A, B, C, D, E, F, H, M, K, Pp, Ii, Nn } = a2
  const tg = (b) => b.daGiac([A, B, C])
  const AA = { A, B, C, D, K, O }

  HINH_A2['a2-c1'] = tg(khung(AA, true))
    .vung([A, D, B], LAM, 0.8).vung([A, C, K], HONG, 0.8).doan(A, K).doan(A, D).net(C, K).vuong(D, A, B).vuong(C, A, K)
    .goc(B, A, C, 1, DO, 14).goc(K, A, C, 1, DO, 14).do(A, D)
    .diem('A:90 B:200 C:-20 D:-90 K:-90 O:0').xong()

  HINH_A2['a2-c2'] = tg(khung(AA, true))
    .doan(A, K).doan(A, D).net(O, B).goc(A, B, D, 1, DO, 16).goc(A, O, C, 1, DO, 16).goc(B, A, O, 2, DO, 14).goc(A, D, C, 2, DO, 24)
    .diem('A:90 B:200 C:-20 D:-90 K:-90 O:0').xong()

  HINH_A2['a2-c3'] = tg(khung({ A, B, C, E, H, K, O }, true))
    .vung([A, E, H], LAM, 0.8).vung([A, B, K], HONG, 0.8).doan(A, K).doan(A, D).doan(B, E).net(B, K).vuong(E, A, B).vuong(B, A, K)
    .do(A, E).do(A, K).do(A, B).do(A, H)
    .diem('A:90 B:200 C:-20 E:30 H:60 K:-90 O:-30').xong()

  HINH_A2['a2-c4'] = tg(khung({ A, B, C, H, K, M, O }, true))
    .doan(A, K).doan(A, D).doan(B, E).doan(C, F).net(B, K).net(C, K).do(H, K).do(A, H).do(O, M).gach(M, B, 1).gach(M, C, 1)
    .diem('A:90 B:200 C:-20 H:60 K:-90 M:-60 O:-30').xong()

  HINH_A2['a2-c5'] = tg(khung({ A, B, C, E, F, H, I: Ii, K, P: Pp }, true))
    .vung([A, Pp, E], LAM, 0.8).vung([A, Ii, B], HONG, 0.7).doan(A, K).doan(A, D).doan(B, E).doan(C, F).doan(E, F).do(H, K).do(Pp, Ii)
    .diem('A:90 B:200 C:-20 E:30 F:150 H:-60 I:-100 K:-90 P:150').xong()

  HINH_A2['a2-c6'] = tg(khung({ A, B, C, E, F, M, N: Nn, O }, true))
    .vung([A, E, F], LAM, 0.7).nhat(A, D).nhat(B, E).nhat(C, F).doan(E, F).do(A, M).do(A, Nn).do(O, M).do(O, A)
    .gach(E, Nn, 1).gach(F, Nn, 1).gach(B, M, 1).gach(C, M, 1)
    .diem('A:90 B:200 C:-20 E:30 F:150 M:-90 N:60 O:-30').xong()
}

// ════════════════ Hình — A3 ════════════════
{
  const { A, B, C, D, E, M, K, F, G, Nn, Ii } = a3
  const tg = (b) => b.daGiac([A, B, C])
  const r = (p, q) => dai(p, q) / 2
  const NBO = giua(B, O), X = giua(F, G)

  HINH_A3['a3-c1'] = tg(khung({ A, B, C, D, E, F, K, O }, false, vien(Nn, r(A, B))))
    .doan(A, K).doan(A, D).doan(B, E).doan(B, F).vuong(D, A, B).vuong(E, B, A).vuong(F, A, B).tronNet(Nn, r(A, B))
    .diem('A:90 B:200 C:-20 D:-90 E:30 F:150 K:-90 O:-30').xong()

  HINH_A3['a3-c2'] = tg(khung({ A, B, C, D, K, O }, true))
    .vung([A, D, B], LAM, 0.8).vung([A, C, K], HONG, 0.8).doan(A, K).doan(A, D).net(C, K).vuong(D, A, B).vuong(C, A, K)
    .goc(B, A, C, 1, DO, 14).goc(K, A, C, 1, DO, 14).do(A, D).do(A, K)
    .diem('A:90 B:200 C:-20 D:-90 K:-90 O:0').xong()

  HINH_A3['a3-c3'] = tg(khung({ A, B, C, D, E, F, K, O }, true))
    .doan(A, K).doan(A, D).doan(B, E).doan(B, F).net(C, K).do(D, F).do(C, K).vuong(C, A, K)
    .goc(F, D, K, 1, DO, 14).goc(K, A, C, 1, DO, 14)
    .diem('A:90 B:200 C:-20 D:-90 E:30 F:150 K:-90 O:-30').xong()

  HINH_A3['a3-c4'] = tg(khung({ A, B, C, D, F, K, M, O, N: Nn, I: Ii }, true, vien(NBO, r(B, O))))
    .doan(A, K).doan(A, D).doan(B, F).net(O, B).net(Nn, M).net(D, F).tronNet(NBO, r(B, O)).do(M, D).do(M, F).gach(M, D, 2, DO).gach(M, F, 2, DO)
    .vuong(F, B, O).vuong(M, B, O).vuong(Ii, F, M)
    .diem('A:90 B:200 C:-20 D:-90 F:150 K:-90 M:-60 O:-30 N:160 I:60').xong()

  HINH_A3['a3-c5'] = tg(khung({ A, B, C, D, E, F, K, M, O }, true, [...vien(Nn, r(A, B)), ...vien(NBO, r(B, O))]))
    .doan(A, K).doan(A, D).doan(B, E).doan(B, F).net(O, B).net(O, M).tronNet(Nn, r(A, B)).tronNet(NBO, r(B, O)).do(E, M)
    .goc(O, B, M, 1, DO, 14).goc(A, B, C, 1, DO, 14)
    .diem('A:90 B:200 C:-20 D:-90 E:30 F!:150 K:-90 M:-60 O:-30').xong()

  HINH_A3['a3-c6'] = tg(khung({ A, B, C, D, F, G, K, M, X }, true, vien(M, dai(M, D))))
    .doan(A, K).doan(A, D).doan(B, F).doan(C, G).tronNet(M, dai(M, D)).net(M, X).vuong(X, M, A)
    .diem('A:90 B:200 C:-20 D:-90 F:150 G:30 K:-90 M!:-60 X:0').xong()

  HINH_A3['a3-c7'] = tg(khung({ A, B, C, D, E, F, K, M, N: Nn, I: Ii }, true))
    .vung([A, B, F], LAM, 0.8).vung([F, M, Ii], HONG, 0.8).doan(A, K).doan(A, D).doan(B, E).doan(B, F).doan(E, M).doan(Nn, M).doan(D, F)
    .vuong(F, A, B).vuong(Ii, F, M).do(A, B).do(A, F).do(F, Ii).do(F, M)
    .diem('A:90 B:200 C:-20 D:-90 E:30 F:150 K:-90 M:-60 N:160 I:60').xong()
}
