// Hình riêng từng ý — HHB001035 (△ABC vuông tại A, đường cao AH; HD ⊥ AB, HE ⊥ AC; I, K trung điểm HB, HC; O = AH ∩ DE).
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

// Vuông tại A: AB đi lên 170, AC đi sang phải 275. y màn hình hướng xuống.
const A = [30, 230], B = [30, 60], C = [305, 230]
const H = chan(A, B, C), D = [A[0], H[1]], E = [H[0], A[1]], O = giua(A, H), I = giua(H, B), K = giua(H, C)
const T = [A[0], O[1]]     // giao của đường thẳng KO với AB (đường phụ của ý c, chân đường cao hạ từ K)
const xong = (h) => h.svg([2, 36, 330, 218], 380, [150, 140], 15 * Math.max(1, 330 / 270))
const tamGiac = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }) }
const nhan = (h, ds) => {
  const huong = { A: 200, B: 90, C: -20, D: 170, E: -80, H: 40, O: 0, I: 70, K: 60, T: 170 }
  for (const [ten, p] of ds) h.diem(p, ten, { huong: huong[ten] })
}

// a) ADHE là hình chữ nhật — tứ giác tô đỏ, góc vuông thứ tư (tại H) đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, D, { mau: DO, day: 2.4 }).doan(D, H, { mau: DO, day: 2.4 }).doan(H, E, { mau: DO, day: 2.4 }).doan(E, A, { mau: DO, day: 2.4 })
  vuong(h, A, D, E); vuong(h, D, A, H); vuong(h, E, A, H); vuong(h, H, D, E, DO)
  nhan(h, [['A', A], ['B', B], ['C', C], ['D', D], ['E', E], ['H', H]])
  return xong(h)
}

// b) IDEK là hình thang vuông — tứ giác IDEK tô đỏ, hai góc vuông ∠IDE, ∠DEK đỏ; ID = IH một gạch, KE = KH ba gạch, OD = OH = OE hai gạch
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, D).doan(D, H).doan(H, E).doan(E, A).doan(A, H)
  h.doan(I, D, { mau: DO, day: 2.4 }).doan(D, E, { mau: DO, day: 2.4 }).doan(E, K, { mau: DO, day: 2.4 }).doan(K, I, { mau: DO, day: 2.4 })
  vuong(h, D, I, E, DO); vuong(h, E, D, K, DO)
  gach(h, I, D, 1); gach(h, I, H, 1); gach(h, K, E, 3); gach(h, K, H, 3)
  gach(h, O, D, 2); gach(h, O, H, 2); gach(h, O, E, 2)
  nhan(h, [['A', A], ['B', B], ['C', C], ['D', D], ['E', E], ['H', H], ['O', O], ['I', I], ['K', K]])
  return xong(h)
}

// c) O là trực tâm △ABK — hai đường cao AH, KO (đỏ), KO kéo dài tới AB (đỏ nét đứt) tại T vuông góc; OK là đường trung bình của △HAC
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, D).doan(D, H).doan(H, E).doan(E, A).doan(D, E).doan(A, K)
  h.doan(A, H, { mau: DO, day: 2.4 }).doan(K, O, { mau: DO, day: 2.4 }).doan(O, T, { mau: DO, dut: true, day: 1.6 })
  vuong(h, H, A, K, DO); vuong(h, T, A, K, DO)
  gach(h, A, O, 1, DO); gach(h, O, H, 1, DO); gach(h, H, K, 2, DO); gach(h, K, C, 2, DO)
  nhan(h, [['A', A], ['B', B], ['C', C], ['D', D], ['E', E], ['H', H], ['O', O], ['K', K]])
  return xong(h)
}

export const HINH = { HHC017527: yA(), HHC017528: yB(), HHC017529: yC() }
