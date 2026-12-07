// Hình riêng từng ý — HHB000927 (△ABC cân tại A, AH ⊥ BC; d ⊥ AH tại A, d' ⊥ BC tại C, d cắt d' tại D).
// Luật như sổ tay (spec-so-tay-kien-thuc §4): hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt;
// tên điểm do scripts/anh/nhan_khong_de.mjs chọn chỗ (không đè đường). Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ toán (y hướng lên): H(0;0) B(−1,3;0) C(1,3;0) A(0;2) — cân tại A; d nằm ngang qua A, d' thẳng đứng qua C ⇒ D(1,3;2); E đối xứng A qua D
const S = 80, X0 = 120, Y0 = 175
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const H = pt(0, 0), B = pt(-1.3, 0), C = pt(1.3, 0), A = pt(0, 2), D = pt(1.3, 2), E = pt(2.6, 2), I = giua(A, C)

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
const tam = (h) => { h.doan(A, B, { day: 2 }).doan(A, C, { day: 2 }).doan(B, C, { day: 2 }).doan(A, H, { day: 2 }) }

// a) AHCD là hình chữ nhật — bốn cạnh tô đỏ, bốn góc vuông
function yA() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(A, D, { mau: DO, day: 2.4 }).doan(D, C, { mau: DO, day: 2.4 }).doan(C, H, { mau: DO, day: 2.4 }).doan(H, A, { mau: DO, day: 2.4 })
  vuong(h, H, A, C); vuong(h, A, H, D); vuong(h, C, H, D); vuong(h, D, A, C, DO)
  h.diem(A, 'A', { huong: 120 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -40 }).diem(H, 'H', { huong: -90 }).diem(D, 'D', { huong: 40 })
  return xong(h, [B, C, A, D])
}

// b) ABHD là hình bình hành (AD = BH, AD ∥ BH) — bốn cạnh AB, BH, HD, DA tô đỏ
function yB() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(A, D, { mau: DO, day: 2.4 }).doan(D, C).doan(D, H, { mau: DO, day: 2.4 }).doan(A, B, { mau: DO, day: 2.4 }).doan(B, H, { mau: DO, day: 2.4 })
  vuong(h, H, A, C)
  gach(h, B, H, 2, DO); gach(h, H, C, 2); gach(h, A, D, 2, DO)
  h.diem(A, 'A', { huong: 120 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -40 }).diem(H, 'H', { huong: -90 }).diem(D, 'D', { huong: 40 })
  return xong(h, [B, C, A, D])
}

// c) I là trung điểm BE — ABCE là hình bình hành; BI = IE gạch đỏ
function yC() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, E, { day: 2 }).doan(E, A, { day: 2 }).doan(A, C, { day: 2 }).doan(B, E, { day: 2 })
  h.doan(A, H).doan(C, D)
  gach(h, A, D, 1); gach(h, D, E, 1); gach(h, B, H, 2); gach(h, H, C, 2)
  gach(h, A, I, 3); gach(h, I, C, 3); gach(h, B, I, 4, DO); gach(h, I, E, 4, DO)
  h.doan(B, I, { mau: DO, day: 2.6 }).doan(I, E, { mau: DO, day: 2.6 })
  h.diem(A, 'A', { huong: 120 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -40 }).diem(H, 'H', { huong: -90 }).diem(D, 'D', { huong: 90 })
    .diem(E, 'E', { huong: 40 }).diem(I, 'I', { huong: -90 })
  return xong(h, [B, C, A, E])
}

export const HINH = { HHC017178: yA(), HHC017179: yB(), HHC017180: yC() }
