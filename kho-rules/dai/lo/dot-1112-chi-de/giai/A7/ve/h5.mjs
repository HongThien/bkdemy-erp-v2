// Hình giải khúc h5 (A7-HK1): Đề ôn tập số 2, Câu 14.
import { boHinh } from '../../../../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const gach = (h, p, q, n = 1, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}

function cau14() {
  // Tam giác nhọn ⇒ A ở trên, BC nằm ngang (quy chuẩn hướng 23/11).
  const S = 40, ox = 30, oy = 145
  const P = ([x, y]) => [ox + S * x, oy - S * y]
  const Am = [1.6, 3], Bm = [0, 0], Cm = [5, 0]
  const Mm = [(Am[0] + Cm[0]) / 2, (Am[1] + Cm[1]) / 2]           // M trung điểm AC
  const Dm = [2 * Mm[0] - Bm[0], 2 * Mm[1] - Bm[1]]               // MD = MB, D trên tia đối tia MB
  const Nm = [2 * Cm[0] - Dm[0], 2 * Cm[1] - Dm[1]]               // C trung điểm DN
  const A = P(Am), B = P(Bm), C = P(Cm), M = P(Mm), D = P(Dm), N = P(Nm)
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(B, D).doan(D, N).doan(B, N)
  gach(h, A, M, 1); gach(h, M, C, 1); gach(h, B, M, 2); gach(h, M, D, 2); gach(h, D, C, 3); gach(h, C, N, 3)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: 10 }).diem(M, 'M', { huong: 150 }).diem(D, 'D', { huong: 20 }).diem(N, 'N', { huong: -90 })
  return h.svg([0, 0, 320, 290], 400, [160, 145], 16)
}

export const HINH = { 'g-h5-d2-14': cau14() }
