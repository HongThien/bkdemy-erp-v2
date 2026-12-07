// Hình riêng từng ý — HHB001036 (△ABC vuông tại B; E, F trung điểm AC, BC; Ex ∥ BC cắt AB tại M).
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

// Toạ độ toán (y hướng lên): B(0;0) C(4;0) A(0;3). K = 2E − B, G = 2F − E. Ý d vẽ ca AB = BC.
const S = 56
const pt = (x, y) => [S * x, -S * y]
function dung(b, c) { // b = BA, c = BC
  const B = pt(0, 0), C = pt(c, 0), A = pt(0, b)
  const E = giua(A, C), F = giua(B, C), M = [0, E[1]]
  const K = [2 * E[0] - B[0], 2 * E[1] - B[1]], G = [2 * F[0] - E[0], 2 * F[1] - E[1]]
  return { A, B, C, E, F, M, K, G }
}
const goc = (h, { A, B, C }) => { da(h, [A, B, C]); vuong(h, B, A, C) }
const ten = (h, { A, B, C, E, F, M }) => {
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 225 }).diem(C, 'C', { huong: -20 }).diem(E, 'E', { huong: 60 }).diem(F, 'F', { huong: -90 }).diem(M, 'M', { huong: 180 })
}

// a) BMEF là hình chữ nhật — bốn cạnh tô đỏ; EF đường trung bình
function yA() {
  const P = dung(3, 4), { A, B, C, E, F, M } = P
  const h = boHinh({ mau: XANH })
  goc(h, P); h.doan(M, E, { day: 2 }).doan(E, F, { day: 2 })
  da(h, [B, M, E, F], DO, 2.4)
  gach(h, A, E, 1); gach(h, E, C, 1); gach(h, B, F, 2); gach(h, F, C, 2)
  ten(h, P)
  return xong(h, [A, B, C])
}

// b) BAKC là hình chữ nhật — bốn cạnh tô đỏ; E trung điểm AC, BK
function yB() {
  const P = dung(3, 4), { A, B, C, E, F, M, K } = P
  const h = boHinh({ mau: XANH })
  goc(h, P); h.doan(B, K, { day: 2 }); h.doan(M, E).doan(E, F)
  da(h, [B, A, K, C], DO, 2.4)
  gach(h, A, E, 1); gach(h, E, C, 1); gach(h, B, E, 2); gach(h, E, K, 2)
  ten(h, P); h.diem(K, 'K', { huong: 40 })
  return xong(h, [A, B, C, K])
}

// c) BGCE là hình thoi — bốn cạnh tô đỏ; EG ⊥ BC tại F, F trung điểm BC và EG
function yC() {
  const P = dung(3, 4), { A, B, C, E, F, M, G } = P
  const h = boHinh({ mau: XANH })
  goc(h, P); h.doan(M, E).doan(E, G, { day: 2 }); vuong(h, F, E, C)
  da(h, [B, G, C, E], DO, 2.4)
  gach(h, B, F, 1); gach(h, F, C, 1); gach(h, E, F, 2); gach(h, F, G, 2)
  ten(h, P); h.diem(G, 'G', { huong: -90 })
  return xong(h, [A, B, C, G])
}

// d) BGCE là hình vuông (AB = BC) — vẽ ca AB = BC; BGCE tô đỏ
function yD() {
  const P = dung(4, 4), { A, B, C, E, F, M, G } = P
  const h = boHinh({ mau: XANH })
  goc(h, P); h.doan(M, E).doan(E, G, { day: 2 }); vuong(h, F, E, C)
  da(h, [B, G, C, E], DO, 2.4)
  ten(h, P); h.diem(G, 'G', { huong: -90 })
  return xong(h, [A, B, C, G])
}

export const HINH = { HHC017530: yA(), HHC017531: yB(), HHC017532: yC(), HHC017533: yD() }
