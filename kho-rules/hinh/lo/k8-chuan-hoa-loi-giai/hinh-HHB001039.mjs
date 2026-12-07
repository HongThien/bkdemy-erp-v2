// Hình riêng từng ý — HHB001039 (△ABC có các phân giác AD, BE, CF).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const dai = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1])
const tren = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]

const gach = (h, p, q, n, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
// cung đánh dấu góc tại p từ tia p→q1 đến tia p→q2 (cung nhỏ)
const goc = (h, p, q1, q2, r, mau = XANH) => {
  const g = (q) => Math.atan2(q[1] - p[1], q[0] - p[0])
  let t0 = g(q1), t1 = g(q2)
  if (t1 - t0 > Math.PI) t1 -= 2 * Math.PI
  if (t0 - t1 > Math.PI) t0 -= 2 * Math.PI
  h.cung(p, r, t0, t1, { mau, day: 1.5 })
}
const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 11
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
// chân ba đường phân giác theo tính chất phân giác: BD/DC = AB/AC, AE/EC = AB/BC, AF/FB = AC/BC
const chan = (A, B, C) => {
  const ab = dai(A, B), bc = dai(B, C), ca = dai(C, A)
  return { D: tren(B, C, ab / (ab + ca)), E: tren(A, C, ab / (ab + bc)), F: tren(A, B, ca / (ca + bc)) }
}
const xong = (h, kh) => h.svg(kh, 380, [150, 130], 15)

// a) tích ba tỉ số = 1 — tam giác thường, ba phân giác; ba góc bằng nhau đánh 1 / 2 / 3 cung
const A1 = [118, 40], B1 = [30, 215], C1 = [270, 215]
const { D: D1, E: E1, F: F1 } = chan(A1, B1, C1)
function yA() {
  const h = boHinh({ mau: XANH })
  h.doan(A1, B1, { day: 2 }).doan(B1, C1, { day: 2 }).doan(C1, A1, { day: 2 })
  h.doan(A1, D1).doan(B1, E1).doan(C1, F1)
  goc(h, A1, B1, D1, 22); goc(h, A1, D1, C1, 22)
  for (const r of [22, 27]) { goc(h, B1, A1, E1, r); goc(h, B1, E1, C1, r) }
  for (const r of [22, 27, 32]) { goc(h, C1, B1, F1, r); goc(h, C1, F1, A1, r) }
  h.diem(A1, 'A', { huong: 90 }).diem(B1, 'B', { huong: 225 }).diem(C1, 'C', { huong: -45 }).diem(D1, 'D', { huong: -90 })
    .diem(E1, 'E', { huong: 30 }).diem(F1, 'F', { huong: 150 })
  return xong(h, [0, 10, 305, 235])
}

// b) tam giác cân tại A — EF ∥ BC (đỏ); AB = AC gạch đơn
const A2 = [150, 40], B2 = [40, 215], C2 = [260, 215]
const { E: E2, F: F2 } = chan(A2, B2, C2), D2 = giua(B2, C2)
function yB() {
  const h = boHinh({ mau: XANH })
  h.doan(A2, B2, { day: 2 }).doan(B2, C2, { day: 2 }).doan(C2, A2, { day: 2 })
  h.doan(B2, E2).doan(C2, F2)
  h.doan(E2, F2, { mau: DO, day: 2.8 })
  gach(h, A2, tren(A2, B2, 0.6), 1); gach(h, A2, tren(A2, C2, 0.6), 1)   // dời lên gần A cho khỏi đè F, E
  for (const r of [22, 27]) { goc(h, B2, A2, E2, r); goc(h, B2, E2, C2, r) }
  for (const r of [22, 27, 32]) { goc(h, C2, B2, F2, r); goc(h, C2, F2, A2, r) }
  h.diem(A2, 'A', { huong: 90 }).diem(B2, 'B', { huong: 225 }).diem(C2, 'C', { huong: -45 })
    .diem(E2, 'E', { huong: 30 }).diem(F2, 'F', { huong: 150 })
  return xong(h, [0, 10, 305, 235])
}

// c) AB/AC = 2/3 — B(0;0) C(3,2;0) A: AB = 2, AC = 3 (70 px/đơn vị); D chia BC theo 2:3; AH ⊥ BC đường phụ đỏ nét đứt
const U = 70, Bc = [30, 200], Cc = [30 + 3.2 * U, 200]
const xA = (4 - 9 + 3.2 * 3.2) / (2 * 3.2), yA3 = Math.sqrt(4 - xA * xA)
const A3 = [30 + xA * U, 200 - yA3 * U], H3 = [A3[0], 200], D3 = tren(Bc, Cc, 2 / 5)
function yC() {
  const h = boHinh({ mau: XANH })
  h.doan(A3, Bc, { day: 2 }).doan(A3, Cc, { day: 2 }).doan(A3, D3, { day: 2 })
  h.doan(Bc, D3, { mau: DO, day: 2.8 }).doan(D3, Cc, { mau: DO, day: 2.8 })
  h.doan(A3, H3, { mau: DO, dut: true, day: 1.8 })
  vuong(h, H3, A3, Cc, DO)
  goc(h, A3, Bc, D3, 22); goc(h, A3, D3, Cc, 22)
  h.diem(A3, 'A', { huong: 90 }).diem(Bc, 'B', { huong: 225 }).diem(Cc, 'C', { huong: -45 }).diem(D3, 'D', { huong: -60 }).diem(H3, 'H', { huong: -115 })
  return xong(h, [0, 40, 290, 195])
}

export const HINH = { HHC017538: yA(), HHC017539: yB(), HHC017540: yC() }
