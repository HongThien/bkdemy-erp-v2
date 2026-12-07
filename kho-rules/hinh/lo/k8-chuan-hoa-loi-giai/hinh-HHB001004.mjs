// Hình riêng từng ý — HHB001004 (△ABC, AB < AC, phân giác AD, M trung điểm BC, đường qua M ∥ AD cắt AC, AB tại E, K; O = AM ∩ DK).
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

// Toạ độ toán (y hướng lên): B(0;0) C(6;0) A(1,6;3,2); AD phân giác; M(3;0) trung điểm BC; KM ∥ AD
const S = 60, X0 = 30, Y0 = 280
const pt = (p) => [X0 + S * p[0], Y0 - S * p[1]]
const b = [0, 0], c = [6, 0], a = [1.6, 3.2], m = [3, 0]
const ab = Math.hypot(a[0], a[1]), ac = Math.hypot(c[0] - a[0], c[1] - a[1])
const d = [6 * ab / (ab + ac), 0]
const m2 = [m[0] + (d[0] - a[0]), m[1] + (d[1] - a[1])]
const k = giao(m, m2, b, a), e = giao(m, m2, a, c), o = giao(a, m, d, k)
const [A, B, C, D, M, K, E, O] = [a, b, c, d, m, k, e, o].map(pt)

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
const tam = (h) => { h.doan(K, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, A, { day: 2 }) } // K–A–B nằm trên một đường thẳng
const ds = [K, B, C]
const tenChung = (h) => h.diem(A, 'A', { huong: 150 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(D, 'D', { huong: -90 })
  .diem(M, 'M', { huong: -90 }).diem(K, 'K', { huong: 120 }).diem(E, 'E', { huong: 40 })

// a) AO·OK = DO·OM — AO, OK, DO, OM đỏ; AD ∥ KM; O = AM ∩ DK
function yA() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(A, D, { day: 2 }).doan(K, M, { day: 2 }).doan(D, K, { day: 2 }).doan(A, M, { day: 2 })
  h.doan(A, O, { mau: DO, day: 2.6 }).doan(O, K, { mau: DO, day: 2.6 }).doan(D, O, { mau: DO, day: 2.6 }).doan(O, M, { mau: DO, day: 2.6 })
  tenChung(h).diem(O, 'O', { huong: 60 })
  return xong(h, ds)
}

// b) DB — AB = 5, AC = 10, BC = 12 (ghi trên hình); DB đỏ
function yB() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, A, { day: 2 })
  h.doan(A, D, { day: 2 })
  h.doan(B, D, { mau: DO, day: 2.8 })
  h.ten(giua(A, B), '5', { huong: 150, nghieng: false }).ten(giua(A, C), '10', { huong: 40, nghieng: false }).ten([B[0] + (C[0] - B[0]) * 0.8, B[1]], '12', { huong: -90, nghieng: false })
  h.diem(A, 'A', { huong: 150 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(D, 'D', { huong: -90 })
  return xong(h, [A, B, C])
}

// c) AE = AK (đỏ gạch 2) và AB/CE = BD/CM — KM ∥ AD; D giữa B, M
function yC() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(A, D, { day: 2 }).doan(K, M, { day: 2 })
  h.doan(A, K, { mau: DO, day: 2.6 }).doan(A, E, { mau: DO, day: 2.6 })
  gach(h, A, K, 2, DO); gach(h, A, E, 2, DO)
  tenChung(h)
  return xong(h, ds)
}

// d) BK = CE — BK, CE đỏ; BM = CM gạch 1
function yD() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(A, D, { day: 2 }).doan(K, M, { day: 2 })
  h.doan(B, K, { mau: DO, day: 2.6 }).doan(C, E, { mau: DO, day: 2.6 })
  gach(h, B, M, 1); gach(h, M, C, 1)
  tenChung(h)
  return xong(h, ds)
}

export const HINH = { HHC017426: yA(), HHC017427: yB(), HHC017428: yC(), HHC017429: yD() }
