// Hình riêng từng ý — HHB000976 (tam giác ABC cân tại A, đường cao AM; N trung điểm AC; N trung điểm MD; O trung điểm AM;
// I = BD ∩ AC; E hình chiếu của N trên BC). Luật như HHB000941: điều vừa chứng minh ĐỎ, đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const cat = (p1, p2, p3, p4) => { // giao hai đường thẳng p1p2, p3p4
  const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0])
  const a = p1[0] * p2[1] - p1[1] * p2[0], b = p3[0] * p4[1] - p3[1] * p4[0]
  return [(a * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b) / d, (a * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b) / d]
}

// cân tại A (đúng giả thiết): B(0;0) C(12;0) A(6;9) — đơn vị 20 px
const B = [30, 240], C = [270, 240], M = giua(B, C), A = [M[0], 60]
const N = giua(A, C), D = [2 * N[0] - M[0], 2 * N[1] - M[1]], O = giua(A, M)
const I = cat(B, D, A, C), E = [N[0], M[1]]

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 11
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const gach = (h, p, q, n, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const xong = (h) => h.svg([4, 34, 292, 236], 380, [150, 150], 15 * Math.max(1, 292 / 270))
const ten = (h, them = []) => {
  h.diem(A, 'A', { huong: 120 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -30 }).diem(M, 'M', { huong: -90 })
    .diem(N, 'N', { huong: 0 }).diem(D, 'D', { huong: 45 })
  for (const [p, t, g] of them) h.diem(p, t, { huong: g })
}

// a) ADCM là hình chữ nhật — tứ giác + góc vuông tại M đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, M, { day: 2 })
  h.doan(A, D, { mau: DO, day: 2.4 }).doan(D, C, { mau: DO, day: 2.4 }).doan(C, M, { mau: DO, day: 2.4 }).doan(M, A, { mau: DO, day: 2.4 })
  h.doan(A, C).doan(M, D)
  vuong(h, M, C, A, DO)
  gach(h, A, N, 2); gach(h, N, C, 2); gach(h, M, N, 3); gach(h, N, D, 3)
  ten(h)
  return xong(h)
}

// b) ABMD là hình bình hành, BD đi qua O — tứ giác ABMD + BD đỏ
function yB() {
  const h = boHinh({ mau: XANH })
  h.doan(A, C, { day: 2 }).doan(M, C, { day: 2 }).doan(D, C).doan(M, D)
  h.doan(A, B, { mau: DO, day: 2.4 }).doan(B, M, { mau: DO, day: 2.4 }).doan(M, D, { mau: DO, day: 2.4 }).doan(D, A, { mau: DO, day: 2.4 })
  h.doan(A, M).doan(B, D, { mau: DO, day: 1.8 })
  vuong(h, M, C, A)
  gach(h, B, M, 1); gach(h, M, C, 1); gach(h, A, O, 2); gach(h, O, M, 2)
  ten(h, [[O, 'O', 180]])
  return xong(h)
}

// c) DI = 2/3 OB — I trọng tâm tam giác AMD: hai trung tuyến DO, AN đỏ nét đứt, DI đỏ
function yC() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, D).doan(D, C).doan(A, M).doan(M, D)
  h.doan(B, O).doan(N, C)
  h.doan(A, N, { mau: DO, dut: true, day: 1.8 }).doan(O, I, { mau: DO, dut: true, day: 1.8 })
  h.doan(I, D, { mau: DO, day: 2.6 })
  vuong(h, M, C, A)
  gach(h, A, O, 2); gach(h, O, M, 2); gach(h, M, N, 3); gach(h, N, D, 3)
  ten(h, [[O, 'O', 180], [I, 'I', 160]])
  return xong(h)
}

// d) IN ∥ OE — NE ⊥ BC; OE và IN đỏ
function yD() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, D).doan(D, C).doan(A, M).doan(M, D).doan(B, D)
  h.doan(A, I).doan(N, C).doan(N, E)
  h.doan(I, N, { mau: DO, day: 2.6 }).doan(O, E, { mau: DO, day: 2.4 })
  vuong(h, M, C, A); vuong(h, E, C, N)
  gach(h, A, O, 2); gach(h, O, M, 2); gach(h, A, N, 1); gach(h, N, C, 1)
  ten(h, [[O, 'O', 180], [I, 'I', 160], [E, 'E', -90]])
  return xong(h)
}

export const HINH = { HHC017323: yA(), HHC017324: yB(), HHC017325: yC(), HHC017326: yD() }
