// Hình giải khúc h1 của A7-HK1 (Câu 42–45) — một câu một hình, đủ điểm của cả bài. Chạy: node …/giai/xuat-hinh.mjs A7 A7-HK1 h1
// TOADO xuất ra để tệp kiểm bằng số (tam-h1/kiem.mjs) dùng ĐÚNG toạ độ đã dựng. Toạ độ màn hình (y hướng xuống).
import { boHinh } from '../../../../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const dai = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1])
const donVi = (p, q) => { const d = dai(p, q); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const diemTren = (p, q, d) => { const u = donVi(p, q); return [p[0] + u[0] * d, p[1] + u[1] * d] }
// giao điểm hai ĐƯỜNG THẲNG pq và rs
const giao = (p, q, r, s) => {
  const a1 = q[1] - p[1], b1 = p[0] - q[0], c1 = a1 * p[0] + b1 * p[1]
  const a2 = s[1] - r[1], b2 = r[0] - s[0], c2 = a2 * r[0] + b2 * r[1]
  const dt = a1 * b2 - a2 * b1
  return [(b2 * c1 - b1 * c2) / dt, (a1 * c2 - a2 * c1) / dt]
}
const chanVuong = (p, a, b) => { const u = donVi(a, b), t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]; return [a[0] + u[0] * t, a[1] + u[1] * t] }
// gạch đánh dấu đoạn bằng nhau (n gạch ở giữa đoạn)
const gach = (h, p, q, n = 1, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.4, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
// cung đánh dấu góc q1-p-q2 bán kính r
const cungGoc = (h, p, q1, q2, r, mau = XANH) => {
  const a1 = Math.atan2(q1[1] - p[1], q1[0] - p[0]), a2 = Math.atan2(q2[1] - p[1], q2[0] - p[0])
  let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d <= -Math.PI) d += 2 * Math.PI
  h.cung(p, r, a1, a1 + d, { mau, day: 1.3 })
}
const vuong = (h, p, q1, q2, k = 10) => h.vuong(p, donVi(p, q1), donVi(p, q2), k)

// ── Câu 42 ──
const T42 = (() => {
  const A = [110, 40], B = [40, 200], C = [330, 200]
  const ab = dai(A, B), ac = dai(A, C)
  const D = [B[0] + (C[0] - B[0]) * ab / (ab + ac), 200]   // chân phân giác: DB/DC = AB/AC (chỉ để DỰNG hình)
  const E = diemTren(A, C, ab)                             // AE = AB
  const H = giao(A, D, B, E)
  return { A, B, C, D, E, H }
})()
function cau42() {
  const { A, B, C, D, E, H } = T42
  const h = boHinh({ mau: XANH })
  h.doan(A, B).doan(B, C).doan(A, C).doan(A, D).doan(B, E)
  gach(h, A, B, 1); gach(h, A, E, 1)
  cungGoc(h, A, B, D, 26); cungGoc(h, A, B, D, 31); cungGoc(h, A, D, E, 26); cungGoc(h, A, D, E, 31)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(D, 'D', { huong: -90 }).diem(E, 'E', { huong: 20 }).diem(H, 'H', { huong: 200 })
  return h.svg([10, 10, 350, 230], 380, [170, 130], 16)
}

// ── Câu 43 ──
const T43 = (() => {
  const A = [120, 40], B = [40, 200], C = [340, 200]
  const E = diemTren(A, C, dai(A, B))
  const K = giua(B, E)
  return { A, B, C, E, K }
})()
function cau43() {
  const { A, B, C, E, K } = T43
  const h = boHinh({ mau: XANH })
  h.doan(A, B).doan(B, C).doan(A, C).doan(B, E).doan(A, K)
  gach(h, A, B, 1); gach(h, A, E, 1); gach(h, B, K, 2); gach(h, K, E, 2)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(E, 'E', { huong: 30 }).diem(K, 'K', { huong: -60 })
  return h.svg([10, 10, 360, 230], 380, [180, 130], 16)
}

// ── Câu 44 ──
const T44 = (() => {
  const O = [50, 240], u = [1, 0], g = 50 * Math.PI / 180, v = [Math.cos(g), -Math.sin(g)]
  const pt = (w, d) => [O[0] + w[0] * d, O[1] + w[1] * d]
  const A = pt(u, 100), C = pt(u, 250), B = pt(v, 100), D = pt(v, 250)
  const E = giao(A, D, B, C), H = giao(O, E, C, D)
  return { O, A, B, C, D, E, H, X: pt(u, 285), Y: pt(v, 285) }
})()
function cau44() {
  const { O, A, B, C, D, E, H, X, Y } = T44
  const h = boHinh({ mau: XANH })
  h.doan(O, X).doan(O, Y).doan(A, D).doan(B, C).doan(C, D).doan(O, H)
  gach(h, O, A, 1); gach(h, O, B, 1); gach(h, A, C, 2); gach(h, B, D, 2)
  h.diem(O, 'O', { huong: 225 }).diem(A, 'A', { huong: -80 }).diem(C, 'C', { huong: -80 }).diem(B, 'B', { huong: 150 }).diem(D, 'D', { huong: 150 })
    .diem(E, 'E', { huong: 90 }).diem(H, 'H', { huong: -20 }).ten(X, 'x', { huong: -60 }).ten(Y, 'y', { huong: 160 })
  return h.svg([0, 0, 360, 275], 380, [160, 150], 16)
}

// ── Câu 45 ── (vuông tại A: A góc dưới trái, AB đứng, AC ngang)
const T45 = (() => {
  const A = [50, 110], B = [50, 20], C = [380, 110]
  const ab = dai(A, B), bc = dai(B, C), ac = dai(A, C)
  const D = [A[0] + ac * ab / (ab + bc), 110]              // BD phân giác: DA/DC = BA/BC (chỉ để DỰNG hình)
  const E = chanVuong(D, B, C)                             // DE ⊥ BC
  const F = giao(D, E, A, B)                               // DE cắt AB
  const H = giao(B, D, A, E)
  return { A, B, C, D, E, F, H }
})()
function cau45() {
  const { A, B, C, D, E, F, H } = T45
  const h = boHinh({ mau: XANH })
  h.doan(A, B).doan(B, C).doan(A, C).doan(B, D).doan(E, F).doan(A, F).doan(F, C).doan(A, E)
  vuong(h, A, B, C); vuong(h, E, C, D)
  cungGoc(h, B, A, D, 30); cungGoc(h, B, A, D, 35); cungGoc(h, B, D, E, 30); cungGoc(h, B, D, E, 35)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: 120 }).diem(C, 'C', { huong: -20 }).diem(D, 'D', { huong: 60 }).diem(E, 'E', { huong: 60 })
    .diem(F, 'F', { huong: 200 }).diem(H, 'H', { huong: 120 })
  return h.svg([0, 0, 430, 395], 380, [210, 200], 17)
}

export const TOADO = { T42, T43, T44, T45 }
export const HINH = { 'g-h1-42': cau42(), 'g-h1-43': cau43(), 'g-h1-44': cau44(), 'g-h1-45': cau45() }
