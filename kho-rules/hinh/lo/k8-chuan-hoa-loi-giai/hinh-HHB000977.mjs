// Hình riêng từng ý — HHB000977 (hình thang ABCD, AB ∥ CD; M trung điểm CD; E = AC ∩ BM; F = BD ∩ AM; EF cắt BC, AD tại G, H; O = AC ∩ BD).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh, XANH, DO, giua, gach, giao, xong } from './hl-nhom1.mjs'

const A = [100, 60], B = [220, 60], D = [30, 200], C = [290, 200]
const M = giua(C, D)
const E = giao(A, C, B, M), F = giao(B, D, A, M)
const H = giao(E, F, A, D), G = giao(E, F, B, C)
const O = giao(A, C, B, D), N = giua(E, F), Z = giua(A, B), K = giao(D, G, C, H)
const nen = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const ten4 = (h) => h.diem(A, 'A', { huong: 135 }).diem(B, 'B', { huong: 45 }).diem(C, 'C', { huong: -45 }).diem(D, 'D', { huong: -135 }).diem(M, 'M', { huong: -90 })

// a) EA/EC = 2AB/CD — AC đỏ (EA, EC); BM qua E; M trung điểm CD (gạch)
function yA() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(B, M)
  h.doan(A, C, { mau: DO, day: 2.6 })
  gach(h, C, M, 1); gach(h, M, D, 1)
  ten4(h).diem(E, 'E', { huong: 90 })
  return xong(h, [A, B, C, D])
}

// b) EF ∥ CD — EF đỏ; AC, BM, AM, BD cắt nhau tại E, F; M trung điểm CD
function yB() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(A, C).doan(B, M).doan(A, M).doan(B, D)
  h.doan(E, F, { mau: DO, day: 2.6 })
  gach(h, C, M, 1); gach(h, M, D, 1)
  ten4(h).diem(E, 'E', { huong: 60 }).diem(F, 'F', { huong: 120 })
  return xong(h, [A, B, C, D])
}

// c) HF = EF = EG — đường thẳng HG đỏ, ba đoạn HF, FE, EG bằng nhau (gạch đỏ)
function yC() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(A, C).doan(B, M).doan(A, M).doan(B, D)
  h.doan(H, G, { mau: DO, day: 2.6 })
  gach(h, H, F, 2, DO); gach(h, F, E, 2, DO); gach(h, E, G, 2, DO); gach(h, C, M, 1); gach(h, M, D, 1)
  ten4(h).diem(E, 'E', { huong: 60 }).diem(F, 'F', { huong: 120 }).diem(H, 'H', { huong: 180 }).diem(G, 'G', { huong: 0 })
  return xong(h, [A, B, C, D])
}

// d) OM, DG, CH đồng quy tại K — OM, DG, CH đỏ; N trung điểm EF (và HG), Z trung điểm AB; đường ZM qua O, N, K
function yD() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(A, C).doan(B, D).doan(B, M).doan(A, M).doan(H, G)
  h.doan(Z, M, { dut: true, day: 1.4 })
  h.doan(D, G, { mau: DO, day: 2.2 }).doan(C, H, { mau: DO, day: 2.2 }).doan(O, M, { mau: DO, day: 2.6 })
  gach(h, A, Z, 1); gach(h, Z, B, 1); gach(h, C, M, 2); gach(h, M, D, 2); gach(h, H, N, 3); gach(h, N, G, 3)
  ten4(h).diem(E, 'E', { huong: 60 }).diem(F, 'F', { huong: 120 }).diem(H, 'H', { huong: 180 }).diem(G, 'G', { huong: 0 })
    .diem(O, 'O', { huong: 0, nghieng: false }).diem(N, 'N', { huong: 90 }).diem(Z, 'Z', { huong: 90 }).diem(K, 'K', { huong: -60 })
  return xong(h, [A, B, C, D])
}

export const HINH = { HHC017327: yA(), HHC017328: yB(), HHC017329: yC(), HHC017330: yD() }
