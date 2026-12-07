// Hình riêng từng ý — HHB000941 (tam giác ABC cân tại B; H, M trung điểm AC, BC; K đối xứng H qua M; CE ⊥ AK; N trung điểm EA).
// Luật như sổ tay (spec-so-tay-kien-thuc §4): hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt;
// tên điểm do scripts/anh/nhan_khong_de.mjs chọn chỗ (không đè đường). Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// A(0;0) C(12;0) B(6;5) — đơn vị 20 px, y màn hình hướng xuống. Tam giác dẹt để CE tách hẳn khỏi BC (cao quá thì CE gần trùng BC)
const A = [30, 200], C = [270, 200], B = [150, 100]
const H = giua(A, C), M = giua(B, C), K = [2 * M[0] - H[0], 2 * M[1] - H[1]]
const uAK = donVi(A, K), tE = (C[0] - A[0]) * uAK[0] + (C[1] - A[1]) * uAK[1]
const E = [A[0] + uAK[0] * tE, A[1] + uAK[1] * tE], N = giua(A, E)

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 11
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
const xong = (h) => h.svg([6, B[1] - 26, 292, A[1] - B[1] + 52], 380, [150, (A[1] + B[1]) / 2], 15 * Math.max(1, 292 / 270))

// a) HM ∥ AB — kết luận HM tô đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 })
  h.doan(H, M, { mau: DO, day: 2.4 })
  gach(h, B, M, 1); gach(h, M, C, 1)        // ý a chỉ dùng hai trung điểm
  gach(h, A, H, 2); gach(h, H, C, 2)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: 90 }).diem(C, 'C', { huong: -20 }).diem(H, 'H', { huong: -90 }).diem(M, 'M', { huong: 20 })
  return xong(h)
}

// b) BKCH là hình chữ nhật — tứ giác tô đỏ, góc vuông tại H đỏ
function yB() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(A, H, { day: 2 })
  h.doan(B, K, { mau: DO, day: 2.4 }).doan(K, C, { mau: DO, day: 2.4 }).doan(C, H, { mau: DO, day: 2.4 }).doan(H, B, { mau: DO, day: 2.4 })
  h.doan(B, C).doan(H, K)
  vuong(h, H, C, B, DO)
  gach(h, A, H, 2); gach(h, H, C, 2)
  gach(h, B, M, 1); gach(h, M, C, 1); gach(h, H, M, 3); gach(h, M, K, 3)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: 120 }).diem(C, 'C', { huong: -20 }).diem(H, 'H', { huong: -90 })
    .diem(M, 'M', { huong: 0 }).diem(K, 'K', { huong: 30 })
  return xong(h)
}

// c) BN ⊥ CN — BN, CN và góc vuông tại N tô đỏ; HN, NM (đường phụ của lời giải) đỏ nét đứt
function yC() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(A, C, { day: 2 }).doan(B, K).doan(K, C).doan(B, H).doan(B, C).doan(H, K)
  h.doan(A, K, { day: 2 }).doan(C, E)
  vuong(h, E, A, C)
  h.doan(H, N, { mau: DO, dut: true, day: 1.8 }).doan(N, M, { mau: DO, dut: true, day: 1.8 })
  h.doan(B, N, { mau: DO, day: 2.4 }).doan(C, N, { mau: DO, day: 2.4 })
  vuong(h, N, B, C, DO)
  gach(h, A, N, 1); gach(h, N, E, 1)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: 120 }).diem(C, 'C', { huong: -20 }).diem(H, 'H', { huong: -90 })
    .diem(M, 'M', { huong: 0 }).diem(K, 'K', { huong: 30 }).diem(E, 'E', { huong: 90 }).diem(N, 'N', { huong: 180 })
  return xong(h)
}

export const HINH = { HHC017219: yA(), HHC017220: yB(), HHC017221: yC() }
