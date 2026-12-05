// ve_G36.mjs — hình TCHH Chuyên đề 6 (trạm G36): Bài 2, 3, 4, 5, 6, 10 vào lô; Bài 1, 7, 8 (KHAC), 9, 11, 12 (DE_SAU) không vẽ.
// Chạy từ thư mục repo:  node <TH>/ve/ve_G36.mjs   → <TH>/hinh_G36/
// Tên điểm KHÔNG đặt tay: chonNhan() thử 16 hướng × 4 khoảng cách quanh điểm, nhận chỗ đầu tiên mà kiemSvg() không báo đè (cổng 05/12).
import { P, seg, segDash, tick, angleMark, rightAngle, dot, label, num, lerp, inter, foot, trongTam, hinh, xuatTat, add, vec, mul, dist, goc, circle, angleText, mid }
  from 'file:///C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/scripts/anh/ve_hinh_lib.mjs'
import { kiemSvg } from 'file:///C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/scripts/anh/nhan_khong_de.mjs'

const TH = 'C:/Users/WBPC/AppData/Local/Temp/claude/s/697065144413/scratchpad/h8t4'
const OUT = TH + '/hinh_G36'
const near = (a, b, e = 1e-6, m = 'sai dữ kiện') => console.assert(Math.abs(a - b) < e * Math.max(1, Math.abs(a)), m, a, b)
const diem = (pts) => pts.map(dot).join('')
const DO = (body) => `<g stroke="#d1495b">${body}</g>`           // nét đứt đỏ: phần vẽ thêm của lời giải
const OPT = { pad: 46, padDuoi: 52 }

// ── cổng kiểm tên: giống kiem_nhan.mjs (dời chữ canh giữa sang mép trái rồi gọi kiemSvg)
const beRong = (t, co) => [...t].reduce((s, ch) => s + co * (/[A-Z]/.test(ch) ? 0.68 : /[a-z0-9]/.test(ch) ? 0.5 : /['′’]/.test(ch) ? 0.28 : ch === '°' ? 0.4 : 0.5), 0)
const doiTrai = (svg) => svg.replace(/<text\b([^>]*)>([^<]*)<\/text>/g, (m, a, t) => {
  if (!/text-anchor="middle"/.test(a)) return m
  const co = Number((a.match(/font-size="([\d.]+)"/) || [])[1] ?? 15)
  return `<text${a.replace(/\sx="([-\d.]+)"/, (_, x) => ` x="${(Number(x) - beRong(t, co) / 2).toFixed(2)}"`).replace(/\s*text-anchor="middle"/, '')}>${t}</text>`
})
const loiSvg = (body) => kiemSvg(doiTrai(`<svg>${body}</svg>`))

/** Đặt tên điểm tự động. ds = [{p, t, h (hướng gợi ý, độ, 0 = sang phải, 90 = xuống), so (true: chữ đứng cỡ 22)}]. */
function chonNhan(base, ds, tam) {
  let da = ''
  for (const { p, t, h, so } of ds) {
    const co = so ? 22 : 26
    const h0 = (h ?? (Math.atan2(p.y - tam.y, p.x - tam.x) * 180 / Math.PI)) * Math.PI / 180
    let chon = null, tot = null
    const truoc = loiSvg(base + da).length
    for (const d of [so ? 12 : 17, so ? 17 : 22, so ? 23 : 28, so ? 29 : 34, 40]) {
      for (let k = 0; k < 16; k++) {
        const a = h0 + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * Math.PI / 8
        const c = P(p.x + Math.cos(a) * d, p.y + Math.sin(a) * d)
        const s = so ? num(c, t, 0, co * 0.27, co) : label(c, t, 0, co * 0.27)
        const n = loiSvg(base + da + s).length
        if (n <= truoc) { chon = s; break }
        if (!tot || n < tot.n) tot = { n, s }
      }
      if (chon) break
    }
    if (!chon) { console.log(`⚠ nhãn "${t}" chưa tránh được đường — lấy chỗ ít đè nhất`); chon = tot.s }
    da += chon
  }
  return da
}
const nhan = (ten, pts, base, ds, tam, opt = OPT) => { const b = base.join(''); hinh(ten, pts, [b, chonNhan(b, ds, tam)], opt) }

// ═════════ Bài 2 (HH00129): ABC vuông tại A, BC² = 2BC·AC + 4AC² ⇒ ∠B = 18° ═════════
{
  const k = 85, ox = 150, oy = 330
  const S = (x, y) => P(ox + k * x, oy - k * y)
  const AC = 1, BC = AC * (1 + Math.sqrt(5)), AB = Math.sqrt(BC * BC - AC * AC)
  const A = S(0, 0), B = S(0, AB), C = S(AC, 0), K = S(-AC, 0)
  const D = lerp(K, B, (AC * 2) ** 2 / (BC * BC))                       // KD = CK²/BC ⇒ KD/KB = CK²/BC²
  near(dist(K, D) / dist(K, B), (2 * AC) ** 2 / (BC * BC), 1e-9, 'KD/KB')
  near(dist(C, D), dist(C, K), 1e-6, 'CD=CK'); near(dist(B, D), dist(C, K), 1e-6, 'BD=CK'); near(goc(B, A, C), 18, 1e-6, '∠B=18°')
  const tam = trongTam([A, B, C])
  const tg = [seg(A, B), seg(B, C), seg(C, A), rightAngle(A, B, C, 13)]
  nhan('TCHH-6-2', [A, B, C], [...tg, diem([A, B, C])], [{ p: A, t: 'A', h: 135 }, { p: B, t: 'B' }, { p: C, t: 'C', h: 45 }], tam)
  const tam2 = trongTam([A, B, C, K])
  nhan('TCHH-6-2_lg', [A, B, C, K], [seg(A, B), seg(B, C), seg(C, A), DO(segDash(A, K) + segDash(B, K) + segDash(C, D)),
    rightAngle(A, B, C, 13), tick(A, C, 1, 0.5), tick(A, K, 1, 0.5), tick(D, B, 3, 0.5), tick(D, C, 3, 0.5),
    angleMark(B, C, K, 40, 1), angleMark(C, B, D, 30, 1), angleMark(C, D, K, 44, 1), diem([A, B, C, K, D])],
  [{ p: A, t: 'A', h: 90 }, { p: B, t: 'B' }, { p: C, t: 'C', h: 45 }, { p: K, t: 'K', h: 135 }, { p: D, t: 'D', h: 180 }], tam2)
}

// ═════════ Bài 3 (HH00163): hai đường cao CD, AE; BD=3, DA=5, BE=2 ⇒ EC=10 ═════════
{
  const k = 30, ox = 40, oy = 270
  const S = (x, y) => P(ox + k * x, oy - k * y)
  const cosB = 0.25, sinB = Math.sqrt(1 - cosB * cosB)
  const Bp = S(0, 0), C = S(12, 0), A = S(8 * cosB, 8 * sinB)
  const D = lerp(Bp, A, 3 / 8), E = foot(A, Bp, C)
  near(dist(Bp, D) / k, 3); near(dist(D, A) / k, 5); near(dist(Bp, E) / k, 2); near(goc(D, A, C) + 0, 90, 1e-6, 'CD⊥AB')
  const tam = trongTam([A, Bp, C])
  nhan('TCHH-6-3', [A, Bp, C], [seg(A, Bp), seg(Bp, C), seg(C, A), seg(C, D), seg(A, E), rightAngle(D, C, A, 12), rightAngle(E, A, C, 12), diem([A, Bp, C, D, E])],
    [{ p: A, t: 'A', h: 270 }, { p: Bp, t: 'B', h: 135 }, { p: C, t: 'C', h: 45 }, { p: D, t: 'D', h: 180 }, { p: E, t: 'E', h: 90 },
      { p: mid(Bp, D), t: '3', h: 200, so: true }, { p: mid(D, A), t: '5', h: 200, so: true }, { p: mid(Bp, E), t: '2', h: 90, so: true }], tam)
}

// ═════════ Bài 4 (HH00127; đề chỉnh AB=DC=1): ∠BAC=120°, ∠BAD=90°, D ∈ BC ⇒ BD=∛2 ═════════
{
  const k = 165, ox = 60, oy = 190
  const S = (x, y) => P(ox + k * x, oy - k * y)
  const x = Math.cbrt(2), AD = Math.sqrt(x * x - 1)
  const A = S(0, 0), B = S(0, 1), D = S(AD, 0)
  const u = vec(B, D), C = add(D, mul(u, k / dist(B, D)))               // DC = 1 (= k px) trên tia BD
  near(dist(D, C) / k, 1, 1e-9, 'DC=1'); near(goc(A, B, C), 120, 1e-6, '∠BAC=120'); near(goc(A, B, D), 90, 1e-6, '∠BAD=90'); near(dist(B, D) / k, x, 1e-9, 'BD')
  const E = inter(A, C, D, add(D, vec(A, B)))                           // DE ∥ AB
  near(goc(A, D, E), 30, 1e-6, '∠DAE=30'); near(goc(D, A, E), 90, 1e-6, '∠ADE=90')
  const tam = trongTam([A, B, C, D])
  const gt = [seg(A, B), seg(A, D), seg(A, C), seg(B, C), rightAngle(A, B, D, 13), angleMark(A, B, C, 34, 1), tick(A, B, 1, 0.5), tick(D, C, 1, 0.5)]
  nhan('TCHH-6-4', [A, B, C, D], [...gt, num(P(A.x + 60 * Math.cos(Math.PI / 6), A.y - 60 * Math.sin(Math.PI / 6) + 6), '120°', 0, 0, 20), diem([A, B, C, D])],
    [{ p: A, t: 'A', h: 135 }, { p: B, t: 'B', h: 270 }, { p: C, t: 'C', h: 45 }, { p: D, t: 'D', h: 315 }], tam)
  nhan('TCHH-6-4_lg', [A, B, C, D, E], [seg(A, B), seg(A, D), seg(A, C), seg(B, C), DO(segDash(D, E)), rightAngle(A, B, D, 13), rightAngle(D, A, E, 13), angleMark(A, D, C, 38, 1),
    num(P(A.x + 66 * Math.cos(Math.PI / 12), A.y + 66 * Math.sin(Math.PI / 12) + 6), '30°', 0, 0, 20),
    tick(A, B, 1, 0.5), tick(D, C, 1, 0.5), diem([A, B, C, D, E])],
  [{ p: A, t: 'A', h: 135 }, { p: B, t: 'B', h: 270 }, { p: C, t: 'C', h: 45 }, { p: D, t: 'D', h: 315 }, { p: E, t: 'E', h: 90 }], tam)
}

// ═════════ Bài 5 (HH00129): R=1, ∠A=45°, E, F chân đường cao từ B, C ⇒ EF=1 ═════════
{
  const k = 140, ox = 200, oy = 190
  const S = (x, y) => P(ox + k * x, oy - k * y)
  const pt = (deg) => S(Math.cos(deg * Math.PI / 180), Math.sin(deg * Math.PI / 180))
  const Bg = 80, Cg = 55                                                // ∠B = 80°, ∠C = 55°
  const O = S(0, 0), B = pt(-135), C = pt(-45), A = pt(-45 + 2 * Bg)
  near(goc(A, B, C), 45, 1e-6, '∠A'); near(goc(B, A, C), Bg, 1e-6, '∠B'); near(goc(C, A, B), Cg, 1e-6, '∠C')
  const E = foot(B, A, C), F = foot(C, A, B)
  near(dist(E, F) / k, 1, 1e-9, 'EF=1')
  const cung = [circle(O, k), P(O.x - k, O.y - k), P(O.x + k, O.y + k)]
  const pts = [P(O.x - k, O.y - k), P(O.x + k, O.y + k), A, B, C]
  const tam = O
  const gt = [circle(O, k), seg(A, B), seg(B, C), seg(C, A), seg(B, E), seg(C, F), seg(E, F), rightAngle(E, B, A, 12), rightAngle(F, C, A, 12), angleMark(A, B, C, 30, 1)]
  nhan('TCHH-6-5', pts, [...gt, diem([A, B, C, E, F])],
    [{ p: A, t: 'A' }, { p: B, t: 'B' }, { p: C, t: 'C' }, { p: E, t: 'E', h: 0 }, { p: F, t: 'F', h: 180 }, { p: P(A.x + 12, A.y + 66), t: '45°', h: 90, so: true }], tam)
  nhan('TCHH-6-5_lg', pts, [circle(O, k), seg(A, B), seg(B, C), seg(C, A), seg(B, E), seg(C, F), seg(E, F), DO(segDash(O, B) + segDash(O, C)),
    rightAngle(E, B, A, 12), rightAngle(F, C, A, 12), rightAngle(O, B, C, 13), tick(O, B, 1, 0.5), tick(O, C, 1, 0.5), tick(A, E, 2, 0.5), tick(B, E, 2, 0.5), tick(A, F, 3, 0.5), tick(C, F, 3, 0.5),
    angleMark(A, B, C, 30, 1), diem([A, B, C, E, F, O])],
  [{ p: A, t: 'A' }, { p: B, t: 'B' }, { p: C, t: 'C' }, { p: E, t: 'E', h: 0 }, { p: F, t: 'F', h: 180 }, { p: O, t: 'O', h: 90 }], tam)
}

// ═════════ Bài 6 (nhiều ý, HH00129): ABC vuông tại A, I tâm nội tiếp, D ∈ tia BA, BD=BC, H=BI∩CD ═════════
{
  const k = 55, ox = 90, oy = 190
  const S = (x, y) => P(ox + k * x, oy - k * y)
  const A = S(0, 0), B = S(0, 3), C = S(4, 0), D = S(0, -2), I = S(1, 1), H = S(2, -1)
  near(dist(B, C), dist(B, D), 1e-9, 'BC=BD'); near(goc(A, B, C), 90, 1e-9); near(dist(I, C), dist(I, D), 1e-9, 'IC=ID'); near(goc(I, C, D), 90, 1e-9, '∠CID')
  near(goc(I, B, C), 135, 1e-9, '∠BIC'); near(goc(I, D, B), 135, 1e-9, '∠DIB'); near(goc(A, D, I), 135, 1e-9, '∠DAI')
  console.assert(Math.abs((H.x - B.x) * (I.y - B.y) - (H.y - B.y) * (I.x - B.x)) < 1e-6, 'B, I, H thẳng hàng')
  const tam = trongTam([A, B, C, D])
  const nB = [seg(A, B), seg(B, C), seg(C, A), seg(A, D), seg(C, D), seg(B, H), seg(A, I), seg(C, I)]
  const lab = (extra = []) => [{ p: A, t: 'A', h: 180 }, { p: B, t: 'B', h: 270 }, { p: C, t: 'C', h: 0 }, { p: D, t: 'D', h: 135 }, { p: H, t: 'H', h: 0 }, { p: I, t: 'I', h: 90 }, ...extra]
  nhan('TCHH-6-6', [A, B, C, D, H], [...nB, rightAngle(A, B, C, 13),
    angleMark(A, B, I, 24, 1), angleMark(A, I, C, 24, 1), angleMark(B, A, I, 26, 2), angleMark(B, I, C, 26, 2), angleMark(C, A, I, 22, 3), angleMark(C, I, B, 22, 3), diem([A, B, C, D, H, I])], lab(), tam)
  nhan('TCHH-6-6_a_lg', [A, B, C, D, H], [...nB, DO(segDash(I, D)), rightAngle(A, B, C, 13), rightAngle(H, C, I, 12), tick(H, C, 1, 0.5), tick(H, D, 1, 0.5), tick(I, C, 3, 0.5), tick(I, D, 3, 0.5), diem([A, B, C, D, H, I])], lab(), tam)
  nhan('TCHH-6-6_c_lg', [A, B, C, D, H], [...nB, DO(segDash(I, D)), rightAngle(A, B, C, 13), rightAngle(H, C, I, 12),
    angleMark(I, D, B, 22, 2), angleMark(A, D, I, 22, 2), angleMark(D, I, B, 30, 1), diem([A, B, C, D, H, I])], lab(), tam)
}

// ═════════ Bài 10 (HH00164): AKDE hình bình hành, S = 3/8 S_ABC ⇒ BD:BC ∈ {3/4, 1/4} ═════════
{
  const k = 72, ox = 30, oy = 250
  const S = (x, y) => P(ox + k * x, oy - k * y)
  const B = S(0, 0), C = S(5, 0), A = S(1.6, 3.4), x = 0.4
  const D = lerp(B, C, x), K = lerp(B, A, x), E = lerp(C, A, 1 - x)
  near(dist(K, D) / dist(A, C), x, 1e-9, 'KD∥AC'); near(dist(D, E) / dist(A, B), 1 - x, 1e-9, 'DE∥AB')
  const tam = trongTam([A, B, C])
  nhan('TCHH-6-10', [A, B, C], [seg(A, B), seg(B, C), seg(C, A), seg(K, D), seg(D, E), diem([A, B, C, D, K, E])],
    [{ p: A, t: 'A', h: 270 }, { p: B, t: 'B', h: 135 }, { p: C, t: 'C', h: 45 }, { p: D, t: 'D', h: 90 }, { p: K, t: 'K', h: 180 }, { p: E, t: 'E', h: 0 }], tam)
}

await xuatTat(OUT)
