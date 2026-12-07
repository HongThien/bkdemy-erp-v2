// Hình riêng từng ý — HHB000951 (tam giác ABC vuông tại A, AB=6, AC=8, đường cao AH; HM ⊥ AB, HN ⊥ AC;
// M trung điểm DB (D trên tia BM), M trung điểm HE (E trên tia HM)).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const chan = (p, a, b) => { const u = donVi(a, b), t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]; return [a[0] + u[0] * t, a[1] + u[1] * t] }

// A(0;0) B(0;6) C(8;0) — đơn vị 30 px, y màn hình hướng xuống (AB đứng, AC ngang như hình đề)
const A = [100, 240], B = [100, 60], C = [340, 240]
const H = chan(A, B, C), M = chan(H, A, B), N = chan(H, A, C)
const D = [2 * M[0] - B[0], 2 * M[1] - B[1]], E = [2 * M[0] - H[0], 2 * M[1] - H[1]]

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 11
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
const xong = (h, pts) => {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), le = 26
  const x0 = Math.min(...xs) - le, y0 = Math.min(...ys) - le, w = Math.max(...xs) - x0 + le, hh = Math.max(...ys) - y0 + le
  return h.svg([x0, y0, w, hh], 380, [(x0 + w / 2), (y0 + hh / 2)], 15 * Math.max(1, w / 270))
}

// a) Tính BC — cạnh BC tô đỏ, ghi số đo hai cạnh góc vuông
function yA() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(A, C, { day: 2 }).doan(B, C, { mau: DO, day: 2.4 })
  vuong(h, A, B, C)
  h.ten(giua(A, B), '6 cm', { huong: 180, nghieng: false }).ten(giua(A, C), '8 cm', { huong: -90, nghieng: false })
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: 90 }).diem(C, 'C', { huong: -30 })
  return xong(h, [A, B, C, [A[0] - 40, A[1]]])
}

// b) AMHN là hình chữ nhật, AH = MN — tứ giác tô đỏ, hai đường chéo đỏ nét đứt
function yB() {
  const h = boHinh({ mau: XANH })
  h.doan(B, M, { day: 2 }).doan(N, C, { day: 2 }).doan(B, H, { day: 2 }).doan(H, C, { day: 2 })
  h.doan(A, M, { mau: DO, day: 2.4 }).doan(M, H, { mau: DO, day: 2.4 }).doan(H, N, { mau: DO, day: 2.4 }).doan(N, A, { mau: DO, day: 2.4 })
  h.doan(A, H, { mau: DO, dut: true, day: 1.8 }).doan(M, N, { mau: DO, dut: true, day: 1.8 })
  vuong(h, A, B, C); vuong(h, M, H, A); vuong(h, N, A, H); vuong(h, H, B, A)
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: 90 }).diem(C, 'C', { huong: -30 }).diem(H, 'H', { huong: 45 })
    .diem(M, 'M', { huong: 150 }).diem(N, 'N', { huong: -90 })
  return xong(h, [A, B, C, [A[0] - 14, A[1]]])
}

// c) HBED là hình thoi, HD ⊥ AE — HD, AE và góc vuông giữa chúng tô đỏ; hình thoi xanh đậm; BE, AH (dùng cho tam giác bằng nhau) nét đứt đỏ
function yC() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(A, C, { day: 2 }).doan(B, C, { day: 2 })
  h.doan(H, M).doan(H, N)
  h.doan(H, B, { day: 2 }).doan(B, E, { day: 2 }).doan(E, D, { day: 2 }).doan(D, H, { mau: DO, day: 2.4 })
  h.doan(M, E)
  h.doan(A, E, { mau: DO, day: 2.4 })
  h.doan(A, H, { mau: DO, dut: true, day: 1.8 })
  vuong(h, A, B, C); vuong(h, M, H, B); vuong(h, H, B, A)
  // HD cắt AE tại K: góc vuông đỏ tại K
  const u = donVi(H, D), w = donVi(A, E)
  const det = u[0] * -w[1] - u[1] * -w[0], t = ((A[0] - H[0]) * -w[1] - (A[1] - H[1]) * -w[0]) / det
  const K = [H[0] + u[0] * t, H[1] + u[1] * t]
  h.doan(D, K, { mau: DO, dut: true, day: 1.8 })   // kéo dài HD tới AE
  vuong(h, K, H, E, DO)
  gach(h, B, M, 1); gach(h, M, D, 1); gach(h, E, M, 2); gach(h, M, H, 2)
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: 90 }).diem(C, 'C', { huong: -30 }).diem(H, 'H', { huong: 45 })
    .diem(M, 'M', { huong: -135 }).diem(N, 'N', { huong: -90 }).diem(D, 'D', { huong: -60 }).diem(E, 'E', { huong: 180 })
  return xong(h, [A, B, C, E])
}

export const HINH = { HHC017248: yA(), HHC017249: yB(), HHC017250: yC() }
