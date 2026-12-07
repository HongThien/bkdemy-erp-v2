// Hình riêng từng ý — HHB001047 (hình bình hành ABCD; AH ⊥ BD, CK ⊥ BD; AH cắt CD tại M, CK cắt AB tại N).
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
const vuong = (h, p, q1, q2, mau = XANH, k = 9) => {
  const u = donVi(p, q1), v = donVi(p, q2)
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const chan = (P, Q, R) => {
  const u = [R[0] - Q[0], R[1] - Q[1]], t = ((P[0] - Q[0]) * u[0] + (P[1] - Q[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1])
  return [Q[0] + t * u[0], Q[1] + t * u[1]]
}
const cat = (P, Q, R, S) => { // giao hai đường thẳng PQ, RS
  const d1 = [Q[0] - P[0], Q[1] - P[1]], d2 = [S[0] - R[0], S[1] - R[1]]
  const t = ((R[0] - P[0]) * d2[1] - (R[1] - P[1]) * d2[0]) / (d1[0] * d2[1] - d1[1] * d2[0])
  return [P[0] + t * d1[0], P[1] + t * d1[1]]
}

// Toạ độ toán (y hướng lên): A(0;0) B(3;0) D(0,7;1,8) C(3,7;1,8)
const S = 90, X0 = 35, Y0 = 190
const pt = ([x, y]) => [X0 + S * x, Y0 - S * y]
const A0 = [0, 0], B0 = [3, 0], D0 = [0.7, 1.8], C0 = [3.7, 1.8]
const H0 = chan(A0, B0, D0), K0 = chan(C0, B0, D0)
const M0 = cat(A0, H0, C0, D0), N0 = cat(C0, K0, A0, B0)
const [A, B, C, D, H, K, M, N] = [A0, B0, C0, D0, H0, K0, M0, N0].map(pt)
const O = giua(A, C)
const hbh = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const xong = (h) => h.svg([5, 15, 380, 195], 420, [195, 112], 15)
const ten = (h) => h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 30 }).diem(D, 'D', { huong: 150 })
  .diem(H, 'H', { huong: 100 }).diem(K, 'K', { huong: -80 })

// a) △AHD = △CKB — hai tam giác vuông tô đỏ; AD = CB gạch
function yA() {
  const h = boHinh({ mau: XANH })
  hbh(h); h.doan(B, D, { day: 2 })
  h.doan(A, H, { mau: DO, day: 2.6 }).doan(C, K, { mau: DO, day: 2.6 })
  h.doan(A, D, { mau: DO, day: 2.6 }).doan(B, C, { mau: DO, day: 2.6 })
  vuong(h, H, A, D, DO); vuong(h, K, C, B, DO)
  gach(h, A, D, 2, DO); gach(h, B, C, 2, DO)
  ten(h)
  return xong(h)
}

// b) AHCK là hình bình hành — AH, HC, CK, KA đỏ; AH = CK gạch
function yB() {
  const h = boHinh({ mau: XANH })
  hbh(h); h.doan(B, D, { day: 2 })
  h.doan(A, H, { mau: DO, day: 2.6 }).doan(H, C, { mau: DO, day: 2.6 }).doan(C, K, { mau: DO, day: 2.6 }).doan(K, A, { mau: DO, day: 2.6 })
  vuong(h, H, A, D); vuong(h, K, C, B)
  gach(h, A, H, 3, DO); gach(h, C, K, 3, DO)
  ten(h)
  return xong(h)
}

// c) AMCN là hình bình hành — AM, MC, CN, NA đỏ
function yC() {
  const h = boHinh({ mau: XANH })
  hbh(h); h.doan(B, D, { day: 2 })
  h.doan(A, M, { mau: DO, day: 2.6 }).doan(M, C, { mau: DO, day: 2.6 }).doan(C, N, { mau: DO, day: 2.6 }).doan(N, A, { mau: DO, day: 2.6 })
  vuong(h, H, A, D); vuong(h, K, C, B)
  ten(h).diem(M, 'M', { huong: 90 }).diem(N, 'N', { huong: -90 })
  return xong(h)
}

// d) AC, BD, MN đồng quy tại O — MN đỏ; O trung điểm AC, BD, MN
function yD() {
  const h = boHinh({ mau: XANH })
  hbh(h); h.doan(B, D, { day: 2 }).doan(A, C, { day: 2 })
  h.doan(A, M).doan(M, C).doan(C, N).doan(N, A)
  h.doan(M, N, { mau: DO, day: 2.6 })
  gach(h, M, O, 2, DO); gach(h, O, N, 2, DO); gach(h, A, O, 1); gach(h, O, C, 1); gach(h, B, O, 3); gach(h, O, D, 3)
  ten(h).diem(M, 'M', { huong: 90 }).diem(N, 'N', { huong: -90 }).diem(O, 'O', { huong: 270, mau: DO })
  return xong(h)
}

export const HINH = { HHC017563: yA(), HHC017564: yB(), HHC017565: yC(), HHC017566: yD() }
