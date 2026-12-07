// Hình riêng từng ý — HHB001717 (tam giác ABC vuông tại A, đường cao AH; HM ⊥ AB, HN ⊥ AC; O = AH ∩ MN;
// qua O: ∥ AC cắt BC tại E, ∥ AB cắt BC tại I; A trung điểm BD). Luật như sổ tay: điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const chan = (p, a, b) => { const u = donVi(a, b), t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]; return [a[0] + u[0] * t, a[1] + u[1] * t] }

// A góc vuông dưới trái, B phía trên (AB = 170), C bên phải (AC = 290) — AB < AC như hình đề
const A = [40, 240], B = [40, 70], C = [330, 240]
const H = chan(A, B, C), M = chan(H, A, B), N = chan(H, A, C), O = giua(A, H)
const E = giua(H, C), I = giua(H, B), D = [2 * A[0] - B[0], 2 * A[1] - B[1]]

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
const xongAB = (h) => h.svg([-6, 44, 360, 222], 410, [175, 155], 15 * Math.max(1, 342 / 270))
const xongC = (h) => h.svg([-6, 44, 360, 392], 410, [175, 240], 15 * Math.max(1, 342 / 270))
const nen = (h) => {
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, A, { day: 2 }).doan(A, H)
  vuong(h, A, B, C); vuong(h, H, A, C)
}
const ten = (h) => h.diem(A, 'A', { huong: -135 }).diem(B, 'B', { huong: 135 }).diem(C, 'C', { huong: -45 }).diem(H, 'H', { huong: 60 })
  .diem(M).ten([M[0] - 5, M[1]], 'M', { huong: 180 }).diem(N, 'N', { huong: -90 }) // M nghiêng (Times) rộng hơn ước lượng ⇒ đặt tên lùi trái 5 px cho khỏi chạm AB

// a) AMHN là hình chữ nhật và AN/NC = BH/HC — bốn cạnh AMHN tô đỏ; HN ∥ AB
function yA() {
  const h = boHinh({ mau: XANH }); nen(h)
  h.doan(A, M, { mau: DO, day: 2.4 }).doan(M, H, { mau: DO, day: 2.4 }).doan(H, N, { mau: DO, day: 2.4 }).doan(N, A, { mau: DO, day: 2.4 })
  vuong(h, M, B, H); vuong(h, N, H, C)
  ten(h); return xongAB(h)
}

// b) E trung điểm HC, I trung điểm HB — gạch bằng nhau đỏ; O trung điểm AH; IE tô đỏ
function yB() {
  const h = boHinh({ mau: XANH }); nen(h)
  h.doan(M, H).doan(H, N).doan(M, N).doan(O, E).doan(O, I)
  vuong(h, M, B, H); vuong(h, N, H, C)
  h.doan(I, E, { mau: DO, day: 2.4 })
  gach(h, A, O, 1); gach(h, O, H, 1)
  gach(h, H, E, 2, DO); gach(h, E, C, 2, DO); gach(h, B, I, 3, DO); gach(h, I, H, 3, DO)
  ten(h); h.diem(O, 'O', { huong: 180 }).diem(E, 'E', { huong: 60 }).diem(I, 'I', { huong: 60 }); return xongAB(h)
}

// c) HD ⊥ OC — HD, OC tô đỏ; AI (đường trung bình của tam giác BDH, đường phụ) đỏ nét đứt; O trực tâm tam giác AIC
function yC() {
  const h = boHinh({ mau: XANH }); nen(h)
  h.doan(M, H).doan(H, N).doan(M, N).doan(O, I).doan(A, D, { day: 2 })
  vuong(h, M, B, H); vuong(h, N, H, C)
  h.doan(A, I, { mau: DO, dut: true, day: 1.8 })
  h.doan(H, D, { mau: DO, day: 2.4 }).doan(O, C, { mau: DO, day: 2.4 })
  gach(h, B, A, 1); gach(h, A, D, 1); gach(h, B, I, 2); gach(h, I, H, 2)
  ten(h); h.diem(O, 'O', { huong: 180 }).diem(I, 'I', { huong: 60 }).diem(D, 'D', { huong: -135 }); return xongC(h)
}

export const HINH = { HHC020106: yA(), HHC020107: yB(), HHC020108: yC() }
