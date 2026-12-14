// Hình vẽ bằng code cho Sổ tay Toán 12 (Thùy 10/12: "bài liên quan đến đồ thị hoặc hình vẽ nên có hình minh hoạ; hình xấu thì vẽ lại").
// Tên điểm do nhan_khong_de.mjs tự đặt chỗ (không đè nét). Gọi trong sổ tay bằng [HÌNH: id]; khoá = id.
import { boHinh } from '../../../../scripts/anh/nhan_khong_de.mjs'
import * as TD from './hinh-thiet-dien.mjs'

const XANH = '#1f3a5f', DO = '#d1495b', VANG = '#c98a00', TO = '#cfe3f7', NHAT = '#9db4cc'
const B = () => boHinh({ mau: XANH, co: 15 })
const daySo = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n)

// ── khung đồ thị: hệ trục Oxy, P(x, y) → toạ độ màn hình ──
function heTruc({ xmin, xmax, ymin, ymax, sx, sy = sx, tenX = 'x', tenY = 'y', huongX = tenX.length > 1 ? 80 : -60 }) {
  const ox = -xmin * sx + 24, oy = ymax * sy + 24
  const P = (x, y) => [ox + x * sx, oy - y * sy]
  const khung = [0, 0, (xmax - xmin) * sx + 52, (ymax - ymin) * sy + 48]
  const truc = (h) => {
    h.mui(P(xmin - 0.2 * 26 / sx, 0), P(xmax + 0.5 * 26 / sx, 0), { day: 1.3, dau: 8 })
    h.mui(P(0, ymin - 0.2 * 26 / sy), P(0, ymax + 0.5 * 26 / sy), { day: 1.3, dau: 8 })
    h.ten(P(xmax + 0.5 * 26 / sx, 0), tenX, { huong: huongX, nghieng: tenX.length === 1 }).ten(P(0, ymax + 0.5 * 26 / sy), tenY, { huong: 20, nghieng: tenY.length === 1 }).ten(P(0, 0), 'O', { huong: 225 })
    return h
  }
  return { P, khung, truc, tam: P((xmin + xmax) / 2, (ymin + ymax) / 2) }
}
const doThi = (P, f, a, b, n = 80) => daySo(a, b, n).map((x) => P(x, f(x)))
const so = (h, p, t, huong) => h.ten(p, t, { huong, nghieng: false })

// ── hình chiếu 3D (song song): x hướng ra trước-trái, y sang phải, z lên ──
const chieu = (O, ux, dx, uz) => ([x, y, z]) => [O[0] + y * ux[0] + x * dx[0] + z * uz[0], O[1] + y * ux[1] + x * dx[1] + z * uz[1]]
const elip = (c, rx, ry, t0 = 0, t1 = 2 * Math.PI, n = 72) => daySo(t0, t1, n).map((t) => [c[0] + rx * Math.cos(t), c[1] - ry * Math.sin(t)])

// khung SVG vừa các điểm + lề
const vua = (ds, le = 26) => { const xs = ds.map((p) => p[0]), ys = ds.map((p) => p[1]); const x0 = Math.min(...xs) - le, y0 = Math.min(...ys) - le; return [x0, y0, Math.max(...xs) + le - x0, Math.max(...ys) + le - y0] }

export const HINH = {}

// Bài thể tích theo thiết diện: dải 3 hình (hinh-thiet-dien.mjs)
for (const n of [55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70]) HINH[`c${n}-thiet-dien`] = TD[`hinhC${n}`]()

// Câu 1 — tiếp tuyến của y = (2x−1)/(x−1) tại x = 2
{
  const { P, khung, truc, tam } = heTruc({ xmin: -3, xmax: 6, ymin: -2, ymax: 7, sx: 24 })
  const f = (x) => (2 * x - 1) / (x - 1)
  const h = B()
  h.doan(P(1, -2), P(1, 7), { dut: true, mau: NHAT, day: 1.2 }).doan(P(-3, 2), P(6, 2), { dut: true, mau: NHAT, day: 1.2 })
  truc(h)
  h.duong(doThi(P, f, -3, 0.75)).duong(doThi(P, f, 1.2, 6))
  h.doan(P(-1.4, 6.4), P(6, -1), { mau: DO, day: 2 })
  h.doan(P(2, 3), P(2, 0), { dut: true, day: 1 }).doan(P(2, 3), P(0, 3), { dut: true, day: 1 })
  h.diem(P(2, 3), 'M', { huong: 30 })
  so(h, P(2, 0), '2', -90); so(h, P(0, 3), '3', 180); so(h, P(1, 0), '1', -120); so(h, P(0, 2), '2', 160)
  h.ten(P(5, 2.25), '(C)', { huong: 90 }).ten(P(-0.9, 5.9), 'd', { huong: 0, mau: DO })
  HINH['c1-tiep-tuyen'] = h.svg(khung, 270, tam)
}

// Câu 2 — khoảng cách từ M đến hai tiệm cận của y = (2x−1)/(x+1)
{
  const { P, khung, truc, tam } = heTruc({ xmin: -6, xmax: 4, ymin: -3, ymax: 7, sx: 22 })
  const f = (x) => 2 - 3 / (x + 1)
  const h = B()
  h.doan(P(-1, -3), P(-1, 7), { dut: true, mau: NHAT, day: 1.2 }).doan(P(-6, 2), P(4, 2), { dut: true, mau: NHAT, day: 1.2 })
  truc(h)
  h.duong(doThi(P, f, -6, -1.6)).duong(doThi(P, f, -0.4, 4))
  const s = Math.sqrt(3), M1 = [-1 + s, 2 - s], M2 = [-1 - s, 2 + s]
  for (const [x, y] of [M1, M2]) h.doan(P(x, y), P(-1, y), { mau: DO, day: 1.6 }).doan(P(x, y), P(x, 2), { mau: DO, day: 1.6 })
  h.diem(P(...M1), 'M₁', { huong: -45 }).diem(P(...M2), 'M₂', { huong: 135 })
  h.ten(P(-1, 6.6), 'x = −1', { huong: 0, nghieng: false }).ten(P(3.2, 2), 'y = 2', { huong: 90, nghieng: false })
  HINH['c2-tiem-can'] = h.svg(khung, 260, tam)
}

// Câu 4 — tấm bìa vuông cạnh 12 cắt 4 góc cạnh x, gấp thành hộp không nắp
{
  const h = B(), k = 12, x0 = 14, y0 = 14, c = 11, xx = 2 * c // 1 cm = 13 px, x minh hoạ = 2 cm
  const Q = (i, j) => [x0 + i, y0 + j], L = k * c
  for (const [i, j] of [[0, 0], [L - xx, 0], [0, L - xx], [L - xx, L - xx]]) h.vung([Q(i, j), Q(i + xx, j), Q(i + xx, j + xx), Q(i, j + xx)], { to: '#d9dee5' })
  h.duong([Q(0, 0), Q(L, 0), Q(L, L), Q(0, L)], { kin: true })
  for (const [i, j] of [[0, 0], [L - xx, 0], [0, L - xx], [L - xx, L - xx]]) h.duong([Q(i, j), Q(i + xx, j), Q(i + xx, j + xx), Q(i, j + xx)], { kin: true, day: 1.2 })
  h.duong([Q(xx, xx), Q(L - xx, xx), Q(L - xx, L - xx), Q(xx, L - xx)], { kin: true, dut: true, day: 1.1 })
  h.ten(Q(L / 2, L), '12 cm', { huong: -90, nghieng: false }).ten(Q(xx / 2, 0), 'x', { huong: 90 }).ten(Q(0, xx / 2), 'x', { huong: 180 })
  // hộp: đáy 12 − 2x, cao x (vẽ phối cảnh)
  const bx = 196, by = 150, a = 118, cao = 46, d = [46, -34]
  const F = (p) => [bx + p[0], by + p[1]]
  const A = F([0, 0]), Bq = F([a, 0]), Cq = F([a + d[0], d[1]]), Dq = F([d[0], d[1]])
  const up = (p) => [p[0], p[1] - cao]
  h.vung([up(A), up(Bq), up(Cq), up(Dq)], { to: '#eef3f8' })
  h.duong([A, Bq, up(Bq), up(A)], { kin: true }).duong([Bq, Cq, up(Cq), up(Bq)], { kin: true }).duong([up(A), up(Dq), up(Cq)])
  h.doan(A, Dq, { dut: true, day: 1.1 }).doan(Dq, Cq, { dut: true, day: 1.1 }).doan(Dq, up(Dq), { dut: true, day: 1.1 })
  h.ten([(A[0] + Bq[0]) / 2, A[1]], '12 − 2x', { huong: -90, nghieng: false }).ten([A[0], A[1] - cao / 2], 'x', { huong: 180 })
  HINH['c4-hop'] = h.svg([0, 0, 372, 182], 330, [186, 92])
}

// Câu 5 — kéo dây A → M trên bờ, M → C dưới nước
{
  const h = B(), yb = 120, km = 62, xA = 24, xB = xA + 4 * km, xM = xB - (4 / 3) * km
  const A = [xA, yb], Bp = [xB, yb], M = [xM, yb], C = [xB, yb - km]
  h.vung([[0, 0], [340, 0], [340, yb], [0, yb]], { to: '#e3f0fb' })
  h.doan([4, yb], [336, yb], { day: 1.3 })
  h.doan(A, M, { mau: DO, day: 3 }).doan(M, C, { mau: DO, day: 2.2, dut: true }).doan(Bp, C, { dut: true, day: 1.2 })
  h.vuong(Bp, [-1, 0], [0, -1], 8)
  h.diem(A, 'A', { huong: -90 }).diem(M, 'M', { huong: -90 }).diem(Bp, 'B', { huong: -90 }).diem(C, 'C', { huong: 45 })
  h.ten([xB, yb - km / 2], '1 km', { huong: 0, nghieng: false }).ten([(xA + xB) / 2, yb + 26], '4 km', { huong: -90, nghieng: false })
  h.mui([(xA + xB) / 2 - 22, yb + 30], A.map((v, i) => i ? yb + 30 : v + 1), { day: 1, dau: 7 }).mui([(xA + xB) / 2 + 22, yb + 30], [xB - 1, yb + 30], { day: 1, dau: 7 })
  h.ten([(xM + xB) / 2, yb], 'x', { huong: 90 }).ten([60, 30], 'Biển', { huong: 0, nghieng: false })
  HINH['c5-bo-bien'] = h.svg([0, 0, 340, 168], 300, [170, 80])
}

// Câu 9 — đường thẳng AB cắt mặt phẳng (Oxy) tại N
{
  const S = chieu([150, 120], [26, 0], [-15, 11], [0, -52])
  const h = B()
  const goc = [[-1, -3, 0], [6, -3, 0], [6, 5, 0], [-1, 5, 0]].map(S)
  h.vung(goc, { to: '#e8f1fa' }).duong(goc, { kin: true, day: 1.2, mau: NHAT })
  const A = S([4, 2, -1]), Bp = S([1, -1, 2]), N = S([3, 1, 0])
  h.doan(A, N, { dut: true }).doan(N, Bp).doan(Bp, S([1 - 1, -1 - 1, 2 + 1]), { day: 1.2 }).doan(A, S([4 + 0.6, 2 + 0.6, -1 - 0.6]), { dut: true, day: 1.2 })
  h.diem(A, 'A', { huong: 0 }).diem(Bp, 'B', { huong: 0 }).diem(N, 'N', { huong: -30 })
  h.ten(S([5.3, 3.6, 0]), '(Oxy)', { huong: 90, nghieng: false })
  HINH['c9-thang-hang'] = h.svg(vua([...goc, A, Bp, S([0, -2, 3]), S([4.6, 2.6, -1.6])]), 250, S([2.5, 1, 0]))
}

// Câu 13 — lập phương cạnh 20: kiến vàng đi A → D′, kiến đen đi D → B
{
  const h = B(), a = 130, d = [62, -46]
  const D = [30, 200], A = [30 + a, 200], Ap = [30 + a, 200 - a], Dp = [30, 200 - a]
  const Bq = [A[0] + d[0], A[1] + d[1]], C = [D[0] + d[0], D[1] + d[1]]
  const Bp = [Ap[0] + d[0], Ap[1] + d[1]], Cp = [Dp[0] + d[0], Dp[1] + d[1]]
  h.duong([D, A, Ap, Dp], { kin: true }).duong([A, Bq, Bp, Ap]).duong([Dp, Cp, Bp])
  h.doan(D, C, { dut: true, day: 1.2 }).doan(C, Bq, { dut: true, day: 1.2 }).doan(C, Cp, { dut: true, day: 1.2 })
  h.doan(A, Dp, { mau: VANG, day: 2.6 }).doan(D, Bq, { mau: '#333', day: 2.2, dut: true })
  const P = [A[0] + (Dp[0] - A[0]) * 0.42, A[1] + (Dp[1] - A[1]) * 0.42], Q = [D[0] + (Bq[0] - D[0]) * 0.5, D[1] + (Bq[1] - D[1]) * 0.5]
  h.doan(P, Q, { mau: DO, day: 1.6, dut: true })
  h.diem(A, 'A', { huong: -60 }).diem(Bq, 'B', { huong: -20 }).diem(C, 'C', { huong: 150 }).diem(D, 'D', { huong: -120 })
  h.diem(Ap, "A'", { huong: 60 }).diem(Bp, "B'", { huong: 30 }).diem(Cp, "C'", { huong: 120 }).diem(Dp, "D'", { huong: 150 })
  h.diem(P, 'P', { mau: VANG, huong: 20 }).diem(Q, 'Q', { huong: -90 })
  HINH['c13-lap-phuong'] = h.svg([0, 0, 250, 230], 240, [125, 130])
}

// Câu 15 — ba lực tác động vào mặt bàn: F₁, F₂ nằm trên mặt bàn, góc 100°; F₃ thẳng đứng
{
  const h = B()
  const FL = [70, 180], FR = [260, 180], BR = [330, 126], BL = [140, 126], day = 10
  const xuong = (p, k) => [p[0], p[1] + k]
  // chân bàn
  for (const p of [[FL[0] + 10, FL[1]], [FR[0] - 10, FR[1]], [BR[0] - 10, BR[1] + 4]]) h.doan(xuong(p, day), xuong(p, 78), { day: 5, mau: '#8a6a45' })
  h.doan(xuong([BL[0] + 10, BL[1] + 4], day), xuong([BL[0] + 10, BL[1] + 4], 52), { day: 5, mau: '#b59a78' })
  h.vung([FL, FR, BR, BL], { to: '#f3dfbf' }).vung([FL, FR, xuong(FR, day), xuong(FL, day)], { to: '#d9b98c' }).vung([FR, BR, xuong(BR, day), xuong(FR, day)], { to: '#c9a678' })
  h.duong([FL, FR, BR, BL], { kin: true, day: 1.2, mau: '#8a6a45' }).duong([FL, xuong(FL, day), xuong(FR, day), xuong(BR, day), BR], { day: 1.2, mau: '#8a6a45' }).doan(FR, xuong(FR, day), { day: 1.2, mau: '#8a6a45' })
  const O = [205, 152]
  const u2 = [0.93, -0.37]
  h.mui(O, [O[0] - 92, O[1]], { mau: DO, day: 2.4 }).mui(O, [O[0] + u2[0] * 80, O[1] + u2[1] * 80], { mau: DO, day: 2.4 }).mui(O, [O[0], O[1] - 120], { mau: DO, day: 2.4 })
  h.cung(O, 22, Math.PI, 2 * Math.PI + Math.atan2(u2[1], u2[0]), { mau: XANH, day: 1.2 })
  h.vuong(O, [-1, 0], [0, -1], 9)
  h.diem(O, 'O', { huong: -100 })
  h.ten([O[0] - 92, O[1]], 'F₁', { huong: 120, mau: DO }).ten([O[0] + u2[0] * 80, O[1] + u2[1] * 80], 'F₂', { huong: 60, mau: DO }).ten([O[0], O[1] - 120], 'F₃', { huong: 0, mau: DO })
  h.ten([O[0] + 10, O[1] - 26], '100°', { huong: 60, nghieng: false })
  HINH['c15-ba-luc'] = h.svg([40, 20, 310, 250], 290, [190, 140])
}

// Câu 16 — tấm gỗ tròn treo bởi ba dây OA, OB, OC đôi một vuông góc
{
  const h = B(), r = 120, ry = 36, hh = r / Math.SQRT2
  const O = [200, 34], I = [200, 34 + hh]
  const tren = (t) => [I[0] + r * Math.cos(t), I[1] - ry * Math.sin(t)]
  const A = tren(248 * Math.PI / 180), Bp = tren(8 * Math.PI / 180), C = tren(128 * Math.PI / 180)
  // trần nhà
  h.doan([140, 34], [260, 34], { day: 2 })
  for (let x = 146; x <= 256; x += 12) h.doan([x, 34], [x + 8, 26], { day: 1, mau: NHAT })
  // tấm gỗ: mặt trên + bề dày
  const vien = elip(I, r, ry), day = 9
  h.vung([...elip(I, r, ry, Math.PI, 2 * Math.PI).map((p) => [p[0], p[1] + day]), ...elip(I, r, ry, Math.PI, 2 * Math.PI).reverse()], { to: '#d9b98c' })
  h.vung(vien, { to: '#f3dfbf' })
  h.duong(vien, { day: 1.4, mau: '#8a6a45' }).duong(elip(I, r, ry, Math.PI, 2 * Math.PI).map((p) => [p[0], p[1] + day]), { day: 1.4, mau: '#8a6a45' })
  h.doan([I[0] - r, I[1]], [I[0] - r, I[1] + day], { day: 1.4, mau: '#8a6a45' }).doan([I[0] + r, I[1]], [I[0] + r, I[1] + day], { day: 1.4, mau: '#8a6a45' })
  // dây + lực căng
  for (const [p, ten, huong] of [[A, 'F₁', 180], [Bp, 'F₂', 30], [C, 'F₃', 150]]) {
    h.doan(O, p, { day: 1.3 })
    const l = Math.hypot(p[0] - O[0], p[1] - O[1]), k = Math.min(62, 0.8 * l) / l, q = [O[0] + (p[0] - O[0]) * k, O[1] + (p[1] - O[1]) * k]
    h.mui(O, q, { mau: DO, day: 2.4 }).ten(q, ten, { huong, mau: DO })
  }
  h.mui(I, [I[0], I[1] + 78], { mau: XANH, day: 2.4 }).ten([I[0], I[1] + 78], 'P', { huong: 0 })
  h.diem(O, 'O', { huong: 90 }).diem(A, 'A', { huong: -100 }).diem(Bp, 'B', { huong: 0 }).diem(C, 'C', { huong: 150 })
  HINH['c16-tam-go'] = h.svg([60, 0, 290, 200], 280, [200, 100])
}

// Câu 41 — y = x² (x ≤ 1), y = 1/x (x > 1); diện tích từ −1 đến 2
{
  const { P, khung, truc, tam } = heTruc({ xmin: -1.8, xmax: 3.4, ymin: 0, ymax: 2.4, sx: 54 })
  const f = (x) => (x <= 1 ? x * x : 1 / x)
  const h = B()
  h.vung([P(-1, 0), ...doThi(P, f, -1, 1, 40), ...doThi(P, f, 1, 2, 20), P(2, 0)], { to: TO })
  truc(h)
  h.duong(doThi(P, f, -1.5, 1, 60)).duong(doThi(P, f, 1, 3.3, 40))
  h.doan(P(-1, 0), P(-1, 1), { dut: true, day: 1 }).doan(P(2, 0), P(2, 0.5), { dut: true, day: 1 }).doan(P(1, 0), P(1, 1), { dut: true, day: 1 })
  so(h, P(-1, 0), '−1', -90); so(h, P(1, 0), '1', -90); so(h, P(2, 0), '2', -90)
  h.ten(P(-1.5, 2.25), 'y = x²', { huong: 0, nghieng: false }).ten(P(2.9, 1 / 2.9), 'y = 1/x', { huong: 90, nghieng: false })
  HINH['c41-dien-tich'] = h.svg(khung, 290, tam)
}

// Câu 42 — đồ thị gồm nửa đường tròn tâm (2; 0) bán kính 2 và đường gấp khúc
{
  const { P, khung, truc, tam } = heTruc({ xmin: -0.4, xmax: 7.6, ymin: 0, ymax: 2.6, sx: 36 })
  const h = B()
  truc(h)
  h.duong(daySo(Math.PI, 0, 60).map((t) => P(2 + 2 * Math.cos(t), 2 * Math.sin(t))), { day: 2.2 }).duong([P(4, 0), P(6, 2), P(7, 2)], { day: 2.2 })
  for (const x of [2, 6, 7]) h.doan(P(x, 0), P(x, 2), { dut: true, day: 1 })
  h.doan(P(0, 2), P(2, 2), { dut: true, day: 1 })
  so(h, P(2, 0), '2', -90); so(h, P(4, 0), '4', -90); so(h, P(6, 0), '6', -90); so(h, P(7, 0), '7', -90); so(h, P(0, 2), '2', 180)
  h.ten(P(3.2, 2.2), 'y = f(x)', { huong: 30, nghieng: false })
  HINH['c42-do-thi'] = h.svg(khung, 300, tam)
}

// Câu 44 — đồ thị vận tốc trong 8 giây cuối: 3 giây chạy đều 10 m/s, 5 giây phanh
{
  const { P, khung, truc, tam } = heTruc({ xmin: 0, xmax: 8.8, ymin: 0, ymax: 11.5, sx: 30, sy: 13, tenX: 't (s)', tenY: 'v (m/s)' })
  const h = B()
  h.vung([P(0, 0), P(0, 10), P(3, 10), P(8, 0)], { to: TO })
  truc(h)
  h.duong([P(0, 10), P(3, 10), P(8, 0)], { day: 2.2, mau: DO })
  h.doan(P(3, 0), P(3, 10), { dut: true, day: 1 })
  so(h, P(3, 0), '3', -90); so(h, P(8, 0), '8', -90); so(h, P(0, 10), '10', 180)
  h.ten(P(1.5, 5), '30 m', { huong: 0, nghieng: false }).ten(P(4.3, 3.4), '25 m', { huong: 0, nghieng: false })
  HINH['c44-van-toc'] = h.svg(khung, 300, tam)
}

// Câu 45 — đồ thị vận tốc xe khách trong 30 phút
{
  const { P, khung, truc, tam } = heTruc({ xmin: 0, xmax: 33, ymin: 0, ymax: 1350, sx: 8.4, sy: 0.13, tenX: 't (phút)', tenY: 'v (m/phút)' })
  const h = B()
  h.vung([P(0, 0), P(10, 1000), P(20, 1200), P(30, 1100), P(30, 0)], { to: TO })
  truc(h)
  h.duong([P(0, 0), P(10, 1000), P(20, 1200), P(30, 1100)], { day: 2.2, mau: DO })
  for (const [t, v] of [[10, 1000], [20, 1200], [30, 1100]]) h.doan(P(t, 0), P(t, v), { dut: true, day: 1 })
  h.doan(P(0, 1000), P(10, 1000), { dut: true, day: 1 }).doan(P(0, 1200), P(20, 1200), { dut: true, day: 1 })
  so(h, P(10, 0), '10', -90); so(h, P(20, 0), '20', -90); so(h, P(30, 0), '30', -90); so(h, P(0, 1000), '1000', 180); so(h, P(0, 1200), '1200', 180)
  HINH['c45-van-toc'] = h.svg([-14, 0, khung[2] + 30, khung[3]], 320, tam)
}

// Câu 59 — miền giữa hai nhánh hypebol (H₁), (H₂), từ y = −12 đến y = 6, quay quanh Oy
{
  const { P, khung, truc, tam } = heTruc({ xmin: 0, xmax: 9.6, ymin: -12.6, ymax: 7, sx: 30, sy: 14 })
  const x1 = (y) => Math.sqrt((y * y + 140) / 4), x2 = (y) => Math.sqrt((y * y + 120) / 4)
  const ys = daySo(-12, 6, 60)
  const h = B()
  h.vung([...ys.map((y) => P(x1(y), y)), ...ys.slice().reverse().map((y) => P(x2(y), y))], { to: TO })
  truc(h)
  h.duong(ys.map((y) => P(x1(y), y)), { day: 2 }).duong(ys.map((y) => P(x2(y), y)), { day: 2, mau: DO })
  h.doan(P(0, 6), P(x1(6), 6), { dut: true, day: 1 }).doan(P(0, -12), P(x1(-12), -12), { dut: true, day: 1 })
  so(h, P(0, 6), '6', 180); so(h, P(0, -12), '−12', 180)
  h.ten(P(x1(-6), -6), '(H₁)', { huong: 0 }).ten(P(x2(2.5), 2.5), '(H₂)', { huong: 180, mau: DO })
  HINH['c59-hypebol'] = h.svg([-14, 0, khung[2] + 14, khung[3]], 250, tam)
}

// Câu 66 — hình chiếu H của A lên mặt phẳng (P)
{
  const h = B()
  const goc = [[20, 150], [230, 150], [290, 90], [80, 90]]
  h.vung(goc, { to: '#e8f1fa' }).duong(goc, { kin: true, day: 1.2, mau: NHAT })
  const A = [165, 24], H = [165, 122]
  h.doan(A, H).vuong(H, [0, -1], [1, 0], 8)
  h.mui(H, [H[0], H[1] - 46], { mau: DO, day: 1.8 }).ten([H[0], H[1] - 46], 'n', { huong: 180, mau: DO })
  h.diem(A, 'A', { huong: 0 }).diem(H, 'H', { huong: -90 })
  h.ten(goc[0], '(P)', { huong: 30, nghieng: false })
  HINH['c66-hinh-chieu'] = h.svg([0, 0, 310, 170], 260, [155, 100])
}

// Câu 70 — hai flycam A, B cùng độ cao 5 m; A′ đối xứng A qua mặt đất; M = A′B ∩ (Oxy)
{
  const S = chieu([0, 0], [30, 0], [-15, 11], [0, -24])
  const h = B()
  const san = [[-7, -7, 0], [4.5, -7, 0], [4.5, 3.8, 0], [-7, 3.8, 0]].map(S)
  h.vung(san, { to: '#eef5ea' }).duong(san, { kin: true, day: 1, mau: NHAT })
  const O = S([0, 0, 0])
  h.mui(S([-7, 0, 0]), S([5.5, 0, 0]), { day: 1.2, dau: 8 }).mui(S([0, -7, 0]), S([0, 5, 0]), { day: 1.2, dau: 8 }).mui(O, S([0, 0, 7.5]), { day: 1.2, dau: 8 })
  h.ten(S([5.5, 0, 0]), 'x', { huong: 180 }).ten(S([0, 5, 0]), 'y', { huong: -60 }).ten(S([0, 0, 7.5]), 'z', { huong: 0 })
  const A = S([3, 2, 5]), Bp = S([-6, -6, 5]), A0 = S([3, 2, 0]), B0 = S([-6, -6, 0]), Ap = S([3, 2, -5]), M = S([-1.5, -2, 0])
  h.doan(A, A0, { dut: true, day: 1.1 }).doan(A0, Ap, { dut: true, day: 1.1, mau: NHAT }).doan(Bp, B0, { dut: true, day: 1.1 })
  h.doan(Ap, M, { dut: true, mau: DO, day: 1.4 }).doan(A, M, { mau: DO, day: 2 }).doan(M, Bp, { mau: DO, day: 2 })
  h.diem(O, 'O', { huong: 135 }).diem(A, 'A', { huong: 0 }).diem(Bp, 'B', { huong: 90 }).diem(Ap, "A'", { huong: 0 }).diem(M, 'M', { huong: -100 })
  HINH['c70-flycam'] = h.svg(vua([...san, A, Bp, Ap, S([0, 0, 7.5]), S([5.5, 0, 0]), S([0, 5, 0])], 20), 320, S([0, 0, 2]), 22)
}

// Câu 71 — A, B cùng phía (P): lấy A′ đối xứng A qua (P), M = A′B ∩ (P)
{
  const h = B()
  const goc = [[20, 150], [280, 150], [340, 80], [80, 80]]
  h.vung(goc, { to: '#e8f1fa' }).duong(goc, { kin: true, day: 1.2, mau: NHAT })
  const A = [120, 34], H = [120, 115], Ap = [120, 196], Bp = [270, 28]
  const t = (Ap[1] - 115) / (Ap[1] - Bp[1]), M = [Ap[0] + (Bp[0] - Ap[0]) * t, 115]
  h.doan(A, H, { dut: true, day: 1.2 }).doan(H, Ap, { dut: true, day: 1.2 }).vuong(H, [0, -1], [1, 0], 7)
  h.doan(A, M, { mau: DO, day: 2 }).doan(M, Bp, { mau: DO, day: 2 }).doan(Ap, M, { dut: true, mau: DO, day: 1.4 })
  h.diem(A, 'A', { huong: 180 }).diem(Bp, 'B', { huong: 0 }).diem(Ap, "A'", { huong: 180 }).diem(H, 'H', { huong: 200 }).diem(M, 'M', { huong: -60 })
  h.ten(goc[0], '(P)', { huong: 30, nghieng: false })
  HINH['c71-doi-xung'] = h.svg([0, 10, 360, 200], 280, [180, 110])
}

// Câu 72 — hai trạm phát A, B trên không; hai trạm thu M, N trên mặt đất, MN = 5
{
  const S = chieu([70, 175], [15, 0], [-9, 7], [0, -13])
  const h = B()
  const san = [[-1, -2, 0], [11, -2, 0], [11, 15, 0], [-1, 15, 0]].map(S)
  h.vung(san, { to: '#e8f1fa' }).duong(san, { kin: true, day: 1.2, mau: NHAT })
  const A = S([1, 1, 3]), Bp = S([10, 13, 6]), M = S([3, 11 / 3, 0]), N = S([6, 23 / 3, 0])
  h.doan(A, S([1, 1, 0]), { dut: true, day: 1 }).doan(Bp, S([10, 13, 0]), { dut: true, day: 1 })
  h.doan(A, M, { mau: DO, day: 2 }).doan(M, N, { day: 2.4 }).doan(N, Bp, { mau: DO, day: 2 })
  h.diem(A, 'A', { huong: 90 }).diem(Bp, 'B', { huong: 90 }).diem(M, 'M', { huong: -90 }).diem(N, 'N', { huong: -90 })
  h.ten(san[0], '(Oxy)', { huong: 150, nghieng: false })
  HINH['c72-tram'] = h.svg(vua([...san, A, Bp], 22), 290, S([5, 6, 1]), 18)
}
