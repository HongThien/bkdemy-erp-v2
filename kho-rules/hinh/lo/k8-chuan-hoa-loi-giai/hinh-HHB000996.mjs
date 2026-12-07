// Hình riêng từng ý — HHB000996 (△ABC, trung tuyến AM, I trung điểm AM, CI cắt AB tại D; DF ∥ BC; N trung điểm AC, P = BN ∩ CD).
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
const dd = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]

// Toạ độ toán (y hướng lên): B(0;0) C(4,5;0) A(1,5;3) — tam giác lệch
const S = 80, X0 = 40, Y0 = 250
const pt = (p) => [X0 + S * p[0], Y0 - S * p[1]]
const b = [0, 0], c = [4.5, 0], a = [1.5, 3]
const m = giua(b, c), i = giua(a, m)
const d = dd(a, b, 1 / 3)                 // AD = AB/3 (đúng với CI đi qua I)
const f = dd(a, c, 1 / 3)
const g = giao(a, m, d, f)
const k = giua(b, d)
const n = giua(a, c)
const p = giao(b, n, c, d)
const q = giua(a, d)
const [A, B, C, M, I, D, F, G, K, N, P, Q] = [a, b, c, m, i, d, f, g, k, n, p, q].map(pt)

const gach = (h, p1, q1, nn, mau = XANH) => {
  const mm = giua(p1, q1), u = donVi(p1, q1), v = [-u[1], u[0]]
  for (let ii = 0; ii < nn; ii++) {
    const t = (ii - (nn - 1) / 2) * 3.2, cc = [mm[0] + u[0] * t, mm[1] + u[1] * t]
    h.doan([cc[0] - v[0] * 4.5, cc[1] - v[1] * 4.5], [cc[0] + v[0] * 4.5, cc[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const xong = (h, ps) => {
  const xs = ps.map((q1) => q1[0]), ys = ps.map((q1) => q1[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const tam = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, A, { day: 2 }) }
const ds = [A, B, C]
const tenTam = (h) => h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 })

// a) AD = ½DB — AD = DK = KB (đỏ); MK ∥ CD là đường phụ nét đứt
function yA() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(A, M).doan(C, D, { day: 2 }).doan(M, K, { mau: DO, dut: true, day: 1.8 })
  h.doan(A, D, { mau: DO, day: 2.6 }).doan(D, K, { mau: DO, day: 2.6 }).doan(K, B, { mau: DO, day: 2.6 })
  gach(h, A, D, 1, DO); gach(h, D, K, 1, DO); gach(h, K, B, 1, DO); gach(h, B, M, 2); gach(h, M, C, 2); gach(h, A, I, 3); gach(h, I, M, 3)
  tenTam(h).diem(M, 'M', { huong: -90 }).diem(I, 'I', { huong: 0 }).diem(D, 'D', { huong: 160 }).diem(K, 'K', { huong: 160 })
  return xong(h, ds)
}

// b) AF = ⅓AC — AF gạch 1, FC gạch 2 (đỏ); DF ∥ BC
function yB() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(A, M).doan(C, D).doan(D, F, { day: 2 })
  h.doan(A, F, { mau: DO, day: 2.6 }).doan(F, C, { mau: DO, day: 2.6 })
  gach(h, A, F, 1, DO); gach(h, F, C, 2, DO); gach(h, A, D, 1); gach(h, D, B, 2)
  tenTam(h).diem(M, 'M', { huong: -90 }).diem(D, 'D', { huong: 170 }).diem(F, 'F', { huong: 20 })
  return xong(h, ds)
}

// c) G là trung điểm DF — DG = GF (đỏ); BM = MC
function yC() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(A, M, { day: 2 }).doan(C, D).doan(D, F, { mau: DO, day: 2.6 })
  gach(h, D, G, 1, DO); gach(h, G, F, 1, DO); gach(h, B, M, 2); gach(h, M, C, 2); gach(h, A, I, 3); gach(h, I, M, 3)
  tenTam(h).diem(M, 'M', { huong: -90 }).diem(I, 'I', { huong: 0 }).diem(D, 'D', { huong: 170 }).diem(F, 'F', { huong: 20 }).diem(G, 'G', { huong: 90 })
  return xong(h, ds)
}

// d) BP = 4PN — BP, PN đỏ; NQ ∥ CD là đường phụ nét đứt (Q trung điểm AD)
function yD() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(C, D, { day: 2 }).doan(B, N, { day: 2 }).doan(N, Q, { mau: DO, dut: true, day: 1.8 })
  h.doan(B, P, { mau: DO, day: 2.6 }).doan(P, N, { mau: DO, day: 2.6 })
  gach(h, A, N, 1); gach(h, N, C, 1); gach(h, A, Q, 1, DO); gach(h, Q, D, 1, DO)
  tenTam(h).diem(D, 'D', { huong: 170 }).diem(N, 'N', { huong: 40 }).diem(P, 'P', { huong: -80 }).diem(Q, 'Q', { huong: 170 })
  return xong(h, ds)
}

export const HINH = { HHC017396: yA(), HHC017397: yB(), HHC017398: yC(), HHC017399: yD() }
