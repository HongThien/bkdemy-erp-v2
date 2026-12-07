// Hình riêng từng ý — HHB001034 (tam giác ABC vuông tại A, AB<AC, đường cao AH; E, F, M trung điểm AB, AC, BC;
// N đối xứng H qua F; D trên tia đối tia EM với ED = EM).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const chan = (p, a, b) => { const u = donVi(a, b), t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]; return [a[0] + u[0] * t, a[1] + u[1] * t] }
const doiXung = (p, o) => [2 * o[0] - p[0], 2 * o[1] - p[1]]

// AB = 130, AC = 230 px (AB < AC); y màn hình hướng xuống
const A = [120, 200], B = [120, 70], C = [350, 200]
const H = chan(A, B, C), E = giua(A, B), F = giua(A, C), M = giua(B, C)
const N = doiXung(H, F), D = doiXung(M, E)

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
  return h.svg([x0, y0, w, hh], 380, [x0 + w / 2, y0 + hh / 2], 15 * Math.max(1, w / 300))
}
const tamGiac = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, A, { day: 2 }); vuong(h, A, B, C) }

// a) AHCN là hình chữ nhật — tứ giác đỏ, góc vuông tại H đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, H, { mau: DO, day: 2.4 }).doan(H, C, { mau: DO, day: 2.4 }).doan(C, N, { mau: DO, day: 2.4 }).doan(N, A, { mau: DO, day: 2.4 })
  h.doan(H, N)
  vuong(h, H, A, C, DO)
  gach(h, A, F, 2); gach(h, F, C, 2); gach(h, H, F, 3); gach(h, F, N, 3)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: 90 }).diem(C, 'C', { huong: -20 }).diem(H, 'H', { huong: 60 })
    .diem(F, 'F', { huong: -120 }).diem(N, 'N', { huong: -90 })
  return xong(h, [A, B, C, N])
}

// b) ADBM là hình bình hành — tứ giác đỏ
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, D, { mau: DO, day: 2.4 }).doan(D, B, { mau: DO, day: 2.4 }).doan(B, M, { mau: DO, day: 2.4 }).doan(M, A, { mau: DO, day: 2.4 })
  h.doan(D, M)
  gach(h, A, E, 1); gach(h, E, B, 1); gach(h, D, E, 2); gach(h, E, M, 2); gach(h, B, M, 3); gach(h, M, C, 3)
  h.diem(A, 'A', { huong: -90 }).diem(B, 'B', { huong: 90 }).diem(C, 'C', { huong: -20 }).diem(E, 'E', { huong: 45 })
    .diem(M, 'M', { huong: 45 }).diem(D, 'D', { huong: 180 })
  return xong(h, [A, B, C, D])
}

// c) HE ⊥ HF — HE, HF và góc vuông tại H đỏ; EF (đường phụ, cạnh chung) đỏ nét đứt
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, H)   // không đặt dấu vuông AHC: trùng chỗ dấu vuông đỏ EHF
  h.doan(E, F, { mau: DO, dut: true, day: 1.8 })
  h.doan(H, E, { mau: DO, day: 2.4 }).doan(H, F, { mau: DO, day: 2.4 })
  vuong(h, H, E, F, DO)
  gach(h, A, E, 1); gach(h, E, B, 1); gach(h, A, F, 2); gach(h, F, C, 2)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: 90 }).diem(C, 'C', { huong: -20 }).diem(H, 'H', { huong: 60 })
    .diem(E, 'E', { huong: 180 }).diem(F, 'F', { huong: -90 })
  return xong(h, [A, B, C])
}

export const HINH = { HHC017524: yA(), HHC017525: yB(), HHC017526: yC() }
