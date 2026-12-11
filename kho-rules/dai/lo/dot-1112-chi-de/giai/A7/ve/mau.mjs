// MẪU tệp vẽ hình giải bước 3 (đợt 11/12) — một câu một hình, đủ điểm của cả bài. Chạy: node …/giai/xuat-hinh.mjs A7 A7-HK1 mau
// Đề mẫu (A7 Câu 42): tam giác ABC (AB < AC), phân giác góc A cắt BC tại D, E trên AC sao cho AE = AB.
import { boHinh } from '../../../../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const dai = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1])
// gạch đánh dấu đoạn bằng nhau (n gạch ở giữa đoạn)
const gach = (h, p, q, n = 1, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
// ký hiệu góc vuông tại p, hai cạnh hướng về q1, q2
const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 11
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}

function cau42() {
  // Toạ độ màn hình (y hướng xuống). A trên, B trái dưới, C phải dưới; AB < AC.
  const A = [110, 40], B = [40, 200], C = [330, 200]
  const ab = dai(A, B), ac = dai(A, C)
  const D = [B[0] + (C[0] - B[0]) * ab / (ab + ac), 200]              // tính chất chân phân giác: DB/DC = AB/AC (chỉ để DỰNG hình)
  const u = donVi(A, C), E = [A[0] + u[0] * ab, A[1] + u[1] * ab]     // AE = AB
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(A, D).doan(D, E)
  gach(h, A, B, 1); gach(h, A, E, 1)                                   // AB = AE (đề cho)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(D, 'D', { huong: -90 }).diem(E, 'E', { huong: 40 })
  return h.svg([10, 10, 350, 220], 380, [170, 130], 16)               // (khung [x, y, rộng, cao], bề ngang px, tâm hình, cỡ chữ)
}

export const HINH = { 'g-mau-42': cau42() }
