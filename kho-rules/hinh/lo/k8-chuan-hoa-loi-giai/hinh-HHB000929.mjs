// Hình riêng từng ý — HHB000929 (△ABC vuông tại A, AB < AC, trung tuyến AM; N trung điểm AC; Q đối xứng M qua N; MP ∥ AC; K đối xứng M qua P).
// Luật như sổ tay (spec-so-tay-kien-thuc §4): hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt;
// tên điểm do scripts/anh/nhan_khong_de.mjs chọn chỗ (không đè đường). Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const doiXung = (p, o) => [2 * o[0] - p[0], 2 * o[1] - p[1]]

// Toạ độ toán (y hướng lên): A(0;0), AB đứng dài 2, AC ngang dài 3 (AB < AC)
const S = 80, X0 = 150, Y0 = 200
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const A = pt(0, 0), B = pt(0, 2), C = pt(3, 0)
const M = giua(B, C), N = giua(A, C), Q = doiXung(M, N), P = giua(A, B), K = doiXung(M, P)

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
const tam = (h) => { h.doan(A, B, { day: 2 }).doan(A, C, { day: 2 }).doan(B, C, { day: 2 }).doan(A, M, { day: 2 }) }

// a) MN ∥ AB — MN tô đỏ; M, N trung điểm BC, AC (gạch)
function yA() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(M, N, { mau: DO, day: 2.6 })
  vuong(h, A, B, C)
  gach(h, B, M, 2); gach(h, M, C, 2); gach(h, A, N, 1); gach(h, N, C, 1)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: 100 }).diem(C, 'C', { huong: -30 }).diem(M, 'M', { huong: 40 }).diem(N, 'N', { huong: -90 })
  return xong(h, [A, B, C])
}

// b) AMCQ là hình thoi — bốn cạnh AM, MC, CQ, QA tô đỏ; MQ ⊥ AC tại N
function yB() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(M, Q, { day: 2 })
  h.doan(A, M, { mau: DO, day: 2.4 }).doan(M, C, { mau: DO, day: 2.4 }).doan(C, Q, { mau: DO, day: 2.4 }).doan(Q, A, { mau: DO, day: 2.4 })
  vuong(h, A, B, C); vuong(h, N, M, C, DO)
  gach(h, A, N, 1); gach(h, N, C, 1); gach(h, M, N, 2); gach(h, N, Q, 2)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: 100 }).diem(C, 'C', { huong: -30 }).diem(M, 'M', { huong: 40 })
    .diem(N, 'N', { huong: 150 }).diem(Q, 'Q', { huong: -60 })
  return xong(h, [A, B, C, Q])
}

// c) A là trung điểm KQ — KA = AQ gạch đỏ; P trung điểm AB và MK (AMBK hình bình hành)
function yC() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(M, K, { day: 2 }).doan(M, Q).doan(K, B, { day: 2 }).doan(C, Q, { day: 2 })
  h.doan(K, A, { mau: DO, day: 2.6 }).doan(A, Q, { mau: DO, day: 2.6 })
  gach(h, K, A, 3, DO); gach(h, A, Q, 3, DO); gach(h, A, P, 1); gach(h, P, B, 1); gach(h, M, P, 2); gach(h, P, K, 2)
  h.diem(A, 'A', { huong: 60 }).diem(B, 'B', { huong: 100 }).diem(C, 'C', { huong: 30 }).diem(M, 'M', { huong: 40 }).diem(N, 'N', { huong: 150 })
    .diem(Q, 'Q', { huong: -60 }).diem(P, 'P', { huong: 170 }).diem(K, 'K', { huong: 200 })
  return xong(h, [A, B, C, Q, K])
}

export const HINH = { HHC017185: yA(), HHC017186: yB(), HHC017187: yC() }
