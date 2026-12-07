// Hình riêng từng ý — HHB001048 (△ABC cân tại A, trung tuyến AM; I trung điểm AC; K đối xứng M qua I; E đối xứng A qua M).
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

// Cân tại A: A trên trục đối xứng, BC nằm ngang. AM = 140, MB = MC = 95 (không để cạnh bằng nhau tình cờ).
const A = [150, 40], B = [55, 180], C = [245, 180]
const M = giua(B, C), I = giua(A, C), K = [2 * I[0] - M[0], 2 * I[1] - M[1]], E = [2 * M[0] - A[0], 2 * M[1] - A[1]]
const xong = (h, y = 300) => h.svg([6, 14, 290, y - 14], 340, [150, 160], 16 * 290 / 286)

// a) AMCK là hình bình hành — tứ giác AMCK đỏ; hai đường chéo AC, MK cắt nhau tại I: IA = IC (2 gạch), IM = IK (1 gạch)
function yA() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B).doan(B, C).doan(A, C).doan(A, M).doan(M, K).doan(K, C)
  h.doan(A, M, { mau: DO, day: 2.4 }).doan(M, C, { mau: DO, day: 2.4 }).doan(C, K, { mau: DO, day: 2.4 }).doan(K, A, { mau: DO, day: 2.4 })
  h.doan(A, K, { mau: DO, day: 2.4 })
  gach(h, A, I, 2); gach(h, I, C, 2); gach(h, M, I, 1); gach(h, I, K, 1)
  h.diem(A, 'A', { huong: 120 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -30 }).diem(M, 'M', { huong: -90 })
    .diem(I, 'I', { huong: 40 }).diem(K, 'K', { huong: 40 })
  return xong(h, 204)
}

// b) AMCK là hình chữ nhật — ∠AMC vuông (đỏ); AB = AC, MB = MC, AM chung (△AMB = △AMC)
function yB() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B).doan(B, C).doan(A, C).doan(A, M).doan(M, K).doan(K, C).doan(A, K)
  h.doan(A, M, { mau: DO, day: 2.4 }).doan(M, C, { mau: DO, day: 2.4 }).doan(C, K, { mau: DO, day: 2.4 }).doan(K, A, { mau: DO, day: 2.4 })
  gach(h, A, B, 3); gach(h, A, C, 3, XANH, 0.75); gach(h, B, M, 2); gach(h, M, C, 2)
  vuong(h, M, A, C, DO); vuong(h, M, A, B)
  h.diem(A, 'A', { huong: 120 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -30 }).diem(M, 'M', { huong: -90 })
    .diem(I, 'I', { huong: 40 }).diem(K, 'K', { huong: 40 })
  return xong(h, 204)
}

// c) ABMK là hình bình hành — tứ giác ABMK đỏ; AK ∥ BM, AK = MC = BM (2 gạch)
function yC() {
  const h = boHinh({ mau: XANH })
  h.doan(A, C).doan(M, C).doan(M, K).doan(K, C).doan(A, M)
  h.doan(A, B, { mau: DO, day: 2.4 }).doan(B, M, { mau: DO, day: 2.4 }).doan(M, K, { mau: DO, day: 2.4 }).doan(K, A, { mau: DO, day: 2.4 })
  gach(h, B, M, 2); gach(h, M, C, 2); gach(h, A, K, 2, DO)
  h.diem(A, 'A', { huong: 120 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -30 }).diem(M, 'M', { huong: -90 })
    .diem(I, 'I', { huong: 40 }).diem(K, 'K', { huong: 40 })
  return xong(h, 204)
}

// d) ABEC là hình thoi — tứ giác ABEC đỏ; hai đường chéo AE ⊥ BC tại trung điểm M (MA = ME: 2 gạch, MB = MC: 1 gạch)
function yD() {
  const h = boHinh({ mau: XANH })
  h.doan(A, M).doan(B, C).doan(M, E)
  h.doan(A, B, { mau: DO, day: 2.4 }).doan(B, E, { mau: DO, day: 2.4 }).doan(E, C, { mau: DO, day: 2.4 }).doan(C, A, { mau: DO, day: 2.4 })
  gach(h, A, M, 2); gach(h, M, E, 2); gach(h, B, M, 1); gach(h, M, C, 1)
  vuong(h, M, A, C, DO)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 180 }).diem(C, 'C', { huong: 0 }).diem(M, 'M', { huong: 135 }).diem(E, 'E', { huong: -90 })
  return xong(h, 346)
}

export const HINH = { HHC017567: yA(), HHC017568: yB(), HHC017569: yC(), HHC017570: yD() }
