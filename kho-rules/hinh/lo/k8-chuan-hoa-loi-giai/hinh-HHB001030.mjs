// Hình riêng từng ý — HHB001030 (△ABC vuông tại A, AB < AC; M ∈ BC, BM > MC; N, D hình chiếu của M trên AB, AC; P đối xứng M qua N; Q chân đường vuông góc hạ từ M xuống AP).
// Luật như sổ tay (spec-so-tay-kien-thuc §4): hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt;
// tên điểm do scripts/anh/nhan_khong_de.mjs chọn chỗ (không đè đường). Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const chan = (p, a, b) => { const u = donVi(a, b), t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]; return [a[0] + u[0] * t, a[1] + u[1] * t] }
const giao = (p1, p2, q1, q2) => {
  const d = (p2[0] - p1[0]) * (q2[1] - q1[1]) - (p2[1] - p1[1]) * (q2[0] - q1[0])
  const t = ((q1[0] - p1[0]) * (q2[1] - q1[1]) - (q1[1] - p1[1]) * (q2[0] - q1[0])) / d
  return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])]
}

// Toạ độ toán (y hướng lên): A(0;0), AB ngang dài 2,2, AC đứng dài 3 (AB < AC); M cách C gần hơn (BM : BC = 0,65)
const S = 56, X0 = 70, Y0 = 215
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const A = pt(0, 0), B = pt(2.6, 0), C = pt(0, 3)
const M = [B[0] + 0.62 * (C[0] - B[0]), B[1] + 0.62 * (C[1] - B[1])]
const N = chan(M, A, B), D = chan(M, A, C), P = [2 * N[0] - M[0], 2 * N[1] - M[1]]
const Q = chan(M, A, P), I = giua(M, Q)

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
  return h.svg([x0, y0, w, hh], 360, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const tam = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, A, { day: 2 }) }

// a) ADMN là hình chữ nhật — bốn cạnh tô đỏ, bốn góc vuông
function yA() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(A, N, { mau: DO, day: 2.4 }).doan(N, M, { mau: DO, day: 2.4 }).doan(M, D, { mau: DO, day: 2.4 }).doan(D, A, { mau: DO, day: 2.4 })
  vuong(h, A, B, C, DO); vuong(h, N, A, M, DO); vuong(h, D, A, M, DO); vuong(h, M, N, D, DO)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 90 }).diem(M, 'M', { huong: 40 })
    .diem(N, 'N', { huong: -90 }).diem(D, 'D', { huong: 180 })
  return xong(h, [A, B, C])
}

// b) APND là hình bình hành — bốn cạnh AP, PN, ND, DA tô đỏ; NP = NM = AD gạch
function yB() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(N, M, { day: 2 }).doan(M, D, { day: 2 }).doan(N, P, { mau: DO, day: 2.4 }).doan(A, P, { mau: DO, day: 2.4 })
  h.doan(N, D, { mau: DO, day: 2.4 }).doan(D, A, { mau: DO, day: 2.4 })
  gach(h, N, M, 1); gach(h, N, P, 1, DO); gach(h, A, D, 1, DO)
  vuong(h, A, B, C); vuong(h, N, A, M)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 90 }).diem(M, 'M', { huong: 40 })
    .diem(N, 'N', { huong: -30 }).diem(D, 'D', { huong: 180 }).diem(P, 'P', { huong: -90 })
  return xong(h, [A, B, C, P])
}

// c) ND đi qua trung điểm I của MQ — ND, I tô đỏ; ND ∥ PQ, N trung điểm MP
function yC() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(N, M, { day: 2 }).doan(M, D).doan(N, P, { day: 2 }).doan(A, P, { day: 2 }).doan(P, Q).doan(M, Q, { day: 2 }).doan(Q, A)
  h.doan(N, D, { mau: DO, day: 2.6 })
  vuong(h, Q, M, P)
  gach(h, N, M, 1); gach(h, N, P, 1); gach(h, M, I, 2, DO); gach(h, I, Q, 2, DO)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 90 }).diem(M, 'M', { huong: 40 })
    .diem(N, 'N', { huong: -30 }).diem(D, 'D', { huong: 180 }).diem(P, 'P', { huong: -90 }).diem(Q, 'Q', { huong: 150 }).diem(I, 'I', { huong: 120, mau: DO })
  return xong(h, [A, B, C, P, Q])
}

export const HINH = { HHC017514: yA(), HHC017515: yB(), HHC017516: yC() }
