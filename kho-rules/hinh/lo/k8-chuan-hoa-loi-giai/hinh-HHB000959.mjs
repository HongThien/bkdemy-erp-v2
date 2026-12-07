// Hình riêng từng ý — HHB000959 (△MNP cân tại N; A ∈ MP, AB ∥ MN, AC ∥ NP; E = AN ∩ BC; MD ∥ AN, D ∈ AB; G = DE ∩ AM).
// Luật như sổ tay (spec-so-tay-kien-thuc §4): hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt;
// tên điểm do scripts/anh/nhan_khong_de.mjs chọn chỗ (không đè đường). Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const gach = (h, p, q, n, mau = XANH, pos = 0.5) => {
  const m = [p[0] + (q[0] - p[0]) * pos, p[1] + (q[1] - p[1]) * pos], u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const giao = (p1, p2, p3, p4) => {
  const d1 = [p2[0] - p1[0], p2[1] - p1[1]], d2 = [p4[0] - p3[0], p4[1] - p3[1]]
  const t = ((p3[0] - p1[0]) * d2[1] - (p3[1] - p1[1]) * d2[0]) / (d1[0] * d2[1] - d1[1] * d2[0])
  return [p1[0] + d1[0] * t, p1[1] + d1[1] * t]
}
const goc = (c, p) => Math.atan2(p[1] - c[1], p[0] - c[0])        // góc màn hình (y xuống) của tia c→p, dùng cho h.cung

// M(30;190) P(230;190) N(130;40): MNP cân tại N. A cách M 2/3 đáy. C = M + (N−M)·(MA/MP) (AC ∥ NP); ABNC là hình bình hành nên B = A + (N − C).
const M = [30, 190], P = [230, 190], N = [130, 40]
const k = 0.67, A = [M[0] + (P[0] - M[0]) * k, 190]
const C = [M[0] + (N[0] - M[0]) * k, M[1] + (N[1] - M[1]) * k], B = [A[0] + N[0] - C[0], A[1] + N[1] - C[1]]
const E = giua(A, N), D = [M[0] + A[0] - N[0], M[1] + A[1] - N[1]], K = giua(D, N), G = giao(D, E, M, A)
const xong = (h, y1) => h.svg([-10, 14, 268, y1 - 14], 340, [130, 170], 15 * Math.max(1, 268 / 270))
const tamGiac = (h) => { h.doan(M, N, { day: 2 }).doan(N, P, { day: 2 }).doan(M, P, { day: 2 }) }

// a) ABNC là hình bình hành — tứ giác tô đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, B, { mau: DO, day: 2.4 }).doan(B, N, { mau: DO, day: 2.4 }).doan(N, C, { mau: DO, day: 2.4 }).doan(C, A, { mau: DO, day: 2.4 })
  h.diem(M, 'M', { huong: 215 }).diem(N, 'N', { huong: 90 }).diem(P, 'P', { huong: -20 }).diem(A, 'A', { huong: -80 })
    .diem(B, 'B', { huong: 20 }).diem(C, 'C', { huong: 160 })
  return xong(h, 218)
}

// b) △AMC cân tại C, MN = AB + AC — AM, MC, CA đỏ (CM = CA hai gạch đỏ); CN = AB một gạch; ba góc M, P, A (MAC) bằng nhau đánh dấu
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, B).doan(B, N).doan(N, C).doan(C, A)
  h.doan(M, C, { mau: DO, day: 2.4 }).doan(C, A, { mau: DO, day: 2.4 }).doan(M, A, { mau: DO, day: 2.4 })
  gach(h, M, C, 2, DO); gach(h, C, A, 2, DO); gach(h, C, N, 1); gach(h, A, B, 1)
  h.cung(M, 24, goc(M, P), goc(M, N), { mau: DO, day: 1.5 }).cung(P, 24, goc(P, M), goc(P, N) + 2 * Math.PI, { mau: DO, day: 1.5 }).cung(A, 24, goc(A, M), goc(A, C) + 2 * Math.PI, { mau: DO, day: 1.5 })
  h.diem(M, 'M', { huong: 215 }).diem(N, 'N', { huong: 90 }).diem(P, 'P', { huong: -20 }).diem(A, 'A', { huong: -80 })
    .diem(B, 'B', { huong: 20 }).diem(C, 'C', { huong: 160 })
  return xong(h, 218)
}

// c) G là trọng tâm △AND — △AND đỏ, hai trung tuyến DE, AK (cắt nhau tại G) đỏ; AE = EN một gạch, DK = KN hai gạch
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, B).doan(B, N).doan(N, C).doan(C, A).doan(C, E).doan(E, B)
  h.doan(M, D).doan(D, A).doan(M, K)
  h.doan(A, N, { mau: DO, day: 2.4 }).doan(N, D, { mau: DO, day: 2.4 }).doan(D, A, { mau: DO, day: 2.4 })
  h.doan(D, E, { mau: DO, day: 2.4 }).doan(A, K, { mau: DO, day: 2.4 })
  gach(h, A, E, 1, DO); gach(h, E, N, 1, DO); gach(h, D, K, 2, DO); gach(h, K, N, 2, DO)
  h.diem(M, 'M', { huong: 215 }).diem(N, 'N', { huong: 90 }).diem(P, 'P', { huong: -20 }).diem(A, 'A', { huong: -60 })
    .diem(B, 'B', { huong: 20 }).diem(C, 'C', { huong: 160 }).diem(E, 'E', { huong: 20 }).diem(D, 'D', { huong: -100 })
    .diem(K, 'K', { huong: 180 }).diem(G, 'G', { huong: 130 })
  return xong(h, 366)
}

export const HINH = { HHC017270: yA(), HHC017271: yB(), HHC017272: yC() }
