// Hình riêng từng ý — HHB000962 (△ABC cân tại A, trung tuyến AM; I trung điểm AC; K đối xứng với M qua I).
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

// Toạ độ toán (y hướng lên): B(0;0) M(2;0) C(4;0) A(2;3); I = trung điểm AC; K = 2I − M
const S = 62, X0 = 30, Y0 = 200
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const B = pt(0, 0), M = pt(2, 0), C = pt(4, 0), A = pt(2, 3), I = giua(A, C), K = [2 * I[0] - M[0], 2 * I[1] - M[1]]
const ps = [A, B, C, K, M]
const nen = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(A, M, { day: 2 }) }
const ten = (h) => h.diem(A, 'A', { huong: 120 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -30 }).diem(M, 'M', { huong: -90 }).diem(K, 'K', { huong: 40 }).diem(I, 'I', { huong: 10 })

// a) AMCK là hình chữ nhật — tứ giác tô đỏ; góc vuông tại M (vừa chứng minh) đỏ; I trung điểm AC, MK
function yA() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(M, K, { day: 2 })
  daGiac(h, [A, M, C, K])
  vuong(h, M, A, C, DO)
  gach(h, A, I, 2); gach(h, I, C, 2); gach(h, M, I, 3); gach(h, I, K, 3)
  gach(h, B, M, 1); gach(h, M, C, 1)
  ten(h)
  return xong(h, ps)
}

// b) Điều kiện: △ABC vuông cân tại A — góc BAC = 90° đỏ, góc MAC = 45° (đỏ), MA = MC gạch đỏ
function yB() {
  const h = boHinh({ mau: XANH })
  const A2 = pt(2, 2), I2 = giua(A2, C), K2 = [2 * I2[0] - M[0], 2 * I2[1] - M[1]]
  h.doan(A2, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A2, C, { day: 2 }).doan(A2, M, { day: 2 }).doan(M, K2, { day: 2 })
  daGiac(h, [A2, M, C, K2])
  vuong(h, A2, B, C, DO); vuong(h, M, A2, C)
  goc(h, A2, M, C, 34, 1, DO)
  gach(h, A2, M, 2, DO); gach(h, M, C, 2, DO)
  h.diem(A2, 'A', { huong: 120 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -30 }).diem(M, 'M', { huong: -90 }).diem(K2, 'K', { huong: 40 }).diem(I2, 'I', { huong: 10 })
  return xong(h, [A2, B, C, K2, M])
}

export const HINH = { HHC017279: yA(), HHC017280: yB() }
