// Hình riêng từng ý — HHB001045 (hình bình hành ABCD; phân giác DM của ∠ADC cắt AB tại M; phân giác BN của ∠ABC cắt CD tại N; O trung điểm MN).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const gach = (h, p, q, n, mau = XANH, pos = 0.5) => {
  const m = [p[0] + (q[0] - p[0]) * pos, p[1] + (q[1] - p[1]) * pos], u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
// n cung đồng tâm đánh dấu góc QPR (toạ độ màn hình), đi theo hướng ngắn
const goc = (h, P, Q, R, r, n = 1, mau = XANH) => {
  const t0 = Math.atan2(Q[1] - P[1], Q[0] - P[0])
  let dt = Math.atan2(R[1] - P[1], R[0] - P[0]) - t0
  while (dt > Math.PI) dt -= 2 * Math.PI
  while (dt <= -Math.PI) dt += 2 * Math.PI
  for (let i = 0; i < n; i++) h.cung(P, r + i * 4, t0, t0 + dt, { mau, day: 1.5 })
}

// ABCD bình hành (AD ≠ AB): A bên trái dưới, D lên trên bên phải. DM phân giác ⇒ AM = AD ⇒ M thuộc AB; BN phân giác ⇒ CN = CB.
const A = [40, 200], B = [250, 200], D = [100, 100], C = [310, 100]
const L = Math.hypot(D[0] - A[0], D[1] - A[1])
const M = [A[0] + L, A[1]], N = [C[0] - L, C[1]], O = giua(M, N)
const xong = (h) => h.svg([6, 66, 320, 166], 340, [175, 150], 16 * 320 / 286)
const hbh = (h) => { h.doan(A, B).doan(B, C).doan(C, D).doan(D, A) }

// a) AM = AD — △AMD cân tại A: AM, AD đỏ (2 gạch); ∠ADM = ∠MDC (1 cung), ∠AMD = ∠MDC so le trong (1 cung đỏ)
function yA() {
  const h = boHinh({ mau: XANH })
  hbh(h); h.doan(D, M).doan(B, N)
  h.doan(A, M, { mau: DO, day: 2.4 }).doan(A, D, { mau: DO, day: 2.4 })
  gach(h, A, M, 2, DO); gach(h, A, D, 2, DO)
  goc(h, D, A, M, 22); goc(h, D, M, C, 22); goc(h, M, A, D, 22, 1, DO)
  h.diem(A, 'A', { huong: 210 }).diem(B, 'B', { huong: -20 }).diem(C, 'C', { huong: 20 }).diem(D, 'D', { huong: 100 })
    .diem(M, 'M', { huong: -90 }).diem(N, 'N', { huong: 90 })
  return xong(h)
}

// b) MBND là hình bình hành — tứ giác MBND đỏ; ∠AMD = ∠ABN (đồng vị, 2 cung); ∠ABN = ∠MDC (2 cung)
function yB() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  h.doan(M, B, { mau: DO, day: 2.4 }).doan(B, N, { mau: DO, day: 2.4 }).doan(N, D, { mau: DO, day: 2.4 }).doan(D, M, { mau: DO, day: 2.4 })
  goc(h, D, A, M, 20, 1)
  goc(h, M, A, D, 20, 2, DO); goc(h, B, A, N, 22, 2, DO); goc(h, D, M, C, 22, 2)
  h.diem(A, 'A', { huong: 210 }).diem(B, 'B', { huong: -20 }).diem(C, 'C', { huong: 20 }).diem(D, 'D', { huong: 100 })
    .diem(M, 'M', { huong: -90 }).diem(N, 'N', { huong: 90 })
  return xong(h)
}

// c) A, O, C thẳng hàng — O là trung điểm MN và BD: OM = ON (1 gạch), OB = OD (2 gạch); AC đỏ qua O (OA = OC, 3 gạch đỏ)
function yC() {
  const h = boHinh({ mau: XANH })
  hbh(h); h.doan(M, B).doan(B, N).doan(N, D).doan(D, M).doan(M, N).doan(B, D)
  h.doan(A, C, { mau: DO, day: 2.4 })
  gach(h, M, O, 1); gach(h, O, N, 1); gach(h, B, O, 2); gach(h, O, D, 2); gach(h, A, O, 3, DO); gach(h, O, C, 3, DO)
  h.diem(A, 'A', { huong: 210 }).diem(B, 'B', { huong: -20 }).diem(C, 'C', { huong: 20 }).diem(D, 'D', { huong: 100 })
    .diem(M, 'M', { huong: -90 }).diem(N, 'N', { huong: 90 }).diem(O, 'O', { huong: 30 })
  return xong(h)
}

// d) ANCM là hình bình hành — tứ giác ANCM đỏ; hai đường chéo AC, MN cắt nhau tại trung điểm O của mỗi đường
function yD() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  h.doan(A, N, { mau: DO, day: 2.4 }).doan(N, C, { mau: DO, day: 2.4 }).doan(C, M, { mau: DO, day: 2.4 }).doan(M, A, { mau: DO, day: 2.4 })
  h.doan(A, C, { dut: true }).doan(M, N, { dut: true })
  gach(h, A, O, 2); gach(h, O, C, 2); gach(h, M, O, 1); gach(h, O, N, 1)
  h.diem(A, 'A', { huong: 210 }).diem(B, 'B', { huong: -20 }).diem(C, 'C', { huong: 20 }).diem(D, 'D', { huong: 100 })
    .diem(M, 'M', { huong: -90 }).diem(N, 'N', { huong: 90 }).diem(O, 'O', { huong: 30 })
  return xong(h)
}

export const HINH = { HHC017557: yA(), HHC017558: yB(), HHC017559: yC(), HHC017560: yD() }
