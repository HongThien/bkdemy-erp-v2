// Hình riêng từng ý — HHB000946 (tam giác ABC vuông tại A, AB < AC, trung tuyến AM; MD ⊥ AB, ME ⊥ AC; đường cao AH; H trung điểm AI và BK).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const chan = (p, a, b) => { const u = donVi(a, b), t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]; return [a[0] + u[0] * t, a[1] + u[1] * t] }
const doiXung = (p, o) => [2 * o[0] - p[0], 2 * o[1] - p[1]]

// AB : AC = 2 : 5 (AB nhỏ hẳn để K tách xa M, AK không gần trùng AM), A góc trên trái như hình đề
const A = [40, 40], C = [300, 40], B = [40, 144]
const M = giua(B, C), D = [A[0], M[1]], E = [M[0], A[1]], H = chan(A, B, C), I = doiXung(A, H), K = doiXung(B, H)
const P = chan(I, A, C), Q = chan(A, I, C) // chân đường cao từ I (qua K) xuống AC; chân từ A (qua K) xuống IC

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
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(A, M).doan(M, D).doan(M, E)
  vuong(h, A, B, C)
}
const tenNen = (h) => h.diem(A, 'A', { huong: 135 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: 0 }).diem(M, 'M', { huong: 30 })
  .diem(D, 'D', { huong: 180 }).diem(E, 'E', { huong: 90 })

// a) ADME là hình chữ nhật — tứ giác tô đỏ, ba góc vuông
function yA() {
  const h = boHinh({ mau: XANH }); nen(h)
  h.doan(A, D, { mau: DO, day: 2.4 }).doan(D, M, { mau: DO, day: 2.4 }).doan(M, E, { mau: DO, day: 2.4 }).doan(E, A, { mau: DO, day: 2.4 })
  vuong(h, D, A, M); vuong(h, E, A, M)
  tenNen(h)
  return h.svg([10, 12, 320, 150], 380, [160, 100], 15)
}

// b) ABIK là hình thoi, MAB = IKB — hình thoi tô đỏ; H trung điểm AI, BK; AI ⊥ BK
function yB() {
  const h = boHinh({ mau: XANH }); nen(h)
  h.doan(A, H).doan(H, I)
  h.doan(A, B, { mau: DO, day: 2.4 }).doan(B, I, { mau: DO, day: 2.4 }).doan(I, K, { mau: DO, day: 2.4 }).doan(K, A, { mau: DO, day: 2.4 })
  vuong(h, H, A, K)
  gach(h, A, H, 1); gach(h, H, I, 1); gach(h, B, H, 2); gach(h, H, K, 2)
  tenNen(h); h.diem(H, 'H', { huong: 220 }).diem(I, 'I', { huong: -90 }).diem(K, 'K', { huong: -60 })
  return h.svg([10, 12, 320, I[1] + 8], 380, [160, 130], 15)
}

// c) AK ⊥ IC — K trực tâm △AIC: hai đường cao IK (tới AC) và CK; AK kéo tới IC tô đỏ, góc vuông đỏ
function yC() {
  const h = boHinh({ mau: XANH }); nen(h)
  h.doan(H, I).doan(A, B).doan(B, I)
  h.doan(I, C, { day: 2 }).doan(A, I, { day: 2 })
  h.doan(I, K).doan(K, P, { mau: DO, dut: true, day: 1.8 })
  vuong(h, P, A, I, DO); vuong(h, H, A, K)
  h.doan(A, Q, { mau: DO, day: 2.4 }); vuong(h, Q, A, C, DO)
  tenNen(h); h.diem(H, 'H', { huong: 220 }).diem(I, 'I', { huong: -90 }).diem(K, 'K', { huong: -30 })
  return h.svg([10, 12, 320, I[1] + 8], 380, [160, 130], 15)
}

export const HINH = { HHC017234: yA(), HHC017235: yB(), HHC017236: yC() }
