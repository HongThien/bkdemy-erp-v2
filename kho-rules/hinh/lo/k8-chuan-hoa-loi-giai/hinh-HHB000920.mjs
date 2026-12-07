// Hình riêng từng ý — HHB000920 (hình chữ nhật ABCD, M trung điểm AB, MN ⊥ CD, K đối xứng D qua M).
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

// A(40;190) B(240;190) D(40;90) C(240;90): AB = 200 > AD = 100. M giữa AB, N giữa CD, K = 2M − D (nằm trên đường BC, dưới B)
const A = [40, 190], B = [240, 190], C = [240, 90], D = [40, 90]
const M = giua(A, B), N = [M[0], D[1]], K = [2 * M[0] - D[0], 2 * M[1] - D[1]]
const xong = (h, y1 = 322) => h.svg([8, 58, 282, y1 - 58], 360, [140, 190], 15 * Math.max(1, 282 / 270))

// a) AMND là hình chữ nhật — tứ giác tô đỏ, góc vuông thứ tư (tại M) đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  h.doan(M, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, N, { day: 2 })
  h.doan(A, M, { mau: DO, day: 2.4 }).doan(M, N, { mau: DO, day: 2.4 }).doan(N, D, { mau: DO, day: 2.4 }).doan(D, A, { mau: DO, day: 2.4 })
  vuong(h, A, M, D); vuong(h, D, A, N); vuong(h, N, D, M); vuong(h, M, A, N, DO)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -20 }).diem(C, 'C', { huong: 20 }).diem(D, 'D', { huong: 160 })
    .diem(M, 'M', { huong: -90 }).diem(N, 'N', { huong: 90 })
  return xong(h, 232)
}

// b) ADBK là hình bình hành — tứ giác tô đỏ, hai đường chéo AB, DK chung trung điểm M
function yB() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(D, K, { day: 2 })
  h.doan(A, D, { mau: DO, day: 2.4 }).doan(D, B, { mau: DO, day: 2.4 }).doan(B, K, { mau: DO, day: 2.4 }).doan(K, A, { mau: DO, day: 2.4 })
  gach(h, A, M, 1); gach(h, M, B, 1); gach(h, D, M, 2); gach(h, M, K, 2)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: 20 }).diem(D, 'D', { huong: 160 }).diem(K, 'K', { huong: -30 }).diem(M, 'M', { huong: 90 })
  return xong(h)
}

// c) AK = AC — AK, AC, CK (tam giác AKC) đỏ; BD đỏ nét đứt (đoạn trung gian); AK = BD = AC ký hiệu 3 gạch
function yC() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 })
  h.doan(A, K, { mau: DO, day: 2.4 }).doan(K, C, { mau: DO, day: 2.4 }).doan(A, C, { mau: DO, day: 2.4 })
  h.doan(B, D, { mau: DO, dut: true, day: 2 })
  gach(h, A, K, 3, DO); gach(h, A, C, 3, DO, 0.27); gach(h, B, D, 3, DO, 0.27)
  vuong(h, A, B, D)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: 20 }).diem(C, 'C', { huong: 20 }).diem(D, 'D', { huong: 160 }).diem(K, 'K', { huong: -30 })
  return xong(h)
}

export const HINH = { HHC017157: yA(), HHC017158: yB(), HHC017159: yC() }
