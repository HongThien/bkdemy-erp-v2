// Hình riêng từng ý — HHB001051 (△ABC cân tại A; M ∈ AB; N trên tia đối của CA, CN = BM; ME ⊥ BC, NF ⊥ BC; I = MN ∩ BC; D ∈ AC, CD = CN).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 11
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const gach = (h, p, q, n, mau = XANH, pos = 0.5) => {
  const m = [p[0] + (q[0] - p[0]) * pos, p[1] + (q[1] - p[1]) * pos], u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const goc = (h, P, Q, R, r, n = 1, mau = XANH) => {
  const t0 = Math.atan2(Q[1] - P[1], Q[0] - P[0])
  let dt = Math.atan2(R[1] - P[1], R[0] - P[0]) - t0
  while (dt > Math.PI) dt -= 2 * Math.PI
  while (dt <= -Math.PI) dt += 2 * Math.PI
  for (let i = 0; i < n; i++) h.cung(P, r + i * 4, t0, t0 + dt, { mau, day: 1.5 })
}

// Cân tại A: BC = 300 nằm ngang, đường cao 210 ⇒ AB = AC ≈ 258. BM = CN = CD = 70 (≈ 27% AB), góc B nhọn.
const A = [190, 40], B = [40, 250], C = [340, 250]
const BM = 70, AB = Math.hypot(A[0] - B[0], A[1] - B[1])
const M = [B[0] + (A[0] - B[0]) * BM / AB, B[1] + (A[1] - B[1]) * BM / AB]
const N = [C[0] + (C[0] - A[0]) * BM / AB, C[1] + (C[1] - A[1]) * BM / AB]
const D = [C[0] + (A[0] - C[0]) * BM / AB, C[1] + (A[1] - C[1]) * BM / AB]
const E = [M[0], 250], F = [N[0], 250], I = [(E[0] + F[0]) / 2, 250]   // I là trung điểm EF (MN cắt BC)
const xong = (h) => h.svg([8, 16, 404, 312], 340, [190, 160], 16 * 404 / 286)

// a) IE = IF — ME ⊥ BC, NF ⊥ BC; BM = CN (1 gạch) ⇒ △BME = △CNF (∠MBE = ∠NCF: 1 cung đỏ), ME = NF (2 gạch đỏ); IE = IF (3 gạch đỏ)
function yA() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B).doan(B, F).doan(A, N).doan(M, E).doan(N, F).doan(M, N)
  gach(h, B, M, 1); gach(h, C, N, 1); gach(h, A, B, 2, XANH, 0.35); gach(h, A, C, 2, XANH, 0.35)
  gach(h, M, E, 2, DO); gach(h, N, F, 2, DO); gach(h, E, I, 3, DO); gach(h, I, F, 3, DO)
  goc(h, B, A, C, 24, 1, DO); goc(h, C, N, F, 24, 1, DO)
  vuong(h, E, M, B); vuong(h, F, N, C)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: 100 }).diem(M, 'M', { huong: 150 })
    .diem(N, 'N', { huong: -50 }).diem(E, 'E', { huong: -90 }).diem(F, 'F', { huong: 30 }).diem(I, 'I', { huong: -90 })
  return xong(h)
}

// b) BMDC là hình thang cân — tứ giác BMDC đỏ; BM = CD = CN (1 gạch), AM = AD (2 gạch đỏ), ∠AMD = ∠ABC (2 cung đỏ, đồng vị)
function yB() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B).doan(A, C).doan(B, C).doan(C, N, { dut: true })
  h.doan(B, M, { mau: DO, day: 2.4 }).doan(M, D, { mau: DO, day: 2.4 }).doan(D, C, { mau: DO, day: 2.4 }).doan(C, B, { mau: DO, day: 2.4 })
  gach(h, B, M, 1); gach(h, D, C, 1); gach(h, C, N, 1)
  gach(h, A, M, 2, DO); gach(h, A, D, 2, DO)
  goc(h, M, A, D, 22, 2, DO); goc(h, B, A, C, 24, 2, DO)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -50 }).diem(M, 'M', { huong: 160 })
    .diem(D, 'D', { huong: 20 }).diem(N, 'N', { huong: -30 })
  return xong(h)
}

export const HINH = { HHC017577: yA(), HHC017578: yB() }
