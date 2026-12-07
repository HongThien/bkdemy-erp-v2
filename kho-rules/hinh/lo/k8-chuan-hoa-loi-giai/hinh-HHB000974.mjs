// Hình riêng từng ý — HHB000974 (hình chữ nhật ABCD, I thuộc tia DC với CD = CI; O = AC ∩ BD; M trung điểm BI; S = DA ∩ IB; K = BD ∩ AI).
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

// Toạ độ toán (y hướng lên): D(0;0) C(2;0) I(4;0) A(0;1.5) B(2;1.5); O(1;0.75); M(3;0.75); S(0;3); K(4/3;0.5)
const S_ = 62, X0 = 28, Y0 = 215
const pt = (x, y) => [X0 + S_ * x, Y0 - S_ * y]
const D = pt(0, 0), C = pt(2, 0), I = pt(4, 0), A = pt(0, 1.5), B = pt(2, 1.5)
const O = giua(A, C), M = giua(B, I), S = pt(0, 3), K = giao(B, D, A, I)
const ps = [D, I, S], ps0 = [D, I, A, B]
const hcn = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const ten = (h, du) => {
  h.diem(A, 'A', { huong: 180 }).diem(B, 'B', { huong: 80 }).diem(C, 'C', { huong: -90 }).diem(D, 'D', { huong: 225 }).diem(I, 'I', { huong: -40 })
  if (du.includes('O')) h.diem(O, 'O', { huong: 135 })
  if (du.includes('M')) h.diem(M, 'M', { huong: 50 })
  if (du.includes('S')) h.diem(S, 'S', { huong: 135 })
  if (du.includes('K')) h.diem(K, 'K', { mau: DO, huong: 100 })
}

// a) ABIC là hình bình hành — tứ giác AB, BI, IC, CA đỏ; CD = CI gạch xanh
function yA() {
  const h = boHinh({ mau: XANH })
  hcn(h)
  h.doan(C, I, { day: 2 }).doan(A, C).doan(B, I)
  daGiac(h, [A, B, I, C])
  gach(h, D, C, 1); gach(h, C, I, 1)
  vuong(h, D, A, C)
  ten(h, '')
  return xong(h, ps0)
}

// b) BOCM là hình thoi — tứ giác đỏ, OB = OC gạch đỏ; M trung điểm BI
function yB() {
  const h = boHinh({ mau: XANH })
  hcn(h)
  h.doan(C, I, { day: 2 }).doan(A, C).doan(B, D).doan(B, I).doan(C, M)
  daGiac(h, [B, O, C, M])
  gach(h, O, B, 2, DO); gach(h, O, C, 2, DO); gach(h, B, M, 1); gach(h, M, I, 1)
  ten(h, 'OM')
  return xong(h, ps0)
}

// c) S, K, C thẳng hàng — SC đỏ đi qua K; C, B, A là trung điểm DI, SI, SD
function yC() {
  const h = boHinh({ mau: XANH })
  hcn(h)
  h.doan(C, I, { day: 2 }).doan(A, S, { day: 2 }).doan(B, S, { day: 2 }).doan(S, I, { day: 2 }).doan(A, I).doan(B, D)
  h.doan(S, C, { mau: DO, day: 2.4 })
  gach(h, D, C, 1); gach(h, C, I, 1); gach(h, S, B, 2); gach(h, B, I, 2); gach(h, S, A, 3); gach(h, A, D, 3)
  ten(h, 'SK')
  return xong(h, ps)
}

// d) Điều kiện ABCD là hình vuông — BOCM là hình vuông: góc vuông tại O đỏ, OB = OC gạch đỏ
function yD() {
  const h = boHinh({ mau: XANH })
  const A2 = pt(0, 2), B2 = pt(2, 2), O2 = pt(1, 1), M2 = giua(B2, I)
  h.doan(A2, B2, { day: 2 }).doan(B2, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A2, { day: 2 }).doan(C, I, { day: 2 }).doan(A2, C).doan(B2, D).doan(B2, I).doan(C, M2)
  daGiac(h, [B2, O2, C, M2])
  vuong(h, O2, B2, C, DO)
  gach(h, O2, B2, 2, DO); gach(h, O2, C, 2, DO); gach(h, O2, A2, 2); gach(h, O2, D, 2)
  h.diem(A2, 'A', { huong: 180 }).diem(B2, 'B', { huong: 80 }).diem(C, 'C', { huong: -90 }).diem(D, 'D', { huong: 225 }).diem(I, 'I', { huong: -40 })
    .diem(O2, 'O', { huong: 135 }).diem(M2, 'M', { huong: 50 })
  return xong(h, [D, I, pt(0, 2)])
}

export const HINH = { HHC017315: yA(), HHC017316: yB(), HHC017317: yC(), HHC017318: yD() }
