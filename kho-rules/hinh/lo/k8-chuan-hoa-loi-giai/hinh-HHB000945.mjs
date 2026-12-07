// Hình riêng từng ý — HHB000945 (khối bê tông hình chóp tứ giác đều S.BCDE; O tâm đáy, H trung điểm DE; SH=0,5; OH=0,4; BE=0,8; SO ⊥ OH).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh/tính tô ĐỎ; nét khuất vẽ đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// phép chiếu xiên: B, E phía trước; O = tâm đáy ngay dưới S; H = trung điểm DE ⇒ OH nằm ngang
const S = [150, 26], B = [38, 205], E = [195, 205], D = [265, 143], C = [108, 143]
const O = giua(B, D), H = giua(E, D)

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 10
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const xong = (h) => h.svg([12, 4, 285, 222], 340, [150, 130], 16)
const ten = (h) => h.diem(S, 'S', { huong: 90 }).diem(C, 'C', { huong: 150 }).diem(B, 'B', { huong: 200 }).diem(E, 'E', { huong: -70 }).diem(D, 'D', { huong: 0 })

// a) SO = 0,3 — tam giác SOH vuông tại O; SO tô đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  h.doan(C, B, { dut: true }).doan(C, D, { dut: true }).doan(S, C, { dut: true })
  h.doan(S, B, { day: 2 }).doan(S, E, { day: 2 }).doan(S, D, { day: 2 }).doan(B, E, { day: 2 }).doan(E, D, { day: 2 })
  h.doan(S, H, { day: 2 }).doan(O, H, { dut: true, day: 1.8 }).doan(S, O, { mau: DO, dut: true, day: 2.6 })
  vuong(h, O, S, H)
  ten(h).diem(O, 'O', { huong: -100 }).diem(H, 'H', { huong: -40 })
  h.ten([S[0] + 0.7 * (H[0] - S[0]), S[1] + 0.7 * (H[1] - S[1])], '0,5', { huong: 0, nghieng: false }).ten(giua(O, H), '0,4', { huong: -90, nghieng: false }).ten(giua(S, O), '0,3', { mau: DO, huong: 180, nghieng: false })
  return xong(h)
}

// b) V = 1/3 · S_đáy · SO — đáy BCDE tô đỏ (cạnh 0,8), chiều cao SO
function yB() {
  const h = boHinh({ mau: XANH })
  h.doan(S, C, { dut: true }).doan(S, B, { day: 2 }).doan(S, E, { day: 2 }).doan(S, D, { day: 2 }).doan(S, O, { dut: true, day: 1.8 })
  h.doan(C, B, { mau: DO, dut: true, day: 2.4 }).doan(C, D, { mau: DO, dut: true, day: 2.4 }).doan(B, E, { mau: DO, day: 2.4 }).doan(E, D, { mau: DO, day: 2.4 })
  ten(h).diem(O, 'O', { huong: -100 })
  h.ten(giua(B, E), '0,8', { mau: DO, huong: -90, nghieng: false }).ten([S[0], S[1] + 0.92 * (O[1] - S[1])], '0,3', { huong: 0, nghieng: false })
  return xong(h)
}

export const HINH = { HHC017232: yA(), HHC017233: yB() }
