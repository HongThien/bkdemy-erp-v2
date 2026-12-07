// Hình riêng từng ý — HHB000921 (hình chữ nhật ABCD, O giao hai đường chéo, OM ⊥ AB, ON ⊥ AD).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh, XANH, DO, giua, vuong, gach, xong } from './hl-nhom1.mjs'

const A = [40, 40], B = [260, 40], C = [260, 180], D = [40, 180]
const O = giua(A, C), M = [O[0], A[1]], N = [A[0], O[1]]
const nenHcn = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const tenHcn = (h) => h.diem(A, 'A', { huong: 135 }).diem(B, 'B', { huong: 45 }).diem(C, 'C', { huong: -45 }).diem(D, 'D', { huong: -135 })

// 1) OMAN là hình chữ nhật — bốn cạnh đỏ; ba góc vuông giả thiết xanh, góc O vừa tính đỏ
function y1() {
  const h = boHinh({ mau: XANH })
  nenHcn(h)
  h.doan(A, C).doan(B, D)
  h.doan(O, M, { mau: DO, day: 2.6 }).doan(M, A, { mau: DO, day: 2.6 }).doan(A, N, { mau: DO, day: 2.6 }).doan(N, O, { mau: DO, day: 2.6 })
  vuong(h, M, O, A); vuong(h, N, O, A); vuong(h, A, M, N); vuong(h, O, M, N, DO)
  tenHcn(h).diem(O, 'O', { huong: -30 }).diem(M, 'M', { huong: 90 }).diem(N, 'N', { huong: 180 })
  return xong(h, [A, B, C, D])
}

// 2) NI — hai đường chéo OA, MN của hình chữ nhật OMAN cắt nhau tại I (trung điểm MN); NI đỏ
function y2() {
  const I = giua(M, N)
  const h = boHinh({ mau: XANH })
  nenHcn(h)
  h.doan(A, C).doan(B, D)
  h.doan(O, M).doan(O, N).doan(O, I)
  h.doan(N, I, { mau: DO, day: 2.8 }).doan(I, M, { day: 2 })
  gach(h, N, I, 1, DO); gach(h, I, M, 1)
  vuong(h, M, O, A); vuong(h, N, O, A)
  tenHcn(h).diem(O, 'O', { huong: -30 }).diem(M, 'M', { huong: 90 }).diem(N, 'N', { huong: 180 }).diem(I, 'I', { huong: 100 })
  return xong(h, [A, B, C, D])
}

// 3) MN ∥ BD, BE, MD, ON đồng quy tại K — MN, BD đỏ; BE, MD, ON đỏ; K trung điểm MD
function y3() {
  const E = [D[0] - (B[0] - M[0]), D[1]]   // MBDE là hình bình hành: DE = MB
  const K = giua(M, D)
  const h = boHinh({ mau: XANH })
  nenHcn(h)
  h.doan(C, E, { dut: true, day: 1.4 })
  h.doan(A, C, { day: 1.2 }).doan(O, M)
  h.doan(B, D, { mau: DO, day: 2.6 }).doan(M, E, { mau: DO, day: 2.6 })
  h.doan(B, E, { mau: DO, day: 2.2 }).doan(M, D, { mau: DO, day: 2.2 }).doan(O, N, { mau: DO, day: 2.2 })
  gach(h, A, M, 1); gach(h, M, B, 1); gach(h, A, N, 2); gach(h, N, D, 2)
  vuong(h, M, O, A); vuong(h, N, O, A)
  tenHcn(h).diem(O, 'O', { huong: 20 }).diem(M, 'M', { huong: 90 }).diem(N, 'N', { huong: 180 }).diem(E, 'E', { huong: -90 }).diem(K, 'K', { huong: -80 })
  return xong(h, [A, B, C, D, E])
}

export const HINH = { HHC017160: y1(), HHC017161: y2(), HHC017162: y3() }
