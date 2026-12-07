// Hình riêng từng ý — HHB000918 (△DEF vuông tại D, DE > DF; MN ⊥ DE, MK ⊥ DF; H đối xứng M qua N).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh, XANH, DO, giua, diemT, vuong, gach, xong } from './hl-nhom1.mjs'

const D = [50, 190], E = [290, 190], F = [50, 46]
const tamGiac = (h) => { h.doan(D, E, { day: 2 }).doan(E, F, { day: 2 }).doan(D, F, { day: 2 }) }
const co = (M) => ({ M, N: [M[0], D[1]], K: [D[0], M[1]], H: [M[0], D[1] + (D[1] - M[1])] })

// a) DKMN là hình chữ nhật — bốn cạnh đỏ; ba góc vuông giả thiết (xanh), góc M vừa tính (đỏ)
function yA() {
  const { M, N, K } = co(diemT(E, F, 0.4))
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(D, K, { mau: DO, day: 2.6 }).doan(K, M, { mau: DO, day: 2.6 }).doan(M, N, { mau: DO, day: 2.6 }).doan(N, D, { mau: DO, day: 2.6 })
  vuong(h, D, E, F); vuong(h, K, D, M); vuong(h, N, D, M); vuong(h, M, K, N, DO)
  h.diem(D, 'D', { huong: 225 }).diem(E, 'E', { huong: -20 }).diem(F, 'F', { huong: 90 })
    .diem(M, 'M', { huong: 45 }).diem(N, 'N', { huong: -90 }).diem(K, 'K', { huong: 180 })
  return xong(h, [D, E, F])
}

// b) DKNH là hình bình hành — bốn cạnh đỏ; DK = MN = NH
function yB() {
  const { M, N, K, H } = co(diemT(E, F, 0.4))
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(K, M).doan(M, N).doan(N, H)
  h.doan(D, K, { mau: DO, day: 2.6 }).doan(K, N, { mau: DO, day: 2.6 }).doan(N, H, { mau: DO, day: 2.6 }).doan(H, D, { mau: DO, day: 2.6 })
  gach(h, D, K, 2, DO); gach(h, N, H, 2, DO); gach(h, M, N, 2)
  vuong(h, D, E, F); vuong(h, K, D, M); vuong(h, N, D, M)
  h.diem(D, 'D', { huong: 225 }).diem(E, 'E', { huong: -20 }).diem(F, 'F', { huong: 90 })
    .diem(M, 'M', { huong: 45 }).diem(N, 'N', { huong: 60 }).diem(K, 'K', { huong: 180 }).diem(H, 'H', { huong: -90 })
  return xong(h, [D, E, F, H])
}

// c) H, O, F thẳng hàng — M trung điểm EF; K trung điểm DF; MHDF hình bình hành; O trung điểm MD và HF
function yC() {
  const { M, N, K, H } = co(giua(E, F))
  const O = giua(D, M)
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(K, M).doan(M, N).doan(N, H).doan(H, D).doan(D, M)
  h.doan(H, F, { mau: DO, day: 2.6 })
  gach(h, E, M, 1); gach(h, M, F, 1); gach(h, D, K, 2); gach(h, K, F, 2); gach(h, M, O, 3); gach(h, O, D, 3)
  gach(h, H, O, 4, DO); gach(h, O, F, 4, DO)
  vuong(h, D, E, F); vuong(h, K, D, M); vuong(h, N, D, M)
  h.diem(D, 'D', { huong: 225 }).diem(E, 'E', { huong: -20 }).diem(F, 'F', { huong: 90 })
    .diem(M, 'M', { huong: 60 }).diem(N, 'N', { huong: 60 }).diem(K, 'K', { huong: 180 }).diem(H, 'H', { huong: -90 }).diem(O, 'O', { huong: 20 })
  return xong(h, [D, E, F, H])
}

export const HINH = { HHC017152: yA(), HHC017153: yB(), HHC017154: yC() }
