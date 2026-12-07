// Hình riêng từng ý — HHB000991 (hình bình hành ABCD, M trung điểm AB, G = AC ∩ DM, E ∈ AM, F = GE ∩ CD).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const giao = (p1, p2, q1, q2) => { // giao hai đường thẳng p1p2, q1q2 (toạ độ toán)
  const d1 = [p2[0] - p1[0], p2[1] - p1[1]], d2 = [q2[0] - q1[0], q2[1] - q1[1]]
  const t = ((q1[0] - p1[0]) * d2[1] - (q1[1] - p1[1]) * d2[0]) / (d1[0] * d2[1] - d1[1] * d2[0])
  return [p1[0] + t * d1[0], p1[1] + t * d1[1]]
}

// Toạ độ toán (y hướng lên): A(0;0) B(4;0) C(5,2;2,2) D(1,2;2,2)
const S = 68, X0 = 40, Y0 = 170
const pt = (p) => [X0 + S * p[0], Y0 - S * p[1]]
const a = [0, 0], b = [4, 0], c = [5.2, 2.2], d = [1.2, 2.2]
const m = giua(a, b), o = giua(a, c)
const g = giao(d, m, a, c)
const e = [0.9, 0]
const f = giao(e, g, d, c)
// ý c: đường thẳng qua G cắt AD tại I, BC tại K (K = ảnh của I qua phép vị tự tâm G tỉ số −2)
const i = [1.2 * 0.3, 2.2 * 0.3]
const k = [3 * g[0] - 2 * i[0], 3 * g[1] - 2 * i[1]]
const n = giua(a, d)

const [A, B, C, D, M, O, G, E, F, I, K, N] = [a, b, c, d, m, o, g, e, f, i, k, n].map(pt)

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), kk = 10
  const aa = [p[0] + u[0] * kk, p[1] + u[1] * kk], bb = [aa[0] + v[0] * kk, aa[1] + v[1] * kk], cc = [p[0] + v[0] * kk, p[1] + v[1] * kk]
  h.doan(aa, bb, { mau, day: 1.3 }).doan(bb, cc, { mau, day: 1.3 })
}
const gach = (h, p, q, nn, mau = XANH) => {
  const mm = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let ii = 0; ii < nn; ii++) {
    const t = (ii - (nn - 1) / 2) * 3.2, cc = [mm[0] + u[0] * t, mm[1] + u[1] * t]
    h.doan([cc[0] - v[0] * 4.5, cc[1] - v[1] * 4.5], [cc[0] + v[0] * 4.5, cc[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const xong = (h, ps) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const hbh = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const ds = [A, B, C, D]

// a) G là trọng tâm △ABD — hai trung tuyến DM, AO đỏ; O trung điểm BD (BD là đường phụ nét đứt)
function yA() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  h.doan(B, D, { mau: DO, dut: true, day: 1.8 }).doan(A, C)
  h.doan(D, M, { mau: DO, day: 2.6 }).doan(A, O, { mau: DO, day: 2.6 })
  gach(h, A, M, 1); gach(h, M, B, 1); gach(h, B, O, 2); gach(h, O, D, 2)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 30 }).diem(D, 'D', { huong: 120 })
    .diem(M, 'M', { huong: -90 }).diem(O, 'O', { huong: 70 }).diem(G, 'G', { huong: -70 })
  return xong(h, ds)
}

// b) GC = 2GA — AG gạch 1, GC gạch 2 (đỏ)
function yB() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  h.doan(B, D).doan(D, M).doan(A, G, { mau: DO, day: 2.6 }).doan(G, C, { mau: DO, day: 2.6 })
  gach(h, A, G, 1, DO); gach(h, G, C, 2, DO)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 30 }).diem(D, 'D', { huong: 120 })
    .diem(M, 'M', { huong: -90 }).diem(O, 'O', { huong: 70 }).diem(G, 'G', { huong: -70 })
  return xong(h, ds)
}

// c) EI ∥ KF — EI, KF đỏ; U, V trung điểm GF, GK (phụ, nét đứt); GE = GU, GI = GV
function yC() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  const U = pt(giua(g, f)), V = pt(giua(g, k))
  h.doan(A, C).doan(E, F, { day: 2 }).doan(I, K, { day: 2 })
  h.doan(E, I, { mau: DO, day: 2.6 }).doan(K, F, { mau: DO, day: 2.6 })
  h.doan(U, V, { mau: DO, dut: true, day: 1.8 })
  gach(h, E, G, 1); gach(h, G, U, 1); gach(h, I, G, 2); gach(h, G, V, 2)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 30 }).diem(D, 'D', { huong: 120 })
    .diem(E, 'E', { huong: -90 }).diem(F, 'F', { huong: 90 }).diem(G, 'G', { huong: -30 }).diem(I, 'I', { huong: 160 }).diem(K, 'K', { huong: 0 })
    .diem(U, 'U', { huong: 90 }).diem(V, 'V', { huong: -90 })
  return xong(h, ds)
}

// d) BF = 2EN — BF, EN đỏ; P, Q trung điểm GB, GF (phụ, nét đứt); GP = GN, GQ = GE
function yD() {
  const h = boHinh({ mau: XANH })
  hbh(h)
  const P = pt(giua(g, b)), Q = pt(giua(g, f))
  h.doan(A, C).doan(B, N, { day: 2 }).doan(E, F, { day: 2 })
  h.doan(B, F, { mau: DO, day: 2.6 }).doan(E, N, { mau: DO, day: 2.6 })
  h.doan(P, Q, { mau: DO, dut: true, day: 1.8 })
  gach(h, G, N, 1); gach(h, P, G, 1); gach(h, E, G, 2); gach(h, G, Q, 2)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 30 }).diem(D, 'D', { huong: 120 })
    .diem(E, 'E', { huong: -90 }).diem(F, 'F', { huong: 90 }).diem(G, 'G', { huong: -20 }).diem(N, 'N', { huong: 150 })
    .diem(P, 'P', { huong: -80 }).diem(Q, 'Q', { huong: 90 })
  return xong(h, ds)
}

export const HINH = { HHC017376: yA(), HHC017377: yB(), HHC017378: yC(), HHC017379: yD() }
