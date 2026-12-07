// Hình riêng từng ý — HHB001021 (△ABC vuông tại A, trung tuyến AM; E, F hình chiếu của M trên AB, AC; H đối xứng M qua E; K đối xứng M qua F).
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

// Toạ độ toán (y hướng lên): A(0;0) AB dọc, AC ngang. Ca tổng quát AB = 3, AC = 4; ý c vẽ ca AB = AC.
const S = 56
const pt = (x, y) => [S * x, -S * y]
function dung(b, c) {
  const A = pt(0, 0), B = pt(0, b), C = pt(c, 0)
  const M = giua(B, C), E = [A[0], M[1]], F = [M[0], A[1]]
  const H = [2 * E[0] - M[0], 2 * E[1] - M[1]], K = [2 * F[0] - M[0], 2 * F[1] - M[1]]   // H, K đối xứng M qua E, F
  return { A, B, C, M, E, F, H, K }
}
const goc = (h, { A, B, C }) => { da(h, [A, B, C]); vuong(h, A, B, C) }
const ten = (h, { A, B, C, M, E, F, H, K }, ks = {}) => {
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: 90 }).diem(C, 'C', { huong: -20 }).diem(M, 'M', { huong: 50 }).diem(E, 'E', { huong: 200 }).diem(F, 'F', { huong: -90 })
  if (ks.H) h.diem(H, 'H', { huong: 150 }).diem(K, 'K', { huong: -60 })
}
const dsXong = (P) => [P.A, P.B, P.C, P.H, P.K]

// a) AEMF hình chữ nhật; AMBH, AMCK hình thoi — ba tứ giác tô đỏ
function yA() {
  const P = dung(3, 4), { A, B, C, M, E, F, H, K } = P
  const h = boHinh({ mau: XANH })
  goc(h, P); h.doan(M, E, { day: 2 }).doan(M, F, { day: 2 }).doan(E, H, { day: 2 }).doan(F, K, { day: 2 })
  da(h, [A, E, M, F], DO, 2.4); da(h, [A, M, B, H], DO, 2.4); da(h, [A, M, C, K], DO, 2.4)
  vuong(h, E, M, A); vuong(h, F, M, A)
  gach(h, M, E, 1); gach(h, E, H, 1); gach(h, M, F, 2); gach(h, F, K, 2)
  ten(h, P, { H: 1 })
  return xong(h, dsXong(P))
}

// b) A là trung điểm HK — HK đỏ; AH = AK = AM; EF đường trung bình của △MHK (đỏ nét đứt)
function yB() {
  const P = dung(3, 4), { A, B, C, M, E, F, H, K } = P
  const h = boHinh({ mau: XANH })
  goc(h, P); h.doan(M, E).doan(M, F).doan(A, M).doan(A, H).doan(M, B).doan(M, C).doan(A, K)
  h.doan(E, H).doan(F, K).doan(H, B).doan(K, C).doan(E, F, { mau: DO, dut: true, day: 2 })
  h.doan(H, K, { mau: DO, day: 2.6 })
  gach(h, M, E, 1); gach(h, E, H, 1); gach(h, M, F, 2); gach(h, F, K, 2); gach(h, H, A, 3, DO); gach(h, A, K, 3, DO)
  ten(h, P, { H: 1 })
  return xong(h, dsXong(P))
}

// c) AEMF là hình vuông (AB = AC) — vẽ ca AB = AC; E, F trung điểm AB, AC; AEMF tô đỏ
function yC() {
  const P = dung(4, 4), { A, B, C, M, E, F } = P
  const h = boHinh({ mau: XANH })
  goc(h, P); h.doan(M, E, { day: 2 }).doan(M, F, { day: 2 })
  da(h, [A, E, M, F], DO, 2.4); vuong(h, E, M, A); vuong(h, F, M, A)
  gach(h, A, E, 1); gach(h, E, B, 1); gach(h, A, F, 2); gach(h, F, C, 2)
  ten(h, P)
  return xong(h, [A, B, C])
}

export const HINH = { HHC017483: yA(), HHC017484: yB(), HHC017485: yC() }
