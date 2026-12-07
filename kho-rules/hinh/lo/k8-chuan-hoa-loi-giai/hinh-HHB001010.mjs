// Hình riêng từng ý — HHB001010 (△ABC vuông tại A, ∠B = 60°; Ax ∥ BC, D ∈ Ax, AD = DC; E trung điểm BC).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ toán (y hướng lên): B(0;0) C(2;0) A(0,5;√3/2) (AB = 1, ∠B = 60°, vuông tại A) ; D(1,5;√3/2): AD ∥ BC, DA = DC = 1 ; E(1;0)
const R3 = Math.sqrt(3) / 2
const S = 150, X0 = 40, Y0 = 140
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const B = pt(0, 0), C = pt(2, 0), A = pt(0.5, R3), D = pt(1.5, R3), E = pt(1, 0)
const RAD = Math.PI / 180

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
// dấu góc: cung tâm P bán kính r, từ góc t0 đến t1 (độ, hệ toạ độ màn hình, y xuống) + nhãn số đo
const goc = (h, P, t0, t1, r, mau, txt) => {
  h.cung(P, r, t0 * RAD, t1 * RAD, { mau, day: 2 })
  const mid = (t0 + t1) / 2 * RAD, k = r + 13
  if (txt) h.ten([P[0] + k * Math.cos(mid), P[1] + k * Math.sin(mid)], txt, { mau, nghieng: false })
}
const xong = (h, ps) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const ds = [A, B, C, D]
const hinhThang = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }).doan(A, C) }
const ten = (h) => h.diem(A, 'A', { huong: 135 }).diem(B, 'B', { huong: 225 }).diem(C, 'C', { huong: -20 }).diem(D, 'D', { huong: 60 })

// a) BAD = 120°, DAC = 30°, DCA = 30° — hai góc cần tính đỏ; AD = DC gạch; ABC = 60° xanh
function yA() {
  const h = boHinh({ mau: XANH })
  hinhThang(h)
  gach(h, A, D, 2); gach(h, D, C, 2)
  goc(h, B, -60, 0, 28, XANH, '60°')
  goc(h, A, 0, 120, 30, DO, '120°')
  goc(h, A, 0, 30, 52, XANH, '30°')
  goc(h, C, -150, -120, 40, DO, '30°')
  ten(h)
  return xong(h, ds)
}

// b) ABCD là hình thang cân — ∠ACB = 30° (đỏ), ∠DCA = 30°, ∠DCB = 60° (đỏ) = ∠ABC (đỏ)
function yB() {
  const h = boHinh({ mau: XANH })
  hinhThang(h)
  vuong(h, A, B, C)
  goc(h, B, -60, 0, 30, DO, '60°')
  goc(h, C, 180, 210, 34, DO, '30°')
  goc(h, C, 210, 240, 34, XANH, '30°')
  goc(h, C, 180, 240, 62, DO, '60°')
  ten(h)
  return xong(h, ds)
}

// c) ADEB là hình thoi — bốn cạnh đỏ gạch (AB = AD = DE = EB); AE đường trung tuyến (nét đứt)
function yC() {
  const h = boHinh({ mau: XANH })
  hinhThang(h)
  h.doan(A, E, { dut: true }).doan(D, E)
  h.doan(A, B, { mau: DO, day: 2.6 }).doan(B, E, { mau: DO, day: 2.6 }).doan(E, D, { mau: DO, day: 2.6 }).doan(D, A, { mau: DO, day: 2.6 })
  gach(h, A, B, 1, DO); gach(h, B, E, 1, DO); gach(h, E, D, 1, DO); gach(h, D, A, 1, DO); gach(h, E, C, 2)
  goc(h, B, -60, 0, 28, XANH, '60°')
  ten(h).diem(E, 'E', { huong: -90 })
  return xong(h, ds)
}

export const HINH = { HHC017446: yA(), HHC017447: yB(), HHC017448: yC() }
