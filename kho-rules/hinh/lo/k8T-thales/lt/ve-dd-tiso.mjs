// ve-dd-tiso.mjs — 11 hình cho LÝ THUYẾT + VÍ DỤ bài HH00164 "Tỉ số đường cao, tỉ số diện tích hai tam giác đồng dạng" khối 8T (05/12).
//   node kho-rules/hinh/lo/k8T-thales/lt/ve-dd-tiso.mjs        → kho-rules/hinh/lo/k8T-thales/lt/ra-dd/ddt_<ten>.png + .svg
// Lý thuyết: ddt_duong_cao (cặp tam giác + hai đường cao) · ddt_trung_tuyen · ddt_phan_giac · ddt_song_song (DE ∥ BC, AD/AB = 2/3)
//            ddt_hcn_noi_tiep (hình chữ nhật MNPQ nội tiếp, AH cắt MN tại K) · ddt_bong (vật + cọc + bóng nắng)
// Ví dụ:     ddt_vd_hai_tam_giac (13–21–20, k = 2/3) · ddt_vd_dien_tich (13–14–15 và gấp 1,5) · ddt_vd_hinh_vuong (BC = 30, AH = 20, cạnh 12)
//            ddt_vd_bong (cột cờ) · ddt_vd_song (đo bề rộng sông).
// Toạ độ DỰNG theo dữ kiện (song song = cùng tỉ số, chân đường cao = foot, phân giác chia cạnh theo tỉ số hai cạnh kề…), console.assert các dữ kiện.
// Tên điểm + số đo KHÔNG đặt tay: bộ dò `canh().xong()` thử các chỗ quanh điểm, nhận chỗ đầu tiên mà kiemSvg (Thùy 05/12) không báo đè.
import { P, seg, dot, label, num, tick, angleMark, rightAngle, lerp, mid, foot, inter, dist, goc, hinh, xuatTat } from '../../../../../scripts/anh/ve_hinh_lib.mjs'
import { kiemSvg } from '../../../../../scripts/anh/nhan_khong_de.mjs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
const RA = join(dirname(fileURLToPath(import.meta.url)), 'ra-dd')
const near = (a, b, e = 1e-6) => Math.abs(a - b) < e * Math.max(1, Math.abs(a), Math.abs(b))
const ok = (dk, ten) => { if (!dk) { console.error('✘ dữ kiện sai:', ten); process.exitCode = 1 } }
const sub = (a, b) => P(a.x - b.x, a.y - b.y)
const par = (a, b, c, d) => near((b.x - a.x) * (d.y - c.y) - (b.y - a.y) * (d.x - c.x), 0, 1e-6)
const doi = (pts, dx, k = 1, goc0 = P(0, 0)) => pts.map((p) => P(goc0.x + (p.x - goc0.x) * k + dx, goc0.y + (p.y - goc0.y) * k))

// ── bộ dò chỗ đặt chữ (cùng phép đo khung chữ của nhan_khong_de / kiem_nhan) ──
const BE_RONG = (t, co) => [...t].reduce((s, ch) => s + co * (/[A-Z]/.test(ch) ? 0.68 : /[a-z0-9]/.test(ch) ? 0.5 : /['′’]/.test(ch) ? 0.28 : ch === '°' ? 0.4 : 0.5), 0)
const doiTrai = (svg) => svg.replace(/<text\b([^>]*)>([^<]*)<\/text>/g, (m, a, t) => {
  if (!/text-anchor="middle"/.test(a)) return m
  const co = Number((a.match(/font-size="([\d.]+)"/) || [])[1] ?? 15)
  return `<text${a.replace(/\sx="([-\d.]+)"/, (_, x) => ` x="${(Number(x) - BE_RONG(t, co) / 2).toFixed(2)}"`).replace(/\s*text-anchor="middle"/, '')}>${t}</text>`
})
function canh() {
  const ve = [], cho = [], hop = []
  const c = {
    s: (...ds) => { for (let i = 0; i + 1 < ds.length; i++) ve.push(seg(ds[i], ds[i + 1])); return c },
    ve: (...x) => { ve.push(...x); return c },
    d: (...ps) => { ve.push(...ps.map(dot)); return c },
    // tên điểm: tam = điểm làm gốc "ra xa" (thường là trọng tâm phần hình quanh điểm)
    ten: (p, t, tam) => { cho.push({ loai: 'ten', p, t, tam }); return c },
    // số đo cạnh ab, đặt phía xa điểm tu
    so: (a, b, t, tu) => { cho.push({ loai: 'so', a, b, t, tu }); return c },
    xong() {
      const daDat = []
      for (const n of cho) {
        let tot = null
        if (n.loai === 'ten') {
          const co = 26, w = BE_RONG(n.t, co), g0 = Math.atan2(n.p.y - n.tam.y, n.p.x - n.tam.x)
          outer: for (const kc of [6, 9, 12, 16, 20, 25, 30, 36]) for (let i = 0; i < 32; i++) {
            const g = g0 + Math.ceil(i / 2) * (i % 2 ? 1 : -1) * Math.PI / 16, u = P(Math.cos(g), Math.sin(g))
            const cx = n.p.x + u.x * (kc + w / 2 * Math.abs(u.x)), cy = n.p.y + u.y * (kc + co * 0.45 * Math.abs(u.y))
            const the = label(P(cx, cy + co * 0.27), n.t, 0, 0)
            if (!kiemSvg(doiTrai(svgThu([...ve, ...daDat, the]))).length) { tot = { the, x0: cx - w / 2, x1: cx + w / 2, y0: cy - co * 0.45, y1: cy + co * 0.45 }; break outer }
          }
        } else {
          const co = 22, w = BE_RONG(n.t, co), m = mid(n.a, n.b), h = foot(n.tu, n.a, n.b), v0 = sub(h, n.tu)
          const l = Math.hypot(v0.x, v0.y) || 1, v = P(v0.x / l, v0.y / l), dc = P((n.b.x - n.a.x) / dist(n.a, n.b), (n.b.y - n.a.y) / dist(n.a, n.b))
          outer: for (const kc of [6, 9, 12, 16, 20, 25]) for (const t of [0, 0.12, -0.12, 0.24, -0.24]) {
            const L = dist(n.a, n.b) * t
            const cx = m.x + dc.x * L + v.x * (kc + w / 2 * Math.abs(v.x)), cy = m.y + dc.y * L + v.y * (kc + co * 0.45 * Math.abs(v.y))
            const the = num(P(cx, cy + co * 0.27), n.t, 0, 0)
            if (!kiemSvg(doiTrai(svgThu([...ve, ...daDat, the]))).length) { tot = { the, x0: cx - w / 2, x1: cx + w / 2, y0: cy - co * 0.45, y1: cy + co * 0.45 }; break outer }
          }
        }
        if (!tot) { console.error(`✘ không tìm được chỗ trống cho "${n.t}"`); process.exitCode = 1; continue }
        daDat.push(tot.the); hop.push(P(tot.x0, tot.y0), P(tot.x1, tot.y1))
      }
      return { body: [...ve, ...daDat], hop }
    },
  }
  return c
}
const svgThu = (body) => `<svg><g>${body.join('')}</g></svg>`
const tam3 = (a, b, c) => P((a.x + b.x + c.x) / 3, (a.y + b.y + c.y) / 3)
const xuat = (ten, diem, sc) => { const { body, hop } = sc.xong(); hinh(ten, [...diem, ...hop], body, { pad: 18, padDuoi: 36 }) }

// ── cặp tam giác dùng chung cho 3 hình lý thuyết: ABC (lớn) và A′B′C′ = ABC thu nhỏ k = 0,6, dời sang phải ──
const B = P(0, 200), C = P(216, 200), A = P(72, 56)                   // BH = 72, HC = 144, AH = 144: nhọn, lệch rõ
const K6 = 0.6, [A1, B1, C1] = doi([A, B, C], 300, K6, B)            // A′B′C′ = ảnh của ABC qua phép vị tự tâm B tỉ số 0,6 rồi dời 300 px
ok(near(dist(A1, B1) / dist(A, B), K6) && near(dist(B1, C1) / dist(B, C), K6) && near(dist(C1, A1) / dist(C, A), K6), 'cặp đồng dạng k = 0,6')
ok(goc(A, B, C) < 90 && goc(B, A, C) < 90 && goc(C, A, B) < 90, 'ABC nhọn')
const T0 = tam3(A, B, C), T1 = tam3(A1, B1, C1)
const nhanCap = (sc, them = []) => { for (const [p, t, tm] of [[A, 'A', T0], [B, 'B', T0], [C, 'C', T0], [A1, 'A′', T1], [B1, 'B′', T1], [C1, 'C′', T1], ...them]) sc.ten(p, t, tm); return sc }

// 1) hai đường cao tương ứng AH, A′H′ — dùng cả cho tỉ số diện tích. Đánh dấu góc vuông và cặp góc B = B′ (lời chứng minh dùng).
{
  const H = foot(A, B, C), H1 = foot(A1, B1, C1)
  ok(near(dist(A1, H1) / dist(A, H), K6), 'A′H′/AH = k')
  const sc = canh().s(A, B, C, A).s(A1, B1, C1, A1).s(A, H).s(A1, H1)
    .ve(rightAngle(H, A, C, 13), rightAngle(H1, A1, C1, 11), angleMark(B, A, C, 30), angleMark(B1, A1, C1, 24)).d(A, B, C, H, A1, B1, C1, H1)
  nhanCap(sc, [[H, 'H', T0], [H1, 'H′', T1]])
  xuat('ddt_duong_cao', [A, B, C, A1, B1, C1], sc)
}
// 2) hai trung tuyến AM, A′M′: BM = MC (1 gạch), B′M′ = M′C′ (2 gạch); cặp góc B = B′.
{
  const M = mid(B, C), M1 = mid(B1, C1)
  ok(near(dist(A1, M1) / dist(A, M), K6), 'A′M′/AM = k')
  const sc = canh().s(A, B, C, A).s(A1, B1, C1, A1).s(A, M).s(A1, M1)
    .ve(tick(B, M, 1), tick(M, C, 1), tick(B1, M1, 2), tick(M1, C1, 2), angleMark(B, A, C, 30), angleMark(B1, A1, C1, 24)).d(A, B, C, M, A1, B1, C1, M1)
  nhanCap(sc, [[M, 'M', T0], [M1, 'M′', T1]])
  xuat('ddt_trung_tuyen', [A, B, C, A1, B1, C1], sc)
}
// 3) hai phân giác AD, A′D′: bốn nửa góc bằng nhau (1 cung), cặp góc B = B′ (2 cung).
{
  const D = lerp(B, C, dist(A, B) / (dist(A, B) + dist(A, C))), D1 = lerp(B1, C1, dist(A1, B1) / (dist(A1, B1) + dist(A1, C1)))
  ok(near(goc(A, B, D), goc(A, D, C)) && near(goc(A1, B1, D1), goc(A1, D1, C1)), 'AD, A′D′ là phân giác')
  ok(near(dist(A1, D1) / dist(A, D), K6), 'A′D′/AD = k')
  const sc = canh().s(A, B, C, A).s(A1, B1, C1, A1).s(A, D).s(A1, D1)
    .ve(angleMark(A, B, D, 36), angleMark(A, D, C, 42), angleMark(A1, B1, D1, 28), angleMark(A1, D1, C1, 33), angleMark(B, A, C, 24, 2), angleMark(B1, A1, C1, 18, 2)).d(A, B, C, D, A1, B1, C1, D1)
  nhanCap(sc, [[D, 'D', T0], [D1, 'D′', T1]])
  xuat('ddt_phan_giac', [A, B, C, A1, B1, C1], sc)
}
// 4) DE ∥ BC với AD/AB = AE/AC = 2/3 (lý thuyết chia tam giác bằng đường song song + ví dụ 3)
{
  const B2 = P(0, 220), C2 = P(300, 220), A2 = P(100, 20), D = lerp(A2, B2, 2 / 3), E = lerp(A2, C2, 2 / 3)
  ok(par(D, E, B2, C2), 'DE ∥ BC')
  const t = tam3(A2, B2, C2)
  const sc = canh().s(A2, B2, C2, A2).s(D, E).d(A2, B2, C2, D, E).ten(A2, 'A', t).ten(B2, 'B', t).ten(C2, 'C', t).ten(D, 'D', P(D.x + 100, D.y)).ten(E, 'E', P(E.x - 100, E.y))
  xuat('ddt_song_song', [A2, B2, C2], sc)
}
// 5) hình chữ nhật MNPQ nội tiếp tam giác (M ∈ AB, N ∈ AC, P, Q ∈ BC), AH cắt MN tại K; MN = x, MQ = y; x/a = (h − y)/h
{
  const B2 = P(0, 220), C2 = P(320, 220), A2 = P(110, 20), H = foot(A2, B2, C2)
  const t = 0.6, M = lerp(A2, B2, t), N = lerp(A2, C2, t), Q = foot(M, B2, C2), Pp = foot(N, B2, C2), K = inter(A2, H, M, N)
  ok(par(M, N, B2, C2) && near(dist(M, N) / dist(B2, C2), dist(A2, K) / dist(A2, H)), 'MN ∥ BC, MN/BC = AK/AH')
  const tg = tam3(A2, B2, C2)
  const sc = canh().s(A2, B2, C2, A2).s(M, N).s(M, Q).s(N, Pp).s(A2, H)
    .ve(rightAngle(H, A2, C2, 12), rightAngle(Q, M, Pp, 12), rightAngle(Pp, N, Q, 12), rightAngle(K, A2, N, 12)).d(A2, B2, C2, M, N, Pp, Q, H, K)
    .ten(A2, 'A', tg).ten(B2, 'B', tg).ten(C2, 'C', tg).ten(M, 'M', P(M.x + 80, M.y)).ten(N, 'N', P(N.x - 80, N.y)).ten(Q, 'Q', P(Q.x, Q.y - 50)).ten(Pp, 'P', P(Pp.x, Pp.y - 50))
    .ten(H, 'H', P(H.x, H.y - 50)).ten(K, 'K', P(K.x - 30, K.y - 40))
  xuat('ddt_hcn_noi_tiep', [A2, B2, C2], sc)
}
// 6) đo chiều cao bằng bóng nắng: vật AB, bóng AC; cọc A′B′, bóng A′C′; tia nắng BC ∥ B′C′ (vuông tại A: A dưới trái, AB đứng, AC ngang)
{
  const A2 = P(0, 200), B2 = P(0, 0), C2 = P(160, 200), A3 = P(250, 200), B3 = P(250, 120), C3 = P(314, 200)
  ok(par(B2, C2, B3, C3) && near(dist(A2, B2) / dist(A3, B3), dist(A2, C2) / dist(A3, C3)), 'tia nắng song song')
  const t0 = tam3(A2, B2, C2), t1 = tam3(A3, B3, C3)
  const sc = canh().s(A2, B2, C2, A2).s(A3, B3, C3, A3).ve(rightAngle(A2, B2, C2, 13), rightAngle(A3, B3, C3, 11), angleMark(C2, A2, B2, 32), angleMark(C3, A3, B3, 26)).d(A2, B2, C2, A3, B3, C3)
    .ten(A2, 'A', t0).ten(B2, 'B', t0).ten(C2, 'C', t0).ten(A3, 'A′', t1).ten(B3, 'B′', t1).ten(C3, 'C′', t1)
  xuat('ddt_bong', [A2, B2, C2, A3, B3, C3], sc)
}
// 7) ví dụ 1: ABC có AB = 13, BC = 21, CA = 20, AH = 12 (BH = 5, HC = 16); MNP = ABC × 1,5 (MN = 19,5), MK đường cao — tỉ lệ 7 px/cm
{
  const s = 7, Bv = P(0, 0), Cv = P(21 * s, 0), Av = P(5 * s, -12 * s)
  ok(near(dist(Av, Bv), 13 * s) && near(dist(Av, Cv), 20 * s), 'ABC = 13–21–20')
  const [Mv, Nv, Pv] = doi([Av, Bv, Cv], 21 * s + 80, 1.5, Bv), H = foot(Av, Bv, Cv), K = foot(Mv, Nv, Pv)
  ok(near(dist(Mv, Nv), 19.5 * s) && near(dist(Mv, K), 18 * s), 'MN = 19,5; MK = 18')
  const t0 = tam3(Av, Bv, Cv), t1 = tam3(Mv, Nv, Pv)
  const sc = canh().s(Av, Bv, Cv, Av).s(Mv, Nv, Pv, Mv).s(Av, H).s(Mv, K).ve(rightAngle(H, Av, Cv, 11), rightAngle(K, Mv, Pv, 12)).d(Av, Bv, Cv, H, Mv, Nv, Pv, K)
    .ten(Av, 'A', t0).ten(Bv, 'B', t0).ten(Cv, 'C', t0).ten(H, 'H', P(H.x, H.y - 40)).ten(Mv, 'M', t1).ten(Nv, 'N', t1).ten(Pv, 'P', t1).ten(K, 'K', P(K.x, K.y - 40))
  xuat('ddt_vd_hai_tam_giac', [Av, Bv, Cv, Mv, Nv, Pv], sc)
}
// 8) ví dụ 2: ABC = 13–14–15 (B(0;0), C(14;0), A(5;12)), A′B′C′ = ABC × 1,5 — tỉ lệ 9 px/cm
{
  const s = 9, Bv = P(0, 0), Cv = P(14 * s, 0), Av = P(5 * s, -12 * s)
  ok(near(dist(Av, Bv), 13 * s) && near(dist(Av, Cv), 15 * s), 'ABC = 13–14–15')
  const [A3, B3, C3] = doi([Av, Bv, Cv], 14 * s + 85, 1.5, Bv)
  const t0 = tam3(Av, Bv, Cv), t1 = tam3(A3, B3, C3)
  const sc = canh().s(Av, Bv, Cv, Av).s(A3, B3, C3, A3).d(Av, Bv, Cv, A3, B3, C3)
    .ten(Av, 'A', t0).ten(Bv, 'B', t0).ten(Cv, 'C', t0).ten(A3, 'A′', t1).ten(B3, 'B′', t1).ten(C3, 'C′', t1)
  xuat('ddt_vd_dien_tich', [Av, Bv, Cv, A3, B3, C3], sc)
}
// 9) ví dụ 4: BC = 30, AH = 20 (BH = 11, HC = 19), hình vuông MNPQ cạnh 12 — tỉ lệ 10 px/cm
{
  const s = 10, Bv = P(0, 0), Cv = P(30 * s, 0), Av = P(11 * s, -20 * s), H = foot(Av, Bv, Cv)
  const M = lerp(Av, Bv, 8 / 20), N = lerp(Av, Cv, 8 / 20), Q = foot(M, Bv, Cv), Pp = foot(N, Bv, Cv), K = inter(Av, H, M, N)
  ok(near(dist(M, N), 12 * s) && near(dist(M, Q), 12 * s) && near(dist(N, Pp), 12 * s), 'MNPQ là hình vuông cạnh 12')
  ok(goc(Bv, Av, Cv) < 90 && goc(Cv, Av, Bv) < 90 && goc(Av, Bv, Cv) < 90, 'ABC nhọn')
  const tg = tam3(Av, Bv, Cv)
  const sc = canh().s(Av, Bv, Cv, Av).s(M, N).s(M, Q).s(N, Pp).s(Av, H)
    .ve(rightAngle(H, Av, Cv, 12), rightAngle(Q, M, Pp, 12), rightAngle(Pp, N, Q, 12), rightAngle(K, Av, N, 11), tick(M, N, 1), tick(M, Q, 1), tick(N, Pp, 1), tick(Q, Pp, 1, 0.7)).d(Av, Bv, Cv, M, N, Pp, Q, H, K)
    .ten(Av, 'A', tg).ten(Bv, 'B', tg).ten(Cv, 'C', tg).ten(M, 'M', P(M.x + 80, M.y)).ten(N, 'N', P(N.x - 80, N.y)).ten(Q, 'Q', P(Q.x, Q.y - 50)).ten(Pp, 'P', P(Pp.x, Pp.y - 50))
    .ten(H, 'H', P(H.x, H.y - 50)).ten(K, 'K', P(K.x - 30, K.y - 40))
  xuat('ddt_vd_hinh_vuong', [Av, Bv, Cv], sc)
}
// 10) ví dụ 5: cột cờ AB, bóng AC = 9,6 m; cọc A′B′ = 1,5 m, bóng A′C′ = 1,2 m (cọc vẽ phóng to so với cột cờ — sơ đồ, cùng hình dạng)
{
  const s = 20, A2 = P(0, 0), B2 = P(0, -12 * s), C2 = P(9.6 * s, 0), k = 4, A3 = P(9.6 * s + 70, 0), B3 = P(A3.x, -1.5 * s * k), C3 = P(A3.x + 1.2 * s * k, 0)
  ok(par(B2, C2, B3, C3), 'tia nắng song song')
  const t0 = tam3(A2, B2, C2), t1 = tam3(A3, B3, C3)
  const sc = canh().s(A2, B2, C2, A2).s(A3, B3, C3, A3).ve(rightAngle(A2, B2, C2, 13), rightAngle(A3, B3, C3, 11)).d(A2, B2, C2, A3, B3, C3)
    .ten(A2, 'A', t0).ten(B2, 'B', t0).ten(C2, 'C', t0).ten(A3, 'A′', t1).ten(B3, 'B′', t1).ten(C3, 'C′', t1)
    .so(A2, C2, '9,6 m', B2).so(A3, C3, '1,2 m', B3).so(A3, B3, '1,5 m', C3)
  xuat('ddt_vd_bong', [A2, B2, C2, A3, B3, C3], sc)
}
// 11) ví dụ 6: bề rộng sông AB (A bên kia sông). A, B, E thẳng hàng, BE = 4 m; BC ⊥ AE, BC = 6 m; ED ⊥ AE, ED = 9 m; A, C, D thẳng hàng ⇒ AB = 8 m — 20 px/m
{
  const s = 20, A2 = P(0, 0), B2 = P(0, 8 * s), E = P(0, 12 * s), C2 = P(6 * s, 8 * s), D = P(9 * s, 12 * s)
  ok(near(((C2.x - A2.x) * (D.y - A2.y) - (C2.y - A2.y) * (D.x - A2.x)), 0), 'A, C, D thẳng hàng')
  const sc = canh().s(A2, E).s(B2, C2).s(E, D).s(A2, D).ve(rightAngle(B2, A2, C2, 12), rightAngle(E, A2, D, 12)).d(A2, B2, C2, D, E)
    .ten(A2, 'A', P(40, 160)).ten(B2, 'B', P(60, 140)).ten(C2, 'C', P(60, 220)).ten(D, 'D', P(60, 160)).ten(E, 'E', P(60, 160))
    .so(B2, E, '4 m', D).so(B2, C2, '6 m', E).so(E, D, '9 m', A2)
  xuat('ddt_vd_song', [A2, B2, C2, D, E], sc)
}
await xuatTat(RA)
