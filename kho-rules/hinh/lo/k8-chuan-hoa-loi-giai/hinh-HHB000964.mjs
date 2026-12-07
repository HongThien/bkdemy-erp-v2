// Hình riêng từng ý — HHB000964 (hình thoi ABCD, O = AC ∩ BD; qua B song song AC, qua C song song BD, hai đường thẳng cắt nhau tại K).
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

// Toạ độ toán (y hướng lên): O(0;0) A(−3;0) C(3;0) B(0;1.8) D(0;−1.8); K = B + C − O
const S = 48, X0 = 160, Y0 = 110
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const O = pt(0, 0), A = pt(-3, 0), C = pt(3, 0), B = pt(0, 1.8), D = pt(0, -1.8), K = pt(3, 1.8)
const ps = [A, B, C, D, K]
const thoi = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }).doan(A, C).doan(B, D).doan(B, K, { day: 2 }).doan(C, K, { day: 2 }) }
const ten = (h) => h.diem(A, 'A', { huong: 180 }).diem(B, 'B', { huong: 90 }).diem(C, 'C', { huong: -30 }).diem(D, 'D', { huong: -90 }).diem(K, 'K', { huong: 40 }).diem(O, 'O', { huong: 225 })

// a) OBKC là hình chữ nhật — tứ giác đỏ, góc vuông tại O đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  thoi(h)
  daGiac(h, [O, B, K, C])
  vuong(h, O, B, C, DO)
  gach(h, A, B, 1); gach(h, B, C, 1); gach(h, C, D, 1); gach(h, D, A, 1)
  ten(h)
  return xong(h, ps)
}

// b) AB = OK — AB, OK đỏ cùng gạch; BC cũng gạch (cầu nối)
function yB() {
  const h = boHinh({ mau: XANH })
  thoi(h)
  h.doan(O, K, { mau: DO, day: 2.4 }).doan(A, B, { mau: DO, day: 2.4 })
  gach(h, A, B, 2, DO); gach(h, O, K, 2, DO, 0.8); gach(h, B, C, 2, XANH, 0.2)
  ten(h)
  return xong(h, ps)
}

// c) Điều kiện: ABCD là hình vuông — OBKC vuông: OB = OC gạch đỏ, AC = BD
function yC() {
  const h = boHinh({ mau: XANH })
  const A2 = pt(-2, 0), C2 = pt(2, 0), B2 = pt(0, 2), D2 = pt(0, -2), K2 = pt(2, 2)
  h.doan(A2, B2, { day: 2 }).doan(B2, C2, { day: 2 }).doan(C2, D2, { day: 2 }).doan(D2, A2, { day: 2 }).doan(A2, C2).doan(B2, D2).doan(B2, K2, { day: 2 }).doan(C2, K2, { day: 2 })
  daGiac(h, [O, B2, K2, C2])
  vuong(h, O, B2, C2, DO)
  gach(h, O, B2, 2, DO); gach(h, O, C2, 2, DO); gach(h, O, A2, 2); gach(h, O, D2, 2)
  h.diem(A2, 'A', { huong: 180 }).diem(B2, 'B', { huong: 90 }).diem(C2, 'C', { huong: -30 }).diem(D2, 'D', { huong: -90 }).diem(K2, 'K', { huong: 40 }).diem(O, 'O', { huong: 225 })
  return xong(h, [A2, B2, C2, D2, K2])
}

export const HINH = { HHC017285: yA(), HHC017286: yB(), HHC017287: yC() }
