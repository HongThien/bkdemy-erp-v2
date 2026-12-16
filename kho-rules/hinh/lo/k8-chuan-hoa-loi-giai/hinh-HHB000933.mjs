// Hình riêng từng ý — HHB000933 (△ABC vuông tại A, AB < AC, đường cao AH; HD ⊥ AB, HE ⊥ AC; M trung điểm BC; HI ⊥ DE, K trên tia đối của HI, HK = DE).
// Luật như sổ tay (spec-so-tay-kien-thuc §4): hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt;
// tên điểm do scripts/anh/nhan_khong_de.mjs chọn chỗ (không đè đường). Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 11
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const gach = (h, p, q, n, mau = XANH, pos = 0.5) => {
  const m = [p[0] + (q[0] - p[0]) * pos, p[1] + (q[1] - p[1]) * pos], u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
// giao hai đường thẳng (p1p2) và (p3p4)
const giao = (p1, p2, p3, p4) => {
  const d1 = [p2[0] - p1[0], p2[1] - p1[1]], d2 = [p4[0] - p3[0], p4[1] - p3[1]]
  const t = ((p3[0] - p1[0]) * d2[1] - (p3[1] - p1[1]) * d2[0]) / (d1[0] * d2[1] - d1[1] * d2[0])
  return [p1[0] + d1[0] * t, p1[1] + d1[1] * t]
}
// chân đường vuông góc hạ từ p xuống (q1q2)
const chan = (p, q1, q2) => { const u = donVi(q1, q2), t = (p[0] - q1[0]) * u[0] + (p[1] - q1[1]) * u[1]; return [q1[0] + u[0] * t, q1[1] + u[1] * t] }

// Vuông tại A: AB đi xuống 170, AC đi sang phải 340 (AB < AC, tan C = 1/2 nên γ ≈ 26,6° < 45°). y màn hình hướng xuống.
const A = [30, 30], B = [30, 200], C = [370, 30]
const H = chan(A, B, C), D = chan(H, A, B), E = chan(H, A, C), O = giua(A, H), M = giua(B, C)
const I = chan(H, D, E), N = giao(A, M, D, E)
const dHK = Math.hypot(E[0] - D[0], E[1] - D[1]), uIH = donVi(I, H)      // HK = DE, K ở phía đối của I qua H
const K = [H[0] + uIH[0] * dHK, H[1] + uIH[1] * dHK]
const xong = (h, hh = 232) => h.svg([6, 4, 398, hh], 400, [150, 110], 15 * Math.max(1, 398 / 270))
const tamGiac = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }) }

// a) ADHE là hình chữ nhật — tứ giác tô đỏ, góc vuông thứ tư (tại H) đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, D, { mau: DO, day: 2.4 }).doan(D, H, { mau: DO, day: 2.4 }).doan(H, E, { mau: DO, day: 2.4 }).doan(E, A, { mau: DO, day: 2.4 })
  vuong(h, A, D, E); vuong(h, D, A, H); vuong(h, E, A, H); vuong(h, H, D, E, DO)
  h.diem(A, 'A', { huong: 150 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: 20 }).diem(D, 'D', { huong: 190 })
    .diem(E, 'E', { huong: 90 }).diem(H, 'H', { huong: -30 })
  return xong(h, 222)
}

// b) AMC cân tại M, AM ⊥ DE — AM, MC (AM = MC) và góc vuông tại N tô đỏ; hai đường chéo AH, DE (OA = OE) xanh
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, H).doan(D, H).doan(H, E).doan(D, E)
  h.doan(A, M, { mau: DO, day: 2.4 })
  gach(h, A, M, 1, DO); gach(h, M, C, 1, DO); gach(h, M, B, 1)
  gach(h, O, A, 2); gach(h, O, E, 2)
  vuong(h, A, D, E); vuong(h, N, A, E, DO)
  h.diem(A, 'A', { huong: 150 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: 20 }).diem(D, 'D', { huong: 190 })
    .diem(E, 'E', { huong: 80 }).diem(H, 'H', { huong: -60 }).diem(M, 'M', { huong: 40 }).diem(O, 'O', { huong: 210 }).diem(N, 'N', { huong: 60 })
  return xong(h, 222)
}

// c) AK là phân giác góc BAC — AK đỏ; HI ∥ AM (cùng ⊥ DE); ∠BAH = ∠MAC (một cung), ∠HAK = ∠KAM (hai cung đỏ); HK = HA = DE ký hiệu 3 gạch
const goc = (c, p) => Math.atan2(p[1] - c[1], p[0] - c[0])
const cung = (h, c, p, q, r, mau) => { const a = goc(c, p); let d = goc(c, q) - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; h.cung(c, r, a, a + d, { mau, day: 1.5 }) }
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(D, H).doan(H, E).doan(A, H).doan(D, E).doan(A, M)
  h.doan(H, K, { day: 2 }).doan(I, H)
  h.doan(A, K, { mau: DO, day: 2.4 })
  vuong(h, I, H, D); vuong(h, N, M, E)
  gach(h, A, H, 3, XANH, 0.27); gach(h, H, K, 3); gach(h, D, E, 3, XANH, 0.85)
  cung(h, A, B, H, 26, XANH); cung(h, A, M, C, 26, XANH)
  for (const r of [40, 46]) { cung(h, A, H, K, r, DO); cung(h, A, K, M, r, DO) }
  h.diem(A, 'A', { huong: 150 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: 20 }).diem(D, 'D', { huong: 190 })
    .diem(E, 'E', { huong: 80 }).diem(H, 'H', { huong: -20 }).diem(I, 'I', { huong: 200 }).diem(K, 'K', { huong: -30 }).diem(M, 'M', { huong: -40 })
  return xong(h, 262)
}

export const HINH = { HHC017197: yA(), HHC017198: yB(), HHC017199: yC() }
