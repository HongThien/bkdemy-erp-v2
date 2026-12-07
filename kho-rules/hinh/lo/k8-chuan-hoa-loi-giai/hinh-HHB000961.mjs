// Hình riêng từng ý — HHB000961 (hình chữ nhật ABCD, AB = 2AD; E, F trung điểm AB, CD; M = AF ∩ DE; N = BF ∩ CE).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ toán (y hướng lên): A(0;0) B(2;0) C(2;1) D(0;1) — AB = 2AD
const S = 120, X0 = 50, Y0 = 150
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const A = pt(0, 0), B = pt(2, 0), C = pt(2, 1), D = pt(0, 1)
const E = pt(1, 0), F = pt(1, 1), M = pt(0.5, 0.5), N = pt(1.5, 0.5)

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 10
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
const xong = (h, ps) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const dsDiem = [A, B, C, D, E, F]
const goc = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }).doan(E, F) }
const ten = (h) => h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -45 }).diem(C, 'C', { huong: 45 }).diem(D, 'D', { huong: 135 })
  .diem(E, 'E', { huong: -90 }).diem(F, 'F', { huong: 90 })

// a) ADFE là hình vuông — bốn cạnh đỏ, AE = AD gạch, góc vuông tại A
function yA() {
  const h = boHinh({ mau: XANH })
  goc(h)
  h.doan(A, D, { mau: DO, day: 2.6 }).doan(D, F, { mau: DO, day: 2.6 }).doan(F, E, { mau: DO, day: 2.6 }).doan(E, A, { mau: DO, day: 2.6 })
  gach(h, A, E, 1, DO); gach(h, A, D, 1, DO); gach(h, D, F, 1, DO); gach(h, F, E, 1, DO)
  vuong(h, A, B, D)
  ten(h)
  return xong(h, dsDiem)
}

// b) EMFN là hình vuông — bốn cạnh đỏ; các đường chéo AF, DE, BF, CE; ME = MF; góc vuông tại M, N, E
function yB() {
  const h = boHinh({ mau: XANH })
  goc(h)
  h.doan(A, F).doan(D, E).doan(B, F).doan(C, E)
  h.doan(E, M, { mau: DO, day: 2.6 }).doan(M, F, { mau: DO, day: 2.6 }).doan(F, N, { mau: DO, day: 2.6 }).doan(N, E, { mau: DO, day: 2.6 })
  gach(h, E, M, 2, DO); gach(h, M, F, 2, DO)
  vuong(h, M, E, F, DO); vuong(h, N, E, F, DO); vuong(h, E, M, N, DO)
  ten(h).diem(M, 'M', { huong: 180 }).diem(N, 'N', { huong: 0 })
  return xong(h, dsDiem)
}

export const HINH = { HHC017277: yA(), HHC017278: yB() }
