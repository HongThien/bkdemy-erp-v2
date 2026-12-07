// Hình riêng từng ý — HHB000943 (△ABC vuông tại A, AB < AC; AD phân giác, D ∈ BC; DE ∥ AB (E ∈ AC); DF ∥ AC (F ∈ AB);
// AK ⊥ CF, K ∈ DE; H chân đường cao từ A).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh, XANH, DO, giua, vuong, gach, giao, chan, xong } from './hl-nhom1.mjs'

// A ở dưới-trái, AB nằm ngang (ngắn), AC thẳng đứng (dài); s = cạnh hình vuông = AB·AC/(AB+AC) (D ∈ BC)
const b = 150, c = 230, s = (b * c) / (b + c)
const A = [40, 200], B = [A[0] + b, A[1]], C = [A[0], A[1] - c]
const F = [A[0] + s, A[1]], E = [A[0], A[1] - s], D = [A[0] + s, A[1] - s]
const K = [A[0] + c, A[1] - s]                   // EK = AC (△CAF = △KEA)
const O = giua(A, D), H = chan(A, B, C), I = giao(A, K, C, F)
const nen = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, A, { day: 2 }) }
const tenCoBan = (h) => h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -20 }).diem(C, 'C', { huong: 90 })

// 1) AEDF là hình vuông — bốn cạnh đỏ; AD phân giác (hai cung bằng nhau); góc A vuông
function y1() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(E, D, { mau: DO, day: 2.6 }).doan(D, F, { mau: DO, day: 2.6 }).doan(A, E, { mau: DO, day: 2.6 }).doan(A, F, { mau: DO, day: 2.6 })
  h.doan(A, D)
  const r = Math.PI / 180   // hai cung bằng nhau (AD phân giác), chừa khe giữa hai cung
  h.cung(A, 26, -90 * r + 0.1, -45 * r - 0.1, { mau: DO, day: 1.6 }).cung(A, 26, -45 * r + 0.1, -0.1, { mau: DO, day: 1.6 })
  vuong(h, A, B, C, XANH, 8)
  tenCoBan(h).diem(D, 'D', { huong: 60 }).diem(E, 'E', { huong: 180 }).diem(F, 'F', { huong: -90 })
  return xong(h, [A, B, C])
}

// 2) KA = CF — hai đoạn đỏ có gạch bằng nhau; AK ⊥ CF tại I; AE = AF
function y2() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(E, D).doan(D, F).doan(D, K).doan(C, F, { mau: DO, day: 2.8 }).doan(A, K, { mau: DO, day: 2.8 })
  gach(h, C, F, 3, DO); gach(h, A, K, 3, DO); gach(h, A, E, 1); gach(h, A, F, 1)
  vuong(h, E, A, K); vuong(h, I, A, C, XANH, 8); vuong(h, A, B, C, XANH, 8)
  tenCoBan(h).diem(D, 'D', { huong: 60 }).diem(E, 'E', { huong: 150 }).diem(F, 'F', { huong: -90 }).diem(K, 'K', { huong: 45 }).diem(I, 'I', { huong: 60 })
  return xong(h, [A, B, C, K])
}

// 3) ∠EHF = 90° và AK, BE, DF đồng quy tại P — EH, HF, ∠H đỏ; BE, AK, DF đỏ; HO nét đứt đỏ
function y3() {
  const P = giao(B, E, D, F)
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(E, D).doan(A, D).doan(E, F).doan(A, H).doan(D, K)
  h.doan(E, H, { mau: DO, day: 2.4 }).doan(H, F, { mau: DO, day: 2.4 }).doan(H, O, { mau: DO, dut: true })
  h.doan(B, E, { mau: DO, day: 2.2 }).doan(A, K, { mau: DO, day: 2.2 }).doan(D, F, { mau: DO, day: 2.2 })
  vuong(h, H, E, F, DO, 9)
  tenCoBan(h).diem(D, 'D', { huong: 60 }).diem(E, 'E', { huong: 150 }).diem(F, 'F', { huong: -90 }).diem(K, 'K', { huong: 45 })
    .diem(H, 'H', { huong: 20 }).diem(O, 'O', { huong: 225 }).diem(P, 'P', { huong: 0 })
  return xong(h, [A, B, C, K])
}

export const HINH = { HHC017226: y1(), HHC017227: y2(), HHC017228: y3() }
