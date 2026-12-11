// Hình giải khúc h3 của A9-HK1 (đợt 11/12) — một câu một hình, đủ điểm của cả bài (Bài 26, 27, 28).
// Chạy: node kho-rules/dai/lo/dot-1112-chi-de/giai/xuat-hinh.mjs A9 A9-HK1 h3
import { boHinh } from '../../../../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const d2r = Math.PI / 180
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const tru = (p, q) => [p[0] - q[0], p[1] - q[1]]
const chéo = (u, v) => u[0] * v[1] - u[1] * v[0]
// giao hai đường thẳng PQ và RS
const giao = (P, Q, R, S) => { const d1 = tru(Q, P), d2 = tru(S, R), t = chéo(tru(R, P), d2) / chéo(d1, d2); return [P[0] + t * d1[0], P[1] + t * d1[1]] }
// gạch đánh dấu đoạn bằng nhau (n gạch ở giữa đoạn)
const gach = (h, p, q, n = 1, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
// ký hiệu góc vuông tại p, hai cạnh hướng về q1, q2
const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 10
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
// cung nhỏ đánh dấu góc tại p giữa hai tia hướng q1, q2, bán kính r
const cungGoc = (h, p, q1, q2, r, mau = XANH) => {
  const a1 = Math.atan2(q1[1] - p[1], q1[0] - p[0]), a2 = Math.atan2(q2[1] - p[1], q2[0] - p[0])
  let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI
  h.cung(p, r, a1, a1 + d, { mau, day: 1.3 })
}

// ---------- Bài 26: nửa đường tròn (O) đường kính AB, tiếp tuyến Ax, phân giác góc CAx ----------
function b26() {
  const s = 118, O = [175, 195]
  const X = (x, y) => [O[0] + s * x, O[1] - s * y]            // toạ độ toán → màn hình
  const t = 112 * d2r
  const A = X(-1, 0), B = X(1, 0), C = X(Math.cos(t), Math.sin(t)), Ax = X(-1, 1.45)
  // phân giác góc CAx: tổng hai vectơ đơn vị (toạ độ màn hình)
  const uC = donVi(A, C), uX = donVi(A, Ax), w = donVi([0, 0], [uC[0] + uX[0], uC[1] + uX[1]])
  const D = giao(A, [A[0] + w[0], A[1] + w[1]], B, C)
  // E: giao điểm thứ hai của AD với đường tròn
  const sE = -2 * ((A[0] - O[0]) * w[0] + (A[1] - O[1]) * w[1])
  const E = [A[0] + sE * w[0], A[1] + sE * w[1]]
  const I = giao(A, C, B, E)
  const F = giao(D, I, A, B)                                 // chân của DI trên AB (không đặt tên)
  const h = boHinh({ mau: XANH })
  h.cung(O, s, Math.PI, 2 * Math.PI)                         // nửa đường tròn phía trên (y màn hình hướng xuống)
  h.doan(A, B).doan(A, Ax).doan(A, C).doan(B, D).doan(A, D).doan(B, E).doan(D, F)
  h.doan(O, E, { mau: DO, dut: true })
  // ý d: cung AF của đường tròn (B; BA), BF ⊥ AB (lời giải dựng F)
  const Fd = X(1, 2)
  const cungAF = []
  for (let i = 0; i <= 60; i++) { const g = Math.PI + (i / 60) * Math.PI / 2; cungAF.push([B[0] + 2 * s * Math.cos(g), B[1] + 2 * s * Math.sin(g)]) }
  h.duong(cungAF, { mau: DO, dut: true })
  h.doan(B, Fd, { mau: DO, dut: true })
  vuong(h, B, Fd, A, DO)
  h.diem(Fd, 'F', { huong: 45 })
  vuong(h, A, Ax, B)                                         // Ax là tiếp tuyến ⇒ Ax ⊥ AB (đề cho)
  cungGoc(h, A, C, D, 30); cungGoc(h, A, D, Ax, 36)           // AD là phân giác góc CAx (đề cho)
  h.diem(A, 'A', { huong: -135 }).diem(B, 'B', { huong: -45 }).diem(C, 'C', { huong: 60 })
    .diem(D, 'D', { huong: 100 }).diem(E, 'E', { huong: 120 }).diem(I, 'I', { huong: -20 }).diem(O, 'O', { huong: -90 })
  h.ten(Ax, 'x', { huong: 135 })
  return h.svg([30, -62, 300, 300], 380, O, 16)
}

// ---------- Bài 27: tam giác đều ABC nội tiếp (O), P trên cung BC không chứa A ----------
function b27() {
  const R = 112, O = [180, 140]
  const P3 = (g) => [O[0] + R * Math.cos(g * d2r), O[1] - R * Math.sin(g * d2r)]
  const A = P3(90), B = P3(210), C = P3(330), P = P3(258)
  const Q = giao(P, A, B, C)
  const uPA = donVi(P, A), pb = Math.hypot(B[0] - P[0], B[1] - P[1])
  const D = [P[0] + uPA[0] * pb, P[1] + uPA[1] * pb]          // PD = PB
  const h = boHinh({ mau: XANH })
  h.duongTron(O, R)
  h.doan(A, B).doan(B, C).doan(C, A).doan(P, A).doan(P, B).doan(P, C)
  h.doan(B, D, { mau: DO, dut: true })
  gach(h, A, B, 1); gach(h, B, C, 1); gach(h, C, A, 1)       // ABC đều (đề cho)
  gach(h, P, B, 2); gach(h, P, D, 2)                         // PD = PB (đề cho)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 190 }).diem(C, 'C', { huong: 10 }).diem(P, 'P', { huong: -90 })
    .diem(Q, 'Q', { huong: 20 }).diem(D, 'D', { huong: 40 }).diem(O, 'O', { huong: 150 })
  return h.svg([40, 10, 280, 270], 380, O, 16)
}

// ---------- Bài 28: (O) đường kính AB, MN ⊥ AB tại H, C = AN ∩ BM, CK ⊥ AB, D = CK ∩ BN ----------
function b28() {
  const s = 115, O = [255, 150]
  const X = (x, y) => [O[0] + s * x, O[1] - s * y]
  const t = 135 * d2r
  const A = X(-1, 0), B = X(1, 0), M = X(Math.cos(t), Math.sin(t)), N = X(Math.cos(t), -Math.sin(t))
  const H = X(Math.cos(t), 0)
  const C = giao(A, N, B, M), K = [C[0], A[1]], D = giao(C, K, B, N)
  const I = giua(A, C)
  const h = boHinh({ mau: XANH })
  h.duongTron(O, s)
  h.doan(A, B).doan(M, N).doan(C, N).doan(C, B).doan(B, D).doan(C, D)
  h.doan(A, M, { mau: DO, dut: true }).doan(O, M, { mau: DO, dut: true }).doan(K, M, { mau: DO, dut: true }).doan(K, N, { mau: DO, dut: true })
  vuong(h, H, B, M); vuong(h, K, B, C)                       // MN ⊥ AB, CK ⊥ AB (đề cho)
  h.diem(A, 'A', { huong: -125 }).diem(B, 'B', { huong: -20 }).diem(M, 'M', { huong: 60 }).diem(N, 'N', { huong: -50 })
    .diem(H, 'H', { huong: -90 }).diem(O, 'O', { huong: -90 }).diem(C, 'C', { huong: 120 })
    .diem(K, 'K', { huong: -135 }).diem(D, 'D', { huong: -120 }).diem(I, 'I', { huong: 160 })
  return h.svg([60, 12, 340, 276], 380, O, 15)
}

export const HINH = { 'g-h3-b26': b26(), 'g-h3-b27': b27(), 'g-h3-b28': b28() }
