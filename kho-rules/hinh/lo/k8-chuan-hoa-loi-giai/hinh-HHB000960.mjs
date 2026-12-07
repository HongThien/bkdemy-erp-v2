// Hình riêng từng ý — HHB000960 (△MNP vuông tại M; D trung điểm NP; DE ⊥ MN, DF ⊥ MP; K đối xứng D qua E; PE ∩ KN = H; Z = MD ∩ PE).
// Luật như sổ tay: hình = giả thiết + ký hiệu lời giải ý đó dùng; điều vừa chứng minh tô ĐỎ; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b'
const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }

// Toạ độ toán (y hướng lên): M(0;0) N(0;3) P(5;0) — vuông tại M, NP = √34, hai cạnh góc vuông lệch
const S = 56, X0 = 20 + 2.6 * 56, Y0 = 190
const pt = (x, y) => [X0 + S * x, Y0 - S * y]
const M = pt(0, 0), N = pt(0, 3), P = pt(5, 0)
const D = giua(N, P), E = pt(0, 1.5), F = pt(2.5, 0)
const K = [2 * E[0] - D[0], 2 * E[1] - D[1]]
const Z = pt(5 / 3, 1), H = pt(-5 / 3, 2)

const vuong = (h, p, q1, q2, mau = XANH) => {
  const u = donVi(p, q1), v = donVi(p, q2), k = 9
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
const gach = (h, p, q, n, mau = XANH) => {
  const mm = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [mm[0] + u[0] * t, mm[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
const xong = (h, ps) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], 380, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
const tamGiac = (h) => { h.doan(M, N, { day: 2 }).doan(M, P, { day: 2 }).doan(N, P, { day: 2 }) }

// a) MEDF là hình chữ nhật — bốn cạnh đỏ; ba góc vuông M, E, F xanh; góc vuông tại D đỏ
function yA() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(D, E).doan(D, F)
  h.doan(M, E, { mau: DO, day: 2.6 }).doan(E, D, { mau: DO, day: 2.6 }).doan(D, F, { mau: DO, day: 2.6 }).doan(F, M, { mau: DO, day: 2.6 })
  vuong(h, M, E, F); vuong(h, E, M, D); vuong(h, F, M, D); vuong(h, D, E, F, DO)
  h.diem(M, 'M', { huong: 225 }).diem(N, 'N', { huong: 90 }).diem(P, 'P', { huong: -20 }).diem(D, 'D', { huong: 60 })
    .diem(E, 'E', { huong: 180 }).diem(F, 'F', { huong: -90 })
  return xong(h, [M, N, P])
}

// b) E là trung điểm MN — ME = EN đỏ gạch; DM = DN gạch; DE ⊥ MN
function yB() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(M, D).doan(D, E, { day: 2 })
  h.doan(M, E, { mau: DO, day: 2.8 }).doan(E, N, { mau: DO, day: 2.8 })
  gach(h, M, E, 1, DO); gach(h, E, N, 1, DO); gach(h, M, D, 2); gach(h, D, N, 2)
  vuong(h, E, D, N)
  h.diem(M, 'M', { huong: 225 }).diem(N, 'N', { huong: 90 }).diem(P, 'P', { huong: -20 }).diem(D, 'D', { huong: 60 })
    .diem(E, 'E', { huong: 180, mau: DO })
  return xong(h, [M, N, P])
}

// c) KMDN là hình thoi — bốn cạnh đỏ gạch; KD ⊥ MN tại E; E trung điểm hai đường chéo
function yC() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(M, D).doan(K, D, { day: 2 })
  h.doan(K, M, { mau: DO, day: 2.6 }).doan(M, D, { mau: DO, day: 2.6 }).doan(D, N, { mau: DO, day: 2.6 }).doan(N, K, { mau: DO, day: 2.6 })
  gach(h, K, M, 2, DO); gach(h, M, D, 2, DO); gach(h, D, N, 2, DO); gach(h, N, K, 2, DO)
  gach(h, K, E, 1); gach(h, E, D, 1); gach(h, M, E, 3); gach(h, E, N, 3)
  vuong(h, E, D, N)
  h.diem(M, 'M', { huong: 225 }).diem(N, 'N', { huong: 90 }).diem(P, 'P', { huong: -20 }).diem(D, 'D', { huong: 45 })
    .diem(E, 'E', { huong: 200 }).diem(K, 'K', { huong: 150 })
  return xong(h, [M, N, P, K])
}

// d) KH / HN = 1/2 — KH (1 gạch), HN (2 gạch) đỏ; PE đi qua Z (trọng tâm) và H; Z' = H đối xứng Z qua E
function yD() {
  const h = boHinh({ mau: XANH })
  tamGiac(h)
  h.doan(K, M).doan(K, D).doan(M, D, { day: 2 }).doan(P, H, { day: 2 })
  h.doan(K, H, { mau: DO, day: 2.8 }).doan(H, N, { mau: DO, day: 2.8 })
  gach(h, K, H, 1, DO); gach(h, H, N, 2, DO); gach(h, M, E, 3); gach(h, E, N, 3)
  gach(h, Z, E, 2); gach(h, E, H, 2)
  h.diem(M, 'M', { huong: 225 }).diem(N, 'N', { huong: 90 }).diem(P, 'P', { huong: -20 }).diem(D, 'D', { huong: 60 })
    .diem(E, 'E', { huong: 200 }).diem(K, 'K', { huong: 150 }).diem(Z, 'Z', { huong: -90 }).diem(H, 'H', { huong: 100, mau: DO })
  return xong(h, [M, N, P, K, H])
}

export const HINH = { HHC017273: yA(), HHC017274: yB(), HHC017275: yC(), HHC017276: yD() }
