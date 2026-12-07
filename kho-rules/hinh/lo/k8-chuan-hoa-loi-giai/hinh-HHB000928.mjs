// Hình riêng từng ý — HHB000928 (△ABC nhọn AB < AC, AM phân giác, M ∈ BC; N trung điểm AC, N trung điểm MP; d qua N ∥ AP cắt AB tại K; Q trung điểm AM).
// Số đo thật của ý a: AB = 2,4 · AC = 3,2 · BC = 3,5 (△ nhọn). Hình các ý sau cùng tam giác này.
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
const goc = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0])

// Toạ độ toán (y hướng lên): B(0;0) C(3,5;0); A cách B 2,4, cách C 3,2. M ∈ BC với BM/MC = 3/4 ⇒ BM = 1,5. P = A + C − M (APCM hình bình hành)
const S = 75, X0 = 40, Y0 = 190
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const ab = 2.4, ac = 3.2, bc = 3.5
const ax = (ab * ab - ac * ac + bc * bc) / (2 * bc), ay = Math.sqrt(ab * ab - ax * ax)
const B = pt(0, 0), C = pt(bc, 0), A = pt(ax, ay)
const M = pt(1.5, 0), N = pt((ax + bc) / 2, ay / 2), P = pt(ax + bc - 1.5, ay)
const K = pt(ax / 2, ay / 2), Q = pt((ax + 1.5) / 2, ay / 2)

const gach = (h, p, q, n, mau = XANH) => {
  const mm = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [mm[0] + u[0] * t, mm[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const cungGoc = (h, c, p, q, r, mau = DO) => {
  const a = goc(c, p); let d = goc(c, q) - a
  while (d > Math.PI) d -= 2 * Math.PI
  while (d < -Math.PI) d += 2 * Math.PI
  h.cung(c, r, a, a + d, { mau, day: 1.5 })
}
const xong = (h, ps) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const tamGiac = (h) => { h.doan(A, B, { day: 2 }).doan(B, C, { day: 2 }).doan(A, C, { day: 2 }) }
const tenCoBan = (h) => h.diem(A, 'A', { huong: 90 }).diem(B, 'B', { huong: 200 }).diem(C, 'C', { huong: -20 }).diem(M, 'M', { huong: -90 })
const gocPhanGiac = (h, rs = [24]) => { for (const r of rs) { cungGoc(h, A, B, M, r); cungGoc(h, A, M, C, r) } }
const ds = [A, B, C]

// a) BM, MC — hai đoạn đỏ; AM phân giác (cung đôi); số đo đề cho
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, M)
  h.doan(B, M, { mau: DO, day: 2.8 }).doan(M, C, { mau: DO, day: 2.8 })
  gocPhanGiac(h, [24, 29])
  h.ten(giua(A, B), '2,4', { nghieng: false, huong: 150 }).ten(giua(A, C), '3,2', { nghieng: false, huong: 45 }).ten([B[0] + (C[0] - B[0]) * 0.8, B[1]], '3,5', { nghieng: false, huong: -90 })
  tenCoBan(h)
  return xong(h, ds)
}

// b) APCM là hình bình hành — bốn cạnh đỏ; hai đường chéo AC, MP chung trung điểm N (gạch)
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, P, { mau: DO, day: 2.6 }).doan(P, C, { mau: DO, day: 2.6 }).doan(C, M, { mau: DO, day: 2.6 }).doan(M, A, { mau: DO, day: 2.6 })
  h.doan(M, P)
  gach(h, A, N, 1); gach(h, N, C, 1); gach(h, M, N, 2); gach(h, N, P, 2)
  tenCoBan(h).diem(N, 'N', { huong: 0 }).diem(P, 'P', { huong: 45 })
  return xong(h, [A, B, C, P])
}

// c) N, K, Q thẳng hàng — đường KN đỏ; K trung điểm AB, Q trung điểm AM, N trung điểm AC (gạch); AP ∥ BC dùng để có d ∥ BC
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, M).doan(A, P).doan(M, P)
  h.doan(K, N, { mau: DO, day: 2.8 })
  gach(h, A, K, 1); gach(h, K, B, 1); gach(h, A, N, 2); gach(h, N, C, 2); gach(h, A, Q, 3); gach(h, Q, M, 3)
  tenCoBan(h).diem(N, 'N', { huong: 0 }).diem(P, 'P', { huong: 45 }).diem(K, 'K', { huong: 180 }).diem(Q, 'Q', { huong: 235 })
  return xong(h, [A, B, C, P])
}

// d) KQ·MC = MB·QN — KQ, QN và MB, MC đỏ; AQ phân giác góc KAN (cung đôi); AK = AB/2, AN = AC/2 gạch
function yD() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(A, M)
  h.doan(K, Q, { mau: DO, day: 2.8 }).doan(Q, N, { mau: DO, day: 2.8 })
  h.doan(B, M, { mau: DO, day: 2.8 }).doan(M, C, { mau: DO, day: 2.8 })
  gach(h, A, K, 1); gach(h, K, B, 1); gach(h, A, N, 2); gach(h, N, C, 2)
  for (const r of [24, 29]) { cungGoc(h, A, K, Q, r); cungGoc(h, A, Q, N, r) }
  tenCoBan(h).diem(N, 'N', { huong: 0 }).diem(K, 'K', { huong: 180 }).diem(Q, 'Q', { huong: 235 })
  return xong(h, ds)
}

export const HINH = { HHC017181: yA(), HHC017182: yB(), HHC017183: yC(), HHC017184: yD() }
