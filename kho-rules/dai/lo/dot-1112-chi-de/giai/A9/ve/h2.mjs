// Hình giải khúc h2 của A9-HK1 (Bài 23, 24, 25). Chạy: node kho-rules/dai/lo/dot-1112-chi-de/giai/xuat-hinh.mjs A9 A9-HK1 h2
// Chép khung từ giai/A7/ve/mau.mjs. Toạ độ TÍNH từ dữ kiện (tiếp tuyến, trung điểm, giao điểm), y màn hình hướng xuống.
import { boHinh } from '../../../../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const gach = (h, p, q, n = 1, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
// góc vuông tại p, hai cạnh hướng về q1, q2
const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 10
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
// toạ độ toán (y lên) -> màn hình
const cv = (ox, oy, R) => (x, y) => [ox + R * x, oy - R * y]

// ---------- Bài 23: (O) đường kính AB, tiếp tuyến Ax, By, tiếp tuyến tại M cắt Ax tại C, By tại D; E = AM ∩ OC, F = BM ∩ OD
function bai23() {
  const R = 1, th = 128 * Math.PI / 180, s = Math.sin(th), c = Math.cos(th)
  const P = cv(215, 195, 85)
  const A = P(-R, 0), B = P(R, 0), O = P(0, 0), M = P(c, s)
  const C = P(-R, (1 + c) / s), D = P(R, (1 - c) / s)
  const E = giua(A, M), F = giua(M, B)
  const I = giua(O, C), J = giua(O, D)                                     // trung điểm OC, OD (câu c, d)
  const h = boHinh({ mau: XANH })
  h.duongTron(O, 85)
  h.doan(A, P(-R, 0.75), { day: 2 }).doan(B, P(R, 2.25), { day: 2 })   // Ax, By
  h.doan(A, B).doan(C, D, { day: 2 })                                     // đường kính, tiếp tuyến CD
  h.doan(O, M).doan(O, C).doan(O, D).doan(A, M).doan(M, B)
  vuong(h, A, B, P(-R, 1)); vuong(h, B, A, P(R, 1))
  vuong(h, M, O, C)
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -45 }).diem(O, 'O', { huong: -90 }).diem(M, 'M', { huong: 80 })
  h.diem(C, 'C', { huong: 150 }).diem(D, 'D', { huong: 30 }).diem(E, 'E', { huong: 90 }).diem(F, 'F', { huong: 0 })
  h.diem(I, 'I', { huong: -90 }).diem(J, 'J', { huong: 180 })
  h.ten(P(-R, 0.75), 'x', { huong: 150 }).ten(P(R, 2.25), 'y', { huong: 30 })
  return h.svg([10, -15, 410, 310], 420, [215, 195], 16)
}

// ---------- Bài 24: (O;R) đường kính AB, AC = R, I trung điểm AC, OI cắt Ax tại M, BC cắt Ax tại Q
function bai24() {
  const P = cv(215, 150, 85)
  const A = P(-1, 0), B = P(1, 0), O = P(0, 0)
  const C = P(Math.cos(2 * Math.PI / 3), Math.sin(2 * Math.PI / 3))
  const I = giua(A, C), M = P(-1, 1 / Math.sqrt(3)), Q = P(-1, 2 / Math.sqrt(3))
  const h = boHinh({ mau: XANH })
  h.duongTron(O, 85)
  h.doan(A, P(-1, 1.45), { day: 2 })                                       // Ax
  h.doan(A, B).doan(A, C).doan(B, Q).doan(O, C).doan(O, M).doan(M, C)
  vuong(h, A, B, P(-1, 1))
  gach(h, A, I, 1); gach(h, I, C, 1)                                       // I trung điểm AC (đề cho)
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -30 }).diem(O, 'O', { huong: -90 }).diem(C, 'C', { huong: 75 })
  h.diem(I, 'I', { huong: 150 }).diem(M, 'M', { huong: 180 }).diem(Q, 'Q', { huong: 180 })
  h.ten(P(-1, 1.45), 'x', { huong: 120 })
  return h.svg([10, 10, 410, 268], 420, [215, 150], 16)
}

// ---------- Bài 25: nửa (O) đường kính AB = 2R, Ax tiếp tuyến, MC tiếp tuyến, H = OM ∩ AC, CK ⊥ AB, I = MB ∩ CK
function bai25() {
  const m = 1.7, s = m * m + 1, R = 1
  const P = cv(215, 230, 95)
  const A = P(-R, 0), B = P(R, 0), O = P(0, 0), M = P(-R, m)
  const Cx = (m * m - 1) / s, Cy = 2 * m / s
  const C = P(Cx, Cy), K = P(Cx, 0)
  const H = P(-1 / s * R, m / s), I = P(Cx, m / s), N = P(-R / 2, m / 2)   // N trung điểm OM (câu a)
  const h = boHinh({ mau: XANH })
  h.cung(O, 95, Math.PI, 2 * Math.PI)                                  // nửa đường tròn phía trên (y màn hình hướng xuống)
  h.doan(A, B).doan(A, P(-R, 1.9), { day: 2 })                             // đường kính + Ax
  h.doan(O, M).doan(A, C).doan(M, C).doan(M, B).doan(C, K).doan(H, I).doan(O, C)
  vuong(h, A, B, M); vuong(h, C, M, O); vuong(h, K, A, C)
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -45 }).diem(O, 'O', { huong: -90 }).diem(M, 'M', { huong: 150 })
  h.diem(C, 'C', { huong: 70 }).diem(K, 'K', { huong: -90 }).diem(H, 'H', { huong: 150 }).diem(I, 'I', { huong: -10 }).diem(N, 'N', { huong: 200 })
  h.ten(P(-R, 1.9), 'x', { huong: 120 })
  return h.svg([10, 20, 410, 262], 420, [215, 190], 16)
}

export const HINH = { 'g-h2-b23': bai23(), 'g-h2-b24': bai24(), 'g-h2-b25': bai25() }
