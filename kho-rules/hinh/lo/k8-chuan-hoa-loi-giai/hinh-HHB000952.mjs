// Hình riêng từng ý — HHB000952 (tam giác ABC vuông tại A, AB < AC, đường cao AH; HE ⊥ AB, HF ⊥ AC; O = AH ∩ EF;
// FD ⊥ BC; DK ⊥ AB; P = FD ∩ AB là trực tâm tam giác BFC).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const chan = (p, a, b) => { const u = donVi(a, b), t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]; return [a[0] + u[0] * t, a[1] + u[1] * t] }
// giao của đường thẳng (p, hướng u) với đường thẳng (q, hướng v)
const giao = (p, u, q, v) => { const det = u[0] * -v[1] - u[1] * -v[0], t = ((q[0] - p[0]) * -v[1] - (q[1] - p[1]) * -v[0]) / det; return [p[0] + u[0] * t, p[1] + u[1] * t] }

// A(0;0) B(0;6) C(9;0) — đơn vị 26 px, y màn hình hướng xuống (AB đứng, AC ngang như hình đề)
const A = [100, 250], B = [100, 94], C = [334, 250]
const H = chan(A, B, C), E = chan(H, A, B), F = chan(H, A, C), O = giua(A, H)
const D = chan(F, B, C), K = chan(D, A, B)
const P = giao(F, donVi(A, H), A, donVi(A, B))
const Q = giao(K, donVi(K, H), B, donVi(B, F))   // KH ∩ BF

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
// cung đánh dấu góc tại p từ tia p→q1 đến tia p→q2 (lấy cung nhỏ)
const goc = (h, p, q1, q2, r, mau = DO) => {
  const g = (q) => Math.atan2(q[1] - p[1], q[0] - p[0])
  let t0 = g(q1), t1 = g(q2)
  if (t1 - t0 > Math.PI) t1 -= 2 * Math.PI
  if (t0 - t1 > Math.PI) t0 -= 2 * Math.PI
  h.cung(p, r, t0, t1, { mau, day: 1.5 })
}
const xong = (h, pts) => {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), le = 26
  const x0 = Math.min(...xs) - le, y0 = Math.min(...ys) - le, w = Math.max(...xs) - x0 + le, hh = Math.max(...ys) - y0 + le
  return h.svg([x0, y0, w, hh], 380, [(x0 + w / 2), (y0 + hh / 2)], 15 * Math.max(1, w / 270))
}
const nen = (h) => {
  h.doan(A, B, { day: 2 }).doan(A, C, { day: 2 }).doan(B, C, { day: 2 })
  vuong(h, A, B, C)
}

// a) AEHF là hình chữ nhật, OH = OF — tứ giác tô đỏ, OH và OF gạch bằng nhau
function yA() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(A, E, { mau: DO, day: 2.4 }).doan(E, H, { mau: DO, day: 2.4 }).doan(H, F, { mau: DO, day: 2.4 }).doan(F, A, { mau: DO, day: 2.4 })
  h.doan(A, H).doan(E, F)
  vuong(h, E, A, H); vuong(h, F, H, A); vuong(h, H, B, A)
  gach(h, O, H, 1, DO); gach(h, O, F, 1, DO)
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: 90 }).diem(C, 'C', { huong: -30 }).diem(H, 'H', { huong: 60 })
    .diem(E, 'E', { huong: 180 }).diem(F, 'F', { huong: -90 }).diem(O, 'O', { huong: 180 })
  return xong(h, [A, B, C])
}

// b) CF·CH = CA·CD và FH là phân giác của góc EFD — FH tô đỏ, hai góc bằng nhau tại F đỏ; FD ∥ AH
function yB() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(E, H).doan(A, H).doan(E, F).doan(F, D, { day: 2 })
  h.doan(F, H, { mau: DO, day: 2.4 })
  vuong(h, D, F, C); vuong(h, H, B, A); vuong(h, F, H, A)
  goc(h, F, E, H, 22); goc(h, F, H, D, 22)
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: 90 }).diem(C, 'C', { huong: -30 }).diem(H, 'H', { huong: 90 })
    .diem(E, 'E', { huong: 180 }).diem(F, 'F', { huong: -90 }).diem(O, 'O', { huong: 180 }).diem(D, 'D', { huong: 30 })
  return xong(h, [A, B, C])
}

// c) BF ⊥ KH — BF, KH và góc vuông giữa chúng tô đỏ; điểm phụ P (trực tâm tam giác BFC), DP, AP, CP đỏ nét đứt
function yC() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(A, H).doan(F, D, { day: 2 }).doan(D, K)
  h.doan(F, P, { mau: DO, dut: true, day: 1.8 }).doan(A, P, { mau: DO, dut: true, day: 1.8 }).doan(C, P, { mau: DO, dut: true, day: 1.8 })
  h.doan(B, F, { mau: DO, day: 2.4 }).doan(K, H, { mau: DO, day: 2.4 })
  vuong(h, Q, H, F, DO)
  vuong(h, D, F, C); vuong(h, K, D, A); vuong(h, H, B, A)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: 90 }).diem(C, 'C', { huong: -30 }).diem(H, 'H', { huong: 60 })
    .diem(F, 'F', { huong: -60 }).diem(D, 'D', { huong: 30 }).diem(K, 'K', { huong: 180 }).diem(P, 'P', { huong: 200 })
  return xong(h, [A, B, C, P])
}

// kiểm số: BF ⊥ KH, KH ∥ PC
const dot = (u, v) => u[0] * v[0] + u[1] * v[1]
const vt = (p, q) => [q[0] - p[0], q[1] - p[1]]
if (Math.abs(dot(donVi(B, F), donVi(K, H))) > 1e-9) throw new Error('BF không vuông góc KH — dựng sai')
if (Math.abs(vt(K, H)[0] * vt(P, C)[1] - vt(K, H)[1] * vt(P, C)[0]) > 1e-6) throw new Error('KH không song song PC — dựng sai')

export const HINH = { HHC017251: yA(), HHC017252: yB(), HHC017253: yC() }
