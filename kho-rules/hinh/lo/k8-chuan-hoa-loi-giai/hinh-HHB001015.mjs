// Hình riêng từng ý — HHB001015 (hình thang ABCD, AB ∥ CD; E, F trung điểm AD, BC; K = AF ∩ DC).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const diDen = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
const gach = (h, p, q, n, mau = XANH, pos = 0.5) => {
  const m = diDen(p, q, pos), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const song = (h, p, q, mau = XANH, pos = 0.5) => {
  const m = diDen(p, q, pos), u = donVi(p, q), v = [-u[1], u[0]]
  const dau = [m[0] + u[0] * 3.5, m[1] + u[1] * 3.5]
  h.doan(dau, [m[0] - u[0] * 3.5 + v[0] * 4.5, m[1] - u[1] * 3.5 + v[1] * 4.5], { mau, day: 1.3 })
  h.doan(dau, [m[0] - u[0] * 3.5 - v[0] * 4.5, m[1] - u[1] * 3.5 - v[1] * 4.5], { mau, day: 1.3 })
}

// Hình thang lệch; F trung điểm BC; K = đối xứng A qua F (= giao AF với DC, vì AB ∥ DC)
const A = [90, 40], B = [200, 40], D = [20, 190], C = [250, 190]
const F = giua(B, C), E = giua(A, D), K = [2 * F[0] - A[0], 2 * F[1] - A[1]]
const xong = (h) => h.svg([0, 8, 380, 215], 340, [190, 115], 19 * 380 / 340)

const nen = (h) => {
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 })
  h.doan(C, K, { day: 2 }).doan(A, K)
}
const ten = (h) => {
  h.diem(A, 'A', { huong: 110 }).diem(B, 'B', { huong: 60 }).diem(C, 'C', { huong: -70 }).diem(D, 'D', { huong: -150 })
    .diem(E, 'E', { huong: 180 }).diem(F, 'F', { huong: 20 }).diem(K, 'K', { huong: -20 })
}

// a) △FBA = △FCK — hai tam giác đỏ; FB = FC (2 gạch); AB ∥ CK (mũi tên); hai góc đối đỉnh tại F
function yA() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(A, B, { mau: DO, day: 2.4 }).doan(B, F, { mau: DO, day: 2.4 }).doan(F, A, { mau: DO, day: 2.4 })
  h.doan(C, K, { mau: DO, day: 2.4 }).doan(C, F, { mau: DO, day: 2.4 }).doan(F, K, { mau: DO, day: 2.4 })
  gach(h, B, F, 2, DO); gach(h, F, C, 2, DO)
  song(h, A, B, XANH, 0.5); song(h, C, K, XANH, 0.5)
  ten(h)
  return xong(h)
}

// b) EF ∥ CD ∥ AB — EF đỏ; E trung điểm AD (1 gạch), F trung điểm AK (2 gạch, từ △FBA = △FCK)
function yB() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(E, F, { mau: DO, day: 2.6 })
  gach(h, A, E, 1); gach(h, E, D, 1); gach(h, A, F, 2); gach(h, F, K, 2)
  song(h, A, B, XANH, 0.5); song(h, D, C, XANH, 0.5); song(h, E, F, DO, 0.5)
  ten(h)
  return xong(h)
}

// c) EF = (AB + CD)/2 — EF đỏ; CK = AB (3 gạch đỏ), DK = DC + CK; EF = DK/2 (đường trung bình △ADK)
function yC() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(E, F, { mau: DO, day: 2.6 })
  gach(h, A, B, 3, DO); gach(h, C, K, 3, DO)
  gach(h, A, E, 1); gach(h, E, D, 1); gach(h, A, F, 2); gach(h, F, K, 2)
  ten(h)
  return xong(h)
}

export const HINH = { HHC017462: yA(), HHC017463: yB(), HHC017464: yC() }
