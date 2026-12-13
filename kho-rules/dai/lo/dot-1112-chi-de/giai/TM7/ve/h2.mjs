// Hình giải khúc h2 — TM7-CK1 (Bài 11, 12, 13, MH Bài 4). Chạy: node …/giai/xuat-hinh.mjs TM7 TM7-CK1 h2
// Toạ độ DỰNG TỪ DỮ KIỆN ĐỀ (giao điểm, trung điểm, chân đường vuông góc, phân giác tính bằng công thức) — không ước lượng bằng mắt.
import { boHinh } from '../../../../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const dai = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1])
const donVi = (p, q) => { const d = dai(p, q); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
// giao điểm hai đường thẳng (p1p2) và (p3p4)
const giao = (p1, p2, p3, p4) => {
  const d1 = [p2[0] - p1[0], p2[1] - p1[1]], d2 = [p4[0] - p3[0], p4[1] - p3[1]]
  const det = d1[0] * d2[1] - d1[1] * d2[0]
  const t = ((p3[0] - p1[0]) * d2[1] - (p3[1] - p1[1]) * d2[0]) / det
  return [p1[0] + t * d1[0], p1[1] + t * d1[1]]
}
// chân đường vuông góc hạ từ p xuống đường thẳng (ab)
const chan = (p, a, b) => {
  const u = donVi(a, b), t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]
  return [a[0] + u[0] * t, a[1] + u[1] * t]
}
const gach = (h, p, q, n = 1, mau = XANH, f = 0.5) => {
  const m = [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f], u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 11
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
// cung nhỏ đánh dấu góc tại p giữa hai tia hướng về q1, q2
const cungGoc = (h, p, q1, q2, r = 24, mau = XANH) => {
  let a1 = Math.atan2(q1[1] - p[1], q1[0] - p[0]), a2 = Math.atan2(q2[1] - p[1], q2[0] - p[0])
  let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI
  const e = 0.05 * Math.sign(d); h.cung(p, r, a1 + e, a1 + d - e, { mau, day: 1.3 })
}

// ───────── Bài 11 ─────────
export function dung11() {
  const M = [30, 180], P = [330, 180]
  const MN = 200, th = Math.PI / 3
  const N = [M[0] + MN * Math.cos(th), M[1] - MN * Math.sin(th)]    // MN < MP, tam giác MNP nhọn
  const B = [M[0] + MN, M[1]]                                          // B ∈ MP, MB = MN
  const O = giua(N, B)                                                 // O trung điểm NB
  const A = giao(M, O, N, P)                                           // MO cắt NP tại A
  const dirNB = [B[0] - N[0], B[1] - N[1]]
  const P2 = [P[0] + dirNB[0], P[1] + dirNB[1]]                        // đường thẳng qua P song song NB
  const H = giao(P, P2, M, O)                                          // cắt MO kéo dài tại H
  const C = giao(P, P2, M, N)                                          // cắt MN kéo dài tại C
  return { M, N, P, B, O, A, H, C }
}
function hinh11() {
  const { M, N, P, B, O, A, H, C } = dung11()
  const h = boHinh({ mau: XANH })
  h.doan(M, C, { day: 2 }).doan(M, P, { day: 2 }).doan(N, P, { day: 2 }).doan(N, B).doan(M, H).doan(C, P, { day: 2 }).doan(B, C)
  gach(h, M, N, 1); gach(h, M, B, 1); gach(h, N, O, 2); gach(h, O, B, 2)
  h.diem(M, 'M', { huong: 200 }).diem(N, 'N', { huong: 160 }).diem(P, 'P', { huong: -20 }).diem(B, 'B', { huong: 90 })
    .diem(O, 'O', { huong: 100 }).diem(A, 'A', { huong: 70 }).diem(H, 'H', { huong: 20 }).diem(C, 'C', { huong: 100 })
  return h.svg([0, -110, 365, 320], 400, [180, 40], 16)
}

// ───────── Bài 12 ─────────
export function dung12() {
  const A = [40, 50], B = [40, 190], C = [300, 50]                     // vuông tại A: AB đứng, AC ngang
  const M = giua(B, C)
  const D = [2 * M[0] - A[0], 2 * M[1] - A[1]]                         // D thuộc tia đối của tia MA, MA = MD
  const E = giua(A, C)
  const F = chan(M, B, D)                                              // MF ⊥ BD
  return { A, B, C, M, D, E, F }
}
function hinh12() {
  const { A, B, C, M, D, E, F } = dung12()
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(A, C, { day: 2 }).doan(B, C, { day: 2 }).doan(A, D).doan(C, D).doan(B, D).doan(E, F)
  gach(h, M, A, 1); gach(h, M, D, 1); gach(h, M, B, 2); gach(h, M, C, 2); gach(h, A, E, 3); gach(h, E, C, 3)
  vuong(h, A, B, C); vuong(h, F, M, B)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: 160 }).diem(C, 'C', { huong: -20 }).diem(D, 'D', { huong: 20 })
    .diem(M, 'M', { huong: 90 }).diem(E, 'E', { huong: 270 }).diem(F, 'F', { huong: 90 })
  return h.svg([5, 5, 335, 215], 400, [170, 120], 16)
}

// ───────── Bài 13 ─────────
const S13 = (x, y) => [20 + 22 * x, 150 - 22 * y]
export function dung13() {
  const A = [2, 6], B = [0, 0], C = [14, 0]                            // tam giác nhọn, AB < AC
  const D = giua(B, C)
  const E = [2 * D[0] - A[0], 2 * D[1] - A[1]]                         // E thuộc tia đối của tia DA, DA = DE
  const M = chan(B, A, D), N = chan(C, D, E)                           // BM ⊥ AD, CN ⊥ DE
  const H = chan(A, B, D), K = chan(E, D, C)                           // AH ⊥ BD, EK ⊥ DC
  const O = giao(A, H, B, M), I = giao(E, K, C, N)
  return { A, B, C, D, E, M, N, H, K, O, I }
}
function hinh13() {
  const g = dung13(), P = {}
  for (const k of Object.keys(g)) P[k] = S13(...g[k])
  const { A, B, C, D, E, M, N, H, K, O, I } = P
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(A, E).doan(C, E).doan(B, M).doan(C, N).doan(A, H).doan(E, K)
  gach(h, A, D, 1, XANH, 0.78); gach(h, D, E, 1, XANH, 0.22); gach(h, B, D, 2); gach(h, D, C, 2)
  vuong(h, M, B, D); vuong(h, N, C, D); vuong(h, H, A, D); vuong(h, K, E, D)
  h.diem(A, 'A', { huong: 120 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: 20 }).diem(D, 'D', { huong: 270 })
    .diem(E, 'E', { huong: -60 }).diem(M, 'M', { huong: 50 }).diem(N, 'N', { huong: -130 }).diem(H, 'H', { huong: 270 })
    .diem(K, 'K', { huong: 90 }).diem(O, 'O', { huong: 130 }).diem(I, 'I', { huong: -50 })
  return h.svg([0, 0, 355, 300], 400, [170, 150], 16)
}

// ───────── MH Bài 4 ─────────
export function dung4() {
  const D = [50, 160], E = [50, 30], F = [300, 160]                    // vuông tại D: D góc dưới trái, DE đứng (E trên D), DF ngang
  const ED = dai(E, D), EF = dai(E, F)
  const u = donVi(E, F), N = [E[0] + u[0] * ED, E[1] + u[1] * ED]       // N ∈ EF, EN = ED
  const bis = donVi(E, D), bis2 = donVi(E, F)
  const dir = [bis[0] + bis2[0], bis[1] + bis2[1]]                     // phân giác góc DEF
  const M = giao(E, [E[0] + dir[0], E[1] + dir[1]], D, F)              // cắt DF tại M
  const I = giao(E, M, D, N)
  const K = [D[0] + (D[0] - E[0]) / ED * (EF - ED), D[1] + (D[1] - E[1]) / ED * (EF - ED)] // tia đối của tia DE, DK = NF = EF − ED
  return { D, E, F, N, M, I, K }
}
function hinh4() {
  const { D, E, F, N, M, I, K } = dung4()
  const h = boHinh({ mau: XANH })
  h.doan(K, E, { day: 2 }).doan(D, F, { day: 2 }).doan(E, F, { day: 2 }).doan(E, M).doan(D, N).doan(M, N).doan(K, N)
  gach(h, E, D, 1); gach(h, E, N, 1); gach(h, D, K, 2); gach(h, N, F, 2)
  vuong(h, D, E, F)
  cungGoc(h, E, D, M, 30); cungGoc(h, E, M, N, 30)
  h.diem(D, 'D', { huong: 180 }).diem(E, 'E', { huong: 120 }).diem(F, 'F', { huong: 20 }).diem(N, 'N', { huong: 60 })
    .diem(M, 'M', { huong: 300 }).diem(I, 'I', { huong: 240 }).diem(K, 'K', { huong: 200 })
  return h.svg([0, 5, 335, 330], 380, [170, 170], 16)
}

export const HINH = { 'g-h2-11': hinh11(), 'g-h2-12': hinh12(), 'g-h2-13': hinh13(), 'g-h2-mh4': hinh4() }
