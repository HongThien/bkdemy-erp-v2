// Hình riêng từng ý — HHB000949 (△ABC vuông tại A, M trung điểm BC, MH ⊥ AC, MK ⊥ AB, I = AM ∩ HK, ID ∥ AC, KF ⊥ HD, AF cắt MH tại N).
// Luật như sổ tay (spec-so-tay-kien-thuc §4): hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt;
// tên điểm do scripts/anh/nhan_khong_de.mjs chọn chỗ (không đè đường). Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 11
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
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
const chan = (p, q1, q2) => { const u = donVi(q1, q2), t = (p[0] - q1[0]) * u[0] + (p[1] - q1[1]) * u[1]; return [q1[0] + u[0] * t, q1[1] + u[1] * t] }

// Vuông tại A: AB đi lên 160, AC đi sang phải 240. y màn hình hướng xuống. M giữa BC; K = chân từ M xuống AB; H = chân từ M xuống AC.
const A = [40, 220], B = [40, 60], C = [280, 220]
const M = giua(B, C), K = [A[0], M[1]], H = [M[0], A[1]], I = giua(A, M)
const D = [I[0] + (H[0] - A[0]), I[1]]   // D = I + (H − A): ID ∥ AC và ID = AH (AIDH là hình bình hành)
const F = chan(K, H, D), N = giao(A, F, M, H), P = giao(A, M, K, F)
const xong = (h, y1 = 300) => h.svg([8, 34, 300, y1 - 34], 380, [140, 140], 15 * Math.max(1, 300 / 270))
const tamGiac = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }) }

// a) AKMH là hình chữ nhật — tứ giác tô đỏ, góc vuông thứ tư (tại M) đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(K, M, { mau: DO, day: 2.4 }).doan(M, H, { mau: DO, day: 2.4 }).doan(H, A, { mau: DO, day: 2.4 }).doan(A, K, { mau: DO, day: 2.4 })
  vuong(h, A, K, H); vuong(h, K, A, M); vuong(h, H, A, M); vuong(h, M, K, H, DO)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: 90 }).diem(C, 'C', { huong: -20 }).diem(K, 'K', { huong: 160 })
    .diem(M, 'M', { huong: 50 }).diem(H, 'H', { huong: -60 })
  return xong(h, 252)
}

// b) D là trung điểm MC, AIDH là hình bình hành — D, tứ giác AIDH tô đỏ; DH (đường trung bình của △CAM) đỏ nét đứt
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(K, M).doan(M, H).doan(A, K).doan(K, H).doan(A, M)
  h.doan(I, D, { mau: DO, day: 2.4 }).doan(D, H, { mau: DO, day: 2.4 }).doan(H, A, { mau: DO, day: 2.4 }).doan(A, I, { mau: DO, day: 2.4 })
  gach(h, A, I, 1); gach(h, I, M, 1)
  gach(h, M, D, 2, DO); gach(h, D, C, 2, DO); gach(h, A, H, 3); gach(h, H, C, 3)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: 90 }).diem(C, 'C', { huong: -20 }).diem(K, 'K', { huong: 160 })
    .diem(M, 'M', { huong: 80 }).diem(H, 'H', { huong: -60 }).diem(I, 'I', { huong: 110 }).diem(D, 'D', { huong: 30 })
  return xong(h, 252)
}

// c) AM là phân giác góc NAB — AM, AF đỏ; KF ⊥ AM tại P (P trung điểm KF) đỏ; hai góc KAM, FAM đánh dấu đỏ
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(K, M).doan(M, H).doan(A, K).doan(K, H).doan(H, N).doan(I, D).doan(H, D).doan(H, F)
  h.doan(A, M, { mau: DO, day: 2.4 }).doan(A, F, { mau: DO, day: 2.4 }).doan(F, N, { mau: DO, day: 2.4 }).doan(K, F, { mau: DO, day: 2.2 })
  vuong(h, F, K, H); vuong(h, P, A, K, DO)
  gach(h, K, P, 1, DO); gach(h, P, F, 1, DO); gach(h, K, I, 2); gach(h, I, H, 2)
  for (const r of [30, 37]) { const a1 = Math.atan2(-(M[1] - A[1]), M[0] - A[0]), a2 = Math.atan2(-(K[1] - A[1]), K[0] - A[0]), a3 = Math.atan2(-(F[1] - A[1]), F[0] - A[0])
    h.cung(A, r, -a1, -a2, { mau: DO, day: 1.5 }).cung(A, r, -a1, -a3, { mau: DO, day: 1.5 }) }
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: 90 }).diem(C, 'C', { huong: -20 }).diem(K, 'K', { huong: 160 })
    .diem(M, 'M', { huong: 50 }).diem(H, 'H', { huong: -20 }).diem(I, 'I', { huong: 110 }).diem(D, 'D', { huong: 30 })
    .diem(F, 'F', { huong: -120 }).diem(N, 'N', { huong: -70 }).diem(P, 'P', { huong: 120 })
  return xong(h, 300)
}

export const HINH = { HHC017242: yA(), HHC017243: yB(), HHC017244: yC() }
