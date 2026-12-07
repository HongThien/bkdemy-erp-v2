// Hình riêng từng ý — HHB001049 (hình bình hành ABCD; K, E ∈ BD, DK = BE; AK cắt CD tại M, CE cắt AB tại N; O = AC ∩ BD).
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
const cat = (P, Q, R, S) => { // giao hai đường thẳng PQ, RS
  const d1 = [Q[0] - P[0], Q[1] - P[1]], d2 = [S[0] - R[0], S[1] - R[1]]
  const t = ((R[0] - P[0]) * d2[1] - (R[1] - P[1]) * d2[0]) / (d1[0] * d2[1] - d1[1] * d2[0])
  return [P[0] + t * d1[0], P[1] + t * d1[1]]
}

// Toạ độ toán (y hướng lên): A(0;0) B(3;0) D(0,7;1,8) C(3,7;1,8); K, E trên DB: DK = BE = 0,3·DB
const S = 90, X0 = 35, Y0 = 190
const pt = ([x, y]) => [X0 + S * x, Y0 - S * y]
const A0 = [0, 0], B0 = [3, 0], D0 = [0.7, 1.8], C0 = [3.7, 1.8]
const K0 = [D0[0] + 0.3 * (B0[0] - D0[0]), D0[1] + 0.3 * (B0[1] - D0[1])], E0 = [D0[0] + 0.7 * (B0[0] - D0[0]), D0[1] + 0.7 * (B0[1] - D0[1])]
const M0 = cat(A0, K0, C0, D0), N0 = cat(C0, E0, A0, B0)
const [A, B, C, D, K, E, M, N] = [A0, B0, C0, D0, K0, E0, M0, N0].map(pt)
const O = giua(A, C)
const hbh = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const xong = (h) => h.svg([5, 15, 380, 195], 420, [195, 112], 15)
const ten = (h) => h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 30 }).diem(D, 'D', { huong: 150 })
  .diem(K, 'K', { huong: 100 }).diem(E, 'E', { huong: -80 })

// a) △ADK = △CBE — hai tam giác tô đỏ; AD = CB, DK = BE gạch
function yA() {
  const h = boHinh({ mau: XANH })
  hbh(h); h.doan(B, D, { day: 2 })
  h.doan(A, K, { mau: DO, day: 2.6 }).doan(C, E, { mau: DO, day: 2.6 })
  h.doan(A, D, { mau: DO, day: 2.6 }).doan(B, C, { mau: DO, day: 2.6 }).doan(D, K, { mau: DO, day: 2.6 }).doan(B, E, { mau: DO, day: 2.6 })
  gach(h, A, D, 2, DO); gach(h, B, C, 2, DO); gach(h, D, K, 1, DO); gach(h, B, E, 1, DO)
  ten(h)
  return xong(h)
}

// b) AKCE là hình bình hành — AK, KC... bốn cạnh AK, KC, CE, EA đỏ; AK = CE gạch
function yB() {
  const h = boHinh({ mau: XANH })
  hbh(h); h.doan(B, D, { day: 2 })
  h.doan(A, K, { mau: DO, day: 2.6 }).doan(K, C, { mau: DO, day: 2.6 }).doan(C, E, { mau: DO, day: 2.6 }).doan(E, A, { mau: DO, day: 2.6 })
  gach(h, A, K, 2, DO); gach(h, C, E, 2, DO); gach(h, D, K, 1); gach(h, B, E, 1)
  ten(h)
  return xong(h)
}

// c) M, O, N thẳng hàng — MN đỏ qua O; AMCN hình bình hành
function yC() {
  const h = boHinh({ mau: XANH })
  hbh(h); h.doan(B, D, { day: 2 }).doan(A, C, { day: 2 })
  h.doan(A, M).doan(C, N)
  h.doan(M, N, { mau: DO, day: 2.6 }).doan(A, N, { day: 2 }).doan(M, C, { day: 2 })
  gach(h, M, O, 2, DO); gach(h, O, N, 2, DO); gach(h, A, O, 1); gach(h, O, C, 1)
  ten(h).diem(M, 'M', { huong: 90 }).diem(N, 'N', { huong: -90 }).diem(O, 'O', { huong: 270, mau: DO })
  return xong(h)
}

export const HINH = { HHC017571: yA(), HHC017572: yB(), HHC017573: yC() }
