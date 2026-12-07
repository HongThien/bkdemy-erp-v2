// Hình riêng từng ý — HHB001055 (tam giác ABC vuông tại A, AB < AC; E trung điểm BC; EF ⊥ AB, ED ⊥ AC; K: D trung điểm EK;
// O = AE ∩ DF; EM ⊥ AK). Luật như sổ tay: điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const chan = (p, a, b) => { const u = donVi(a, b), t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]; return [a[0] + u[0] * t, a[1] + u[1] * t] }

// A góc vuông dưới trái, B bên phải (AB = 130), C phía trên (AC = 240) — AB < AC rõ
const A = [110, 280], B = [240, 280], C = [110, 40]
const E = giua(B, C), F = chan(E, A, B), D = chan(E, A, C), K = [2 * D[0] - E[0], 2 * D[1] - E[1]]
const O = giua(A, E), M = chan(E, A, K)

const vuong = (h, p, q1, q2, mau = XANH, k = 11) => {
  const u = donVi(p, q1), v = donVi(p, q2)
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
const xong = (h) => h.svg([18, 16, 250, 292], 330, [130, 160], 15 * Math.max(1, 250 / 270))
const tamGiac = (h) => {
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(C, A, { day: 2 })
  gach(h, B, E, 1); gach(h, E, C, 1)
}
const tenGoc = (h) => h.diem(A, 'A', { huong: -135 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 90 }).diem(E, 'E', { huong: 20 })
  .diem(F, 'F', { huong: -90 }).diem(D, 'D', { huong: 160 })

// a) ADEF là hình chữ nhật — bốn cạnh tô đỏ; ba góc vuông có sẵn
function yA() {
  const h = boHinh({ mau: XANH }); tamGiac(h)
  h.doan(A, D, { mau: DO, day: 2.4 }).doan(D, E, { mau: DO, day: 2.4 }).doan(E, F, { mau: DO, day: 2.4 }).doan(F, A, { mau: DO, day: 2.4 })
  vuong(h, A, B, C); vuong(h, D, E, A); vuong(h, F, A, E)
  tenGoc(h); return xong(h)
}

// b) AECK là hình thoi — bốn cạnh tô đỏ; D trung điểm AC (bước 1) và EK; EK ⊥ AC tại D
function yB() {
  const h = boHinh({ mau: XANH }); tamGiac(h)
  h.doan(E, F).doan(A, C)
  vuong(h, A, B, C); vuong(h, F, A, E); vuong(h, D, E, C)
  h.doan(A, E, { mau: DO, day: 2.4 }).doan(E, C, { mau: DO, day: 2.4 }).doan(C, K, { mau: DO, day: 2.4 }).doan(K, A, { mau: DO, day: 2.4 })
  h.doan(K, E)
  gach(h, K, D, 2); gach(h, D, E, 2); gach(h, A, D, 3); gach(h, D, C, 3)
  tenGoc(h); h.diem(K, 'K', { huong: 180 }); return xong(h)
}

// c) B, O, K thẳng hàng — đường BK qua O tô đỏ; O trung điểm AE (hình chữ nhật ADEF); ABEK là hình bình hành
function yC() {
  const h = boHinh({ mau: XANH }); tamGiac(h)
  h.doan(E, F).doan(D, E).doan(A, E).doan(D, F).doan(C, K).doan(K, A).doan(K, D)
  vuong(h, A, B, C); vuong(h, F, A, E); vuong(h, D, E, C)
  h.doan(B, K, { mau: DO, day: 2.4 })
  gach(h, A, O, 2, DO); gach(h, O, E, 2, DO)
  tenGoc(h); h.diem(K, 'K', { huong: 180 }).diem(O, 'O', { huong: -60 }); return xong(h)
}

// d) DMF vuông tại M — MD, MF và góc vuông tại M tô đỏ; MO (trung tuyến dùng trong lời giải) đỏ nét đứt
function yD() {
  const h = boHinh({ mau: XANH }); tamGiac(h)
  h.doan(E, F).doan(D, E).doan(A, E).doan(D, F).doan(C, K).doan(K, A).doan(K, D).doan(E, M)
  vuong(h, A, B, C); vuong(h, F, A, E); vuong(h, D, E, C); vuong(h, M, E, A)
  h.doan(M, O, { mau: DO, dut: true, day: 1.8 })
  h.doan(M, D, { mau: DO, day: 2.4 }).doan(M, F, { mau: DO, day: 2.4 })
  vuong(h, M, D, F, DO, 20) // lớn hơn để không chồng dấu vuông EM ⊥ AK cùng đỉnh M
  tenGoc(h); h.diem(K, 'K', { huong: 180 }).diem(O, 'O', { huong: -20 }).diem(M, 'M', { huong: 200 }); return xong(h)
}

export const HINH = { HHC017588: yA(), HHC017589: yB(), HHC017590: yC(), HHC017591: yD() }
