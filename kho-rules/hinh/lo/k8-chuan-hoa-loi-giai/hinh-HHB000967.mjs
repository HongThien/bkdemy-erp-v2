// Hình riêng từng ý — HHB000967 (△ABC thường, đường cao AH, AK=KI=IH; EF ∥ BC qua I, MN ∥ BC qua K).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// BC = 240 px ứng 15 cm (16 px/cm); H chia BC theo 1:2 như đề; AH = 150
const B = [20, 200], C = [260, 200], H = [100, 200], A = [100, 50]
const K = [100, 100], I = [100, 150]                      // AK = KI = IH = 50
const tren = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
const E = tren(A, B, 2 / 3), F = tren(A, C, 2 / 3)        // EF qua I, ∥ BC
const M = tren(A, B, 1 / 3), N = tren(A, C, 1 / 3)        // MN qua K, ∥ BC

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
const nen = (h) => {
  h.doan(A, B, { day: 2 }).doan(A, C, { day: 2 }).doan(B, C, { day: 2 }).doan(A, H, { day: 2 })
  vuong(h, H, A, C)
  gach(h, A, K, 1); gach(h, K, I, 1); gach(h, I, H, 1)
}
const nhan = (h) => h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 225 }).diem(C, 'C', { huong: -30 }).diem(H, 'H', { huong: -90 })
  .diem(M, 'M', { huong: 180 }).diem(N, 'N', { huong: 0 }).diem(E, 'E', { huong: 180 }).diem(F, 'F', { huong: 0 })
  .diem(K, 'K', { huong: 45 }).diem(I, 'I', { huong: 45 })
const xong = (h) => h.svg([0, 30, 285, 195], 380, [140, 125], 15)

// a) EF = 10, MN = 5 — hai đoạn tô đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(E, F, { mau: DO, day: 2.6 }).doan(M, N, { mau: DO, day: 2.6 })
  nhan(h)
  return xong(h)
}

// b) S(MNEF) = 90 — hình thang MNEF tô đỏ, đường cao KI đỏ, hai góc vuông tại K, I
function yB() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(M, N, { mau: DO, day: 2.6 }).doan(N, F, { mau: DO, day: 2.6 }).doan(F, E, { mau: DO, day: 2.6 }).doan(E, M, { mau: DO, day: 2.6 })
  h.doan(K, I, { mau: DO, day: 2.6 })
  vuong(h, K, I, N, DO); vuong(h, I, K, F, DO)
  nhan(h)
  return xong(h)
}

export const HINH = { HHC017295: yA(), HHC017296: yB() }
