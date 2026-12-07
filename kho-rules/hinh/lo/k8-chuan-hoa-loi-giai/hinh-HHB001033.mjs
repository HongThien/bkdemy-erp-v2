// Hình riêng từng ý — HHB001033 (△ABC vuông ở A; G trung điểm BC; GE ⊥ AB, GF ⊥ AC; EI ∥ BF, I ∈ GF).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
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

// Vuông tại A: A góc trên trái, AB đi xuống (150), AC đi sang phải (230). G = trung điểm BC; E, F = chân đường vuông góc từ G.
const A = [40, 96], B = [40, 246], C = [270, 96]
const G = giua(B, C), E = [A[0], G[1]], F = [G[0], A[1]]
const I = giao(E, [E[0] + (F[0] - B[0]), E[1] + (F[1] - B[1])], G, F)   // đường qua E song song BF cắt đường thẳng GF
const xong = (h) => h.svg([6, 0, 288, 268], 340, [150, 150], 16 * 288 / 286)

// a) AEGF là hình chữ nhật — tứ giác AEGF đỏ; ba góc vuông A, E, F; góc vuông thứ tư tại G đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B).doan(B, C).doan(A, C)
  h.doan(A, E, { mau: DO, day: 2.4 }).doan(E, G, { mau: DO, day: 2.4 }).doan(G, F, { mau: DO, day: 2.4 }).doan(F, A, { mau: DO, day: 2.4 })
  vuong(h, A, E, F); vuong(h, E, A, G); vuong(h, F, A, G); vuong(h, G, E, F, DO)
  h.diem(A, 'A', { huong: 150 }).diem(B, 'B', { huong: -120 }).diem(C, 'C', { huong: 20 }).diem(E, 'E', { huong: 180 })
    .diem(F, 'F', { huong: 90 }).diem(G, 'G', { huong: -50 })
  return xong(h)
}

// b) BEIF là hình bình hành — tứ giác BEIF đỏ; BE ∥ FI (vì cùng ∥ AE ∥ GF), EI ∥ BF (gt)
function yB() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B).doan(B, C).doan(A, C).doan(E, G).doan(G, F).doan(F, I)
  h.doan(B, E, { mau: DO, day: 2.4 }).doan(E, I, { mau: DO, day: 2.4 }).doan(I, F, { mau: DO, day: 2.4 }).doan(F, B, { mau: DO, day: 2.4 })
  vuong(h, A, E, F); vuong(h, E, A, G); vuong(h, F, A, G)
  h.diem(A, 'A', { huong: 150 }).diem(B, 'B', { huong: -120 }).diem(C, 'C', { huong: 20 }).diem(E, 'E', { huong: 180 })
    .diem(F, 'F', { huong: 120 }).diem(G, 'G', { huong: -50 }).diem(I, 'I', { huong: 50 })
  return xong(h)
}

export const HINH = { HHC017522: yA(), HHC017523: yB() }
