// Hình riêng từng ý — HHB001009 (hình bình hành ABCD; P ∈ AB, Q ∈ CD, BP = DQ; E, F chia BD thành ba phần bằng nhau).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const gach = (h, p, q, n, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}

// Toạ độ toán (y hướng lên): A(0;0) B(3;0) D(1;1,7) C = B + D − A = (4;1,7); BP = DQ = 1,3 ⇒ P(1,7;0) Q(2,3;1,7)
const S = 80, X0 = 40, Y0 = 170
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const A = pt(0, 0), B = pt(3, 0), C = pt(4, 1.7), D = pt(1, 1.7)
const P = pt(1.7, 0), Q = pt(2.3, 1.7)
const O = giua(A, C)
const E = [D[0] + (B[0] - D[0]) / 3, D[1] + (B[1] - D[1]) / 3], F = [D[0] + 2 * (B[0] - D[0]) / 3, D[1] + 2 * (B[1] - D[1]) / 3]
const M = giua(A, D), N = giua(B, C)
const hbh = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const xong = (h) => h.svg([10, 25, 355, 170], 400, [188, 110], 15)
const tenCoBan = (h) => h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 30 }).diem(D, 'D', { huong: 150 })

// a) PBQD là hình bình hành — bốn cạnh PB, BQ, QD, DP đỏ; BP = DQ gạch
function yA() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  h.doan(P, B, { mau: DO, day: 2.6 }).doan(B, Q, { mau: DO, day: 2.6 }).doan(Q, D, { mau: DO, day: 2.6 }).doan(D, P, { mau: DO, day: 2.6 })
  gach(h, P, B, 2); gach(h, D, Q, 2)
  tenCoBan(h).diem(P, 'P', { huong: -90 }).diem(Q, 'Q', { huong: 90 })
  return xong(h)
}

// b) E trọng tâm △ADC, AE ∥ CF — AE, CF đỏ; DE = EF = FB, OE = OF gạch
function yB() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  h.doan(A, C, { day: 2 }).doan(B, D, { day: 2 })
  h.doan(A, E, { mau: DO, day: 2.6 }).doan(C, F, { mau: DO, day: 2.6 })
  gach(h, D, E, 1); gach(h, E, F, 1); gach(h, F, B, 1)
  gach(h, E, O, 2, DO); gach(h, O, F, 2, DO); gach(h, A, O, 3); gach(h, O, C, 3)
  tenCoBan(h).diem(E, 'E', { huong: 120 }).diem(F, 'F', { huong: -60 }).diem(O, 'O', { huong: 90 })
  return xong(h)
}

// c) AC, BD, PQ, MN đồng quy tại O — PQ, MN đỏ; AF, CE đường phụ đỏ nét đứt
function yC() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  h.doan(A, C, { day: 2 }).doan(B, D, { day: 2 })
  h.doan(A, N, { mau: DO, dut: true, day: 1.8 }).doan(C, M, { mau: DO, dut: true, day: 1.8 })
  h.doan(P, Q, { mau: DO, day: 2.6 }).doan(M, N, { mau: DO, day: 2.6 })
  gach(h, A, M, 1); gach(h, M, D, 1); gach(h, B, N, 2); gach(h, N, C, 2)
  tenCoBan(h).diem(P, 'P', { huong: -90 }).diem(Q, 'Q', { huong: 90 }).diem(M, 'M', { huong: 160 }).diem(N, 'N', { huong: 20 }).diem(O, 'O', { huong: 270 })
    .diem(E, 'E', { huong: 120 }).diem(F, 'F', { huong: -60 })
  return xong(h)
}

export const HINH = { HHC017443: yA(), HHC017444: yB(), HHC017445: yC() }
