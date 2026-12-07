// Hình riêng từng ý — HHB001020 (△ABC vuông tại A, trung tuyến AM; D trung điểm AB; E thuộc tia đối của tia DM, DE = DM).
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

// Toạ độ toán (y hướng lên): A(0;0) B(0;3) C(4;0) (AB : AC = 6 : 8 như ý c); M, D trung điểm; E = 2D − M. Ý d vẽ ca AB = AC.
const S = 62
const pt = (x, y) => [S * x, -S * y]
function dung(b, c) { // b = AB, c = AC (đơn vị 2 cm)
  const A = pt(0, 0), B = pt(0, b), C = pt(c, 0)
  const M = giua(B, C), D = giua(A, B), E = [2 * D[0] - M[0], 2 * D[1] - M[1]]
  return { A, B, C, M, D, E }
}
const goc = (h, { A, B, C }) => { da(h, [A, B, C]) }
const ten = (h, { A, B, C, M, D, E }) => {
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: 90 }).diem(C, 'C', { huong: -20 }).diem(M, 'M', { huong: 60 }).diem(D, 'D', { huong: 200 }).diem(E, 'E', { huong: 180 })
}

// a) EM ⊥ AB — EM tô đỏ + góc vuông tại D; D trung điểm AB, EM; AM = BM
function yA() {
  const P = dung(3, 4), { A, B, C, M, D, E } = P
  const h = boHinh({ mau: XANH })
  goc(h, P); h.doan(A, M).doan(A, E).doan(E, B).doan(D, M, { day: 2 })
  h.doan(E, M, { mau: DO, day: 2.6 }); vuong(h, D, M, B, DO)
  gach(h, A, D, 1); gach(h, D, B, 1); gach(h, D, M, 2); gach(h, E, D, 2); gach(h, M, B, 3); gach(h, A, M, 3)
  ten(h, P); vuong(h, A, B, C)
  return xong(h, [A, B, C, E])
}

// b) AEMC là hình bình hành — AE, EM, MC, CA tô đỏ
function yB() {
  const P = dung(3, 4), { A, B, C, M, D, E } = P
  const h = boHinh({ mau: XANH })
  goc(h, P); h.doan(A, M).doan(E, B).doan(D, M)
  da(h, [A, E, M, C], DO, 2.4); vuong(h, D, M, B); vuong(h, A, B, C)
  ten(h, P)
  return xong(h, [A, B, C, E])
}

// c) chu vi AEBM: AB = 6, AC = 8, BC = 10, BM = 5 — bốn cạnh AEBM tô đỏ
function yC() {
  const P = dung(3, 4), { A, B, C, M, D, E } = P
  const h = boHinh({ mau: XANH })
  goc(h, P); h.doan(D, M)
  da(h, [A, E, B, M], DO, 2.4); vuong(h, A, B, C)
  ten(h, P)
  h.ten(giua(A, B), '6 cm', { nghieng: false, huong: 180 }).ten(giua(A, C), '8 cm', { nghieng: false, huong: -90 })
  h.ten(giua(M, B), '5 cm', { mau: DO, nghieng: false, huong: 90 })
  return xong(h, [A, B, C, E])
}

// d) AEBM là hình vuông (AB = AC) — vẽ ca AB = AC; AEBM tô đỏ
function yD() {
  const P = dung(3, 3), { A, B, C, M, D, E } = P
  const h = boHinh({ mau: XANH })
  goc(h, P); h.doan(A, M).doan(E, M, { day: 2 })
  da(h, [A, E, B, M], DO, 2.4); vuong(h, A, B, C); vuong(h, D, M, B)
  ten(h, P)
  return xong(h, [A, B, C, E])
}

export const HINH = { HHC017479: yA(), HHC017480: yB(), HHC017481: yC(), HHC017482: yD() }
