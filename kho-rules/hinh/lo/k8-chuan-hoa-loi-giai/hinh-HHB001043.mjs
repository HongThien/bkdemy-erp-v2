// Hình riêng từng ý — HHB001043 (△ABC nhọn; BK ⊥ AC, CH ⊥ AB cắt nhau tại M; D trung điểm BC; N ∈ tia MD, DN = DM).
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

// Toạ độ toán (y hướng lên): B(0;0) C(5;0); ý a, b: A(1,6;4,2) (nhọn, lệch); ý c: A(2,5;4,2) (cân tại A). Chân đường cao và trực tâm M tính thật.
const S = 52
const pt = (x, y) => [S * x, -S * y]
const chan = (p, a, b) => { // chân đường vuông góc hạ từ p xuống đường thẳng ab
  const u = [b[0] - a[0], b[1] - a[1]], t = ((p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1])
  return [a[0] + t * u[0], a[1] + t * u[1]]
}
const giao = (p1, p2, p3, p4) => { // giao hai đường thẳng p1p2 và p3p4
  const d = (p2[0] - p1[0]) * (p4[1] - p3[1]) - (p2[1] - p1[1]) * (p4[0] - p3[0])
  const t = ((p3[0] - p1[0]) * (p4[1] - p3[1]) - (p3[1] - p1[1]) * (p4[0] - p3[0])) / d
  return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])]
}
function dung(ax, ay) {
  const B = pt(0, 0), C = pt(5, 0), A = pt(ax, ay)
  const K = chan(B, A, C), H = chan(C, A, B)
  const M = giao(B, K, C, H), D = giua(B, C), N = [2 * D[0] - M[0], 2 * D[1] - M[1]]
  return { A, B, C, K, H, M, D, N }
}
const goc = (h, { A, B, C, K, H, M }) => { da(h, [A, B, C]); h.doan(B, K, { day: 2 }).doan(C, H, { day: 2 }); vuong(h, K, A, B); vuong(h, H, A, C) }
const ten = (h, { A, B, C, K, H, M, D, N }) => {
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 210 }).diem(C, 'C', { huong: -20 }).diem(K, 'K', { huong: 40 }).diem(H, 'H', { huong: 160 }).diem(M, 'M', { huong: 100 }).diem(D, 'D', { huong: 50 }).diem(N, 'N', { huong: -90 })
}

// a) BMCN là hình bình hành — bốn cạnh tô đỏ; D trung điểm BC và MN (gạch)
function yA() {
  const P = dung(1.6, 4.2), { A, B, C, K, H, M, D, N } = P
  const h = boHinh({ mau: XANH })
  goc(h, P); h.doan(M, N, { day: 2 }).doan(B, N).doan(C, N)
  da(h, [B, M, C, N], DO, 2.4)
  gach(h, B, D, 1); gach(h, D, C, 1); gach(h, M, D, 2); gach(h, D, N, 2)
  ten(h, P)
  return xong(h, [A, B, C, N])
}

// b) BKCN là hình thang vuông — bốn cạnh tô đỏ; BK ∥ CN, góc vuông tại K
function yB() {
  const P = dung(1.6, 4.2), { A, B, C, K, H, M, D, N } = P
  const h = boHinh({ mau: XANH })
  goc(h, P); h.doan(M, N).doan(B, N).doan(C, N).doan(C, H)
  da(h, [B, K, C, N], DO, 2.4); vuong(h, K, B, C, DO)
  ten(h, P)
  return xong(h, [A, B, C, N])
}

// c) BMCN là hình thoi ⇔ △ABC cân tại A — vẽ ca cân tại A; AD ⊥ BC qua trực tâm M; BMCN tô đỏ
function yC() {
  const P = dung(2.5, 4.2), { A, B, C, K, H, M, D, N } = P
  const h = boHinh({ mau: XANH })
  goc(h, P); h.doan(A, D, { mau: DO, dut: true, day: 2 }).doan(M, N, { day: 2 }).doan(B, N).doan(C, N)
  da(h, [B, M, C, N], DO, 2.4); vuong(h, D, A, C, DO)
  gach(h, B, D, 1); gach(h, D, C, 1)
  ten(h, P)
  return xong(h, [A, B, C, N])
}

export const HINH = { HHC017550: yA(), HHC017551: yB(), HHC017552: yC() }
