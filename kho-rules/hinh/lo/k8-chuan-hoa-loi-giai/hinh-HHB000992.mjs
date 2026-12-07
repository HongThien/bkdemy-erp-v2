// Hình riêng từng ý — HHB000992 (hình vuông ABCD tâm O, E trung điểm AB; DE cắt AC tại F; BF cắt CD tại I; H trung điểm AI;
// CH cắt BD, AD tại L, G; GO cắt DF tại J; N trung điểm AD; Y đối xứng của I qua O).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ toán (y hướng lên): A(0;1) B(1;1) C(1;0) D(0;0); O(0,5;0,5); E(0,5;1); F = DE ∩ AC = (1/3;2/3);
// I = BF ∩ CD = (−1;0); N = (0;0,5); H = trung điểm AI = (−0,5;0,5); L = CH ∩ BD = (0,25;0,25); G = CH ∩ AD = (0;1/3);
// J = DE ∩ IO = (0,2;0,4); Y = đối xứng của I qua O = (2;1)
const SC = 100, X0 = 120, Y0 = 130
const pt = (x, y) => [X0 + SC * x, Y0 - SC * y]
const A = pt(0, 1), B = pt(1, 1), C = pt(1, 0), D = pt(0, 0), O = pt(0.5, 0.5), E = pt(0.5, 1), F = pt(1 / 3, 2 / 3), I = pt(-1, 0), N = pt(0, 0.5)
const H = pt(-0.5, 0.5), L = pt(0.25, 0.25), G = pt(0, 1 / 3), J = pt(0.2, 0.4), Y = pt(2, 1)

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 9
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
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const vuongABCD = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, D, { day: 2 }).doan(D, A, { day: 2 }) }
const nhanChung = (h, ten) => {
  const huong = { A: 120, B: 60, C: -45, D: -90, E: 90, F: 30, I: 225, N: 180, O: 0, H: 120, L: -20, G: 180, J: 75, Y: 20 }
  for (const [k, p] of Object.entries({ A, B, C, D, E, F, I, N, O, H, L, G, J, Y })) if (ten.includes(k)) h.diem(p, k, { huong: huong[k] })
}

// a) D là trung điểm IC — DI, DC đỏ gạch bằng nhau; F trọng tâm △ABD ⇒ BF qua trung điểm N của AD
function yA() {
  const h = boHinh({ mau: XANH })
  vuongABCD(h)
  h.doan(D, E, { day: 2 }).doan(A, C, { day: 2 }).doan(B, I, { day: 2 }).doan(I, D, { day: 2 })
  h.doan(I, D, { mau: DO, day: 2.6 }).doan(D, C, { mau: DO, day: 2.6 })
  gach(h, I, D, 2, DO); gach(h, D, C, 2, DO); gach(h, A, E, 1); gach(h, E, B, 1); gach(h, A, N, 3); gach(h, N, D, 3)
  vuong(h, A, B, D)
  nhanChung(h, 'ABCDEFIN')
  return xong(h, [I, A, B, C, D])
}

// b) ABDI là hình bình hành — AB, BD, DI, IA đỏ; hai đường chéo AD, BI cắt nhau tại trung điểm N
function yB() {
  const h = boHinh({ mau: XANH })
  vuongABCD(h)
  h.doan(B, I, { day: 2 }).doan(I, D, { day: 2 })
  h.doan(A, B, { mau: DO, day: 2.6 }).doan(B, D, { mau: DO, day: 2.6 }).doan(D, I, { mau: DO, day: 2.6 }).doan(I, A, { mau: DO, day: 2.6 })
  gach(h, A, N, 2); gach(h, N, D, 2); gach(h, B, N, 3); gach(h, N, I, 3)
  nhanChung(h, 'ABCDIN')
  return xong(h, [I, A, B, C, D])
}

// c) L là trung điểm OD — OL, LD đỏ; O, D, H là trung điểm AC, CI, AI; OD ∥ AI
function yC() {
  const h = boHinh({ mau: XANH })
  vuongABCD(h)
  h.doan(A, C, { day: 2 }).doan(B, D, { day: 2 }).doan(D, I, { day: 2 }).doan(A, I, { day: 2 }).doan(C, H, { day: 2 })
  h.doan(O, L, { mau: DO, day: 2.6 }).doan(L, D, { mau: DO, day: 2.6 })
  gach(h, O, L, 2, DO); gach(h, L, D, 2, DO); gach(h, A, O, 3); gach(h, O, C, 3); gach(h, I, D, 1); gach(h, D, C, 1); gach(h, A, H, 4); gach(h, H, I, 4)
  nhanChung(h, 'ABCDIOHL')
  return xong(h, [I, A, B, C, D])
}

// d) A, J, L thẳng hàng — AL đỏ qua J; I, G, O, J cùng nằm trên IO; đường phụ Y đối xứng I qua O, EY ∥ DI (đỏ nét đứt)
function yD() {
  const h = boHinh({ mau: XANH })
  vuongABCD(h)
  h.doan(D, I, { day: 2 }).doan(A, I, { day: 2 }).doan(C, H, { day: 2 }).doan(B, D, { day: 2 }).doan(A, C, { day: 2 }).doan(D, E, { day: 2 })
  h.doan(I, O, { day: 2 })
  h.doan(O, Y, { mau: DO, dut: true, day: 1.8 }).doan(B, Y, { mau: DO, dut: true, day: 1.8 })
  h.doan(A, L, { mau: DO, day: 2.6 })
  gach(h, A, E, 1); gach(h, E, B, 1); gach(h, I, D, 2); gach(h, D, C, 2)
  nhanChung(h, 'ABCDEIOLGJYH')
  return xong(h, [I, A, B, C, D, Y])
}

export const HINH = { HHC017380: yA(), HHC017381: yB(), HHC017382: yC(), HHC017383: yD() }
