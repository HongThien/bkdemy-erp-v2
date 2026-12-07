// Hình riêng từng ý — HHB000971 (△ABC vuông tại A, AB < AC; M trung điểm BC; D đối xứng A qua M; B trung điểm AE; K ∈ BD, KD = 2BK).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh, XANH, DO, giua, diemT, vuong, gach, xong } from './hl-nhom1.mjs'

const A = [40, 200], B = [150, 200], C = [40, 40]       // AB = 110 < AC = 160
const M = giua(B, C), D = [2 * M[0] - A[0], 2 * M[1] - A[1]], E = [2 * B[0] - A[0], 2 * B[1] - A[1]], K = diemT(B, D, 1 / 3)
const nen = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, A, { day: 2 }) }
const ten4 = (h) => h.diem(A, 'A', { huong: -135 }).diem(B, 'B', { huong: -60 }).diem(C, 'C', { huong: 135 })

// a) ABDC là hình chữ nhật — bốn cạnh đỏ; M trung điểm AD, BC (gạch); góc A vuông
function yA() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(B, D, { mau: DO, day: 2.6 }).doan(D, C, { mau: DO, day: 2.6 }).doan(A, B, { mau: DO, day: 2.6 }).doan(C, A, { mau: DO, day: 2.6 })
  h.doan(A, D)
  gach(h, B, M, 2); gach(h, M, C, 2); gach(h, A, M, 1); gach(h, M, D, 1)
  vuong(h, A, B, C, XANH, 9)
  ten4(h).diem(D, 'D', { huong: 45 }).diem(M, 'M', { huong: 90 })
  return xong(h, [A, B, C, D])
}

// b) BEDC là hình bình hành — bốn cạnh đỏ; B trung điểm AE: BE = AB = CD (gạch)
function yB() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(B, D).doan(C, D).doan(A, D)
  h.doan(B, E, { mau: DO, day: 2.6 }).doan(E, D, { mau: DO, day: 2.6 }).doan(D, C, { mau: DO, day: 2.6 }).doan(C, B, { mau: DO, day: 2.6 })
  gach(h, A, B, 1); gach(h, B, E, 1, DO); gach(h, C, D, 1, DO)
  vuong(h, A, B, C, XANH, 9)
  ten4(h).diem(D, 'D', { huong: 90 }).diem(E, 'E', { huong: -20 })
  return xong(h, [A, E, C, D])
}

// c) EK, AD, BC đồng quy tại M — EM đỏ đi qua K; DB, EM là hai trung tuyến của △ADE; KB : KD = 1 : 2
function yC() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(B, E, { day: 2 }).doan(A, D).doan(D, E).doan(D, C).doan(B, D)
  h.doan(E, M, { mau: DO, day: 2.6 })
  gach(h, A, B, 1); gach(h, B, E, 1); gach(h, A, M, 2); gach(h, M, D, 2)
  ten4(h).diem(D, 'D', { huong: 90 }).diem(E, 'E', { huong: -20 }).diem(M, 'M', { huong: 135 }).diem(K, 'K', { huong: 0 })
  return xong(h, [A, E, C, D])
}

export const HINH = { HHC017305: yA(), HHC017306: yB(), HHC017307: yC() }
