// Hình riêng từng ý — HHB000987 (△ABC; BD = AB trên tia đối của tia BC; CE = AC trên tia đối của tia CB; BH ⊥ AD, CK ⊥ AE; AP phân giác, P ∈ BC).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const dai = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1])

// Toạ độ toán (y hướng lên): B(0;0) C(4,5;0) A(1,6; 2,6) — AB ≈ 3,05, AC ≈ 3,89, lệch
const S = 40, X0 = 40 + 3.2 * 40, Y0 = 165
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const B = pt(0, 0), C = pt(4.5, 0), A = pt(1.6, 3.2)
const ab = dai(A, B), ac = dai(A, C)
const u = donVi(B, C)
const D = [B[0] - ab * u[0], B[1] - ab * u[1]], E = [C[0] + ac * u[0], C[1] + ac * u[1]]
const H = giua(A, D), K = giua(A, E)
const P = [B[0] + (ab / (ab + ac)) * (C[0] - B[0]), B[1]]

const vuong = (h, p, q1, q2, mau = XANH) => {
  const a1 = donVi(p, q1), a2 = donVi(p, q2), k = 8
  const a = [p[0] + a1[0] * k, p[1] + a1[1] * k], b = [a[0] + a2[0] * k, a[1] + a2[1] * k], c = [p[0] + a2[0] * k, p[1] + a2[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const gach = (h, p, q, n, mau = XANH) => {
  const mm = giua(p, q), v0 = donVi(p, q), v = [-v0[1], v0[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [mm[0] + v0[0] * t, mm[1] + v0[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const goc = (h, p, q, r, rad, mau = XANH) => {
  const a1 = Math.atan2(q[1] - p[1], q[0] - p[0]); let d = Math.atan2(r[1] - p[1], r[0] - p[0]) - a1
  while (d > Math.PI) d -= 2 * Math.PI; while (d <= -Math.PI) d += 2 * Math.PI
  h.cung(p, rad, a1, a1 + d, { mau, day: 2.2 })
}
const xong = (h, ps) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const ds = [A, D, E]
const co = (h) => { h.doan(D, E, { day: 2 }).doan(A, B, { day: 2 }).doan(A, C, { day: 2 }).doan(A, D).doan(A, E) }

// a) HK ∥ DE — HK đỏ; AH = HD, AK = KE; BH ⊥ AD, CK ⊥ AE; BA = BD, CA = CE gạch
function yA() {
  const h = boHinh({ mau: XANH })
  co(h)
  h.doan(B, H).doan(C, K).doan(H, K, { mau: DO, day: 2.8 })
  gach(h, A, H, 1); gach(h, H, D, 1); gach(h, A, K, 2); gach(h, K, E, 2)
  gach(h, A, B, 3); gach(h, B, D, 3); gach(h, A, C, 4); gach(h, C, E, 4)
  vuong(h, H, A, B); vuong(h, K, A, C)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: -90 }).diem(C, 'C', { huong: -90 }).diem(D, 'D', { huong: 150 }).diem(E, 'E', { huong: 30 })
    .diem(H, 'H', { huong: 120 }).diem(K, 'K', { huong: 60 })
  return xong(h, ds)
}

// b) HK = DE/2 = 5 — DE, HK đỏ; DB = AB, CE = AC gạch
function yB() {
  const h = boHinh({ mau: XANH })
  co(h)
  h.doan(H, K, { mau: DO, day: 2.8 }).doan(D, E, { mau: DO, day: 2.8 })
  gach(h, A, B, 3); gach(h, B, D, 3); gach(h, A, C, 4); gach(h, C, E, 4)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: -90 }).diem(C, 'C', { huong: -90 }).diem(D, 'D', { huong: 150 }).diem(E, 'E', { huong: 30 })
    .diem(H, 'H', { huong: 120 }).diem(K, 'K', { huong: 60 })
  return xong(h, ds)
}

// c) PB/PC = PD/PE — AP phân giác (hai cung bằng nhau đỏ); BD = AB, CE = AC đỏ gạch
function yC() {
  const h = boHinh({ mau: XANH })
  co(h)
  h.doan(A, P, { day: 2 })
  h.doan(B, D, { mau: DO, day: 2.8 }).doan(C, E, { mau: DO, day: 2.8 })
  gach(h, A, B, 3); gach(h, B, D, 3, DO); gach(h, A, C, 4); gach(h, C, E, 4, DO)
  goc(h, A, B, P, 20, DO); goc(h, A, P, C, 26, DO)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: -90 }).diem(C, 'C', { huong: -90 }).diem(D, 'D', { huong: 150 }).diem(E, 'E', { huong: 30 })
    .diem(P, 'P', { huong: -90 })
  return xong(h, ds)
}

export const HINH = { HHC017364: yA(), HHC017365: yB(), HHC017366: yC() }
