// Hình riêng từng ý — HHB000983 (hình vuông ABCD, O = AC ∩ BD; đường thẳng d qua O cắt AD tại E, BC tại F;
// H, P là hình chiếu của E trên OD, của F trên OC; EH cắt FP tại Q).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ toán (y hướng lên): D(0;0) C(3;0) B(3;3) A(0;3); O(1,5;1,5); E(0;2,2) trên AD; F(3;0,8) trên BC (d qua O)
// H = chiếu của E trên OD = (1,1;1,1); P = chiếu của F trên OC = (2,6;0,4); Q = EH ∩ FP = (2,2;0) (nằm trên DC)
const SC = 76, X0 = 40, Y0 = 245
const pt = (x, y) => [X0 + SC * x, Y0 - SC * y]
const D = pt(0, 0), C = pt(3, 0), B = pt(3, 3), A = pt(0, 3), O = pt(1.5, 1.5), E = pt(0, 2.2), F = pt(3, 0.8), H = pt(1.1, 1.1), P = pt(2.6, 0.4), Q = pt(2.2, 0)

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
// cung đánh dấu góc tại P giữa hai tia PQ, PR (cung ngắn)
const goc = (h, P0, Q0, R0, r = 18, mau = DO) => {
  const a = Math.atan2(Q0[1] - P0[1], Q0[0] - P0[0]), b = Math.atan2(R0[1] - P0[1], R0[0] - P0[0])
  let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI
  h.cung(P0, r, a, a + d, { mau, day: 1.8 })
}
const xong = (h, ps) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 340, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const vuongABCD = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const nhanChung = (h, ten) => {
  const huong = { A: 120, B: 60, C: -45, D: 215, E: 180, F: 0, H: 200, O: 90, P: -20, Q: -90 }
  for (const [k, p] of Object.entries({ A, B, C, D, E, F, H, O, P, Q })) if (ten.includes(k)) h.diem(p, k, { huong: huong[k] })
}
const dsAll = [D, C, B, A]

// a) DE = BF — △ODE = △OBF (g.c.g): OD = OB, ∠ODE = ∠OBF = 45°, ∠DOE = ∠BOF; DE, BF đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  vuongABCD(h)
  h.doan(A, C, { day: 2 }).doan(B, D, { day: 2 }).doan(E, F, { day: 2 })
  h.doan(D, E, { mau: DO, day: 2.6 }).doan(B, F, { mau: DO, day: 2.6 })
  gach(h, D, O, 2); gach(h, O, B, 2)
  goc(h, D, O, E, 24); goc(h, B, O, F, 24); goc(h, O, D, E, 16); goc(h, O, B, F, 16)
  nhanChung(h, 'ABCDEFO')
  return xong(h, dsAll)
}

// b) HP = OQ — OHQP có ba góc vuông là hình chữ nhật; HP, OQ đỏ, hai đường chéo gạch đỏ
function yB() {
  const h = boHinh({ mau: XANH })
  vuongABCD(h)
  h.doan(A, C, { day: 2 }).doan(B, D, { day: 2 }).doan(E, F, { day: 2 }).doan(E, Q, { day: 2 }).doan(F, Q, { day: 2 })
  h.doan(H, P, { mau: DO, day: 2.6 }).doan(O, Q, { mau: DO, day: 2.6 })
  vuong(h, O, D, C); vuong(h, H, O, E); vuong(h, P, O, F)
  const Z = giua(H, P) // tâm hình chữ nhật OHQP: gạch đặt ở các nửa đường chéo để khỏi chồng nhau
  gach(h, H, Z, 2, DO); gach(h, Z, P, 2, DO); gach(h, O, Z, 2, DO); gach(h, Z, Q, 2, DO)
  nhanChung(h, 'ABCDEFHOPQ')
  return xong(h, dsAll)
}

// c) HP = ½EF — ∠EQF = 90°, OQ trung tuyến ứng với cạnh huyền EF: OE = OF = OQ; HP = OQ
function yC() {
  const h = boHinh({ mau: XANH })
  vuongABCD(h)
  h.doan(A, C, { day: 2 }).doan(B, D, { day: 2 }).doan(E, F, { day: 2 }).doan(E, Q, { day: 2 }).doan(F, Q, { day: 2 })
  h.doan(H, P, { mau: DO, day: 2.6 })
  vuong(h, Q, E, F)
  gach(h, O, E, 2); gach(h, O, F, 2); gach(h, O, Q, 2); gach(h, H, P, 2, DO)
  h.doan(O, Q, { mau: DO, dut: true, day: 1.8 })
  nhanChung(h, 'ABCDEFHOPQ')
  return xong(h, dsAll)
}

// d) D, Q, C thẳng hàng — DQ, QC đỏ; H trung điểm EQ, HE = HD = HQ; ∠HDQ = ∠HDC = 45°
function yD() {
  const h = boHinh({ mau: XANH })
  vuongABCD(h)
  h.doan(A, C, { day: 2 }).doan(B, D, { day: 2 }).doan(E, F, { day: 2 }).doan(E, Q, { day: 2 }).doan(F, Q, { day: 2 })
  h.doan(D, Q, { mau: DO, day: 2.8 }).doan(Q, C, { mau: DO, day: 2.8 })
  vuong(h, H, O, E)
  gach(h, E, H, 2); gach(h, H, Q, 2); gach(h, H, D, 2)
  goc(h, D, O, Q, 26)
  nhanChung(h, 'ABCDEFHOPQ')
  return xong(h, dsAll)
}

export const HINH = { HHC017348: yA(), HHC017349: yB(), HHC017350: yC(), HHC017351: yD() }
