// Hình riêng từng ý — HHB000798 (tam giác ABC vuông tại A, trung tuyến AM; ME ⊥ AC tại E).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const chan = (p, a, b) => { const u = donVi(a, b), t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]; return [a[0] + u[0] * t, a[1] + u[1] * t] }

// vuông tại A, AB < AC; y màn hình hướng xuống
const A = [40, 220], B = [40, 50], C = [320, 220]
const M = giua(B, C), E = chan(M, A, C)

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 11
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
const xong = (h, ds) => {
  const xs = ds.map((p) => p[0]), ys = ds.map((p) => p[1]), le = 28
  const x0 = Math.min(...xs) - le, y0 = Math.min(...ys) - le, w = Math.max(...xs) - x0 + le, hh = Math.max(...ys) - y0 + le
  return h.svg([x0, y0, w, hh], 400, [x0 + w / 2, y0 + hh / 2], 15 * Math.max(1, w / 300))
}
const nen = (h) => {
  h.doan(B, C, { day: 2 }).doan(C, A, { day: 2 }).doan(A, M)
  vuong(h, A, B, C); vuong(h, E, M, C)
  gach(h, B, M, 1); gach(h, M, C, 1)
}
const ten = (h) => h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: 135 }).diem(C, 'C', { huong: -45 })
  .diem(M, 'M', { huong: 45 }).diem(E, 'E', { huong: -90 })
const KHUNG = [A, B, C]

// a) ME ∥ AB — ME và AB đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(A, B, { mau: DO, day: 2.4 }).doan(M, E, { mau: DO, day: 2.4 })
  ten(h)
  return xong(h, KHUNG)
}

// b) ME là đường trung bình — ME đỏ, gạch đỏ AE = EC
function yB() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(A, B, { day: 2 })
  h.doan(M, E, { mau: DO, day: 2.4 })
  gach(h, A, E, 2, DO); gach(h, E, C, 2, DO)
  ten(h)
  return xong(h, KHUNG)
}

export const HINH = { HHC013875: yA(), HHC013876: yB() }
