// Hình riêng từng ý — HHB000986 (△ABC, D ∈ BC với DB/DC = 1/2; qua D song song AB cắt AC tại E, song song AC cắt AB tại F; M trung điểm AC).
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

// Toạ độ toán (y hướng lên): B(0;0) C(5;0) A(1.1;2.75); D = B + BC/3; E = C + 2/3·(A − C); F = B + 1/3·(A − B); M = trung điểm AC
const S = 60, X0 = 28, Y0 = 195
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const B = pt(0, 0), C = pt(5, 0), A = pt(1.1, 2.75)
const lay = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
const D = lay(B, C, 1 / 3), E = lay(C, A, 2 / 3), F = lay(B, A, 1 / 3), M = giua(A, C)
const ps = [A, B, C]
const tamGiac = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }) }
const ten = (h, du) => {
  h.diem(A, 'A', { huong: 100 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -30 }).diem(D, 'D', { huong: -90 }).diem(E, 'E', { huong: 60 }).diem(F, 'F', { huong: 170 })
  if (du.includes('M')) h.diem(M, 'M', { huong: 40 })
}

// a) AE/AC = BF/BA — hai đoạn AE, BF đỏ; DE ∥ AB, DF ∥ AC
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(D, E, { day: 2 }).doan(D, F, { day: 2 })
  h.doan(A, E, { mau: DO, day: 2.6 }).doan(B, F, { mau: DO, day: 2.6 })
  ten(h, '')
  return xong(h, ps)
}

// b) EF ∥ BM — EF, BM đỏ; BD : DC = 1 : 2 gạch xanh, M trung điểm AC
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(D, E, { day: 2 }).doan(D, F, { day: 2 })
  h.doan(E, F, { mau: DO, day: 2.4 }).doan(B, M, { mau: DO, day: 2.4 })
  gach(h, B, D, 1); gach(h, D, C, 2); gach(h, A, M, 3, XANH, 0.2); gach(h, M, C, 3)
  ten(h, 'M')
  return xong(h, ps)
}

// c) k = 1 — D là trung điểm BC (gạch đỏ), E, F là trung điểm AC, AB, EF ∥ BC (EF đỏ)
function yC() {
  const h = boHinh({ mau: XANH })
  const D2 = giua(B, C), E2 = giua(A, C), F2 = giua(A, B)
  tamGiac(h)
  h.doan(D2, E2, { day: 2 }).doan(D2, F2, { day: 2 })
  h.doan(E2, F2, { mau: DO, day: 2.4 })
  gach(h, B, D2, 1, DO); gach(h, D2, C, 1, DO); gach(h, A, F2, 2); gach(h, F2, B, 2); gach(h, A, E2, 3); gach(h, E2, C, 3)
  h.diem(A, 'A', { huong: 100 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -30 }).diem(D2, 'D', { huong: -90 }).diem(E2, 'E', { huong: 40 }).diem(F2, 'F', { huong: 170 })
  return xong(h, ps)
}

export const HINH = { HHC017361: yA(), HHC017362: yB(), HHC017363: yC() }
