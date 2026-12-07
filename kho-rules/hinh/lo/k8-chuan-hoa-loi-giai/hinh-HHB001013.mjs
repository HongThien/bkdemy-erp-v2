// Hình riêng từng ý — HHB001013 (hình thang ABCD, AB ∥ CD; đường thẳng song song hai đáy cắt AD, AC, BC tại M, I, N).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const diDen = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
// dấu "▸" song song (một mũi tên nhỏ ở giữa đoạn p→q)
const song = (h, p, q, mau = XANH, pos = 0.5) => {
  const m = diDen(p, q, pos), u = donVi(p, q), v = [-u[1], u[0]]
  const dau = [m[0] + u[0] * 3.5, m[1] + u[1] * 3.5]
  h.doan(dau, [m[0] - u[0] * 3.5 + v[0] * 4.5, m[1] - u[1] * 3.5 + v[1] * 4.5], { mau, day: 1.3 })
  h.doan(dau, [m[0] - u[0] * 3.5 - v[0] * 4.5, m[1] - u[1] * 3.5 - v[1] * 4.5], { mau, day: 1.3 })
}

// Hình thang lệch (hai cạnh bên không đối xứng); MN cắt ở 45% độ cao
const A = [100, 40], B = [210, 40], D = [20, 190], C = [300, 190], k = 0.45
const M = diDen(A, D, k), I = diDen(A, C, k), N = diDen(B, C, k)
const xong = (h) => h.svg([0, 10, 330, 215], 340, [160, 115], 19)

const nen = (h) => {
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 })
  h.doan(A, C).doan(M, N)
  song(h, A, B, XANH, 0.3); song(h, D, C, XANH, 0.3); song(h, M, I, XANH, 0.5)
}
const ten = (h) => {
  h.diem(A, 'A', { huong: 110 }).diem(B, 'B', { huong: 60 }).diem(C, 'C', { huong: -30 }).diem(D, 'D', { huong: -150 })
    .diem(M, 'M', { huong: 180 }).diem(N, 'N', { huong: 0 }).diem(I, 'I', { huong: 80 })
}

// a) AM/MD = BN/NC — AM, MD, BN, NC đỏ (hai tam giác ADC, ABC dùng Thalès với điểm trung gian I trên AC)
function yA() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(A, M, { mau: DO, day: 2.6 }).doan(M, D, { mau: DO, day: 2.6 }).doan(B, N, { mau: DO, day: 2.6 }).doan(N, C, { mau: DO, day: 2.6 })
  ten(h)
  return xong(h)
}

// b) AM/AD + CN/CB = 1 — AM và CN đỏ; M ∈ AD, N ∈ BC
function yB() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(A, M, { mau: DO, day: 2.6 }).doan(N, C, { mau: DO, day: 2.6 })
  ten(h)
  return xong(h)
}

export const HINH = { HHC017456: yA(), HHC017457: yB() }
