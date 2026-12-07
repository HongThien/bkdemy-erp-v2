// Hình riêng từng ý — HHB000924 (khối bê tông hình chóp tứ giác đều S.ABCD; H tâm đáy, E trung điểm CD; SE=0,5; HE=0,4; BC=0,8; SH ⊥ HE).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh/tính tô ĐỎ; nét khuất vẽ đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// phép chiếu xiên: đáy ABCD là hình bình hành (B, C phía trước), H = tâm đáy ngay dưới S, E = trung điểm CD ⇒ HE nằm ngang
const S = [180, 28], B = [40, 250], C = [235, 250], D = [320, 185], A = [125, 185]
const H = giua(A, C), E = giua(C, D)

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 10
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const xong = (h) => h.svg([12, 6, 330, 268], 340, [180, 150], 17)
const ten = (h) => h.diem(S, 'S', { huong: 90 }).diem(A, 'A', { huong: 160 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -70 }).diem(D, 'D', { huong: 0 })

// a) SH = 0,3 — tam giác SHE vuông tại H; SH tô đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { dut: true }).doan(A, D, { dut: true }).doan(S, A, { dut: true })
  h.doan(S, B, { day: 2 }).doan(S, C, { day: 2 }).doan(S, D, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 })
  h.doan(S, E, { day: 2 }).doan(H, E, { dut: true, day: 1.8 }).doan(S, H, { mau: DO, dut: true, day: 2.6 })
  vuong(h, H, S, E)
  ten(h).diem(H, 'H', { huong: -90 }).diem(E, 'E', { huong: -30 })
  h.ten([S[0] + 0.7 * (E[0] - S[0]), S[1] + 0.7 * (E[1] - S[1])], '0,5', { huong: 0, nghieng: false }).ten(giua(H, E), '0,4', { huong: -90, nghieng: false }).ten(giua(S, H), '0,3', { mau: DO, huong: 180, nghieng: false })
  return xong(h)
}

// b) V = 1/3 · S_đáy · SH — đáy ABCD tô đỏ (cạnh 0,8), chiều cao SH
function yB() {
  const h = boHinh({ mau: XANH })
  h.doan(S, A, { dut: true }).doan(S, B, { day: 2 }).doan(S, C, { day: 2 }).doan(S, D, { day: 2 }).doan(S, H, { dut: true, day: 1.8 })
  h.doan(A, B, { mau: DO, dut: true, day: 2.4 }).doan(A, D, { mau: DO, dut: true, day: 2.4 }).doan(B, C, { mau: DO, day: 2.4 }).doan(C, D, { mau: DO, day: 2.4 })
  ten(h).diem(H, 'H', { huong: -90 })
  h.ten(giua(B, C), '0,8', { mau: DO, huong: -90, nghieng: false }).ten([S[0], S[1] + 0.92 * (H[1] - S[1])], '0,3', { huong: 0, nghieng: false })
  return xong(h)
}

export const HINH = { HHC017169: yA(), HHC017170: yB() }
