// Hình riêng từng ý — HHB000988 (△ABC thường; D ∈ tia đối BC có BD = AB; E ∈ tia đối CB có CE = AC; H, K chân đường cao kẻ từ B, C).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const dai = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1])

// B, C trên trục hoành; A lệch; D, E dựng đúng BD = AB, CE = AC (AB ≠ AC)
const B = [100, 200], C = [230, 200], A = [150, 100]
const D = [B[0] - dai(A, B), 200], E = [C[0] + dai(A, C), 200]
const H = giua(A, D), K = giua(A, E)   // chân đường cao của tam giác cân = trung điểm đáy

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
const nhan = (h) => h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: -80 }).diem(C, 'C', { huong: -80 }).diem(D, 'D', { huong: 180 })
  .diem(E, 'E', { huong: 0 }).diem(H, 'H', { huong: 150 }).diem(K, 'K', { huong: 30 })
const xong = (h) => h.svg([-35, 80, 410, 150], 420, [160, 150], 15)

// a) HK ∥ DE — HK đỏ; H, K trung điểm (AH = HD, AK = KE gạch đỏ); BD = AB gạch đơn, CE = AC gạch đôi
function yA() {
  const h = boHinh({ mau: XANH })
  h.doan(D, E, { day: 2 }).doan(A, D, { day: 2 }).doan(A, E, { day: 2 }).doan(A, B, { day: 2 }).doan(A, C, { day: 2 })
  h.doan(B, H).doan(C, K)
  h.doan(H, K, { mau: DO, day: 2.8 })
  vuong(h, H, B, A); vuong(h, K, C, A)
  gach(h, B, D, 1); gach(h, A, B, 1); gach(h, C, E, 2); gach(h, A, C, 2)
  gach(h, A, H, 3, DO); gach(h, H, D, 3, DO); gach(h, A, K, 3, DO); gach(h, K, E, 3, DO)
  nhan(h)
  return xong(h)
}

// b) DE = AB + BC + CA = 10, HK = 5 — DE đỏ, HK đỏ; BD = AB, CE = AC
function yB() {
  const h = boHinh({ mau: XANH })
  h.doan(A, D, { day: 2 }).doan(A, E, { day: 2 }).doan(A, B, { day: 2 }).doan(A, C, { day: 2 })
  h.doan(D, E, { mau: DO, day: 2.6 }).doan(H, K, { mau: DO, day: 2.6 })
  gach(h, B, D, 1); gach(h, A, B, 1); gach(h, C, E, 2); gach(h, A, C, 2)
  nhan(h)
  return xong(h)
}

export const HINH = { HHC017367: yA(), HHC017368: yB() }
