// Hình riêng từng ý — HHB000981 (hình chữ nhật ABCD; I trên tia DC, CI = DC; O = AC ∩ BD; M trung điểm BI; S = DA ∩ IB; K = BD ∩ AI).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ toán (y hướng lên): D(0;0) C(2;0) B(2;1,2) A(0;1,2); I(4;0) (CI = DC); O(1;0,6); M(3;0,6) trung điểm BI;
// S = DA ∩ IB = (0;2,4); K = BD ∩ AI = (4/3;0,8)
const SC = 78, X0 = 40, Y0 = 210
const pt = (x, y) => [X0 + SC * x, Y0 - SC * y]
const D = pt(0, 0), C = pt(2, 0), B = pt(2, 1.2), A = pt(0, 1.2), I = pt(4, 0), O = pt(1, 0.6), M = pt(3, 0.6), S = pt(0, 2.4), K = pt(4 / 3, 0.8)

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
const dsA = [D, C, B, A, I], dsC = [D, C, B, A, I, S]

// a) ABIC là hình bình hành — bốn cạnh AB, BI, IC, CA tô đỏ; AB = CI gạch đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  h.doan(D, A, { day: 2 }).doan(B, C, { day: 2 }).doan(D, C, { day: 2 }).doan(C, I, { day: 2 })
  h.doan(A, B, { mau: DO, day: 2.6 }).doan(B, I, { mau: DO, day: 2.6 }).doan(C, I, { mau: DO, day: 2.6 }).doan(A, C, { mau: DO, day: 2.6 })
  gach(h, D, C, 1); gach(h, C, I, 1); gach(h, A, B, 1, DO)
  h.diem(D, 'D', { huong: 215 }).diem(C, 'C', { huong: -90 }).diem(B, 'B', { huong: 60 }).diem(A, 'A', { huong: 120 }).diem(I, 'I', { huong: -30 })
  return xong(h, dsA)
}

// b) BOCM là hình thoi — bốn cạnh BO, OC, CM, MB tô đỏ; OB = OC gạch đỏ; O, C, M là trung điểm
function yB() {
  const h = boHinh({ mau: XANH })
  hcn(h)
  h.doan(C, I, { day: 2 }).doan(B, I, { day: 2 }).doan(A, C, { day: 2 }).doan(B, D, { day: 2 })
  h.doan(B, O, { mau: DO, day: 2.6 }).doan(O, C, { mau: DO, day: 2.6 }).doan(C, M, { mau: DO, day: 2.6 }).doan(M, B, { mau: DO, day: 2.6 })
  gach(h, D, C, 1); gach(h, C, I, 1); gach(h, B, M, 2); gach(h, M, I, 2); gach(h, D, O, 3); gach(h, B, O, 3, DO); gach(h, A, O, 3); gach(h, O, C, 3, DO)
  h.diem(D, 'D', { huong: 215 }).diem(C, 'C', { huong: -90 }).diem(B, 'B', { huong: 60 }).diem(A, 'A', { huong: 120 }).diem(I, 'I', { huong: -30 })
    .diem(O, 'O', { huong: 150 }).diem(M, 'M', { huong: 60 })
  return xong(h, dsA)
}

// c) S, K, C thẳng hàng — SC đỏ đi qua K; A trung điểm DS, B trung điểm SI gạch; DB, IA là hai trung tuyến cắt nhau tại K
function yC() {
  const h = boHinh({ mau: XANH })
  hcn(h)
  h.doan(C, I, { day: 2 }).doan(A, S, { day: 2 }).doan(S, B, { day: 2 }).doan(B, I, { day: 2 }).doan(B, D, { day: 2 }).doan(A, I, { day: 2 })
  h.doan(S, C, { mau: DO, day: 2.6 })
  gach(h, D, A, 2); gach(h, A, S, 2); gach(h, S, B, 3); gach(h, B, I, 3); gach(h, D, C, 1); gach(h, C, I, 1)
  h.diem(D, 'D', { huong: 215 }).diem(C, 'C', { huong: -90 }).diem(B, 'B', { huong: 20 }).diem(A, 'A', { huong: 180 }).diem(I, 'I', { huong: -30 })
    .diem(S, 'S', { huong: 90 }).diem(K, 'K', { huong: 200 })
  return xong(h, dsC)
}

export const HINH = { HHC017341: yA(), HHC017342: yB(), HHC017343: yC() }
