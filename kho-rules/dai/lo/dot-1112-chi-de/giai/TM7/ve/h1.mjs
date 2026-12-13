// Hình giải khúc h1 — TM7-CK1 (Câu 19, 20, Bài 9, Bài 10). Chạy: node …/giai/xuat-hinh.mjs TM7 TM7-CK1 h1
import { boHinh } from '../../../../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const gach = (h, p, q, n = 1, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
// dấu × ở trung điểm đoạn pq (nhóm đoạn bằng nhau thứ 4 — luật: tối đa 3 gạch)
const cheo = (h, p, q, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]], k = 4.5
  const a = [(u[0] + v[0]) * k / Math.SQRT2, (u[1] + v[1]) * k / Math.SQRT2], b = [(u[0] - v[0]) * k / Math.SQRT2, (u[1] - v[1]) * k / Math.SQRT2]
  h.doan([m[0] - a[0], m[1] - a[1]], [m[0] + a[0], m[1] + a[1]], { mau, day: 1.3 })
  h.doan([m[0] - b[0], m[1] - b[1]], [m[0] + b[0], m[1] + b[1]], { mau, day: 1.3 })
}
const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 11
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const goc = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0])
// cung đánh dấu góc tại p giữa hai tia hướng q1, q2 (góc nhỏ hơn 180°)
const cungGoc = (h, p, q1, q2, r, mau = XANH) => {
  let a = goc(p, q1), b = goc(p, q2)
  if (b - a > Math.PI) b -= 2 * Math.PI
  if (a - b > Math.PI) a -= 2 * Math.PI
  h.cung(p, r, Math.min(a, b), Math.max(a, b), { mau, day: 1.3 })
}
const xoay = (p, tam, t) => { const c = Math.cos(t), s = Math.sin(t), x = p[0] - tam[0], y = p[1] - tam[1]; return [tam[0] + x * c - y * s, tam[1] + x * s + y * c] }

export const TOA = {}

function cau19() {
  const A = [40, 30], B = [10, 135], C = [190, 160]
  const dich = (p) => { const q = xoay(p, [100, 100], 0.35); return [q[0] + 250, q[1] - 5] }
  const D = dich(A), E = dich(B), F = dich(C)
  TOA.c19 = { A, B, C, D, E, F }
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 })
  h.doan(D, E, { day: 2 }).doan(E, F, { day: 2 }).doan(D, F, { day: 2 })
  gach(h, A, B, 1); gach(h, D, E, 1); gach(h, A, C, 2); gach(h, D, F, 2); gach(h, B, C, 3); gach(h, E, F, 3)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 })
  h.diem(D, 'D', { huong: 90 }).diem(E, 'E', { huong: 200 }).diem(F, 'F', { huong: -20 })
  return h.svg([-10, -5, 520, 200], 560, [260, 100], 16)
}

function cau20() {
  const L = 30, Y0 = 170
  const M = [L, Y0], P = [L + 150, Y0], N = [L + 100 * Math.cos(Math.PI / 3), Y0 - 100 * Math.sin(Math.PI / 3)]
  const X = [L + 420, Y0], Z = [L + 270, Y0], Y = [X[0] - 100 * Math.cos(Math.PI / 3), Y0 - 100 * Math.sin(Math.PI / 3)]
  TOA.c20 = { M, N, P, X, Y, Z }
  const h = boHinh({ mau: XANH })
  h.doan(M, N, { day: 2 }).doan(N, P, { day: 2 }).doan(M, P, { day: 2 })
  h.doan(X, Y, { day: 2 }).doan(Y, Z, { day: 2 }).doan(X, Z, { day: 2 })
  gach(h, M, N, 1); gach(h, X, Y, 1); gach(h, M, P, 2); gach(h, X, Z, 2)
  cungGoc(h, M, N, P, 22); cungGoc(h, X, Y, Z, 22)
  h.diem(M, 'M', { huong: 200 }).diem(N, 'N', { huong: 90 }).diem(P, 'P', { huong: -20 })
  h.diem(X, 'X', { huong: -20 }).diem(Y, 'Y', { huong: 90 }).diem(Z, 'Z', { huong: 200 })
  return h.svg([5, 55, 470, 150], 560, [240, 130], 16)
}

function bai9() {
  // vuông tại A: A góc dưới trái, AB đứng (B trên A), AC ngang (trạm kiểm lật lại 13/12); K trên tia đối của tia AB ⇒ dưới A
  const A = [50, 200], B = [50, 100], C = [250, 200]
  const AB = 100, AC = 200, BC = Math.hypot(AB, AC)
  const M = [A[0] + AC * AB / (AB + BC), 200]            // chân phân giác góc B: AM/MC = BA/BC (chỉ để DỰNG)
  const t = AB / BC, N = [B[0] + (C[0] - B[0]) * t, B[1] + (C[1] - B[1]) * t]  // BN = BA
  const NC = BC - AB, K = [A[0], A[1] + NC]               // AK = NC, K trên tia đối của tia AB
  // I = BM ∩ AN
  const d1 = [M[0] - B[0], M[1] - B[1]], d2 = [N[0] - A[0], N[1] - A[1]]
  const det = d1[0] * (-d2[1]) - d1[1] * (-d2[0])
  const s = ((A[0] - B[0]) * (-d2[1]) - (A[1] - B[1]) * (-d2[0])) / det
  const I = [B[0] + d1[0] * s, B[1] + d1[1] * s]
  TOA.b9 = { A, B, C, M, N, K, I }
  const h = boHinh({ mau: XANH })
  h.doan(K, A, { day: 2 }).doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 })
  h.doan(B, M).doan(A, N).doan(M, N).doan(K, M)
  vuong(h, A, B, C)
  gach(h, A, B, 1); gach(h, B, N, 1); gach(h, A, K, 2); gach(h, N, C, 2)
  cungGoc(h, B, A, M, 20); cungGoc(h, B, A, M, 26); cungGoc(h, B, M, N, 20); cungGoc(h, B, M, N, 26)
  h.diem(A, 'A', { huong: 180 }).diem(B, 'B', { huong: 150 }).diem(C, 'C', { huong: -20 }).diem(M, 'M', { huong: -60 })
  h.diem(N, 'N', { huong: 60 }).diem(K, 'K', { huong: 200 }).diem(I, 'I', { huong: 170 })
  return h.svg([5, 75, 290, 285], 400, [150, 220], 16)
}

function bai10() {
  const N = [30, 110], P = [190, 130], M = [90, 30]
  const I = giua(N, P), D = [2 * I[0] - M[0], 2 * I[1] - M[1]]
  const H = giua(M, N), E = [2 * H[0] - P[0], 2 * H[1] - P[1]]
  TOA.b10 = { M, N, P, I, D, H, E }
  const h = boHinh({ mau: XANH })
  h.doan(M, N, { day: 2 }).doan(N, P, { day: 2 }).doan(M, P, { day: 2 })
  h.doan(M, D).doan(P, D).doan(P, E).doan(E, D)
  gach(h, N, I, 1); gach(h, I, P, 1); gach(h, M, I, 2); gach(h, I, D, 2)
  gach(h, M, H, 3); gach(h, H, N, 3); cheo(h, P, H); cheo(h, H, E)
  h.diem(M, 'M', { huong: 90 }).diem(N, 'N', { huong: 200 }).diem(P, 'P', { huong: -20 }).diem(I, 'I', { huong: 60 })
  h.diem(D, 'D', { huong: -20 }).diem(H, 'H', { huong: 150 }).diem(E, 'E', { huong: 200 })
  return h.svg([-105, -5, 330, 245], 420, [60, 110], 16)
}

export const HINH = { 'g-h1-19': cau19(), 'g-h1-20': cau20(), 'g-h1-b9': bai9(), 'g-h1-b10': bai10() }
