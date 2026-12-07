// Hình riêng từng ý — HHB000955 (cùng đề với HHB000930 nhưng ý b = MA=MB=MC + AFCE hbh).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// B(0;0) A(0;5) C(10;0) — đơn vị 22 px; y màn hình hướng xuống. BC = 2·BA (BC > BA đúng đề)
const B = [40, 200], A = [40, 90], C = [260, 200]
const M = giua(A, C), E = [M[0], B[1]], D = [B[0], M[1]]      // E, D = chân đường vuông góc từ M xuống BC, AB
const F = [2 * M[0] - E[0], 2 * M[1] - E[1]]                  // đối xứng E qua M
const K = giua(A, E)                                           // = BF ∩ AE (ABEF hình bình hành)
const I = [A[0] + (E[0] - A[0]) * 2 / 3, A[1] + (E[1] - A[1]) * 2 / 3] // trọng tâm △ABC = BM ∩ AE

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
const xong = (h) => h.svg([14, 60, 280, 170], 380, [150, 145], 15)

// a) BDME là hình chữ nhật — tứ giác tô đỏ, góc vuông thứ tư tại M đỏ; ba góc vuông xanh theo giả thiết
function yA() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 })
  h.doan(B, D, { mau: DO, day: 2.4 }).doan(D, M, { mau: DO, day: 2.4 }).doan(M, E, { mau: DO, day: 2.4 }).doan(E, B, { mau: DO, day: 2.4 })
  vuong(h, B, A, C); vuong(h, D, B, M); vuong(h, E, B, M)
  vuong(h, M, D, E, DO)
  gach(h, A, M, 1); gach(h, M, C, 1)
  h.diem(A, 'A', { huong: 135 }).diem(B, 'B', { huong: 225 }).diem(C, 'C', { huong: -20 }).diem(M, 'M', { huong: 60 })
    .diem(D, 'D', { huong: 180 }).diem(E, 'E', { huong: -90 })
  return xong(h)
}

// b) MA = MB = MC, AFCE là hình bình hành — BM + gạch đơn trên MA, MB, MC; AFCE đỏ; MF = ME gạch đôi
function yB() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(M, E).doan(M, F)
  h.doan(B, M, { mau: DO, day: 2.4 })
  h.doan(A, F, { mau: DO, day: 2.4 }).doan(F, C, { mau: DO, day: 2.4 }).doan(A, E, { mau: DO, day: 2.4 })
  vuong(h, B, A, C); vuong(h, E, B, M)
  gach(h, A, M, 1, DO); gach(h, M, C, 1, DO); gach(h, B, M, 1, DO)
  gach(h, M, E, 2); gach(h, M, F, 2)
  h.diem(A, 'A', { huong: 135 }).diem(B, 'B', { huong: 225 }).diem(C, 'C', { huong: -20 }).diem(M, 'M', { huong: 0 })
    .diem(E, 'E', { huong: -90 }).diem(F, 'F', { huong: 90 })
  return xong(h)
}

// c) IK / FC = 1/6 — IK đỏ; K là trung điểm AE (AK = KE gạch đỏ); BE = EC = AF gạch đơn
function yC() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(M, F).doan(A, F).doan(F, C)
  h.doan(A, E, { day: 2 }).doan(B, M).doan(B, F)
  h.doan(I, K, { mau: DO, day: 2.8 })
  vuong(h, B, A, C); vuong(h, E, B, M)
  gach(h, A, M, 1); gach(h, M, C, 1); gach(h, B, M, 1)
  gach(h, M, E, 2); gach(h, M, F, 2)
  gach(h, B, E, 3); gach(h, E, C, 3); gach(h, A, F, 3)
  h.diem(A, 'A', { huong: 135 }).diem(B, 'B', { huong: 225 }).diem(C, 'C', { huong: -20 }).diem(M, 'M', { huong: 0 })
    .diem(E, 'E', { huong: -90 }).diem(F, 'F', { huong: 90 }).diem(I, 'I', { huong: -90 }).diem(K, 'K', { huong: 125 })
  return xong(h)
}

export const HINH = { HHC017259: yA(), HHC017260: yB(), HHC017261: yC() }
