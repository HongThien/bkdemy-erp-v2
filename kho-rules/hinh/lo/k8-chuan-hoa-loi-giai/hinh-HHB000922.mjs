// Hình riêng từng ý — HHB000922 (△ABC vuông tại A, AB < AC; M trung điểm BC; ME ⊥ AC, MF ⊥ AB; H ∈ tia EM, MH = ME; I = AM ∩ BE).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ toán (y hướng lên): A(0;0) B(2;0) C(0;3) — vuông tại A, AB < AC. M = trung điểm BC; ME ⊥ AC ⇒ E(0;1,5); MF ⊥ AB ⇒ F(1;0); H đối xứng E qua M ⇒ H(2;1,5); I = trọng tâm
const S = 85, X0 = 50, Y0 = 268
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const bx = 2, cy = 3
const A = pt(0, 0), B = pt(bx, 0), C = pt(0, cy)
const M = pt(bx / 2, cy / 2), E = pt(0, cy / 2), F = pt(bx / 2, 0), H = pt(bx, cy / 2), I = pt(bx / 3, cy / 3)

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 10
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
const tamGiac = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }) }
const tenCoBan = (h) => h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -20 }).diem(C, 'C', { huong: 90 })

// a) AFME là hình chữ nhật — bốn cạnh đỏ; ba góc vuông xanh (A, F, E), góc vuông tại M (vừa tính) đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(F, M, { mau: DO, day: 2.6 }).doan(M, E, { mau: DO, day: 2.6 }).doan(A, F, { mau: DO, day: 2.6 }).doan(A, E, { mau: DO, day: 2.6 })
  vuong(h, A, B, C); vuong(h, F, A, M); vuong(h, E, A, M); vuong(h, M, F, E, DO)
  gach(h, B, M, 2); gach(h, M, C, 2)
  tenCoBan(h).diem(M, 'M', { huong: 45 }).diem(E, 'E', { huong: 180 }).diem(F, 'F', { huong: -90 })
  return xong(h, [A, B, C])
}

// b) HC ∥ BE — HC, BE đỏ; BH đỏ nét đứt (cạnh BHCE); ME = MH, MB = MC gạch
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(E, H)
  h.doan(B, H, { mau: DO, dut: true }).doan(H, C, { mau: DO, day: 2.8 }).doan(B, E, { mau: DO, day: 2.8 })
  gach(h, E, M, 2); gach(h, M, H, 2); gach(h, B, M, 1); gach(h, M, C, 1)
  vuong(h, E, A, M)
  tenCoBan(h).diem(M, 'M', { huong: 45 }).diem(E, 'E', { huong: 180 }).diem(H, 'H', { huong: 0 })
  return xong(h, [A, B, C, H])
}

// c) EF = 3MI — EF, MI đỏ; E trung điểm AC (gạch), I trọng tâm; AFME hình chữ nhật
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(F, M).doan(M, E).doan(A, M).doan(B, E)
  h.doan(E, F, { mau: DO, day: 2.8 }).doan(M, I, { mau: DO, day: 2.8 })
  gach(h, A, E, 2); gach(h, E, C, 2); gach(h, B, M, 1); gach(h, M, C, 1)
  vuong(h, A, B, C)
  tenCoBan(h).diem(M, 'M', { huong: 45 }).diem(E, 'E', { huong: 180 }).diem(F, 'F', { huong: -90 }).diem(I, 'I', { huong: -35 })
  return xong(h, [A, B, C])
}

export const HINH = { HHC017163: yA(), HHC017164: yB(), HHC017165: yC() }
