// Hình riêng từng ý — HHB001038 (tam giác nhọn ABC, đường cao BD, CE; DF ⊥ AB tại F; EG ⊥ AC tại G).
// Tam giác nhọn lệch rõ (không cân). Điều vừa chứng minh tô ĐỎ.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const chan = (p, a, b) => { const u = donVi(a, b), t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]; return [a[0] + u[0] * t, a[1] + u[1] * t] }

const A = [130, 26], B = [28, 236], C = [302, 236]
const D = chan(B, A, C), E = chan(C, A, B), F = chan(D, A, B), G = chan(E, A, C)

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 11
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const xong = (h) => h.svg([8, 4, 314, 252], 380, [165, 130], 15 * 314 / 270)
const ten = (h) => h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 })
  .diem(D, 'D', { huong: 0 }).diem(E, 'E', { huong: 180 }).diem(F, 'F', { huong: 180 }).diem(G, 'G', { huong: 0 })

// a) AD·AE = AB·AG = AC·AF — hai cặp song song dùng trong lời giải: EG ∥ BD, DF ∥ CE (EG, DF tô đỏ)
function yA() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(B, D).doan(C, E)
  h.doan(E, G, { mau: DO, day: 2.2 }).doan(D, F, { mau: DO, day: 2.2 })
  vuong(h, D, C, B); vuong(h, E, B, C); vuong(h, F, B, D, DO); vuong(h, G, C, E, DO)
  ten(h); return xong(h)
}

// b) FG ∥ BC — FG đỏ
function yB() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(B, D).doan(C, E).doan(E, G).doan(D, F)
  h.doan(F, G, { mau: DO, day: 2.4 })
  vuong(h, D, C, B); vuong(h, E, B, C); vuong(h, F, B, D); vuong(h, G, C, E)
  ten(h); return xong(h)
}

export const HINH = { HHC017536: yA(), HHC017537: yB() }
