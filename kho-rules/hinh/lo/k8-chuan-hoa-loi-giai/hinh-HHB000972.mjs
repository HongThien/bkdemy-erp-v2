// Hình riêng từng ý — HHB000972 (△ABC; M ∈ AB; MN ∥ BC, N ∈ AC; NP ∥ AB, P ∈ BC; D đối xứng M qua A, DE ∥ BC, E ∈ tia đối của tia AC).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const lech = (p, q, t) => [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]

// Toạ độ toán (y hướng lên): B(0;0) C(5,2;0) A(1,8; 3,2) — tam giác lệch; AM/AB = AN/AC = 0,4
const S = 52, X0 = 30, Y0 = 80 + 4.6 * 52 - 3.2 * 52
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const B = pt(0, 0), C = pt(5.2, 0), A = pt(1.8, 3.2)
const r = 0.4
const M = lech(A, B, r), N = lech(A, C, r), P = lech(B, C, r)
const D = [2 * A[0] - M[0], 2 * A[1] - M[1]], E = [2 * A[0] - N[0], 2 * A[1] - N[1]]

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
const tamGiac = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }) }

// a) BMNP là hình bình hành — bốn cạnh đỏ; MN ∥ BP, NP ∥ BM (gạch song song)
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(M, N).doan(N, P)
  h.doan(B, M, { mau: DO, day: 2.6 }).doan(M, N, { mau: DO, day: 2.6 }).doan(N, P, { mau: DO, day: 2.6 }).doan(P, B, { mau: DO, day: 2.6 })
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 210 }).diem(C, 'C', { huong: -20 }).diem(M, 'M', { huong: 150 })
    .diem(N, 'N', { huong: 50 }).diem(P, 'P', { huong: -90 })
  return xong(h, [A, B, C])
}

// b) AM/AB = AN/AC = MN/BC — MN đỏ; BP = MN gạch đỏ (chứng minh qua hình bình hành BMNP)
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(N, P)
  h.doan(M, N, { mau: DO, day: 2.8 }).doan(B, P, { mau: DO, day: 2.8 })
  gach(h, M, N, 1, DO); gach(h, B, P, 1, DO)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 210 }).diem(C, 'C', { huong: -20 }).diem(M, 'M', { huong: 150 })
    .diem(N, 'N', { huong: 50 }).diem(P, 'P', { huong: -90 })
  return xong(h, [A, B, C])
}

// c) AD/AB = AE/AC = DE/BC — DE đỏ; △ADE = △AMN (AD = AM, AE = AN, DE = MN gạch)
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, D).doan(A, E).doan(D, E, { mau: DO, day: 2.8 }).doan(M, N, { day: 2 })
  gach(h, A, D, 1, DO); gach(h, A, M, 1, DO); gach(h, A, E, 2, DO); gach(h, A, N, 2, DO); gach(h, D, E, 3, DO); gach(h, M, N, 3, DO)
  h.diem(A, 'A', { huong: 0 }).diem(B, 'B', { huong: 210 }).diem(C, 'C', { huong: -20 }).diem(M, 'M', { huong: 150 })
    .diem(N, 'N', { huong: 40 }).diem(D, 'D', { huong: 150 }).diem(E, 'E', { huong: 30 })
  return xong(h, [A, B, C, D, E])
}

export const HINH = { HHC017308: yA(), HHC017309: yB(), HHC017310: yC() }
