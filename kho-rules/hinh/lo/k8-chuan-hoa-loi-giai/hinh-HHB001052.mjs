// Hình riêng từng ý — HHB001052 (hình bình hành ABCD, góc A = 110°; I, K trung điểm CD, AB; O trung điểm BD).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const gach = (h, p, q, n, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
// cung góc tại V giữa hai tia VP, VQ (cung ngắn)
const goc = (h, V, P, Q, r = 20, mau = XANH) => {
  const a1 = Math.atan2(P[1] - V[1], P[0] - V[0]), a2 = Math.atan2(Q[1] - V[1], Q[0] - V[0])
  let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d <= -Math.PI) d += 2 * Math.PI
  h.cung(V, r, a1, a1 + d, { mau, day: 1.8 })
}

// Toạ độ toán (y hướng lên): A(0;0) B(3;0), AD = 1,7, ∠A = 110° ⇒ D(1,7cos110°; 1,7sin110°), C = B + D − A
const S = 90, X0 = 90, Y0 = 190
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const rad = (d) => d * Math.PI / 180
const dx = 1.7 * Math.cos(rad(110)), dy = 1.7 * Math.sin(rad(110))
const A = pt(0, 0), B = pt(3, 0), D = pt(dx, dy), C = pt(3 + dx, dy)
const K = giua(A, B), I = giua(C, D), O = giua(B, D)
const hbh = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const xong = (h) => h.svg([5, 15, 380, 195], 420, [200, 112], 15)
const ten = (h) => h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 30 }).diem(D, 'D', { huong: 150 })

// a) các góc: A = C = 110° (đỏ), B = D = 70°
function yA() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  goc(h, A, B, D, 24, DO); goc(h, C, B, D, 24, DO); goc(h, B, A, C, 22, DO); goc(h, D, A, C, 22, DO)
  h.ten(pt(0.35, 0.35), '110°', { mau: DO, nghieng: false }); h.ten(pt(3 + dx - 0.35, dy - 0.35), '110°', { mau: DO, nghieng: false })
  h.ten(pt(2.6, 0.25), '70°', { mau: DO, nghieng: false }); h.ten(pt(dx + 0.5, dy - 0.2), '70°', { mau: DO, nghieng: false })
  ten(h)
  return xong(h)
}

// b) AI ∥ CK — AI, CK đỏ; AK = CI gạch
function yB() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  h.doan(A, I, { mau: DO, day: 2.6 }).doan(K, C, { mau: DO, day: 2.6 })
  gach(h, A, K, 2, DO); gach(h, K, B, 2); gach(h, C, I, 2, DO); gach(h, I, D, 2)
  ten(h).diem(K, 'K', { huong: -90 }).diem(I, 'I', { huong: 90 })
  return xong(h)
}

// c) I, O, K thẳng hàng — KI đỏ qua O; KBID hình bình hành
function yC() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  h.doan(B, D, { day: 2 }).doan(K, D, { day: 1.8 }).doan(B, I, { day: 1.8 })
  h.doan(K, I, { mau: DO, day: 2.6 })
  gach(h, K, B, 1); gach(h, D, I, 1); gach(h, K, O, 2, DO); gach(h, O, I, 2, DO); gach(h, B, O, 3); gach(h, O, D, 3)
  ten(h).diem(K, 'K', { huong: -90 }).diem(I, 'I', { huong: 90 }).diem(O, 'O', { huong: 270, mau: DO })
  return xong(h)
}

export const HINH = { HHC017579: yA(), HHC017580: yB(), HHC017581: yC() }
