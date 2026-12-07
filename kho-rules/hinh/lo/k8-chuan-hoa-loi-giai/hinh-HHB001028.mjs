// Hình riêng từng ý — HHB001028 (△ABC vuông tại A, AB > AC; D trung điểm BC; M, N đối xứng D qua AB, AC; E = DM ∩ AB, F = DN ∩ AC).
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

// Toạ độ toán (y hướng lên): A(0;0) B(4;0) C(0;2,4) (AB > AC); ý d vẽ ca AB = AC.
const S = 56
const pt = (x, y) => [S * x, -S * y]
function dung(b, c) {
  const A = pt(0, 0), B = pt(b, 0), C = pt(0, c)
  const D = giua(B, C), E = [D[0], 0], F = [0, D[1]]
  const M = [2 * E[0] - D[0], 2 * E[1] - D[1]], N = [2 * F[0] - D[0], 2 * F[1] - D[1]]
  // chân đường cao H từ A xuống BC
  const u = [C[0] - B[0], C[1] - B[1]], t = ((A[0] - B[0]) * u[0] + (A[1] - B[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1])
  const H = [B[0] + t * u[0], B[1] + t * u[1]]
  return { A, B, C, D, E, F, M, N, H }
}
const goc = (h, { A, B, C }) => { da(h, [A, B, C]); vuong(h, A, B, C) }
const ten = (h, { A, B, C, D, E, F }, ks = {}) => {
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -20 }).diem(C, 'C', { huong: 90 }).diem(D, 'D', { huong: 40 }).diem(E, 'E', { huong: -90 }).diem(F, 'F', { huong: 200 })
}
const dsXong = (P) => [P.A, P.B, P.C, P.M, P.N]

// a) AEDF hình chữ nhật; ADBM hình thoi — hai tứ giác tô đỏ; E trung điểm DM
function yA() {
  const P = dung(4, 2.4), { A, B, C, D, E, F, M, N } = P
  const h = boHinh({ mau: XANH })
  goc(h, P); h.doan(D, M, { day: 2 }).doan(D, N, { day: 2 }).doan(B, M).doan(A, M)
  da(h, [A, E, D, F], DO, 2.4); da(h, [A, D, B, M], DO, 2.4)
  vuong(h, E, D, A); vuong(h, F, D, A)
  gach(h, D, E, 1); gach(h, E, M, 1); gach(h, D, F, 2); gach(h, F, N, 2)
  ten(h, P); h.diem(M, 'M', { huong: -90 }).diem(N, 'N', { huong: 180 })
  return xong(h, dsXong(P))
}

// b) A là trung điểm MN — MN đỏ qua A; AM = AD = AN; EF đường trung bình của △DMN (đỏ nét đứt)
function yB() {
  const P = dung(4, 2.4), { A, B, C, D, E, F, M, N } = P
  const h = boHinh({ mau: XANH })
  goc(h, P); h.doan(D, M, { day: 2 }).doan(D, N, { day: 2 }).doan(A, D, { day: 2 })
  h.doan(E, F, { mau: DO, dut: true, day: 2 }).doan(M, N, { mau: DO, day: 2.6 })
  gach(h, M, A, 2, DO); gach(h, A, N, 2, DO); gach(h, D, E, 1); gach(h, E, M, 1); gach(h, D, F, 3); gach(h, F, N, 3)
  ten(h, P); h.diem(M, 'M', { huong: -90 }).diem(N, 'N', { huong: 180 })
  return xong(h, dsXong(P))
}

// c) EFHD là hình thang cân — bốn cạnh tô đỏ; AH ⊥ BC; E, F trung điểm AB, AC
function yC() {
  const P = dung(4, 2.4), { A, B, C, D, E, F, H } = P
  const h = boHinh({ mau: XANH })
  goc(h, P); h.doan(A, H, { day: 2 }).doan(A, D).doan(E, D).doan(F, D)
  da(h, [E, F, H, D], DO, 2.4); vuong(h, H, A, B)
  gach(h, A, E, 1); gach(h, E, B, 1); gach(h, A, F, 2); gach(h, F, C, 2)
  ten(h, P); h.diem(H, 'H', { huong: 30 })
  return xong(h, [A, B, C])
}

// d) AEDF là hình vuông (AB = AC) — vẽ ca AB = AC; AEDF tô đỏ
function yD() {
  const P = dung(4, 4), { A, B, C, D, E, F } = P
  const h = boHinh({ mau: XANH })
  goc(h, P); h.doan(E, D, { day: 2 }).doan(F, D, { day: 2 })
  da(h, [A, E, D, F], DO, 2.4); vuong(h, E, D, A); vuong(h, F, D, A)
  gach(h, A, E, 1); gach(h, E, B, 1); gach(h, A, F, 1); gach(h, F, C, 1)
  ten(h, P)
  return xong(h, [A, B, C])
}

export const HINH = { HHC017507: yA(), HHC017508: yB(), HHC017509: yC(), HHC017510: yD() }
