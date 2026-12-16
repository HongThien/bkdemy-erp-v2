// Hình riêng từng ý — HHB000942 (△ABC vuông tại A, AB < AC; AH ⊥ BC; HE ⊥ AB, HF ⊥ AC; I trung điểm HC; K đối xứng A qua I; O = AH ∩ EF; M = AK ∩ CO).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ toán (y hướng lên): A(0;0) B(2;0) C(0;3) vuông tại A, AB < AC. H = chân đường cao từ A (3x + 2y = 6): H(18/13; 12/13).
const S = 62, X0 = 50, Y0 = 268
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const bx = 2, cy = 3
const hx = 18 / 13, hy = 12 / 13
const A = pt(0, 0), B = pt(bx, 0), C = pt(0, cy), H = pt(hx, hy)
const E = pt(hx, 0), F = pt(0, hy)                          // E ∈ AB, F ∈ AC
const I = pt(hx / 2, (hy + cy) / 2), K = pt(hx, hy + cy)    // K = H + C − A
const O = pt(hx / 2, hy / 2)
const Mm = pt(hx / 3, (hy + cy) / 3)                         // trọng tâm △AHC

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
const tenCoBan = (h) => h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -20 }).diem(C, 'C', { huong: 135 }).diem(H, 'H', { huong: 0 })

// a) AEHF là hình chữ nhật — bốn cạnh đỏ; ba góc vuông xanh, góc vuông tại H (vừa tính) đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, H)
  h.doan(E, H, { mau: DO, day: 2.6 }).doan(H, F, { mau: DO, day: 2.6 }).doan(A, E, { mau: DO, day: 2.6 }).doan(A, F, { mau: DO, day: 2.6 })
  vuong(h, A, B, C); vuong(h, E, A, H); vuong(h, F, A, H); vuong(h, H, E, F, DO)
  tenCoBan(h).diem(E, 'E', { huong: -90 }).diem(F, 'F', { huong: 180 })
  return xong(h, [A, B, C])
}

// b) CK ∥ AH — CK, AH đỏ; HK nét đứt đỏ (cạnh AHKC); AI = IK, HI = IC gạch
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, K)
  h.doan(C, K, { mau: DO, day: 2.8 }).doan(A, H, { mau: DO, day: 2.8 }).doan(H, K, { mau: DO, dut: true })
  gach(h, A, I, 1); gach(h, I, K, 1); gach(h, H, I, 2); gach(h, I, C, 2)
  tenCoBan(h).diem(I, 'I', { huong: 0 }).diem(K, 'K', { huong: 45 })
  return xong(h, [A, B, C, K])
}

// c) CFEK là hình thang cân — bốn cạnh đỏ; E, H, K thẳng hàng, EK ∥ CF; O tâm hình chữ nhật AEHF (OE = OH gạch);
//    hai góc kề đáy EK: ∠FEK = ∠CKE (cung đỏ) cùng bằng ∠AHE (cung xanh) — △OEH cân, CK ∥ AH đồng vị
const gocM = (c, p) => Math.atan2(p[1] - c[1], p[0] - c[0])
const cungG = (h, c, p, q, r, mau) => { const a = gocM(c, p); let d = gocM(c, q) - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; h.cung(c, r, a, a + d, { mau, day: 1.5 }) }
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, H).doan(E, F, { mau: DO, day: 2.6 })
  h.doan(C, F, { mau: DO, day: 2.6 }).doan(E, K, { mau: DO, day: 2.6 }).doan(K, C, { mau: DO, day: 2.6 })
  gach(h, O, E, 2); gach(h, O, H, 2)
  cungG(h, E, F, K, 20, DO); cungG(h, K, C, E, 20, DO); cungG(h, H, A, E, 16, XANH)
  vuong(h, A, B, C)
  tenCoBan(h).diem(E, 'E', { huong: -90 }).diem(F, 'F', { huong: 180 }).diem(K, 'K', { huong: 45 }).diem(O, 'O', { huong: 135 })
  return xong(h, [A, B, C, K])
}

// d) AK = 3AM — AM đỏ đậm; O trung điểm AH (gạch), I trung điểm HC (gạch), M trọng tâm △AHC
function yD() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, H).doan(E, F).doan(A, K).doan(C, O).doan(H, C)
  h.doan(A, Mm, { mau: DO, day: 3 })
  gach(h, A, O, 1); gach(h, O, H, 1); gach(h, H, I, 2); gach(h, I, C, 2)
  tenCoBan(h).diem(E, 'E', { huong: -90 }).diem(F, 'F', { huong: 180 }).diem(I, 'I', { huong: 0 }).diem(K, 'K', { huong: 45 }).diem(O, 'O', { huong: 270 }).diem(Mm, 'M', { huong: 185 })
  return xong(h, [A, B, C, K])
}

export const HINH = { HHC017222: yA(), HHC017223: yB(), HHC017224: yC(), HHC017225: yD() }
