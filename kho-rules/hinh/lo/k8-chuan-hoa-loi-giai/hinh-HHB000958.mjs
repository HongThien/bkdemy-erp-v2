// Hình riêng từng ý — HHB000958 (△ABC có đường cao AI; Ax ⊥ AC, By ∥ AC cắt nhau ở M; P trung điểm AB; MP cắt AC tại Q).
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
const chan = (p, q1, q2) => { const u = donVi(q1, q2), t = (p[0] - q1[0]) * u[0] + (p[1] - q1[1]) * u[1]; return [q1[0] + u[0] * t, q1[1] + u[1] * t] }

// AC nằm ngang; AMBQ là hình chữ nhật (AQ = 108, AM = 150), C ở xa hơn Q (QC = 142; góc B nhọn nên chân đường cao I nằm trong đoạn BC). y màn hình hướng xuống.
const A = [40, 220], Q = [148, 220], C = [290, 220], M = [40, 70], B = [148, 70]
const P = giua(A, B), I = chan(A, B, C)
const xong = (h, y1 = 262) => h.svg([8, 40, 306, y1 - 40], 380, [150, 140], 15 * Math.max(1, 306 / 270))

// a) AMBQ là hình chữ nhật — tứ giác tô đỏ; PA = PB, PM = PQ; góc vuông tại A
function yA() {
  const h = boHinh({ mau: XANH })
  h.doan(A, C, { day: 2 }).doan(B, C, { day: 2 })
  h.doan(A, M, { mau: DO, day: 2.4 }).doan(M, B, { mau: DO, day: 2.4 }).doan(B, Q, { mau: DO, day: 2.4 }).doan(Q, A, { mau: DO, day: 2.4 })
  h.doan(A, B).doan(M, Q)
  gach(h, A, P, 1); gach(h, P, B, 1); gach(h, M, P, 2); gach(h, P, Q, 2)
  vuong(h, A, M, Q)
  h.diem(A, 'A', { huong: 200 }).diem(M, 'M', { huong: 150 }).diem(B, 'B', { huong: 60 }).diem(Q, 'Q', { huong: -90 })
    .diem(C, 'C', { huong: -20 }).diem(P, 'P', { huong: 0 })
  return xong(h, 250)
}

// b) PIQ cân tại P — PI, PQ (cùng bằng nửa AB) đỏ, IQ đỏ; PA = PB = PI = PQ ký hiệu 1 gạch; góc vuông tại I
function yB() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 })
  h.doan(A, I, { day: 2 }).doan(M, Q).doan(A, M).doan(M, B).doan(B, Q)
  h.doan(P, I, { mau: DO, day: 2.4 }).doan(I, Q, { mau: DO, day: 2.4 }).doan(P, Q, { mau: DO, day: 2.4 })
  gach(h, A, P, 1); gach(h, P, B, 1); gach(h, P, I, 1, DO); gach(h, P, Q, 1, DO)
  vuong(h, I, A, B)
  h.diem(A, 'A', { huong: 200 }).diem(M, 'M', { huong: 150 }).diem(B, 'B', { huong: 60 }).diem(Q, 'Q', { huong: -90 })
    .diem(C, 'C', { huong: -20 }).diem(P, 'P', { huong: 180 }).diem(I, 'I', { huong: 40 })
  return xong(h, 250)
}

export const HINH = { HHC017268: yA(), HHC017269: yB() }
