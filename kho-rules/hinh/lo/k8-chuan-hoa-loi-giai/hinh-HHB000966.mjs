// Hình riêng từng ý — HHB000966 (hình bình hành ABCD, AD = 2AB, ∠A = 60°; E, F trung điểm BC, AD; M đối xứng A qua B).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh, XANH, DO, giua, vuong, gach, giao, xong } from './hl-nhom1.mjs'

const L = 90, A = [60, 200], D = [A[0] + 2 * L, A[1]]
const B = [A[0] + L / 2, A[1] - L * Math.sin(Math.PI / 3)], C = [B[0] + 2 * L, B[1]]
const E = giua(B, C), F = giua(A, D), M = [2 * B[0] - A[0], 2 * B[1] - A[1]]
const nen = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const ten = (h) => h.diem(A, 'A', { huong: -135 }).diem(B, 'B', { huong: 135 }).diem(C, 'C', { huong: 45 }).diem(D, 'D', { huong: -45 }).diem(E, 'E', { huong: 90 }).diem(F, 'F', { huong: -90 })

// a) AE ⊥ BF — ABEF hình thoi (bốn cạnh gạch); AE, BF đỏ, vuông góc tại giao điểm
function yA() {
  const G = giao(A, E, B, F), h = boHinh({ mau: XANH })
  nen(h)
  h.doan(B, F, { mau: DO, day: 2.6 }).doan(A, E, { mau: DO, day: 2.6 })
  gach(h, A, B, 1); gach(h, A, F, 1); gach(h, B, E, 1); gach(h, F, E, 1)
  vuong(h, G, A, B, DO, 8)
  ten(h)
  return xong(h, [A, B, C, D])
}

// b) BFDC là hình thang cân — bốn cạnh đỏ; △ABF đều (gạch); ∠FBC = ∠BCD = 60° (hai cung đỏ)
function yB() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(B, F, { mau: DO, day: 2.6 }).doan(F, D, { mau: DO, day: 2.6 }).doan(D, C, { mau: DO, day: 2.6 }).doan(C, B, { mau: DO, day: 2.6 })
  gach(h, A, B, 2); gach(h, A, F, 2); gach(h, B, F, 2)
  const r = Math.PI / 180
  h.cung(B, 22, 0.15, 60 * r - 0.1, { mau: DO, day: 1.6 })        // ∠FBC: từ BC (0°) xuống BF (60°, y xuống)
  h.cung(C, 22, 120 * r + 0.1, 180 * r - 0.1, { mau: DO, day: 1.6 }) // ∠BCD: từ CD (120°) tới CB (180°)
  ten(h)
  return xong(h, [A, B, C, D])
}

// c) BMCD là hình chữ nhật — bốn cạnh đỏ; FB = FA = FD (gạch); △ABD vuông tại B ⇒ ∠MBD = 90° (đỏ)
function yC() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(A, M).doan(B, D).doan(B, F).doan(B, M, { mau: DO, day: 2.6 }).doan(M, C, { mau: DO, day: 2.6 }).doan(C, D, { mau: DO, day: 2.6 }).doan(D, B, { mau: DO, day: 2.6 })
  gach(h, A, F, 3); gach(h, F, D, 3); gach(h, B, F, 3)
  vuong(h, B, M, D, DO, 9)
  ten(h).diem(M, 'M', { huong: 90 })
  return xong(h, [A, B, C, D, M])
}

// d) M, E, D thẳng hàng — MD đỏ; E trung điểm hai đường chéo BC, MD
function yD() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(A, M, { dut: true, day: 1.4 }).doan(B, D).doan(M, C).doan(B, M)
  h.doan(M, D, { mau: DO, day: 2.6 })
  gach(h, B, E, 1); gach(h, E, C, 1); gach(h, M, E, 2, DO); gach(h, E, D, 2, DO)
  ten(h).diem(M, 'M', { huong: 90 })
  return xong(h, [A, B, C, D, M])
}

export const HINH = { HHC017291: yA(), HHC017292: yB(), HHC017293: yC(), HHC017294: yD() }
