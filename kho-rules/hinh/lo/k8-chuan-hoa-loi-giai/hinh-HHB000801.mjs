// Hình riêng từng ý — HHB000801 (tam giác ABC cân tại A, trung tuyến AM; I trung điểm AM; IE ∥ AC, E ∈ BC; EF ∥ AB, F ∈ AC).
// Điều vừa chứng minh tô ĐỎ; đường phụ (MN) đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

const A = [150, 30], B = [45, 220], C = [255, 220]
const M = giua(B, C), I = giua(A, M), E = giua(M, C)   // IE ∥ AC ⇒ E trung điểm MC (dựng đúng)
const N = giua(A, C), F = giua(N, C)                    // EF ∥ AB ⇒ F trung điểm CN

const gach = (h, p, q, n, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const xong = (h) => h.svg([14, 6, 272, 240], 350, [150, 126], 15)
const nen = (h) => {
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(A, M).doan(I, E)
  gach(h, A, I, 1); gach(h, I, M, 1)
}

// a) E là trung điểm của MC — ME = EC gạch đỏ
function yA() {
  const h = boHinh({ mau: XANH }); nen(h)
  gach(h, B, M, 3); gach(h, M, C, 3)                    // M trung điểm BC (trung tuyến)
  gach(h, M, E, 2, DO); gach(h, E, C, 2, DO)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(M, 'M', { huong: -90 })
    .diem(I, 'I', { huong: 180 }).diem(E, 'E', { huong: -90 })
  return xong(h)
}

// b) CF = 1/4 AC — CF đỏ đậm, CF = FN gạch đỏ; MN (kẻ thêm) đỏ nét đứt
function yB() {
  const h = boHinh({ mau: XANH }); nen(h)
  h.doan(E, F)
  h.doan(M, N, { mau: DO, dut: true, day: 1.8 })
  h.doan(F, C, { mau: DO, day: 2.6 })
  gach(h, M, E, 2); gach(h, E, C, 2)
  gach(h, N, F, 3, DO); gach(h, F, C, 3, DO)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(M, 'M', { huong: -90 })
    .diem(I, 'I', { huong: 180 }).diem(E, 'E', { huong: -90 }).diem(N, 'N', { huong: 20 }).diem(F, 'F', { huong: 20 })
  return xong(h)
}

export const HINH = { HHC013881: yA(), HHC013882: yB() }
