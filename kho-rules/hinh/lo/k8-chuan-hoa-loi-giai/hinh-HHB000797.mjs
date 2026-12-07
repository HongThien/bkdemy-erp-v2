// Hình riêng từng ý — HHB000797 (hình bình hành ABCD, O = AC ∩ BD; E trên CD với DE = DC/3; K = AE ∩ BD; OF ∥ AE, F ∈ CD).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const chia = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
const cat = (p1, p2, p3, p4) => {
  const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0])
  const t = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / d
  return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])]
}

// hình bình hành (không phải hình chữ nhật/hình thoi); y màn hình hướng xuống
const A = [100, 40], B = [340, 40], D = [30, 240], C = [270, 240]
const O = giua(A, C), E = chia(D, C, 1 / 3), K = cat(A, E, B, D)
const F = cat(O, [O[0] + (E[0] - A[0]), O[1] + (E[1] - A[1])], D, C)

const gach = (h, p, q, n, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const xong = (h, ds) => {
  const xs = ds.map((p) => p[0]), ys = ds.map((p) => p[1]), le = 28
  const x0 = Math.min(...xs) - le, y0 = Math.min(...ys) - le, w = Math.max(...xs) - x0 + le, hh = Math.max(...ys) - y0 + le
  return h.svg([x0, y0, w, hh], 400, [x0 + w / 2, y0 + hh / 2], 15 * Math.max(1, w / 300))
}
const nen = (h) => {
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }).doan(A, C).doan(B, D).doan(A, E)
  gach(h, A, O, 1); gach(h, O, C, 1)
}
const ten = (h) => h.diem(A, 'A', { huong: 120 }).diem(B, 'B', { huong: 45 }).diem(C, 'C', { huong: -45 }).diem(D, 'D', { huong: 225 })
  .diem(O, 'O', { huong: 0 }).diem(E, 'E', { huong: -90 }).diem(F, 'F', { huong: -90 })
const KHUNG = [A, B, C, D]

// a) OF là đường trung bình của tam giác ACE — OF đỏ, gạch đỏ CF = FE
function yA() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(O, F, { mau: DO, day: 2.4 })
  gach(h, E, F, 2, DO); gach(h, F, C, 2, DO)
  ten(h); h.diem(K, 'K', { huong: 180 })
  return xong(h, KHUNG)
}

// b) KO = KD — KD, KO đỏ + gạch đỏ; DE = EF gạch xanh
function yB() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(O, F)
  gach(h, D, E, 2); gach(h, E, F, 2)
  h.doan(D, K, { mau: DO, day: 2.4 }).doan(K, O, { mau: DO, day: 2.4 })
  gach(h, D, K, 3, DO); gach(h, K, O, 3, DO)
  ten(h); h.diem(K, 'K', { huong: 180 })
  return xong(h, KHUNG)
}

export const HINH = { HHC013873: yA(), HHC013874: yB() }
