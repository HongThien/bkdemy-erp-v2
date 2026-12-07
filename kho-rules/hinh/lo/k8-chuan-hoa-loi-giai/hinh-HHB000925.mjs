// Hình riêng từng ý — HHB000925 (hình chữ nhật ABCD, AB > BC; xy qua B song song AC cắt AD tại E).
// Luật như sổ tay (spec-so-tay-kien-thuc §4): hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt;
// tên điểm do scripts/anh/nhan_khong_de.mjs chọn chỗ (không đè đường). Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ toán (y hướng lên): A(0;0) B(2;0) C(2;1) D(0;1) — AB = 2 BC; E(0;−1) (A trung điểm ED)
const S = 105, X0 = 75, Y0 = 135
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const A = pt(0, 0), B = pt(2, 0), C = pt(2, 1), D = pt(0, 1), E = pt(0, -1), O = pt(1, 0)
const H = pt(0.4, 0.2), K = pt(0.8, -0.6), F = pt(0.5, 0), M = pt(1.25, 0)
const P = pt(0.4, -0.8), Q = pt(1.6, 0.8)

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
const hcn = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const dsDiem = [A, B, C, D, E]

// a) ACBE là hình bình hành — bốn cạnh AC, CB, BE, EA tô đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  hcn(h)
  h.doan(A, E, { mau: DO, day: 2.4 }).doan(E, B, { mau: DO, day: 2.4 }).doan(B, C, { mau: DO, day: 2.4 }).doan(A, C, { mau: DO, day: 2.4 })
  h.diem(A, 'A', { huong: 180 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 30 }).diem(D, 'D', { huong: 150 }).diem(E, 'E', { huong: 200 })
  return xong(h, dsDiem)
}

// b) △EBD cân tại B — BE = BD (= AC) gạch đỏ
function yB() {
  const h = boHinh({ mau: XANH })
  hcn(h)
  h.doan(A, C, { day: 2 }).doan(A, E).doan(E, B, { day: 2 }).doan(B, D, { day: 2 })
  const Z = pt(1, 0.5) // tâm hình chữ nhật: gạch AC, BD đặt ở nửa đoạn để khỏi chồng nhau
  gach(h, A, Z, 2); gach(h, E, B, 2, DO); gach(h, B, Z, 2, DO)
  h.diem(A, 'A', { huong: 180 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 30 }).diem(D, 'D', { huong: 150 }).diem(E, 'E', { huong: 200 })
  return xong(h, dsDiem)
}

// c) P, O, Q thẳng hàng — PQ đỏ qua O; AP ⊥ EB, BQ ⊥ AC
function yC() {
  const h = boHinh({ mau: XANH })
  hcn(h)
  h.doan(A, C, { day: 2 }).doan(E, B, { day: 2 }).doan(A, E)
  h.doan(A, P, { day: 2 }).doan(B, Q, { day: 2 })
  vuong(h, P, A, B); vuong(h, Q, B, A)
  h.doan(P, Q, { mau: DO, day: 2.4 })
  gach(h, P, O, 1, DO); gach(h, O, Q, 1, DO); gach(h, A, O, 2); gach(h, O, B, 2)
  h.diem(A, 'A', { huong: 180 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 30 }).diem(D, 'D', { huong: 150 }).diem(E, 'E', { huong: 200 })
    .diem(P, 'P', { huong: -100 }).diem(Q, 'Q', { huong: 80 }).diem(O, 'O', { huong: 90 })
  return xong(h, dsDiem)
}

// d) M là trung điểm FB — FM = MB gạch đỏ; DK ⊥ AC tại H, DK ⊥ EB tại K; CK cắt AB tại M
function yD() {
  const h = boHinh({ mau: XANH })
  hcn(h)
  h.doan(A, C, { day: 2 }).doan(E, B, { day: 2 }).doan(A, E).doan(D, K, { day: 2 }).doan(C, K, { day: 2 })
  vuong(h, H, A, D); vuong(h, K, D, B)
  h.doan(F, M, { mau: DO, day: 2.6 }).doan(M, B, { mau: DO, day: 2.6 })
  gach(h, F, M, 3, DO); gach(h, M, B, 3, DO); gach(h, D, H, 2); gach(h, H, K, 2); gach(h, E, A, 1); gach(h, A, D, 1)
  h.diem(A, 'A', { huong: 180 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 30 }).diem(D, 'D', { huong: 150 }).diem(E, 'E', { huong: 200 })
    .diem(H, 'H', { huong: 100 }).diem(K, 'K', { huong: -110 }).diem(F, 'F', { huong: 130 }).diem(M, 'M', { huong: 90 })
  return xong(h, dsDiem)
}

export const HINH = { HHC017171: yA(), HHC017172: yB(), HHC017173: yC(), HHC017174: yD() }
