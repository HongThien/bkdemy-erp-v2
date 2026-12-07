// Hình riêng từng ý — HHB000939 (đo chiều cao cây: B gốc, C ngọn, A đầu bóng; M trung điểm AB; sào MN ⊥ AB, N ∈ AC; MN = 2,15 m).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh/tính tô ĐỎ.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

const A = [30, 225], B = [270, 225], C = [270, 45]
const M = giua(A, B), N = giua(A, C)           // N trung điểm AC (MN ∥ BC, M trung điểm AB) — dựng đúng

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
const xong = (h) => h.svg([10, 14, 295, 240], 340, [150, 135], 16)

// a) MN ∥ BC, N là trung điểm AC ⇒ MN là đường trung bình — MN, N đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 })
  h.doan(M, N, { mau: DO, day: 2.6 })
  vuong(h, M, N, B); vuong(h, B, A, C)
  gach(h, A, M, 1); gach(h, M, B, 1)
  gach(h, A, N, 2, DO); gach(h, N, C, 2, DO)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -45 }).diem(C, 'C', { huong: 60 }).diem(M, 'M', { huong: -90 }).diem(N, 'N', { huong: 130 })
  return xong(h)
}

// b) MN = 1/2 BC ⇒ BC = 2 · 2,15 = 4,3 — BC đỏ
function yB() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(A, C, { day: 2 }).doan(M, N, { day: 2 })
  h.doan(B, C, { mau: DO, day: 2.6 })
  vuong(h, M, N, B); vuong(h, B, A, C)
  gach(h, A, M, 1); gach(h, M, B, 1)
  gach(h, A, N, 2); gach(h, N, C, 2)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -45 }).diem(C, 'C', { huong: 60 }).diem(M, 'M', { huong: -90 }).diem(N, 'N', { huong: 130 })
  h.ten(giua(M, N), '2,15 m', { huong: 180, nghieng: false }).ten(giua(B, C), '4,3 m', { mau: DO, huong: 0, nghieng: false })
  return xong(h)
}

export const HINH = { HHC017214: yA(), HHC017215: yB() }
