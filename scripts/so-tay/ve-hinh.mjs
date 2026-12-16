// BỘ VẼ HÌNH DÙNG CHUNG cho các sổ tay (tách từ kho-rules/hinh/lo/k8-so-tay-hinh/hinh.mjs khi làm sổ tay lớp 7, 13/12 — spec-so-tay-kien-thuc.md §6:
// một bộ công cụ, mỗi cuốn một file hình; KHÔNG chép bộ vẽ sang thư mục cuốn mới).
// Toạ độ viết theo TOÁN (y hướng lên); tên điểm do scripts/anh/nhan_khong_de.mjs chọn chỗ (không đè đường).
// Luật hình: spec-so-tay-kien-thuc.md §4 — điều phải chứng minh tô ĐỎ, đường kẻ thêm nét đứt đỏ, lời dẫn không dùng tới vẽ nét mảnh nhạt.
import { boHinh } from '../anh/nhan_khong_de.mjs'

export const XANH = '#1f3a5f', DO = '#d1495b', NHAT = '#9db4cc'
export const giua = (p, q, t = 0.5) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
export const doiXung = (p, o) => [2 * o[0] - p[0], 2 * o[1] - p[1]]
// Chân đường vuông góc hạ từ p xuống đường thẳng ab.
export const chan = (p, a, b) => { const d = [b[0] - a[0], b[1] - a[1]], t = ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]); return [a[0] + d[0] * t, a[1] + d[1] * t] }
// Giao điểm hai đường thẳng ab và cd.
export const cat = (a, b, c, d) => {
  const m = (a[0] - b[0]) * (c[1] - d[1]) - (a[1] - b[1]) * (c[0] - d[0])
  const u = a[0] * b[1] - a[1] * b[0], v = c[0] * d[1] - c[1] * d[0]
  return [(u * (c[0] - d[0]) - (a[0] - b[0]) * v) / m, (u * (c[1] - d[1]) - (a[1] - b[1]) * v) / m]
}
export const keo = (a, b, t) => [b[0] + (b[0] - a[0]) * t, b[1] + (b[1] - a[1]) * t]   // kéo dài đoạn ab qua b thêm t lần độ dài
export const vuongGoc = (p, q, r) => Math.abs((p[0] - q[0]) * (r[0] - q[0]) + (p[1] - q[1]) * (r[1] - q[1])) < 1e-9   // góc pqr vuông?
export const thangHang = (p, q, r) => Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])) < 1e-9
export const kiem = (dung, loi) => { if (!dung) throw new Error('Hình sai dữ kiện: ' + loi) }
// Bốn điểm biên của đường tròn tâm o bán kính r — đưa vào `them` của ve() để khung hình chứa trọn đường tròn (thêm 16/12, sổ tay Hình 9 HK2).
export const vien = (o, r) => [[o[0] - r, o[1]], [o[0] + r, o[1]], [o[0], o[1] - r], [o[0], o[1] + r]]

// Bộ vẽ theo toạ độ toán. P = { tên: [x, y] }; them = điểm không tên cần nằm trong khung. Hình tự co vừa khung rong × cao (đơn vị vẽ).
export function ve(P, { rong = 290, cao = 290, le = 24, them = [] } = {}) {
  const tat = [...Object.values(P), ...them]
  const x0 = Math.min(...tat.map((p) => p[0])), x1 = Math.max(...tat.map((p) => p[0])), y0 = Math.min(...tat.map((p) => p[1])), y1 = Math.max(...tat.map((p) => p[1]))
  const s = Math.min((rong - 2 * le) / (x1 - x0), (cao - 2 * le) / (y1 - y0))
  const T = (p) => [le + (p[0] - x0) * s, le + (y1 - p[1]) * s]
  const W = Math.round((x1 - x0) * s + 2 * le), H = Math.round((y1 - y0) * s + 2 * le)
  const h = boHinh({ mau: XANH })
  const dv = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / d, (b[1] - a[1]) / d] }
  const b = {
    doan(p, q, o = {}) { h.doan(T(p), T(q), { day: 1.4, ...o }); return b },
    dam(p, q, o = {}) { return b.doan(p, q, { day: 2, ...o }) },                         // cạnh của hình chính
    nhat(p, q) { return b.doan(p, q, { mau: NHAT, day: 1.1 }) },                         // lời dẫn mà ý cuối không dùng
    do(p, q, o = {}) { return b.doan(p, q, { mau: DO, day: 2, ...o }) },                 // điều phải chứng minh
    net(p, q) { return b.doan(p, q, { mau: DO, dut: true, day: 1.5 }) },                 // đường kẻ thêm trong lời giải
    // Tô nền một đa giác (gọi TRƯỚC các nét để nằm dưới) — làm nổi hai tam giác bằng nhau. Không phải vật cản cho tên điểm.
    vung(ds, to = '#cfe3f7', mo = 0.6) { h.vung(ds.map(T), { to, mo }); return b },
    // Dấu chéo (×) giữa đoạn pq — thêm một kiểu ký hiệu "bằng nhau" khi đã dùng hết 1, 2, 3 gạch.
    cheo(p, q, mau = XANH) {
      const tp = T(p), tq = T(q), m = giua(tp, tq), u = dv(tp, tq), v = [-u[1], u[0]], k = 3.6
      h.doan([m[0] - (u[0] + v[0]) * k, m[1] - (u[1] + v[1]) * k], [m[0] + (u[0] + v[0]) * k, m[1] + (u[1] + v[1]) * k], { mau, day: 1.3 })
      h.doan([m[0] - (u[0] - v[0]) * k, m[1] - (u[1] - v[1]) * k], [m[0] + (u[0] - v[0]) * k, m[1] + (u[1] - v[1]) * k], { mau, day: 1.3 })
      return b
    },
    // Đường tròn tâm o bán kính r (toạ độ toán) · cung từ góc a0 đến a1 (độ, ngược chiều kim đồng hồ, 0 = phải) — thêm 16/12. Là vật cản cho tên điểm.
    tron(o, r, o2 = {}) { h.duongTron(T(o), r * s, { day: 1.6, ...o2 }); return b },
    cung(o, r, a0, a1, o2 = {}) { h.cung(T(o), r * s, -a1 * Math.PI / 180, -a0 * Math.PI / 180, { day: 1.6, ...o2 }); return b },
    // Đường tròn nét đứt đỏ — đường tròn kẻ thêm trong lời giải (đường tròn qua bốn điểm vừa chứng minh…).
    tronNet(o, r) { h.duongTron(T(o), r * s, { mau: DO, dut: true, day: 1.4 }); return b },
    daGiac(ds, o = {}) { ds.forEach((p, i) => b.dam(p, ds[(i + 1) % ds.length], o)); return b },
    // Dấu góc vuông tại p giữa hai hướng p→q1, p→q2.
    vuong(p, q1, q2, mau = XANH, k = 7) {
      const tp = T(p), u = dv(tp, T(q1)), v = dv(tp, T(q2))
      const a = [tp[0] + u[0] * k, tp[1] + u[1] * k], c = [tp[0] + v[0] * k, tp[1] + v[1] * k], g = [a[0] + v[0] * k, a[1] + v[1] * k]
      h.doan(a, g, { mau, day: 1.2 }).doan(g, c, { mau, day: 1.2 }); return b
    },
    // n gạch nhỏ giữa đoạn pq (cùng số gạch = bằng nhau).
    gach(p, q, n = 1, mau = XANH) {
      const tp = T(p), tq = T(q), m = giua(tp, tq), u = dv(tp, tq), v = [-u[1], u[0]]
      for (let i = 0; i < n; i++) {
        const t = (i - (n - 1) / 2) * 3.4, c = [m[0] + u[0] * t, m[1] + u[1] * t]
        h.doan([c[0] - v[0] * 4.5, c[1] - v[1] * 4.5], [c[0] + v[0] * 4.5, c[1] + v[1] * 4.5], { mau, day: 1.3 })
      }
      return b
    },
    // Cung đánh dấu góc q1-p-q2 (n cung = n nét; các góc bằng nhau cùng số nét).
    goc(p, q1, q2, n = 1, mau = XANH, r = 15) {
      const tp = T(p), t1 = T(q1), t2 = T(q2)
      const a1 = Math.atan2(t1[1] - tp[1], t1[0] - tp[0]); let d = Math.atan2(t2[1] - tp[1], t2[0] - tp[0]) - a1
      while (d > Math.PI) d -= 2 * Math.PI
      while (d < -Math.PI) d += 2 * Math.PI
      for (let i = 0; i < n; i++) {
        const rr = r + i * 3.2
        h.duong(Array.from({ length: 19 }, (_, k) => [tp[0] + rr * Math.cos(a1 + d * k / 18), tp[1] + rr * Math.sin(a1 + d * k / 18)]), { mau, day: 1.2 })
      }
      return b
    },
    // Các điểm có tên: "A:200 B:90 …" = tên:hướng ưu tiên (độ, 0 = phải, 90 = lên); thêm "!" sau tên ⇒ tô đỏ.
    diem(ds) {
      for (const muc of ds.trim().split(/\s+/)) {
        const [t, g] = muc.split(':'), ten = t.replace('!', '')
        h.diem(T(P[ten]), ten, { huong: g == null ? null : Number(g), mau: t.endsWith('!') ? DO : XANH })
      }
      return b
    },
    ten(p, chu, huong, mau = XANH) { h.ten(T(p), chu, { huong, mau }); return b },
    xong() {
      const svg = h.svg([0, 0, W, H], W, [W / 2, H / 2], 15 * Math.max(1, W / 297))
      const w = Math.max(26, Math.min(44, Math.round(W * 0.148)))                          // bề rộng hình = % cột chữ, theo bề rộng khung vẽ
      return svg.replace('<svg ', `<svg data-w="${w}" data-tl="${(H / W).toFixed(4)}" `)
    },
  }
  return b
}
