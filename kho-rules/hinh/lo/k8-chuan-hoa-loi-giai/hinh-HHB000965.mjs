// Hình riêng từng ý — HHB000965 (tam giác ABC cân tại A, trung tuyến AM; I trung điểm AC; K đối xứng M qua I; E trên tia đối MA, ME = MA).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ toán (y hướng lên): M(0;0) B(−1,2;0) C(1,2;0) A(0;1,6) — cân tại A; K = A + C − M; E đối xứng A qua M
const S = 100, X0 = 150, Y0 = 130
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const M = pt(0, 0), B = pt(-1.2, 0), C = pt(1.2, 0), A = pt(0, 1.6), K = pt(1.2, 1.6), I = pt(0.6, 0.8), E = pt(0, -1.6)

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
const tamGiac = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(A, M) }

// a) AMCK là hình chữ nhật — bốn cạnh đỏ, I trung điểm AC và MK, góc vuông tại M
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, K).doan(C, K).doan(M, K, { dut: true })
  h.doan(A, M, { mau: DO, day: 2.6 }).doan(M, C, { mau: DO, day: 2.6 }).doan(C, K, { mau: DO, day: 2.6 }).doan(K, A, { mau: DO, day: 2.6 })
  gach(h, A, I, 2); gach(h, I, C, 2); gach(h, M, I, 1); gach(h, I, K, 1); gach(h, B, M, 3); gach(h, M, C, 3, DO)
  vuong(h, M, A, C, DO)
  h.diem(A, 'A', { huong: 100 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -45 }).diem(M, 'M', { huong: -90 }).diem(K, 'K', { huong: 45 }).diem(I, 'I', { huong: 140 })
  return xong(h, [A, B, C, K])
}

// b) AKMB là hình bình hành — bốn cạnh đỏ, AK = MC = MB gạch
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, K).doan(C, K).doan(M, K)
  h.doan(A, K, { mau: DO, day: 2.6 }).doan(K, M, { mau: DO, day: 2.6 }).doan(M, B, { mau: DO, day: 2.6 }).doan(B, A, { mau: DO, day: 2.6 })
  gach(h, A, K, 3, DO); gach(h, B, M, 3, DO); gach(h, M, C, 3)
  h.diem(A, 'A', { huong: 100 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -45 }).diem(M, 'M', { huong: -90 }).diem(K, 'K', { huong: 45 })
  return xong(h, [A, B, C, K])
}

// c) ABEC là hình thoi — bốn cạnh đỏ, M trung điểm BC và AE, AE ⊥ BC
function yC() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { mau: DO, day: 2.6 }).doan(B, E, { mau: DO, day: 2.6 }).doan(E, C, { mau: DO, day: 2.6 }).doan(C, A, { mau: DO, day: 2.6 })
  h.doan(B, C).doan(A, E)
  gach(h, B, M, 2); gach(h, M, C, 2); gach(h, A, M, 1); gach(h, M, E, 1)
  vuong(h, M, A, C)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 180 }).diem(C, 'C', { huong: 0 }).diem(E, 'E', { huong: -90 }).diem(M, 'M', { huong: 225 })
  return xong(h, [A, B, C, E])
}

export const HINH = { HHC017288: yA(), HHC017289: yB(), HHC017290: yC() }
