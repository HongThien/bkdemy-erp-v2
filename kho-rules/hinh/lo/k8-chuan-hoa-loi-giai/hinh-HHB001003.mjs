// Hình riêng từng ý — HHB001003 (△ABC, M, N trung điểm AB, AC; K sao cho N là trung điểm MK).
// Luật như sổ tay (spec-so-tay-kien-thuc §4): hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt;
// tên điểm do scripts/anh/nhan_khong_de.mjs chọn chỗ (không đè đường). Toạ độ dựng từ hình học thật (toạ độ toán, y hướng lên → pt()).
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 10
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const gach = (h, p, q, n, mau = XANH, pos = 0.5) => {
  const m = [p[0] + (q[0] - p[0]) * pos, p[1] + (q[1] - p[1]) * pos], u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
// n cung đánh dấu góc q1-p-q2 (cung ngắn), bán kính r, r+4, …
const goc = (h, p, q1, q2, r = 22, n = 1, mau = XANH) => {
  const a1 = Math.atan2(-(q1[1] - p[1]), q1[0] - p[0]), a2 = Math.atan2(-(q2[1] - p[1]), q2[0] - p[0])
  let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI
  for (let i = 0; i < n; i++) h.cung(p, r + 4 * i, -a1, -(a1 + d), { mau, day: 1.5 })
}
const giao = (p1, p2, p3, p4) => {
  const d1 = [p2[0] - p1[0], p2[1] - p1[1]], d2 = [p4[0] - p3[0], p4[1] - p3[1]]
  const t = ((p3[0] - p1[0]) * d2[1] - (p3[1] - p1[1]) * d2[0]) / (d1[0] * d2[1] - d1[1] * d2[0])
  return [p1[0] + d1[0] * t, p1[1] + d1[1] * t]
}
const xong = (h, ps) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
// đa giác tô đỏ (đóng kín)
const daGiac = (h, ps, mau = DO, day = 2.4) => ps.forEach((p, i) => h.doan(p, ps[(i + 1) % ps.length], { mau, day }))

// Toạ độ toán (y hướng lên): B(0;0) C(4;0) A(1.48;2.4); M, N trung điểm AB, AC; K = 2N − M
const S = 58, X0 = 28, Y0 = 170
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const B = pt(0, 0), C = pt(4, 0), A = pt(1.48, 2.4), M = giua(A, B), N = giua(A, C), K = [2 * N[0] - M[0], 2 * N[1] - M[1]]
const ps = [A, B, C, K]
const tamGiac = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }) }
const ten = (h, du) => {
  h.diem(A, 'A', { huong: 100 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -45 }).diem(M, 'M', { huong: 160 }).diem(N, 'N', { huong: 80 })
  if (du.includes('K')) h.diem(K, 'K', { huong: 20 })
}

// a) BC = 2MN — MN đỏ (đường trung bình), M, N là trung điểm AB, AC
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(M, N, { mau: DO, day: 2.4 })
  gach(h, A, M, 1); gach(h, M, B, 1); gach(h, A, N, 2); gach(h, N, C, 2)
  ten(h, '')
  return xong(h, [A, B, C])
}

// b) BMKC là hình bình hành — tứ giác đỏ; MN = NK gạch xanh
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(M, K, { day: 2 }).doan(C, K, { day: 2 })
  daGiac(h, [B, M, K, C])
  gach(h, A, M, 1); gach(h, M, B, 1); gach(h, A, N, 2); gach(h, N, C, 2); gach(h, M, N, 3); gach(h, N, K, 3)
  ten(h, 'K')
  return xong(h, ps)
}

// c) AKCM là hình bình hành — tứ giác đỏ; N trung điểm của AC và MK
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(M, K, { day: 2 }).doan(C, K, { day: 2 }).doan(A, K, { day: 2 }).doan(M, C, { day: 2 })
  daGiac(h, [A, K, C, M])
  gach(h, A, N, 2); gach(h, N, C, 2); gach(h, M, N, 3); gach(h, N, K, 3)
  ten(h, 'K')
  return xong(h, ps)
}

// d) Điều kiện CA = CB — tam giác cân tại C: AKCM là hình chữ nhật (góc vuông tại M đỏ), AC = MK = BC gạch đỏ
function yD() {
  const h = boHinh({ mau: XANH })
  const A2 = pt(1.5, 3.12), M2 = giua(A2, B), N2 = giua(A2, C), K2 = [2 * N2[0] - M2[0], 2 * N2[1] - M2[1]]
  h.doan(A2, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A2, C, { day: 2 }).doan(M2, K2, { day: 2 }).doan(C, K2, { day: 2 }).doan(A2, K2, { day: 2 }).doan(M2, C, { day: 2 })
  daGiac(h, [A2, K2, C, M2])
  vuong(h, M2, A2, C, DO)
  gach(h, A2, C, 2, DO, 0.3); gach(h, M2, K2, 2, DO, 0.3); gach(h, B, C, 2, DO)
  h.diem(A2, 'A', { huong: 100 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -45 }).diem(M2, 'M', { huong: 160 }).diem(N2, 'N', { huong: 80 }).diem(K2, 'K', { huong: 20 })
  return xong(h, [A2, B, C, K2])
}

export const HINH = { HHC017422: yA(), HHC017423: yB(), HHC017424: yC(), HHC017425: yD() }
