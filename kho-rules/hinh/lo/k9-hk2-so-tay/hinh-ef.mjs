// Hình vẽ bằng code cho SỔ TAY HÌNH HỌC KÌ 2 — TOÁN 9: Phần 6 (Mô hình E, bài toán E1–E3) và Phần 7 (Mô hình F, bài toán F1–F2).
// Mỗi CÂU một hình riêng (spec-so-tay-kien-thuc.md §4): hình = giả thiết đề + đúng ký hiệu câu đó dùng; điều phải chứng minh tô ĐỎ, đường kẻ thêm nét đứt đỏ.
// Mỗi bài toán có khối kiem(…) thử bằng số mọi điều phải chứng minh — sai là dừng.
import { XANH, DO, giua, chan, cat, vuongGoc, thangHang, kiem, ve, vien } from '../../../../scripts/so-tay/ve-hinh.mjs'

const NHAT = '#9db4cc', HONG = '#f9d5da', LAM = '#cfe3f7'
const dai = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1])
const bang = (x, y, e = 1e-7) => Math.abs(x - y) < e
const rad = (g) => g * Math.PI / 180
const pt = (g, o = [0, 0], r = 1) => [o[0] + r * Math.cos(rad(g)), o[1] + r * Math.sin(rad(g))]
const songSong = (a, b, c, d) => bang((b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]), 0)
const goc = (p, q, r) => { const u = [p[0] - q[0], p[1] - q[1]], v = [r[0] - q[0], r[1] - q[1]]; return Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) * 180 / Math.PI }
const tam3 = (a, b, c) => { const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1])); const f = (p) => p[0] * p[0] + p[1] * p[1]; return [(f(a) * (b[1] - c[1]) + f(b) * (c[1] - a[1]) + f(c) * (a[1] - b[1])) / d, (f(a) * (c[0] - b[0]) + f(b) * (a[0] - c[0]) + f(c) * (b[0] - a[0])) / d] }
const dongTron = (a, b, c, d) => { const o = tam3(a, b, c); return bang(dai(o, d), dai(o, a)) }
// Giao đường thẳng PQ với đường tròn (O, r): hai điểm theo thứ tự tham số tăng dần từ P tới Q.
const giaoDtTron = (P, Q, O, r) => {
  const dx = Q[0] - P[0], dy = Q[1] - P[1], a = dx * dx + dy * dy, b = 2 * (dx * (P[0] - O[0]) + dy * (P[1] - O[1])), c = (P[0] - O[0]) ** 2 + (P[1] - O[1]) ** 2 - r * r
  const s = Math.sqrt(b * b - 4 * a * c); return [(-b - s) / (2 * a), (-b + s) / (2 * a)].map((t) => [P[0] + dx * t, P[1] + dy * t])
}
// Giao điểm thứ hai của hai đường tròn có chung điểm Z (khác Z).
const giaoTronTron = (o1, r1, o2, r2, Z) => {
  const d = dai(o1, o2), a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, r1 * r1 - a * a))
  const m = [o1[0] + a * (o2[0] - o1[0]) / d, o1[1] + a * (o2[1] - o1[1]) / d]
  const c1 = [m[0] + h * (o2[1] - o1[1]) / d, m[1] - h * (o2[0] - o1[0]) / d], c2 = [m[0] - h * (o2[1] - o1[1]) / d, m[1] + h * (o2[0] - o1[0]) / d]
  return dai(c1, Z) > dai(c2, Z) ? c1 : c2
}
const tronNhat = (b, o, r) => b.tron(o, r, { mau: NHAT, day: 1.1 })

export const HINH_EF = {}

// ═════════ E1 — △ABC nhọn nội tiếp (O;R), đường cao AD, M, N là hình chiếu của D trên AB, AC ═════════
{
  const O = [0, 0], R = 1
  // Tam giác theo hai góc B, C (độ): cung AB = 2C, cung BC = 2A, cung CA = 2B; A ở 90°.
  const tg = (gB, gC) => { const gA = 180 - gB - gC; return [pt(90), pt(90 + 2 * gC), pt(90 + 2 * gC + 2 * gA)] }
  const [A, B, C] = tg(70, 50)
  const D = chan(A, B, C), M = chan(D, A, B), N = chan(D, A, C), F = chan(C, A, B), I = giua(D, F)
  const J = giua(A, D)
  const X = cat(D, [D[0] + (B[0] - A[0]), D[1] + (B[1] - A[1])], M, N)
  const [Q, K] = giaoDtTron(M, N, O, R)
  const khung = (P, extra = []) => ve(P, { them: [...vien(O, R), ...extra] })
  const nen = (P, tr = true) => { const b = khung(P); if (tr) b.tron(O, R, { mau: NHAT, day: 1.1 }); return b }

  // ── thử bằng số ──
  kiem(dongTron(A, M, D, N), 'E1 AMDN nội tiếp')
  kiem(bang(dai(A, M) * dai(A, B), dai(A, D) ** 2) && bang(dai(A, N) * dai(A, C), dai(A, D) ** 2), 'E1 AM·AB = AD² = AN·AC')
  kiem(dongTron(B, M, N, C), 'E1 BMNC nội tiếp')
  kiem(bang(goc(A, N, M), goc(A, B, C)) && bang(dai(A, M) / dai(A, C), dai(A, N) / dai(A, B)), 'E1 △AMN ∽ △ACB')
  kiem(vuongGoc(O, A, M) || bang((M[0] - N[0]) * (A[0] - O[0]) + (M[1] - N[1]) * (A[1] - O[1]), 0), 'E1 OA ⊥ MN')
  kiem(thangHang(M, I, N), 'E1 M, I, N thẳng hàng')
  kiem(bang(goc(D, M, N), goc(D, A, N)), 'E1 ∠DMN = ∠DAN')
  kiem(bang(dai(D, M) * dai(D, C), dai(D, X) * dai(D, A)), 'E1 DM·DC = DX·DA')
  kiem(bang((X[0] - C[0]) * (B[0] - A[0]) + (X[1] - C[1]) * (B[1] - A[1]), 0), 'E1 CX ⊥ AB')
  kiem(bang(dai(A, K), dai(A, D)) && bang(dai(A, K) ** 2, dai(A, M) * dai(A, B)), 'E1 AK = AD')
  kiem(dai(M, Q) < dai(N, Q) && dai(M, K) > dai(M, N), 'E1 thứ tự Q, M, N, K')
  kiem(bang(goc(I, M, D), goc(I, D, M)) && bang(goc(M, D, F), goc(D, F, C)) && bang(goc(D, F, C), goc(D, A, C)) && bang(goc(I, M, D), goc(D, A, C)), 'E1 c7 chuỗi góc')
  kiem(bang(goc(M, D, X), 90) && bang(goc(X, D, C), goc(A, B, C)) && bang(goc(D, X, C), 90) && bang(dai(D, M) / dai(D, A), dai(B, D) / dai(A, B)), 'E1 c9–10 chuỗi')
  kiem(bang(goc(A, K, M), goc(A, B, K)) && bang(goc(A, K, Q), goc(A, B, K)) && bang(dai(A, K), dai(A, Q)), 'E1 c11 chuỗi')
  // Hình riêng cho câu 6: AD = R√2 (AD = 2R·sinB·sinC)
  const gB6 = 70, gC6 = Math.asin(Math.SQRT2 / 2 / Math.sin(rad(gB6))) * 180 / Math.PI
  const [A6, B6, C6] = tg(gB6, gC6)
  const D6 = chan(A6, B6, C6), M6 = chan(D6, A6, B6), N6 = chan(D6, A6, C6), L6 = [-A6[0], -A6[1]]
  kiem(bang(dai(A6, D6), Math.SQRT2) && gC6 < 90 && 180 - gB6 - gC6 < 90, 'E1 c6 AD = R√2, tam giác nhọn')
  kiem(thangHang(M6, O, N6), 'E1 c6 M, O, N thẳng hàng')

  HINH_EF['e1-c1'] = nen({ A, B, C, D, M, N })
    .daGiac([A, B, C]).doan(A, D).doan(D, M).doan(D, N).vuong(M, A, D).vuong(N, A, D).vuong(D, A, B)
    .tronNet(J, dai(A, D) / 2)
    .diem('A:90 B:200 C:-20 D:-90 M:180 N:20').xong()

  HINH_EF['e1-c2'] = nen({ A, B, C, D, M, N })
    .daGiac([A, B, C]).doan(D, M).doan(D, N).vuong(M, A, D).vuong(N, A, D).vuong(D, A, B)
    .do(A, D)
    .diem('A:90 B:200 C:-20 D:-90 M:180 N:20').xong()

  HINH_EF['e1-c3'] = nen({ A, B, C, D, M, N })
    .daGiac([A, B, C]).doan(A, D).doan(D, M).doan(D, N).vuong(M, A, D).vuong(N, A, D)
    .do(M, N).tronNet(tam3(B, M, C), dai(tam3(B, M, C), B))
    .diem('A:90 B:200 C:-20 D:-90 M:180 N:20').xong()

  HINH_EF['e1-c4'] = nen({ A, B, C, M, N })
    .vung([A, M, N], LAM).daGiac([A, B, C]).do(M, N)
    .goc(N, A, M, 1, DO, 17).goc(B, A, C, 1, DO, 17)
    .diem('A:90 B:200 C:-20 M:180 N:20').xong()

  const L5 = [-A[0], -A[1]]
  kiem(bang(goc(A, N, M), goc(A, L5, C)) && bang(goc(A, C, L5), 90) && bang(goc(A, N, M) + goc(L5, A, C), 90), 'E1 c5 ∠ANM = ∠ALC, ∠ANM + ∠LAC = 90°')
  HINH_EF['e1-c5'] = nen({ A, B, C, D, O, M, N, L: L5 })
    .daGiac([A, B, C]).doan(D, M).doan(D, N).doan(A, D)
    .net(O, L5).net(L5, C).vuong(C, A, L5, DO).do(M, N).do(O, A)
    .goc(N, A, M, 1, XANH, 16).goc(B, A, C, 1, XANH, 18).goc(L5, A, C, 1, XANH, 18)
    .diem('A:90 B:200 C:-20 D:-90 O:20 M:180 N:20 L:-90').xong()

  HINH_EF['e1-c6'] = khung({ A: A6, B: B6, C: C6, O, D: D6, M: M6, N: N6, L: L6 }).tron(O, R, { mau: NHAT, day: 1.1 })
    .daGiac([A6, B6, C6]).doan(A6, D6).doan(D6, M6).doan(D6, N6).vuong(M6, A6, D6).vuong(N6, A6, D6)
    .net(A6, L6).do(M6, N6)
    .diem('A:90 B:200 C:-20 O:-60 D:-90 M:180 N:20 L:-90').xong()

  HINH_EF['e1-c7'] = nen({ A, B, C, D, F, I, M, N })
    .daGiac([A, B, C]).doan(A, D).doan(C, F).doan(D, F).doan(D, M).doan(D, N)
    .vuong(F, A, C).vuong(M, A, D).vuong(N, A, D).vuong(D, A, B).do(M, N)
    .diem('A:90 B:200 C:-20 D:-90 F:200 I:-90 M:150 N:20').xong()

  HINH_EF['e1-c8'] = nen({ A, B, C, D, M, N })
    .vung([D, M, N], LAM).daGiac([A, B, C]).doan(A, D).doan(D, M).doan(D, N).doan(M, N)
    .goc(M, D, N, 1, DO, 18).goc(A, D, N, 1, DO, 18)
    .diem('A:90 B:200 C:-20 D:-90 M:180 N:20').xong()

  HINH_EF['e1-c9'] = nen({ A, B, C, D, M, N, X })
    .daGiac([A, B, C]).doan(A, D).doan(D, M).doan(M, X).doan(D, N).vuong(M, A, D).vuong(N, A, D)
    .net(D, X).do(D, M).do(D, X)
    .diem('A:90 B:200 C:-20 D:-90 M:180 N:20 X:20').xong()

  HINH_EF['e1-c10'] = nen({ A, B, C, D, M, N, X })
    .daGiac([A, B, C]).doan(A, D).doan(D, M).doan(M, X).doan(D, N).net(D, X)
    .do(C, X).vuong(D, A, B)
    .diem('A:90 B:200 C:-20 D:-90 M:180 N:20 X:20').xong()

  HINH_EF['e1-c11'] = nen({ A, B, C, D, M, N, K, Q, O })
    .daGiac([A, B, C]).doan(A, D).doan(D, M).doan(D, N).doan(Q, K).vuong(D, A, B)
    .net(A, Q).do(A, K).do(A, D).gach(A, K, 2, DO).gach(A, D, 2, DO)
    .diem('A:90 B:200 C:-20 D:-90 M:200 N:20 K:20 Q:160 O:-90').xong()
}

// ═════════ E2 — nửa đường tròn đường kính AB = 2R, C ∈ nửa đường tròn, CH ⊥ AB, HM ⊥ AC, HN ⊥ BC; I, K trung điểm AH, HB ═════════
{
  const O = [0, 0], R = 1, A = [-1, 0], B = [1, 0]
  const dung = (gC) => {
    const C = pt(gC), H = [C[0], 0], M = chan(H, A, C), N = chan(H, B, C), I = giua(A, H), K = giua(H, B), G = giua(C, H)
    return { C, H, M, N, I, K, G, P: cat(M, K, I, N), Q: cat(M, N, A, B) }
  }
  const T = dung(130), { C, H, M, N, I, K, G, P, Q } = T
  const S = giaoTronTron(O, R, G, dai(C, H) / 2, C)
  const rG = dai(C, H) / 2
  const T3 = dung(120)  // ∠CAB = 60°
  // ── thử bằng số ──
  kiem(dongTron(C, M, H, N) && vuongGoc(M, C, N) && bang(dai(C, G), dai(M, G)) && bang(dai(N, G), rG), 'E2 CMHN hình chữ nhật')
  kiem(bang(dai(C, M) * dai(C, A), dai(C, H) ** 2) && bang(dai(C, N) * dai(C, B), dai(C, H) ** 2) && bang(dai(N, M) / dai(A, B), dai(C, N) / dai(C, A)) && bang(goc(N, M, C), goc(A, B, C)), 'E2 △NMC ∽ △ABC')
  kiem(bang(dai(T3.M, T3.C) * dai(T3.N, T3.C) / 2, 3 * Math.sqrt(3) / 32) && bang(goc(B, A, T3.C), 60), 'E2 S(NMC) = 3√3R²/32')
  kiem(vuongGoc(I, M, G) && vuongGoc(K, N, G) && bang(dai(I, M), dai(I, H)) && bang(dai(K, N), dai(K, H)) && thangHang(M, G, N), 'E2 IM, KN tiếp tuyến')
  kiem(bang((H[0] - P[0]) * (M[0] - N[0]) + (H[1] - P[1]) * (M[1] - N[1]), 0), 'E2 HP ⊥ MN')
  const f = (g) => { const t = dung(g); return dai(t.M, t.K) ** 2 + dai(t.N, t.I) ** 2 }
  kiem(bang(f(130), 1 + 1.5 * dai(C, H) ** 2) && f(90) > f(130) && f(90) > f(60) && bang(f(90), 2.5), 'E2 MK² + NI² lớn nhất khi C chính giữa')
  kiem(dongTron(A, M, B, N), 'E2 AMNB nội tiếp')
  const Z = cat(C, O, M, N)
  kiem(vuongGoc(C, Z, M) || bang((C[0] - O[0]) * (M[0] - N[0]) + (C[1] - O[1]) * (M[1] - N[1]), 0), 'E2 CO ⊥ MN')
  kiem(bang(dai(O, S), R) && bang(dai(G, S), rG) && thangHang(C, S, Q), 'E2 C, S, Q thẳng hàng')
  kiem(dai(O, Q) > R && bang(dai(Q, M) + dai(M, N), dai(Q, N)) && bang(dai(Q, S) + dai(S, C), dai(Q, C)) && !bang(dai(C, A), dai(C, B)), 'E2 c9 Q ngoài (O), ngoài đoạn MN, ngoài đoạn SC')
  kiem(bang(dai(Q, S) * dai(Q, C), dai(Q, M) * dai(Q, N)) && bang(dai(Q, A) * dai(Q, B), dai(Q, M) * dai(Q, N)), 'E2 c9 QS·QC = QA·QB = QM·QN')
  kiem(bang(dai(C, M) * dai(C, A), dai(N, M) ** 2) && bang(dai(C, N) * dai(C, B), dai(N, M) ** 2), 'E2 CM·CA = CN·CB = MN²')
  kiem(bang(dai(I, M), dai(A, H) / 2) && vuongGoc(I, M, N) || bang((M[0] - I[0]) * (N[0] - M[0]) + (M[1] - I[1]) * (N[1] - M[1]), 0), 'E2 MN ⊥ IM')

  kiem(dai(Q, A) < dai(Q, B) && bang(goc(Q, M, A), goc(Q, B, N)) && bang(goc(Q, S, A), goc(Q, B, C)) && bang(goc(Q, S, M), goc(Q, N, C)), 'E2 c9 các cặp góc bù')
  const nen = (P, o = {}) => ve(P, { them: [[0, 1], ...(o.them || [])] }).cung(O, R, 0, 180).doan(A, B)
  HINH_EF['e2-c1'] = nen({ A, B, C, H, M, N })
    .doan(A, C).doan(B, C).doan(C, H).doan(H, M).doan(H, N).vuong(C, A, B).vuong(H, C, A).vuong(M, H, C).vuong(N, H, C)
    .tronNet(G, rG).diem('A:200 B:-20 C:90 H:-90 M:150 N:30').xong()

  HINH_EF['e2-c2'] = nen({ A, B, C, H, M, N })
    .vung([N, M, C], LAM).doan(A, C).doan(B, C).doan(C, H).doan(H, M).doan(H, N).vuong(C, A, B)
    .do(M, N).goc(M, C, N, 1, DO, 17).goc(B, C, A, 1, DO, 17).goc(N, C, M, 2, DO, 17).goc(A, C, B, 2, DO, 17)
    .diem('A:200 B:-20 C:90 H:-90 M:150 N:30').xong()

  HINH_EF['e2-c3'] = ve({ A, B, C: T3.C, H: T3.H, M: T3.M, N: T3.N }, { them: [[0, 1]] }).cung(O, R, 0, 180).doan(A, B)
    .vung([T3.N, T3.M, T3.C], LAM).doan(A, T3.C).doan(B, T3.C).doan(T3.C, T3.H).doan(T3.H, T3.M).doan(T3.H, T3.N).vuong(T3.C, A, B)
    .do(T3.M, T3.N).goc(A, T3.C, B, 1, DO, 17)
    .diem('A:200 B:-20 C:90 H:-90 M:150 N:30').xong()

  HINH_EF['e2-c4'] = nen({ A, B, C, H, M, N, I, K })
    .doan(A, C).doan(B, C).doan(C, H).doan(H, M).doan(H, N).doan(M, N).tron(G, rG).vuong(C, A, B)
    .do(I, M).do(K, N).gach(I, A).gach(I, H).gach(K, H, 2).gach(K, B, 2)
    .diem('A:200 B:-20 C:90 H:-90 M:150 N:30 I:-90 K:-90').xong()

  HINH_EF['e2-c5'] = nen({ A, B, C, H, M, N, I, K, P })
    .doan(A, C).doan(B, C).doan(C, H).doan(H, M).doan(H, N).doan(M, N).tron(G, rG).doan(I, M).doan(K, N)
    .doan(M, K).doan(N, I).do(H, P)
    .diem('A:200 B:-20 C:90 H:-90 M:150 N:30 I:-90 K:-90 P:90').xong()

  HINH_EF['e2-c6'] = nen({ A, B, C, H, M, N, I, K })
    .doan(A, C).doan(B, C).doan(C, H).doan(H, M).doan(H, N).doan(M, N).vuong(C, A, B)
    .do(M, K).do(N, I)
    .diem('A:200 B:-20 C:90 H:-90 M:150 N:30 I:-90 K:-90').xong()

  const gc = tam3(A, M, B), rc = dai(gc, A)
  HINH_EF['e2-c7'] = nen({ A, B, C, H, M, N }, { them: rc < 2.6 ? vien(gc, rc) : [] })
    .doan(A, C).doan(B, C).doan(C, H).doan(H, M).doan(H, N).vuong(C, A, B)
    .do(M, N).do(A, M).do(N, B)
    .diem('A:200 B:-20 C:90 H:-90 M:150 N:30').xong()

  HINH_EF['e2-c8'] = nen({ A, B, C, O, H, M, N, Z })
    .doan(A, C).doan(B, C).doan(C, H).doan(H, M).doan(H, N).doan(M, N)
    .do(C, O).vuong(Z, C, M, DO, 6)
    .diem('A:200 B:-20 C:90 O:-90 H:-60 M:150 N:30 Z:0').xong()

  // C lệch ít hơn các câu khác để Q ra xa A (hình đỡ chật).
  const U9 = dung(117), S9 = giaoTronTron(O, R, U9.G, dai(U9.C, U9.H) / 2, U9.C), C9 = U9.C, Q9 = U9.Q
  kiem(thangHang(C9, S9, Q9) && bang(goc(Q9, S9, U9.M), goc(Q9, U9.N, C9)) && bang(goc(Q9, S9, A), goc(Q9, B, C9)), 'E2 c9 (C = 117°)')
  HINH_EF['e2-c9'] = ve({ A, B, C: C9, H: U9.H, M: U9.M, N: U9.N, S: S9, Q: Q9 }, { them: [[0, 1]], rong: 360 }).cung(O, R, 0, 180).doan(A, B).doan(Q9, B)
    .doan(A, C9).doan(B, C9).doan(C9, U9.H).doan(U9.H, U9.M).doan(U9.H, U9.N).doan(U9.M, U9.N).doan(Q9, U9.M).tron(U9.G, dai(C9, U9.H) / 2)
    .do(Q9, C9).net(A, S9).net(S9, U9.M)
    .diem('A:-90 B:-20 C:90 H:-90 M:-20 N:30 S!:120 Q:-90').xong()

  HINH_EF['e2-c10'] = nen({ A, B, C, H, M, N, I, K })
    .doan(A, C).doan(B, C).doan(C, H).doan(H, M).doan(H, N).cung(I, dai(A, H) / 2, 0, 180).cung(K, dai(H, B) / 2, 0, 180)
    .vuong(C, A, B).do(M, N)
    .diem('A:200 B:-20 C:90 H:-90 M:150 N:30 I:-90 K:-90').xong()

  HINH_EF['e2-c11'] = nen({ A, B, C, H, M, N, I, K })
    .doan(A, C).doan(B, C).doan(C, H).doan(H, M).doan(H, N).cung(I, dai(A, H) / 2, 0, 180).cung(K, dai(H, B) / 2, 0, 180)
    .doan(I, M).doan(K, N).vuong(M, I, N, XANH, 6).vuong(N, K, M, XANH, 6).do(M, N)
    .diem('A:200 B:-20 C:90 H:-90 M:150 N:30 I:-90 K:-90').xong()
}

// ═════════ E3 — △ABC nhọn (AB > AC) nội tiếp (O); M trung điểm BC; E, F chân vuông góc kẻ từ M đến AB, AC ═════════
{
  const O = [0, 0], R = 1
  const A = pt(90), B = pt(230), C = pt(330)   // cung AB = 140°, BC = 100°, CA = 120°
  const M = giua(B, C), E = chan(M, A, B), F = chan(M, A, C), S = giua(E, F)
  const K = giaoDtTron(A, M, O, R)[1]
  const D = cat(A, O, B, C)
  // Simson: P trên cung nhỏ BC
  const Pp = pt(248), X = chan(Pp, B, C), Y = chan(Pp, A, B), Z = chan(Pp, A, C)
  // Hình chiếu của A lên BC và lên hai tiếp tuyến tại B, C
  const tt = (T) => { const u = [-(T[1] - O[1]), T[0] - O[0]]; return [T, [T[0] + u[0], T[1] + u[1]]] }
  const [tb1, tb2] = tt(B), [tc1, tc2] = tt(C)
  const U = chan(A, B, C), V = chan(A, tb1, tb2), W = chan(A, tc1, tc2)
  const ra = (T, V0) => [T[0] - (V0[0] - T[0]) * 0.45, T[1] - (V0[1] - T[1]) * 0.45]
  // ── thử bằng số ──
  kiem(dai(A, B) > dai(A, C) && goc(B, A, C) < 90 && goc(A, B, C) < 90 && goc(A, C, B) < 90, 'E3 tam giác nhọn, AB > AC')
  kiem(dongTron(A, E, M, F), 'E3 AEMF nội tiếp')
  kiem(bang(goc(K, B, C), goc(M, E, F)), 'E3 ∠KBC = ∠MEF')
  kiem(bang(dai(B, C) * dai(M, E), dai(E, F) * dai(B, K)) && bang(goc(K, C, B), goc(M, F, E)), 'E3 BC·ME = EF·BK')
  kiem(songSong(A, D, S, M), 'E3 AD ∥ SM')
  kiem(dongTron(Pp, X, B, Y) && dongTron(Pp, X, C, Z), 'E3 PXBY, PXCZ nội tiếp')
  kiem(bang(dai(Pp, Y) * dai(Pp, C), dai(Pp, Z) * dai(Pp, B)), 'E3 PY·PC = PZ·PB')
  kiem(thangHang(X, Y, Z), 'E3 X, Y, Z thẳng hàng')
  kiem(bang(dai(A, Y), dai(A, B) + dai(B, Y)) && bang(dai(C, Z) + dai(Z, A), dai(C, A)) && bang(dai(B, X) + dai(X, C), dai(B, C)), 'E3 Y ngoài đoạn AB về phía B; Z, X nằm trong đoạn')
  kiem(dongTron(A, U, B, V) && dongTron(A, U, C, W), 'E3 AUBV, AUCW nội tiếp')
  kiem(bang(goc(A, U, W), goc(A, B, C)), 'E3 ∠AUW = ∠ABC')
  kiem(bang(dai(A, U) ** 2, dai(A, V) * dai(A, W)), 'E3 AU² = AV·AW')
  kiem(bang(goc(A, U, W), goc(A, C, W)) && bang(goc(A, C, W), goc(A, B, C)) && bang(goc(A, V, U), goc(A, B, C)) && bang(goc(A, U, V), goc(A, B, V)) && bang(goc(A, B, V), goc(A, C, B)) && bang(goc(A, W, U), goc(A, C, B)), 'E3 c9–10 chuỗi')

  const T4 = cat(S, M, A, B)
  kiem(bang(goc(M, E, F), goc(M, A, F)) && bang(goc(B, K, M), goc(B, C, A)) && bang(goc(O, A, B), 90 - goc(A, C, B)) && bang(goc(E, T4, M), goc(O, A, B)) && bang(goc(B, K, M), goc(E, M, S)), 'E3 c4 chuỗi')
  kiem(bang(goc(Pp, B, Y), goc(Pp, C, Z)) && bang(goc(Pp, X, Y), goc(Pp, B, Y)) && bang(goc(Pp, X, Z) + goc(Pp, C, Z), 180), 'E3 c6–7 chuỗi')
  const nen = (P, tron = true) => { const b = ve(P, { them: vien(O, R) }); if (tron) b.tron(O, R); else tronNhat(b, O, R); return b }

  HINH_EF['e3-c1'] = nen({ A, B, C, M, E, F }, false)
    .daGiac([A, B, C]).doan(M, E).doan(M, F).doan(A, M).vuong(E, A, M).vuong(F, A, M)
    .tronNet(giua(A, M), dai(A, M) / 2).diem('A:90 B:200 C:-20 M:-90 E:180 F:30').xong()

  HINH_EF['e3-c2'] = nen({ A, B, C, M, E, F, K })
    .daGiac([A, B, C]).doan(M, E).doan(M, F).doan(A, K).doan(B, K).doan(E, F).vuong(E, A, M).vuong(F, A, M)
    .goc(B, K, C, 1, DO, 17).goc(E, M, F, 1, DO, 17)
    .diem('A:90 B:200 C:-20 M:90 E:180 F:30 K:-90').xong()

  HINH_EF['e3-c3'] = nen({ A, B, C, M, E, F, K })
    .vung([K, B, C], LAM).vung([M, E, F], HONG)
    .daGiac([A, B, C]).doan(M, E).doan(M, F).doan(A, K).doan(B, K).doan(K, C).doan(E, F)
    .vuong(E, A, M).vuong(F, A, M).do(B, C).do(M, E).do(E, F).do(B, K)
    .diem('A:90 B:200 C:-20 M:90 E:180 F:30 K:-90').xong()

  HINH_EF['e3-c4'] = nen({ A, B, C, O, M, E, F, K, D, S })
    .daGiac([A, B, C]).doan(M, E).doan(M, F).doan(E, F).doan(A, K).vuong(E, A, M).vuong(F, A, M)
    .net(B, K).net(K, C).do(A, D).do(S, M)
    .diem('A:90 B:200 C:-20 O:160 M:60 E:180 F:30 K:-90 D:-60 S:60').xong()

  HINH_EF['e3-c5'] = nen({ A, B, C, P: Pp, X, Y, Z })
    .daGiac([A, B, C]).doan(B, Y).doan(Pp, X).doan(Pp, Y).doan(Pp, Z).doan(Pp, B).doan(Pp, C)
    .vuong(X, Pp, B).vuong(Y, Pp, X).vuong(Z, Pp, X)
    .tronNet(giua(Pp, B), dai(Pp, B) / 2).tronNet(giua(Pp, C), dai(Pp, C) / 2)
    .diem('A:90 B:200 C:-20 P:-90 X:60 Y:200 Z:30').xong()

  HINH_EF['e3-c6'] = nen({ A, B, C, P: Pp, X, Y, Z })
    .vung([Pp, Y, B], LAM).vung([Pp, Z, C], HONG)
    .daGiac([A, B, C]).doan(B, Y).doan(Pp, X).doan(Pp, B).doan(Pp, C).do(Pp, Y).do(Pp, Z)
    .vuong(Y, Pp, X).vuong(Z, Pp, X)
    .diem('A:90 B:200 C:-20 P:-90 X:60 Y:200 Z:30').xong()

  HINH_EF['e3-c7'] = nen({ A, B, C, P: Pp, X, Y, Z })
    .daGiac([A, B, C]).doan(B, Y).doan(Pp, X).doan(Pp, Y).doan(Pp, Z).doan(Pp, B).doan(Pp, C).do(Y, Z)
    .vuong(X, Pp, B).vuong(Y, Pp, X).vuong(Z, Pp, X)
    .diem('A:90 B:200 C:-20 P:-90 X:60 Y:200 Z:30').xong()

  HINH_EF['e3-c8'] = ve({ A, B, C, U, V, W }, { them: vien(O, R) }).tron(O, R)
    .daGiac([A, B, C]).doan(ra(B, V), V).doan(ra(C, W), W).doan(A, U).doan(A, V).doan(A, W)
    .vuong(U, A, B).vuong(V, A, B).tronNet(giua(A, B), dai(A, B) / 2)
    .diem('A:90 B:200 C:-20 U:-90 V:200 W:-20').xong()

  kiem(bang(goc(A, C, W), 90 - goc(O, C, A)) && bang(goc(A, C, W), goc(A, O, C) / 2) && bang(goc(A, B, V), 90 - goc(O, B, A)) && bang(goc(A, B, V), goc(A, O, B) / 2), 'E3 c9–10 ∠ACW = ½∠AOC, ∠ABV = ½∠AOB')
  HINH_EF['e3-c9'] = ve({ A, B, C, O, U, V, W }, { them: vien(O, R) }).tron(O, R)
    .daGiac([A, B, C]).doan(ra(B, V), V).doan(ra(C, W), W).doan(A, U).doan(A, W).doan(U, W).net(O, A).net(O, C).vuong(U, A, B).vuong(W, A, C).vuong(C, O, W, DO, 6)
    .tronNet(giua(A, C), dai(A, C) / 2).goc(U, A, W, 1, DO, 17).goc(B, A, C, 1, DO, 17)
    .diem('A:90 B:200 C:-80 O:200 U:-90 V:200 W:-20').xong()

  HINH_EF['e3-c10'] = ve({ A, B, C, O, U, V, W }, { them: vien(O, R) }).tron(O, R)
    .vung([A, V, U], LAM).vung([A, U, W], HONG)
    .daGiac([A, B, C]).doan(ra(B, V), V).doan(ra(C, W), W).doan(A, V).doan(A, W).doan(V, U).doan(U, W).net(O, B).net(O, A).vuong(U, A, B).vuong(B, O, V, DO, 6)
    .do(A, U)
    .diem('A:90 B:-110 C:-20 O:0 U:-90 V:200 W:-20').xong()
}

// ═════════ F1 — △ABC vuông tại A; M ∈ AC; đường tròn (O) đường kính MC cắt BC tại E, cắt BM tại D ═════════
{
  const A = [0, 0], B = [0, 2.8], C = [4.2, 0], M = [1.7, 0]
  const O = giua(M, C), r = dai(M, O)
  const E = chan(M, B, C), D = chan(C, B, M), J = giua(B, C), rJ = dai(B, C) / 2
  const [S1, S2] = giaoDtTron(A, D, O, r), S = dai(S1, D) > dai(S2, D) ? S1 : S2
  const Q = cat(A, B, C, D), K = cat(M, D, C, S), H = cat(M, S, C, D)
  const tC = [C[0], C[1] + 1]
  const Xp = cat(A, D, C, tC), Yp = cat(A, E, C, tC)
  // ── thử bằng số ──
  kiem(bang(dai(D, O), r) && bang(dai(E, O), r) && dai(B, M) < dai(B, D) && dai(B, E) < dai(B, C), 'F1 thứ tự B, M, D và B, E, C')
  kiem(dongTron(A, B, C, D), 'F1 ABCD nội tiếp')
  kiem(bang(dai(B, M) * dai(B, D), dai(B, E) * dai(B, C)) && bang(goc(B, D, E), goc(B, C, M)), 'F1 △BDE ∽ △BCM')
  kiem(bang(goc(A, B, D), goc(M, E, D)), 'F1 ∠ABD = ∠MED')
  kiem(thangHang(Q, M, E) && thangHang(Q, A, B) && thangHang(Q, D, C), 'F1 AB, EM, CD đồng quy')
  kiem(bang(dai(A, D) * dai(A, S), dai(A, M) * dai(A, C)) && bang(goc(A, D, M), goc(A, C, S)) && bang(goc(S, C, A), goc(A, C, B)) && Math.sign(S[1]) !== Math.sign(B[1]), 'F1 c5 AD·AS = AM·AC, ∠ADM = ∠ACS, AC phân giác ∠SCB (S, B khác phía AC)')
  kiem(bang(goc(A, D, M), goc(M, D, E)), 'F1 DM phân giác ∠ADE')
  kiem(bang(goc(D, A, M), goc(M, A, E)), 'F1 AM phân giác ∠DAE')
  kiem(songSong(K, H, S, E) && bang((K[0] - H[0]) * (C[0] - M[0]) + (K[1] - H[1]) * (C[1] - M[1]), 0), 'F1 KH ∥ SE')
  kiem(bang(dai(C, Xp), dai(C, Yp)) && thangHang(Xp, C, Yp), 'F1 C trung điểm XY')

  kiem(bang(goc(M, E, D), goc(M, C, D)) && bang(goc(A, B, D), goc(A, C, D)) && bang(goc(A, D, B), goc(A, C, B)), 'F1 chuỗi góc')
  kiem(bang(goc(M, D, E), goc(M, C, E)) && bang(goc(A, D, B), goc(A, C, B)) && bang(goc(D, A, M), goc(D, B, C)) && bang(goc(D, B, C), goc(M, A, E)), 'F1 chuỗi c6–c7')
  const nen = (P, extra = []) => ve(P, { them: [...vien(O, r), ...extra] }).tron(O, r)
  const tg = (b) => b.doan(A, B).doan(A, C).doan(B, C)

  HINH_EF['f1-c1'] = ve({ A, B, C, D, M, E }, { them: [...vien(O, r), ...vien(J, rJ)] }).tron(O, r)
    .doan(A, B).doan(A, C).doan(B, C).doan(B, D).doan(C, D).vuong(A, B, C).vuong(D, B, C)
    .tronNet(J, rJ).diem('A:200 B:90 C:-20 D:-60 M:90 E:45').xong()

  HINH_EF['f1-c2'] = nen({ A, B, C, D, M, E })
    .vung([B, D, E], HONG).vung([B, C, M], LAM).doan(A, B).doan(A, C).doan(B, C).doan(B, D).doan(D, E).doan(E, M)
    .vuong(A, B, C).do(D, E).goc(D, B, E, 1, XANH, 20).goc(C, B, M, 1, XANH, 24)
    .diem('A:200 B:90 C:-20 D:-60 M:90 E:45').xong()

  HINH_EF['f1-c3'] = nen({ A, B, C, D, M, E })
    .doan(A, B).doan(A, C).doan(B, C).doan(B, D).doan(A, D).doan(D, E).doan(E, M).vuong(A, B, C)
    .goc(B, A, D, 1, DO, 20).goc(E, M, D, 1, DO, 20)
    .diem('A:200 B:90 C:-20 D:-60 M:90 E:45').xong()

  HINH_EF['f1-c4'] = nen({ A, B, C, D, M, E, Q })
    .doan(A, B).doan(A, C).doan(B, C).doan(B, D).doan(C, D).doan(E, M).vuong(A, B, C).vuong(E, M, B)
    .net(A, Q).net(D, Q).do(M, Q)
    .diem('A:180 B:90 C:-20 D:-60 M:90 E:45 Q:-135').xong()

  HINH_EF['f1-c5'] = nen({ A, B, C, D, M, E, S })
    .doan(A, B).doan(A, C).doan(B, C).doan(B, D).doan(A, S).doan(C, D).vuong(A, B, C)
    .net(C, S).goc(C, S, A, 1, DO, 22).goc(C, A, B, 1, DO, 22)
    .diem('A:200 B:90 C:-20 D:-120 M:90 E:45 S:-60').xong()

  HINH_EF['f1-c6'] = nen({ A, B, C, D, M, E })
    .doan(A, B).doan(A, C).doan(B, C).doan(B, D).doan(A, D).doan(D, E).doan(E, M).vuong(A, B, C)
    .goc(D, A, M, 1, DO, 18).goc(D, M, E, 1, DO, 24)
    .diem('A:200 B:90 C:-20 D:-60 M:90 E:45').xong()

  HINH_EF['f1-c7'] = nen({ A, B, C, D, M, E })
    .doan(A, B).doan(A, C).doan(B, C).doan(B, D).doan(D, E).doan(E, M).vuong(A, B, C)
    .do(A, D).do(A, E).goc(D, A, M, 1, DO, 18).goc(D, M, E, 1, DO, 24).goc(A, D, M, 2, DO, 20).goc(A, M, E, 2, DO, 20)
    .diem('A:200 B:90 C:-20 D:-60 M:90 E:45').xong()

  HINH_EF['f1-c8'] = nen({ A, B, C, D, M, E, S, K, H })
    .doan(A, B).doan(A, C).doan(B, C).doan(B, D).doan(C, D).doan(M, K).doan(C, K).doan(M, H).doan(C, H).doan(E, S).vuong(A, B, C)
    .do(K, H).do(S, E)
    .diem('A:200 B:90 C:-20 D:-120 M:90 E:45 S:-60 K:60 H:-90').xong()

  HINH_EF['f1-c9'] = nen({ A, B, C, D, M, E, S, X: Xp, Y: Yp })
    .doan(A, B).doan(A, C).doan(B, C).doan(A, Xp).doan(A, Yp).vuong(A, B, C).vuong(C, A, Xp)
    .goc(A, Xp, C, 1, DO, 26).goc(A, C, Yp, 1, DO, 26).do(Xp, Yp)
    .diem('A:200 B:90 C:-20 D:-60 M:90 E:45 X:-20 Y:20').xong()
}

// ═════════ F2 — △ABC vuông tại A; (O) đường kính AB cắt BC tại D; AH ⊥ OC tại H; AH ∩ BC = M ═════════
{
  const A = [0, 0], B = [0, 3], C = [4.4, 0], O = giua(A, B), R = 1.5
  const D = chan(A, B, C), H = chan(A, O, C), M = cat(A, H, B, C), K = giua(B, D)
  const E = [2 * H[0] - A[0], 2 * H[1] - A[1]]
  // ── thử bằng số ──
  kiem(bang(dai(D, O), R) && bang(dai(E, O), R) && bang(goc(A, H, C), 90), 'F2 D, E ∈ (O), AH ⊥ OC')
  kiem(dongTron(A, C, D, H) && bang(goc(C, H, D), goc(A, B, C)), 'F2 ACDH nội tiếp, ∠CHD = ∠ABC')
  kiem(bang(dai(O, H) * dai(O, C), R * R) && bang(dai(O, H) / dai(O, B), dai(O, B) / dai(O, C)) && bang(goc(O, H, B), goc(O, B, C)), 'F2 OH·OC = R², △OHB ∽ △OBC')
  kiem(bang(dai(C, A) ** 2, dai(C, H) * dai(C, O)) && bang(dai(C, A) ** 2, dai(C, D) * dai(C, B)), 'F2 CA² = CH·CO = CD·CB')
  kiem(bang(goc(B, H, M), goc(M, H, D)), 'F2 HM phân giác ∠BHD')
  kiem(bang(dai(M, B) * dai(M, D), dai(M, K) * dai(M, C)) && bang((K[0] - O[0]) * (B[0] - D[0]) + (K[1] - O[1]) * (B[1] - D[1]), 0), 'F2 MB·MD = MK·MC')
  kiem(bang(goc(O, E, C), 90) && bang(dai(C, A), dai(C, E)), 'F2 CE tiếp tuyến')
  kiem(bang(dai(E, H) ** 2, dai(D, E) ** 2 + dai(D, H) ** 2) && bang(goc(H, D, E), 90), 'F2 EH² = DE² + DH²')
  kiem(bang(goc(A, D, E), 180 - goc(A, B, E)) && bang(goc(A, B, E), goc(A, O, C)) && bang(goc(A, D, H), goc(A, C, O)) && bang(goc(A, D, E), goc(A, D, H) + goc(H, D, E)), 'F2 các góc ở bước 7')

  const nen = (P, extra = []) => ve(P, { them: [...vien(O, R), ...extra] }).tron(O, R)
  const tamgiac = (b) => b.doan(A, B).doan(A, C).doan(B, C).vuong(A, B, C)

  HINH_EF['f2-c1'] = tamgiac(nen({ A, B, C, O, D, H }))
    .doan(A, D).doan(A, H).doan(O, C).vuong(D, A, C).vuong(H, A, C).tronNet(giua(A, C), dai(A, C) / 2)
    .diem('A:200 B:90 C:-20 O:180 D:60 H:-90').xong()

  HINH_EF['f2-c2'] = nen({ A, B, C, O, D, H })
    .vung([O, H, B], HONG).vung([O, B, C], LAM).doan(A, B).doan(A, C).doan(B, C).doan(A, H).doan(O, C).doan(H, B).vuong(A, B, C).vuong(H, A, C)
    .do(O, H)
    .diem('A:200 B:90 C:-20 O:180 D:60 H:-90').xong()

  HINH_EF['f2-c3'] = tamgiac(nen({ A, B, C, O, D, H }))
    .doan(A, D).doan(A, H).doan(O, C).vuong(D, A, C).vuong(H, A, C).do(C, A)
    .diem('A:200 B:90 C:-20 O:180 D:60 H:-90').xong()

  HINH_EF['f2-c4'] = nen({ A, B, C, O, D, H, M })
    .doan(A, B).doan(A, C).doan(B, C).doan(O, C).doan(A, M).doan(H, B).doan(H, D).vuong(A, B, C)
    .do(H, M).goc(H, O, B, 1, DO, 18).goc(H, C, D, 1, DO, 18).goc(H, B, M, 2, DO, 24).goc(H, M, D, 2, DO, 24)
    .diem('A:200 B:90 C:-20 O:180 D:60 H:-120 M:60').xong()

  HINH_EF['f2-c5'] = nen({ A, B, C, O, D, H, M, K })
    .doan(A, B).doan(A, C).doan(B, C).doan(O, C).doan(A, M).doan(H, B).doan(H, D).vuong(A, B, C)
    .net(O, K).do(M, K).do(M, C)
    .diem('A:200 B:90 C:-20 O:180 D:60 H:-120 M:60 K:100').xong()

  HINH_EF['f2-c6'] = tamgiac(nen({ A, B, C, O, D, H, E }))
    .doan(O, C).doan(A, E).doan(O, E).vuong(H, A, C).vuong(E, O, C)
    .gach(O, A).gach(O, E).do(C, E)
    .diem('A:200 B:90 C:-20 O:180 D:60 H:-90 E:-60').xong()

  HINH_EF['f2-c7'] = tamgiac(nen({ A, B, C, O, D, H, E }))
    .doan(O, C).doan(A, E).doan(A, D).doan(O, A).net(O, E).vuong(H, A, C)
    .do(D, E).do(D, H).do(H, E).vuong(D, H, E, DO, 7)
    .diem('A:200 B:90 C:-20 O:180 D:60 H:-90 E:-60').xong()
}
