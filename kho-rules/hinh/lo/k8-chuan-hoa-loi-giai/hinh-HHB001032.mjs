// Hình riêng từng ý — HHB001032 (△MNP, trung tuyến MD; DE ∥ MP, E ∈ MN; DF ∥ MN, F ∈ MP).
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

// Toạ độ toán (y hướng lên): N(0;0) P(4;0) D(2;0). Ý a: M(0,9;2,3) tổng quát; ý b: M trên đường tròn đường kính NP (góc M = 90°); ý c: M(2;2) vuông cân.
const S = 60
const pt = (x, y) => [S * x, -S * y]
function dung(mx, my) {
  const N = pt(0, 0), P = pt(4, 0), D = pt(2, 0), M = pt(mx, my)
  const E = giua(M, N), F = giua(M, P)   // E, F trung điểm (DE ∥ MP, DF ∥ MN dựng đúng)
  return { M, N, P, D, E, F }
}
const goc = (h, { M, N, P, D }) => { da(h, [M, N, P]); h.doan(M, D) }
const ten = (h, { M, N, P, D, E, F }) => {
  h.diem(M, 'M', { huong: 90 }).diem(N, 'N', { huong: 210 }).diem(P, 'P', { huong: -20 }).diem(D, 'D', { huong: -90 }).diem(E, 'E', { huong: 160 }).diem(F, 'F', { huong: 20 })
}
const cd = Math.cos(115 * Math.PI / 180), sd = Math.sin(115 * Math.PI / 180)

// a) MEDF là hình bình hành — bốn cạnh tô đỏ
function yA() {
  const Q = dung(0.9, 2.3), { M, N, P, D, E, F } = Q
  const h = boHinh({ mau: XANH })
  goc(h, Q); da(h, [M, E, D, F], DO, 2.4)
  ten(h, Q)
  return xong(h, [M, N, P])
}

// b) MEDF hình chữ nhật khi ∠NMP = 90° — vẽ ca M thuộc đường tròn đường kính NP; E, F trung điểm
function yB() {
  const Q = dung(2 + 2 * cd, 2 * sd), { M, N, P, D, E, F } = Q
  const h = boHinh({ mau: XANH })
  goc(h, Q); da(h, [M, E, D, F], DO, 2.4); vuong(h, M, N, P)
  gach(h, M, E, 1); gach(h, E, N, 1); gach(h, M, F, 2); gach(h, F, P, 2)
  ten(h, Q)
  return xong(h, [M, N, P])
}

// c) △MNP vuông cân ở M ⇒ MEDF là hình vuông — ME = MF gạch đỏ
function yC() {
  const Q = dung(2, 2), { M, N, P, D, E, F } = Q
  const h = boHinh({ mau: XANH })
  goc(h, Q); da(h, [M, E, D, F], DO, 2.4); vuong(h, M, N, P)
  gach(h, M, E, 1, DO); gach(h, M, F, 1, DO); gach(h, E, N, 1, DO); gach(h, F, P, 1, DO)
  ten(h, Q)
  return xong(h, [M, N, P])
}

export const HINH = { HHC017519: yA(), HHC017520: yB(), HHC017521: yC() }
