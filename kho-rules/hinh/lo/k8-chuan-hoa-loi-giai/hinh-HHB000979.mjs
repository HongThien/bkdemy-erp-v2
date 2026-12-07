// Hình riêng từng ý — HHB000979 (hình vuông ABCD, M ∈ BC (MB < MC), Ax ⊥ AM cắt CD tại N; BD ∩ MN = Q; AQ ∩ DC = K; P ∈ BD, PM ⊥ BC).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ toán (y hướng lên): A(0;0) B(1;0) C(1;1) D(0;1); BM = m = 0,35 ⇒ M(1;m), N(−m;1) (AN ⊥ AM, DN = BM),
// Q = BD ∩ MN = ((1−m)/2;(1+m)/2), K = AQ ∩ DC = ((1−m)/(1+m);1), P = (1−m;m)
const m = 0.35
const S = 170, X0 = 95, Y0 = 200
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const A = pt(0, 0), B = pt(1, 0), C = pt(1, 1), D = pt(0, 1)
const M = pt(1, m), N = pt(-m, 1), Q = pt((1 - m) / 2, (1 + m) / 2), K = pt((1 - m) / (1 + m), 1), P = pt(1 - m, m)

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 10
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const gach = (h, p, q, n, mau = XANH) => {
  const mm = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [mm[0] + u[0] * t, mm[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const xong = (h, ps) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const vuongHinh = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const tenAB = (h) => h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -45 }).diem(C, 'C', { huong: 45 }).diem(D, 'D', { huong: 100 })

// a) AN = AM — AM, AN đỏ gạch; AB = AD gạch xanh; góc vuông tại A (MAN), B, D
function yA() {
  const h = boHinh({ mau: XANH })
  vuongHinh(h)
  h.doan(D, N, { day: 2 })
  h.doan(A, M, { mau: DO, day: 2.6 }).doan(A, N, { mau: DO, day: 2.6 })
  gach(h, A, M, 2, DO); gach(h, A, N, 2, DO); gach(h, A, B, 1); gach(h, A, D, 1)
  vuong(h, A, M, N); vuong(h, B, A, C); vuong(h, D, A, C)
  tenAB(h).diem(M, 'M', { huong: 0 }).diem(N, 'N', { huong: 180 })
  return xong(h, [A, B, C, D, N])
}

// b) DK/DC = DQ/QB — DK, DQ, QB đỏ; BD, MN, AK đường vẽ thêm trong đề
function yB() {
  const h = boHinh({ mau: XANH })
  vuongHinh(h)
  h.doan(D, N, { day: 2 }).doan(A, N).doan(A, M).doan(M, N).doan(B, D).doan(A, K)
  h.doan(D, K, { mau: DO, day: 2.8 }).doan(D, Q, { mau: DO, day: 2.8 }).doan(Q, B, { mau: DO, day: 2.8 })
  gach(h, A, B, 1); gach(h, D, C, 1)
  tenAB(h).diem(M, 'M', { huong: 0 }).diem(N, 'N', { huong: 180 }).diem(Q, 'Q', { huong: -60 }).diem(K, 'K', { huong: 70 })
  return xong(h, [A, B, C, D, N])
}

// c) PM = BM và NDMP là hình bình hành — bốn cạnh ND, DM, MP, PN đỏ; BM = PM = DN gạch; PM ⊥ BC
function yC() {
  const h = boHinh({ mau: XANH })
  vuongHinh(h)
  h.doan(D, N, { day: 2 }).doan(A, N).doan(A, M).doan(B, D)
  h.doan(N, D, { mau: DO, day: 2.6 }).doan(D, M, { mau: DO, day: 2.6 }).doan(M, P, { mau: DO, day: 2.6 }).doan(P, N, { mau: DO, day: 2.6 })
  gach(h, B, M, 2); gach(h, P, M, 2, DO); gach(h, N, D, 2, DO)
  vuong(h, M, P, B)
  tenAB(h).diem(M, 'M', { huong: 0 }).diem(N, 'N', { huong: 180 }).diem(P, 'P', { huong: 200 })
  return xong(h, [A, B, C, D, N])
}

export const HINH = { HHC017334: yA(), HHC017335: yB(), HHC017336: yC() }
