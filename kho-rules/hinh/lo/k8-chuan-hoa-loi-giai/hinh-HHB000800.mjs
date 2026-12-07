// Hình riêng từng ý — HHB000800 (hình thang ABCD, AB ∥ CD; M trung điểm AD; đường qua M song song AB cắt AC, BC tại N, P).
// Hình thang thường (không cân, không vuông). Điều vừa chứng minh tô ĐỎ.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const catNgang = (p, q, y) => { const t = (y - p[1]) / (q[1] - p[1]); return [p[0] + t * (q[0] - p[0]), y] }

const A = [100, 40], B = [220, 40], D = [30, 210], C = [290, 210]
const M = giua(A, D), N = catNgang(A, C, M[1]), P = catNgang(B, C, M[1])

const gach = (h, p, q, n, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const xong = (h) => h.svg([6, 14, 308, 222], 380, [160, 125], 15 * 308 / 270)
const nen = (h) => {
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }).doan(A, C).doan(M, P)
  gach(h, A, M, 1); gach(h, M, D, 1)
}
const ten = (h) => h.diem(A, 'A', { huong: 110 }).diem(B, 'B', { huong: 70 }).diem(C, 'C', { huong: -30 }).diem(D, 'D', { huong: 210 })
  .diem(M, 'M', { huong: 180 }).diem(N, 'N', { huong: 80 }).diem(P, 'P', { huong: 0 })

// a) N là trung điểm của AC — AN = NC gạch đỏ
function yA() {
  const h = boHinh({ mau: XANH }); nen(h)
  gach(h, A, N, 2, DO); gach(h, N, C, 2, DO)
  ten(h); return xong(h)
}

// b) NP là đường trung bình của △ABC — NP đỏ, BP = PC gạch đỏ
function yB() {
  const h = boHinh({ mau: XANH }); nen(h)
  h.doan(N, P, { mau: DO, day: 2.4 })
  gach(h, A, N, 2); gach(h, N, C, 2)
  gach(h, B, P, 3, DO); gach(h, P, C, 3, DO)
  ten(h); return xong(h)
}

export const HINH = { HHC013879: yA(), HHC013880: yB() }
