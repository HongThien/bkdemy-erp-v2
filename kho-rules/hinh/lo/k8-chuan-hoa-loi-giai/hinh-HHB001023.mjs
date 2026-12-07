// Hình riêng từng ý — HHB001023 (hình vuông ABCD; M trên BD, MB<MD; MN ⊥ AB, MP ⊥ AD; Q = PM ∩ BC; AE ⊥ QN).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const chan = (p, a, b) => { const u = donVi(a, b), t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]; return [a[0] + u[0] * t, a[1] + u[1] * t] }

// hình vuông cạnh 240 px, y màn hình hướng xuống; M chia BD theo tỉ số BM = 0,3 BD (MB < MD)
const A = [40, 280], B = [280, 280], C = [280, 40], D = [40, 40]
const M = [B[0] + 0.3 * (D[0] - B[0]), B[1] + 0.3 * (D[1] - B[1])]
const N = [M[0], A[1]], P = [A[0], M[1]], Q = [B[0], M[1]]
const E = chan(A, Q, N), I = giua(A, Q)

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
const vuongABCD = (h) => h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }).doan(B, D)
const tenGoc = (h) => h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -45 }).diem(C, 'C', { huong: 60 }).diem(D, 'D', { huong: 120 })
const xong = (h, day = A[1]) => h.svg([10, 14, 300, day + 30 - 14], 340, [160, (14 + day + 30) / 2], 15)

// a) ANMP, ABQP là hình chữ nhật — hai tứ giác tô đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  vuongABCD(h)
  h.doan(P, Q, { mau: DO, day: 2.4 }).doan(Q, B, { mau: DO, day: 2.4 }).doan(A, B, { mau: DO, day: 2.4 }).doan(A, P, { mau: DO, day: 2.4 })
  h.doan(M, N, { mau: DO, day: 2.4 })
  vuong(h, N, A, M); vuong(h, P, A, M)
  tenGoc(h)
  h.diem(M, 'M', { huong: 60 }).diem(N, 'N', { huong: -90 }).diem(P, 'P', { huong: 180 }).diem(Q, 'Q', { huong: 0 })
  return xong(h)
}

// b) BQMN là hình vuông — tứ giác đỏ, NB = NM gạch
function yB() {
  const h = boHinh({ mau: XANH })
  vuongABCD(h)
  h.doan(P, M)
  h.doan(B, Q, { mau: DO, day: 2.4 }).doan(Q, M, { mau: DO, day: 2.4 }).doan(M, N, { mau: DO, day: 2.4 }).doan(N, B, { mau: DO, day: 2.4 })
  vuong(h, N, B, M); vuong(h, Q, M, B)
  gach(h, N, B, 1, DO); gach(h, N, M, 1, DO)
  tenGoc(h)
  h.diem(M, 'M', { huong: 120 }).diem(N, 'N', { huong: -90 }).diem(P, 'P', { huong: 180 }).diem(Q, 'Q', { huong: 0 })
  return xong(h)
}

// c) BEP vuông tại E — BE, PE và góc vuông tại E đỏ; AQ, BP, EI (đường phụ) đỏ nét đứt
function yC() {
  const h = boHinh({ mau: XANH })
  vuongABCD(h)
  h.doan(P, Q).doan(M, N).doan(Q, E).doan(A, E)
  vuong(h, E, A, Q)
  h.doan(A, Q, { mau: DO, dut: true, day: 1.8 }).doan(B, P, { mau: DO, dut: true, day: 1.8 }).doan(E, I, { mau: DO, dut: true, day: 1.8 })
  h.doan(B, E, { mau: DO, day: 2.4 }).doan(P, E, { mau: DO, day: 2.4 })
  tenGoc(h)
  h.diem(M, 'M', { huong: 60 }).diem(N, 'N', { huong: 60 }).diem(P, 'P', { huong: 180 }).diem(Q, 'Q', { huong: 0 })
    .diem(E, 'E', { huong: -90 }).diem(I, 'I', { huong: 90 })
  return xong(h, E[1])
}

export const HINH = { HHC017489: yA(), HHC017490: yB(), HHC017491: yC() }
