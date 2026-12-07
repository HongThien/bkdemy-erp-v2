// Hình riêng từng ý — HHB001019 (hình bình hành ABCD, AD = 2AB, góc A = 60°; E, F trung điểm BC, AD; M thuộc tia đối của tia BA, BM = BA).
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
const vuong = (h, p, q1, q2, mau = XANH, k = 10) => {
  const u = donVi(p, q1), v = donVi(p, q2)
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
// cung góc tại V giữa hai tia VP, VQ (cung ngắn)
const goc = (h, V, P, Q, r = 20, mau = XANH) => {
  const a1 = Math.atan2(P[1] - V[1], P[0] - V[0]), a2 = Math.atan2(Q[1] - V[1], Q[0] - V[0])
  let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d <= -Math.PI) d += 2 * Math.PI
  h.cung(V, r, a1, a1 + d, { mau, day: 1.8 })
}

// Toạ độ toán (y hướng lên): AB = 1, AD = 2, ∠A = 60°: A(0;0) B(1;0) D(1;√3) C(2;√3); F, E trung điểm AD, BC; M(2;0) (B trung điểm AM)
const S = 105, X0 = 60, Y0 = 200
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const r3 = Math.sqrt(3)
const A = pt(0, 0), B = pt(1, 0), C = pt(2, r3), D = pt(1, r3), M = pt(2, 0)
const F = giua(A, D), E = giua(B, C)
const I = (() => { // giao AE, BF = tâm hình thoi ABEF
  return giua(A, E)
})()
const hbh = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const xong = (h) => h.svg([20, 5, 285, 230], 380, [165, 120], 15)
const ten = (h) => h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -90 }).diem(C, 'C', { huong: 30 }).diem(D, 'D', { huong: 90 })

// a) AE ⊥ BF — AE, BF đỏ, góc vuông tại giao điểm I; AB = AF = BE gạch
function yA() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  h.doan(A, E, { mau: DO, day: 2.6 }).doan(B, F, { mau: DO, day: 2.6 }).doan(F, E, { day: 2 })
  vuong(h, I, A, B, DO, 9)
  gach(h, A, B, 1); gach(h, A, F, 1); gach(h, B, E, 1); gach(h, F, E, 1); gach(h, F, D, 2); gach(h, E, C, 2)
  ten(h).diem(E, 'E', { huong: 0 }).diem(F, 'F', { huong: 170 }).diem(I, 'I', { huong: 90 })
  return xong(h)
}

// b) BFDC hình thang cân — bốn cạnh BF, FD, DC, CB đỏ; hai góc 60° tại B, C
function yB() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  h.doan(A, F, { day: 2 }).doan(B, F, { mau: DO, day: 2.6 }).doan(F, D, { mau: DO, day: 2.6 }).doan(D, C, { mau: DO, day: 2.6 }).doan(B, C, { mau: DO, day: 2.6 })
  goc(h, B, F, C, 24, DO); goc(h, C, B, D, 24, DO); goc(h, A, B, D, 22); goc(h, F, A, B, 18)
  gach(h, A, B, 1); gach(h, A, F, 1)
  ten(h).diem(F, 'F', { huong: 170 })
  return xong(h)
}

// c) BMCD hình chữ nhật — bốn cạnh BM, MC, CD, DB đỏ; BM = BE = BA gạch, góc vuông tại M
function yC() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  h.doan(B, M, { mau: DO, day: 2.6 }).doan(M, C, { mau: DO, day: 2.6 }).doan(B, D, { mau: DO, day: 2.6 }).doan(M, E, { dut: true, mau: DO, day: 1.8 })
  vuong(h, M, B, C, DO, 10)
  gach(h, A, B, 1); gach(h, B, M, 1); gach(h, B, E, 1); gach(h, E, M, 1)
  goc(h, B, M, C, 22, DO)
  ten(h).diem(M, 'M', { huong: -40 }).diem(E, 'E', { huong: 20 })
  return xong(h)
}

// d) M, E, D thẳng hàng — MD đỏ qua E; E trung điểm của BC và MD
function yD() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  h.doan(B, M).doan(M, C).doan(B, D)
  h.doan(M, D, { mau: DO, day: 2.6 })
  gach(h, B, E, 2); gach(h, E, C, 2); gach(h, M, E, 1, DO); gach(h, E, D, 1, DO)
  ten(h).diem(M, 'M', { huong: -40 }).diem(E, 'E', { huong: 20 })
  return xong(h)
}

export const HINH = { HHC017475: yA(), HHC017476: yB(), HHC017477: yC(), HHC017478: yD() }
