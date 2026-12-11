// Hình giải khúc h4 (A7-HK1): Câu 54, 55, 63, 64, 65, Đề 1 Câu 17. Một câu một hình, đủ điểm của cả bài.
import { boHinh } from '../../../../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const dai = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1])
const gach = (h, p, q, n = 1, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
// dấu × cho nhóm đoạn bằng nhau thứ tư
const cheo = (h, p, q, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]], k = 4
  for (const s of [1, -1]) {
    const w = [(u[0] + s * v[0]) / Math.SQRT2, (u[1] + s * v[1]) / Math.SQRT2]
    h.doan([m[0] - w[0] * k, m[1] - w[1] * k], [m[0] + w[0] * k, m[1] + w[1] * k], { mau, day: 1.3 })
  }
}
const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 10
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
// cung đánh dấu góc tại o giữa hai hướng p, q (toạ độ màn hình), bán kính r
const cungGoc = (h, o, p, q, r, mau = XANH) => {
  const a1 = Math.atan2(p[1] - o[1], p[0] - o[0]), a2 = Math.atan2(q[1] - o[1], q[0] - o[0])
  let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI
  h.cung(o, r, a1, a1 + d, { mau, day: 1.3 })
}
const giao = (p, q, r, s) => {
  const d = (q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0])
  const t = ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / d
  return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
}

// ---------- Câu 54 ----------
function cau54() {
  const S = 50, ox = 85, oy = 135
  const P = (x, y) => [ox + S * x, oy - S * y]
  const H = P(0, 0), A = P(0, 2.4), K = P(0, -2.4), B = P(-1.4, 0), C = P(2.8, 0), E = P(0.7, 0), D = P(1.4, -2.4), N = P(0.7, -2.4)
  const I = giao(B, D, C, K)
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(A, C, { day: 2 }).doan(B, C, { day: 2 }).doan(A, K).doan(A, D).doan(B, D).doan(C, K).doan(K, D)
  vuong(h, H, A, C)
  gach(h, A, H, 1); gach(h, H, K, 1); gach(h, B, E, 2); gach(h, E, C, 2); gach(h, A, E, 3); gach(h, E, D, 3); cheo(h, K, N); cheo(h, N, D)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: 20 }).diem(H, 'H', { huong: 130 }).diem(E, 'E', { huong: -60 })
    .diem(K, 'K', { huong: 250 }).diem(D, 'D', { huong: -20 }).diem(N, 'N', { huong: -90 }).diem(I, 'I', { huong: 160 })
  return h.svg([-10, 0, 295, 295], 400, [150, 140], 16)
}

// ---------- Câu 55 ----------
function cau55() {
  const S = 55, ox = 140, oy = 15
  // M = (0,0) ở màn hình (ox, oy+2.2S); trục y hướng lên
  const P = (x, y) => [ox + S * x, oy + S * (2.2 - y)]
  const A = P(0, 2.2), B = P(-1, 0), C = P(1, 0), M = P(0, 0), D = P(-2, 0), E = P(2, 0)
  // chân đường vuông góc (toạ độ toán học → màn hình)
  const chan = (X, U, V) => { const u = [V[0] - U[0], V[1] - U[1]], t = ((X[0] - U[0]) * u[0] + (X[1] - U[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1]); return [U[0] + u[0] * t, U[1] + u[1] * t] }
  const H = chan(B, A, D), K = chan(C, A, E)
  const N = giao(B, H, C, K)
  const h = boHinh({ mau: XANH })
  h.doan(D, E, { day: 2 }).doan(A, D, { day: 2 }).doan(A, E, { day: 2 }).doan(A, B, { day: 2 }).doan(A, C, { day: 2 }).doan(A, M).doan(H, N).doan(K, N)
  vuong(h, H, A, B); vuong(h, K, A, C)
  gach(h, A, B, 1); gach(h, A, C, 1); gach(h, D, B, 2); gach(h, C, E, 2); gach(h, B, M, 3); gach(h, M, C, 3)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: -90 }).diem(C, 'C', { huong: -90 }).diem(D, 'D', { huong: 200 }).diem(E, 'E', { huong: -20 })
    .diem(M, 'M', { huong: -60 }).diem(H, 'H', { huong: 150 }).diem(K, 'K', { huong: 30 }).diem(N, 'N', { huong: -90 })
  return h.svg([0, 0, 290, 215], 400, [145, 105], 16)
}

// ---------- Câu 63 ----------
function cau63() {
  const S = 52, ox = 40, oy = 110
  const P = (x, y) => [ox + S * x, oy - S * y]
  const A = P(0, 0), B = P(0, 1.8), C = P(4.4, 0), M = P(2.2, 0), D = P(4.4, -1.8), X = P(4.4, -2.6)
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(A, C, { day: 2 }).doan(C, X, { day: 2 }).doan(B, M).doan(M, D)
  vuong(h, A, B, C); vuong(h, C, A, D)
  gach(h, A, M, 1); gach(h, M, C, 1); gach(h, A, B, 2); gach(h, C, D, 2)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: 120 }).diem(C, 'C', { huong: 45 }).diem(M, 'M', { huong: 90 }).diem(D, 'D', { huong: 0 }).diem(X, 'x', { huong: -60 })
  return h.svg([0, -5, 300, 235], 400, [150, 105], 16)
}

// ---------- Câu 64 ----------
function cau64() {
  const S = 48, ox = 25, oy = 205
  const P = (x, y) => [ox + S * x, oy - S * y]
  const A = P(0, 0), B = P(3.2, 0), D = P(1.0, 2.0), C = P(4.2, 2.0), O = P(2.1, 1.0), M = P(6.4, 0), N = P(2.0, 4.0)
  const h = boHinh({ mau: XANH })
  h.doan(A, M, { day: 2 }).doan(A, N, { day: 2 }).doan(B, C).doan(C, D).doan(A, C).doan(B, D).doan(C, M).doan(C, N)
  gach(h, A, O, 1); gach(h, O, C, 1); gach(h, B, O, 2); gach(h, O, D, 2); gach(h, A, B, 3); gach(h, B, M, 3); cheo(h, A, D); cheo(h, D, N)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -90 }).diem(C, 'C', { huong: 20 }).diem(D, 'D', { huong: 160 }).diem(O, 'O', { huong: -90 }).diem(M, 'M', { huong: 0 }).diem(N, 'N', { huong: 90 })
  return h.svg([0, 0, 350, 235], 430, [160, 110], 16)
}

// ---------- Câu 65 ----------
function cau65() {
  const S = 50, ox = 100, oy = 18
  const toan = (x, y) => [x, y]
  const ab = Math.hypot(1.6, 3), t = 1.4
  const Am = [0, 3], Bm = [-1.6, 0], Cm = [1.6, 0]
  const Mm = [Bm[0] + (Am[0] - Bm[0]) * t / ab, Bm[1] + (Am[1] - Bm[1]) * t / ab]
  const Nm = [Cm[0] + (Cm[0] - Am[0]) * t / ab, Cm[1] + (Cm[1] - Am[1]) * t / ab]
  const Km = [(Mm[0] + Nm[0]) / 2, (Mm[1] + Nm[1]) / 2]
  const P = ([x, y]) => [ox + S * x, oy + S * (3 - y)]
  const A = P(Am), B = P(Bm), C = P(Cm), M = P(Mm), N = P(Nm), K = P(Km)
  // E: giao đường qua M song song AC với BC
  const dir = [Cm[0] - Am[0], Cm[1] - Am[1]]
  const tE = (0 - Mm[1]) / dir[1]
  const E = P([Mm[0] + dir[0] * tE, 0])
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(A, C, { day: 2 }).doan(B, C, { day: 2 }).doan(C, N, { day: 2 }).doan(M, N).doan(M, E, { dut: true })
  gach(h, B, M, 2); gach(h, C, N, 2); gach(h, M, K, 3); gach(h, K, N, 3)
  // AB = AC: đánh dấu hai góc đáy (gạch trên AB sẽ rơi lên đoạn con AM — sai luật 02/11)
  cungGoc(h, B, C, A, 18); cungGoc(h, C, A, B, 18)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: 20 }).diem(M, 'M', { huong: 150 }).diem(N, 'N', { huong: 0 }).diem(K, 'K', { huong: -90 }).diem(E, 'E', { huong: -90 })
  return h.svg([0, 0, 275, 262], 400, [125, 120], 16)
}

// ---------- Đề 1 Câu 17 ----------
function de1c17() {
  const S = 46, ox = 45, oy = 22
  const P = (x, y) => [ox + S * x, oy + S * (2.4 - y)]
  const p = 2.4, q = 4.2
  const ac = Math.hypot(p, q)
  const Bm = [0, 0], Am = [0, p], Cm = [q, 0], Mm = [q * p / (p + ac), 0]
  const Em = [Am[0] + (Cm[0] - Am[0]) * p / ac, Am[1] + (Cm[1] - Am[1]) * p / ac]
  const Nm = [0, -(ac - p)]
  const B = P(...Bm), A = P(...Am), C = P(...Cm), M = P(...Mm), E = P(...Em), N = P(...Nm)
  const h = boHinh({ mau: XANH })
  const I = giao(A, M, B, E)
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(A, M).doan(B, N, { day: 2 }).doan(E, N).doan(B, E)
  vuong(h, B, A, C)
  gach(h, A, B, 1); gach(h, A, E, 1); gach(h, B, N, 2); gach(h, E, C, 2)
  // hai góc BAM = MAE: mỗi góc một cung, chừa khe ở tia AM để không đọc thành một cung liền
  const cungHo = (o, p, q, r, bot) => {
    const a1 = Math.atan2(p[1] - o[1], p[0] - o[0]), a2 = Math.atan2(q[1] - o[1], q[0] - o[0])
    let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI
    h.cung(o, r, a1, a1 + d - Math.sign(d) * bot, { mau: XANH, day: 1.3 })
  }
  cungHo(A, B, M, 22, 0.07); cungHo(A, C, M, 22, 0.07)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: 0 }).diem(M, 'M', { huong: -90 }).diem(E, 'E', { huong: 60 }).diem(N, 'N', { huong: -100 })
    .diem(I, 'I', { huong: 160 })
  return h.svg([0, 0, 275, 275], 400, [125, 125], 16)
}

export const HINH = { 'g-h4-54': cau54(), 'g-h4-55': cau55(), 'g-h4-63': cau63(), 'g-h4-64': cau64(), 'g-h4-65': cau65(), 'g-h4-d1-17': de1c17() }
