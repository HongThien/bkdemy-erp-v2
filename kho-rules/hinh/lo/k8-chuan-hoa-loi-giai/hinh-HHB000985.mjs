// Hình riêng từng ý — HHB000985 (△ABC nhọn; D, E trung điểm AB, AC; F trung điểm BC; O trung điểm DF; K đối xứng D qua E; H = BK ∩ DC; M = AO ∩ BC; N ∈ BC, EN ∥ AM).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const giao = (p1, p2, p3, p4) => {
  const d1 = [p2[0] - p1[0], p2[1] - p1[1]], d2 = [p4[0] - p3[0], p4[1] - p3[1]]
  const t = ((p3[0] - p1[0]) * d2[1] - (p3[1] - p1[1]) * d2[0]) / (d1[0] * d2[1] - d1[1] * d2[0])
  return [p1[0] + t * d1[0], p1[1] + t * d1[1]]
}

// Toạ độ toán (y hướng lên): B(0;0) C(5;0) A(1,8; 3,4) — nhọn, lệch
const S = 58, X0 = 40, Y0 = 215
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const B = pt(0, 0), C = pt(5, 0), A = pt(1.8, 3.4)
const D = giua(A, B), E = giua(A, C), F = giua(B, C), O = giua(D, F)
const K = [2 * E[0] - D[0], 2 * E[1] - D[1]], H = giua(D, C)
const M = giao(A, O, B, C)
const N = giao(E, [E[0] + (M[0] - A[0]), E[1] + (M[1] - A[1])], B, C)
// tam giác cân tại A cho ý b
const A2 = pt(2.5, 3.4), D2 = giua(A2, B), E2 = giua(A2, C)

const gach = (h, p, q, n, mau = XANH) => {
  const mm = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [mm[0] + u[0] * t, mm[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const goc = (h, p, q, r, rad, mau = XANH) => { // cung góc tại p từ tia pq đến tia pr (góc nhỏ)
  const a1 = Math.atan2(q[1] - p[1], q[0] - p[0]); let d = Math.atan2(r[1] - p[1], r[0] - p[0]) - a1
  while (d > Math.PI) d -= 2 * Math.PI; while (d <= -Math.PI) d += 2 * Math.PI
  h.cung(p, rad, a1, a1 + d, { mau, day: 2.2 })
}
const xong = (h, ps) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const tamGiac = (h, a = A) => { h.doan(a, B, { day: 2 }).doan(B, C, { day: 2 }).doan(a, C, { day: 2 }) }
const tenABC = (h, a = A, huongA = 90) => h.diem(a, 'A', { huong: huongA }).diem(B, 'B', { huong: 210 }).diem(C, 'C', { huong: -20 })

// a) DE ∥ BC, DE = BC/2 — đường trung bình DE đỏ; AD = DB, AE = EC gạch
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(D, E, { mau: DO, day: 2.8 })
  gach(h, A, D, 1); gach(h, D, B, 1); gach(h, A, E, 2); gach(h, E, C, 2)
  tenABC(h); h.diem(D, 'D', { huong: 160 }).diem(E, 'E', { huong: 30 })
  return xong(h, [A, B, C])
}

// b) hình thang cân BDEC ⇔ ∠B = ∠C ⇔ △ABC cân tại A — hình vẽ ca cân tại A: AB = AC đỏ, cung góc B, C đỏ
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h, A2)
  h.doan(D2, E2, { day: 2 })
  h.doan(A2, B, { mau: DO, day: 2.6 }).doan(A2, C, { mau: DO, day: 2.6 })
  gach(h, A2, B, 2, DO); gach(h, A2, C, 2, DO)
  goc(h, B, C, A2, 22, DO); goc(h, C, B, A2, 22, DO)
  tenABC(h, A2); h.diem(D2, 'D', { huong: 160 }).diem(E2, 'E', { huong: 20 })
  return xong(h, [A2, B, C])
}

// c) O, B, E thẳng hàng — BDEF hình bình hành, O trung điểm hai đường chéo BE, DF; BE đỏ
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(D, E, { day: 2 }).doan(D, F).doan(E, F)
  h.doan(B, E, { mau: DO, day: 2.8 })
  gach(h, D, E, 2); gach(h, B, F, 2); gach(h, D, O, 1); gach(h, O, F, 1)
  tenABC(h); h.diem(D, 'D', { huong: 160 }).diem(E, 'E', { huong: 30 }).diem(F, 'F', { huong: -90 }).diem(O, 'O', { huong: 90, mau: DO })
  return xong(h, [A, B, C])
}

// d) BK đi qua trung điểm DC — BK, DC đỏ cắt nhau tại H; DH = HC, BH = HK gạch; CK = DB = AD gạch
function yD() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(D, K).doan(C, K, { day: 2 })
  h.doan(B, K, { mau: DO, day: 2.6 }).doan(D, C, { mau: DO, day: 2.6 })
  gach(h, D, H, 1, DO); gach(h, H, C, 1, DO); gach(h, B, H, 2, DO); gach(h, H, K, 2, DO)
  gach(h, A, D, 3); gach(h, D, B, 3); gach(h, C, K, 3); gach(h, D, E, 4); gach(h, E, K, 4)
  tenABC(h); h.diem(D, 'D', { huong: 160 }).diem(E, 'E', { huong: 100 }).diem(K, 'K', { huong: 30 }).diem(H, 'H', { huong: -70, mau: DO })
  return xong(h, [A, B, C, K])
}

// e) BC = 3·BM — BM = MN = NC đỏ; đường phụ EN ∥ AM đỏ nét đứt; O trung điểm BE; E trung điểm AC
function yE() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, M, { day: 2 }).doan(B, E, { day: 2 }).doan(E, N, { mau: DO, dut: true, day: 2 })
  h.doan(B, M, { mau: DO, day: 2.8 }).doan(M, N, { mau: DO, day: 2.8 }).doan(N, C, { mau: DO, day: 2.8 })
  gach(h, B, M, 1, DO); gach(h, M, N, 1, DO); gach(h, N, C, 1, DO)
  gach(h, A, E, 2); gach(h, E, C, 2); gach(h, B, O, 3); gach(h, O, E, 3)
  tenABC(h); h.diem(E, 'E', { huong: 30 }).diem(O, 'O', { huong: 120 }).diem(M, 'M', { huong: -90 }).diem(N, 'N', { huong: -90 })
  return xong(h, [A, B, C])
}

export const HINH = { HHC017356: yA(), HHC017357: yB(), HHC017358: yC(), HHC017359: yD(), HHC017360: yE() }
