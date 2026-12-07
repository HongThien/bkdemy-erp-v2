// Hình riêng từng ý — HHB001005 (△OBC vuông tại O, OB < OC, M trung điểm BC, ME ⊥ OC, MF ⊥ OB; H ∈ tia EM, MH = ME; I = OM ∩ BE).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const giao = (p1, p2, q1, q2) => {
  const d1 = [p2[0] - p1[0], p2[1] - p1[1]], d2 = [q2[0] - q1[0], q2[1] - q1[1]]
  const t = ((q1[0] - p1[0]) * d2[1] - (q1[1] - p1[1]) * d2[0]) / (d1[0] * d2[1] - d1[1] * d2[0])
  return [p1[0] + t * d1[0], p1[1] + t * d1[1]]
}

// Toạ độ toán (y hướng lên): O(0;0) C(5;0) B(0;3); M trung điểm BC; E, F là chân đường vuông góc hạ từ M; H đối xứng E qua M
const S = 70, X0 = 40, Y0 = 220
const pt = (p) => [X0 + S * p[0], Y0 - S * p[1]]
const o0 = [0, 0], c0 = [5, 0], b0 = [0, 3]
const m0 = giua(b0, c0), e0 = [m0[0], 0], f0 = [0, m0[1]], h0 = [m0[0], 2 * m0[1]]
const i0 = giao(o0, m0, b0, e0)
const [O, B, C, M, E, F, H, I] = [o0, b0, c0, m0, e0, f0, h0, i0].map(pt)

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), kk = 10
  const aa = [p[0] + u[0] * kk, p[1] + u[1] * kk], bq = [aa[0] + v[0] * kk, aa[1] + v[1] * kk], cq = [p[0] + v[0] * kk, p[1] + v[1] * kk]
  h.doan(aa, bq, { mau, day: 1.3 }).doan(bq, cq, { mau, day: 1.3 })
}
const gach = (h, p, q, nn, mau = XANH) => {
  const mm = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let ii = 0; ii < nn; ii++) {
    const t = (ii - (nn - 1) / 2) * 3.2, c2 = [mm[0] + u[0] * t, mm[1] + u[1] * t]
    h.doan([c2[0] - v[0] * 4.5, c2[1] - v[1] * 4.5], [c2[0] + v[0] * 4.5, c2[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const xong = (h, ps) => {
  const xs = ps.map((r) => r[0]), ys = ps.map((r) => r[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const tam = (h) => { h.doan(O, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, O, { day: 2 }) }
const ds = [O, B, C]
const ten3 = (h) => h.diem(O, 'O', { huong: 225 }).diem(B, 'B', { huong: 135 }).diem(C, 'C', { huong: -20 })

// a) OFME là hình chữ nhật — bốn cạnh đỏ, bốn góc vuông
function yA() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(O, F, { mau: DO, day: 2.6 }).doan(F, M, { mau: DO, day: 2.6 }).doan(M, E, { mau: DO, day: 2.6 }).doan(E, O, { mau: DO, day: 2.6 })
  vuong(h, O, F, E); vuong(h, F, O, M); vuong(h, E, O, M); vuong(h, M, F, E)
  ten3(h).diem(M, 'M', { huong: 30 }).diem(E, 'E', { huong: -90 }).diem(F, 'F', { huong: 180 })
  return xong(h, [O, B, C, H])
}

// b) HC ∥ BE — H ∈ tia EM, MH = ME (gạch 2); MB = MC (gạch 1); BECH hình bình hành; BE, HC đỏ
function yB() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(M, F).doan(E, H, { day: 2 }).doan(B, H, { day: 2 }).doan(H, C, { mau: DO, day: 2.6 }).doan(B, E, { mau: DO, day: 2.6 })
  gach(h, M, E, 2); gach(h, M, H, 2); gach(h, B, M, 1); gach(h, M, C, 1)
  ten3(h).diem(M, 'M', { huong: 180 }).diem(E, 'E', { huong: -90 }).diem(F, 'F', { huong: 180 }).diem(H, 'H', { huong: 60 })
  return xong(h, [O, B, C, H])
}

// c) EF = 3MI — EF, MI đỏ; OFME hình chữ nhật; E trung điểm OC (gạch 2), M trung điểm BC (gạch 1); I = OM ∩ BE
function yC() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(O, F).doan(F, M).doan(M, E).doan(E, O).doan(O, M, { day: 2 }).doan(B, E, { day: 2 })
  h.doan(E, F, { mau: DO, day: 2.6 }).doan(M, I, { mau: DO, day: 2.6 })
  vuong(h, E, O, M)
  gach(h, O, E, 2); gach(h, E, C, 2); gach(h, B, M, 1); gach(h, M, C, 1)
  ten3(h).diem(M, 'M', { huong: 40 }).diem(E, 'E', { huong: -90 }).diem(F, 'F', { huong: 180 }).diem(I, 'I', { huong: 200 })
  return xong(h, [O, B, C])
}

export const HINH = { HHC017430: yA(), HHC017431: yB(), HHC017432: yC() }
