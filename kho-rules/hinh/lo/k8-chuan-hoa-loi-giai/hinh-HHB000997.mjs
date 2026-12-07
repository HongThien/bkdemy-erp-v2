// Hình riêng từng ý — HHB000997 (△ABC, AB < AC; AD phân giác; DE ∥ AB, E ∈ AC; EF ∥ BC, F ∈ AB; M trung điểm BC; I = BE∩DF; O = AM∩EF).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ thật (đơn vị 60 px): A(0;0) B(3;0) C(1,4;4) → AC ≈ 4,24 > AB = 3. D = chân phân giác (BD/DC = AB/AC); E = DE ∥ AB cắt AC; F: AF/AB = AE/AC
const ABd = 3, ACd = Math.hypot(1.4, 4)
const P = (x, y) => [20 + 60 * x, 250 - 60 * y]
const Bu = [3, 0], Cu = [1.4, 4]
const Du = [Bu[0] + ABd / (ABd + ACd) * (Cu[0] - Bu[0]), Bu[1] + ABd / (ABd + ACd) * (Cu[1] - Bu[1])]
const Eu = [Cu[0] * Du[1] / Cu[1], Du[1]]
const k = Math.hypot(...Eu) / ACd
const Fu = [ABd * k, 0]
const A = P(0, 0), B = P(...Bu), C = P(...Cu), D = P(...Du), E = P(...Eu), F = P(...Fu)
const M = giua(B, C), O = giua(E, F), I = giua(B, E)       // O, I đúng là trung điểm (đã chứng minh)

const gach = (h, p, q, n, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
// cung đánh dấu góc tại p từ tia p→q1 đến tia p→q2 (lấy cung nhỏ)
const goc = (h, p, q1, q2, r, mau = XANH) => {
  const g = (q) => Math.atan2(q[1] - p[1], q[0] - p[0])
  let t0 = g(q1), t1 = g(q2)
  if (t1 - t0 > Math.PI) t1 -= 2 * Math.PI
  if (t0 - t1 > Math.PI) t0 -= 2 * Math.PI
  h.cung(p, r, t0, t1, { mau, day: 1.5 })
}
const xong = (h) => h.svg([0, -12, 235, 280], 330, [110, 150], 15)
const tam = (h) => h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 })

// a) △ADE cân tại E — AD, DE; hai góc ở A (phân giác) xanh; ∠EDA = ∠DAB (so le trong) đỏ; EA = ED gạch đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(A, D, { day: 2 }).doan(D, E, { day: 2 })
  for (const r of [20, 25]) { goc(h, A, B, D, r); goc(h, A, D, E, r) }
  for (const r of [17, 22]) goc(h, D, E, A, r, DO)
  gach(h, A, E, 1, DO); gach(h, E, D, 1, DO)
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -45 }).diem(C, 'C', { huong: 90 }).diem(D, 'D', { huong: 0 }).diem(E, 'E', { huong: 180 })
  return xong(h)
}

// b) BF = AE — hình bình hành BDEF tô đỏ; BF = DE = AE gạch đơn
function yB() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(A, D, { day: 2 })
  h.doan(B, D, { mau: DO, day: 2.6 }).doan(D, E, { mau: DO, day: 2.6 }).doan(E, F, { mau: DO, day: 2.6 }).doan(F, B, { mau: DO, day: 2.6 })
  gach(h, A, E, 1); gach(h, E, D, 1, DO); gach(h, F, B, 1, DO)
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -45 }).diem(C, 'C', { huong: 90 }).diem(D, 'D', { huong: 0 })
    .diem(E, 'E', { huong: 180 }).diem(F, 'F', { huong: -90 })
  return xong(h)
}

// c) 1/AE = 1/AB + 1/AC — DE ∥ AB, DE = AE gạch; AE đỏ
function yC() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(A, D, { day: 2 }).doan(D, E, { day: 2 })
  h.doan(A, E, { mau: DO, day: 2.8 })
  gach(h, A, E, 1, DO); gach(h, E, D, 1)
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -45 }).diem(C, 'C', { huong: 90 }).diem(D, 'D', { huong: 0 }).diem(E, 'E', { huong: 180 })
  return xong(h)
}

// d) OI ∥ AB, OI = AB·AC/(2(AB+AC)) — OI đỏ; O, I là trung điểm (gạch đỏ); BM = CM gạch đôi
function yD() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(D, E).doan(E, F).doan(D, F).doan(B, E).doan(A, M)
  h.doan(O, I, { mau: DO, day: 2.8 })
  gach(h, B, M, 2); gach(h, M, C, 2)
  gach(h, E, O, 3, DO); gach(h, O, F, 3, DO)
  gach(h, E, I, 4, DO); gach(h, I, B, 4, DO)
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -45 }).diem(C, 'C', { huong: 90 }).diem(D, 'D', { huong: 0 }).diem(E, 'E', { huong: 180 })
    .diem(F, 'F', { huong: -90 }).diem(M, 'M', { huong: 0 }).diem(O, 'O', { huong: 257 }).diem(I, 'I', { huong: 10 })
  return xong(h)
}

export const HINH = { HHC017400: yA(), HHC017401: yB(), HHC017402: yC(), HHC017403: yD() }
