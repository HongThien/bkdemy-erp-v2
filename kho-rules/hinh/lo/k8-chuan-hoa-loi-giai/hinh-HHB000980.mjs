// Hình riêng từng ý — HHB000980 (hình bình hành ABCD; E, F trung điểm AB, CD; M = AC ∩ DE; N = AC ∩ BF; O = AC ∩ BD).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ toán (y hướng lên): A(0;0) B(4;0) C(5;2) D(1;2); E(2;0) F(3;2); M(5/3;2/3) N(10/3;4/3) (dựng từ giao điểm thật); O(2,5;1)
const S = 62, X0 = 40, Y0 = 150
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const A = pt(0, 0), B = pt(4, 0), C = pt(5, 2), D = pt(1, 2)
const E = pt(2, 0), F = pt(3, 2), M = pt(5 / 3, 2 / 3), N = pt(10 / 3, 4 / 3), O = pt(2.5, 1)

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
const ds = [A, B, C, D]
const hbh = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const tenCoBan = (h) => h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -45 }).diem(C, 'C', { huong: 45 }).diem(D, 'D', { huong: 135 })
  .diem(E, 'E', { huong: -90 }).diem(F, 'F', { huong: 90 })

// a) DEBF là hình bình hành — bốn cạnh đỏ; AE = EB, DF = FC gạch
function yA() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  h.doan(D, E, { mau: DO, day: 2.6 }).doan(E, B, { mau: DO, day: 2.6 }).doan(B, F, { mau: DO, day: 2.6 }).doan(F, D, { mau: DO, day: 2.6 })
  gach(h, A, E, 1); gach(h, F, C, 1); gach(h, E, B, 1, DO); gach(h, D, F, 1, DO)
  tenCoBan(h)
  return xong(h, ds)
}

// b) AM = MN = NC — ba đoạn đỏ gạch; DE, BF cắt AC tại M, N; E, F trung điểm
function yB() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  h.doan(D, E).doan(B, F)
  h.doan(A, M, { mau: DO, day: 2.8 }).doan(M, N, { mau: DO, day: 2.8 }).doan(N, C, { mau: DO, day: 2.8 })
  gach(h, A, M, 1, DO); gach(h, M, N, 1, DO); gach(h, N, C, 1, DO); gach(h, A, E, 2); gach(h, E, B, 2); gach(h, D, F, 3); gach(h, F, C, 3)
  tenCoBan(h).diem(M, 'M', { huong: 100 }).diem(N, 'N', { huong: -80 })
  return xong(h, ds)
}

// c) E, O, F thẳng hàng — EF đỏ qua O; AC, BD cắt nhau tại trung điểm O; DEBF hình bình hành (xanh)
function yC() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  h.doan(D, E).doan(E, B).doan(B, F).doan(F, D).doan(A, C).doan(B, D)
  h.doan(E, F, { mau: DO, day: 2.8 })
  gach(h, B, O, 2); gach(h, O, D, 2); gach(h, E, O, 1, DO); gach(h, O, F, 1, DO)
  tenCoBan(h).diem(O, 'O', { huong: 120 })
  return xong(h, ds)
}

// d) EMFN là hình bình hành — bốn cạnh đỏ; hai đường chéo EF, MN cắt nhau tại trung điểm O
function yD() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  h.doan(D, E).doan(B, F).doan(A, C).doan(E, F, { dut: true })
  h.doan(E, M, { mau: DO, day: 2.6 }).doan(M, F, { mau: DO, day: 2.6 }).doan(F, N, { mau: DO, day: 2.6 }).doan(N, E, { mau: DO, day: 2.6 })
  gach(h, M, O, 2); gach(h, O, N, 2); gach(h, E, O, 1); gach(h, O, F, 1)
  tenCoBan(h).diem(M, 'M', { huong: 100 }).diem(N, 'N', { huong: -80 }).diem(O, 'O', { huong: -20 })
  return xong(h, ds)
}

export const HINH = { HHC017337: yA(), HHC017338: yB(), HHC017339: yC(), HHC017340: yD() }
