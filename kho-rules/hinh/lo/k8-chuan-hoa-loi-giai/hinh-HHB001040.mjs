// Hình riêng từng ý — HHB001040 (tam giác ABC nhọn, đường cao AH; HE ⊥ AB, HF ⊥ AC; M đối xứng H qua E, N đối xứng H qua F; I trung điểm MN).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const chan = (p, a, b) => { const u = donVi(a, b), t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]; return [a[0] + u[0] * t, a[1] + u[1] * t] }
const doiXung = (p, o) => [2 * o[0] - p[0], 2 * o[1] - p[1]]

// tam giác nhọn, lệch rõ (BH = 100, HC = 190); y màn hình hướng xuống
const A = [140, 60], B = [40, 260], C = [330, 260]
const H = chan(A, B, C), E = chan(H, A, B), F = chan(H, A, C)
const M = doiXung(H, E), N = doiXung(H, F), I = giua(M, N)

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
const xong = (h, ds) => {
  const xs = ds.map((p) => p[0]), ys = ds.map((p) => p[1]), le = 28
  const x0 = Math.min(...xs) - le, y0 = Math.min(...ys) - le, w = Math.max(...xs) - x0 + le, hh = Math.max(...ys) - y0 + le
  return h.svg([x0, y0, w, hh], 400, [x0 + w / 2, y0 + hh / 2], 15 * Math.max(1, w / 300))
}
// giả thiết chung: tam giác, đường cao AH, HM ⊥ AB tại E, HN ⊥ AC tại F, gạch trung điểm
const nen = (h) => {
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, A, { day: 2 }).doan(A, H).doan(H, M).doan(H, N)
  vuong(h, H, A, C); vuong(h, E, H, A); vuong(h, F, H, A)
  gach(h, H, E, 1); gach(h, E, M, 1); gach(h, H, F, 2); gach(h, F, N, 2)
}
const ten = (h) => h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 225 }).diem(C, 'C', { huong: -45 }).diem(H, 'H', { huong: -90 })
  .diem(E, 'E', { huong: 200 }).diem(F, 'F', { huong: 0 }).diem(M, 'M', { huong: 150 }).diem(N, 'N', { huong: 0 })
const KHUNG = [A, B, C, M, N]

// a) tam giác AMN cân tại A — AM, AN đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(M, N)
  h.doan(A, M, { mau: DO, day: 2.4 }).doan(A, N, { mau: DO, day: 2.4 })
  ten(h)
  return xong(h, KHUNG)
}

// b) MN ∥ EF — MN và EF đỏ
function yB() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(A, M).doan(A, N)
  h.doan(M, N, { mau: DO, day: 2.4 }).doan(E, F, { mau: DO, day: 2.4 })
  ten(h)
  return xong(h, KHUNG)
}

// c) AI ⊥ EF — AI đỏ, góc vuông tại giao của AI với MN đỏ
function yC() {
  const h = boHinh({ mau: XANH })
  nen(h)
  h.doan(A, M).doan(A, N).doan(M, N).doan(E, F)
  h.doan(A, I, { mau: DO, day: 2.4 })
  vuong(h, I, A, N, DO)
  gach(h, M, I, 3); gach(h, I, N, 3)
  ten(h); h.diem(I, 'I', { huong: -60 })
  return xong(h, KHUNG)
}

export const HINH = { HHC017541: yA(), HHC017542: yB(), HHC017543: yC() }
