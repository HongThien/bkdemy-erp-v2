// Hình riêng từng ý — HHB001027 (hình chữ nhật ABCD, AB ≠ AD; AN ⊥ BD, CM ⊥ BD; K đối xứng A qua N; tia AM cắt KC tại P).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const gach = (h, p, q, n, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const vuong = (h, p, q1, q2, mau = XANH, k = 10) => {
  const u = donVi(p, q1), v = donVi(p, q2)
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const goc = (h, V, P, Q, r = 20, mau = XANH) => {
  const a1 = Math.atan2(P[1] - V[1], P[0] - V[0]), a2 = Math.atan2(Q[1] - V[1], Q[0] - V[0])
  let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d <= -Math.PI) d += 2 * Math.PI
  h.cung(V, r, a1, a1 + d, { mau, day: 1.8 })
}
const chan = (P, Q, R) => { // chân đường vuông góc từ P xuống đường thẳng QR
  const u = [R[0] - Q[0], R[1] - Q[1]], t = ((P[0] - Q[0]) * u[0] + (P[1] - Q[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1])
  return [Q[0] + t * u[0], Q[1] + t * u[1]]
}

// Toạ độ toán (y hướng lên): A(0;0) B(2,6;0) C(2,6;1,3) D(0;1,3) — AB = 2AD, nhưng AB ≠ AD
const S = 80, X0 = 120, Y0 = 215
const pt = ([x, y]) => [X0 + S * x, Y0 - S * y]
const A0 = [0, 0], B0 = [2.6, 0], C0 = [2.6, 1.3], D0 = [0, 1.3]
const N0 = chan(A0, B0, D0), M0 = chan(C0, B0, D0)
const K0 = [2 * N0[0] - A0[0], 2 * N0[1] - A0[1]], P0 = [2 * M0[0] - A0[0], 2 * M0[1] - A0[1]]
const [A, B, C, D, N, M, K, P] = [A0, B0, C0, D0, N0, M0, K0, P0].map(pt)
const G = [(A[0] + K[0] + P[0]) / 3, (A[1] + K[1] + P[1]) / 3]
const dsHinh = [A, B, C, D, K]
const hcn = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const xong = (h, ps = dsHinh) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 400, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const ten = (h) => h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 30 }).diem(D, 'D', { huong: 150 }).diem(N, 'N', { huong: -90 }).diem(M, 'M', { huong: 90 })

// a) ANCM là hình bình hành — AN, NC, CM, MA đỏ; góc vuông tại N, M; AN = CM gạch
function yA() {
  const h = boHinh({ mau: XANH })
  hcn(h); h.doan(B, D, { day: 2 })
  h.doan(A, N, { mau: DO, day: 2.6 }).doan(N, C, { mau: DO, day: 2.6 }).doan(C, M, { mau: DO, day: 2.6 }).doan(M, A, { mau: DO, day: 2.6 })
  vuong(h, N, A, B); vuong(h, M, C, D)
  gach(h, A, N, 2, DO); gach(h, C, M, 2, DO)
  ten(h)
  return xong(h, [A, B, C, D])
}

// b) MNKC là hình chữ nhật — MN, NK, KC, CM đỏ; góc vuông; AN = NK = CM gạch
function yB() {
  const h = boHinh({ mau: XANH })
  hcn(h); h.doan(B, D, { day: 2 }).doan(A, K, { day: 2 })
  h.doan(M, N, { mau: DO, day: 2.6 }).doan(N, K, { mau: DO, day: 2.6 }).doan(K, C, { mau: DO, day: 2.6 }).doan(C, M, { mau: DO, day: 2.6 })
  vuong(h, N, A, B, XANH); vuong(h, N, K, M, DO); vuong(h, M, C, D, DO)
  gach(h, A, N, 2); gach(h, N, K, 2, DO); gach(h, C, M, 2, DO)
  ten(h).diem(K, 'K', { huong: 20 })
  return xong(h)
}

// c) DKCB là hình thang cân — DK, KC, CB, BD đỏ; ∠KDB = ∠CBD = ∠ADB
function yC() {
  const h = boHinh({ mau: XANH })
  hcn(h); h.doan(B, D, { mau: DO, day: 2.6 }).doan(A, K, { day: 1.8 })
  h.doan(D, K, { mau: DO, day: 2.6 }).doan(K, C, { mau: DO, day: 2.6 })
  h.doan(B, C, { mau: DO, day: 2.6 })
  vuong(h, N, A, B)
  goc(h, D, K, B, 26, DO); goc(h, B, C, D, 26, DO); goc(h, D, A, B, 20)
  gach(h, A, N, 2); gach(h, N, K, 2)
  ten(h).diem(K, 'K', { huong: 20 })
  return xong(h)
}

// d) PN, AC, KM đồng quy tại trọng tâm G của △AKP — ba trung tuyến đỏ; trung điểm N, M, C gạch
function yD() {
  const h = boHinh({ mau: XANH })
  hcn(h)
  h.doan(A, K, { day: 2 }).doan(K, P, { day: 2 }).doan(P, A, { day: 2 })
  h.doan(P, N, { mau: DO, day: 2.6 }).doan(K, M, { mau: DO, day: 2.6 }).doan(A, C, { mau: DO, day: 2.6 })
  gach(h, A, N, 1); gach(h, N, K, 1); gach(h, A, M, 2); gach(h, M, P, 2); gach(h, K, C, 3); gach(h, C, P, 3)
  ten(h).diem(K, 'K', { huong: 20 }).diem(P, 'P', { huong: 30 }).diem(G, 'G', { huong: 270, mau: DO })
  return xong(h, [A, B, C, D, K, P])
}

export const HINH = { HHC017503: yA(), HHC017504: yB(), HHC017505: yC(), HHC017506: yD() }
