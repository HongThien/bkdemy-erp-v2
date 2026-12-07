// Hình riêng từng ý — HHB001046 (hình thang ABCD, AB ∥ CD, AB = 2CD; AD cắt BC tại I; M, N trung điểm AB, CD).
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

// Toạ độ toán (y hướng lên): A(0;0) B(4;0) D(0,8;1,5) C(2,8;1,5) — CD = AB/2 ⇒ D, C là trung điểm AI, BI với I(1,6;3)
const S = 75, X0 = 40, Y0 = 250
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const A = pt(0, 0), B = pt(4, 0), C = pt(2.8, 1.5), D = pt(0.8, 1.5), I = pt(1.6, 3)
const M = giua(A, B), N = giua(C, D)
const hinhThang = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const xong = (h) => h.svg([10, 15, 340, 255], 360, [170, 130], 15)
const ten = (h) => h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 20 }).diem(D, 'D', { huong: 170 })
  .diem(I, 'I', { huong: 90 }).diem(M, 'M', { huong: -90 }).diem(N, 'N', { huong: 90 })

// a) ADCM, BCDM, CIDM là hình bình hành — MD, MC, CI, ID đỏ; AM = MB = CD gạch
function yA() {
  const h = boHinh({ mau: XANH })
  hinhThang(h)
  h.doan(D, I, { day: 2 }).doan(C, I, { day: 2 })
  h.doan(M, D, { mau: DO, day: 2.6 }).doan(M, C, { mau: DO, day: 2.6 })
  gach(h, A, M, 2); gach(h, M, B, 2); gach(h, D, C, 2)
  ten(h)
  return xong(h)
}

// b) M, N, I thẳng hàng — MI đỏ; N là trung điểm CD và IM
function yB() {
  const h = boHinh({ mau: XANH })
  hinhThang(h)
  h.doan(D, I, { day: 2 }).doan(C, I, { day: 2 })
  h.doan(M, D, { day: 2 }).doan(M, C, { day: 2 })
  h.doan(I, M, { mau: DO, day: 2.6 })
  gach(h, D, N, 1); gach(h, N, C, 1); gach(h, I, N, 2, DO); gach(h, N, M, 2, DO)
  ten(h)
  return xong(h)
}

export const HINH = { HHC017561: yA(), HHC017562: yB() }
