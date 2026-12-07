// Hình riêng từng ý — HHB000950 (tam giác ABC vuông tại A, đường cao AH; HM ⊥ AB, HN ⊥ AC; O = AH ∩ MN; OE ∥ AC, OI ∥ AB; A trung điểm BD).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const chan = (p, a, b) => { const u = donVi(a, b), t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]; return [a[0] + u[0] * t, a[1] + u[1] * t] }
const giao = (p1, p2, p3, p4) => {
  const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0])
  const t = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / d
  return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])]
}

// A góc dưới trái, B trên, C phải như hình đề; AB : AC = 15 : 22 (BH đủ dài để I, H tách nhau)
const A = [50, 230], B = [50, 80], C = [270, 230]
const H = chan(A, B, C), M = [A[0], H[1]], N = [H[0], A[1]], O = giua(A, H)
const E = giao(O, [O[0] + 1, O[1]], B, C), I = giao(O, [O[0], O[1] + 1], B, C), D = [2 * A[0] - B[0], 2 * A[1] - B[1]]
const X = giao(O, C, D, H) // giao của OC và DH (góc vuông ý 3)

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 11
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const gach = (h, p, q, n, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const nen = (h) => {
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(A, H).doan(H, M).doan(M, N)
  vuong(h, A, B, C); vuong(h, M, A, H)
}
const tenNen = (h) => h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: 90 }).diem(C, 'C', { huong: -20 }).diem(H, 'H', { huong: 60 })
  .diem(M, 'M', { huong: 155 }).diem(N, 'N', { huong: -90 }).diem(O, 'O', { huong: 180 })
const KHUNG = [8, 56, 300, 198]

// 1) AN/NC = BH/HC — HN ∥ AB tô đỏ (cùng vuông góc với AC)
function y1() {
  const h = boHinh({ mau: XANH }); nen(h)
  h.doan(H, N, { mau: DO, day: 2.4 }); vuong(h, N, A, H, DO)
  tenNen(h); return h.svg(KHUNG, 380, [150, 150], 15)
}

// 2) E trung điểm HC, IE = 7,5 cm — O trung điểm AH; OE ∥ AC, OI ∥ AB; IE tô đỏ, gạch các cặp nửa
function y2() {
  const h = boHinh({ mau: XANH }); nen(h)
  h.doan(H, N).doan(O, E).doan(O, I); vuong(h, N, A, H)
  gach(h, A, O, 1); gach(h, O, H, 1)
  h.doan(I, E, { mau: DO, day: 2.4 })
  gach(h, H, E, 2, DO); gach(h, E, C, 2); gach(h, B, I, 3); gach(h, I, H, 3, DO)
  tenNen(h); h.diem(E, 'E', { huong: 45 }).diem(I, 'I', { huong: 60 })
  return h.svg(KHUNG, 380, [150, 150], 15)
}

// 3) HD ⊥ OC — O trực tâm △AIC; AI (đường trung bình △BDH) đỏ nét đứt; OC, HD và góc vuông tô đỏ
function y3() {
  const h = boHinh({ mau: XANH }); nen(h)
  h.doan(H, N).doan(O, I).doan(A, D, { day: 2 }); vuong(h, N, A, H)
  vuong(h, H, A, C)
  gach(h, B, A, 1); gach(h, A, D, 1); gach(h, B, I, 2); gach(h, I, H, 2)
  h.doan(A, I, { mau: DO, dut: true, day: 1.8 }).doan(I, C)
  h.doan(O, C, { mau: DO, day: 2.4 }).doan(D, H, { mau: DO, day: 2.4 }); vuong(h, X, C, H, DO)
  tenNen(h); h.diem(I, 'I', { huong: 60 }).diem(D, 'D', { huong: 180 })
  return h.svg([8, 56, 300, D[1] - 56 + 20], 380, [150, 200], 15)
}

export const HINH = { HHC017245: y1(), HHC017246: y2(), HHC017247: y3() }
