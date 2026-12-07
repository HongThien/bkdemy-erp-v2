// Hình riêng từng ý — HHB001025 (△ABC vuông tại A, AB<AC, trung tuyến AM, đường cao AH; D đối xứng A qua M; I đối xứng A qua BC).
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

// Toạ độ toán (B gốc, BC nằm ngang): A=(2,4) ⇒ ∠A = 90° (A trên đường tròn đường kính BC), AB=√20 < AC=√80.
const S = (x, y) => [30 + 24 * x, 110 - 24 * y]
const A = S(2, 4), B = S(0, 0), C = S(10, 0), M = S(5, 0), H = S(2, 0), D = S(8, -4), I = S(2, -4)
const xong = (h) => h.svg([2, 0, 288, 226], 340, [150, 110], 16)

// a) ABDC là hình chữ nhật — tứ giác ABDC đỏ, hai đường chéo BC, AD; M là trung điểm của cả hai
function yA() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { mau: DO, day: 2.4 }).doan(B, D, { mau: DO, day: 2.4 }).doan(D, C, { mau: DO, day: 2.4 }).doan(C, A, { mau: DO, day: 2.4 })
  h.doan(B, C).doan(A, D)
  gach(h, B, M, 1); gach(h, M, C, 1); gach(h, A, M, 2); gach(h, M, D, 2)
  vuong(h, A, B, C, DO)
  h.diem(A, 'A', { huong: 110 }).diem(B, 'B', { huong: 180 }).diem(C, 'C', { huong: 20 }).diem(D, 'D', { huong: -40 }).diem(M, 'M', { huong: 90 })
  return xong(h)
}

// b) BC ∥ ID — ID đỏ; AI ⊥ BC tại H (đường trung trực), MA = MI = MD (ba đoạn 2 gạch), ∠AID vuông đỏ
function yB() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B).doan(A, C).doan(B, C).doan(A, D).doan(A, I)
  h.doan(I, D, { mau: DO, day: 2.4 }).doan(M, I, { dut: true, mau: DO, day: 1.6 })
  gach(h, A, M, 2); gach(h, M, D, 2); gach(h, M, I, 2, DO, 0.55)
  vuong(h, H, A, C); vuong(h, I, A, D, DO)
  h.diem(A, 'A', { huong: 110 }).diem(B, 'B', { huong: 180 }).diem(C, 'C', { huong: 20 }).diem(D, 'D', { huong: -40 })
    .diem(M, 'M', { huong: 70 }).diem(H, 'H', { huong: 120 }).diem(I, 'I', { huong: -140 })
  return xong(h)
}

// c) BIDC là hình thang cân — tứ giác BIDC đỏ; hai đường chéo BD, IC đỏ nét đứt; AC = BD = CI (2 gạch)
function yC() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B).doan(A, C).doan(B, D).doan(A, D).doan(B, C).doan(A, I)
  h.doan(B, I, { mau: DO, day: 2.4 }).doan(I, D, { mau: DO, day: 2.4 }).doan(D, C, { mau: DO, day: 2.4 })
  h.doan(I, C, { mau: DO, dut: true, day: 1.8 })
  gach(h, A, C, 2, DO); gach(h, B, D, 2, DO, 0.3); gach(h, I, C, 2, DO, 0.3)
  vuong(h, A, B, C)
  h.diem(A, 'A', { huong: 110 }).diem(B, 'B', { huong: 180 }).diem(C, 'C', { huong: 20 }).diem(D, 'D', { huong: -40 })
    .diem(M, 'M', { huong: 90 }).diem(I, 'I', { huong: -140 })
  return xong(h)
}

export const HINH = { HHC017496: yA(), HHC017497: yB(), HHC017498: yC() }
