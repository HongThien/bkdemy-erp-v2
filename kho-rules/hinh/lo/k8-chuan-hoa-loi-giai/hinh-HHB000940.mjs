// Hình riêng từng ý — HHB000940 (△ABC nhọn AB < AC, AD phân giác; M, N, P trung điểm BC, AB, AC; I = AD ∩ NP).
// Số đo ý a (AB = 4, AC = 6, BD = 3) KHÔNG khớp một tam giác nhọn ⇒ hình vẽ tam giác nhọn cùng tỉ lệ AB:AC = 2:3, số đo chỉ ghi như đề.
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const goc = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0])

// Toạ độ toán (y hướng lên): B(0;0) C(3,8;0); AB = 2,6, AC = 3,9 (tỉ lệ 2:3, nhọn). D ∈ BC với BD/DC = AB/AC = 2/3.
const S = 75, X0 = 40, Y0 = 200
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const ab = 2.6, ac = 3.9, bc = 3.8
const ax = (ab * ab - ac * ac + bc * bc) / (2 * bc), ay = Math.sqrt(ab * ab - ax * ax)
const B = pt(0, 0), C = pt(bc, 0), A = pt(ax, ay)
const D = pt(bc * 0.4, 0), Mm = pt(bc / 2, 0)
const N = pt(ax / 2, ay / 2), P = pt((ax + bc) / 2, ay / 2), I = pt((ax + bc * 0.4) / 2, ay / 2)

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
const tenCoBan = (h) => h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 })
const ds = [A, B, C]

// a) DC — DC đỏ; AD phân giác (cung đôi); AB = 4, AC = 6, BD = 3 ghi như đề
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, D)
  h.doan(D, C, { mau: DO, day: 2.8 })
  for (const r of [24, 29]) { cungGoc(h, A, B, D, r); cungGoc(h, A, D, C, r) }
  h.ten(giua(A, B), '4', { nghieng: false, huong: 150 }).ten(giua(A, C), '6', { nghieng: false, huong: 45 }).ten(giua(B, D), '3', { nghieng: false, huong: -90 })
  tenCoBan(h).diem(D, 'D', { huong: -90 })
  return xong(h, ds)
}

// b) BNPM là hình bình hành — bốn cạnh đỏ; NP đường trung bình, NP = BM = MC (3 gạch, NP gạch đỏ); N, P, M trung điểm (gạch)
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(B, N, { mau: DO, day: 2.6 }).doan(N, P, { mau: DO, day: 2.6 }).doan(P, Mm, { mau: DO, day: 2.6 }).doan(Mm, B, { mau: DO, day: 2.6 })
  gach(h, A, N, 1); gach(h, N, B, 1); gach(h, A, P, 2); gach(h, P, C, 2); gach(h, B, Mm, 3); gach(h, Mm, C, 3); gach(h, N, P, 3, DO)
  tenCoBan(h).diem(Mm, 'M', { huong: -90 }).diem(N, 'N', { huong: 150 }).diem(P, 'P', { huong: 30 })
  return xong(h, ds)
}

// c) NI·PC = PI·NB — NI, PI, NB, PC đỏ; AI phân giác góc NAP (cung đôi); AN = NB, AP = PC gạch
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, D).doan(N, P)
  h.doan(N, I, { mau: DO, day: 2.8 }).doan(I, P, { mau: DO, day: 2.8 })
  h.doan(N, B, { mau: DO, day: 2.8 }).doan(P, C, { mau: DO, day: 2.8 })
  gach(h, A, N, 1); gach(h, N, B, 1); gach(h, A, P, 2); gach(h, P, C, 2)
  for (const r of [24, 29]) { cungGoc(h, A, N, I, r); cungGoc(h, A, I, P, r) }
  tenCoBan(h).diem(D, 'D', { huong: -90 }).diem(N, 'N', { huong: 150 }).diem(P, 'P', { huong: 30 }).diem(I, 'I', { huong: -30 })
  return xong(h, ds)
}

export const HINH = { HHC017216: yA(), HHC017217: yB(), HHC017218: yC() }
