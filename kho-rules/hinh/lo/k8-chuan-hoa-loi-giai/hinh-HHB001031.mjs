// Hình riêng từng ý — HHB001031 (△ABC vuông tại A, AB<AC, đường cao AH; HE ⊥ AB, HF ⊥ AC; K trên tia FC, FK = AF).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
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

// Vuông tại A: AB đi lên (170), AC đi sang phải (250), AB < AC. H = chân đường cao từ A xuống BC (dựng đúng).
const A = [40, 230], B = [40, 60], C = [290, 230]
const d = [C[0] - B[0], C[1] - B[1]]
const t = ((A[0] - B[0]) * d[0] + (A[1] - B[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1])
const H = [B[0] + t * d[0], B[1] + t * d[1]]
const E = [A[0], H[1]], F = [H[0], A[1]], K = [2 * F[0] - A[0], A[1]]   // FK = AF, K trên tia FC
const xong = (h) => h.svg([6, 38, 300, 226], 340, [150, 150], 16 * 300 / 286)

// a) AH = EF — AEHF là hình chữ nhật (tô đỏ), hai đường chéo AH, EF đỏ nét đứt bằng nhau; ∠EHF vuông đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B).doan(B, C).doan(A, C)
  h.doan(A, E, { mau: DO, day: 2.4 }).doan(E, H, { mau: DO, day: 2.4 }).doan(H, F, { mau: DO, day: 2.4 }).doan(F, A, { mau: DO, day: 2.4 })
  h.doan(A, H, { mau: DO, dut: true, day: 1.8 }).doan(E, F, { mau: DO, dut: true, day: 1.8 })
  gach(h, A, H, 2, DO, 0.3); gach(h, E, F, 2, DO, 0.3)
  vuong(h, A, B, C); vuong(h, E, A, H); vuong(h, F, A, H); vuong(h, H, E, F, DO)
  h.diem(A, 'A', { huong: 215 }).diem(B, 'B', { huong: 110 }).diem(C, 'C', { huong: -20 }).diem(E, 'E', { huong: 180 })
    .diem(F, 'F', { huong: -80 }).diem(H, 'H', { huong: 80 })
  return xong(h)
}

// b) EHKF là hình bình hành — tứ giác EHKF đỏ; EH = AF = FK (2 gạch), EH ∥ FK
function yB() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B).doan(B, C).doan(A, C).doan(A, E).doan(E, H).doan(H, F).doan(F, A).doan(A, H)
  h.doan(E, H, { mau: DO, day: 2.4 }).doan(H, K, { mau: DO, day: 2.4 }).doan(K, F, { mau: DO, day: 2.4 }).doan(F, E, { mau: DO, day: 2.4 })
  gach(h, A, F, 2); gach(h, F, K, 2); gach(h, E, H, 2, DO, 0.5)
  vuong(h, A, B, C); vuong(h, E, A, H); vuong(h, F, A, H)
  h.diem(A, 'A', { huong: 215 }).diem(B, 'B', { huong: 110 }).diem(C, 'C', { huong: -20 }).diem(E, 'E', { huong: 180 })
    .diem(F, 'F', { huong: -80 }).diem(H, 'H', { huong: 80 }).diem(K, 'K', { huong: -60 })
  return xong(h)
}

export const HINH = { HHC017517: yA(), HHC017518: yB() }
