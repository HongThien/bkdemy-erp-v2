// Hình riêng từng ý — HHB000978 (△ABC vuông tại A; M trung điểm BC; D, E hình chiếu của M trên AB, AC; P, Q trung điểm BM, MC).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ toán (y hướng lên): A(0;0) B(2,6;0) C(0;1,8) — vuông tại A, AB ≠ AC
const S = 100, X0 = 60, Y0 = 170
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const A = pt(0, 0), B = pt(2.6, 0), C = pt(0, 1.8)
const M = giua(B, C), D = pt(1.3, 0), E = pt(0, 0.9), P = giua(B, M), Q = giua(M, C)

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 10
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
const xong = (h, ps) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const ds = [A, B, C]
const tamGiac = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }) }
const tenCoBan = (h) => h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -20 }).diem(C, 'C', { huong: 90 })

// a) ADME là hình chữ nhật — bốn cạnh đỏ; góc vuông tại A, D, E (xanh) và tại M (đỏ, vừa chứng minh)
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(M, D, { mau: DO, day: 2.6 }).doan(M, E, { mau: DO, day: 2.6 }).doan(A, D, { mau: DO, day: 2.6 }).doan(A, E, { mau: DO, day: 2.6 })
  vuong(h, A, B, C); vuong(h, D, A, M); vuong(h, E, A, M); vuong(h, M, D, E, DO)
  tenCoBan(h).diem(M, 'M', { huong: 45 }).diem(D, 'D', { huong: -90 }).diem(E, 'E', { huong: 180 })
  return xong(h, ds)
}

// b) DE = BC/2 — D, E trung điểm AB, AC (gạch); DE đỏ
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(M, D).doan(M, E)
  h.doan(D, E, { mau: DO, day: 2.6 })
  gach(h, A, D, 1); gach(h, D, B, 1); gach(h, A, E, 2); gach(h, E, C, 2); gach(h, B, M, 3); gach(h, M, C, 3)
  vuong(h, D, A, M); vuong(h, E, A, M)
  tenCoBan(h).diem(M, 'M', { huong: 45 }).diem(D, 'D', { huong: -90 }).diem(E, 'E', { huong: 180 })
  return xong(h, ds)
}

// c) DPQE là hình bình hành — bốn cạnh đỏ; AM nét đứt đỏ (DP ∥ EQ ∥ AM); P, Q trung điểm BM, MC
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, M, { mau: DO, dut: true, day: 1.8 }).doan(M, D).doan(M, E)
  h.doan(D, P, { mau: DO, day: 2.6 }).doan(P, Q, { mau: DO, day: 2.6 }).doan(Q, E, { mau: DO, day: 2.6 }).doan(E, D, { mau: DO, day: 2.6 })
  gach(h, A, D, 1); gach(h, D, B, 1); gach(h, A, E, 2); gach(h, E, C, 2)
  gach(h, B, P, 3); gach(h, P, M, 3); gach(h, M, Q, 4); gach(h, Q, C, 4)
  tenCoBan(h).diem(M, 'M', { huong: 45 }).diem(D, 'D', { huong: -90 }).diem(E, 'E', { huong: 180 }).diem(P, 'P', { huong: 10 }).diem(Q, 'Q', { huong: 60 })
  return xong(h, ds)
}

export const HINH = { HHC017331: yA(), HHC017332: yB(), HHC017333: yC() }
