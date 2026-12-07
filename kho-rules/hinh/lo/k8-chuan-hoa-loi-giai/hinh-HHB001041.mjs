// Hình riêng từng ý — HHB001041 (tam giác ABC, trung tuyến AD; phân giác góc ADB cắt AB tại M, phân giác góc ADC cắt AC tại N).
// Luật như HHB000941: điều vừa chứng minh ĐỎ; cung góc bằng nhau đánh dấu hai nửa góc.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const dai = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1])
const donVi = (p, q) => { const d = dai(p, q); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// tam giác thường, lệch rõ
const A = [120, 30], B = [30, 220], C = [300, 220], D = giua(B, C)
// M chia AB theo MA : MB = DA : DB (tính chất phân giác) — N tương tự trên AC
const M = [A[0] + (B[0] - A[0]) * dai(D, A) / (dai(D, A) + dai(D, B)), A[1] + (B[1] - A[1]) * dai(D, A) / (dai(D, A) + dai(D, B))]
const N = [A[0] + (C[0] - A[0]) * dai(D, A) / (dai(D, A) + dai(D, C)), A[1] + (C[1] - A[1]) * dai(D, A) / (dai(D, A) + dai(D, C))]

const gach = (h, p, q, n, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
// cung đánh dấu góc tại p từ tia p→q1 đến tia p→q2 (cung nhỏ); n cung lồng nhau
const goc = (h, p, q1, q2, r, n = 1, mau = XANH) => {
  const g = (q) => Math.atan2(q[1] - p[1], q[0] - p[0])
  let t0 = g(q1), t1 = g(q2)
  if (t1 - t0 > Math.PI) t1 -= 2 * Math.PI
  if (t0 - t1 > Math.PI) t0 -= 2 * Math.PI
  for (let i = 0; i < n; i++) h.cung(p, r + i * 4, t0, t1, { mau, day: 1.3 })
}
const xong = (h) => h.svg([6, 6, 318, 244], 380, [165, 130], 15 * Math.max(1, 318 / 270))
const nen = (h) => {
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(A, D)
  gach(h, B, D, 1); gach(h, D, C, 1)
}
const ten = (h, coN) => {
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(D, 'D', { huong: -90 }).diem(M, 'M', { huong: 170 })
  if (coN) h.diem(N, 'N', { huong: 10 })
}

// a) MB/MA = BD/AD — phân giác DM đỏ, hai nửa góc ADB một cung
function yA() {
  const h = boHinh({ mau: XANH }); nen(h)
  h.doan(D, M, { mau: DO, day: 2.4 })
  goc(h, D, B, M, 20); goc(h, D, M, A, 20)
  ten(h, false)
  return xong(h)
}

// b) MB/MA = NC/NA — hai phân giác DM, DN (DN đỏ), hai nửa góc ADC hai cung
function yB() {
  const h = boHinh({ mau: XANH }); nen(h)
  h.doan(D, M).doan(D, N, { mau: DO, day: 2.4 })
  goc(h, D, B, M, 20); goc(h, D, M, A, 20)
  goc(h, D, A, N, 26, 2); goc(h, D, N, C, 26, 2)
  ten(h, true)
  return xong(h)
}

// c) MN ∥ BC — MN đỏ
function yC() {
  const h = boHinh({ mau: XANH }); nen(h)
  h.doan(D, M).doan(D, N).doan(M, N, { mau: DO, day: 2.6 })
  goc(h, D, B, M, 20); goc(h, D, M, A, 20)
  goc(h, D, A, N, 26, 2); goc(h, D, N, C, 26, 2)
  ten(h, true)
  return xong(h)
}

export const HINH = { HHC017544: yA(), HHC017545: yB(), HHC017546: yC() }
