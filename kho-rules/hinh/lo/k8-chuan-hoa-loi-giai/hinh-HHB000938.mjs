// Hình riêng từng ý — HHB000938 (tam giác ABC vuông tại A, đường cao AH; D, E là hình chiếu của H trên AB, AC; M trung điểm BC).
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

// AB = 6, AC = 8 (đơn vị 26 px), A góc trên trái như hình đề
const A = [40, 40], C = [248, 40], B = [40, 196]
const H = chan(A, B, C), D = [A[0], H[1]], E = [H[0], A[1]], M = giua(B, C), O = giua(A, H), K = giao(A, M, D, E)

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
const xong = (h) => h.svg([12, 14, 266, 208], 360, [140, 110], 15)
const nen = (h, vh = false) => {
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(A, H)
  if (vh) vuong(h, H, A, C) // góc vuông tại H chỉ vẽ ở ý dùng nó (c) — ở a, b nó chỉ cắt HE
}
const ten = (h, them = []) => {
  h.diem(A, 'A', { huong: 135 }).diem(B, 'B', { huong: 225 }).diem(C, 'C', { huong: 0 }).diem(H, 'H', { huong: -60 })
    .diem(D, 'D', { huong: 180 }).diem(E, 'E', { huong: 90 })
  for (const [p, t, g] of them) h.diem(p, t, { huong: g })
}

// a) AEHD là hình chữ nhật — tứ giác tô đỏ, ba góc vuông (A, D, E)
function yA() {
  const h = boHinh({ mau: XANH }); nen(h)
  h.doan(A, D, { mau: DO, day: 2.4 }).doan(D, H, { mau: DO, day: 2.4 }).doan(H, E, { mau: DO, day: 2.4 }).doan(E, A, { mau: DO, day: 2.4 })
  vuong(h, A, B, C); vuong(h, D, A, H); vuong(h, E, A, H)
  ten(h); return xong(h)
}

// b) Tính BC, DE — DE = AH (hai đường chéo), DE tô đỏ
function yB() {
  const h = boHinh({ mau: XANH }); nen(h, true)
  h.doan(D, H).doan(H, E)
  h.doan(D, E, { mau: DO, day: 2.4 })
  vuong(h, A, B, C); vuong(h, D, A, H); vuong(h, E, A, H)
  ten(h); return xong(h)
}

// c) AM ⊥ DE — AM, DE và góc vuông tại K tô đỏ; O (giao hai đường chéo) + MA = MC
function yC() {
  const h = boHinh({ mau: XANH }); nen(h, true)
  h.doan(D, H).doan(H, E)
  vuong(h, A, B, C); vuong(h, D, A, H); vuong(h, E, A, H)
  h.doan(D, E, { mau: DO, day: 2.4 }).doan(A, M, { mau: DO, day: 2.4 })
  vuong(h, K, A, E, DO)
  gach(h, O, A, 2); gach(h, O, E, 2)
  gach(h, B, M, 1); gach(h, M, C, 1)
  ten(h, [[M, 'M', -45], [O, 'O', 200], [K, 'K', 60]]); return xong(h)
}

export const HINH = { HHC017211: yA(), HHC017212: yB(), HHC017213: yC() }
