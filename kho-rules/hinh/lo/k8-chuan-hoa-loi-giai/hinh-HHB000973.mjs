// Hình riêng từng ý — HHB000973 (△ABC vuông tại A, M trung điểm BC, D, E hình chiếu của M trên AB, AC; P, Q trung điểm BM, MC).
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

// Toạ độ toán (y hướng lên): A(0;0) B(0;2.8) C(4;0); M = trung điểm BC; D(0;1.4); E(2;0)
const S = 66, X0 = 28, Y0 = 215
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const A = pt(0, 0), B = pt(0, 2.8), C = pt(4, 0), M = giua(B, C), D = giua(A, B), E = giua(A, C), P = giua(B, M), Q = giua(M, C)
const ps = [A, B, C]
const tamGiac = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }) }
const ten = (h, ds) => {
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: 110 }).diem(C, 'C', { huong: -30 }).diem(M, 'M', { huong: 40 })
  if (ds.includes('DE')) h.diem(D, 'D', { huong: 180 }).diem(E, 'E', { huong: -90 })
  if (ds.includes('PQ')) h.diem(P, 'P', { huong: 80 }).diem(Q, 'Q', { huong: 50 })
}

// a) ADME là hình chữ nhật — tứ giác đỏ, góc vuông tại M đỏ (ba góc vuông còn lại xanh)
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(D, M, { day: 2 }).doan(M, E, { day: 2 })
  daGiac(h, [A, D, M, E])
  vuong(h, A, D, E); vuong(h, D, A, M); vuong(h, E, A, M); vuong(h, M, D, E, DO)
  ten(h, ['DE'])
  return xong(h, ps)
}

// b) DE = AM = ½BC — hai đường chéo DE, AM đỏ cùng gạch; BM = MC gạch xanh
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(D, M, { day: 2 }).doan(M, E, { day: 2 }).doan(D, E, { mau: DO, day: 2.4 }).doan(A, M, { mau: DO, day: 2.4 })
  vuong(h, A, D, E); vuong(h, D, A, M); vuong(h, E, A, M)
  gach(h, D, E, 2, DO, 0.3); gach(h, A, M, 2, DO, 0.3); gach(h, B, M, 1); gach(h, M, C, 1)
  ten(h, ['DE'])
  return xong(h, ps)
}

// c) DPQE là hình bình hành — tứ giác đỏ; D, E trung điểm AB, AC; P, Q trung điểm BM, MC
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(D, M, { day: 2 }).doan(M, E, { day: 2 })
  daGiac(h, [D, P, Q, E])
  gach(h, A, D, 1); gach(h, D, B, 1); gach(h, A, E, 2); gach(h, E, C, 2)
  gach(h, B, P, 3); gach(h, P, M, 3); gach(h, M, Q, 3); gach(h, Q, C, 3)
  vuong(h, D, A, M); vuong(h, E, A, M)
  ten(h, ['DE', 'PQ'])
  return xong(h, ps)
}

// d) Điều kiện AB = AC — tam giác vuông cân tại A: AB, AC gạch đỏ; DPQE là hình chữ nhật (góc vuông tại P đỏ); AM ⊥ BC, DP ∥ AM
function yD() {
  const h = boHinh({ mau: XANH })
  const B2 = pt(0, 3), C2 = pt(3, 0), A2 = A, M2 = giua(B2, C2), D2 = giua(A2, B2), E2 = giua(A2, C2), P2 = giua(B2, M2), Q2 = giua(M2, C2)
  h.doan(A2, B2, { day: 2 }).doan(B2, C2, { day: 2 }).doan(A2, C2, { day: 2 })
  h.doan(A2, M2, { day: 2 }).doan(D2, M2).doan(M2, E2)
  daGiac(h, [D2, P2, Q2, E2])
  vuong(h, P2, D2, Q2, DO); vuong(h, M2, A2, C2)
  gach(h, A2, B2, 2, DO, 0.25); gach(h, A2, C2, 2, DO, 0.25)
  h.diem(A2, 'A', { huong: 225 }).diem(B2, 'B', { huong: 110 }).diem(C2, 'C', { huong: -30 }).diem(M2, 'M', { huong: 40 })
    .diem(D2, 'D', { huong: 180 }).diem(E2, 'E', { huong: -90 }).diem(P2, 'P', { huong: 80 }).diem(Q2, 'Q', { huong: 50 })
  return xong(h, [A2, B2, C2])
}

export const HINH = { HHC017311: yA(), HHC017312: yB(), HHC017313: yC(), HHC017314: yD() }
