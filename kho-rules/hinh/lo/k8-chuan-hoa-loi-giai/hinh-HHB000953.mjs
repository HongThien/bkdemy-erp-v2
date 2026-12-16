// Hình riêng từng ý — HHB000953 (△ABC vuông tại A, AB < AC, đường cao AH; H trung điểm BM; E đối xứng A qua H; N = EM ∩ AC; F trung điểm MC).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const chan = (p, a, b) => { const u = [b[0] - a[0], b[1] - a[1]], t = ((p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1]); return [a[0] + t * u[0], a[1] + t * u[1]] }

// Toạ độ toán (y hướng lên): B(0;0) C(5;0), A(1,6; ay) trên đường tròn đường kính BC ⇒ vuông tại A, AB < AC; H(1,6; 0) = chân đường cao
const S = 62, X0 = 36, Y0 = 170
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const ay = Math.sqrt(1.6 * (5 - 1.6))
const B = pt(0, 0), C = pt(5, 0), A = pt(1.6, ay), H = pt(1.6, 0)
const M = pt(3.2, 0), E = pt(1.6, -ay)            // H trung điểm BM (HM = HB = 1,6 < HC = 3,4); HE = HA
const N = chan(M, A, C), F = giua(M, C)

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
const tamGiac = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(A, E) }
const ds = [A, B, C, E]

// a) ABEM là hình thoi — bốn cạnh đỏ gạch; AE ⊥ BM tại H; H trung điểm AE, BM
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(B, E).doan(E, M).doan(A, M)
  h.doan(A, B, { mau: DO, day: 2.6 }).doan(B, E, { mau: DO, day: 2.6 }).doan(E, M, { mau: DO, day: 2.6 }).doan(M, A, { mau: DO, day: 2.6 })
  gach(h, A, B, 1, DO); gach(h, B, E, 1, DO); gach(h, E, M, 1, DO); gach(h, M, A, 1, DO)
  gach(h, A, H, 2); gach(h, H, E, 2); gach(h, B, H, 3); gach(h, H, M, 3)
  vuong(h, H, A, C)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(H, 'H', { huong: -135 })
    .diem(M, 'M', { huong: 40 }).diem(E, 'E', { huong: -90 })
  return xong(h, ds)
}

// b) M là trực tâm △AEC — CM, EM đỏ; CM ⊥ AE tại H, EM ⊥ AC tại N
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(B, E).doan(A, M).doan(E, C, { day: 2 })
  h.doan(E, N, { mau: DO, day: 2.6 }).doan(M, C, { mau: DO, day: 2.6 })
  vuong(h, H, A, C); vuong(h, N, E, A, DO)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(H, 'H', { huong: 215 })
    .diem(M, 'M', { huong: -60, mau: DO }).diem(E, 'E', { huong: -90 }).diem(N, 'N', { huong: 60 })
  return xong(h, ds)
}

// c) △HNF vuông tại N — HN, NF, HF đỏ; HN = HE, NF = FC gạch; chuỗi góc bằng nhau ∠FNC = ∠NCF = ∠BAH = ∠AEN = ∠HNE (một cung đỏ)
const gocM = (c, p) => Math.atan2(p[1] - c[1], p[0] - c[0])
const cungG = (h, c, p, q, r) => { const a = gocM(c, p); let d = gocM(c, q) - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; h.cung(c, r, a, a + d, { mau: DO, day: 1.5 }) }
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(E, N).doan(A, E).doan(H, N, { mau: DO, day: 2.4 }).doan(N, F, { mau: DO, day: 2.4 }).doan(H, F, { mau: DO, day: 2.6 })
  gach(h, H, E, 2); gach(h, H, N, 2); gach(h, F, C, 1); gach(h, N, F, 1)
  vuong(h, N, H, F, DO)
  cungG(h, N, F, C, 18); cungG(h, C, N, F, 22); cungG(h, A, B, H, 22); cungG(h, E, A, N, 24); cungG(h, N, H, E, 14)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(H, 'H', { huong: 215 })
    .diem(M, 'M', { huong: -60 }).diem(E, 'E', { huong: -90 }).diem(N, 'N', { huong: 60 }).diem(F, 'F', { huong: -60 })
  return xong(h, ds)
}

export const HINH = { HHC017254: yA(), HHC017255: yB(), HHC017256: yC() }
