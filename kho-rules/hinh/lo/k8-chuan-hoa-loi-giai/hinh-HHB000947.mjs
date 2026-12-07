// Hình riêng từng ý — HHB000947 (△ABC vuông tại A, AB < AC, đường cao AH; HM ⊥ AB, HN ⊥ AC; K trung điểm HC, E đối xứng A qua K; P = AH ∩ MN; Q = CP ∩ AE).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const chan = (p, a, b) => { const u = [b[0] - a[0], b[1] - a[1]], t = ((p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1]); return [a[0] + t * u[0], a[1] + t * u[1]] }

// Toạ độ toán (y hướng lên): B(0;0) C(5;0), A trên đường tròn đường kính BC với hoành độ 1,6 ⇒ vuông tại A, AB < AC; H = (1,6; 0)
const S = 62, X0 = 36, Y0 = 170
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const ay = Math.sqrt(1.6 * (5 - 1.6))
const B = pt(0, 0), C = pt(5, 0), A = pt(1.6, ay), H = pt(1.6, 0)
const M = chan(H, A, B), N = chan(H, A, C)
const K = giua(H, C), E = [2 * K[0] - A[0], 2 * K[1] - A[1]]
const P = giua(A, H), Q = [(A[0] + H[0] + C[0]) / 3, (A[1] + H[1] + C[1]) / 3]

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 9
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const gach = (h, p, q, n, mau = XANH) => {
  const mm = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [mm[0] + u[0] * t, mm[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const xong = (h, ps) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const tamGiac = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(A, H) }
const ten = (h) => h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(H, 'H', { huong: -90 })
  .diem(M, 'M', { huong: 150 }).diem(N, 'N', { huong: 40 })

// a) AMHN là hình chữ nhật — bốn cạnh đỏ; ba góc vuông A, M, N xanh; góc vuông thứ tư tại H đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(H, M).doan(H, N)
  h.doan(A, M, { mau: DO, day: 2.6 }).doan(M, H, { mau: DO, day: 2.6 }).doan(H, N, { mau: DO, day: 2.6 }).doan(N, A, { mau: DO, day: 2.6 })
  vuong(h, A, M, N); vuong(h, M, A, H); vuong(h, N, A, H); vuong(h, H, M, N, DO)
  ten(h)
  return xong(h, [A, B, C, H])
}

// b) AHEC là hình bình hành — HE = AC đỏ gạch; K trung điểm AE, HC gạch
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, E).doan(H, E, { mau: DO, day: 2.6 }).doan(C, E, { mau: DO, day: 2.6 })
  h.doan(A, C, { mau: DO, day: 2.6 })
  gach(h, A, K, 2); gach(h, K, E, 2); gach(h, H, K, 1); gach(h, K, C, 1)
  gach(h, A, C, 2, DO); gach(h, H, E, 2, DO)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: 40 }).diem(H, 'H', { huong: 150 })
    .diem(K, 'K', { huong: -60 }).diem(E, 'E', { huong: -20 })
  return xong(h, [A, B, C, H, E])
}

// c) P trung điểm AH, Q trọng tâm △AHC — CP, AK đỏ; AQ đỏ đậm; AE = 3AQ
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(M, N).doan(H, M).doan(H, N)
  h.doan(A, E).doan(C, P, { mau: DO, day: 2.2 }).doan(A, Q, { mau: DO, day: 3 })
  gach(h, A, P, 2); gach(h, P, H, 2); gach(h, H, K, 1); gach(h, K, C, 1)
  vuong(h, M, A, H); vuong(h, N, A, H)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: 40 }).diem(H, 'H', { huong: -90 })
    .diem(M, 'M', { huong: 150 }).diem(N, 'N', { huong: 40 }).diem(P, 'P', { huong: 200 }).diem(Q, 'Q', { huong: 70, mau: DO })
    .diem(K, 'K', { huong: 90 }).diem(E, 'E', { huong: -20 })
  return xong(h, [A, B, C, H, E])
}

export const HINH = { HHC017237: yA(), HHC017238: yB(), HHC017239: yC() }
