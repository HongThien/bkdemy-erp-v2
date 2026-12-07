// Hình riêng từng ý — HHB001050 (hình chữ nhật ABCD, O = AC ∩ BD; M ∈ CD, MO cắt AB tại N; ME ∥ AC cắt AD tại E, NF ∥ AC cắt BC tại F).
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

// Toạ độ toán (y hướng lên): A(0;0) B(3;0) C(3;1,8) D(0;1,8); O(1,5;0,9); M(2,2;1,8) ⇒ N = 2O − M = (0,8;0)
// ME ∥ AC cắt AD (x = 0) tại E(0;0,48); NF ∥ AC cắt BC (x = 3) tại F(3;1,32)
const S = 85, X0 = 40, Y0 = 190
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const A = pt(0, 0), B = pt(3, 0), C = pt(3, 1.8), D = pt(0, 1.8), O = pt(1.5, 0.9)
const M = pt(2.2, 1.8), N = pt(0.8, 0), E = pt(0, 0.48), F = pt(3, 1.32)
const hcn = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const xong = (h) => h.svg([10, 25, 310, 190], 400, [165, 120], 15)
const ten = (h) => h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 30 }).diem(D, 'D', { huong: 150 })
  .diem(M, 'M', { huong: 90 }).diem(N, 'N', { huong: -90 })

// a) BNDM là hình bình hành — BN, ND, DM, MB đỏ; OB = OD, OM = ON gạch
function yA() {
  const h = boHinh({ mau: XANH })
  hcn(h); h.doan(A, C, { day: 2 }).doan(B, D, { day: 2 }).doan(M, N, { day: 2 })
  h.doan(B, N, { mau: DO, day: 2.6 }).doan(N, D, { mau: DO, day: 2.6 }).doan(D, M, { mau: DO, day: 2.6 }).doan(M, B, { mau: DO, day: 2.6 })
  gach(h, O, D, 2, DO); gach(h, O, B, 2, DO); gach(h, O, M, 1, DO); gach(h, O, N, 1, DO)
  ten(h).diem(O, 'O', { huong: 270 })
  return xong(h)
}

// b) O là trung điểm EF — EF đỏ; ME ∥ AC, NF ∥ AC (đường phụ nét đứt); OE = OF gạch
function yB() {
  const h = boHinh({ mau: XANH })
  hcn(h); h.doan(A, C, { day: 2 }).doan(B, D, { day: 2 }).doan(M, N, { day: 2 })
  h.doan(M, E, { mau: DO, dut: true, day: 1.8 }).doan(N, F, { mau: DO, dut: true, day: 1.8 })
  h.doan(E, F, { mau: DO, day: 2.6 })
  gach(h, O, E, 2, DO); gach(h, O, F, 2, DO); gach(h, D, M, 1); gach(h, B, N, 1)
  ten(h).diem(O, 'O', { huong: 270 }).diem(E, 'E', { huong: 180 }).diem(F, 'F', { huong: 0 })
  return xong(h)
}

// c) AC, MN, EF đồng quy tại O — AC, MN, EF đều đi qua O
function yC() {
  const h = boHinh({ mau: XANH })
  hcn(h); h.doan(B, D, { day: 1.8 })
  h.doan(A, C, { mau: DO, day: 2.6 }).doan(M, N, { mau: DO, day: 2.6 }).doan(E, F, { mau: DO, day: 2.6 })
  ten(h).diem(O, 'O', { huong: 270, mau: DO }).diem(E, 'E', { huong: 180 }).diem(F, 'F', { huong: 0 })
  return xong(h)
}

export const HINH = { HHC017574: yA(), HHC017575: yB(), HHC017576: yC() }
