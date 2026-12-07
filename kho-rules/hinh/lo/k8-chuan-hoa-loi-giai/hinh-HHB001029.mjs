// Hình riêng từng ý — HHB001029 (hình vuông ABCD; E ∈ DC; F trên tia đối của tia BC, BF = DE; I trung điểm EF; K đối xứng A qua I).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt. Toạ độ dựng từ hình học thật.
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

// Hình vuông cạnh 160; DE = BF = 56 (E ≠ trung điểm DC để hình không đặc biệt).
const A = [40, 200], B = [200, 200], C = [200, 40], D = [40, 40]
const E = [96, 40], F = [200, 256], I = giua(E, F), K = [2 * I[0] - A[0], 2 * I[1] - A[1]], O = giua(A, C)
const xong = (h, w = 226) => h.svg([8, 8, w, 282], 340, [130, 150], 16 * w / 286)
const vuongHinh = (h) => { h.doan(A, B).doan(B, C).doan(C, D).doan(D, A).doan(B, F) }

// a) △AEF vuông cân tại A — AE, EF, FA đỏ; AE = AF (3 gạch đỏ), ∠EAF vuông đỏ; AD = AB (2 gạch), DE = BF (1 gạch)
function yA() {
  const h = boHinh({ mau: XANH })
  vuongHinh(h)
  h.doan(A, E, { mau: DO, day: 2.4 }).doan(E, F, { mau: DO, day: 2.4 }).doan(F, A, { mau: DO, day: 2.4 })
  gach(h, A, D, 2); gach(h, A, B, 2, XANH, 0.3); gach(h, D, E, 1); gach(h, B, F, 1)
  gach(h, A, E, 3, DO, 0.65); gach(h, A, F, 3, DO, 0.65)
  vuong(h, A, E, F, DO); vuong(h, D, A, E); vuong(h, B, A, F)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: 20 }).diem(C, 'C', { huong: 20 }).diem(D, 'D', { huong: 150 })
    .diem(E, 'E', { huong: 90 }).diem(F, 'F', { huong: -60 })
  return xong(h)
}

// b) I thuộc BD — BD đỏ; IA = IC (đỏ) cùng bằng ½EF = IE = IF; AC (nét đứt) ⊥ BD tại O
function yB() {
  const h = boHinh({ mau: XANH })
  vuongHinh(h)
  h.doan(A, E).doan(E, F).doan(F, A)
  h.doan(B, D, { mau: DO, day: 2.4 })
  h.doan(A, C, { dut: true }).doan(I, A, { mau: DO, dut: true, day: 1.8 }).doan(I, C, { mau: DO, dut: true, day: 1.8 })
  gach(h, I, A, 2, DO, 0.55); gach(h, I, C, 2, DO, 0.55); gach(h, I, E, 2, XANH, 0.5); gach(h, I, F, 2, XANH, 0.5)
  vuong(h, A, E, F); vuong(h, C, D, B)
  vuong(h, O, A, B)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: 20 }).diem(C, 'C', { huong: 20 }).diem(D, 'D', { huong: 150 })
    .diem(E, 'E', { huong: 90 }).diem(F, 'F', { huong: -60 }).diem(I, 'I', { huong: -30 }).diem(O, 'O', { huong: 120 })
  return xong(h)
}

// c) AEKF là hình vuông — tứ giác AEKF đỏ; hai đường chéo AK, EF cắt nhau tại trung điểm I; ∠EAF vuông, AE = AF
function yC() {
  const h = boHinh({ mau: XANH })
  vuongHinh(h)
  h.doan(A, E, { mau: DO, day: 2.4 }).doan(E, K, { mau: DO, day: 2.4 }).doan(K, F, { mau: DO, day: 2.4 }).doan(F, A, { mau: DO, day: 2.4 })
  h.doan(A, K).doan(E, F)
  gach(h, A, I, 3); gach(h, I, K, 3); gach(h, E, I, 2); gach(h, I, F, 2)
  gach(h, A, E, 1, DO, 0.65); gach(h, A, F, 1, DO, 0.65)
  vuong(h, A, E, F, DO)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: 20 }).diem(C, 'C', { huong: 20 }).diem(D, 'D', { huong: 150 })
    .diem(E, 'E', { huong: 90 }).diem(F, 'F', { huong: -60 }).diem(I, 'I', { huong: -100 }).diem(K, 'K', { huong: 20 })
  return xong(h, 286)
}

export const HINH = { HHC017511: yA(), HHC017512: yB(), HHC017513: yC() }
