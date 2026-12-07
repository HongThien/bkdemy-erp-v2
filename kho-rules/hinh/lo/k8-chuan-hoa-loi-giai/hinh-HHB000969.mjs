// Hình riêng từng ý — HHB000969 (hình bình hành ABCD, ∠BAD = 110°; I, K trung điểm CD, AB; BD cắt AI, CK tại E, F; O trung điểm BD).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh, XANH, DO, giua, gach, giao, xong } from './hl-nhom1.mjs'

const rad = Math.PI / 180
const A = [60, 200], AB = 120, AD = 170
const B = [A[0] + AB * Math.cos(110 * rad), A[1] - AB * Math.sin(110 * rad)], D = [A[0] + AD, A[1]]
const C = [B[0] + AD, B[1]]
const I = giua(C, D), K = giua(A, B), O = giua(B, D)
const E = giao(B, D, A, I), F = giao(B, D, C, K)
const nen = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const ten4 = (h) => h.diem(A, 'A', { huong: -135 }).diem(B, 'B', { huong: 135 }).diem(C, 'C', { huong: 45 }).diem(D, 'D', { huong: -45 })

// a) các góc — ∠A = 110° (giả thiết, xanh); ∠C = 110°, ∠B = ∠D = 70° (đỏ)
function yA() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.ten([A[0] + 38, A[1] - 12], '110°', { nghieng: false })
  h.ten([C[0] - 44, C[1] + 22], '110°', { mau: DO, nghieng: false })
  h.ten([B[0] + 14, B[1] + 28], '70°', { mau: DO, nghieng: false })
  h.ten([D[0] - 30, D[1] - 10], '70°', { mau: DO, nghieng: false })
  ten4(h)
  return xong(h, [A, B, C, D])
}

// b) AI ∥ CK — AKCI hình bình hành: bốn cạnh đỏ; AK = KB = CI = ID (gạch)
function yB() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(A, K, { mau: DO, day: 2.6 }).doan(K, C, { mau: DO, day: 2.6 }).doan(C, I, { mau: DO, day: 2.6 }).doan(I, A, { mau: DO, day: 2.6 })
  gach(h, A, K, 1, DO); gach(h, K, B, 1); gach(h, C, I, 1, DO); gach(h, I, D, 1)
  ten4(h).diem(K, 'K', { huong: 180 }).diem(I, 'I', { huong: 0 })
  return xong(h, [A, B, C, D])
}

// c) I, O, K thẳng hàng — KI đỏ qua O; O trung điểm AC (gạch 1) và KI (gạch 2 đỏ); BD cắt AI, CK tại E, F
function yC() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(A, C).doan(B, D).doan(A, I).doan(C, K)
  h.doan(K, I, { mau: DO, day: 2.6 })
  gach(h, A, O, 1); gach(h, O, C, 1); gach(h, K, O, 2, DO); gach(h, O, I, 2, DO)
  ten4(h).diem(K, 'K', { huong: 180 }).diem(I, 'I', { huong: 0 }).diem(O, 'O', { huong: 90 }).diem(E, 'E', { huong: -90 }).diem(F, 'F', { huong: 90 })
  return xong(h, [A, B, C, D])
}

export const HINH = { HHC017299: yA(), HHC017300: yB(), HHC017301: yC() }
