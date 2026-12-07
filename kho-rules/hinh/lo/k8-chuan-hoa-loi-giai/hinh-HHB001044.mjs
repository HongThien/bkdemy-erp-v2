// Hình riêng từng ý — HHB001044 (hình bình hành ABCD; E, F trung điểm AB, CD; M = AF ∩ DE; N = BF ∩ CE).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 10
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const gach = (h, p, q, n, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const da = (h, ds, mau = XANH, day = 2) => { for (let i = 0; i < ds.length; i++) h.doan(ds[i], ds[(i + 1) % ds.length], { mau, day }) }
const xong = (h, ps) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}

// Toạ độ toán (y hướng lên): ý a, b, c: A(0;0) B(4;0) C(5,2;2,2) D(1,2;2,2); ý d: A(0;0) B(3,5;−2) C(3,5;0) D(0;2) (AC ⊥ AD).
const S = 52
const pt = (x, y) => [S * x, -S * y]
const giao = (p1, p2, p3, p4) => {
  const d = (p2[0] - p1[0]) * (p4[1] - p3[1]) - (p2[1] - p1[1]) * (p4[0] - p3[0])
  const t = ((p3[0] - p1[0]) * (p4[1] - p3[1]) - (p3[1] - p1[1]) * (p4[0] - p3[0])) / d
  return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])]
}
function dung(A, B, C, D) {
  const E = giua(A, B), F = giua(C, D)
  const M = giao(A, F, D, E), N = giao(B, F, C, E), O = giua(A, C)
  return { A, B, C, D, E, F, M, N, O }
}
const hbh = dung(pt(0, 0), pt(4, 0), pt(5.2, 2.2), pt(1.2, 2.2))
const vg = dung(pt(0, 0), pt(3.5, -2), pt(3.5, 0), pt(0, 2))
const goc = (h, { A, B, C, D }) => { da(h, [A, B, C, D]) }
const ten = (h, { A, B, C, D, E, F }) => {
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -45 }).diem(C, 'C', { huong: 30 }).diem(D, 'D', { huong: 135 }).diem(E, 'E', { huong: -90 }).diem(F, 'F', { huong: 90 })
}

// a) AECF là hình bình hành — bốn cạnh tô đỏ; AE = EB, CF = FD gạch
function yA() {
  const P = hbh, { A, B, C, D, E, F } = P
  const h = boHinh({ mau: XANH })
  goc(h, P); da(h, [A, E, C, F], DO, 2.4)
  gach(h, A, E, 1); gach(h, E, B, 1); gach(h, C, F, 1); gach(h, F, D, 1)
  ten(h, P)
  return xong(h, [A, B, C, D])
}

// b) EMFN là hình bình hành — bốn cạnh tô đỏ; AF ∥ EC, DE ∥ BF
function yB() {
  const P = hbh, { A, B, C, D, E, F, M, N } = P
  const h = boHinh({ mau: XANH })
  goc(h, P); h.doan(A, F).doan(D, E).doan(B, F).doan(C, E)
  da(h, [E, M, F, N], DO, 2.4)
  ten(h, P); h.diem(M, 'M', { huong: 150 }).diem(N, 'N', { huong: 30 })
  return xong(h, [A, B, C, D])
}

// c) AC, EF, MN đồng quy tại O — ba đoạn tô đỏ
function yC() {
  const P = hbh, { A, B, C, D, E, F, M, N, O } = P
  const h = boHinh({ mau: XANH })
  goc(h, P); h.doan(A, F).doan(D, E).doan(B, F).doan(C, E)
  h.doan(A, C, { mau: DO, day: 2.4 }).doan(E, F, { mau: DO, day: 2.4 }).doan(M, N, { mau: DO, day: 2.4 })
  ten(h, P); h.diem(M, 'M', { huong: 150 }).diem(N, 'N', { huong: 30 }).diem(O, 'O', { huong: 60 })
  return xong(h, [A, B, C, D])
}

// d) AECF là hình thoi ⇔ AC ⊥ AD — vẽ ca AC ⊥ AD; AECF tô đỏ, EF ∥ AD (đỏ nét đứt)
function yD() {
  const P = vg, { A, B, C, D, E, F } = P
  const h = boHinh({ mau: XANH })
  goc(h, P); h.doan(A, C, { day: 2 }).doan(E, F, { mau: DO, dut: true, day: 2 })
  da(h, [A, E, C, F], DO, 2.4); vuong(h, A, C, D, DO)
  gach(h, A, E, 1); gach(h, E, B, 1); gach(h, C, F, 1); gach(h, F, D, 1)
  ten(h, P)
  return xong(h, [A, B, C, D])
}

export const HINH = { HHC017553: yA(), HHC017554: yB(), HHC017555: yC(), HHC017556: yD() }
