// Hình riêng từng ý — HHB001014 (△ABC, M trung điểm AB; MN ∥ BC, N ∈ AC; MI ∥ AC, I ∈ BC; K ∈ tia IM, MK = MI).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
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
const da = (h, ds, mau = XANH, day = 2) => { for (let i = 0; i < ds.length; i++) h.doan(ds[i], ds[(i + 1) % ds.length], { mau, day }) }
const xong = (h, ps) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}

// Toạ độ toán (y hướng lên): B(0;0) C(4;0) A(1,4;2,4); M, N, I là trung điểm (dựng đúng); K = 2M − I
const S = 62
const pt = (x, y) => [S * x, -S * y]
const B = pt(0, 0), C = pt(4, 0), A = pt(1.4, 2.4)
const M = giua(A, B), N = giua(A, C), I = giua(B, C)
const K = [2 * M[0] - I[0], 2 * M[1] - I[1]]
const ds = [A, B, C, K]
const tam = (h) => { da(h, [A, B, C]) }
const ten = (h, ks) => {
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 210 }).diem(C, 'C', { huong: -20 }).diem(M, 'M', { huong: 160 }).diem(I, 'I', { huong: -90 })
  if (ks.N) h.diem(N, 'N', { huong: 20 })
  if (ks.K) h.diem(K, 'K', { huong: 150 })
}

// a) MNCI là hình bình hành — bốn cạnh MN, NC, CI, IM tô đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  tam(h); h.doan(M, N).doan(M, I)
  da(h, [M, N, C, I], DO, 2.4)
  ten(h, { N: 1 })
  return xong(h, ds)
}

// b) I là trung điểm BC — BI, IC gạch đỏ; M trung điểm AB gạch xanh
function yB() {
  const h = boHinh({ mau: XANH })
  tam(h); h.doan(M, I, { dut: true, mau: DO })
  h.doan(B, I, { mau: DO, day: 2.6 }).doan(I, C, { mau: DO, day: 2.6 })
  gach(h, A, M, 2); gach(h, M, B, 2); gach(h, B, I, 1, DO); gach(h, I, C, 1, DO)
  ten(h, {})
  return xong(h, ds)
}

// c) AI ∥ BK — AI, BK tô đỏ; M là trung điểm của AB và của IK (gạch)
function yC() {
  const h = boHinh({ mau: XANH })
  tam(h); h.doan(I, K)
  h.doan(A, I, { mau: DO, day: 2.6 }).doan(B, K, { mau: DO, day: 2.6 })
  gach(h, A, M, 2); gach(h, M, B, 2); gach(h, I, M, 3); gach(h, M, K, 3)
  ten(h, { K: 1 })
  return xong(h, ds)
}

// d) AB = 2MK — MI = AC/2 (đường trung bình); MK = MI gạch đỏ
function yD() {
  const h = boHinh({ mau: XANH })
  tam(h); h.doan(I, K)
  h.doan(M, K, { mau: DO, day: 2.6 }).doan(M, I, { mau: DO, day: 2.6 })
  gach(h, A, M, 2); gach(h, M, B, 2); gach(h, B, I, 1); gach(h, I, C, 1); gach(h, M, I, 3, DO); gach(h, M, K, 3, DO)
  ten(h, { K: 1 })
  return xong(h, ds)
}

export const HINH = { HHC017458: yA(), HHC017459: yB(), HHC017460: yC(), HHC017461: yD() }
