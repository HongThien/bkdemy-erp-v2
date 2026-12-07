// Hình riêng từng ý — HHB000923 (△ABC vuông cân tại A; M, N, P trung điểm AB, BC, AC; BE phân giác, E ∈ AC; I = BE ∩ AN).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const goc = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0])

// Toạ độ toán (y hướng lên): A(0;0) B(2,4;0) C(0;2,4) vuông cân tại A. E = chân phân giác góc B: AE = AC/(1+√2); I = BE ∩ AN (AN: y = x)
const S = 100, X0 = 50, Y0 = 262
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const L = 2.4
const A = pt(0, 0), B = pt(L, 0), C = pt(0, L)
const M = pt(L / 2, 0), N = pt(L / 2, L / 2), P = pt(0, L / 2)
const ae = L / (1 + Math.SQRT2)
const E = pt(0, ae)
const tI = L / (L + ae)                                 // I = B + t(E − B) với y = x
const I = pt(L - L * tI, ae * tI)

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 10
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const gach = (h, p, q, n, mau = XANH) => {
  const mm = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [mm[0] + u[0] * t, mm[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const cungGoc = (h, c, p, q, r, mau = DO) => {
  const a = goc(c, p); let d = goc(c, q) - a
  while (d > Math.PI) d -= 2 * Math.PI
  while (d < -Math.PI) d += 2 * Math.PI
  h.cung(c, r, a, a + d, { mau, day: 1.5 })
}
const xong = (h, ps) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const tamGiac = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }) }
const tenCoBan = (h) => h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -20 }).diem(C, 'C', { huong: 90 })
const ds = [A, B, C]

// a) MN ∥ AC — MN đỏ (đường trung bình); M, N trung điểm AB, BC gạch
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(M, N, { mau: DO, day: 2.8 })
  gach(h, A, M, 1); gach(h, M, B, 1); gach(h, B, N, 2); gach(h, N, C, 2)
  vuong(h, A, B, C)
  tenCoBan(h).diem(M, 'M', { huong: -90 }).diem(N, 'N', { huong: 45 })
  return xong(h, ds)
}

// b) AMNP là hình vuông — bốn cạnh đỏ, AM = AP gạch đỏ; NP đường trung bình
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, M, { mau: DO, day: 2.6 }).doan(M, N, { mau: DO, day: 2.6 }).doan(N, P, { mau: DO, day: 2.6 }).doan(P, A, { mau: DO, day: 2.6 })
  gach(h, A, M, 1, DO); gach(h, A, P, 1, DO); gach(h, M, B, 1); gach(h, P, C, 1); gach(h, B, N, 2); gach(h, N, C, 2)
  vuong(h, A, B, C, DO)
  tenCoBan(h).diem(M, 'M', { huong: -90 }).diem(N, 'N', { huong: 45 }).diem(P, 'P', { huong: 180 })
  return xong(h, ds)
}

// c) CE = 2NI — CE, NI đỏ; BE phân giác (hai góc 22,5° cung đôi), AN ⊥ BC, AE = AI gạch ba
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, N).doan(B, E)
  h.doan(E, C, { mau: DO, day: 2.8 }).doan(N, I, { mau: DO, day: 2.8 })
  gach(h, A, E, 3); gach(h, A, I, 3); gach(h, B, N, 1); gach(h, N, C, 1)
  for (const r of [34, 40]) { cungGoc(h, B, A, E, r); cungGoc(h, B, E, C, r) }
  vuong(h, A, B, C); vuong(h, N, B, A)
  tenCoBan(h).diem(N, 'N', { huong: 45 }).diem(E, 'E', { huong: 180 }).diem(I, 'I', { huong: 80 })
  return xong(h, ds)
}

export const HINH = { HHC017166: yA(), HHC017167: yB(), HHC017168: yC() }
