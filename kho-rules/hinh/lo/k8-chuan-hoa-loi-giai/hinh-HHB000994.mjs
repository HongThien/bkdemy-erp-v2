// Hình riêng từng ý — HHB000994 (△ABC vuông tại A, AB < AC, đường cao AH, D ∈ tia HC với HD = AH, ED ⊥ BC, M trung điểm BE, AM cắt BC tại G, EI ⊥ AH).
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

// Toạ độ toán (y hướng lên): H(0;0) B(−1;0) C(2,5;0) A(0;√2,5) — vuông tại A vì AH² = HB·HC
const S = 100, X0 = 150, Y0 = 190
const pt = (p) => [X0 + S * p[0], Y0 - S * p[1]]
const h0 = [0, 0], b = [-1, 0], c = [2.5, 0], ah = Math.sqrt(2.5), a = [0, ah]
const d = [ah, 0]                                  // HD = AH
const e = giao(a, c, d, [d[0], 1])                 // ED ⊥ BC cắt AC
const i = [0, e[1]]                                // EI ⊥ AH
const m = giua(b, e)
const g = giao(a, m, b, c)
const [A, B, C, H, D, E, I, M, G] = [a, b, c, h0, d, e, i, m, g].map(pt)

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
  const xs = ps.map((r) => r[0]), ys = ps.map((r) => r[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const tam = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, A, { day: 2 }) }
const ds = [A, B, C]

// a) HDEI là hình chữ nhật — bốn cạnh HD, DE, EI, IH đỏ; bốn góc vuông
function yA() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(A, H, { day: 2 })
  h.doan(H, D, { mau: DO, day: 2.6 }).doan(D, E, { mau: DO, day: 2.6 }).doan(E, I, { mau: DO, day: 2.6 }).doan(I, H, { mau: DO, day: 2.6 })
  vuong(h, H, I, D); vuong(h, D, H, E); vuong(h, I, H, E); vuong(h, E, I, D)
  h.diem(A, 'A', { huong: 120 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(H, 'H', { huong: -120 })
    .diem(D, 'D', { huong: -70 }).diem(E, 'E', { huong: 40 }).diem(I, 'I', { huong: 160 })
  return xong(h, ds)
}

// b) AE = AB — AB, AE đỏ gạch 2; EI = AH = HD (gạch 1); △AHB = △EIA
function yB() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(A, H, { day: 2 }).doan(H, D).doan(D, E).doan(E, I)
  h.doan(A, B, { mau: DO, day: 2.6 }).doan(A, E, { mau: DO, day: 2.6 })
  gach(h, A, B, 2, DO); gach(h, A, E, 2, DO); gach(h, E, I, 1); gach(h, A, H, 1); gach(h, H, D, 1)
  vuong(h, H, B, A); vuong(h, I, A, E)
  h.diem(A, 'A', { huong: 120 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(H, 'H', { huong: -120 })
    .diem(D, 'D', { huong: -70 }).diem(E, 'E', { huong: 40 }).diem(I, 'I', { huong: 160 })
  return xong(h, ds)
}

// c) GB·AC = GC·AE — AG phân giác (AM trung tuyến của △ABE cân); GB, GC, AE đỏ; AB = AE gạch 2
function yC() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(B, E, { day: 2 }).doan(A, G, { day: 2 })
  h.doan(B, G, { mau: DO, day: 2.6 }).doan(G, C, { mau: DO, day: 2.6 }).doan(A, E, { mau: DO, day: 2.6 })
  gach(h, A, B, 2); gach(h, A, E, 2, DO); gach(h, B, M, 1); gach(h, M, E, 1)
  h.diem(A, 'A', { huong: 120 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(E, 'E', { huong: 40 })
    .diem(M, 'M', { huong: 150 }).diem(G, 'G', { huong: -90 })
  return xong(h, ds)
}

// d) BG/BC = HD/(AH + HC) — BG đỏ; HD = AH gạch 1; ED ∥ AH
function yD() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(A, H, { day: 2 }).doan(D, E, { day: 2 }).doan(B, E).doan(A, G)
  h.doan(B, G, { mau: DO, day: 2.6 }).doan(H, D, { mau: DO, day: 2.6 })
  gach(h, A, H, 1, DO); gach(h, H, D, 1, DO); gach(h, A, B, 2); gach(h, A, E, 2)
  vuong(h, H, B, A); vuong(h, D, C, E)
  h.diem(A, 'A', { huong: 120 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(H, 'H', { huong: -120 })
    .diem(D, 'D', { huong: -70 }).diem(E, 'E', { huong: 40 }).diem(G, 'G', { huong: -90 }).diem(M, 'M', { huong: 150 })
  return xong(h, ds)
}

export const HINH = { HHC017388: yA(), HHC017389: yB(), HHC017390: yC(), HHC017391: yD() }
