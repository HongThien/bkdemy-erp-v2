// Hình riêng từng ý — HHB001453 (HCN ABCD; BK ⊥ AC; M, N trung điểm AK, DC; CI ⊥ BM, CI cắt BK tại E; P trung điểm BN; Q = AC ∩ EN).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const diDen = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
const chan = (p, a, b) => { const u = donVi(a, b), t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]; return [a[0] + u[0] * t, a[1] + u[1] * t] }
const giao = (p1, p2, p3, p4) => {
  const d1 = [p2[0] - p1[0], p2[1] - p1[1]], d2 = [p4[0] - p3[0], p4[1] - p3[1]]
  const den = d1[0] * d2[1] - d1[1] * d2[0], t = ((p3[0] - p1[0]) * d2[1] - (p3[1] - p1[1]) * d2[0]) / den
  return [p1[0] + d1[0] * t, p1[1] + d1[1] * t]
}
const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 10
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const gach = (h, p, q, n, mau = XANH, pos = 0.5) => {
  const m = diDen(p, q, pos), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const song = (h, p, q, mau = XANH, pos = 0.5) => {
  const m = diDen(p, q, pos), u = donVi(p, q), v = [-u[1], u[0]]
  const dau = [m[0] + u[0] * 3.5, m[1] + u[1] * 3.5]
  h.doan(dau, [m[0] - u[0] * 3.5 + v[0] * 4.5, m[1] - u[1] * 3.5 + v[1] * 4.5], { mau, day: 1.3 })
  h.doan(dau, [m[0] - u[0] * 3.5 - v[0] * 4.5, m[1] - u[1] * 3.5 - v[1] * 4.5], { mau, day: 1.3 })
}

// Hình chữ nhật 300 × 140 (không phải hình vuông); mọi điểm còn lại dựng đúng từ đề
const A = [30, 30], B = [330, 30], C = [330, 170], D = [30, 170]
const K = chan(B, A, C), M = giua(A, K), N = giua(D, C)
const I = chan(C, B, M), E = giao(B, K, C, I)
const P = giua(B, N), Q = giao(A, C, E, N)
const xong = (h) => h.svg([10, 8, 350, 195], 340, [185, 100], 19 * 350 / 340)

const nen = (h) => {
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 })
  h.doan(A, C).doan(B, K).doan(B, M).doan(C, I)
}
const ten = (h, ds) => {
  const T = { A: [A, 135], B: [B, 45], C: [C, -45], D: [D, -135], K: [K, -60], M: [M, 120], N: [N, -90], I: [I, 110], E: [E, 20], P: [P, 90], Q: [Q, -100] }
  for (const k of ds) h.diem(T[k][0], k, { huong: T[k][1] })
}

// a) E là trực tâm △MBC, EB = EK — EB, EK đỏ (2 gạch); ME ⊥ BC (đường cao thứ ba, đỏ nét đứt) ⇒ ME ∥ AB
function yA() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(M, E, { mau: DO, dut: true, day: 1.8 })
  h.doan(B, E, { mau: DO, day: 2.6 }).doan(E, K, { mau: DO, day: 2.6 })
  gach(h, B, E, 2, DO); gach(h, E, K, 2, DO)
  gach(h, A, M, 1); gach(h, M, K, 1)
  vuong(h, K, B, C); vuong(h, I, B, C)
  song(h, A, B, XANH, 0.5); song(h, M, E, DO, 0.5)
  ten(h, 'ABCDKMIE')
  return xong(h)
}

// b) MNCE là hình bình hành — MN, NC, CE, EM đỏ; ME = NC = ½AB, ME ∥ NC ∥ AB
function yB() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(M, N, { mau: DO, day: 2.4 }).doan(N, C, { mau: DO, day: 2.4 }).doan(C, E, { mau: DO, day: 2.4 }).doan(E, M, { mau: DO, day: 2.4 })
  h.doan(E, N, { dut: true })
  gach(h, A, M, 1); gach(h, M, K, 1); gach(h, B, E, 2); gach(h, E, K, 2); gach(h, D, N, 3); gach(h, N, C, 3, DO)
  song(h, A, B, XANH, 0.5); song(h, M, E, DO, 0.5); song(h, N, C, DO, 0.8)
  ten(h, 'ABCDKMNIE')
  return xong(h)
}

// c) MN ⊥ BM — MN đỏ, góc vuông tại M đỏ; MN ∥ CE (cạnh đối hình bình hành), CE ⊥ BM tại I
function yC() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(M, N, { mau: DO, day: 2.6 }).doan(N, C).doan(C, E)
  vuong(h, M, B, N, DO); vuong(h, I, B, C)
  song(h, M, N, DO, 0.5); song(h, C, E, XANH, 0.5)
  ten(h, 'ABCDKMNIE')
  return xong(h)
}

// d) BK·BP = 4PQ·PM — PQ, PM đỏ; P trung điểm BN (PB = PM = PN, 1 gạch), Q trung điểm EN (2 gạch), BE = EK (3 gạch)
function yD() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(M, N).doan(B, N, { day: 2 }).doan(E, N).doan(P, Q, { mau: DO, day: 2.6 }).doan(P, M, { mau: DO, day: 2.6 })
  gach(h, B, P, 1); gach(h, P, N, 1); gach(h, P, M, 1, DO, 0.55)
  gach(h, E, Q, 2); gach(h, Q, N, 2)
  gach(h, B, E, 3); gach(h, E, K, 3)
  vuong(h, M, B, N)
  ten(h, 'ABCDKMNEPQ')
  return xong(h)
}

export const HINH = { HHC018721: yA(), HHC018722: yB(), HHC018723: yC(), HHC018724: yD() }
