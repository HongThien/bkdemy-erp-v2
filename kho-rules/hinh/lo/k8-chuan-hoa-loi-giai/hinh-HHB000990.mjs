// Hình riêng từng ý — HHB000990 (hình thang ABCD, AB ∥ CD; M trung điểm CD; E = AC ∩ BM, F = BD ∩ AM; EF cắt BC tại G, AD tại H;
// O = AC ∩ BD; S trung điểm AB; N trung điểm EF; P = DG ∩ CH).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ. Toạ độ dựng từ hình học thật (giao điểm tính bằng toán).
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const inter = (p1, p2, p3, p4) => {
  const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0])
  const t = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / d
  return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])]
}

// Toạ độ toán (y hướng lên): D(0;0) C(6;0) A(1;2,4) B(4,2;2,4) — AB = 3,2 ; CD = 6 ; M(3;0)
const SC = 58, X0 = 40, Y0 = 170
const pt = (x, y) => [X0 + SC * x, Y0 - SC * y]
const D = pt(0, 0), C = pt(6, 0), A = pt(1, 2.4), B = pt(4.2, 2.4), M = pt(3, 0)
const E = inter(A, C, B, M), F = inter(B, D, A, M)
const yEF = E[1], dai = (y, p, q) => inter([0, y], [1, y], p, q)
const G = dai(yEF, B, C), H = dai(yEF, A, D)
const O = inter(A, C, B, D), S = giua(A, B), N = giua(E, F), P = inter(D, G, C, H)

const gach = (h, p, q, n, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const xong = (h, ps) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 400, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const thang = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const nhanChung = (h, ten) => {
  const huong = { A: 120, B: 60, C: -45, D: 225, M: -90, E: -30, F: -150, G: 0, H: 180, O: 90, S: 90, N: 0, P: 0 }
  for (const [k, p] of Object.entries({ A, B, C, D, M, E, F, G, H, O, S, N, P })) if (ten.includes(k)) h.diem(p, k, { huong: huong[k] })
}
const dsAll = [D, C, B, A]

// a) EA / EC = 2·AB / CD — EA, EC đỏ; AB ∥ CM; M trung điểm CD
function yA() {
  const h = boHinh({ mau: XANH })
  thang(h)
  h.doan(A, C, { day: 2 }).doan(B, M, { day: 2 })
  h.doan(A, E, { mau: DO, day: 2.6 }).doan(E, C, { mau: DO, day: 2.6 })
  gach(h, D, M, 1); gach(h, M, C, 1)
  nhanChung(h, 'ABCDME')
  return xong(h, dsAll)
}

// b) EF ∥ CD — EF đỏ; có thêm BD, AM, F
function yB() {
  const h = boHinh({ mau: XANH })
  thang(h)
  h.doan(A, C, { day: 2 }).doan(B, M, { day: 2 }).doan(B, D, { day: 2 }).doan(A, M, { day: 2 })
  h.doan(E, F, { mau: DO, day: 2.6 })
  gach(h, D, M, 1); gach(h, M, C, 1)
  nhanChung(h, 'ABCDMEF')
  return xong(h, dsAll)
}

// c) GE = EF = FH — đường EF kéo dài cắt BC tại G, AD tại H; ba đoạn đỏ bằng nhau
function yC() {
  const h = boHinh({ mau: XANH })
  thang(h)
  h.doan(A, C, { day: 2 }).doan(B, M, { day: 2 }).doan(B, D, { day: 2 }).doan(A, M, { day: 2 })
  h.doan(G, E, { mau: DO, day: 2.6 }).doan(E, F, { mau: DO, day: 2.6 }).doan(F, H, { mau: DO, day: 2.6 })
  gach(h, G, E, 1, DO); gach(h, E, F, 1, DO); gach(h, F, H, 1, DO); gach(h, D, M, 1); gach(h, M, C, 1)
  nhanChung(h, 'ABCDMEFGH')
  return xong(h, dsAll)
}

// d) OM, DG, CH đồng quy — đường MS (qua O, N, P), DG, CH đỏ; S, N trung điểm AB, EF (= GH)
function yD() {
  const h = boHinh({ mau: XANH })
  thang(h)
  h.doan(A, C, { day: 2 }).doan(B, D, { day: 2 }).doan(B, M, { day: 2 }).doan(A, M, { day: 2 }).doan(G, H, { day: 2 })
  h.doan(M, S, { mau: DO, day: 2.6 }).doan(D, G, { mau: DO, day: 2.6 }).doan(C, H, { mau: DO, day: 2.6 })
  gach(h, D, M, 1); gach(h, M, C, 1); gach(h, A, S, 2); gach(h, S, B, 2); gach(h, H, N, 3); gach(h, N, G, 3)
  nhanChung(h, 'ABCDMGHOSNP')
  return xong(h, [D, C, B, A, S])
}

export const HINH = { HHC017372: yA(), HHC017373: yB(), HHC017374: yC(), HHC017375: yD() }
