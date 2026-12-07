// Hình riêng từng ý — HHB000993 (hình vuông ABCD, M ∈ BC, Ax ⊥ AM cắt CD tại N; Q = BD ∩ MN; K = AQ ∩ DC; P ∈ BD, PM ⊥ BC).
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

// Toạ độ toán (y hướng lên): A(0;1) B(0;0) C(1;0) D(1;1); M(0,3;0); N(1;1,3) (AN ⊥ AM, AN = AM)
const S = 190, X0 = 40, Y0 = 170
const pt = (p) => [X0 + S * p[0], Y0 - S * p[1]]
const a = [0, 1], b = [0, 0], c = [1, 0], d = [1, 1]
const m = [0.3, 0], n = [1, 1.3]
const q = giao(m, n, b, d), k = giao(a, q, d, c)
const p = [0.3, 0.3]
const s = giao(m, [0.3, 1], a, c)                    // MP ∩ AC
const e = giao(m, n, a, c), h0 = giao(m, k, a, c)
const j = giao(m, [m[0] + (k[0] - a[0]), m[1] + (k[1] - a[1])], a, c) // MJ ∥ AK
const [A, B, C, D, M, N, Q, K, P, Sx, E, H, J] = [a, b, c, d, m, n, q, k, p, s, e, h0, j].map(pt)

const vuong = (h, p1, q1, q2, mau = XANH) => {
  const u = donVi(p1, q1), v = donVi(p1, q2), kk = 10
  const aa = [p1[0] + u[0] * kk, p1[1] + u[1] * kk], bq = [aa[0] + v[0] * kk, aa[1] + v[1] * kk], cq = [p1[0] + v[0] * kk, p1[1] + v[1] * kk]
  h.doan(aa, bq, { mau, day: 1.3 }).doan(bq, cq, { mau, day: 1.3 })
}
const gach = (h, p1, q1, nn, mau = XANH) => {
  const mm = giua(p1, q1), u = donVi(p1, q1), v = [-u[1], u[0]]
  for (let ii = 0; ii < nn; ii++) {
    const t = (ii - (nn - 1) / 2) * 3.2, c2 = [mm[0] + u[0] * t, mm[1] + u[1] * t]
    h.doan([c2[0] - v[0] * 4.5, c2[1] - v[1] * 4.5], [c2[0] + v[0] * 4.5, c2[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const xong = (h, ps) => {
  const xs = ps.map((r) => r[0]), ys = ps.map((r) => r[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const vuongHinh = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const dsChung = [A, B, C, D, M, N]
const tenChung = (h) => h.diem(A, 'A', { huong: 135 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -30 }).diem(D, 'D', { huong: 120 })
  .diem(M, 'M', { huong: -90 }).diem(N, 'N', { huong: 20 })

// a) AN = AM — AM, AN đỏ gạch 2; góc vuông tại A (MAN)
function yA() {
  const h = boHinh({ mau: XANH })
  vuongHinh(h)
  h.doan(D, N, { day: 2 })
  h.doan(A, M, { mau: DO, day: 2.6 }).doan(A, N, { mau: DO, day: 2.6 })
  gach(h, A, M, 2, DO); gach(h, A, N, 2, DO); gach(h, B, M, 1); gach(h, D, N, 1)
  vuong(h, A, M, N); vuong(h, B, A, C); vuong(h, D, A, N)
  tenChung(h)
  return xong(h, dsChung)
}

// b) DK/DC = DQ/QB — DK, DQ đỏ; Q = BD ∩ MN; K = AQ ∩ DC; DK ∥ AB
function yB() {
  const h = boHinh({ mau: XANH })
  vuongHinh(h)
  h.doan(D, N, { day: 2 }).doan(M, N).doan(B, D, { day: 2 }).doan(A, K)
  h.doan(D, K, { mau: DO, day: 2.8 }).doan(D, Q, { mau: DO, day: 2.8 })
  tenChung(h).diem(Q, 'Q', { huong: -60 }).diem(K, 'K', { huong: 0 })
  return xong(h, dsChung)
}

// c) NDMP là hình bình hành — bốn cạnh ND, DM, MP, PN đỏ; PM = DN; hai đường chéo NM, DP cắt nhau tại Q
function yC() {
  const h = boHinh({ mau: XANH })
  vuongHinh(h)
  h.doan(D, N, { day: 2 }).doan(M, N).doan(B, D, { day: 2 }).doan(M, P, { day: 2 })
  h.doan(N, D, { mau: DO, day: 2.6 }).doan(D, M, { mau: DO, day: 2.6 }).doan(M, P, { mau: DO, day: 2.6 }).doan(P, N, { mau: DO, day: 2.6 })
  gach(h, M, P, 1, DO); gach(h, D, N, 1, DO); vuong(h, M, C, P)
  tenChung(h).diem(P, 'P', { huong: 160 }).diem(Q, 'Q', { huong: 270 })
  return xong(h, dsChung)
}

// d) ES·JH = EH·JS — S, E, H, J trên AC (đỏ); MJ ⊥ ME, ME phân giác của ∠SMH
function yD() {
  const h = boHinh({ mau: XANH })
  vuongHinh(h)
  h.doan(D, N, { day: 2 }).doan(M, N, { day: 2 }).doan(A, K, { day: 2 }).doan(M, K).doan(M, Sx).doan(M, J)
  h.doan(Sx, J, { mau: DO, day: 2.6 }).doan(A, Sx, { day: 2 })
  vuong(h, M, J, E); vuong(h, Q, N, A)
  tenChung(h).diem(Q, 'Q', { huong: 90 }).diem(K, 'K', { huong: 0 }).diem(Sx, 'S', { huong: 120 }).diem(E, 'E', { huong: 60 }).diem(H, 'H', { huong: 60 }).diem(J, 'J', { huong: 0 })
  return xong(h, [...dsChung, J])
}

export const HINH = { HHC017384: yA(), HHC017385: yB(), HHC017386: yC(), HHC017387: yD() }
