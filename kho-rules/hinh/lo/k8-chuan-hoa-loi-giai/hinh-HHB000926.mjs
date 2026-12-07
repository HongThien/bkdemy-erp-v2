// Hình riêng từng ý — HHB000926 (△ABC vuông tại A, AB < AC, đường cao AH; HM ⊥ AB, HN ⊥ AC; I trung điểm HC, K đối xứng A qua I).
// Luật như sổ tay (spec-so-tay-kien-thuc §4): hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt;
// tên điểm do scripts/anh/nhan_khong_de.mjs chọn chỗ (không đè đường). Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const chan = (p, a, b) => { const u = donVi(a, b), t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]; return [a[0] + u[0] * t, a[1] + u[1] * t] }
const giao = (p1, p2, q1, q2) => {
  const d = (p2[0] - p1[0]) * (q2[1] - q1[1]) - (p2[1] - p1[1]) * (q2[0] - q1[0])
  const t = ((q1[0] - p1[0]) * (q2[1] - q1[1]) - (q1[1] - p1[1]) * (q2[0] - q1[0])) / d
  return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])]
}

// A góc trái dưới; AB = 2 đơn vị (ngang), AC = 3 đơn vị (đứng); y màn hình hướng xuống
const S = 72, X0 = 60, Y0 = 250
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const A = pt(0, 0), B = pt(2, 0), C = pt(0, 3)
const H = chan(A, B, C), M = chan(H, A, B), N = chan(H, A, C)
const I = giua(H, C), K = [2 * I[0] - A[0], 2 * I[1] - A[1]], O = giua(A, H)
const P = chan(A, M, N), G = giao(A, P, B, C)

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 10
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
const xong = (h, ps) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 330, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const tam = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, A, { day: 2 }).doan(A, H) }

// a) AMHN là hình chữ nhật — bốn cạnh tô đỏ, góc vuông đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(A, M, { mau: DO, day: 2.4 }).doan(M, H, { mau: DO, day: 2.4 }).doan(H, N, { mau: DO, day: 2.4 }).doan(N, A, { mau: DO, day: 2.4 })
  vuong(h, A, B, C, DO); vuong(h, M, A, H, DO); vuong(h, N, A, H, DO); vuong(h, H, M, N, DO)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 90 }).diem(H, 'H', { huong: 30 })
    .diem(M, 'M', { huong: -90 }).diem(N, 'N', { huong: 180 })
  return xong(h, [A, B, C])
}

// b) AC ∥ HK — HK tô đỏ; I trung điểm HC và AK (gạch)
function yB() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(A, K, { day: 2 }).doan(H, K, { mau: DO, day: 2.4 }).doan(K, C, { day: 2 })
  gach(h, H, I, 1); gach(h, I, C, 1); gach(h, A, I, 2); gach(h, I, K, 2)
  vuong(h, H, A, B)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 150 }).diem(H, 'H', { huong: -30 })
    .diem(I, 'I', { huong: 0 }).diem(K, 'K', { huong: 40 })
  return xong(h, [A, B, C, K])
}

// c) G là trung điểm BC — GB = GC gạch đỏ; AG ⊥ MN tại P; AH, MN cắt nhau tại O
function yC() {
  const h = boHinh({ mau: XANH })
  tam(h)
  h.doan(H, M).doan(H, N).doan(M, N, { day: 2 }).doan(A, G, { day: 2 })
  vuong(h, A, B, C); vuong(h, P, A, N)
  h.doan(B, G, { mau: DO, day: 2.6 }).doan(G, C, { mau: DO, day: 2.6 })
  gach(h, B, G, 2, DO); gach(h, G, C, 2, DO)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 90 }).diem(H, 'H', { huong: 30 })
    .diem(M, 'M', { huong: -90 }).diem(N, 'N', { huong: 180 }).diem(G, 'G', { huong: 40 }).diem(P, 'P', { huong: 100 }).diem(O, 'O', { huong: -60 })
  return xong(h, [A, B, C])
}

export const HINH = { HHC017175: yA(), HHC017176: yB(), HHC017177: yC() }
