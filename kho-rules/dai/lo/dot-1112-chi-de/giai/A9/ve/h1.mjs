// Hình giải khúc h1 của A9-HK1 (đợt 11/12) — một câu một hình, đủ điểm của cả bài.
// Chạy: node kho-rules/dai/lo/dot-1112-chi-de/giai/xuat-hinh.mjs A9 A9-HK1 h1
import { boHinh } from '../../../../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const d2r = Math.PI / 180
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
// gạch đánh dấu đoạn bằng nhau (n gạch ở giữa đoạn)
const gach = (h, p, q, n = 1, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
// ký hiệu góc vuông tại p, hai cạnh hướng về q1, q2
const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 11
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
// điểm trong góc (q1 - p - q2), cách p một đoạn k, để đặt số đo góc
const trongGoc = (p, q1, q2, k) => { const u = donVi(p, q1), v = donVi(p, q2), w = donVi([0, 0], [u[0] + v[0], u[1] + v[1]]); return [p[0] + w[0] * k, p[1] + w[1] * k] }
// cung nhỏ đánh dấu góc tại p giữa hai tia hướng q1, q2, bán kính r
const cungGoc = (h, p, q1, q2, r, mau = XANH) => {
  const a1 = Math.atan2(q1[1] - p[1], q1[0] - p[0]), a2 = Math.atan2(q2[1] - p[1], q2[0] - p[0])
  let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI
  h.cung(p, r, a1, a1 + d, { mau, day: 1.3 })
}

// ---------- Câu 17: (O), GH đường kính, GFE = 65° ----------
function c17() {
  const R = 110, O = [200, 150]
  const P = (t) => [O[0] + R * Math.cos(t * d2r), O[1] - R * Math.sin(t * d2r)]
  const G = P(180), H = P(0), E = P(50), F = P(-75)
  const h = boHinh({ mau: XANH })
  h.duongTron(O, R)
  h.doan(G, H).doan(G, E).doan(G, F).doan(E, F)
  h.doan(O, E, { mau: DO, dut: true }).doan(O, F, { mau: DO, dut: true })
  cungGoc(h, F, G, E, 20); cungGoc(h, G, E, H, 30)
  h.diem(G, 'G', { huong: 180 }).diem(H, 'H', { huong: 0 }).diem(E, 'E', { huong: 60 }).diem(F, 'F', { huong: -80 }).diem(O, 'O', { huong: -90 })
  h.ten(trongGoc(F, G, E, 40), '65°', { nghieng: false })
  h.ten(trongGoc(G, E, H, 52), 'x')
  return h.svg([60, 20, 290, 260], 380, O, 16)
}

// ---------- Bài 19: (O;5), ∠ABC = 70°, (câu e) ∠BAC = 50° ----------
function b19() {
  const R = 110, O = [200, 150]
  const P = (t) => [O[0] + R * Math.cos(t * d2r), O[1] - R * Math.sin(t * d2r)]
  const A = P(200), B = P(80), C = P(-20)
  const Hh = giua(A, C)
  // K = chân đường cao hạ từ C xuống AB
  const ab = [B[0] - A[0], B[1] - A[1]], t = ((C[0] - A[0]) * ab[0] + (C[1] - A[1]) * ab[1]) / (ab[0] ** 2 + ab[1] ** 2)
  const K = [A[0] + t * ab[0], A[1] + t * ab[1]]
  const h = boHinh({ mau: XANH })
  h.duongTron(O, R)
  h.doan(A, B).doan(B, C).doan(C, A)
  h.doan(O, A, { mau: DO, dut: true }).doan(O, B, { mau: DO, dut: true }).doan(O, C, { mau: DO, dut: true }).doan(O, Hh, { mau: DO, dut: true }).doan(C, K, { mau: DO, dut: true })
  vuong(h, Hh, O, A, DO); vuong(h, K, C, A, DO)
  cungGoc(h, B, A, C, 22); cungGoc(h, A, B, C, 26)
  h.diem(A, 'A', { huong: 180 }).diem(B, 'B', { huong: 90 }).diem(C, 'C', { huong: 0 }).diem(O, 'O', { huong: 100 })
  h.diem(Hh, 'H', { huong: -90 }).diem(K, 'K', { huong: 150 })
  h.ten(trongGoc(B, A, C, 44), '70°', { nghieng: false })
  h.ten(trongGoc(A, B, C, 50), '50°', { nghieng: false })
  return h.svg([55, 15, 290, 260], 380, O, 16)
}

// ---------- Bài 20: tam giác đều ABC cạnh 5, nửa đường tròn đường kính BC ----------
function b20() {
  const B = [40, 300], C = [340, 300], O = [190, 300], A = [190, 300 - 150 * Math.sqrt(3)], r = 150
  const D = [O[0] + r * Math.cos(120 * d2r), O[1] - r * Math.sin(120 * d2r)]
  const E = [O[0] + r * Math.cos(60 * d2r), O[1] - r * Math.sin(60 * d2r)]
  const K = giua(B, D)
  const h = boHinh({ mau: XANH })
  h.doan(A, B).doan(B, C).doan(C, A)
  h.cung(O, r, Math.PI, 2 * Math.PI, { day: 1.8 })
  h.doan(O, D).doan(O, E)
  h.doan(O, A, { mau: DO, dut: true }).doan(O, K, { mau: DO, dut: true })
  vuong(h, K, O, D, DO)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(O, 'O', { huong: -90 })
  h.diem(D, 'D', { huong: 150 }).diem(E, 'E', { huong: 30 }).diem(K, 'K', { huong: 200 })
  return h.svg([10, 10, 350, 325], 380, [190, 190], 16)
}

// ---------- Bài 22: (O;R), đường kính AB, dây AC, H trung điểm AC, tiếp tuyến tại C cắt OH ở M ----------
function b22() {
  const R = 100, O = [200, 150]
  const P = (t) => [O[0] + R * Math.cos(t * d2r), O[1] - R * Math.sin(t * d2r)]
  const A = P(180), B = P(0), C = P(70)
  const Hh = giua(A, C)
  const oh = [Hh[0] - O[0], Hh[1] - O[1]], oc = [C[0] - O[0], C[1] - O[1]]
  const tt = (oc[0] * oc[0] + oc[1] * oc[1]) / (oh[0] * oc[0] + oh[1] * oc[1])
  const M = [O[0] + tt * oh[0], O[1] + tt * oh[1]]
  const K = [C[0], O[1]], I = giua(C, K)
  const h = boHinh({ mau: XANH })
  h.duongTron(O, R)
  h.doan(A, B).doan(A, C).doan(C, B).doan(O, M).doan(C, M).doan(A, M)
  h.doan(O, C, { mau: DO, dut: true }).doan(C, K, { mau: DO, dut: true })
  gach(h, A, Hh); gach(h, Hh, C)
  gach(h, C, I, 2); gach(h, I, K, 2)
  vuong(h, K, C, A, DO); vuong(h, C, O, M, DO)
  cungGoc(h, A, B, C, 28)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: 0 }).diem(C, 'C', { huong: 60 }).diem(O, 'O', { huong: -90 })
  h.diem(Hh, 'H', { huong: 150 }).diem(M, 'M', { huong: 90 }).diem(K, 'K', { huong: -90 }).diem(I, 'I', { huong: 0 })
  h.ten(trongGoc(A, B, C, 48), 'α')
  return h.svg([55, -20, 290, 285], 380, O, 16)
}

export const HINH = { 'g-h1-c17': c17(), 'g-h1-b19': b19(), 'g-h1-b20': b20(), 'g-h1-b22': b22() }
