// Hình riêng từng ý — HHB001037 (hình chữ nhật ABCD; E, F, G, H trung điểm AB, BC, CD, DA).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const gach = (h, p, q, n, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}

// Toạ độ toán (y hướng lên): A(0;0) B(3;0) C(3;1,8) D(0;1,8)
const S = 85, X0 = 40, Y0 = 190
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const A = pt(0, 0), B = pt(3, 0), C = pt(3, 1.8), D = pt(0, 1.8)
const E = giua(A, B), F = giua(B, C), G = giua(C, D), H = giua(D, A), O = giua(A, C)
const hcn = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const xong = (h) => h.svg([10, 25, 310, 190], 400, [165, 120], 15)
const ten = (h) => h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 30 }).diem(D, 'D', { huong: 150 })
  .diem(E, 'E', { huong: -90 }).diem(F, 'F', { huong: 0 }).diem(G, 'G', { huong: 90 }).diem(H, 'H', { huong: 180 })

// a) EFGH là hình thoi — bốn cạnh đỏ, gạch bằng nhau; AC = BD
function yA() {
  const h = boHinh({ mau: XANH })
  hcn(h); h.doan(A, C, { day: 1.8 }).doan(B, D, { day: 1.8 })
  h.doan(E, F, { mau: DO, day: 2.6 }).doan(F, G, { mau: DO, day: 2.6 }).doan(G, H, { mau: DO, day: 2.6 }).doan(H, E, { mau: DO, day: 2.6 })
  gach(h, E, F, 2, DO); gach(h, F, G, 2, DO); gach(h, G, H, 2, DO); gach(h, H, E, 2, DO)
  ten(h)
  return xong(h)
}

// b) AC, BD, EG, FH đồng quy tại O — EG, FH đỏ; AC, BD xanh
function yB() {
  const h = boHinh({ mau: XANH })
  hcn(h)
  h.doan(A, C, { day: 2 }).doan(B, D, { day: 2 })
  h.doan(E, G, { mau: DO, day: 2.6 }).doan(F, H, { mau: DO, day: 2.6 })
  gach(h, A, E, 1); gach(h, E, B, 1); gach(h, B, F, 2); gach(h, F, C, 2); gach(h, C, G, 1); gach(h, G, D, 1); gach(h, D, H, 2); gach(h, H, A, 2)
  ten(h).diem(O, 'O', { huong: 100, mau: DO })
  return xong(h)
}

export const HINH = { HHC017534: yA(), HHC017535: yB() }
