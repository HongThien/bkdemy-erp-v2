// Hình riêng từng ý — HHB000799 (tam giác ABC cân tại A, trung tuyến AM; MD ∥ AB, D ∈ AC; DI ⊥ AM tại I).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// cân tại A (đề cho) — A trên trục đối xứng
const A = [150, 30], B = [55, 215], C = [245, 215]
const M = giua(B, C), D = giua(A, C)            // MD ∥ AB ⇒ D trung điểm AC (dựng đúng)
const I = [A[0], D[1]]                           // chân vuông góc từ D xuống AM (AM thẳng đứng)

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
const xong = (h) => h.svg([20, 6, 260, 236], 340, [150, 124], 15)

// a) D là trung điểm của AC — hai nửa AD, DC gạch đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(A, M).doan(M, D)
  gach(h, B, M, 2); gach(h, M, C, 2)
  gach(h, A, D, 3, DO); gach(h, D, C, 3, DO)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(M, 'M', { huong: -90 }).diem(D, 'D', { huong: 10 })
  return xong(h)
}

// b) DI là đường trung bình của △AMC — DI đỏ, AI = IM gạch đỏ, góc vuông tại M (vừa chứng minh) đỏ
function yB() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(A, M).doan(M, D)
  h.doan(D, I, { mau: DO, day: 2.4 })
  vuong(h, I, A, D)
  vuong(h, M, A, C, DO)
  gach(h, B, M, 2); gach(h, M, C, 2)
  gach(h, A, D, 3); gach(h, D, C, 3)
  gach(h, A, I, 1, DO); gach(h, I, M, 1, DO)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(M, 'M', { huong: -90 })
    .diem(D, 'D', { huong: 10 }).diem(I, 'I', { huong: 180 })
  return xong(h)
}

export const HINH = { HHC013877: yA(), HHC013878: yB() }
