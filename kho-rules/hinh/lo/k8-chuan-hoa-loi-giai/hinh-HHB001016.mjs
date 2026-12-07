// Hình riêng từng ý — HHB001016 (△ABC vuông tại A, AB > AC; M trung điểm BC; ME ⊥ AB, MF ⊥ AC; I trung điểm MF; AH ⊥ BC).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ toán (y hướng lên): A(0;0) B(2,4;0) C(0;1,6) — vuông tại A, AB > AC; H = chân đường cao từ A (tính từ AB²/BC²)
const S = 120, X0 = 50, Y0 = 200
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const bx = 2.4, cy = 1.6
const tH = (bx * bx) / (bx * bx + cy * cy)             // BH/BC
const A = pt(0, 0), B = pt(bx, 0), C = pt(0, cy)
const M = pt(bx / 2, cy / 2), E = pt(bx / 2, 0), F = pt(0, cy / 2), I = pt(bx / 4, cy / 2)
const H = pt(bx - bx * tH, cy * tH)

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
const ds = [A, B, C]
const tamGiac = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }) }
const tenCoBan = (h) => h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -20 }).diem(C, 'C', { huong: 90 })

// a) EMCF là hình bình hành — bốn cạnh đỏ; AEMF hình chữ nhật (góc vuông xanh); AF = FC, EM = FC gạch
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(M, E).doan(M, F)
  h.doan(E, M, { mau: DO, day: 2.6 }).doan(M, C, { mau: DO, day: 2.6 }).doan(C, F, { mau: DO, day: 2.6 }).doan(F, E, { mau: DO, day: 2.6 })
  gach(h, E, M, 2, DO); gach(h, F, C, 2, DO); gach(h, A, F, 2)
  vuong(h, A, B, C); vuong(h, E, A, M); vuong(h, F, A, M)
  tenCoBan(h).diem(M, 'M', { huong: 45 }).diem(E, 'E', { huong: -90 }).diem(F, 'F', { huong: 180 })
  return xong(h, ds)
}

// b) F là trung điểm AC — AF = FC đỏ gạch; MF ⊥ AC, MF ∥ AB; M trung điểm BC
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(M, F)
  h.doan(A, F, { mau: DO, day: 2.8 }).doan(F, C, { mau: DO, day: 2.8 })
  gach(h, A, F, 1, DO); gach(h, F, C, 1, DO); gach(h, B, M, 2); gach(h, M, C, 2)
  vuong(h, A, B, C); vuong(h, F, A, M)
  tenCoBan(h).diem(M, 'M', { huong: 45 }).diem(F, 'F', { huong: 180 })
  return xong(h, ds)
}

// c) E, I, C thẳng hàng — EC đỏ; I trung điểm MF và EC (đường chéo hình bình hành EMCF)
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(M, E).doan(M, F).doan(E, F, { dut: true })
  h.doan(E, C, { mau: DO, day: 2.8 })
  gach(h, M, I, 1); gach(h, I, F, 1); gach(h, E, I, 2, DO); gach(h, I, C, 2, DO)
  tenCoBan(h).diem(M, 'M', { huong: 45 }).diem(E, 'E', { huong: -90 }).diem(F, 'F', { huong: 180 }).diem(I, 'I', { huong: 100 })
  return xong(h, ds)
}

// d) EHMF là hình thang cân — hai đáy EF, HM; EM = HF (đỏ) và EH = FM (đỏ nét đứt); E, F trung điểm, AH ⊥ BC
function yD() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, H).doan(M, E).doan(M, F)
  h.doan(E, F, { mau: DO, day: 2.6 }).doan(H, M, { mau: DO, day: 2.6 })
  h.doan(E, H, { mau: DO, dut: true }).doan(H, F, { mau: DO, dut: true })
  gach(h, A, E, 1); gach(h, E, B, 1); gach(h, A, F, 2); gach(h, F, C, 2)
  gach(h, E, M, 3, DO); gach(h, H, F, 3, DO); gach(h, E, H, 4, DO); gach(h, F, M, 4, DO)
  vuong(h, H, A, B)
  tenCoBan(h).diem(M, 'M', { huong: 45 }).diem(E, 'E', { huong: -90 }).diem(F, 'F', { huong: 180 }).diem(H, 'H', { huong: 100 })
  return xong(h, ds)
}

export const HINH = { HHC017465: yA(), HHC017466: yB(), HHC017467: yC(), HHC017468: yD() }
