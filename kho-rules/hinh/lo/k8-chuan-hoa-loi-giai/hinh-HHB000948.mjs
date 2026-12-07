// Hình riêng từng ý — HHB000948 (tòa nhà AB, D ∈ AB, E ∈ AC, DE ∥ BC; AE=1,5; EC=21; AD=3,2).
// Hình vẽ theo tỉ lệ thuận tiện đọc (không theo đúng số đo); DE ∥ BC dựng đúng. Điều cần tính tô ĐỎ.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]

const A = [60, 230], B = [60, 30], C = [270, 230]
const t = 0.3
const D = [A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])], E = [A[0] + t * (C[0] - A[0]), A[1] + t * (C[1] - A[1])]

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 11
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const xong = (h) => h.svg([8, 12, 292, 240], 340, [150, 135], 16)
const diem = (h) => h.diem(A, 'A', { huong: 215 }).diem(B, 'B', { huong: 120 }).diem(C, 'C', { huong: -20 }).diem(D, 'D', { huong: 180 }).diem(E, 'E', { huong: -90 })

// 1) DB = 44,8; AB = 48 — cả AB (kết quả) tô đỏ
function y1() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(D, E, { day: 2 })
  h.doan(A, B, { mau: DO, day: 2.8 })
  vuong(h, A, B, C)
  diem(h)
  h.ten(giua(A, D), '3,2', { huong: 180, nghieng: false }).ten(giua(D, B), '44,8', { huong: 180, nghieng: false })
  h.ten(giua(A, E), '1,5', { huong: -90, nghieng: false }).ten(giua(E, C), '21', { huong: -90, nghieng: false })
  h.ten(giua(A, B), '48', { mau: DO, huong: 0, nghieng: false })
  return xong(h)
}

// 2) quãng đường nhân viên đi = DB = 44,8 m — DB tô đỏ
function y2() {
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(D, E, { day: 2 })
  h.doan(D, B, { mau: DO, day: 2.8 })
  vuong(h, A, B, C)
  diem(h)
  h.ten(giua(D, B), '44,8 m', { mau: DO, huong: 0, nghieng: false })
  return xong(h)
}

export const HINH = { HHC017240: y1(), HHC017241: y2() }
