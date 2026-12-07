// Hình riêng từng ý — HHB001054 (△ABC vuông tại A, AB < AC, đường cao AH; D trung điểm AC; E trên tia đối của tia DH, DE = DH; d qua A ∥ HE cắt BC ở I; K trên tia đối của tia HA, HK = AH).
// Luật như sổ tay (spec-so-tay-kien-thuc §4): hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt;
// tên điểm do scripts/anh/nhan_khong_de.mjs chọn chỗ (không đè đường). Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 11
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const gach = (h, p, q, n, mau = XANH, pos = 0.5) => {
  const m = [p[0] + (q[0] - p[0]) * pos, p[1] + (q[1] - p[1]) * pos], u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const chan = (p, q1, q2) => { const u = donVi(q1, q2), t = (p[0] - q1[0]) * u[0] + (p[1] - q1[1]) * u[1]; return [q1[0] + u[0] * t, q1[1] + u[1] * t] }
const giao = (p1, p2, p3, p4) => {
  const d1 = [p2[0] - p1[0], p2[1] - p1[1]], d2 = [p4[0] - p3[0], p4[1] - p3[1]]
  const t = ((p3[0] - p1[0]) * d2[1] - (p3[1] - p1[1]) * d2[0]) / (d1[0] * d2[1] - d1[1] * d2[0])
  return [p1[0] + d1[0] * t, p1[1] + d1[1] * t]
}
const goc = (c, p) => Math.atan2(p[1] - c[1], p[0] - c[0])        // góc màn hình (y xuống) của tia c→p, dùng cho h.cung

// Vuông tại A: AC đi lên 170, AB sang phải 100 (AB < AC). y màn hình hướng xuống.
const A = [40, 230], C = [40, 60], B = [140, 230]
const H = chan(A, B, C), D = giua(A, C), E = [2 * D[0] - H[0], 2 * D[1] - H[1]], K = [2 * H[0] - A[0], 2 * H[1] - A[1]]
const I = giao(A, [A[0] + (E[0] - H[0]), A[1] + (E[1] - H[1])], B, C)      // d qua A song song HE (A + vectơ HE) cắt BC
const xong = (h, y1 = 340) => h.svg([-62, 34, 290, y1 - 34], 330, [100, 150], 15 * Math.max(1, 290 / 270))
const nhan = (h, ds) => {
  const huong = { A: 200, B: -20, C: 90, D: 0, E: 160, H: -30, I: -60, K: 30 }
  for (const [ten, p] of ds) h.diem(p, ten, { huong: huong[ten] })
}
const tamGiac = (h) => { h.doan(A, B, { day: 2 }).doan(A, C, { day: 2 }).doan(B, C, { day: 2 }) }

// a) AHCE là hình chữ nhật — tứ giác tô đỏ, góc vuông tại H đỏ; AD = DC hai gạch, HD = DE một gạch (hai đường chéo cắt nhau tại trung điểm D)
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, H, { mau: DO, day: 2.4 }).doan(H, C, { mau: DO, day: 2.4 }).doan(C, E, { mau: DO, day: 2.4 }).doan(E, A, { mau: DO, day: 2.4 })
  h.doan(A, C).doan(H, E)
  vuong(h, H, A, C, DO); vuong(h, A, B, C)
  gach(h, A, D, 2); gach(h, D, C, 2); gach(h, H, D, 1); gach(h, D, E, 1)
  nhan(h, [['A', A], ['B', B], ['C', C], ['D', D], ['E', E], ['H', H]])
  return xong(h, 262)
}

// b) AEHI là hình bình hành — tứ giác tô đỏ; AE ∥ HI (cạnh của hình chữ nhật AHCE), AI ∥ EH (đường thẳng d)
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(B, I, { day: 2 }).doan(A, H).doan(H, C).doan(C, E).doan(A, C)
  h.doan(A, E, { mau: DO, day: 2.4 }).doan(E, H, { mau: DO, day: 2.4 }).doan(H, I, { mau: DO, day: 2.4 }).doan(I, A, { mau: DO, day: 2.4 })
  vuong(h, H, A, C)
  nhan(h, [['A', A], ['B', B], ['C', C], ['D', D], ['E', E], ['H', H], ['I', I]])
  return xong(h)
}

// c) CB là phân giác góc ACK — hai góc ACB, BCK (hai cung) đỏ; CK đỏ; AH = HK ba gạch; góc vuông tại H
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, K).doan(A, H)
  h.doan(C, K, { mau: DO, day: 2.4 })
  vuong(h, H, A, C); vuong(h, H, K, C)
  gach(h, A, H, 3); gach(h, H, K, 3)
  for (const r of [26, 32]) h.cung(C, r, goc(C, A), goc(C, H), { mau: DO, day: 1.5 }).cung(C, r, goc(C, H), goc(C, K), { mau: DO, day: 1.5 })
  nhan(h, [['A', A], ['B', B], ['C', C], ['H', H], ['K', K]])
  return xong(h, 262)
}

export const HINH = { HHC017585: yA(), HHC017586: yB(), HHC017587: yC() }
