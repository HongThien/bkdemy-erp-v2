// Hình vẽ bằng code cho SỔ TAY HÌNH HỌC KÌ 2 — TOÁN 9 · nhóm a2: Bài toán A4, A5, A6 (Mô hình A — tam giác nhọn nội tiếp có các đường cao).
// Mỗi ##VD một hình riêng, id = <mã bài toán chữ thường>-c<số thứ tự ##VD trong bài toán>. Mọi điểm tính từ giả thiết; mỗi bài toán có khối kiem(…) thử bằng số mọi điều phải chứng minh.
// Điều phải chứng minh tô ĐỎ · đường kẻ thêm nét đứt đỏ · phần đề không dùng tới nét nhạt. Bộ vẽ: scripts/so-tay/ve-hinh.mjs.
import { XANH, DO, NHAT, giua, doiXung, chan, cat, vuongGoc, thangHang, kiem, ve, vien } from '../../../../scripts/so-tay/ve-hinh.mjs'

const dai = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1])
const bang = (x, y) => Math.abs(x - y) < 1e-8 * Math.max(1, Math.abs(x), Math.abs(y))
const songSong = (a, b, c, d) => bang((b[0] - a[0]) * (d[1] - c[1]), (b[1] - a[1]) * (d[0] - c[0]))
const goc = (p, q, r) => { const u = [p[0] - q[0], p[1] - q[1]], v = [r[0] - q[0], r[1] - q[1]]; return Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) }
// Tâm đường tròn đi qua ba điểm.
const tam3 = (a, b, c) => {
  const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]))
  const sa = a[0] ** 2 + a[1] ** 2, sb = b[0] ** 2 + b[1] ** 2, sc = c[0] ** 2 + c[1] ** 2
  return [(sa * (b[1] - c[1]) + sb * (c[1] - a[1]) + sc * (a[1] - b[1])) / d, (sa * (c[0] - b[0]) + sb * (a[0] - c[0]) + sc * (b[0] - a[0])) / d]
}
// Giao điểm thứ hai của đường thẳng đi qua X (X thuộc đường tròn tâm O) theo hướng X→Y với đường tròn.
const giaoThu2 = (o, x, y) => {
  const u = [y[0] - x[0], y[1] - x[1]], t = -2 * ((x[0] - o[0]) * u[0] + (x[1] - o[1]) * u[1]) / (u[0] ** 2 + u[1] ** 2)
  return [x[0] + t * u[0], x[1] + t * u[1]]
}
const trenTron = (o, r, p) => bang(dai(o, p), r)
const cungTron = (a, b, c, d) => { const o = tam3(a, b, c); return bang(dai(o, a), dai(o, d)) }
const songSongQua = (p, a, b) => [p[0] + b[0] - a[0], p[1] + b[1] - a[1]]   // điểm thứ hai trên đường thẳng qua p song song ab

const HINH_A2 = {}

// Tam giác dùng chung: AB < AC, nhọn. O tâm, M trung điểm BC; D, E, F chân đường cao; H trực tâm.
const tamGiac = (A = [1.5, 3.5], B = [0, 0], C = [6, 0]) => {
  const O = tam3(A, B, C), R = dai(O, A), D = chan(A, B, C), E = chan(B, A, C), F = chan(C, A, B), H = cat(A, D, B, E), M = giua(B, C)
  kiem(dai(A, B) < dai(A, C), 'AB < AC')
  kiem(goc(B, A, C) < Math.PI / 2 && goc(A, B, C) < Math.PI / 2 && goc(A, C, B) < Math.PI / 2, 'tam giác nhọn')
  kiem(vuongGoc(A, D, B) && vuongGoc(A, E, B) && vuongGoc(A, F, C) && thangHang(C, H, F), 'đường cao')
  return { A, B, C, O, R, D, E, F, H, M }
}

// ───────── Bài toán A4 — EF cắt BC tại T; M trung điểm BC; AT cắt (O) tại N ─────────
{
  const { A, B, C, O, R, D, E, F, H, M } = tamGiac()
  const T = cat(E, F, B, C), N = giaoThu2(O, A, T), I = giua(A, H), K = doiXung(A, O)
  const r = dai(M, B)
  // câu 1–3
  kiem(bang(dai(T, B) * dai(T, C), dai(T, E) * dai(T, F)), 'a4 TB·TC = TE·TF')
  kiem(trenTron(O, R, N), 'a4 N thuộc (O)')
  kiem(bang(dai(T, E) * dai(T, F), dai(T, A) * dai(T, N)), 'a4 TE·TF = TA·TN')
  kiem(bang(dai(T, N) / dai(T, E), dai(T, F) / dai(T, A)), 'a4 △TNF ∽ △TEA')
  kiem(bang(dai(I, N), dai(A, H) / 2) && bang(dai(I, E), dai(I, F)) && bang(dai(I, F), dai(A, H) / 2), 'a4 A, N, F, H, E cùng thuộc đường tròn đường kính AH')
  // câu 4
  kiem(vuongGoc(A, N, H) && vuongGoc(A, N, K) && thangHang(N, H, M) && bang(dai(H, M), dai(M, K)), 'a4 N, H, M thẳng hàng')
  // câu 5, 6
  kiem(bang(goc(D, F, B), goc(B, F, T)) && bang(goc(D, F, B), goc(A, C, B)), 'a4 FB phân giác góc DFT')
  kiem(bang(dai(T, D) * dai(T, M), dai(T, E) * dai(T, F)) && cungTron(D, M, E, F), 'a4 TD·TM = TE·TF')
  // câu 7, 8
  const du = songSongQua(D, E, F), P = cat(D, du, A, B), Q = cat(D, du, A, C)
  kiem(bang(dai(D, F), dai(D, P)) && bang(dai(D, E), dai(D, Q)), 'a4 DF = DP, DE = DQ')
  kiem(bang(dai(D, F) * dai(D, E), dai(D, T) * dai(D, M)) && cungTron(T, P, Q, M), 'a4 đường tròn (TPQ) qua M')
  // câu 9
  const Z = tam3(T, D, F), L = doiXung(F, Z)
  kiem(bang(goc(M, F, D), goc(F, T, D)) && bang(goc(F, L, D), goc(F, T, D)) && bang(goc(F, D, L), Math.PI / 2) && bang(goc(M, F, D) + goc(D, F, L), Math.PI / 2), 'a4 c9 ∠MFD = ∠FTD = ∠FLD, MF ⊥ FL')
  kiem(bang(dai(M, F) ** 2, dai(M, D) * dai(M, T)) && vuongGoc(Z, F, M), 'a4 MF tiếp tuyến (TDF)')
  // câu 10
  const G = [2 * O[0] - A[0], A[1]], U = giaoThu2(O, G, D), V = giaoThu2(O, U, T)
  kiem(songSong(A, G, B, C) && trenTron(O, R, G) && trenTron(O, R, U) && trenTron(O, R, V), 'a4 G, U, V thuộc (O)')
  kiem(thangHang(A, M, V) && thangHang(T, U, V) && cungTron(D, M, V, U), 'a4 A, M, V thẳng hàng')
  kiem(dai(T, U) < dai(T, V) && bang(goc(T, U, B), goc(T, C, V)) && bang(dai(T, U) * dai(T, V), dai(T, D) * dai(T, M)) && bang(goc(T, D, U), goc(T, V, M)), 'a4 c10 △TUB ∽ △TCV, △TUD ∽ △TMV')
  kiem(bang(goc(T, F, B), goc(T, C, E)) && bang(goc(T, N, B), goc(T, C, A)) && bang(goc(T, N, F), goc(T, E, A)) && bang(goc(D, T, P), goc(D, Q, M)) && dai(D, P) < dai(P, Q) && dai(D, Q) < dai(P, Q), 'a4 c1–3, c8 các cặp góc')
  kiem(bang(goc(M, V, U), goc(G, D, M)) && bang(goc(A, G, D), goc(G, D, M)) && bang(goc(A, V, U), goc(A, G, U)) && bang(goc(D, P, F), goc(A, F, E)) && bang(goc(D, Q, E), goc(A, E, F)), 'a4 các góc dùng ở câu 7, 8, 10')

  const co = (P2, o = {}) => ve(P2, { them: vien(O, R), ...o })
  const nenA = (b) => b.daGiac([A, B, C])
  const caoBE = (b) => b.doan(B, E).doan(C, F).doan(A, D)

  HINH_A2['a4-c1'] = co({ A, B, C, E, F, T, M })
    .tron(O, R, { mau: NHAT, day: 1.1 }).tronNet(M, r).daGiac([A, B, C]).doan(B, E).doan(C, F).doan(T, F).doan(T, B).doan(F, E)
    .vuong(E, B, C).vuong(F, C, B).do(T, C).do(T, E).goc(F, T, B, 1, XANH, 17).goc(C, B, E, 1, XANH, 20)
    .diem('A:90 B:-100 C:-20 E:30 F:150 T:-120 M:-60').xong()

  HINH_A2['a4-c2'] = co({ A, B, C, E, F, T, N })
    .tron(O, R).tronNet(M, r).nhat(B, E).nhat(C, F).daGiac([A, B, C]).doan(T, F).doan(T, B).doan(F, E).doan(A, T).net(N, B)
    .do(T, N).do(T, E).goc(N, T, B, 1, XANH, 15).goc(C, B, A, 1, XANH, 20)
    .diem('A:90 B:-100 C:-20 E:30 F:150 T:-120 N:150').xong()

  HINH_A2['a4-c3'] = co({ A, B, C, E, F, H, T, N, I })
    .tron(O, R, { mau: NHAT, day: 1.1 }).tronNet(I, dai(A, H) / 2).daGiac([A, B, C]).doan(B, E).doan(C, F).doan(A, T).doan(T, F).doan(F, E).doan(T, B)
    .do(A, N).do(N, F).do(F, H).do(H, E).do(E, A)
    .diem('A:90 B:-100 C:-20 E:30 F:150 H:-60 T:-120 N:150 I:40').xong()

  HINH_A2['a4-c4'] = co({ A, B, C, H, N, M, K })
    .tron(O, R).tronNet(I, dai(A, H) / 2).nhat(B, E).nhat(C, F).daGiac([A, B, C]).doan(A, N).doan(A, K).do(N, M).net(M, K).net(N, K).vuong(N, A, K).vuong(N, A, H)
    .diem('A:90 B:-100 C:-20 H:60 N:150 M:-80 K:-60').xong()

  HINH_A2['a4-c5'] = co({ A, B, C, D, E, F, T })
    .tron(O, R, { mau: NHAT, day: 1.1 }).nhat(F, E).daGiac([A, B, C]).doan(T, F).doan(F, E).doan(T, B).doan(A, D).doan(C, F)
    .net(F, D).vuong(D, A, C).do(F, B).goc(T, F, B, 1, DO, 17).goc(B, F, D, 1, DO, 22)
    .diem('A:90 B:-100 C:-20 D:-70 E:30 F:150 T:-120').xong()

  HINH_A2['a4-c6'] = co({ B, C, A, D, E, F, T, M })
    .tron(O, R, { mau: NHAT, day: 1.1 }).tronNet(M, r).daGiac([A, B, C]).doan(T, F).doan(F, E).doan(T, B).doan(A, D).net(F, D).net(E, M).net(F, M)
    .do(T, D).do(T, E).do(T, M)
    .diem('A:90 B:-100 C:-20 D:-110 E:30 F:150 T:-120 M:-60').xong()

  HINH_A2['a4-c7'] = co({ A, B, C, D, E, F, T, P, Q })
    .tron(O, R, { mau: NHAT, day: 1.1 }).daGiac([A, B, C]).doan(T, F).doan(F, E).doan(T, B).doan(A, D).doan(P, Q).doan(P, B).doan(C, F)
    .do(D, F).do(D, P).vuong(D, A, C)
    .diem('A:90 B:-100 C:-20 D:-90 E:30 F:150 T:-120 P:-150 Q:20').xong()

  HINH_A2['a4-c8'] = co({ A, B, C, D, E, F, T, P, Q, M })
    .tron(O, R, { mau: NHAT, day: 1.1 }).tronNet(tam3(T, P, M), dai(tam3(T, P, M), T)).daGiac([A, B, C]).doan(T, F).doan(F, E).doan(T, B).doan(A, D).doan(P, Q).doan(P, B)
    .do(T, P).do(T, Q).do(M, Q).do(M, P)
    .diem('A:90 B:-100 C:-20 D:-90 E:30 F:150 T:-120 P:-150 Q:20 M:-60').xong()

  HINH_A2['a4-c9'] = co({ A, B, C, D, E, F, T, M, L })
    .tron(O, R, { mau: NHAT, day: 1.1 }).tronNet(M, r).tronNet(Z, dai(Z, T)).daGiac([A, B, C]).doan(T, F).doan(F, E).doan(T, B).doan(A, D)
    .net(F, D).net(F, L).net(L, D).do(M, F).vuong(F, M, L, DO, 7).vuong(D, F, L, DO, 7).goc(T, F, D, 1, XANH, 22).goc(L, F, D, 1, XANH, 20).goc(F, M, D, 1, XANH, 22)
    .diem('A:90 B:-100 C:-20 D:-60 E:30 F:150 T:-120 M:-60 L:-120').xong()

  HINH_A2['a4-c10'] = co({ A, B, C, D, M, T, G, U, V })
    .tron(O, R).daGiac([A, B, C]).doan(A, D).doan(A, G).doan(G, U).doan(T, B).doan(T, V).net(D, M).net(U, B).net(C, V)
    .do(A, V).do(M, V)
    .diem('A:90 B:-100 C:-20 D:-110 M:-70 T:-120 G:60 U:-110 V:-60').xong()
}

// ───────── Bài toán A5 — đường tròn (M) đường kính BC cắt AB, AC tại F, E; BE ∩ CF = H; AH ∩ BC = D; I trung điểm AH ─────────
{
  const dung5 = (A, B = [0, 0], C = [6, 0]) => {
    const M = giua(B, C), r = dai(M, B)
    const F = chan(C, A, B), E = chan(B, A, C), H = cat(B, E, C, F), D = chan(A, B, C), I = giua(A, H)
    kiem(dai(A, B) < dai(A, C), 'a5 AB < AC')
    kiem(trenTron(M, r, F) && trenTron(M, r, E) && vuongGoc(B, F, C) && vuongGoc(B, E, C), 'a5 F, E thuộc (M)')
    kiem(thangHang(A, H, D) && vuongGoc(A, D, B), 'a5 AH ⊥ BC')
    return { A, B, C, M, r, F, E, H, D, I }
  }
  const { A, B, C, M, r, F, E, H, D, I } = dung5([1.5, 3.5])
  kiem(bang(dai(I, A), dai(I, F)) && bang(dai(I, F), dai(I, H)) && bang(dai(I, H), dai(I, E)), 'a5 AFHE nội tiếp (I)')
  kiem(bang(dai(A, B) * dai(A, F), dai(A, C) * dai(A, E)), 'a5 AB·AF = AC·AE')
  kiem(bang(dai(B, F) * dai(B, A), dai(B, D) * dai(B, C)), 'a5 BF·BA = BD·BC')
  kiem(bang(dai(B, F) * dai(B, A) + dai(C, E) * dai(C, A), dai(B, C) ** 2), 'a5 BF·BA + CE·CA = BC²')
  kiem(bang(dai(B, H) / dai(A, C), dai(H, D) / dai(C, D)) && bang(dai(H, D) / dai(C, D), dai(B, D) / dai(A, D)) && vuongGoc(B, D, H), 'a5 △BHD ∽ △ACD')
  const X = giaoThu2(M, E, D)
  kiem(trenTron(M, r, X) && bang(dai(B, X), dai(B, F)), 'a5 BX = BF')
  kiem(vuongGoc(I, E, M) && vuongGoc(I, F, M), 'a5 IE, IF tiếp tuyến (M)')
  // tiếp tuyến từ A tới (M): tiếp điểm P, Q = giao của (M) với đường tròn đường kính AM
  const nuaAM = giua(A, M), rr = dai(A, M) / 2, dd = dai(M, nuaAM), aa = (r * r - rr * rr + dd * dd) / (2 * dd), hh = Math.sqrt(r * r - aa * aa)
  const ux = (nuaAM[0] - M[0]) / dd, uy = (nuaAM[1] - M[1]) / dd, px = M[0] + aa * ux, py = M[1] + aa * uy
  const P = [px - hh * uy, py + hh * ux], Q = [px + hh * uy, py - hh * ux]
  kiem(vuongGoc(A, P, M) && vuongGoc(A, Q, M) && thangHang(P, H, Q), 'a5 P, H, Q thẳng hàng')
  const Jp = cat(P, Q, A, M)
  kiem([P, Q].every((p) => bang(goc(A, p, F), goc(p, B, F)) && bang(goc(A, p, F) + goc(F, p, M), Math.PI / 2) && bang(2 * goc(p, B, F), goc(p, M, F)) && bang(dai(A, p) ** 2, dai(A, F) * dai(A, B))), 'a5 c10 ∠APF = ∠PBF = ½∠PMF, AP² = AF·AB')
  kiem(vuongGoc(A, Jp, H) && bang(dai(A, Jp) * dai(A, M), dai(A, H) * dai(A, D)), 'a5 AJ·AM = AH·AD')
  const Fq = [F[0], -F[1]]
  kiem(trenTron(M, r, Fq) && thangHang(Fq, D, E) && bang(dai(D, F), dai(D, Fq)), 'a5 F\', D, E thẳng hàng')
  kiem(dai(D, E) + dai(D, F) <= dai(B, C) + 1e-9, 'a5 DE + DF ≤ BC')
  // hình riêng cho câu "AH = BC": tam giác có góc A = 45°
  const R45 = 6 / (2 * Math.sin(Math.PI / 4)), O45 = [3, Math.sqrt(R45 * R45 - 9)], th = (100 * Math.PI) / 180
  const A45 = [O45[0] + R45 * Math.cos(th), O45[1] + R45 * Math.sin(th)]
  const t45 = dung5(A45)
  kiem(bang(dai(t45.A, t45.H), dai(t45.B, t45.C)) && bang(goc(t45.B, t45.A, t45.C), Math.PI / 4), 'a5 AH = BC ⇒ góc A = 45°')

  const co = (P2, o = {}) => ve(P2, { them: vien(M, r), ...o })
  const tamA = (b) => b.tron(M, r).daGiac([A, B, C])

  HINH_A2['a5-c1'] = co({ A, B, C, F, E, H, I })
    .tron(M, r).daGiac([A, B, C]).doan(B, E).doan(C, F).vuong(E, B, C, XANH, 6).vuong(F, B, C, XANH, 6).vuong(F, H, A).vuong(E, H, A)
    .do(A, F).do(F, H).do(H, E).do(E, A).net(I, F).net(I, E)
    .diem('A:90 B:-100 C:-20 F:150 E:30 H:-60 I:120').xong()

  HINH_A2['a5-c2'] = co({ A, B, C, F, E, H, D })
    .tron(M, r, { mau: NHAT, day: 1.1 }).daGiac([A, B, C]).doan(B, E).doan(C, F).do(A, D).vuong(D, A, B, DO, 8)
    .diem('A:90 B:-100 C:-20 F:150 E:30 H:-60 D:-90').xong()

  HINH_A2['a5-c3'] = co({ A, B, C, F, E })
    .tron(M, r).daGiac([A, B, C]).doan(B, E).doan(C, F).do(A, B).do(A, F).do(A, C).do(A, E)
    .diem('A:90 B:-100 C:-20 F:150 E:30').xong()

  HINH_A2['a5-c4'] = co({ A, B, C, F, E, H, D })
    .tron(M, r, { mau: NHAT, day: 1.1 }).daGiac([A, B, C]).doan(C, F).doan(A, D).vuong(F, C, A, XANH, 6).vuong(D, A, B, XANH, 7)
    .do(B, F).do(B, A).do(B, D).do(B, C)
    .diem('A:90 B:-100 C:-20 F:150 E:30 H:-60 D:-90').xong()

  HINH_A2['a5-c5'] = co({ A, B, C, F, E, H, D })
    .tron(M, r, { mau: NHAT, day: 1.1 }).daGiac([A, B, C]).doan(C, F).doan(B, E).doan(A, D)
    .do(B, F).do(C, E).do(B, C)
    .diem('A:90 B:-100 C:-20 F:150 E:30 H:-60 D:-90').xong()

  HINH_A2['a5-c6'] = co({ A, B, C, F, E, H, D })
    .tron(M, r, { mau: NHAT, day: 1.1 }).daGiac([A, B, C]).doan(C, F).doan(B, E).doan(A, D).vuong(D, A, B, XANH, 7)
    .vung([B, H, D], '#cfe3f7').vung([A, C, D], '#f9d5da')
    .do(B, H).do(H, D).do(A, C).do(C, D)
    .diem('A:90 B:-100 C:-20 F:150 E:30 H:-60 D:-90').xong()

  HINH_A2['a5-c7'] = co({ A, B, C, F, E, D, X })
    .tron(M, r).daGiac([A, B, C]).doan(B, E).doan(C, F).doan(A, D).doan(E, X).doan(B, X).do(B, X).do(B, F)
    .diem('A:90 B:-100 C:-20 F:150 E:30 D:-70 X:-90').xong()

  {
    const q = t45, co45 = (P2) => ve(P2, { them: vien(q.M, q.r) })
    HINH_A2['a5-c8'] = co45({ A: q.A, B: q.B, C: q.C, E: q.E, F: q.F, H: q.H, D: q.D })
      .tron(q.M, q.r, { mau: NHAT, day: 1.1 }).daGiac([q.A, q.B, q.C]).doan(q.B, q.E).doan(q.C, q.F).doan(q.A, q.D)
      .vuong(q.E, q.B, q.A, XANH, 6).do(q.A, q.H).do(q.B, q.C)
      .diem('A:90 B:-100 C:-20 F:150 E:30 H:-60 D:-90').xong()
  }

  HINH_A2['a5-c9'] = co({ A, B, C, F, E, H, M, I })
    .tron(M, r).daGiac([A, B, C]).doan(B, E).doan(C, F).doan(I, M).net(M, E).net(M, F).do(I, E).do(I, F).vuong(E, I, M, DO, 7).vuong(F, I, M, DO, 7)
    .diem('A:90 B:-100 C:-20 F:150 E:30 H:-60 M:-90 I:120').xong()

  HINH_A2['a5-c10'] = co({ A, B, C, F, E, H, D, M, P, Q, J: Jp }, { rong: 320, cao: 320 })
    .tron(M, r).daGiac([A, B, C]).doan(B, E).doan(C, F).doan(A, D).net(A, P).net(A, Q).net(M, P).net(M, Q).net(A, M).net(P, F).net(P, B).net(M, F).do(P, Q).vuong(P, A, M, DO, 6).vuong(Q, A, M, DO, 6)
    .diem('A:90 B:-100 C:-20 F:150 E:30 H:-120 D:-90 M:-90 P:180 Q:0 J:-20').xong()

  HINH_A2['a5-c11'] = co({ A, B, C, F, E, D, Fq }, { cao: 300 })
    .tron(M, r).daGiac([A, B, C]).doan(A, D).doan(F, E).net(D, Fq).net(F, Fq).net(Fq, B).net(Fq, C).do(D, E).do(D, F).vuong(D, A, C, XANH, 7)
    .diem('A:90 B:-100 C:-20 F:150 E:30 D:-90').ten(Fq, "F'", 250).xong()
}

// ───────── Bài toán A6 — AD cắt (O) tại G (điểm đối xứng của H qua BC); AO cắt BC tại S ─────────
{
  const { A, B, C, O, R, D, E, F, H, M } = tamGiac()
  const G = giaoThu2(O, A, D), S = cat(A, O, B, C), K = doiXung(A, O), L = chan(G, A, B), I = giua(A, B)
  kiem(trenTron(O, R, G) && bang(dai(D, H), dai(D, G)) && vuongGoc(B, D, G) && bang(goc(C, B, G), goc(C, B, H)), 'a6 D trung điểm HG')
  kiem(songSong(G, K, B, C) && vuongGoc(A, G, K), 'a6 GK ∥ BC')
  kiem(vuongGoc(A, L, G) && vuongGoc(G, D, B) && cungTron(G, D, B, L), 'a6 G, D, B, L cùng thuộc một đường tròn')
  kiem(bang(goc(C, G, A), goc(L, G, A)), 'a6 GA phân giác CGL')
  kiem(bang(dai(A, B) * dai(A, C), dai(A, G) * dai(A, S)), 'a6 AB·AC = AG·AS')
  const huongSI = [I[0] - S[0], I[1] - S[1]], huongHL = [L[0] - H[0], L[1] - H[1]]
  kiem(Math.abs(huongSI[0] * huongHL[0] + huongSI[1] * huongHL[1]) < 1e-9, 'a6 SI ⊥ HL')
  const Zq = cat(H, L, B, C), Wq = cat(H, L, S, I), giuaDoan = (p, a, b) => thangHang(a, b, p) && (p[0] - a[0]) * (p[0] - b[0]) + (p[1] - a[1]) * (p[1] - b[1]) < 0
  kiem(bang(goc(L, G, D), goc(A, B, S)) && bang(goc(G, D, L), goc(B, S, A)) && bang(goc(G, B, L), goc(B, S, A)) && bang(dai(G, D) / dai(B, S), dai(G, L) / dai(B, A)) && giuaDoan(B, A, L), 'a6 △GDL ∽ △BSA')
  kiem(bang(goc(G, H, L), goc(B, S, I)) && bang(dai(G, H) / dai(B, S), dai(G, L) / dai(B, I)) && giuaDoan(Zq, B, D) && giuaDoan(Wq, S, I) && giuaDoan(Zq, H, L) && vuongGoc(Zq, Wq, S), 'a6 △GHL ∽ △BSI, ∠ZWS = 90°')

  const co = (P2, o = {}) => ve(P2, { them: vien(O, R), ...o })

  HINH_A2['a6-c1'] = co({ A, B, C, D, H, G })
    .tron(O, R).daGiac([A, B, C]).nhat(B, E).nhat(C, F).doan(A, G).doan(B, G).doan(B, H).goc(C, B, H, 1, XANH, 20).goc(C, B, G, 1, XANH, 20)
    .do(D, H).do(D, G).vuong(D, A, B, DO, 7)
    .diem('A:90 B:-100 C:-20 D:-60 H:60 G:-90').xong()

  HINH_A2['a6-c2'] = co({ A, B, C, G, K })
    .tron(O, R).daGiac([A, B, C]).doan(A, G).net(A, K).net(G, K).vuong(G, A, K).do(G, K).do(B, C)
    .diem('A:90 B:-100 C:-20 G:-90 K:-60').xong()

  HINH_A2['a6-c3'] = co({ A, B, C, D, G, L })
    .tron(O, R, { mau: NHAT, day: 1.1 }).daGiac([A, B, C]).doan(A, G).doan(A, L).doan(G, L).doan(G, B).tronNet(giua(G, B), dai(G, B) / 2)
    .vuong(D, A, B, XANH, 7).vuong(L, G, A, XANH, 7)
    .diem('A:90 B:-60 C:-20 D:120 G:-90 L:-150').xong()

  HINH_A2['a6-c4'] = co({ A, B, C, G, L })
    .tron(O, R).daGiac([A, B, C]).doan(A, G).doan(A, L).doan(G, L).doan(G, C).vuong(L, G, A, XANH, 7)
    .goc(L, G, A, 1, DO, 18).goc(A, G, C, 1, DO, 22).do(G, A)
    .diem('A:90 B:-60 C:-20 G:-90 L:-150').xong()

  HINH_A2['a6-c5'] = co({ A, B, C, G, S })
    .tron(O, R).daGiac([A, B, C]).doan(A, G).doan(A, S).doan(B, G)
    .vung([A, B, G], '#cfe3f7').vung([A, S, C], '#f9d5da')
    .do(A, B).do(A, C).do(A, G).do(A, S)
    .diem('A:90 B:-100 C:-20 G:-90 S:-60').xong()

  HINH_A2['a6-c6'] = (() => {
    const Zq = cat(H, L, B, C), Wq = cat(H, L, S, I)
    return co({ A, B, C, D, G, S, H, L, I, Z: Zq, W: Wq }, { cao: 320 })
      .vung([G, D, L], '#cfe3f7').vung([B, S, A], '#f9d5da', 0.45)
      .tron(O, R, { mau: NHAT, day: 1.1 }).daGiac([A, B, C]).doan(A, G).doan(A, S).doan(G, L).doan(A, L).net(D, L).net(G, B)
      .do(S, I).do(H, L).vuong(L, G, A, XANH, 6).vuong(Wq, S, H, DO, 6)
      .diem('A:90 B:-160 C:-20 D:30 G:-90 S:-60 H:30 L:-150 I:150 Z:-120 W:60').xong()
  })()
}

export { HINH_A2 }
