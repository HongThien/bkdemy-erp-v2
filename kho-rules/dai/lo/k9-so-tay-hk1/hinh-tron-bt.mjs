// Hình vẽ bằng code cho 35 bài tập Phần 4 (độ dài cung tròn, diện tích hình quạt, vành khăn, viên phân) của SỔ TAY CƠ BẢN Toán 9.
// Nguồn bài: "Sổ tay lớp 9" (sổ tay bài tập trên ERP, kho Hình giải tích T309…) — Thùy 11/12. Mỗi bài MỘT hình riêng, id = ht-<3 số cuối mã câu>.
// Luật hình (spec-so-tay-kien-thuc.md §4): vẽ bằng code, không cắt ảnh sách; tên điểm do bộ giải scripts/anh/nhan_khong_de.mjs chọn chỗ
// (không đè đường); phần cần tính tô màu; đường kẻ thêm trong lời giải = nét đứt đỏ.
// Kích thước tự căn (Thùy 11/12): mỗi hình ghi data-w = bề rộng (% cột chữ) tính theo bề rộng khung vẽ ⇒ hình nào cũng cùng tỉ lệ nét + cỡ chữ.
import { boHinh, kiemSvg } from '../../../../scripts/anh/nhan_khong_de.mjs'

const XANH = '#1f3a5f', DO = '#d1495b', TO = '#cfe3f7', CAM = '#fde2c8', LA = '#d9ecd9', NHAT = '#9db4cc'
const rad = (d) => d * Math.PI / 180
// Toạ độ màn hình (y hướng xuống), góc theo toán học (ngược chiều kim đồng hồ, 90° = lên).
const P = (c, r, d) => [c[0] + r * Math.cos(rad(d)), c[1] - r * Math.sin(rad(d))]
const cung = (c, r, d0, d1, n = 60) => Array.from({ length: n + 1 }, (_, i) => P(c, r, d0 + (d1 - d0) * i / n))
const giua = (p, q, t = 0.5) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
const dv = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d] }
// Dấu góc vuông tại p giữa hai hướng p→q1, p→q2.
const vuong = (h, p, q1, q2, mau = XANH, k = 8) => {
  const u = dv(p, q1), v = dv(p, q2)
  const a = [p[0] + u[0] * k, p[1] + u[1] * k], b = [a[0] + v[0] * k, a[1] + v[1] * k], c = [p[0] + v[0] * k, p[1] + v[1] * k]
  h.doan(a, b, { mau, day: 1.2 }).doan(b, c, { mau, day: 1.2 })
}
// Gạch nhỏ giữa đoạn pq (các đoạn bằng nhau).
const gach = (h, p, q, mau = XANH) => {
  const m = giua(p, q), u = dv(p, q), v = [-u[1], u[0]]
  h.doan([m[0] - v[0] * 4.5, m[1] - v[1] * 4.5], [m[0] + v[0] * 4.5, m[1] + v[1] * 4.5], { mau, day: 1.3 })
}
// Cung đánh dấu góc tại c từ d0 đến d1 + số đo (o = hướng đặt số đo, mặc định giữa góc).
const goc = (h, c, d0, d1, nhan, { r = 15, mau = XANH, xa = 5, o = null } = {}) => {
  h.duong(cung(c, r, d0, d1, 24), { mau, day: 1.2 })
  const g = o ?? (d0 + d1) / 2
  if (nhan) h.ten(P(c, r + xa, g), nhan, { mau, huong: g, nghieng: false })
}
// Chữ số đo (không nghiêng), đặt cạnh điểm p theo hướng ưu tiên.
const so = (h, p, t, huong, mau = XANH) => h.ten(p, t, { huong, nghieng: false, mau })
// Đường kích thước có vạch hai đầu.
const kt = (h, p, q, t, huong, mau = XANH) => {
  const u = dv(p, q), v = [-u[1], u[0]]
  h.doan(p, q, { mau, day: 1 })
  for (const e of [p, q]) h.doan([e[0] - v[0] * 4, e[1] - v[1] * 4], [e[0] + v[0] * 4, e[1] + v[1] * 4], { mau, day: 1 })
  so(h, giua(p, q), t, huong, mau)
}
// Xuất: cỡ tên điểm tăng theo bề rộng khung (hình rộng bị co khi in); data-w = % bề rộng cột chữ; data-tl = cao / rộng.
const xong = (h, W, H, tam) => {
  const svg = h.svg([0, 0, W, H], W, tam ?? [W / 2, H / 2], 15 * Math.max(1, W / 297))
  const w = Math.max(24, Math.min(44, Math.round(W * 0.148)))
  return svg.replace('<svg ', `<svg data-w="${w}" data-tl="${(H / W).toFixed(4)}" `)
}

const HT = {}

// ───────── 4.6 Đường tròn, cung tròn ─────────
HT['ht-051'] = (() => {
  const h = boHinh(), O = [110, 106], R = 78, A = P(O, R, 20), B = P(O, R, 140)
  h.duongTron(O, R); h.duong(cung(O, R, 20, 140), { mau: DO, day: 3 }); h.doan(O, A).doan(O, B)
  goc(h, O, 20, 140, '120°'); so(h, giua(O, A), '3 cm', -70)
  h.diem(O, 'O', { huong: -90 }).diem(A, 'A', { huong: 20 }).diem(B, 'B', { huong: 140 })
  return xong(h, 220, 200, O)
})()

HT['ht-075'] = (() => {
  const h = boHinh(), O = [100, 112], R = 80, A = P(O, R, 70), B = P(O, R, 10)
  h.vung([O, ...cung(O, R, 10, 70)]); h.duongTron(O, R); h.doan(O, A).doan(O, B).doan(A, B)
  gach(h, O, A); gach(h, A, B); gach(h, O, B)
  goc(h, O, 10, 70, '60°', { mau: DO, r: 18 })
  h.ten(P(O, R, 40), 'm', { huong: 40 })
  h.diem(O, 'O', { huong: 200 }).diem(A, 'A', { huong: 75 }).diem(B, 'B', { huong: 5 })
  return xong(h, 212, 205, O)
})()

HT['ht-053'] = (() => {
  const h = boHinh(), y = 150, c1 = [70, 95], c2 = [228, 95], r = 55
  h.doan([10, y], [290, y], { day: 2 })
  h.duongTron(c1, r, { day: 3 }); h.duongTron(c1, r - 7, { day: 1, mau: NHAT })
  h.duongTron(c2, r, { dut: true, mau: NHAT, day: 1.4 })
  h.doan([c1[0] - r, 95], [c1[0] + r, 95], { mau: DO, day: 1.6 })
  h.diem(c1, null); so(h, c1, '650 mm', 90, DO)
  h.mui([70, y + 14], [228, y + 14], { mau: DO, day: 1.4 }); so(h, [149, y + 14], '1 vòng: C = πd', -90, DO)
  return xong(h, 300, 196, [150, 95])
})()

HT['ht-055'] = (() => {
  const h = boHinh(), O = [110, 103], R = 80, A = [30, 103], B = [190, 103]
  h.duongTron(O, R); h.doan(A, B, { dut: true, mau: NHAT, day: 1.2 })
  h.duong(cung([70, 103], 40, 180, 0), { mau: DO, day: 3 }); h.duong(cung([150, 103], 40, 180, 360), { mau: DO, day: 3 })
  so(h, [150, 103], '6 cm', 90)
  h.diem(A, 'A', { huong: 180 }).diem(O, 'O', { huong: 60 }).diem(B, 'B', { huong: 0 })
  return xong(h, 220, 198, O)
})()

HT['ht-193'] = (() => {
  const h = boHinh(), y = 136, A = [20, y], B = [250, y], k = 230 / 14, M = [20 + 6 * k, y], cL = giua(A, M), cR = giua(M, B), cB = giua(A, B)
  h.vung([...cung(cB, 115, 180, 0), ...cung(cR, 4 * k, 0, 180), ...cung(cL, 3 * k, 0, 180)])
  h.duong(cung(cB, 115, 180, 0), { day: 2.2 }); h.duong(cung(cL, 3 * k, 180, 0), { mau: DO, day: 2.2 }); h.duong(cung(cR, 4 * k, 180, 0), { mau: DO, day: 2.2 })
  h.doan(A, B, { day: 1.2 })
  so(h, cL, '6 cm', -90); so(h, cR, '8 cm', -90)
  h.diem(A, 'A', { huong: 225 }).diem(M, 'M', { huong: -90 }).diem(B, 'B', { huong: -45 })
  return xong(h, 270, 164, [135, 70])
})()

HT['ht-072'] = (() => {
  const h = boHinh(), s = 1.6, y0 = 112, Hh = [130, y0], A = [130 - 60 * s, y0], B = [130 + 60 * s, y0], M = [130, y0 - 47 * s], R = 5809 / 94 * s, O = [130, M[1] + R]
  const gB = Math.atan2(O[1] - B[1], B[0] - O[0]) * 180 / Math.PI, gA = 180 - gB
  h.duongTron(O, R, { dut: true, mau: NHAT, day: 1.2 })
  h.duong(cung(O, R, gB, gA), { day: 2.8 })
  h.doan(A, B, { day: 2 }).doan(M, Hh)
  h.doan(Hh, O, { mau: DO, dut: true }).doan(O, B, { mau: DO, dut: true })
  vuong(h, Hh, B, M)
  so(h, giua(M, Hh), '47 m', 180); so(h, giua(Hh, B, 0.55), '60 m', 90); h.ten(giua(O, B), 'R', { huong: -70, mau: DO })
  h.diem(A, 'A', { huong: 180 }).diem(B, 'B', { huong: 0 }).diem(M, 'M', { huong: 90 }).diem(Hh, 'H', { huong: 215 }).diem(O, 'O', { huong: 200, mau: DO })
  return xong(h, 260, 246, [130, 140])
})()

HT['ht-173'] = (() => {
  const h = boHinh(), O = [115, 122], R = 85, B = P(O, R, 90), A = P(O, R, 150), C = P(O, R, 30)
  h.duongTron(O, R); h.doan(B, A, { day: 2 }).doan(B, C, { day: 2 })
  for (const X of [A, B, C]) h.doan(O, X, { mau: DO, dut: true })
  goc(h, B, 210, 330, '120°', { r: 14, xa: 10, o: 300 })
  so(h, giua(A, B), '10 m', 135); so(h, giua(B, C), '10 m', 45)
  h.diem(A, 'A', { huong: 170 }).diem(B, 'B', { huong: 90 }).diem(C, 'C', { huong: 10 }).diem(O, 'O', { huong: -90, mau: DO })
  return xong(h, 230, 222, O)
})()

// ───────── 4.7 Hình quạt tròn ─────────
HT['ht-087'] = (() => {
  const h = boHinh(), O = [120, 150], R = 115, A = P(O, R, 30), B = P(O, R, 150)
  h.vung([O, ...cung(O, R, 30, 150)]); h.duong([O, ...cung(O, R, 30, 150)], { kin: true, day: 2 })
  goc(h, O, 30, 150, '120°'); so(h, giua(O, A), '1,2 m', -60)
  h.diem(O, 'O', { huong: -90 }).diem(A, 'A', { huong: 10 }).diem(B, 'B', { huong: 170 })
  return xong(h, 240, 178, [120, 90])
})()

HT['ht-153'] = (() => {
  const h = boHinh(), O = [135, 138], R = 116, r = 51.6
  h.vung([...cung(O, R, 15, 165), ...cung(O, r, 165, 15)])
  h.duong(cung(O, R, 15, 165), { day: 2 }); h.duong(cung(O, r, 15, 165), { day: 1.6 })
  h.doan(O, P(O, R, 15)).doan(O, P(O, R, 165))
  goc(h, O, 15, 165, '150°', { r: 16 })
  so(h, P(O, r / 2, 15), '12 cm', -75); so(h, P(O, R * 0.62, 165), '27 cm', -105)
  h.diem(O, 'O', { huong: -90 })
  return xong(h, 270, 166, [135, 80])
})()

HT['ht-202'] = (() => {
  const h = boHinh(), O = [135, 125], R = 114.4, r = 31.2, y = O[1]
  h.vung([...cung(O, R, 0, 180), ...cung(O, r, 180, 0)])
  h.duong(cung(O, R, 0, 180), { day: 2 }); h.duong(cung(O, r, 0, 180))
  h.doan([O[0] - R, y], [O[0] - r, y]).doan([O[0] + r, y], [O[0] + R, y]); h.doan([O[0] - r, y], [O[0] + r, y], { dut: true, mau: NHAT, day: 1.2 })
  kt(h, [O[0] - R, y + 16], [O[0], y + 16], '2,2 dm', -90); kt(h, [O[0] + r, y + 16], [O[0] + R, y + 16], '1,6 dm', -90)
  h.diem(O, null)
  return xong(h, 270, 172, [135, 70])
})()

HT['ht-121'] = (() => {
  const h = boHinh()
  const ve = (x0, r1, r2, ten) => {
    const A = [x0, 32], B = [x0 + 120, 32], C = [x0 + 120, 122], D = [x0, 122]
    h.vung([A, ...cung(A, r1, -90, 0)]); h.vung([B, ...cung(B, r2, 180, 270)])
    h.duong([A, B, C, D], { kin: true, day: 2 }); h.duong(cung(A, r1, -90, 0), { day: 1.4 }); h.duong(cung(B, r2, 180, 270), { day: 1.4 })
    so(h, [x0 + r1 / 2, 32], String(r1 / 3), 90, DO); so(h, [x0 + 120 - r2 / 2, 32], String(r2 / 3), 90, DO)
    h.diem(A, 'A', { huong: 150 }).diem(B, 'B', { huong: 30 }).diem(C, 'C', { huong: -45 }).diem(D, 'D', { huong: 225 })
    so(h, [x0 + 60, 124], ten, -90)
  }
  ve(18, 60, 60, 'Cách 1'); ve(172, 90, 30, 'Cách 2')
  return xong(h, 310, 152, [155, 76])
})()

// ───────── 4.8 Hình vành khăn ─────────
HT['ht-085'] = (() => {
  const h = boHinh(), O = [105, 105], tron = (r) => cung(O, r, 0, 360, 90)
  h.vung(tron(90)); h.vung(tron(60), { to: '#fff' }); h.vung(tron(30), { to: CAM })
  for (const r of [30, 60, 90]) h.duongTron(O, r)
  h.doan(O, [195, 105], { mau: DO, day: 1.4 })
  for (const x of [135, 165, 195]) h.diem([x, 105], null, { mau: DO })
  for (const x of [120, 150, 180]) so(h, [x, 105], '1', 90, DO)
  h.diem(O, 'O', { huong: -120 })
  return xong(h, 210, 210, O)
})()

HT['ht-131'] = (() => {
  const h = boHinh(), O = [120, 170], R = 140, r = 84
  h.vung([...cung(O, R, 45, 135), ...cung(O, r, 135, 45)])
  h.duong([...cung(O, R, 45, 135), ...cung(O, r, 135, 45)], { kin: true, day: 2 })
  h.doan(O, P(O, r, 45), { dut: true, day: 1.2 }).doan(O, P(O, r, 135), { dut: true, day: 1.2 }).doan(O, P(O, R, 90), { dut: true, day: 1.2, mau: DO })
  vuong(h, O, P(O, r, 45), P(O, r, 135))
  so(h, P(O, r / 2, 135), '3 dm', 200); so(h, P(O, 112, 90), '5 dm', 0, DO)
  h.diem(O, 'O', { huong: -90 })
  return xong(h, 240, 194, [120, 90])
})()

HT['ht-119'] = (() => {
  const h = boHinh(), O = [135, 115], R = 75, r = 50, t = 40, y = O[1]
  const bien = [[60, t], [85, t], [85, y], ...cung(O, r, 180, 360), [185, t], [210, t], [210, y], ...cung(O, R, 360, 180)]
  h.vung(bien); h.duong(bien, { kin: true, day: 2 })
  h.doan([60, y], [85, y], { dut: true, day: 1.2 }).doan([185, y], [210, y], { dut: true, day: 1.2 })
  const p1 = P(O, R, 225), p2 = P(O, r, -35)
  h.doan(O, p1, { mau: DO, dut: true }).doan(O, p2, { mau: DO, dut: true })
  so(h, giua(O, p1, 0.4), '15 cm', 135, DO); so(h, giua(O, p2), '10 cm', 45, DO)
  h.diem(O, 'O', { huong: 90 })
  kt(h, [48, t], [48, y], '15 cm', 180); kt(h, [185, t - 12], [210, t - 12], '5 cm', 90)
  return xong(h, 250, 202, [135, 100])
})()

HT['ht-083'] = (() => {
  const h = boHinh(), C = [125, 125], cL = [21, 190], cT = [190, 21]
  h.vung([[21, 177], [125, 177], [125, 203], [21, 203]]); h.vung([[177, 21], [203, 21], [203, 125], [177, 125]])
  h.vung([...cung(C, 78, -90, 0), ...cung(C, 52, 0, -90)], { to: CAM })
  h.vung(cung(cL, 13, 90, 270), { to: LA }); h.vung(cung(cT, 13, 0, 180), { to: LA })
  h.duong([...cung(cL, 13, 90, 270), ...cung(C, 78, -90, 0), ...cung(cT, 13, 0, 180), ...cung(C, 52, 0, -90)], { kin: true, day: 2 })
  h.doan([21, 177], [21, 203], { dut: true, day: 1.1 }).doan([125, 177], [125, 203], { dut: true, day: 1.1 }).doan([177, 21], [203, 21], { dut: true, day: 1.1 })
  h.doan(C, [125, 177], { mau: DO, dut: true, day: 1.3 }).doan(C, [203, 125], { mau: DO, dut: true, day: 1.3 })
  h.diem(C, null, { mau: DO })
  so(h, giua(C, [125, 177]), '4 cm', 180, DO); so(h, [150, 125], '6 cm', 90, DO)
  so(h, [73, 203], '8 cm', -90); so(h, [203, 73], '8 cm', 0)
  kt(h, [45, 179], [45, 201], '2 cm', 0)
  return xong(h, 254, 226, C)
})()

// ───────── 4.9 Hình viên phân ─────────
HT['ht-090'] = (() => {
  const h = boHinh(), O = [110, 118], R = 82, A = P(O, R, 30), B = P(O, R, 150), Hh = giua(A, B)
  h.vung(cung(O, R, 30, 150)); h.duongTron(O, R); h.doan(A, B, { day: 2 }).doan(O, A).doan(O, B)
  h.doan(O, Hh, { mau: DO, dut: true }); vuong(h, Hh, A, O, DO)
  goc(h, O, 30, 150, '120°', { r: 13, o: 58, xa: 6 }); so(h, giua(O, A), '6 cm', -60)
  h.diem(O, 'O', { huong: -90 }).diem(A, 'A', { huong: 10 }).diem(B, 'B', { huong: 170 }).diem(Hh, 'H', { huong: 90, mau: DO })
  return xong(h, 220, 212, O)
})()

HT['ht-125'] = (() => {
  const h = boHinh(), O = [130, 138], R = 110, B = [240, 138], C = [20, 138], A = P(O, R, 60)
  h.vung(cung(O, R, 0, 60)); h.vung(cung(O, R, 60, 180))
  h.duong(cung(O, R, 0, 180), { day: 2 }); h.doan(C, B, { day: 2 }).doan(A, B).doan(A, C)
  vuong(h, A, B, C)
  goc(h, B, 120, 180, '60°', { r: 16, o: 150 })
  so(h, giua(A, B), '10 m', 200)
  h.diem(A, 'A', { huong: 60 }).diem(B, 'B', { huong: -30 }).diem(C, 'C', { huong: 210 }).diem(O, 'O', { huong: -90 })
  return xong(h, 262, 166, [130, 90])
})()

HT['ht-190'] = (() => {
  const h = boHinh(), a = 62, A = [74, 182], B = [198, 182], E = [74, 58], O = [136, 182], O2 = [74, 120], M = [136, 120]
  h.vung([...cung(O, a, 180, 90), ...cung(O2, a, 0, -90)])
  h.duongTron(O, a); h.duongTron(O2, a)
  h.doan(A, B, { day: 2 }).doan(A, E, { day: 2 }).doan(E, B)
  h.doan(A, M, { mau: DO, dut: true }); h.doan(O, M, { dut: true, day: 1.2 }).doan(O2, M, { dut: true, day: 1.2 })
  vuong(h, O, A, M); vuong(h, O2, A, M)
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -20 }).diem(E, 'E', { huong: 110 }).diem(O, 'O', { huong: -60 }).diem(O2, "O'", { huong: 160 }).diem(M, 'M', { huong: 30 })
  return xong(h, 224, 258, [120, 140])
})()

HT['ht-093'] = (() => {
  const h = boHinh(), A = [50, 178], B = [170, 178], C = [50, 58], Mi = giua(B, C), r = 60 * Math.SQRT2
  h.vung([...cung(Mi, r, -45, 135), ...cung(A, 120, 90, 0)])
  h.duong(cung(Mi, r, -45, 135), { day: 2 }); h.duong(cung(A, 120, 0, 90), { day: 2 })
  h.doan(A, B, { day: 2 }).doan(A, C, { day: 2 }).doan(B, C, { dut: true, mau: DO })
  vuong(h, A, B, C)
  so(h, giua(A, B), '4 cm', -90); so(h, giua(A, C), '4 cm', 180)
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -60 }).diem(C, 'C', { huong: 150 })
  return xong(h, 212, 208, [105, 115])
})()

HT['ht-177'] = (() => {
  const h = boHinh(), O = [110, 110], R = 82, A = [28, 110], B = [192, 110], C = [110, 28], D = [110, 192], r2 = R * Math.SQRT2, E = [110, 28 + r2]
  h.vung([...cung(O, R, 180, 360), ...cung(C, r2, 315, 225)])
  h.duongTron(O, R); h.duong(cung(C, r2, 225, 315), { day: 2 })
  h.doan(A, B).doan(C, D, { dut: true, day: 1.2 }); h.doan(C, A, { mau: DO, dut: true }).doan(C, B, { mau: DO, dut: true })
  vuong(h, C, A, B, DO); vuong(h, O, B, C)
  h.diem(A, 'A', { huong: 180 }).diem(B, 'B', { huong: 0 }).diem(C, 'C', { huong: 90 }).diem(D, 'D', { huong: -90 }).diem(O, 'O', { huong: 225 }).diem(E, 'E', { huong: -45 })
  return xong(h, 220, 222, O)
})()

HT['ht-124'] = (() => {
  const h = boHinh(), O = [120, 120], R = 92
  for (let k = 0; k < 6; k++) {
    const th = 60 * k, canh = [...cung(P(O, R, th + 60), R, th + 240, th + 300), ...cung(P(O, R, th - 60), R, th + 60, th + 120)]
    h.vung(canh); h.duong(canh, { kin: true, day: 1.6 })
  }
  const A = P(O, R, 0), B = P(O, R, 60)
  h.doan(O, A, { mau: DO, dut: true }).doan(O, B, { mau: DO, dut: true }).doan(A, B, { mau: DO, dut: true })
  'ABCDEF'.split('').forEach((t, k) => h.diem(P(O, R, 60 * k), t, { huong: 60 * k }))
  h.diem(O, 'O', { huong: 90 })
  return xong(h, 240, 240, O)
})()

// ───────── 4.10 Hình ghép ─────────
HT['ht-092'] = (() => {
  const h = boHinh(), bien = [[55, 75], ...cung([95, 75], 40, 180, 0), [135, 195], [55, 195]]
  h.vung(bien); h.duong(bien, { kin: true, day: 2 }); h.doan([55, 75], [135, 75], { dut: true, day: 1.2 })
  h.doan([95, 75], [95, 35], { mau: DO, dut: true }); so(h, [95, 55], '1 m', 0, DO); h.diem([95, 75], null, { mau: DO })
  kt(h, [55, 209], [135, 209], '2 m', -90); kt(h, [149, 75], [149, 195], '3 m', 0)
  return xong(h, 200, 238, [95, 120])
})()

HT['ht-111'] = (() => {
  const h = boHinh(), x1 = 96, x2 = 174.5, yT = 28, yB = 128, B = [x1, yT], C = [x2, yT], A = [x1, yB], D = [x2, yB]
  h.vung(cung([x1, 78], 50, 90, 270)); h.vung(cung([x2, 78], 50, -90, 90)); h.vung([B, C, D, A], { to: CAM })
  h.duong([...cung([x1, 78], 50, 90, 270), ...cung([x2, 78], 50, -90, 90)], { kin: true, day: 2 })
  h.doan(A, B).doan(C, D)
  so(h, giua(A, B), '1,2 m', 180)
  h.diem(A, 'A', { huong: -110 }).diem(B, 'B', { huong: 110 }).diem(C, 'C', { huong: 70 }).diem(D, 'D', { huong: -70 })
  return xong(h, 270, 158, [135, 78])
})()

HT['ht-084'] = (() => {
  const h = boHinh(), O = [52, 190], R = 156, A = [52, 34], B = [208, 190], M = [130, 190]
  h.vung([O, ...cung(O, R, 90, 0), ...cung(M, 78, 0, 180)])
  h.duong([O, ...cung(O, R, 90, 0)], { day: 2 }); h.duong(cung(M, 78, 0, 180), { day: 2 }); h.doan(O, B, { day: 2 })
  vuong(h, O, B, A)
  so(h, giua(O, A), '6 cm', 180)
  h.diem(O, 'O', { huong: 225 }).diem(A, 'A', { huong: 135 }).diem(B, 'B', { huong: -45 }).diem(M, 'M', { huong: -90 })
  return xong(h, 230, 218, [130, 110])
})()

HT['ht-091'] = (() => {
  const h = boHinh(), y = 122, A = [20, y], B = [240, y], Pp = [130, y]
  h.vung([...cung(Pp, 110, 180, 0), ...cung([185, y], 55, 0, 180), ...cung([75, y], 55, 0, 180)])
  h.duong(cung(Pp, 110, 180, 0), { day: 2 }); h.duong(cung([75, y], 55, 180, 0), { day: 2 }); h.duong(cung([185, y], 55, 180, 0), { day: 2 })
  h.doan(A, B, { dut: true, mau: NHAT, day: 1.2 })
  so(h, [75, y], '4 cm', -90); so(h, [185, y], '4 cm', -90)
  h.diem(A, 'A', { huong: 225 }).diem(Pp, 'P', { huong: -90 }).diem(B, 'B', { huong: -45 })
  return xong(h, 260, 150, [130, 60])
})()

HT['ht-184'] = (() => {
  const h = boHinh(), A = [38, 25], D = [178, 25], B = [38, 165], C = [178, 165]
  h.vung([...cung(A, 140, -90, 0), C])
  h.duong([A, D, C, B], { kin: true, day: 2 }); h.duong(cung(A, 140, -90, 0), { day: 2 })
  vuong(h, A, D, B)
  so(h, giua(B, C), '14 cm', -90)
  h.diem(A, 'A', { huong: 135 }).diem(D, 'D', { huong: 45 }).diem(B, 'B', { huong: 225 }).diem(C, 'C', { huong: -45 })
  return xong(h, 216, 196, [108, 95])
})()

HT['ht-120'] = (() => {
  const h = boHinh(), a = 190, B = [32, 152], C = [222, 152], D = P(C, a, 150), A = [32, D[1]], Hh = [D[0], 152]
  h.vung([A, D, ...cung(C, a, 150, 180)])
  h.duong([A, D, C, B], { kin: true, day: 2 }); h.duong(cung(C, a, 150, 180), { day: 1.8 })
  h.doan(D, Hh, { mau: DO, dut: true }); vuong(h, Hh, C, D, DO); vuong(h, A, D, B, XANH, 6)
  goc(h, C, 150, 180, '30°', { r: 30, xa: 6 })
  h.ten(giua(B, C, 0.6), 'a', { huong: -90 }); h.ten(giua(C, D), 'a', { huong: 60 })
  h.diem(A, 'A', { huong: 135 }).diem(B, 'B', { huong: 225 }).diem(C, 'C', { huong: -20 }).diem(D, 'D', { huong: 60 }).diem(Hh, 'H', { huong: -90, mau: DO })
  return xong(h, 252, 184, [127, 100])
})()

HT['ht-123'] = (() => {
  const h = boHinh(), y = 125, A = [20, y], B = [170, y], C = [245, y], cAC = [132.5, y], cAB = [95, y], cBC = [207.5, y]
  h.vung([...cung(cAC, 112.5, 180, 0), B, ...cung(cAB, 75, 0, 180)]); h.vung(cung(cBC, 37.5, 180, 360))
  h.duong(cung(cAC, 112.5, 180, 0), { day: 2 }); h.duong(cung(cAB, 75, 180, 0), { day: 2 }); h.duong(cung(cBC, 37.5, 180, 360), { day: 2 })
  h.doan(A, C, { dut: true, mau: NHAT, day: 1.2 })
  so(h, cAB, '6', -90); so(h, cBC, '3', 90)
  h.diem(A, 'A', { huong: 225 }).diem(B, 'B', { huong: -120 }).diem(C, 'C', { huong: -20 })
  return xong(h, 268, 178, [132, 90])
})()

HT['ht-122'] = (() => {
  const h = boHinh(), R = 38, y = 128, Mc = [135, y]
  h.vung([...cung(Mc, 3 * R, 180, 0), [135 + R, y], ...cung(Mc, R, 0, 180)]); h.vung(cung([59, y], R, 180, 360)); h.vung(cung([211, y], R, 180, 360))
  h.duong(cung(Mc, 3 * R, 180, 0), { day: 2 }); h.duong(cung(Mc, R, 180, 0), { day: 2 }); h.duong(cung([59, y], R, 180, 360), { day: 2 }); h.duong(cung([211, y], R, 180, 360), { day: 2 })
  h.doan([21, y], [249, y], { dut: true, mau: NHAT, day: 1.2 })
  h.ten([40, y], 'R', { huong: -90 })
  const ds = [['A', 21, 180], ['O', 59, 90], ['B', 97, 130], ['M', 135, -90], ["B'", 173, 50], ["O'", 211, 90], ["A'", 249, 0]]
  for (const [t, x, g] of ds) h.diem([x, y], t, { huong: g })
  return xong(h, 276, 180, [135, 90])
})()

HT['ht-132'] = (() => {
  const h = boHinh(), y = 128, c = [135, y], Hp = [25, y], I = [245, y], Oo = [47, y], Bb = [223, y], N = [135, 18], Aa = [135, y + 88]
  h.vung([...cung(c, 110, 180, 0), ...cung([234, y], 11, 0, 180), ...cung([36, y], 11, 0, 180)]); h.vung(cung(c, 88, 180, 360))
  h.duong(cung(c, 110, 180, 0), { day: 2 }); h.duong(cung([36, y], 11, 0, 180)); h.duong(cung([234, y], 11, 0, 180)); h.duong(cung(c, 88, 180, 360), { day: 2 })
  h.doan(Hp, I, { dut: true, mau: NHAT, day: 1.2 }).doan(N, Aa, { dut: true, mau: NHAT, day: 1.2 })
  h.diem(Hp, 'H', { huong: 180 }).diem(Oo, 'O', { huong: -120 }).diem(Bb, 'B', { huong: -60 }).diem(I, 'I', { huong: 0 }).diem(N, 'N', { huong: 90 }).diem(Aa, 'A', { huong: -90 })
  so(h, [6, 214], 'HI = 20 cm', 0); so(h, [264, 214], 'BI = 2 cm', 180)
  return xong(h, 270, 236, [135, 110])
})()

HT['ht-182'] = (() => {
  const h = boHinh(), O = [115, 115], R = 90, A = [25, 115], B = [115, 25], C = [205, 115], D = [115, 205], Mm = [25, 25]
  const sao = [...cung([25, 25], 90, -90, 0), ...cung([205, 25], 90, 180, 270), ...cung([205, 205], 90, 90, 180), ...cung([25, 205], 90, 0, 90)]
  h.vung(cung(O, R, 0, 360, 90)); h.vung(sao, { to: '#fff' })
  h.duongTron(O, R, { day: 2 }); h.duong(sao, { kin: true, day: 1.8 })
  h.duong([A, B, C, D], { kin: true, day: 1.1, mau: NHAT })
  h.doan(A, C, { dut: true, mau: NHAT, day: 1.1 }).doan(B, D, { dut: true, mau: NHAT, day: 1.1 })
  h.doan(A, Mm, { mau: DO, dut: true }).doan(Mm, B, { mau: DO, dut: true }); vuong(h, Mm, A, B, DO)
  so(h, giua(Mm, B), '4 cm', 90, DO)
  h.diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: 70 }).diem(C, 'C', { huong: 0 }).diem(D, 'D', { huong: -90 }).diem(O, 'O', { huong: -45 }).diem(Mm, 'M', { huong: 135, mau: DO })
  return xong(h, 232, 232, O)
})()

HT['ht-186'] = (() => {
  const h = boHinh(), x0 = 30, y0 = 20, K = [x0, y0], M = [x0 + 90, y0], N = [x0, y0 + 90], O = [x0 + 90, y0 + 90]
  const canh0 = [...cung(M, 90, 180, 270), ...cung(N, 90, 0, 90)]
  const lx = (p) => [2 * O[0] - p[0], p[1]], ly = (p) => [p[0], 2 * O[1] - p[1]]
  for (const f of [(p) => p, lx, ly, (p) => lx(ly(p))]) { const c = canh0.map(f); h.vung(c); h.duong(c, { kin: true, day: 1.8 }) }
  h.duong([K, [x0 + 180, y0], [x0 + 180, y0 + 180], [x0, y0 + 180]], { kin: true, day: 2 })
  h.doan(M, [x0 + 90, y0 + 180], { dut: true, mau: NHAT, day: 1.1 }).doan(N, [x0 + 180, y0 + 90], { dut: true, mau: NHAT, day: 1.1 })
  so(h, [x0 + 90, y0 + 180], '10 cm', -90)
  h.diem(K, 'K', { huong: 135 }).diem(M, 'M', { huong: 90 }).diem(N, 'N', { huong: 180 }).diem(O, 'O', { huong: 0 })
  return xong(h, 240, 228, O)
})()

HT['ht-187'] = (() => {
  const h = boHinh(), x0 = 30, y0 = 20, E = [x0, y0 + 90], F = [x0 + 180, y0 + 90], c = [x0 + 90, y0 + 90], BL = [x0, y0 + 180], BR = [x0 + 180, y0 + 180]
  const bien = [...cung(c, 90, 180, 0), ...cung(BR, 90, 90, 180), ...cung(BL, 90, 0, 90)]
  h.vung(bien); h.duong(bien, { kin: true, day: 2 })
  h.duong([[x0, y0], [x0 + 180, y0], BR, BL], { kin: true, day: 2 })
  h.doan(E, F, { dut: true, mau: NHAT, day: 1.2 })
  so(h, [x0 + 45, y0 + 180], '5 cm', -90); so(h, [x0 + 135, y0 + 180], '5 cm', -90)
  h.diem(E, 'E', { huong: 180 }).diem(F, 'F', { huong: 0 })
  return xong(h, 240, 228, c)
})()

const tim = (kieu) => {
  const h = boHinh(), yP = 58, Pp = [42, yP], Q = [218, yP], N = [130, yP], cao = 88 * Math.sqrt(3), M = [130, yP + cao], A = [42, yP + cao], B = [218, yP + cao]
  const c1 = [86, yP], c2 = [174, yP], I = giua(A, N), J = giua(B, N)
  const duoi = kieu === 1 ? [...cung(Pp, 176, 0, -60), ...cung(Q, 176, 240, 180)]
    : [...cung(N, 88, 360, 300), ...cung(B, 88, 120, 180), ...cung(A, 88, 0, 60), ...cung(N, 88, 240, 180)]
  const bien = [...cung(c1, 44, 180, 0), ...cung(c2, 44, 180, 0), ...duoi]
  h.vung(bien)
  h.duong([A, B, N], { kin: true, day: 1, mau: NHAT }); h.duong([M, Pp, Q], { kin: true, day: 1, mau: NHAT })
  h.duong(bien, { kin: true, day: 2.4 })
  h.diem(Pp, 'P', { huong: 160 }).diem(Q, 'Q', { huong: 20 }).diem(N, 'N', { huong: -90 }).diem(M, 'M', { huong: -90 }).diem(A, 'A', { huong: 200 }).diem(B, 'B', { huong: -20 })
  if (kieu === 2) h.diem(I, 'I', { huong: 200 }).diem(J, 'J', { huong: -20 })
  return xong(h, 260, 238, [130, 120])
}
HT['ht-215'] = tim(1)
HT['ht-216'] = tim(2)

export const HINH_TRON_BT = HT

// Chạy thẳng file này = kiểm tên điểm đè đường (phải 0 lỗi).
if (process.argv[1] && process.argv[1].replace(/\\/g, '/').endsWith('hinh-tron-bt.mjs')) {
  let loi = 0
  for (const [id, svg] of Object.entries(HT)) { const l = kiemSvg(svg); if (l.length) { loi += l.length; console.log(id, l) } }
  console.log(Object.keys(HT).length, 'hình ·', loi, 'lỗi nhãn')
}
