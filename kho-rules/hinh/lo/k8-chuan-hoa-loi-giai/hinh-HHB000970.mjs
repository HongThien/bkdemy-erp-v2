// Hình riêng từng ý — HHB000970 (△ABC vuông tại A, AB < AC; M trung điểm BC; N đối xứng A qua M; B trung điểm AK; KM ∩ BN = O).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ toán (y hướng lên): A(0;0) B(2;0) C(0;3) — vuông tại A, AB < AC; N = B + C − A; K = 2B − A
const S = 62, X0 = 40, Y0 = 200
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const A = pt(0, 0), B = pt(2, 0), C = pt(0, 3)
const M = giua(B, C), N = pt(2, 3), K = pt(4, 0)
const P = giua(K, C), O = pt(2, 1)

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
const tamGiac = (h) => { h.doan(A, B, { day: 2 }).doan(A, C, { day: 2 }).doan(B, C, { day: 2 }) }

// a) ABNC là hình chữ nhật — bốn cạnh đỏ; A xanh (giả thiết), B, N, C đỏ; AM = MN, BM = MC gạch
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, N, { day: 2 })
  h.doan(A, B, { mau: DO, day: 2.6 }).doan(B, N, { mau: DO, day: 2.6 }).doan(N, C, { mau: DO, day: 2.6 }).doan(C, A, { mau: DO, day: 2.6 })
  gach(h, A, M, 2); gach(h, M, N, 2); gach(h, B, M, 1); gach(h, M, C, 1)
  vuong(h, A, B, C); vuong(h, B, A, N, DO); vuong(h, N, B, C, DO); vuong(h, C, A, N, DO)
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -45 }).diem(C, 'C', { huong: 135 }).diem(N, 'N', { huong: 40 }).diem(M, 'M', { huong: 90 })
  return xong(h, [A, B, C, N])
}

// b) BKNC là hình bình hành — BK ∥= NC đỏ gạch; AB = BK = CN gạch
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(B, N).doan(N, C).doan(A, K, { day: 2 })
  h.doan(B, K, { mau: DO, day: 2.8 }).doan(N, C, { mau: DO, day: 2.8 }).doan(K, N, { mau: DO, day: 2.6 }).doan(C, B, { mau: DO, day: 2.6 })
  gach(h, A, B, 1); gach(h, B, K, 1, DO); gach(h, C, N, 1, DO)
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: 90 }).diem(C, 'C', { huong: 135 }).diem(N, 'N', { huong: 40 }).diem(K, 'K', { huong: -45 })
  return xong(h, [A, B, C, N, K])
}

// c) KO = 2·OM — KO (2 gạch), OM (1 gạch) đỏ; P trung điểm KC, BP và KM là hai trung tuyến của △KBC
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(B, N).doan(N, C).doan(A, K).doan(B, K, { day: 2 }).doan(K, N).doan(K, C, { day: 2 }).doan(B, N, { day: 2 })
  h.doan(K, O, { mau: DO, day: 2.8 }).doan(O, M, { mau: DO, day: 2.8 })
  gach(h, K, O, 2, DO); gach(h, O, M, 1, DO); gach(h, K, P, 1); gach(h, P, C, 1); gach(h, B, M, 3); gach(h, M, C, 3)
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -90 }).diem(C, 'C', { huong: 135 }).diem(N, 'N', { huong: 40 }).diem(K, 'K', { huong: -45 })
    .diem(M, 'M', { huong: 135 }).diem(O, 'O', { huong: 0, mau: DO }).diem(P, 'P', { huong: 70 })
  return xong(h, [A, B, C, N, K])
}

export const HINH = { HHC017302: yA(), HHC017303: yB(), HHC017304: yC() }
