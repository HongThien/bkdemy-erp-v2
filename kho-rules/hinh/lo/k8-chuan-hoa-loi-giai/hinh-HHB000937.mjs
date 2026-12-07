// Hình riêng từng ý — HHB000937 (△ABC vuông tại B, BC > BA; M trung điểm AC; ME ⊥ BC, MD ⊥ AB; F ∈ tia đối ME, MF = ME; I = BM ∩ AE, K = BF ∩ AE).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ toán (y hướng lên): B(0;0) A(0;2) C(3,2;0) — vuông tại B, BC > BA. M(1,6;1) trung điểm AC; E(1,6;0); D(0;1); F(1,6;2); I = trọng tâm; K = trung điểm AE
const S = 80, X0 = 60, Y0 = 195
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const A = pt(0, 2), B = pt(0, 0), C = pt(3.2, 0)
const M = pt(1.6, 1), E = pt(1.6, 0), D = pt(0, 1), F = pt(1.6, 2)
const I = pt(3.2 / 3, 2 / 3), K = pt(0.8, 1)

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 10
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const gach = (h, p, q, n, mau = XANH) => {
  const mm = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [mm[0] + u[0] * t, mm[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const xong = (h, ps) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const tamGiac = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }) }
const tenCoBan = (h) => h.diem(A, 'A', { huong: 135 }).diem(B, 'B', { huong: 225 }).diem(C, 'C', { huong: -20 }).diem(M, 'M', { huong: 60 }).diem(E, 'E', { huong: -90 })

// a) BDME là hình chữ nhật — bốn cạnh đỏ; ba góc vuông xanh, góc vuông tại M (vừa tính) đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(D, M, { mau: DO, day: 2.6 }).doan(M, E, { mau: DO, day: 2.6 }).doan(B, D, { mau: DO, day: 2.6 }).doan(B, E, { mau: DO, day: 2.6 })
  vuong(h, B, A, C); vuong(h, D, B, M); vuong(h, E, B, M); vuong(h, M, D, E, DO)
  tenCoBan(h).diem(D, 'D', { huong: 180 })
  return xong(h, [A, B, C])
}

// b) BE = EC, AFCE là hình bình hành — BE, EC gạch đỏ; bốn cạnh AFCE đỏ; ME ∥ AB; M trung điểm AC, EF
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(E, F)
  h.doan(A, F, { mau: DO, day: 2.6 }).doan(F, C, { mau: DO, day: 2.6 }).doan(C, E, { mau: DO, day: 2.6 }).doan(E, A, { mau: DO, day: 2.6 })
  gach(h, B, E, 2, DO); gach(h, E, C, 2, DO); gach(h, A, M, 1); gach(h, M, C, 1); gach(h, E, M, 3); gach(h, M, F, 3)
  vuong(h, B, A, C); vuong(h, E, B, M)
  tenCoBan(h).diem(F, 'F', { huong: 90 })
  return xong(h, [A, B, C, F])
}

// c) FC = 6IK — FC, IK đỏ; ABEF hình bình hành (AE, BF cắt tại K trung điểm AE); I trọng tâm △ABC
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(E, F).doan(A, E).doan(B, F).doan(B, M).doan(A, F, { mau: DO, dut: true })
  h.doan(F, C, { mau: DO, day: 2.8 }).doan(I, K, { mau: DO, day: 3 })
  gach(h, B, E, 2); gach(h, E, C, 2); gach(h, A, K, 1); gach(h, K, E, 1)
  vuong(h, B, A, C)
  tenCoBan(h).diem(F, 'F', { huong: 90 }).diem(I, 'I', { huong: -100 }).diem(K, 'K', { huong: 100 })
  return xong(h, [A, B, C, F])
}

export const HINH = { HHC017208: yA(), HHC017209: yB(), HHC017210: yC() }
