// Hình riêng từng ý — HHB001022 (hình bình hành ABCD, AB = 2BC; M, N trung điểm AB, CD; O = AN ∩ DM; E = BN ∩ CM).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ toán (y hướng lên): A(0;0) B(4;0) D(1;√3) C(5;√3) — AB = 4, BC = AD = 2; M(2;0), N(3;√3); O, E = tâm hai hình thoi AMND, MBCN
const R3 = Math.sqrt(3)
const S = 70, X0 = 40, Y0 = 150
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const A = pt(0, 0), B = pt(4, 0), C = pt(5, R3), D = pt(1, R3), M = pt(2, 0), N = pt(3, R3), O = pt(1.5, R3 / 2), E = pt(3.5, R3 / 2)

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 9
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
const ds = [A, B, C, D]
const hbh = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const ten = (h) => h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -45 }).diem(C, 'C', { huong: 45 }).diem(D, 'D', { huong: 135 })
  .diem(M, 'M', { huong: -90 }).diem(N, 'N', { huong: 90 })

// a) AMCN là hình bình hành — bốn cạnh đỏ; AM = CN gạch
function yA() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  h.doan(M, N)
  h.doan(A, M, { mau: DO, day: 2.6 }).doan(M, C, { mau: DO, day: 2.6 }).doan(C, N, { mau: DO, day: 2.6 }).doan(N, A, { mau: DO, day: 2.6 })
  gach(h, A, M, 2, DO); gach(h, C, N, 2, DO); gach(h, M, B, 2); gach(h, D, N, 2)
  ten(h)
  return xong(h, ds)
}

// b) AMND là hình thoi — bốn cạnh đỏ gạch; AM = BC (= AD) gạch xanh
function yB() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  h.doan(M, N)
  h.doan(A, M, { mau: DO, day: 2.6 }).doan(M, N, { mau: DO, day: 2.6 }).doan(N, D, { mau: DO, day: 2.6 }).doan(D, A, { mau: DO, day: 2.6 })
  gach(h, A, M, 1, DO); gach(h, M, N, 1, DO); gach(h, N, D, 1, DO); gach(h, D, A, 1, DO); gach(h, B, C, 1); gach(h, M, B, 1); gach(h, N, C, 1)
  ten(h)
  return xong(h, ds)
}

// c) MONE là hình chữ nhật — bốn cạnh đỏ; AN ⊥ DM tại O, BN ⊥ CM tại E; góc vuông tại O, E, M
function yC() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  h.doan(M, N).doan(A, N).doan(D, M).doan(B, N).doan(M, C)
  h.doan(M, O, { mau: DO, day: 2.6 }).doan(O, N, { mau: DO, day: 2.6 }).doan(N, E, { mau: DO, day: 2.6 }).doan(E, M, { mau: DO, day: 2.6 })
  vuong(h, O, M, N, DO); vuong(h, E, M, N, DO); vuong(h, M, O, E, DO)
  ten(h).diem(O, 'O', { huong: 150 }).diem(E, 'E', { huong: 30 })
  return xong(h, ds)
}

export const HINH = { HHC017486: yA(), HHC017487: yB(), HHC017488: yC() }
