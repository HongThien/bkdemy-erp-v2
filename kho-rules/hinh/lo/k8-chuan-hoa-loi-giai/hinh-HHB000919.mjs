// Hình riêng từng ý — HHB000919 (đo AB qua sông: E, A, B thẳng hàng; E, D, C thẳng hàng; AD ∥ BC; EA=50, ED=30, DC=30; ý b kẻ AF ∥ EC, F ∈ BC).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// tam giác EBC; A, D, F là trung điểm EB, EC, BC (EA=AB=50, ED=DC=30 ⇒ AD ∥ BC, AF ∥ EC dựng đúng)
const E = [30, 205], C = [60, 35], B = [270, 50]
const D = giua(E, C), A = giua(E, B), F = giua(C, B)

const gach = (h, p, q, n, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const khung = (h) => h.doan(E, B, { day: 2 }).doan(E, C, { day: 2 }).doan(C, B, { day: 2 }).doan(D, A, { day: 2 })
const xong = (h) => h.svg([8, 8, 290, 222], 340, [150, 120], 16)

// a) EA = AB (Thalès, ED = DC) — AB tô đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  khung(h)
  h.doan(A, B, { mau: DO, day: 2.6 })
  gach(h, E, D, 1); gach(h, D, C, 1)
  gach(h, E, A, 2); gach(h, A, B, 2, DO)
  h.diem(E, 'E', { huong: 215 }).diem(C, 'C', { huong: 120 }).diem(B, 'B', { huong: 20 }).diem(D, 'D', { huong: 180 }).diem(A, 'A', { huong: -80 })
  return xong(h)
}

// b) ADCF là hình bình hành (CF = AD = 40), BF = FC — BF tô đỏ
function yB() {
  const h = boHinh({ mau: XANH })
  khung(h)
  h.doan(A, F, { day: 2 })
  h.doan(B, F, { mau: DO, day: 2.6 })
  gach(h, E, A, 2); gach(h, A, B, 2)
  gach(h, A, D, 3); gach(h, C, F, 3, DO); gach(h, B, F, 3, DO)
  h.diem(E, 'E', { huong: 215 }).diem(C, 'C', { huong: 120 }).diem(B, 'B', { huong: 20 }).diem(D, 'D', { huong: 180 }).diem(A, 'A', { huong: -80 }).diem(F, 'F', { huong: 90 })
  return xong(h)
}

export const HINH = { HHC017155: yA(), HHC017156: yB() }
