// Hình riêng từng ý — HHB000954 (công trình hình chóp tứ giác đều S.ABCD; E trung điểm CD; cạnh đáy 2 m; trung đoạn SE = 2,5 m).
// Đề có ảnh nhưng không đặt tên điểm ⇒ hình mô hình hoá vẽ bằng code. Điều cần tính tô ĐỎ; nét khuất vẽ đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

const S = [180, 28], B = [40, 250], C = [235, 250], D = [320, 185], A = [125, 185]
const E = giua(C, D)

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 9
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const xong = (h) => h.svg([12, 6, 330, 268], 340, [180, 150], 17)
const ten = (h) => h.diem(S, 'S', { huong: 90 }).diem(A, 'A', { huong: 160 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -70 }).diem(D, 'D', { huong: 0 })

// a) S_xq = 4 · (1/2 · 2 · 2,5) — một mặt bên SCD (cạnh đáy CD = 2, chiều cao SE = 2,5) tô đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { dut: true }).doan(A, D, { dut: true }).doan(S, A, { dut: true }).doan(S, B, { day: 2 }).doan(B, C, { day: 2 })
  h.doan(S, C, { mau: DO, day: 2.4 }).doan(S, D, { mau: DO, day: 2.4 }).doan(C, D, { mau: DO, day: 2.4 })
  h.doan(S, E, { day: 2 })
  vuong(h, E, S, D)
  ten(h).diem(E, 'E', { huong: -40 })
  h.ten([S[0] + 0.7 * (E[0] - S[0]), S[1] + 0.7 * (E[1] - S[1])], '2,5 m', { huong: 0, nghieng: false }).ten(giua(B, C), '2 m', { huong: -90, nghieng: false })
  return xong(h)
}

// b) bốn mặt bên (diện tích xung quanh 10 m²) — các cạnh bên tô đỏ
function yB() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { dut: true }).doan(A, D, { dut: true }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 })
  h.doan(S, A, { mau: DO, dut: true, day: 2.4 }).doan(S, B, { mau: DO, day: 2.4 }).doan(S, C, { mau: DO, day: 2.4 }).doan(S, D, { mau: DO, day: 2.4 })
  ten(h)
  return xong(h)
}

export const HINH = { HHC017257: yA(), HHC017258: yB() }
