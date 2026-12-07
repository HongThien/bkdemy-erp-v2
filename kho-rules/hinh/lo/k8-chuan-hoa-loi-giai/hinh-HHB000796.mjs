// Hình riêng từng ý — HHB000796 (tam giác ABC, I trung điểm BC; D, E trên AC với AD = DE = EC; F = BD ∩ AI).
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

// tam giác thường, lệch rõ; y màn hình hướng xuống
const A = [150, 40], B = [30, 260], C = [320, 260]
const I = giua(B, C), D = chia(A, C, 1 / 3), E = chia(A, C, 2 / 3), F = cat(B, D, A, I)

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
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, A, { day: 2 }).doan(A, I).doan(B, D)
  gach(h, A, D, 1); gach(h, D, E, 1); gach(h, E, C, 1); gach(h, B, I, 2); gach(h, I, C, 2)
}
const ten = (h) => h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 225 }).diem(C, 'C', { huong: -45 }).diem(I, 'I', { huong: -90 })
  .diem(D, 'D', { huong: 20 }).diem(E, 'E', { huong: 10 }).diem(F, 'F', { huong: 160 })
const KHUNG = [A, B, C]

// a) IE ∥ FD — IE và FD đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(I, E, { mau: DO, day: 2.4 }).doan(F, D, { mau: DO, day: 2.4 })
  ten(h)
  return xong(h, KHUNG)
}

// b) F là trung điểm của AI — AF, FI đỏ, gạch đỏ
function yB() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(I, E)
  h.doan(A, F, { mau: DO, day: 2.4 }).doan(F, I, { mau: DO, day: 2.4 })
  gach(h, A, F, 3, DO); gach(h, F, I, 3, DO)
  ten(h)
  return xong(h, KHUNG)
}

export const HINH = { HHC013871: yA(), HHC013872: yB() }
