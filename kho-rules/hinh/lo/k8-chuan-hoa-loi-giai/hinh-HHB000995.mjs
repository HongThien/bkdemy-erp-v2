// Hình riêng từng ý — HHB000995 (△ABC: AB = 5, BC = 8; D ∈ AB có AD = 2; DE ∥ BC; CF ∥ AB; F ∈ DE; I = BF∩AC; H = BE∩AF).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ thật theo cm (AB nằm ngang): A(0;0) B(5;0) C(1;√48) → BC = 8, AC = 7; D(2;0); E = 2/5·C; F = C + (−3;0); 26 px/cm, y màn hình hướng xuống
const P = (x, y) => [20 + 26 * x, 235 - 26 * y]
const cx = 1, cy = Math.sqrt(48)
const A = P(0, 0), B = P(5, 0), C = P(cx, cy), D = P(2, 0)
const E = P(0.4 * cx, 0.4 * cy), F = P(cx - 3, cy)
const I = P(0.625 * cx, 0.625 * cy)                       // IA = 5/8 AC
const Hh = P(10 / 19 * (cx - 3), 10 / 19 * cy)            // H = BE ∩ AF, AH = 10/19 AF
const K = P(-8 / 3, 2 / 3 * cy)                              // AK = (2/3)(C − B) = (−8/3; 2/3·√48)

const gach = (h, p, q, n, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const khung = [-80, 40, 270, 215]
const xong = (h) => h.svg(khung, 380, [90, 135], 15)
const goc = (h) => h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 })

// a) DE = 16/5 — DE tô đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  goc(h)
  h.doan(D, E, { mau: DO, day: 2.8 })
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -45 }).diem(C, 'C', { huong: 60 }).diem(D, 'D', { huong: -90 }).diem(E, 'E', { huong: 180 })
  return xong(h)
}

// b) IF/IB = 3/5 — hình bình hành BDFC (BD = CF gạch đỏ), IF đỏ
function yB() {
  const h = boHinh({ mau: XANH })
  goc(h)
  h.doan(D, F, { day: 2 }).doan(C, F, { day: 2 }).doan(B, F, { day: 2 })
  h.doan(I, F, { mau: DO, day: 2.8 })
  gach(h, B, D, 1, DO); gach(h, C, F, 1, DO)
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -45 }).diem(C, 'C', { huong: 60 }).diem(D, 'D', { huong: -90 })
    .diem(F, 'F', { huong: 135 }).diem(I, 'I', { huong: 0 })
  return xong(h)
}

// c) IC² = IE·IA — IE, IC tô đỏ; DE ∥ BC dùng cho AE/AC = 2/5
function yC() {
  const h = boHinh({ mau: XANH })
  goc(h)
  h.doan(D, F, { day: 2 }).doan(C, F, { day: 2 }).doan(B, F, { day: 2 })
  h.doan(E, I, { mau: DO, day: 2.8 }).doan(I, C, { mau: DO, day: 2.8 })
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -45 }).diem(C, 'C', { huong: 60 }).diem(D, 'D', { huong: -90 })
    .diem(E, 'E', { huong: 180 }).diem(F, 'F', { huong: 135 }).diem(I, 'I', { huong: 0 })
  return xong(h)
}

// d) HA/HF = 10/9 — đường phụ AK ∥ DE (đỏ nét đứt) và đoạn EK; AF đỏ
function yD() {
  const h = boHinh({ mau: XANH })
  goc(h)
  h.doan(D, F, { day: 2 }).doan(C, F, { day: 2 }).doan(B, K, { day: 2 })
  h.doan(A, K, { mau: DO, dut: true, day: 2 })
  h.doan(A, F, { mau: DO, day: 2.6 })
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -45 }).diem(C, 'C', { huong: 60 }).diem(D, 'D', { huong: -90 })
    .diem(E, 'E', { huong: 0 }).diem(F, 'F', { huong: 135 }).diem(Hh, 'H', { huong: 180 }).diem(K, 'K', { huong: 135 })
  return xong(h)
}

export const HINH = { HHC017392: yA(), HHC017393: yB(), HHC017394: yC(), HHC017395: yD() }
