// Hình riêng từng ý — HHB001026 (hình chữ nhật ABCD, O giao hai đường chéo; M ∈ CD, N ∈ AB, DM = BN).
// Luật như sổ tay (spec-so-tay-kien-thuc §4): hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt;
// tên điểm do scripts/anh/nhan_khong_de.mjs chọn chỗ (không đè đường). Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const giao = (p1, p2, q1, q2) => {
  const d = (p2[0] - p1[0]) * (q2[1] - q1[1]) - (p2[1] - p1[1]) * (q2[0] - q1[0])
  const t = ((q1[0] - p1[0]) * (q2[1] - q1[1]) - (q1[1] - p1[1]) * (q2[0] - q1[0])) / d
  return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])]
}

// Toạ độ toán (y hướng lên): A(0;0) B(4;0) C(4;2) D(0;2); DM = BN = 1 ⇒ M(1;2) N(3;0)
const S = 70, X0 = 50, Y0 = 170
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const A = pt(0, 0), B = pt(4, 0), C = pt(4, 2), D = pt(0, 2), O = pt(2, 1)
const M = pt(1, 2), N = pt(3, 0)
// ý b: ME ∥ AC cắt AD ở E; NF ∥ AC cắt BC ở F
const E = giao(M, [M[0] + (C[0] - A[0]), M[1] + (C[1] - A[1])], A, D), F = giao(N, [N[0] + (C[0] - A[0]), N[1] + (C[1] - A[1])], B, C)
const I = giao(B, D, N, F)
// ý c: M', N' = giao của đường trung trực của AC với CD, AB (AB ≥ AD nên nằm trên cạnh)
const ac = [C[0] - A[0], C[1] - A[1]], vg = [-ac[1], ac[0]]
const M2 = giao(O, [O[0] + vg[0], O[1] + vg[1]], C, D), N2 = giao(O, [O[0] + vg[0], O[1] + vg[1]], A, B)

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
  return h.svg([x0, y0, w, hh], 400, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const hcn = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const pts = [A, B, C, D]

// a) ANCM là hình bình hành, M, O, N thẳng hàng — MN tô đỏ qua O; AN = CM gạch đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  hcn(h)
  h.doan(A, C, { day: 2 }).doan(A, M, { day: 2 }).doan(C, N, { day: 2 })
  h.doan(M, N, { mau: DO, day: 2.6 })
  gach(h, D, M, 1); gach(h, B, N, 1); gach(h, A, N, 2, DO); gach(h, M, C, 2, DO); gach(h, A, O, 3); gach(h, O, C, 3)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 30 }).diem(D, 'D', { huong: 150 })
    .diem(M, 'M', { huong: 90 }).diem(N, 'N', { huong: -90 }).diem(O, 'O', { huong: 60 })
  return xong(h, pts)
}

// b) EN = FM, EN ∥ FM — EN, FM tô đỏ; EM = FN gạch
function yB() {
  const h = boHinh({ mau: XANH })
  hcn(h)
  h.doan(A, C, { day: 2 }).doan(M, E, { day: 2 }).doan(N, F, { day: 2 })
  h.doan(E, N, { mau: DO, day: 2.6 }).doan(F, M, { mau: DO, day: 2.6 })
  gach(h, D, M, 1); gach(h, B, N, 1); gach(h, M, E, 2); gach(h, N, F, 2)
  vuong(h, D, A, C); vuong(h, B, C, A)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 30 }).diem(D, 'D', { huong: 150 })
    .diem(M, 'M', { huong: 90 }).diem(N, 'N', { huong: -90 }).diem(E, 'E', { huong: 180 }).diem(F, 'F', { huong: 0 })
  return xong(h, pts)
}

// c) ANCM là hình thoi — MN ⊥ AC (đường trung trực của AC) tô đỏ; bốn cạnh bằng nhau
function yC() {
  const h = boHinh({ mau: XANH })
  hcn(h)
  h.doan(A, C, { day: 2 })
  h.doan(A, N2, { mau: DO, day: 2.4 }).doan(N2, C, { mau: DO, day: 2.4 }).doan(C, M2, { mau: DO, day: 2.4 }).doan(M2, A, { mau: DO, day: 2.4 })
  h.doan(M2, N2, { mau: DO, dut: true, day: 1.8 })
  vuong(h, O, M2, C, DO)
  gach(h, A, O, 1); gach(h, O, C, 1)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 30 }).diem(D, 'D', { huong: 150 })
    .diem(M2, 'M', { huong: 90 }).diem(N2, 'N', { huong: -90 }).diem(O, 'O', { huong: 20 })
  return xong(h, pts)
}

// d) I là trung điểm NF — NI = IF gạch đỏ; IB = IN = IF
function yD() {
  const h = boHinh({ mau: XANH })
  hcn(h)
  h.doan(A, C, { day: 2 }).doan(B, D, { day: 2 }).doan(N, F, { day: 2 })
  h.doan(N, I, { mau: DO, day: 2.6 }).doan(I, F, { mau: DO, day: 2.6 })
  gach(h, N, I, 1, DO); gach(h, I, F, 1, DO); gach(h, B, I, 1, DO)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 30 }).diem(D, 'D', { huong: 150 })
    .diem(N, 'N', { huong: -90 }).diem(F, 'F', { huong: 0 }).diem(I, 'I', { huong: 100 }).diem(O, 'O', { huong: 100 })
  return xong(h, pts)
}

export const HINH = { HHC017499: yA(), HHC017500: yB(), HHC017501: yC(), HHC017502: yD() }
