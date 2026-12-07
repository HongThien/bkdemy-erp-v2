// Hình riêng từng ý — HHB000956 (△ABC vuông tại A, AB < AC; M trung điểm BC; ME ⊥ AC, MN ⊥ AB; D đối xứng M qua E;
// BD ∩ AC = I; J trung điểm AD; P = AB ∩ CD).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh, XANH, DO, giua, vuong, gach, giao, xong } from './hl-nhom1.mjs'

const A = [40, 210], B = [190, 210], C = [40, 20]     // AB = 150 < AC = 190
const M = giua(B, C), E = [A[0], M[1]], N = [M[0], A[1]]
const D = [2 * E[0] - M[0], 2 * E[1] - M[1]]            // E trung điểm MD
const J = giua(A, D), K = giua(A, M), I = giao(B, D, A, C), P = giao(A, B, C, D)
const nen = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, A, { day: 2 }) }
const tenCoBan = (h) => h.diem(A, 'A', { huong: -90 }).diem(B, 'B', { huong: -20 }).diem(C, 'C', { huong: 90 }).diem(M, 'M', { huong: 45 })

// a) ANME là hình chữ nhật và ME là đường trung bình — bốn cạnh đỏ; E trung điểm AC, M trung điểm BC (gạch)
function yA() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(A, N, { mau: DO, day: 2.6 }).doan(N, M, { mau: DO, day: 2.6 }).doan(M, E, { mau: DO, day: 2.6 }).doan(E, A, { mau: DO, day: 2.6 })
  gach(h, A, E, 1); gach(h, E, C, 1); gach(h, B, M, 2); gach(h, M, C, 2)
  vuong(h, A, B, C, XANH, 8); vuong(h, N, A, M, XANH, 8); vuong(h, E, A, M, XANH, 8); vuong(h, M, N, E, DO, 8)
  tenCoBan(h).diem(N, 'N', { huong: -90 }).diem(E, 'E', { huong: 180 })
  return xong(h, [A, B, C])
}

// b) AMCD là hình thoi — bốn cạnh đỏ; E trung điểm AC và MD; MD ⊥ AC
function yB() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(M, D).doan(A, D, { mau: DO, day: 2.6 }).doan(D, C, { mau: DO, day: 2.6 }).doan(A, M, { mau: DO, day: 2.6 }).doan(M, C, { mau: DO, day: 2.6 })
  gach(h, A, E, 2); gach(h, E, C, 2); gach(h, M, E, 1); gach(h, E, D, 1)
  vuong(h, E, M, C, XANH, 8)
  tenCoBan(h).diem(E, 'E', { huong: 20 }).diem(D, 'D', { huong: 180 })
  return xong(h, [A, B, C, D])
}

// c) P, I, J thẳng hàng — đường thẳng PM (đỏ) đi qua J và I; ABMD, PAMD hình bình hành; K trung điểm AM
function yC() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(M, D).doan(A, D).doan(D, C).doan(A, M).doan(B, D).doan(A, P, { dut: true, day: 1.4 }).doan(C, P, { dut: true, day: 1.4 })
  h.doan(P, M, { mau: DO, day: 2.6 })
  gach(h, A, J, 1); gach(h, J, D, 1); gach(h, A, K, 2); gach(h, K, M, 2)
  tenCoBan(h).diem(D, 'D', { huong: 150 }).diem(J, 'J', { huong: 120 }).diem(I, 'I', { huong: 0 }).diem(K, 'K', { huong: -60 }).diem(P, 'P', { huong: 200 }).diem(E, 'E', { huong: 60 })
  return xong(h, [A, B, C, D, P])
}

export const HINH = { HHC017262: yA(), HHC017263: yB(), HHC017264: yC() }
