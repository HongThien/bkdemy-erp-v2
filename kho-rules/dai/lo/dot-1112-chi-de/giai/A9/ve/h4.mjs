// Hình giải khúc h4 — A9-HK1: Bài 29, Bài 30, Bài 31, Đề ôn Câu 11. Một câu một hình, đủ mọi điểm của cả bài.
// Chạy: node kho-rules/dai/lo/dot-1112-chi-de/giai/xuat-hinh.mjs A9 A9-HK1 h4
import { boHinh } from '../../../../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f'
const add = (p, q) => [p[0] + q[0], p[1] + q[1]]
const sub = (p, q) => [p[0] - q[0], p[1] - q[1]]
const mul = (p, k) => [p[0] * k, p[1] * k]
const dot = (p, q) => p[0] * q[0] + p[1] * q[1]
const cr = (p, q) => p[0] * q[1] - p[1] * q[0]
const dai = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1])
const giua = (p, q) => mul(add(p, q), 0.5)
const donVi = (p, q) => { const d = dai(p, q); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const chan = (p, a, b) => { const u = sub(b, a); return add(a, mul(u, dot(sub(p, a), u) / dot(u, u))) }
const giao = (a, b, c, e) => { const r = sub(b, a), s = sub(e, c); return add(a, mul(r, cr(sub(c, a), s) / cr(r, s))) }
// giao điểm thứ hai của đường thẳng qua p (p thuộc đường tròn tâm c) với đường tròn, hướng dir
const lai = (p, dir, c) => { const u = mul(dir, 1 / Math.hypot(...dir)); return add(p, mul(u, -2 * dot(sub(p, c), u))) }
// gạch đánh dấu đoạn bằng nhau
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

// ---------- Bài 29 ----------
function b29() {
  const k = 120, X0 = 250, Y0 = 250                       // toạ độ toán (y lên) → màn hình
  const S = (p) => [X0 + k * p[0], Y0 - k * p[1]]
  const B = [-1.2, 0], C = [1.2, 0], A = [0, 1.8]          // cân tại A, góc A nhọn
  const O = giua(A, B), D = lai(B, sub(C, B), O), E = lai(A, sub(C, A), O)
  const r = dai(A, B) / 2
  const s = { A: S(A), B: S(B), C: S(C), D: S(D), E: S(E), O: S(O) }
  const h = boHinh({ mau: XANH })
  h.duongTron(s.O, r * k, { day: 1.6 })
  h.doan(s.A, s.B, { day: 2 }).doan(s.B, s.C, { day: 2 }).doan(s.A, s.C, { day: 2 })
  h.doan(s.O, s.D, { dut: true }).doan(s.O, s.E, { dut: true })
  // cân tại A (đề cho): đánh dấu hai góc đáy B, C bằng nhau (O là trung điểm AB nên không gạch trên AB)
  const gB = Math.atan2(s.A[1] - s.B[1], s.A[0] - s.B[0]), gC = Math.atan2(s.A[1] - s.C[1], s.A[0] - s.C[0])
  h.cung(s.B, 24, gB, 0, { day: 1.3 }); h.cung(s.C, 24, -Math.PI, gC, { day: 1.3 })
  h.diem(s.A, 'A', { huong: 90 }).diem(s.B, 'B', { huong: 225 }).diem(s.C, 'C', { huong: -45 })
  h.diem(s.D, 'D', { huong: -90 }).diem(s.E, 'E', { huong: 20 }).diem(s.O, 'O', { huong: 180 })
  return h.svg([10, 10, 420, 290], 450, [s.O[0] + 40, 150], 16)
}

// ---------- Bài 30 ----------
function b30() {
  const k = 130, X0 = 150, Y0 = 170
  const S = (p) => [X0 + k * p[0], Y0 - k * p[1]]
  const P = (g) => [Math.cos(g * Math.PI / 180), Math.sin(g * Math.PI / 180)]
  const A = P(90), B = P(205), C = P(-25), M = P(15), O = [0, 0]   // M thuộc cung nhỏ AC
  const N = giao(A, M, B, C)
  const D = P(270), H = giao(A, D, B, C)                       // AD đường kính (vẽ thêm), H = AO ∩ BC
  const s = { A: S(A), B: S(B), C: S(C), M: S(M), N: S(N), O: S(O), D: S(D), H: S(H) }
  const h = boHinh({ mau: XANH })
  h.duongTron(s.O, k, { day: 1.6 })
  h.doan(s.A, s.B, { day: 2 }).doan(s.A, s.C, { day: 2 }).doan(s.B, s.N, { day: 2 }).doan(s.A, s.N, { day: 2 })
  h.doan(s.A, s.D, { dut: true }).doan(s.B, s.D, { dut: true }).doan(s.M, s.D, { dut: true }).doan(s.M, s.C, { dut: true })
  gach(h, s.A, s.B, 1); gach(h, s.A, s.C, 1)               // AB = AC (đề cho)
  h.diem(s.A, 'A', { huong: 90 }).diem(s.B, 'B', { huong: 200 }).diem(s.C, 'C', { huong: -70 })
  h.diem(s.M, 'M', { huong: 60 }).diem(s.N, 'N', { huong: 0 }).diem(s.O, 'O', { huong: 180 })
  h.diem(s.D, 'D', { huong: -90 }).diem(s.H, 'H', { huong: 225 })
  return h.svg([5, 5, 500, 345], 520, [s.O[0], s.O[1]], 16)
}

// ---------- Bài 31 ----------
function b31() {
  const k = 1.8, X0 = 250, Y0 = 280
  const S = (p) => [X0 + k * p[0], Y0 - k * p[1]]
  const R = 100, O = [0, 0], B = [-R, 0], C = [R, 0]
  const th = 112 * Math.PI / 180
  const A = [R * Math.cos(th), R * Math.sin(th)]                      // AB < AC
  const tt = [-A[1], A[0]]
  const D = giao(A, add(A, tt), B, add(B, [0, 1]))
  const E = giao(C, A, B, add(B, [0, 1]))
  const H = chan(A, B, C), I = giua(A, C), K = giao(O, D, A, B), G = giao(C, D, A, H), P = giua(D, O)
  const s = { A: S(A), B: S(B), C: S(C), D: S(D), E: S(E), H: S(H), I: S(I), K: S(K), G: S(G), O: S(O), P: S(P) }
  const x = S([-R, 146])
  const h = boHinh({ mau: XANH })
  h.cung(s.O, R * k, Math.PI, 2 * Math.PI, { day: 2 })               // nửa đường tròn phía trên
  h.doan(s.B, s.C, { day: 2 }).doan(s.B, x, { day: 2 })               // đường kính BC, tia Bx
  h.doan(s.A, s.D, { day: 2 }).doan(s.C, s.E, { day: 2 })            // tiếp tuyến AD, tia CA cắt Bx tại E
  h.doan(s.O, s.A).doan(s.O, s.D).doan(s.A, s.B).doan(s.A, s.H).doan(s.K, s.I).doan(s.C, s.D)
  vuong(h, s.B, s.C, x); vuong(h, s.A, s.D, s.O); vuong(h, s.H, s.A, s.C)   // gt: tiếp tuyến ⊥ bán kính, AH ⊥ BC
  gach(h, s.A, s.I, 1); gach(h, s.I, s.C, 1)                           // I là trung điểm AC (đề cho)
  h.ten(x, 'x', { huong: 0 })
  h.diem(s.A, 'A', { huong: 135 }).diem(s.B, 'B', { huong: 225 }).diem(s.C, 'C', { huong: -45 })
  h.diem(s.D, 'D', { huong: 180 }).diem(s.E, 'E', { huong: 180 }).diem(s.H, 'H', { huong: -90 })
  h.diem(s.I, 'I', { huong: 60 }).diem(s.K, 'K', { huong: 200 }).diem(s.G, 'G', { huong: 80 }).diem(s.O, 'O', { huong: -90 }).diem(s.P, 'P', { huong: 120 })
  return h.svg([10, 5, 470, 305], 500, [X0, Y0 - 100], 16)
}

// ---------- Đề ôn Câu 11 ----------
function c11() {
  const k = 1.15, X0 = 140, Y0 = 250
  const S = (p) => [X0 + k * p[0], Y0 - k * p[1]]
  const A = [0, 0], B = [0, 200], C = [150, 0]                          // vuông tại A: AB đứng, AC ngang
  const O = giua(A, B), r = 100
  const H = chan(A, B, C)
  const M = chan(A, O, C), D = add(A, mul(sub(M, A), 2))                // AD ⊥ OC, D thuộc (O)
  const K = chan(D, A, B), I = giao(D, K, B, C), E = giao(B, D, A, C)
  const s = { A: S(A), B: S(B), C: S(C), O: S(O), H: S(H), M: S(M), D: S(D), K: S(K), I: S(I), E: S(E) }
  const h = boHinh({ mau: XANH })
  h.duongTron(s.O, r * k, { day: 1.6 })
  h.doan(s.A, s.B, { day: 2 }).doan(s.B, s.C, { day: 2 }).doan(s.A, s.C, { day: 2 }).doan(s.C, s.E, { day: 2 })
  h.doan(s.A, s.H).doan(s.O, s.C).doan(s.A, s.D).doan(s.C, s.D).doan(s.D, s.K)
  h.doan(s.B, s.D, { dut: true }).doan(s.D, s.E, { dut: true })
  vuong(h, s.A, s.B, s.C); vuong(h, s.K, s.B, s.D); vuong(h, s.M, s.A, s.C)   // gt: góc A vuông, DK ⊥ AB, AD ⊥ OC
  h.diem(s.A, 'A', { huong: 225 }).diem(s.B, 'B', { huong: 100 }).diem(s.C, 'C', { huong: -60 })
  h.diem(s.O, 'O', { huong: 180 }).diem(s.H, 'H', { huong: 0 }).diem(s.M, 'M', { huong: -70 })
  h.diem(s.D, 'D', { huong: 60 }).diem(s.K, 'K', { huong: 180 }).diem(s.I, 'I', { huong: 120 }).diem(s.E, 'E', { huong: -60 })
  return h.svg([5, 5, 520, 290], 540, [s.O[0] + 60, s.O[1]], 16)
}

export const HINH = { 'g-h4-b29': b29(), 'g-h4-b30': b30(), 'g-h4-b31': b31(), 'g-h4-on-c11': c11() }
