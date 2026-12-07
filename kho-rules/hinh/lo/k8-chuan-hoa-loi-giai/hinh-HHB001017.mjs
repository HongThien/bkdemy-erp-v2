// Hình riêng từng ý — HHB001017 (△MNE nhọn, phân giác MA (A ∈ NE), AB ∥ MN (B ∈ ME), BC ∥ NE (C ∈ MN)).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const dai = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1])
const donVi = (p, q) => { const d = dai(p, q); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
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
// cung góc (n vòng) tại P giữa hai tia PQ1, PQ2 (góc nhỏ)
const cungGoc = (h, P, Q1, Q2, r, n = 1, mau = XANH) => {
  const a1 = Math.atan2(Q1[1] - P[1], Q1[0] - P[0]), a2 = Math.atan2(Q2[1] - P[1], Q2[0] - P[0])
  let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI
  for (let i = 0; i < n; i++) h.cung(P, r + i * 4, a1, a1 + d, { mau, day: 1.4 })
}

// Tam giác nhọn lệch; A chân phân giác (chia NE theo MN : ME); B ∈ ME với AB ∥ MN; C ∈ MN với BC ∥ NE
const M = [150, 30], N = [40, 250], E = [360, 235]
const A = diDen(N, E, dai(M, N) / (dai(M, N) + dai(M, E)))
const B = diDen(E, M, dai(E, A) / dai(E, N))          // EB/EM = EA/EN  ⇒ AB ∥ MN
const s = dai(M, B) / dai(M, E), C = diDen(M, N, s)    // MC/MN = MB/ME ⇒ BC ∥ NE
const xong = (h) => h.svg([8, 4, 370, 270], 340, [195, 150], 19 * 370 / 340)

const nen = (h) => {
  h.doan(M, N, { day: 2 }).doan(N, E, { day: 2 }).doan(E, M, { day: 2 })
  h.doan(M, A).doan(A, B).doan(B, C)
}
const ten = (h) => {
  h.diem(M, 'M', { huong: 90 }).diem(N, 'N', { huong: -150 }).diem(E, 'E', { huong: -20 }).diem(A, 'A', { huong: -90 })
    .diem(B, 'B', { huong: 40 }).diem(C, 'C', { huong: 170 })
}

// a) CBAN là hình bình hành — bốn cạnh CB, BA, AN, NC đỏ; AB ∥ NC, BC ∥ NA (mũi tên)
function yA() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(C, B, { mau: DO, day: 2.4 }).doan(B, A, { mau: DO, day: 2.4 }).doan(A, N, { mau: DO, day: 2.4 }).doan(N, C, { mau: DO, day: 2.4 })
  song(h, A, B, XANH, 0.5); song(h, N, C, XANH, 0.3); song(h, C, B, XANH, 0.5); song(h, N, A, XANH, 0.5)
  ten(h)
  return xong(h)
}

// b) MC/MN = MB/ME = NA/NE — MC, MB, NA đỏ; BC ∥ NE (Thalès 1), AB ∥ MN (Thalès 2)
function yB() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(M, C, { mau: DO, day: 2.6 }).doan(M, B, { mau: DO, day: 2.6 }).doan(N, A, { mau: DO, day: 2.6 })
  song(h, C, B, XANH, 0.5); song(h, N, A, XANH, 0.5); song(h, A, B, XANH, 0.5); song(h, N, C, XANH, 0.5)
  ten(h)
  return xong(h)
}

// c) MB² = BE·MC — MB, BE, MC đỏ; ∠NMA = ∠AMB = ∠MAB (cung), BM = BA = CN (2 gạch)
function yC() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(M, B, { mau: DO, day: 2.6 }).doan(B, E, { mau: DO, day: 2.6 }).doan(M, C, { mau: DO, day: 2.6 })
  cungGoc(h, M, N, A, 26); cungGoc(h, M, A, E, 26)
  cungGoc(h, A, M, B, 16)
  gach(h, M, B, 2, XANH, 0.5); gach(h, B, A, 2); gach(h, N, C, 2, XANH, 0.5)
  ten(h)
  return xong(h)
}

export const HINH = { HHC017469: yA(), HHC017470: yB(), HHC017471: yC() }
