// Hình riêng từng ý — HHB000963 (△ABC vuông tại A, đường cao AH; D, E đối xứng với H qua AB, AC).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const chan = (p, a, b) => { const u = [b[0] - a[0], b[1] - a[1]], t = ((p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1]); return [a[0] + t * u[0], a[1] + t * u[1]] }
const dx = (p, a, b) => { const f = chan(p, a, b); return [2 * f[0] - p[0], 2 * f[1] - p[1]] }

// Toạ độ toán (y hướng lên): B(0;0) C(5;0), A(1,6; ay) trên đường tròn đường kính BC ⇒ vuông tại A; H(1,6; 0)
const S = 58, X0 = 40, Y0 = 150
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const ay = Math.sqrt(1.6 * (5 - 1.6))
const B = pt(0, 0), C = pt(5, 0), A = pt(1.6, ay), H = pt(1.6, 0)
const D = dx(H, A, B), E = dx(H, A, C)

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 9
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const gach = (h, p, q, n, mau = XANH) => {
  const mm = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [mm[0] + u[0] * t, mm[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const xong = (h, ps) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const tamGiac = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(A, H) }
const ds = [A, B, C, D, E]
const tenCoBan = (h) => h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(H, 'H', { huong: -90 })
  .diem(D, 'D', { huong: 160 }).diem(E, 'E', { huong: 40 })

// a) D, A, E thẳng hàng, A trung điểm DE — DE đỏ; AD = AH = AE gạch; ∠ADB, ∠AEC, ∠AHB vuông
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(D, H).doan(E, H).doan(D, B).doan(E, C)
  h.doan(D, A, { mau: DO, day: 2.8 }).doan(A, E, { mau: DO, day: 2.8 })
  gach(h, D, A, 2, DO); gach(h, A, E, 2, DO); gach(h, A, H, 2)
  vuong(h, D, A, B); vuong(h, E, A, C); vuong(h, H, A, C)
  tenCoBan(h)
  return xong(h, ds)
}

// b) △DHE vuông tại H — ba cạnh DH, HE, DE đỏ; góc vuông tại H đỏ; HA = AD = AE gạch
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(D, H, { mau: DO, day: 2.6 }).doan(H, E, { mau: DO, day: 2.6 }).doan(D, E, { mau: DO, day: 2.6 })
  gach(h, D, A, 2); gach(h, A, E, 2); gach(h, A, H, 2)
  vuong(h, H, D, E, DO)
  tenCoBan(h)
  return xong(h, ds)
}

// c) BDEC là hình thang vuông — bốn cạnh đỏ; BD ⊥ DE, CE ⊥ DE
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(D, H).doan(E, H)
  h.doan(B, D, { mau: DO, day: 2.6 }).doan(D, E, { mau: DO, day: 2.6 }).doan(E, C, { mau: DO, day: 2.6 }).doan(C, B, { mau: DO, day: 2.6 })
  vuong(h, D, E, B, DO); vuong(h, E, D, C, DO)
  tenCoBan(h)
  return xong(h, ds)
}

// d) BC = BD + CE — BC đỏ; BD = BH (1 gạch), CE = CH (2 gạch)
function yD() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(D, H).doan(E, H).doan(B, D, { mau: DO, day: 2.2 }).doan(C, E, { mau: DO, day: 2.2 }).doan(D, E)
  h.doan(B, H, { mau: DO, day: 2.8 }).doan(H, C, { mau: DO, day: 2.8 })
  gach(h, B, D, 1, DO); gach(h, B, H, 1, DO); gach(h, C, E, 2, DO); gach(h, H, C, 2, DO)
  tenCoBan(h)
  return xong(h, ds)
}

export const HINH = { HHC017281: yA(), HHC017282: yB(), HHC017283: yC(), HHC017284: yD() }
