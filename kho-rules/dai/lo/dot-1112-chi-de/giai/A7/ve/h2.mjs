// Hình giải khúc h2 của A7-HK1 (Câu 46–49) — mỗi câu MỘT hình, vẽ đủ điểm / đường của cả bài.
// Chạy: node kho-rules/dai/lo/dot-1112-chi-de/giai/xuat-hinh.mjs A7 A7-HK1 h2
// Toạ độ dựng từ dữ kiện đề (trung điểm, giao điểm song song, phân giác, đối xứng…), kiểm bằng tam-h2/kiem-h2.mjs.
import { boHinh } from '../../../../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const dai = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1])
const donVi = (p, q) => { const d = dai(p, q); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const cong = (p, v, t = 1) => [p[0] + v[0] * t, p[1] + v[1] * t]
const tru = (q, p) => [q[0] - p[0], q[1] - p[1]]
// giao điểm hai đường thẳng (p1,p2) và (q1,q2)
const giao = (p1, p2, q1, q2) => {
  const d1 = tru(p2, p1), d2 = tru(q2, q1)
  const den = d1[0] * d2[1] - d1[1] * d2[0]
  const t = ((q1[0] - p1[0]) * d2[1] - (q1[1] - p1[1]) * d2[0]) / den
  return [p1[0] + d1[0] * t, p1[1] + d1[1] * t]
}
const gach = (h, p, q, n = 1, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [m[0] + u[0] * t, m[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
// nhóm thứ tư: dấu × giữa đoạn
const cheo = (h, p, q, mau = XANH) => {
  const m = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (const s of [1, -1]) {
    const w = [(u[0] + s * v[0]) / Math.SQRT2, (u[1] + s * v[1]) / Math.SQRT2]
    h.doan(cong(m, w, -4.5), cong(m, w, 4.5), { mau, day: 1.3 })
  }
}
const goc = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0])
const cungGoc = (h, o, q1, q2, bk, mau = XANH) => h.cung(o, bk, goc(o, q1), goc(o, q2), { mau, day: 1.3 })

// ── Câu 46 ──
function dung46() {
  const A = [120, 40], B = [40, 200], C = [330, 200]
  const M = giua(A, B)
  const I = giao(M, cong(M, tru(C, B)), A, C)      // qua M, MI ∥ BC
  const K = giao(I, cong(I, tru(B, A)), B, C)      // qua I, IK ∥ AB
  return { A, B, C, M, I, K }
}
function cau46() {
  const { A, B, C, M, I, K } = dung46()
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(M, I).doan(I, K)
  h.doan(M, K, { dut: true, mau: DO })
  gach(h, A, M, 1); gach(h, M, B, 1)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 })
  h.diem(M, 'M', { huong: 180 }).diem(I, 'I', { huong: 20 }).diem(K, 'K', { huong: -90 })
  return h.svg([10, 10, 350, 220], 380, [170, 130], 16)
}

// ── Câu 47 ──
function dung47() {
  const A = [170, 40], B = [110, 150], C = [290, 150]
  const E = giua(A, C), F = giua(A, B)
  const M = [2 * E[0] - B[0], 2 * E[1] - B[1]]     // EM = EB, M trên tia đối EB
  const N = [2 * F[0] - C[0], 2 * F[1] - C[1]]     // FN = FC, N trên tia đối FC
  return { A, B, C, E, F, M, N }
}
function cau47() {
  const { A, B, C, E, F, M, N } = dung47()
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 })
  h.doan(B, M).doan(C, N).doan(A, M).doan(A, N)
  gach(h, A, E, 1); gach(h, E, C, 1)
  gach(h, A, F, 2); gach(h, F, B, 2)
  gach(h, E, M, 3); gach(h, E, B, 3)
  cheo(h, F, N); cheo(h, F, C)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 160 }).diem(C, 'C', { huong: 20 })
  h.diem(E, 'E', { huong: 0 }).diem(F, 'F', { huong: 180 }).diem(M, 'M', { huong: 0 }).diem(N, 'N', { huong: 180 })
  return h.svg([-40, 10, 420, 170], 420, [170, 100], 16)
}

// ── Câu 48 ──
function dung48() {
  const A = [110, 40], B = [40, 200], C = [330, 200]
  const ab = dai(A, B), ac = dai(A, C)
  const D = [B[0] + (C[0] - B[0]) * ab / (ab + ac), 200]          // chân phân giác (tỉ lệ DB/DC = AB/AC, chỉ để dựng)
  const E = cong(A, donVi(A, C), ab)                               // AE = AB
  const F = cong(B, donVi(A, B), ac - ab)                          // F trên tia đối BA, BF = EC = AC - AE
  const H = giao(A, D, F, C)                                       // AD cắt FC
  return { A, B, C, D, E, F, H }
}
function cau48() {
  const { A, B, C, D, E, F, H } = dung48()
  const h = boHinh({ mau: XANH })
  h.doan(A, F, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 })
  h.doan(A, D).doan(D, E).doan(D, F).doan(F, C)
  h.doan(D, H, { dut: true, mau: DO })
  gach(h, A, B, 1); gach(h, A, E, 1)
  gach(h, B, F, 2); gach(h, E, C, 2)
  for (const r of [24, 30]) { cungGoc(h, A, B, D, r); cungGoc(h, A, D, E, r) }
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 160 }).diem(C, 'C', { huong: -20 })
  h.diem(D, 'D', { huong: -60 }).diem(E, 'E', { huong: 20 }).diem(F, 'F', { huong: 200 }).diem(H, 'H', { huong: 90, mau: DO })
  return h.svg([-30, 10, 390, 320], 380, [170, 160], 16)
}

// ── Câu 49 ──
function dung49() {
  const A = [120, 40], B = [40, 200], C = [330, 200]
  const M = giua(B, C), N = giua(A, C)
  const E = [2 * N[0] - M[0], 2 * N[1] - M[1]]     // NE = NM, E trên tia đối NM
  return { A, B, C, M, N, E }
}
function cau49() {
  const { A, B, C, M, N, E } = dung49()
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 })
  h.doan(A, M).doan(M, E).doan(A, E)
  gach(h, B, M, 1); gach(h, M, C, 1)
  gach(h, A, N, 2); gach(h, N, C, 2)
  gach(h, M, N, 3); gach(h, N, E, 3)
  h.diem(A, 'A', { huong: 120 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 })
  h.diem(M, 'M', { huong: -90 }).diem(N, 'N', { huong: 0 }).diem(E, 'E', { huong: 40 })
  return h.svg([10, 10, 350, 220], 380, [190, 130], 16)
}

export const DUNG = { dung46, dung47, dung48, dung49 }
export const HINH = { 'g-h2-46': cau46(), 'g-h2-47': cau47(), 'g-h2-48': cau48(), 'g-h2-49': cau49() }
