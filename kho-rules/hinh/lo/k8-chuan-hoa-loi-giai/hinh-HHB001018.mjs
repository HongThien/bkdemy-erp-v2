// Hình riêng từng ý — HHB001018 (tam giác ABC vuông tại A, AB < AC, đường cao AH; D đối xứng A qua H;
// đường thẳng qua D song song AB cắt BC tại M, AC tại N; I trung điểm MC).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const chan = (p, a, b) => { const u = donVi(a, b), t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]; return [a[0] + u[0] * t, a[1] + u[1] * t] }
const giao = (p, u, q, v) => { const det = u[0] * -v[1] - u[1] * -v[0], t = ((q[0] - p[0]) * -v[1] - (q[1] - p[1]) * -v[0]) / det; return [p[0] + u[0] * t, p[1] + u[1] * t] }

// A(0;0) B(0;5) C(8;0) — đơn vị 28 px, y màn hình hướng xuống (AB đứng, AC ngang như hình đề)
const A = [100, 250], B = [100, 110], C = [324, 250]
const H = chan(A, B, C), D = [2 * H[0] - A[0], 2 * H[1] - A[1]]
const M = giao(D, donVi(A, B), B, donVi(B, C)), N = giao(D, donVi(A, B), A, donVi(A, C)), I = giua(M, C)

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
const nen = (h) => { h.doan(A, B, { day: 2 }).doan(A, C, { day: 2 }).doan(B, C, { day: 2 }); vuong(h, A, B, C) }
const TEN = (h, ds) => {
  const huong = { A: 225, B: 150, C: -30, H: 135, D: 90, M: 20, N: -90, I: 60 }
  const p = { A, B, C, H, D, M, N, I }
  for (const t of ds) h.diem(p[t], t, { huong: huong[t] })
}

// a) ABDM là hình thoi — tứ giác tô đỏ; hai đường chéo vuông góc tại H, H trung điểm mỗi đường
function yA() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(D, N).doan(A, H).doan(H, D)
  h.doan(A, B, { mau: DO, day: 2.4 }).doan(B, D, { mau: DO, day: 2.4 }).doan(D, M, { mau: DO, day: 2.4 }).doan(M, A, { mau: DO, day: 2.4 })
  vuong(h, H, M, D)
  gach(h, A, H, 1); gach(h, H, D, 1); gach(h, B, H, 2); gach(h, H, M, 2)
  TEN(h, ['A', 'B', 'C', 'H', 'D', 'M', 'N'])
  return xong(h, [A, B, C, D])
}

// b) M là trực tâm của tam giác ACD — tam giác ACD; hai đường cao DN, CH tô đỏ, cắt nhau tại M
function yB() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(A, D, { day: 2 }).doan(D, C, { day: 2 })
  h.doan(D, N, { mau: DO, day: 2.4 }).doan(C, H, { mau: DO, day: 2.4 })
  vuong(h, N, D, C, DO); vuong(h, H, M, D, DO)
  TEN(h, ['A', 'B', 'C', 'H', 'D', 'M', 'N'])
  return xong(h, [A, B, C, D])
}

// c) góc HNI = 90° — HN, NI và góc vuông tại N tô đỏ; HA = HN, IN = IC
function yC() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(A, D).doan(D, N)
  h.doan(H, N, { mau: DO, day: 2.4 }).doan(N, I, { mau: DO, day: 2.4 })
  vuong(h, N, H, I, DO); vuong(h, H, B, A)
  gach(h, A, H, 1); gach(h, H, D, 1); gach(h, H, N, 1)
  gach(h, M, I, 2); gach(h, I, C, 2); gach(h, N, I, 2)
  TEN(h, ['A', 'B', 'C', 'H', 'D', 'M', 'N', 'I'])
  return xong(h, [A, B, C, D])
}

// kiểm số: góc HNI vuông
const dot = (u, v) => u[0] * v[0] + u[1] * v[1]
if (Math.abs(dot(donVi(N, H), donVi(N, I))) > 1e-9) throw new Error('HN không vuông góc NI — dựng sai')

export const HINH = { HHC017472: yA(), HHC017473: yB(), HHC017474: yC() }
