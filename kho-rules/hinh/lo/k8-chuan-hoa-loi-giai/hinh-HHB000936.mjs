// Hình riêng từng ý — HHB000936 (△ABC vuông tại A; I trung điểm BC; IM ⊥ AB, IN ⊥ AC; G = BN ∩ AI).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ toán (y hướng lên): A(0;0) B(2,4;0) C(0;3) — vuông tại A. I = trung điểm BC; M(1,2;0), N(0;1,5); G = trọng tâm
const S = 80, X0 = 50, Y0 = 262
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const bx = 2.4, cy = 3
const A = pt(0, 0), B = pt(bx, 0), C = pt(0, cy)
const I = pt(bx / 2, cy / 2), Mm = pt(bx / 2, 0), N = pt(0, cy / 2), G = pt(bx / 3, cy / 3)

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
const tenCoBan = (h) => h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -20 }).diem(C, 'C', { huong: 90 })
const ds = [A, B, C]

// a) AMIN là hình chữ nhật — bốn cạnh đỏ; ba góc vuông xanh, góc vuông tại I (vừa tính) đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(Mm, I, { mau: DO, day: 2.6 }).doan(I, N, { mau: DO, day: 2.6 }).doan(A, Mm, { mau: DO, day: 2.6 }).doan(A, N, { mau: DO, day: 2.6 })
  vuong(h, A, B, C); vuong(h, Mm, A, I); vuong(h, N, A, I); vuong(h, I, Mm, N, DO)
  gach(h, B, I, 2); gach(h, I, C, 2)
  tenCoBan(h).diem(I, 'I', { huong: 45 }).diem(Mm, 'M', { huong: -90 }).diem(N, 'N', { huong: 180 })
  return xong(h, ds)
}

// b) MNCI là hình bình hành — bốn cạnh đỏ; N trung điểm AC (gạch), MI = NC (gạch đỏ), IN ∥ AB
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(Mm, I).doan(I, N)
  h.doan(Mm, N, { mau: DO, day: 2.6 }).doan(N, C, { mau: DO, day: 2.6 }).doan(C, I, { mau: DO, day: 2.6 }).doan(I, Mm, { mau: DO, day: 2.6 })
  gach(h, A, N, 3); gach(h, N, C, 3, DO); gach(h, Mm, I, 3, DO); gach(h, B, I, 2); gach(h, I, C, 2)
  vuong(h, A, B, C)
  tenCoBan(h).diem(I, 'I', { huong: 45 }).diem(Mm, 'M', { huong: -90 }).diem(N, 'N', { huong: 180 })
  return xong(h, ds)
}

// c) BG = 2GN — BG, GN đỏ (BG dài gấp đôi); AI, BN trung tuyến; I, N trung điểm gạch
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, I)
  h.doan(B, G, { mau: DO, day: 2.8 }).doan(G, N, { mau: DO, day: 2.8 })
  gach(h, A, N, 2); gach(h, N, C, 2); gach(h, B, I, 1); gach(h, I, C, 1)
  tenCoBan(h).diem(I, 'I', { huong: 45 }).diem(N, 'N', { huong: 180 }).diem(G, 'G', { huong: -60 })
  return xong(h, ds)
}

export const HINH = { HHC017205: yA(), HHC017206: yB(), HHC017207: yC() }
