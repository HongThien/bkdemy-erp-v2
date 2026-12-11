// Hình giải khúc h3 của A7-HK1 (Câu 50–53): mỗi câu MỘT hình, vẽ đủ mọi điểm / đường của cả bài. Chạy: node …/giai/xuat-hinh.mjs A7 A7-HK1 h3
// Toạ độ TÍNH từ dữ kiện đề (không ước mắt); TOADO được xuất ra để script kiểm ở tam-h3 dùng lại.
import { boHinh } from '../../../../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f'
const cong = (p, q) => [p[0] + q[0], p[1] + q[1]]
const tru = (p, q) => [p[0] - q[0], p[1] - q[1]]
const nhan = (p, k) => [p[0] * k, p[1] * k]
const dai = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1])
const donVi = (p, q) => { const d = dai(p, q); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const diemTren = (p, q, t) => cong(p, nhan(tru(q, p), t))
// chân đường vuông góc hạ từ P xuống đường thẳng QR
const chan = (P, Q, R) => { const u = donVi(Q, R), t = (P[0] - Q[0]) * u[0] + (P[1] - Q[1]) * u[1]; return cong(Q, nhan(u, t)) }
// giao hai đường thẳng PQ và RS
const giao = (P, Q, R, S) => {
  const d1 = tru(Q, P), d2 = tru(S, R), den = d1[0] * d2[1] - d1[1] * d2[0]
  const t = ((R[0] - P[0]) * d2[1] - (R[1] - P[1]) * d2[0]) / den
  return cong(P, nhan(d1, t))
}
const gach = (h, p, q, n = 1, t = 0.5) => {
  const m = diemTren(p, q, t), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const s = (i - (n - 1) / 2) * 3.4, c = cong(m, nhan(u, s))
    h.doan(cong(c, nhan(v, -4.5)), cong(c, nhan(v, 4.5)), { day: 1.3 })
  }
}
const gocMan = (c, p) => Math.atan2(p[1] - c[1], p[0] - c[0])
// cung đánh dấu góc PcQ, n cung đồng tâm bán kính r, r+4…
const cung = (h, c, P, Q, r, n = 1) => {
  const t0 = gocMan(c, P); let t1 = gocMan(c, Q); while (t1 - t0 > Math.PI) t1 -= 2 * Math.PI; while (t1 - t0 < -Math.PI) t1 += 2 * Math.PI
  for (let i = 0; i < n; i++) h.cung(c, r + i * 4.5, t0, t1, { day: 1.4 })
  // vạch nhỏ cắt ngang giữa cung — để hai nửa góc bằng nhau nhìn ra là HAI góc (không liền thành một cung)
  const tm = (t0 + t1) / 2, u = [Math.cos(tm), Math.sin(tm)], r0 = r - 4, r1 = r + (n - 1) * 4.5 + 4
  h.doan(cong(c, nhan(u, r0)), cong(c, nhan(u, r1)), { day: 1.3 })
}
const vuongTai = (h, p, q1, q2, k = 8) => h.vuong(p, donVi(p, q1), donVi(p, q2), k)

// ───────── Câu 50 ─────────
function toa50() {
  const th = 26 * Math.PI / 180, O = [48, 150], s = 2
  const man = (x, y) => [O[0] + s * x, O[1] - s * y]            // toạ độ toán (y lên) → màn hình
  const OM = 105, OA = OM * Math.cos(th), OE = OA / Math.cos(2 * th)
  const dx = [Math.cos(th), Math.sin(th)], dy = [Math.cos(th), -Math.sin(th)]   // Ox lên, Oy xuống, Oz nằm ngang
  const P = (d, l) => man(d[0] * l, d[1] * l)
  const M = man(OM, 0), A = P(dx, OA), B = P(dy, OA), E = P(dy, OE), F = P(dx, OE)
  const H = giao(A, B, O, M), K = giao(E, F, O, M)
  return { O, A, B, M, E, F, H, K, th, Z: man(165, 0), X: P(dx, OE * 1.12), Y: P(dy, OE * 1.12) }
}
function cau50() {
  const t = toa50(), { O, A, B, M, E, F, H, K } = t
  const h = boHinh({ mau: XANH })
  h.doan(O, t.X).doan(O, t.Y).doan(O, t.Z).doan(A, E).doan(B, F).doan(A, B).doan(E, F)
  vuongTai(h, A, O, M); vuongTai(h, B, O, M)
  cung(h, O, A, M, 36); cung(h, O, M, B, 36)
  h.diem(O, 'O', { huong: 180 }).diem(A, 'A', { huong: 120 }).diem(B, 'B', { huong: 240 }).diem(M, 'M', { huong: 25 })
    .diem(E, 'E', { huong: 300 }).diem(F, 'F', { huong: 60 }).diem(H, 'H', { huong: 215 }).diem(K, 'K', { huong: 330 })
  h.ten(t.X, 'x', { huong: 60 }).ten(t.Y, 'y', { huong: 300 }).ten(t.Z, 'z', { huong: 0 })
  return h.svg([0, 0, 400, 300], 400, [200, 150], 17)
}

// ───────── Câu 51 ─────────
function toa51() {
  const A = [200, 28], B = [105, 168], C = [295, 168], M = giua(B, C)
  const E = chan(M, A, B), F = chan(M, A, C), N = giao(E, F, A, M)
  return { A, B, C, M, E, F, N }
}
function cau51() {
  const { A, B, C, M, E, F, N } = toa51()
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(A, M).doan(M, E).doan(M, F).doan(E, F)
  // AB = AC (gt): KHÔNG gạch trên AB, AC — gạch sẽ rơi lên đoạn con AE, AF (= điều ý b phải chứng minh); đánh dấu hai góc đáy
  cung(h, B, C, A, 26); cung(h, C, A, B, 26)
  gach(h, B, M, 2); gach(h, M, C, 2)                         // M là trung điểm BC (gt)
  vuongTai(h, E, A, M, 8); vuongTai(h, F, A, M, 8)           // ME ⊥ AB, MF ⊥ AC (gt)
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(M, 'M', { huong: 270 })
    .diem(E, 'E', { huong: 150 }).diem(F, 'F', { huong: 30 }).diem(N, 'N', { huong: 0 })
  return h.svg([0, 0, 400, 205], 400, [200, 110], 17)
}

// ───────── Câu 52 ─────────  (B góc dưới trái, BA nằm ngang, BC thẳng đứng)
function toa52() {
  const B = [70, 175], AB = 190, BC = 110
  const A = [B[0] + AB, B[1]], C = [B[0], B[1] - BC], AC = dai(A, C)
  const D = diemTren(B, C, AB / (AB + AC))                    // chân phân giác: DB/DC = AB/AC (chỉ để dựng)
  const E = diemTren(A, C, AB / AC)                           // AE = AB; kiểm DE ⊥ AC ở script
  const K = [B[0] - (AC - AB), B[1]]                          // tia đối của tia BA, AK = AC
  return { A, B, C, D, E, K, AB, BC, AC }
}
function cau52() {
  const { A, B, C, D, E, K } = toa52()
  const h = boHinh({ mau: XANH })
  h.doan(K, A, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(A, D).doan(D, E).doan(D, K)   // DK: đoạn của ý b
  vuongTai(h, B, A, C, 9); vuongTai(h, E, D, A, 8)            // ∠B = 90°, DE ⊥ AC (gt)
  cung(h, A, B, D, 50); cung(h, A, D, E, 50)                  // AD là phân giác ∠A (gt)
  // AK = AC (gt): không gạch — gạch đặt trên đoạn con BK sẽ ngụ ý sai BK = AC
  h.diem(A, 'A', { huong: 20 }).diem(B, 'B', { huong: 225 }).diem(C, 'C', { huong: 100 }).diem(D, 'D', { huong: 170 })
    .diem(E, 'E', { huong: 60 }).diem(K, 'K', { huong: 200 })
  return h.svg([15, 45, 310, 165], 400, [165, 120], 17)
}

// ───────── Câu 53 ─────────
function toa53() {
  const A = [200, 30], B = [100, 170], C = [300, 170]
  const AB = dai(A, B), BC = dai(B, C)
  const D = diemTren(A, C, AB / (AB + BC)), E = diemTren(A, B, AB / (AB + BC))   // phân giác (chỉ để dựng): AD/DC = AB/BC
  return { A, B, C, D, E }
}
function cau53() {
  const { A, B, C, D, E } = toa53()
  const h = boHinh({ mau: XANH })
  h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }).doan(B, D).doan(C, E)
  // AB = AC (gt): không gạch — gạch rơi lên đoạn con EB, DC (= BE = DC, điều ý c phải chứng minh)
  cung(h, B, A, D, 34); cung(h, B, D, C, 34)                  // BD phân giác ∠B
  cung(h, C, A, E, 34, 2); cung(h, C, E, B, 34, 2)            // CE phân giác ∠C
  h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 })
    .diem(D, 'D', { huong: 40 }).diem(E, 'E', { huong: 140 })
  return h.svg([0, 0, 400, 205], 400, [200, 110], 17)
}

export const TOADO = { c50: toa50(), c51: toa51(), c52: toa52(), c53: toa53() }
export const HINH = { 'g-h3-50': cau50(), 'g-h3-51': cau51(), 'g-h3-52': cau52(), 'g-h3-53': cau53() }
