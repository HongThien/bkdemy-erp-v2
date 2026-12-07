// Hình riêng từng ý — HHB001011 (hình bình hành ABCD, phân giác góc BAD cắt BC tại trung điểm M; N trung điểm AD; O = AC ∩ BD; K = AM ∩ BO).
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

// Toạ độ toán (y hướng lên): A(0;0) D(4;0) B = 2(cos65,4°; sin65,4°) ≈ (0,833;1,818) — AB = 2, AD = 4; C = B + AD; M trung điểm BC (BM = AB ⇒ AM phân giác)
const S = 56, X0 = 28, Y0 = 135
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const t = 65.38 * Math.PI / 180
const A = pt(0, 0), D = pt(4, 0), B = pt(2 * Math.cos(t), 2 * Math.sin(t)), C = pt(4 + 2 * Math.cos(t), 2 * Math.sin(t))
const M = giua(B, C), N = giua(A, D), O = giua(A, C), K = giao(A, M, B, D)
const ps = [A, B, C, D]
const hbh = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const ten = (h, du) => {
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: 110 }).diem(C, 'C', { huong: 30 }).diem(D, 'D', { huong: -45 }).diem(M, 'M', { huong: 80 })
  if (du.includes('N')) h.diem(N, 'N', { huong: -90 })
  if (du.includes('O')) h.diem(O, 'O', { huong: -20 })
  if (du.includes('K')) h.diem(K, 'K', { mau: DO, huong: 120 })
}

// a) AD = 2AB — AB = BM gạch đỏ (△ABM cân tại B), BM = MC; ba góc BAM, MAD, AMB đánh dấu
function yA() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  h.doan(A, M, { day: 2 })
  goc(h, A, B, M, 24, 1); goc(h, A, M, D, 24, 1); goc(h, M, A, B, 18, 1)
  gach(h, A, B, 1, DO); gach(h, B, M, 1, DO); gach(h, M, C, 2)
  ten(h, '')
  return xong(h, ps)
}

// b) ABMN là hình thoi — tứ giác đỏ cùng gạch; N trung điểm AD
function yB() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  h.doan(A, M, { day: 2 }).doan(M, N, { day: 2 })
  daGiac(h, [A, B, M, N])
  gach(h, A, B, 2, DO); gach(h, B, M, 2, DO); gach(h, M, N, 2, DO, 0.3); gach(h, N, A, 2, DO); gach(h, N, D, 2); gach(h, M, C, 2)
  ten(h, 'N')
  return xong(h, ps)
}

// c) M, O, N thẳng hàng và AM ⊥ MD — MN đỏ qua O; góc vuông tại M (∠AMD) đỏ; BN, MD là hai cạnh của hình bình hành BMDN
function yC() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  h.doan(A, M, { day: 2 }).doan(A, C).doan(B, D).doan(B, N).doan(M, D, { day: 2 })
  h.doan(M, N, { mau: DO, day: 2.4 })
  vuong(h, M, A, D, DO)
  gach(h, A, O, 1); gach(h, O, C, 1); gach(h, M, O, 2, DO, 0.5); gach(h, O, N, 2, DO, 0.5)
  ten(h, 'NO')
  return xong(h, ps)
}

// d) Điều kiện ABCD là hình chữ nhật — AC = BD gạch đỏ, K trọng tâm △ABC, BK = ⅓BD
function yD() {
  const h = boHinh({ mau: XANH })
  const B2 = pt(0, 2), C2 = pt(4, 2), M2 = giua(B2, C2), O2 = giua(A, C2), K2 = giao(A, M2, B2, D)
  h.doan(A, B2, { day: 2 }).doan(B2, C2, { day: 2 }).doan(C2, D, { day: 2 }).doan(D, A, { day: 2 }).doan(A, C2).doan(B2, D).doan(A, M2, { day: 2 })
  vuong(h, A, B2, D, DO)
  gach(h, A, C2, 3, DO, 0.2); gach(h, B2, D, 3, DO, 0.8)
  gach(h, B2, M2, 2); gach(h, M2, C2, 2)
  h.diem(A, 'A', { huong: 225 }).diem(B2, 'B', { huong: 110 }).diem(C2, 'C', { huong: 30 }).diem(D, 'D', { huong: -45 }).diem(M2, 'M', { huong: 80 })
    .diem(O2, 'O', { huong: -20 }).diem(K2, 'K', { mau: DO, huong: 120 })
  return xong(h, [A, B2, C2, D])
}

export const HINH = { HHC017449: yA(), HHC017450: yB(), HHC017451: yC(), HHC017452: yD() }
