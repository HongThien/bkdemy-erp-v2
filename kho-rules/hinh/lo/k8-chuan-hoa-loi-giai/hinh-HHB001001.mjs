// Hình riêng từng ý — HHB001001 (△ABC, trung tuyến AM; MD, ME là phân giác góc AMB, AMC; I = AM ∩ DE).
// Luật như sổ tay (spec-so-tay-kien-thuc §4): hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt;
// tên điểm do scripts/anh/nhan_khong_de.mjs chọn chỗ (không đè đường). Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const dai = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1])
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
const goc = (c, p) => Math.atan2(p[1] - c[1], p[0] - c[0])        // góc màn hình (y xuống) của tia c→p, dùng cho h.cung
const theo = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]

// B(30;200) C(330;200) M giữa BC. D, E là chân phân giác của góc AMB, AMC: AD/DB = MA/MB, AE/EC = MA/MC (tính chất đường phân giác).
// dung(A) trả về toàn bộ điểm; ý a, b, c dùng tam giác lệch, ý d (MD = ME ⇒ cân) dùng A ngay trên M.
const B = [30, 200], C = [330, 200], M = giua(B, C)
function dung(A) {
  const MA = dai(M, A), MB = dai(M, B)
  const D = theo(A, B, MA / (MA + MB)), E = theo(A, C, MA / (MA + MB))
  const I = [(D[0] + E[0]) / 2, (D[1] + E[1]) / 2]      // DE ∥ BC và DI = IE nên I là trung điểm DE (nằm trên AM)
  return { A, D, E, I }
}
const T = dung([232, 66])          // tam giác lệch cho ý a, b
const T3 = dung([222, 100])        // ý c: AM ≈ 1/3 BC (BC = 30, AM = 10)
const T4 = dung([180, 66])         // ý d: A ngay trên M, tam giác cân tại A
const xong = (h, y0 = 44) => h.svg([2, y0, 358, 234 - y0], 400, [180, 130], 15 * Math.max(1, 358 / 270))
const tamGiac = (h, { A }) => { h.doan(B, C, { day: 2 }).doan(A, B, { day: 2 }).doan(A, C, { day: 2 }) }
const nhan = (h, { A, D, E, I }) => h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(M, 'M', { huong: -90 })
  .diem(D, 'D', { huong: 160 }).diem(E, 'E', { huong: 20 }).diem(I, 'I', { huong: 80 })

// a) DE ∥ BC — DE tô đỏ; hai tia phân giác MD, ME: ∠AMD = ∠DMB (một cung), ∠AME = ∠EMC (hai cung); MB = MC một gạch
function yA() {
  const { A, D, E } = T, h = boHinh({ mau: XANH })
  tamGiac(h, T)
  h.doan(A, M).doan(M, D).doan(M, E)
  h.doan(D, E, { mau: DO, day: 2.4 })
  gach(h, B, M, 1); gach(h, M, C, 1)
  h.cung(M, 22, goc(M, B) - 2 * Math.PI, goc(M, D), { mau: DO, day: 1.4 }).cung(M, 22, goc(M, D), goc(M, A), { mau: DO, day: 1.4 })
  for (const r of [22, 28]) h.cung(M, r, goc(M, A), goc(M, E), { mau: DO, day: 1.4 }).cung(M, r, goc(M, E), goc(M, C), { mau: DO, day: 1.4 })
  nhan(h, T)
  return xong(h)
}

// b) DI = IE — DI, IE tô đỏ (hai gạch); DI ∥ BM, IE ∥ MC; MB = MC một gạch
function yB() {
  const { A, D, E, I } = T, h = boHinh({ mau: XANH })
  tamGiac(h, T)
  h.doan(A, M).doan(M, D).doan(M, E)
  h.doan(D, I, { mau: DO, day: 2.4 }).doan(I, E, { mau: DO, day: 2.4 })
  gach(h, D, I, 2, DO); gach(h, I, E, 2, DO); gach(h, B, M, 1); gach(h, M, C, 1)
  nhan(h, T)
  return xong(h)
}

// c) tính DE — DE đỏ; ghi BC = 30, AM = 10 (không ghi đáp số 12 lên hình)
function yC() {
  const { A, D, E } = T3, h = boHinh({ mau: XANH })
  tamGiac(h, T3)
  h.doan(A, M).doan(M, D).doan(M, E)
  h.doan(D, E, { mau: DO, day: 2.4 })
  gach(h, B, M, 1); gach(h, M, C, 1)
  h.ten(giua(B, C), '30 cm', { huong: -90, nghieng: false }).ten(giua(A, M), '10 cm', { huong: 0, nghieng: false })
  nhan(h, T3)
  return xong(h, 78)
}

// d) △ABC cân tại A — AM ⊥ DE (góc vuông tại I) và AM ⊥ BC (góc vuông tại M) đỏ, AB, AC đỏ; MD = ME ba gạch, DI = IE hai gạch, MB = MC một gạch
function yD() {
  const { A, D, E, I } = T4, h = boHinh({ mau: XANH })
  h.doan(B, C, { day: 2 }).doan(A, B, { mau: DO, day: 2.4 }).doan(A, C, { mau: DO, day: 2.4 })
  h.doan(A, M).doan(M, D).doan(M, E).doan(D, E)
  vuong(h, I, A, D, DO); vuong(h, M, A, C, DO)
  gach(h, M, D, 3); gach(h, M, E, 3); gach(h, D, I, 2); gach(h, I, E, 2); gach(h, B, M, 1); gach(h, M, C, 1)
  nhan(h, T4)
  return xong(h)
}

export const HINH = { HHC017415: yA(), HHC017416: yB(), HHC017417: yC(), HHC017418: yD() }
