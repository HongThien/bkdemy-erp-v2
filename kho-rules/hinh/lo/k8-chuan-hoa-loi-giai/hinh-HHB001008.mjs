// Hình riêng từng ý — HHB001008 (△ABC vuông tại A, AB < AC, đường cao AH; HM ⊥ AB, HN ⊥ AC; O trung điểm AH;
// I ∈ AC với N trung điểm AI; E đối xứng H qua N; D đối xứng H qua M).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ toán (y hướng lên): A(0;0) B(0;−1) C(2;0) (AB = 1 < AC = 2); H = chân đường cao (0,4;−0,8); M(0;−0,8); N(0,4;0); O(0,2;−0,4);
// I = 2N − A = (0,8;0); E = 2N − H = (0,4;0,8); D = 2M − H = (−0,4;−0,8)
const SC = 150, X0 = 90, Y0 = 130
const pt = (x, y) => [X0 + SC * x, Y0 - SC * y]
const A = pt(0, 0), B = pt(0, -1), C = pt(2, 0), H = pt(0.4, -0.8), M = pt(0, -0.8), N = pt(0.4, 0), O = pt(0.2, -0.4)
const I = pt(0.8, 0), E = pt(0.4, 0.8), D = pt(-0.4, -0.8)

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 9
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
const xong = (h, ps) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const nhanChung = (h, ten) => {
  const huong = { A: 135, B: 225, C: 30, H: -60, M: 225, N: 100, O: 180, I: -45, E: 60, D: 215 }
  for (const [k, p] of Object.entries({ A, B, C, H, M, N, O, I, E, D })) if (ten.includes(k)) h.diem(p, k, { huong: huong[k] })
}
const nen = (h) => { h.doan(A, B, { day: 2 }).doan(A, C, { day: 2 }).doan(B, C, { day: 2 }).doan(A, H, { day: 2 }) }

// a) AMHN là hình chữ nhật — bốn cạnh đỏ; ba góc vuông xanh (A, M, N), góc thứ tư MHN đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(H, M, { day: 2 }).doan(H, N, { day: 2 })
  h.doan(A, M, { mau: DO, day: 2.6 }).doan(M, H, { mau: DO, day: 2.6 }).doan(H, N, { mau: DO, day: 2.6 }).doan(N, A, { mau: DO, day: 2.6 })
  vuong(h, A, M, N); vuong(h, M, A, H); vuong(h, N, A, H); vuong(h, H, M, N, DO)
  nhanChung(h, 'ABCHMN')
  return xong(h, [A, B, C, H])
}

// b) M, O, N thẳng hàng — MN đỏ; O trung điểm AH (1 gạch) và MN (2 gạch)
function yB() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(H, M, { day: 2 }).doan(H, N, { day: 2 })
  h.doan(M, N, { mau: DO, day: 2.6 })
  vuong(h, A, M, N); vuong(h, M, A, H); vuong(h, N, A, H)
  gach(h, A, O, 1); gach(h, O, H, 1); gach(h, M, O, 2, DO); gach(h, O, N, 2, DO)
  nhanChung(h, 'ABCHMNO')
  return xong(h, [A, B, C, H])
}

// c) AHIE là hình thoi — AH, HI, IE, EA đỏ; N trung điểm AI (1 gạch) và HE (2 gạch); HE ⊥ AC
function yC() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(H, E, { day: 2 })
  h.doan(A, H, { mau: DO, day: 2.6 }).doan(H, I, { mau: DO, day: 2.6 }).doan(I, E, { mau: DO, day: 2.6 }).doan(E, A, { mau: DO, day: 2.6 })
  vuong(h, N, A, H)
  gach(h, A, N, 1); gach(h, N, I, 1); gach(h, H, N, 2); gach(h, N, E, 2)
  nhanChung(h, 'ABCHNIE')
  return xong(h, [A, B, C, E, H])
}

// d) D, A, E thẳng hàng — DE đỏ qua A; M trung điểm DH (1 gạch), N trung điểm HE (2 gạch); AD, AE là cạnh các tam giác bằng nhau
function yD() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(D, H, { day: 2 }).doan(H, E, { day: 2 })
  h.doan(D, E, { mau: DO, day: 2.6 })
  vuong(h, M, A, H); vuong(h, N, A, H)
  gach(h, D, M, 1); gach(h, M, H, 1); gach(h, H, N, 2); gach(h, N, E, 2)
  nhanChung(h, 'ABCHMNDE')
  return xong(h, [A, B, C, D, E])
}

export const HINH = { HHC017439: yA(), HHC017440: yB(), HHC017441: yC(), HHC017442: yD() }
