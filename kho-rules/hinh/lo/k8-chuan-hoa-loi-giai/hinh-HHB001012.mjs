// Hình riêng từng ý — HHB001012 (hình vuông ABCD; E ∈ DC; F trên tia đối của tia BC, BF = DE; I trung điểm EF; K đối xứng A qua I).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ toán (y hướng lên): A(0;0) B(1;0) C(1;1) D(0;1); DE = BF = 0,4 ⇒ E(0,4;1), F(1;−0,4); I = (0,7;0,3) ∈ BD; K = 2I − A = (1,4;0,6)
const S = 150, X0 = 60, Y0 = 175
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const A = pt(0, 0), B = pt(1, 0), C = pt(1, 1), D = pt(0, 1), E = pt(0.4, 1), F = pt(1, -0.4), I = pt(0.7, 0.3), K = pt(1.4, 0.6)

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 10
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const gach = (h, p, q, n, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const xong = (h, ps) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const vuongHinh = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }).doan(B, F, { day: 2 }) }
const ten = (h) => h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -20 }).diem(C, 'C', { huong: 45 }).diem(D, 'D', { huong: 135 })
  .diem(E, 'E', { huong: 90 }).diem(F, 'F', { huong: -90 })

// a) △AEF vuông cân tại A — AE, AF, EF đỏ, AE = AF gạch, góc vuông tại A (đỏ); DE = BF gạch xanh; góc vuông tại D, B
function yA() {
  const h = boHinh({ mau: XANH })
  vuongHinh(h)
  h.doan(A, E, { mau: DO, day: 2.6 }).doan(A, F, { mau: DO, day: 2.6 }).doan(E, F, { mau: DO, day: 2.6 })
  gach(h, A, E, 2, DO); gach(h, A, F, 2, DO); gach(h, D, E, 1); gach(h, B, F, 1)
  vuong(h, A, E, F, DO); vuong(h, D, A, E); vuong(h, B, A, F)
  ten(h)
  return xong(h, [A, B, C, D, E, F])
}

// b) I ∈ BD — I trung điểm EF; IA = IC = EF/2 (nét đứt đỏ); BD đỏ là đường trung trực của AC
function yB() {
  const h = boHinh({ mau: XANH })
  vuongHinh(h)
  h.doan(A, E).doan(A, F).doan(E, F).doan(A, C, { dut: true })
  h.doan(B, D, { mau: DO, day: 2.6 }).doan(I, A, { mau: DO, dut: true }).doan(I, C, { mau: DO, dut: true })
  gach(h, E, I, 1); gach(h, I, F, 1); gach(h, I, A, 2, DO); gach(h, I, C, 2, DO)
  vuong(h, A, E, F); vuong(h, C, E, F)
  ten(h).diem(I, 'I', { huong: 0 })
  return xong(h, [A, B, C, D, E, F])
}

// c) AEKF là hình vuông — bốn cạnh đỏ, AE = AF gạch, góc vuông tại A; I trung điểm AK và EF
function yC() {
  const h = boHinh({ mau: XANH })
  vuongHinh(h)
  h.doan(A, K, { dut: true }).doan(E, F, { dut: true })
  h.doan(A, E, { mau: DO, day: 2.6 }).doan(E, K, { mau: DO, day: 2.6 }).doan(K, F, { mau: DO, day: 2.6 }).doan(F, A, { mau: DO, day: 2.6 })
  gach(h, A, E, 2, DO); gach(h, A, F, 2, DO); gach(h, A, I, 1); gach(h, I, K, 1); gach(h, E, I, 3); gach(h, I, F, 3)
  vuong(h, A, E, F, DO)
  ten(h).diem(I, 'I', { huong: 135 }).diem(K, 'K', { huong: 0 })
  return xong(h, [A, B, C, D, E, F, K])
}

export const HINH = { HHC017453: yA(), HHC017454: yB(), HHC017455: yC() }
