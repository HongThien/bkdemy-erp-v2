// Hình riêng từng ý — HHB001000 (△ABC vuông tại A, AB < AC, phân giác AD, DE ⊥ AB, DF ⊥ AC ⇒ AEDF hình vuông, O = AD ∩ EF).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const giao = (p1, p2, q1, q2) => {
  const d1 = [p2[0] - p1[0], p2[1] - p1[1]], d2 = [q2[0] - q1[0], q2[1] - q1[1]]
  const t = ((q1[0] - p1[0]) * d2[1] - (q1[1] - p1[1]) * d2[0]) / (d1[0] * d2[1] - d1[1] * d2[0])
  return [p1[0] + t * d1[0], p1[1] + t * d1[1]]
}

// Toạ độ toán (y hướng lên): A(0;0) B(4,4;0) C(0;5,4); AEDF hình vuông cạnh s = AB·AC/(AB+AC)
const S = 62, X0 = 40, Y0 = 380
const pt = (p) => [X0 + S * p[0], Y0 - S * p[1]]
const bb = 4.4, cc = 5.4, s = bb * cc / (bb + cc)
const a = [0, 0], b = [bb, 0], c = [0, cc]
const d = [s, s], e = [s, 0], f = [0, s], o = [s / 2, s / 2]
const j = giao(e, [e[0] + 1, e[1] + 1], b, c)             // d qua E, song song AD
const i = giao(e, [e[0] + 1, e[1] + 1], b, o)             // d cắt BO tại I
const bo = [o[0] - b[0], o[1] - b[1]], vg = [-bo[1], bo[0]] // phương vuông góc BO
const n = giao(e, [e[0] + vg[0], e[1] + vg[1]], a, d)     // EN ⊥ BO, N ∈ AD
const m = giao(o, [o[0] + vg[0], o[1] + vg[1]], e, d)     // OM ⊥ BO, M ∈ ED
const h0 = giao(e, n, b, o)                               // chân EN ⊥ BO (không đặt tên)
const [A, B, C, D, E, F, O, J, I, N, M, H0] = [a, b, c, d, e, f, o, j, i, n, m, h0].map(pt)

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), kk = 10
  const aa = [p[0] + u[0] * kk, p[1] + u[1] * kk], bq = [aa[0] + v[0] * kk, aa[1] + v[1] * kk], cq = [p[0] + v[0] * kk, p[1] + v[1] * kk]
  h.doan(aa, bq, { mau, day: 1.3 }).doan(bq, cq, { mau, day: 1.3 })
}
const gach = (h, p, q, nn, mau = XANH) => {
  const mm = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let ii = 0; ii < nn; ii++) {
    const t = (ii - (nn - 1) / 2) * 3.2, c2 = [mm[0] + u[0] * t, mm[1] + u[1] * t]
    h.doan([c2[0] - v[0] * 4.5, c2[1] - v[1] * 4.5], [c2[0] + v[0] * 4.5, c2[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const xong = (h, ps) => {
  const xs = ps.map((q) => q[0]), ys = ps.map((q) => q[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const tam = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, A, { day: 2 }) }
const vuongHinh = (h) => { h.doan(D, E, { day: 2 }).doan(D, F, { day: 2 }); vuong(h, A, B, C); vuong(h, E, A, D); vuong(h, F, A, D) }
const ten3 = (h) => h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 90 })

// a) AB/AC = EB/EA — EB, EA đỏ; hình vuông AEDF (các cạnh gạch)
function yA() {
  const h = boHinh({ mau: XANH })
  tam(h); vuongHinh(h)
  h.doan(A, D, { day: 1.6 })
  h.doan(E, B, { mau: DO, day: 2.6 }).doan(A, E, { mau: DO, day: 2.6 })
  gach(h, E, D, 1); gach(h, D, F, 1); gach(h, F, A, 1)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 90 }).diem(D, 'D', { huong: 45 })
    .diem(E, 'E', { huong: -90 }).diem(F, 'F', { huong: 180 })
  return xong(h, [A, B, C])
}

// b) IE = IJ — IE, IJ đỏ gạch 3; AO = OD gạch; d ⊥ EF tại E, EF ⊥ AD tại O
function yB() {
  const h = boHinh({ mau: XANH })
  tam(h); vuongHinh(h)
  h.doan(A, D).doan(E, F).doan(B, O, { day: 2 }).doan(E, J, { day: 2 })
  h.doan(E, I, { mau: DO, day: 2.6 }).doan(I, J, { mau: DO, day: 2.6 })
  gach(h, E, I, 3, DO); gach(h, I, J, 3, DO); gach(h, A, O, 1); gach(h, O, D, 1)
  vuong(h, O, A, F)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 90 }).diem(D, 'D', { huong: 60 })
    .diem(E, 'E', { huong: -90 }).diem(F, 'F', { huong: 180 }).diem(O, 'O', { huong: 110 }).diem(I, 'I', { huong: 70 }).diem(J, 'J', { huong: 30 })
  return xong(h, [A, B, C])
}

// c) DO·DC = DN·DB — DO, DN, DB, DC đỏ; EN ⊥ BO, OM ⊥ BO
function yC() {
  const h = boHinh({ mau: XANH })
  tam(h); vuongHinh(h)
  h.doan(E, M, { day: 2 }).doan(B, O, { day: 2 }).doan(E, N, { day: 2 }).doan(O, M, { day: 2 })
  h.doan(A, O).doan(N, D, { mau: DO, day: 2.6 }).doan(D, O, { mau: DO, day: 2.6 })
  h.doan(B, D, { mau: DO, day: 2.6 }).doan(D, C, { mau: DO, day: 2.6 })
  vuong(h, O, M, B); vuong(h, H0, E, B)
  h.doan(E, F); gach(h, E, O, 1); gach(h, O, F, 1)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 90 }).diem(D, 'D', { huong: 0 })
    .diem(E, 'E', { huong: -90 }).diem(F, 'F', { huong: 180 }).diem(O, 'O', { huong: 135 }).diem(N, 'N', { huong: 30 }).diem(M, 'M', { huong: 60 })
  return xong(h, [A, B, C, N, M])
}

export const HINH = { HHC017412: yA(), HHC017413: yB(), HHC017414: yC() }
