// Hình riêng từng ý — HHB000989 (tam giác ABC, M trung điểm BC, G ∈ AM với GA = 2GM; đường d qua G cắt AB, AC tại E, F;
// qua B, C kẻ song song với d cắt AM tại H, K). Luật như HHB000941: điều vừa chứng minh ĐỎ, đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const cat = (p1, p2, p3, p4) => {
  const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0])
  const a = p1[0] * p2[1] - p1[1] * p2[0], b = p3[0] * p4[1] - p3[1] * p4[0]
  return [(a * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b) / d, (a * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b) / d]
}
const cong = (p, v, t) => [p[0] + v[0] * t, p[1] + v[1] * t]

// tam giác thường, lệch rõ
const A = [140, 30], B = [40, 230], C = [290, 230], M = giua(B, C)
const G = [A[0] + (M[0] - A[0]) * 2 / 3, A[1] + (M[1] - A[1]) * 2 / 3]

// d: qua G theo hướng u (nghiêng so với BC); ý c: d ∥ BC
function dung(u) {
  const G2 = cong(G, u, 1)
  const E = cat(G, G2, A, B), F = cat(G, G2, A, C)
  const H = cat(B, cong(B, u, 1), A, M), K = cat(C, cong(C, u, 1), A, M)
  return { E, F, H, K }
}
const gach = (h, p, q, n, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const xong = (h, y1 = 272) => h.svg([4, 4, 312, y1 - 4], 380, [165, 140], 15 * Math.max(1, 312 / 270))
const u0 = donVi([0, 0], [10, -3.2])

// a) BH = CK — BH, CK đỏ (gạch đôi), BM = MC gạch đơn
function yA() {
  const { E, F, H, K } = dung(u0)
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(A, K)
  h.doan(cong(E, u0, -24), cong(F, u0, 26))
  h.doan(B, H, { mau: DO, day: 2.4 }).doan(C, K, { mau: DO, day: 2.4 })
  gach(h, B, M, 1); gach(h, M, C, 1); gach(h, B, H, 2, DO); gach(h, C, K, 2, DO)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(M, 'M', { huong: -15 })
    .diem(G, 'G', { huong: -30 }).diem(E, 'E', { huong: 120 }).diem(F, 'F', { huong: 60 }).diem(H, 'H', { huong: 20 }).diem(K, 'K', { huong: -60 })
  return xong(h)
}

// b) GH + GK = 2GM — EG ∥ BH, FG ∥ CK (đỏ nét đứt, dùng định lí Thalès); M trung điểm HK; GH, GK đỏ
function yB() {
  const { E, F, H, K } = dung(u0)
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(A, G)
  h.doan(E, G, { mau: DO, dut: true, day: 1.8 }).doan(G, F, { mau: DO, dut: true, day: 1.8 })
  h.doan(cong(E, u0, -24), E).doan(F, cong(F, u0, 26))
  h.doan(B, H, { mau: DO, dut: true, day: 1.8 }).doan(C, K, { mau: DO, dut: true, day: 1.8 })
  h.doan(G, K, { mau: DO, day: 2.6 })
  gach(h, H, M, 2); gach(h, M, K, 2)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(M, 'M', { huong: -15 })
    .diem(G, 'G', { huong: -30 }).diem(E, 'E', { huong: 120 }).diem(F, 'F', { huong: 60 }).diem(H, 'H', { huong: 20 }).diem(K, 'K', { huong: -60 })
  return xong(h)
}

// c) d ∥ BC — khi đó AE/EB = AF/FC = 2; EF đỏ, H, K trùng M
function yC() {
  const { E, F } = dung([1, 0])
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(A, M)
  h.doan(cong(E, [1, 0], -24), E).doan(F, cong(F, [1, 0], 26))
  h.doan(E, F, { mau: DO, day: 2.6 })
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(M, 'M', { huong: -90 })
    .diem(G, 'G', { huong: -60 }).diem(E, 'E', { huong: 150 }).diem(F, 'F', { huong: 30 })
  return xong(h, 252)
}

export const HINH = { HHC017369: yA(), HHC017370: yB(), HHC017371: yC() }
