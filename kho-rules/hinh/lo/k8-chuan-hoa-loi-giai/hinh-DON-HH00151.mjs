// Hình lời giải 3 câu ĐƠN của HH00151 (HHC004396 · HHC004399 · HHC004403).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const cat = (p1, p2, p3, p4) => {
  const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0])
  const t = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / d
  return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])]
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

// tam giác thường, lệch rõ; y màn hình hướng xuống
const A = [140, 40], B = [30, 250], C = [320, 250]
const tenTG = (h) => h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 225 }).diem(C, 'C', { huong: -45 })
const tamGiac = (h) => h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, A, { day: 2 })

// HHC004396: DF ∥ AC — DF và AC đỏ; E, F là trung điểm (gạch)
function c4396() {
  const D = giua(A, B), E = giua(A, C), F = giua(B, C)
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, A, { mau: DO, day: 2.4 })
  h.doan(D, E).doan(E, F).doan(D, F, { mau: DO, day: 2.4 })
  gach(h, A, D, 1); gach(h, D, B, 1); gach(h, A, E, 2); gach(h, E, C, 2); gach(h, B, F, 3); gach(h, F, C, 3)
  tenTG(h); h.diem(D, 'D', { huong: 180 }).diem(E, 'E', { huong: 0 }).diem(F, 'F', { huong: -90 })
  return xong(h, [A, B, C])
}

// HHC004399: E là trung điểm của AC — AE, EC đỏ + gạch đỏ
function c4399() {
  const D = giua(A, B), E = giua(A, C)
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 })
  h.doan(A, E, { mau: DO, day: 2.4 }).doan(E, C, { mau: DO, day: 2.4 }).doan(D, E)
  gach(h, A, D, 1); gach(h, D, B, 1); gach(h, A, E, 2, DO); gach(h, E, C, 2, DO)
  tenTG(h); h.diem(D, 'D', { huong: 180 }).diem(E, 'E', { huong: 0 })
  return xong(h, [A, B, C])
}

// HHC004403: EF = BF/4 — kẻ thêm IK ∥ BF (đỏ nét đứt); EF đỏ
function c4403() {
  const I = giua(B, C), E = giua(A, I), F = cat(B, E, A, C)
  const K = cat(I, [I[0] + (F[0] - B[0]), I[1] + (F[1] - B[1])], A, C)
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, I).doan(B, E)
  h.doan(I, K, { mau: DO, dut: true, day: 1.8 })
  h.doan(E, F, { mau: DO, day: 2.4 })
  gach(h, B, I, 1); gach(h, I, C, 1); gach(h, A, E, 2); gach(h, E, I, 2)
  gach(h, A, F, 3); gach(h, F, K, 3); gach(h, K, C, 3)
  tenTG(h); h.diem(I, 'I', { huong: -90 }).diem(E, 'E', { huong: 200 }).diem(F, 'F', { huong: 30 }).diem(K, 'K', { huong: 20 })
  return xong(h, [A, B, C])
}

export const HINH = { HHC004396: c4396(), HHC004399: c4399(), HHC004403: c4403() }
