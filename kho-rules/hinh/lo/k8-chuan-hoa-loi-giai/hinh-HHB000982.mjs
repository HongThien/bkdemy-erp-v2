// Hình riêng từng ý — HHB000982 (hình chữ nhật ABCD, O = AC ∩ BD; M nằm giữa O và B; E trên tia đối tia MA, ME = MA;
// H, F là hình chiếu của E trên CB, DC; I = CE ∩ HF).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ toán (y hướng lên): D(0;0) C(3;0) B(3;2) A(0;2); O(1,5;1); M = O + 0,4(B−O) = (2,1;1,4); E = 2M − A = (4,2;0,8)
// H = (3;0,8) (chiếu của E trên CB), F = (4,2;0) (chiếu trên DC), I = trung điểm CE = (3,6;0,4)
const SC = 70, X0 = 30, Y0 = 170
const pt = (x, y) => [X0 + SC * x, Y0 - SC * y]
const D = pt(0, 0), C = pt(3, 0), B = pt(3, 2), A = pt(0, 2), O = pt(1.5, 1), M = pt(2.1, 1.4), E = pt(4.2, 0.8), H = pt(3, 0.8), F = pt(4.2, 0), I = pt(3.6, 0.4)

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
const goc = (h, P, Q, R, r = 18, mau = DO) => {
  const a = Math.atan2(Q[1] - P[1], Q[0] - P[0]), b = Math.atan2(R[1] - P[1], R[0] - P[0])
  let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI
  h.cung(P, r, a, a + d, { mau, day: 1.8 })
}
const xong = (h, ps) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const hcn = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const nhanChung = (h, ten) => {
  const huong = { A: 120, B: 60, C: -100, D: 215, E: 30, F: -45, H: 170, M: 80, O: 150, I: 90 }
  for (const [k, p] of Object.entries({ A, B, C, D, E, F, H, M, O, I })) if (ten.includes(k)) h.diem(p, k, { huong: huong[k] })
}
const dsAll = [D, C, B, A, E, F]

// a) OMEC là hình thang — OM, ME, EC, CO tô đỏ; O, M là trung điểm AC, AE
function yA() {
  const h = boHinh({ mau: XANH })
  hcn(h)
  h.doan(A, C, { day: 2 }).doan(B, D, { day: 2 }).doan(A, E, { day: 2 })
  h.doan(O, M, { mau: DO, day: 2.6 }).doan(M, E, { mau: DO, day: 2.6 }).doan(E, C, { mau: DO, day: 2.6 }).doan(C, O, { mau: DO, day: 2.6 })
  gach(h, A, O, 2); gach(h, O, C, 2); gach(h, A, M, 1); gach(h, M, E, 1)
  nhanChung(h, 'ABCDEOM')
  return xong(h, [D, C, B, A, E])
}

// b) HF = 2OM — CHEF có ba góc vuông; HF đỏ, HF = CE gạch đỏ
function yB() {
  const h = boHinh({ mau: XANH })
  hcn(h)
  h.doan(A, C, { day: 2 }).doan(B, D, { day: 2 }).doan(A, E, { day: 2 }).doan(C, F, { day: 2 }).doan(C, E, { day: 2 }).doan(H, E, { day: 2 }).doan(E, F, { day: 2 })
  h.doan(H, F, { mau: DO, day: 2.6 })
  vuong(h, C, B, F); vuong(h, H, C, E); vuong(h, F, C, E)
  gach(h, C, I, 2); gach(h, I, E, 2); gach(h, H, I, 2, DO); gach(h, I, F, 2, DO); gach(h, O, M, 1, DO)
  h.doan(O, M, { mau: DO, day: 2.6 })
  nhanChung(h, 'ABCDEFHOM')
  return xong(h, dsAll)
}

// c) HF ∥ AC — IC = IF; ∠IFC = ∠ICF = ∠ECF = ∠BDC = ∠ACD (cung đỏ); CE ∥ BD
function yC() {
  const h = boHinh({ mau: XANH })
  hcn(h)
  h.doan(A, C, { day: 2 }).doan(B, D, { day: 2 }).doan(A, E, { day: 2 }).doan(C, F, { day: 2 }).doan(C, E, { day: 2 }).doan(H, E, { day: 2 }).doan(E, F, { day: 2 })
  h.doan(H, F, { mau: DO, day: 2.6 })
  gach(h, C, I, 2); gach(h, I, F, 2); gach(h, D, O, 3); gach(h, O, C, 3)
  goc(h, F, H, C, 20); goc(h, C, E, F, 24); goc(h, D, B, C, 24); goc(h, C, A, D, 24)
  nhanChung(h, 'ABCDEFHOI')
  return xong(h, dsAll)
}

// d) M, H, F thẳng hàng — đường thẳng MI trùng HF (đỏ); MI ∥ AC; M, I là trung điểm AE, CE
function yD() {
  const h = boHinh({ mau: XANH })
  hcn(h)
  h.doan(A, C, { day: 2 }).doan(B, D, { day: 2 }).doan(A, E, { day: 2 }).doan(C, F, { day: 2 }).doan(C, E, { day: 2 }).doan(H, E, { day: 2 }).doan(E, F, { day: 2 })
  h.doan(M, I, { mau: DO, day: 2.6 }).doan(I, F, { mau: DO, day: 2.6 }).doan(H, I, { mau: DO, day: 2.6 })
  gach(h, A, M, 1); gach(h, M, E, 1); gach(h, C, I, 2); gach(h, I, E, 2)
  nhanChung(h, 'ABCDEFHMI')
  return xong(h, dsAll)
}

export const HINH = { HHC017344: yA(), HHC017345: yB(), HHC017346: yC(), HHC017347: yD() }
