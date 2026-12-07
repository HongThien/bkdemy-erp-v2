// Hình riêng từng ý — HHB000999 (△ABC vuông tại A, AB < AC, đường cao AH; HD ⊥ AB; O = AH ∩ CD; OF ∥ DH, F ∈ BC; E = DH ∩ AF;
// I = AH ∩ CE; K = AB ∩ CI; G = AF ∩ CO; M trung điểm AC).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ toán (y hướng lên): A(0;0) B(0;1) C(2;0) (AB = 1 < AC = 2); H = chân đường cao (0,4;0,8); D = (0;0,8); E = (0,8;0,8) (H trung điểm DE);
// O = AH ∩ CD = (1/3;2/3); F = OF ∩ BC = (2/3;2/3) (F ∈ AE: y = x); I = AH ∩ CE = (0,5;1); K = AB ∩ CE = (0;4/3);
// G = AE ∩ CD = (4/7;4/7); M trung điểm AC = (1;0); S = OF ∩ AB = (0;2/3)
const SC = 140, X0 = 40, Y0 = 200
const pt = (x, y) => [X0 + SC * x, Y0 - SC * y]
const A = pt(0, 0), B = pt(0, 1), C = pt(2, 0), D = pt(0, 0.8), H = pt(0.4, 0.8), E = pt(0.8, 0.8)
const O = pt(1 / 3, 2 / 3), F = pt(2 / 3, 2 / 3), I = pt(0.5, 1), K = pt(0, 4 / 3), G = pt(4 / 7, 4 / 7), M = pt(1, 0), S = pt(0, 2 / 3)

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
const xong = (h, ps) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const nhanChung = (h, ten) => {
  const huong = { A: 200, B: 180, C: 20, D: 180, H: 80, E: 20, O: 215, F: -20, I: 80, K: 180, G: -60, M: -90, S: 180 }
  for (const [k, p] of Object.entries({ A, B, C, D, H, E, O, F, I, K, G, M, S })) if (ten.includes(k)) h.diem(p, k, { huong: huong[k] })
}
const nen = (h) => { // tam giác ABC, đường cao AH, HD ⊥ AB
  h.doan(A, B, { day: 2 }).doan(A, C, { day: 2 }).doan(B, C, { day: 2 }).doan(A, H, { day: 2 }).doan(D, H, { day: 2 })
  vuong(h, A, B, C); vuong(h, H, A, C); vuong(h, D, A, H)
}

// a) BD/BA = BH/BC — BD, BH đỏ; HD ∥ AC (cùng ⊥ AB)
function yA() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(B, D, { mau: DO, day: 2.6 }).doan(B, H, { mau: DO, day: 2.6 })
  nhanChung(h, 'ABCDH')
  return xong(h, [A, B, C])
}

// b) HD = HE — DH, HE đỏ (2 gạch); OF ∥ DH, S = OF ∩ AB (đường phụ đỏ nét đứt SO)
function yB() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(H, E, { day: 2 }).doan(C, D, { day: 2 }).doan(A, E, { day: 2 }).doan(O, F, { day: 2 })
  h.doan(D, H, { mau: DO, day: 2.6 }).doan(H, E, { mau: DO, day: 2.6 })
  h.doan(S, O, { mau: DO, dut: true, day: 1.8 })
  gach(h, D, H, 2, DO); gach(h, H, E, 2, DO)
  nhanChung(h, 'ABCDHEOFS')
  return xong(h, [A, B, C, E])
}

// c) BI ∥ AC — BI đỏ; H trung điểm DE (HD = HE: 2 gạch); A, H, I và C, E, I thẳng hàng
function yC() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(H, E, { day: 2 }).doan(H, I, { day: 2 }).doan(C, I, { day: 2 })
  h.doan(B, I, { mau: DO, day: 2.6 })
  gach(h, D, H, 2); gach(h, H, E, 2)
  nhanChung(h, 'ABCDHEI')
  return xong(h, [A, B, C, I])
}

// d) K, H, G thẳng hàng — KG đỏ qua H; M trung điểm AC; GM đường phụ đỏ nét đứt
function yD() {
  const h = boHinh({ mau: XANH })
  h.doan(A, K, { day: 2 }).doan(A, C, { day: 2 }).doan(K, C, { day: 2 }).doan(D, E, { day: 2 }).doan(A, E, { day: 2 }).doan(C, D, { day: 2 })
  vuong(h, A, K, C)
  h.doan(K, G, { mau: DO, day: 2.6 })
  h.doan(G, M, { mau: DO, dut: true, day: 1.8 })
  gach(h, D, H, 2); gach(h, H, E, 2); gach(h, A, M, 1); gach(h, M, C, 1)
  nhanChung(h, 'ACDEHKGM')
  return xong(h, [A, K, C])
}

export const HINH = { HHC017408: yA(), HHC017409: yB(), HHC017410: yC(), HHC017411: yD() }
