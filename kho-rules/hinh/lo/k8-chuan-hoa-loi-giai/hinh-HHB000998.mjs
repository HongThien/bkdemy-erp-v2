// Hình riêng từng ý — HHB000998 (△ABC vuông tại A, AB < AC, đường cao AH; M trung điểm AC; HM cắt AB tại E; M trung điểm EF;
// FK ∥ AH, K ∈ tia AC; HQ ∥ AB, Q ∈ AF; P = HC ∩ FK; N trung điểm AF; D = PQ ∩ FC).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ toán (y hướng lên): A(0;0) B(0;1) C(2;0) (AB = 1 < AC = 2); H = chân đường cao (0,4;0,8); M(1;0);
// E = HM ∩ AB = (0;4/3); F = 2M − E = (2;−4/3); K = (8/3;0) (FK ∥ AH); Q = (0,4;−4/15) (HQ ∥ AB, Q ∈ AF);
// P = HC ∩ FK = (38/15;−4/15); D = PQ ∩ FC = (2;−4/15); N = trung điểm AF = (1;−2/3)
const SC = 100, X0 = 40, Y0 = 150
const pt = (x, y) => [X0 + SC * x, Y0 - SC * y]
const A = pt(0, 0), B = pt(0, 1), C = pt(2, 0), H = pt(0.4, 0.8), M = pt(1, 0), E = pt(0, 4 / 3), F = pt(2, -4 / 3), K = pt(8 / 3, 0)
const Q = pt(0.4, -4 / 15), P = pt(38 / 15, -4 / 15), D = pt(2, -4 / 15), N = pt(1, -2 / 3)

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 9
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
const gachT = (h, p, q, t, n, mau = XANH) => { const Z = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; gach(h, p, [2 * Z[0] - p[0], 2 * Z[1] - p[1]], n, mau) } // gạch đặt ở vị trí t của đoạn pq (tránh đè dấu vuông góc)
const xong = (h, ps) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const nen = (h) => { // tam giác ABC, đường cao AH, đường thẳng EF qua H, M; AE ⊃ AB
  h.doan(A, E, { day: 2 }).doan(A, K, { day: 2 }).doan(B, C, { day: 2 }).doan(A, H, { day: 2 }).doan(E, F, { day: 2 })
  vuong(h, A, B, C); vuong(h, H, A, C)
}
const nhanChung = (h, ten) => {
  const huong = { A: 200, B: 180, C: 40, E: 150, H: 110, M: 70, K: 20, F: -60, Q: 180, P: -20, D: 135, N: 200 }
  for (const [k, p] of Object.entries({ A, B, C, E, H, M, K, F, Q, P, D, N })) if (ten.includes(k)) h.diem(p, k, { huong: huong[k] })
}

// a) AECF là hình bình hành — AE, EC, CF, FA đỏ; M trung điểm AC và EF
function yA() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(C, E, { day: 2 }).doan(C, F, { day: 2 }).doan(A, F, { day: 2 })
  h.doan(A, E, { mau: DO, day: 2.6 }).doan(E, C, { mau: DO, day: 2.6 }).doan(C, F, { mau: DO, day: 2.6 }).doan(F, A, { mau: DO, day: 2.6 })
  gach(h, A, M, 1); gach(h, M, C, 1); gachT(h, E, M, 0.78, 2); gach(h, M, F, 2)
  nhanChung(h, 'ABCEHMF')
  return xong(h, [A, E, F, C])
}

// b) AH / FK = AC / EF — AH, FK đỏ; MH = MA = MC (1 gạch), ME = MF (2 gạch); FK ∥ AH
function yB() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(A, H, { mau: DO, day: 2.6 }).doan(F, K, { mau: DO, day: 2.6 })
  gach(h, H, M, 1); gach(h, A, M, 1); gach(h, M, C, 1); gach(h, M, F, 2); gachT(h, E, M, 0.78, 2)
  nhanChung(h, 'ABCEHMFK')
  return xong(h, [A, E, F, K])
}

// c) PQ ∥ AC — PQ đỏ; HQ ∥ AB, HC ∥ EK; ME = MK (2 gạch), MH = MC (1 gạch)
function yC() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(A, F, { day: 2 }).doan(F, K, { day: 2 }).doan(H, Q, { day: 2 }).doan(H, C, { day: 2 }).doan(E, K, { day: 2 })
  h.doan(Q, P, { mau: DO, day: 2.6 })
  gach(h, H, M, 1); gach(h, M, C, 1); gachT(h, E, M, 0.78, 2); gach(h, M, K, 2)
  nhanChung(h, 'ABCEHMFKQP')
  return xong(h, [A, E, F, K, P])
}

// d) K, D, N thẳng hàng — KN đỏ qua D; N trung điểm AF; MN ∥ CF (đường phụ đỏ nét đứt)
function yD() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(A, F, { day: 2 }).doan(F, K, { day: 2 }).doan(C, F, { day: 2 }).doan(Q, P, { day: 2 })
  h.doan(K, N, { mau: DO, day: 2.6 })
  h.doan(M, N, { mau: DO, dut: true, day: 1.8 })
  gach(h, A, N, 3); gach(h, N, F, 3); gach(h, A, M, 1); gach(h, M, C, 1)
  nhanChung(h, 'ABCEHMFKQPDN')
  return xong(h, [A, E, F, K, P])
}

export const HINH = { HHC017404: yA(), HHC017405: yB(), HHC017406: yC(), HHC017407: yD() }
