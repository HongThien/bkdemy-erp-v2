// Hình riêng từng ý — HHB000975 (△ABC vuông tại A; E, G, F trung điểm AB, BC, AC; qua E kẻ đường song song BF cắt GF tại I).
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

// Toạ độ toán (y hướng lên): A(0;0) B(0;2.5) C(4;0); E(0;1.25) F(2;0) G(2;1.25); I(2;−1.25) (FI = GF); O = AG ∩ EF = trung điểm EF
const S = 58, X0 = 28, Y0 = 160
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const A = pt(0, 0), B = pt(0, 2.5), C = pt(4, 0), E = giua(A, B), F = giua(A, C), G = giua(B, C), I = pt(2, -1.25), O = giua(E, F)
const ps = [A, B, C, I]
const tamGiac = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }) }
const ten = (h, du) => {
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: 110 }).diem(C, 'C', { huong: -30 }).diem(E, 'E', { huong: 180 }).diem(G, 'G', { huong: 50 }).diem(F, 'F', { huong: 45 })
  if (du.includes('I')) h.diem(I, 'I', { huong: -90 })
  if (du.includes('O')) h.diem(O, 'O', { mau: DO, huong: 100 })
}

// a) AFGE là hình chữ nhật — tứ giác đỏ; E, G, F là trung điểm gạch xanh
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(E, G, { day: 2 }).doan(G, F, { day: 2 })
  daGiac(h, [A, F, G, E])
  vuong(h, A, E, F)
  gach(h, A, E, 1); gach(h, E, B, 1); gach(h, A, F, 2); gach(h, F, C, 2); gach(h, B, G, 3); gach(h, G, C, 3)
  ten(h, '')
  return xong(h, [A, B, C])
}

// b) AG, BI, EF đồng quy tại O — ba đoạn đỏ; BEIF là hình bình hành (EI ∥ BF, FI ∥ BE)
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(E, G).doan(G, F).doan(E, I).doan(F, I).doan(B, F)
  h.doan(A, G, { mau: DO, day: 2.4 }).doan(E, F, { mau: DO, day: 2.4 }).doan(B, I, { mau: DO, day: 2.4 })
  gach(h, E, O, 2, DO, 0.5); gach(h, O, F, 2, DO, 0.5); gach(h, A, O, 1, DO, 0.5); gach(h, O, G, 1, DO, 0.5)
  gach(h, B, O, 3, DO, 0.5); gach(h, O, I, 3, DO, 0.5)
  ten(h, 'IO')
  return xong(h, ps)
}

// c) AGCI là hình thoi — bốn cạnh đỏ cùng gạch; O trung điểm BI, GO ∥ CI
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(E, G).doan(G, F).doan(E, F).doan(B, I)
  daGiac(h, [A, G, C, I])
  gach(h, A, G, 2, DO, 0.7); gach(h, G, C, 2, DO); gach(h, C, I, 2, DO); gach(h, I, A, 2, DO)
  gach(h, B, O, 1); gach(h, O, I, 1)
  ten(h, 'IO')
  return xong(h, ps)
}

// d) Điều kiện AB = AC — vuông cân tại A: AGCI là hình vuông (góc vuông tại G đỏ), AB, AC gạch đỏ
function yD() {
  const h = boHinh({ mau: XANH })
  const B2 = pt(0, 3), C2 = pt(3, 0), E2 = giua(A, B2), F2 = giua(A, C2), G2 = giua(B2, C2), I2 = pt(1.5, -1.5)
  h.doan(A, B2, { day: 2 }).doan(B2, C2, { day: 2 }).doan(A, C2, { day: 2 }).doan(E2, G2).doan(G2, I2)
  daGiac(h, [A, G2, C2, I2])
  vuong(h, G2, A, C2, DO)
  gach(h, A, B2, 3, DO, 0.25); gach(h, A, C2, 3, DO, 0.25)
  h.diem(A, 'A', { huong: 225 }).diem(B2, 'B', { huong: 110 }).diem(C2, 'C', { huong: -30 }).diem(E2, 'E', { huong: 180 }).diem(G2, 'G', { huong: 50 }).diem(F2, 'F', { huong: 45 }).diem(I2, 'I', { huong: -90 })
  return xong(h, [A, B2, C2, I2])
}

export const HINH = { HHC017319: yA(), HHC017320: yB(), HHC017321: yC(), HHC017322: yD() }
