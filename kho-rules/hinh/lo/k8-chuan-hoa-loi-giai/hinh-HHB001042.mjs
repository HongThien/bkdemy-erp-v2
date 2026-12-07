// Hình riêng từng ý — HHB001042 (hình chữ nhật ABCD; BK ⊥ AC; M, N trung điểm AK, DC; CI ⊥ BM, CI cắt BK tại E).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const chan = (p, a, b) => { const u = donVi(a, b), t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]; return [a[0] + u[0] * t, a[1] + u[1] * t] }
const cat = (p1, p2, q1, q2) => {
  const d1 = [p2[0] - p1[0], p2[1] - p1[1]], d2 = [q2[0] - q1[0], q2[1] - q1[1]], den = d1[0] * d2[1] - d1[1] * d2[0]
  const t = ((q1[0] - p1[0]) * d2[1] - (q1[1] - p1[1]) * d2[0]) / den
  return [p1[0] + d1[0] * t, p1[1] + d1[1] * t]
}

// hình chữ nhật 270 × 165 (dài rõ hơn rộng), y màn hình hướng xuống
const A = [30, 40], B = [300, 40], C = [300, 205], D = [30, 205]
const K = chan(B, A, C), M = giua(A, K), N = giua(D, C)
const I = chan(C, B, M), E = cat(C, I, B, K)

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
const xong = (h) => h.svg([4, 14, 322, 218], 400, [165, 122], 15 * Math.max(1, 322 / 270))
const khung = (h) => {
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }).doan(A, C, { day: 2 })
  vuong(h, D, A, C)
}
const ten = (h, them = {}) => {
  h.diem(A, 'A', { huong: 135 }).diem(B, 'B', { huong: 45 }).diem(C, 'C', { huong: -45 }).diem(D, 'D', { huong: -135 })
    .diem(K, 'K', { huong: -100 }).diem(M, 'M', { huong: 110 }).diem(N, 'N', { huong: -90 }).diem(I, 'I', { huong: 100 }).diem(E, 'E', { huong: 0, ...them })
}

// a) EB = EK — hai đoạn EB, EK tô đỏ + gạch bằng nhau đỏ; ME (đường phụ của lời giải) đỏ nét đứt; trực tâm E của tam giác BMC
function yA() {
  const h = boHinh({ mau: XANH }); khung(h)
  h.doan(B, M).doan(C, I)
  h.doan(M, E, { mau: DO, dut: true, day: 1.8 })
  h.doan(B, E, { mau: DO, day: 2.4 }).doan(E, K, { mau: DO, day: 2.4 })
  vuong(h, K, A, B); vuong(h, I, B, C)
  gach(h, A, M, 1); gach(h, M, K, 1); gach(h, B, E, 2, DO); gach(h, E, K, 2, DO)
  gach(h, D, N, 2); gach(h, N, C, 2)
  ten(h); return xong(h)
}

// b) MNCE là hình bình hành — bốn cạnh tô đỏ
function yB() {
  const h = boHinh({ mau: XANH }); khung(h)
  h.doan(B, M).doan(C, I).doan(B, K)
  vuong(h, K, A, B); vuong(h, I, B, C)
  h.doan(M, N, { mau: DO, day: 2.4 }).doan(N, C, { mau: DO, day: 2.4 }).doan(C, E, { mau: DO, day: 2.4 }).doan(E, M, { mau: DO, day: 2.4 })
  gach(h, A, M, 1); gach(h, M, K, 1); gach(h, B, E, 3); gach(h, E, K, 3)
  gach(h, D, N, 2); gach(h, N, C, 2)
  ten(h); return xong(h)
}

// c) MN ⊥ BM — MN, MB và góc vuông tại M tô đỏ; MNCE là hình bình hành (ý b)
function yC() {
  const h = boHinh({ mau: XANH }); khung(h)
  h.doan(C, I).doan(B, K).doan(M, E).doan(N, C)
  vuong(h, K, A, B); vuong(h, I, B, C)
  h.doan(M, N, { mau: DO, day: 2.4 }).doan(M, B, { mau: DO, day: 2.4 })
  vuong(h, M, B, N, DO)
  gach(h, A, M, 1); gach(h, M, K, 1); gach(h, D, N, 2); gach(h, N, C, 2)
  ten(h); return xong(h)
}

export const HINH = { HHC017547: yA(), HHC017548: yB(), HHC017549: yC() }
