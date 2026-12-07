// Hàm dùng chung cho hình riêng từng ý — HH00175 nhóm 1 (HHB000918/921/943/956/966/969/971/977).
// Toạ độ MÀN HÌNH (y hướng xuống). Điều vừa chứng minh tô ĐỎ #d1495b; đường phụ đỏ nét đứt.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'
export { boHinh }

export const XANH = '#1f3a5f', DO = '#d1495b'
export const giua = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
export const donVi = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
export const cong = (p, q) => [p[0] + q[0], p[1] + q[1]]
export const tru = (p, q) => [p[0] - q[0], p[1] - q[1]]
export const nhan = (p, k) => [p[0] * k, p[1] * k]
// điểm trên đoạn pq tại tỉ lệ t (t=0 ở p, t=1 ở q)
export const diemT = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
// chân đường vuông góc từ P xuống đường thẳng AB
export const chan = (P, A, B) => {
  const dx = B[0] - A[0], dy = B[1] - A[1], t = ((P[0] - A[0]) * dx + (P[1] - A[1]) * dy) / (dx * dx + dy * dy)
  return [A[0] + t * dx, A[1] + t * dy]
}
// giao của đường thẳng AB và đường thẳng CD
export const giao = (A, B, C, D) => {
  const d1 = tru(B, A), d2 = tru(D, C), den = d1[0] * d2[1] - d1[1] * d2[0]
  const t = ((C[0] - A[0]) * d2[1] - (C[1] - A[1]) * d2[0]) / den
  return [A[0] + t * d1[0], A[1] + t * d1[1]]
}
// dấu góc vuông tại p giữa hai tia p→q1, p→q2
export const vuong = (h, p, q1, q2, mau = XANH, k = 10) => {
  const u = donVi(p, q1), v = donVi(p, q2)
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.3 }).doan(b, c, { mau, day: 1.3 })
}
// n gạch ngắn trên đoạn pq (đoạn bằng nhau)
export const gach = (h, p, q, n, mau = XANH) => {
  const mm = giua(p, q), u = donVi(p, q), v = [-u[1], u[0]]
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) * 3.2, c = [mm[0] + u[0] * t, mm[1] + u[1] * t]
    h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
  }
}
// cung góc tại p từ tia p→q1 tới tia p→q2 (góc nhỏ), bán kính r
export const cungGoc = (h, p, q1, q2, r = 16, mau = XANH, day = 1.6) => {
  const a1 = Math.atan2(-(q1[1] - p[1]), q1[0] - p[0]), a2 = Math.atan2(-(q2[1] - p[1]), q2[0] - p[0])
  let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI
  // toạ độ màn hình y xuống: cung() dùng góc theo (cos, sin) với y xuống ⇒ đổi dấu
  h.cung(p, r, -a1, -(a1 + d), { mau, day })
}
// khung ôm các điểm + lề, rộng cố định
export const xong = (h, ps, rong = 380) => {
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1])
  const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 28, w = Math.max(...xs) - Math.min(...xs) + 62, hh = Math.max(...ys) - Math.min(...ys) + 56
  return h.svg([x0, y0, w, hh], rong, [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], 15 * Math.max(1, w / 270))
}
