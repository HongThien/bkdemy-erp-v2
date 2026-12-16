// Hình riêng từng ý — HHB000957 (△ABC vuông tại A, AB < AC; M trung điểm BC; E, F hình chiếu của M lên AC, AB; D trung điểm MC; H = AM ∩ EF; FI ⊥ ED).
// Luật như sổ tay (spec-so-tay-kien-thuc §4): hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt;
// tên điểm do scripts/anh/nhan_khong_de.mjs chọn chỗ (không đè đường). Toạ độ dựng từ hình học thật.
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
const giao = (p1, p2, p3, p4) => {
  const d1 = [p2[0] - p1[0], p2[1] - p1[1]], d2 = [p4[0] - p3[0], p4[1] - p3[1]]
  const t = ((p3[0] - p1[0]) * d2[1] - (p3[1] - p1[1]) * d2[0]) / (d1[0] * d2[1] - d1[1] * d2[0])
  return [p1[0] + d1[0] * t, p1[1] + d1[1] * t]
}
const chan = (p, q1, q2) => { const u = donVi(q1, q2), t = (p[0] - q1[0]) * u[0] + (p[1] - q1[1]) * u[1]; return [q1[0] + u[0] * t, q1[1] + u[1] * t] }
const goc = (c, p) => Math.atan2(p[1] - c[1], p[0] - c[0])        // góc màn hình (y xuống) của tia c→p, dùng cho h.cung

// Vuông tại A: AB đi lên 150, AC sang phải 250 (AB < AC). y màn hình hướng xuống.
const A = [40, 220], B = [40, 70], C = [290, 220]
const M = giua(B, C), F = [A[0], M[1]], E = [M[0], A[1]], H = giua(A, M), D = giua(M, C)
const I = chan(F, E, D), N = giao(F, I, A, M)
const xong = (h, y1 = 270) => h.svg([8, 40, 306, y1 - 40], 380, [140, 150], 15 * Math.max(1, 306 / 270))
const tamGiac = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }) }

// a) AFME là hình chữ nhật — tứ giác tô đỏ, góc vuông thứ tư (tại M) đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(F, M, { mau: DO, day: 2.4 }).doan(M, E, { mau: DO, day: 2.4 }).doan(E, A, { mau: DO, day: 2.4 }).doan(A, F, { mau: DO, day: 2.4 })
  vuong(h, A, F, E); vuong(h, F, A, M); vuong(h, E, A, M); vuong(h, M, F, E, DO)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: 90 }).diem(C, 'C', { huong: -20 }).diem(F, 'F', { huong: 160 })
    .diem(M, 'M', { huong: 50 }).diem(E, 'E', { huong: -60 })
  return xong(h, 252)
}

// b) AHDC là hình thang cân — tứ giác tô đỏ; HD ∥ AC (đường trung bình của △MAC); hai góc kề đáy AC đánh dấu
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(F, M).doan(M, E).doan(A, F).doan(F, E).doan(A, M)
  h.doan(A, H, { mau: DO, day: 2.4 }).doan(H, D, { mau: DO, day: 2.4 }).doan(D, C, { mau: DO, day: 2.4 }).doan(C, A, { mau: DO, day: 2.4 })
  gach(h, A, H, 1); gach(h, H, M, 1); gach(h, M, D, 2); gach(h, D, C, 2)
  for (const r of [26, 32]) { h.cung(A, r, goc(A, C), goc(A, M), { mau: DO, day: 1.5 }); h.cung(C, r, goc(C, A), goc(C, M) + 2 * Math.PI, { mau: DO, day: 1.5 }) }
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: 90 }).diem(C, 'C', { huong: -20 }).diem(F, 'F', { huong: 160 })
    .diem(M, 'M', { huong: 50 }).diem(E, 'E', { huong: -60 }).diem(H, 'H', { huong: 110 }).diem(D, 'D', { huong: 50 })
  return xong(h, 252)
}

// c) △AIM vuông tại I, AM phân giác ∠IAB — AI, IM đỏ (góc vuông tại I đỏ); HI = HF = HE = HA = HM (gạch, HI đỏ);
//    FI ⊥ AM tại N; ∠FHA = ∠IHA (cung xanh); ∠BAM = ∠MAI (hai cung đỏ)
const cungNho = (h, c, p, q, r, mau = XANH) => { const a = goc(c, p); let d = goc(c, q) - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; h.cung(c, r, a, a + d, { mau, day: 1.5 }) }
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(F, M).doan(M, E).doan(A, F).doan(F, E).doan(E, D).doan(E, I).doan(F, I).doan(A, M)
  h.doan(H, I, { mau: DO, day: 2 }).doan(A, I, { mau: DO, day: 2.4 }).doan(I, M, { mau: DO, day: 2.4 })
  vuong(h, I, A, M, DO); vuong(h, N, M, F)
  gach(h, H, F, 1); gach(h, H, E, 1); gach(h, H, A, 1); gach(h, H, M, 1); gach(h, H, I, 1, DO)
  cungNho(h, H, F, A, 14); cungNho(h, H, A, I, 14)
  for (const r of [26, 32]) { h.cung(A, r, goc(A, B), goc(A, M), { mau: DO, day: 1.5 }); h.cung(A, r, goc(A, M), goc(A, I), { mau: DO, day: 1.5 }) }
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: 90 }).diem(C, 'C', { huong: -20 }).diem(F, 'F', { huong: 160 })
    .diem(M, 'M', { huong: 50 }).diem(E, 'E', { huong: -60 }).diem(D, 'D', { huong: 50 }).diem(I, 'I', { huong: -90 })
    .diem(N, 'N', { huong: 120 }).diem(H, 'H', { huong: 60 })
  return xong(h, 290)
}

export const HINH = { HHC017265: yA(), HHC017266: yB(), HHC017267: yC() }
