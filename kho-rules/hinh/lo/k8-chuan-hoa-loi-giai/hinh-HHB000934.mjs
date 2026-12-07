// Hình riêng từng ý — HHB000934 (kim tự tháp Louvre = hình chóp tứ giác đều S.ABCD; H tâm đáy; SH = 21 m; cạnh đáy 34 m).
// Đề chỉ có ảnh chụp công trình ⇒ hình mô hình hoá vẽ bằng code. Luật như sổ tay: điều cần tính/dùng tô ĐỎ; nét khuất vẽ đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

const S = [180, 28], B = [40, 250], C = [235, 250], D = [320, 185], A = [125, 185]
const H = giua(A, C)

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 10
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const xong = (h) => h.svg([12, 6, 330, 268], 340, [180, 150], 17)
const ten = (h) => h.diem(S, 'S', { huong: 90 }).diem(A, 'A', { huong: 160 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -70 }).diem(D, 'D', { huong: 0 }).diem(H, 'H', { huong: -90 })
const canh = (h) => h.doan(S, A, { dut: true }).doan(S, B, { day: 2 }).doan(S, C, { day: 2 }).doan(S, D, { day: 2 })
const day = (h, mau) => h.doan(A, B, { mau, dut: true, day: 2.4 }).doan(A, D, { mau, dut: true, day: 2.4 }).doan(B, C, { mau, day: 2.4 }).doan(C, D, { mau, day: 2.4 })

// a) V = 1/3 · S_đáy · SH — đáy ABCD tô đỏ (cạnh 34 m), chiều cao SH = 21 m
function yA() {
  const h = boHinh({ mau: XANH })
  canh(h); day(h, DO)
  h.doan(S, H, { dut: true, day: 1.8 })
  ten(h)
  h.ten(giua(B, C), '34 m', { mau: DO, huong: -90, nghieng: false }).ten([S[0], S[1] + 0.92 * (H[1] - S[1])], '21 m', { huong: 0, nghieng: false })
  return xong(h)
}

// b) sàn = mặt đáy ABCD (1156 m²) — đáy tô đỏ
function yB() {
  const h = boHinh({ mau: XANH })
  canh(h); day(h, DO)
  ten(h)
  h.ten(giua(B, C), '34 m', { mau: DO, huong: -90, nghieng: false })
  return xong(h)
}

export const HINH = { HHC017200: yA(), HHC017201: yB() }
