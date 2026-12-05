// ve-dongdang.mjs — hình cho LÝ THUYẾT + VÍ DỤ bài HH00129 "Tam giác đồng dạng — ba trường hợp" khối 8T.
//   node kho-rules/hinh/lo/k8T-thales/lt/ve-dongdang.mjs        → kho-rules/hinh/lo/k8T-thales/lt/ra-dd/dd_<ten>.png + .svg
// Lý thuyết: dd_dinh_nghia · dd_co_ban (MN ∥ BC) · dd_co_ban_mo_rong (kéo dài | đồng hồ cát) · dd_ccc_cm · dd_cgc_cm · dd_gg_cm (AM = A′B′, MN ∥ BC nét đứt đỏ)
//            dd_chung_goc (góc ADE = góc ACB: chung góc | đối đỉnh) · dd_cat_tuyen (góc MAB = góc MCA ⇔ MA² = MB·MC)
// Ví dụ: dd_vd_ccc · dd_vd_chung_goc · dd_vd_gg · dd_vd_hinh_thang · dd_vd_phan_giac · dd_vd_trung_tuyen. Hình đề chỉ vẽ DỮ KIỆN.
// Toạ độ DỰNG theo dữ kiện (độ dài thật theo đơn vị px). Tên điểm KHÔNG đặt tay: datTen() thử 24 hướng × 4 khoảng cách quanh điểm,
// lấy chỗ đầu tiên mà kiemSvg (scripts/anh/nhan_khong_de.mjs) không báo cắt đường / chạm điểm / chồng tên (luật 05/12).
import { P, seg, segDash, dot, label, num, sideText, lerp, add, mul, mid, inter, dist, goc, angleMark, tick, svgDoc, hinh, xuatTat } from '../../../../../scripts/anh/ve_hinh_lib.mjs'
import { kiemSvg } from '../../../../../scripts/anh/nhan_khong_de.mjs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
const RA = join(dirname(fileURLToPath(import.meta.url)), 'ra-dd')
const sub = (a, b) => P(a.x - b.x, a.y - b.y)
const unit = (v) => { const l = Math.hypot(v.x, v.y); return P(v.x / l, v.y / l) }
const near = (a, b, e = 1e-6) => Math.abs(a - b) < e * Math.max(1, Math.abs(a), Math.abs(b))
const ok = (dk, ten) => { if (!dk) throw new Error('dựng sai: ' + ten) }
const DO = (a, b) => `<g stroke="#d1495b">${segDash(a, b)}</g>`          // phần vẽ thêm của chứng minh: nét đứt đỏ
const diem = (...ps) => ps.map(dot).join('')
const tamCua = (ps) => P(ps.reduce((s, p) => s + p.x, 0) / ps.length, ps.reduce((s, p) => s + p.y, 0) / ps.length)

// ── đặt tên tự động (cùng cách đo với cổng lo4/kiem_nhan.mjs) ──
const BE_RONG = (t, co) => [...t].reduce((s, ch) => s + co * (/[A-Z]/.test(ch) ? 0.68 : /[a-z0-9]/.test(ch) ? 0.5 : /['′’]/.test(ch) ? 0.28 : ch === '°' ? 0.4 : 0.5), 0)
const doiTrai = (svg) => svg.replace(/<rect\b[^>]*fill="#fff"[^>]*\/>/g, '').replace(/<text\b([^>]*)>([^<]*)<\/text>/g, (m, a, t) => {
  if (!/text-anchor="middle"/.test(a)) return m
  const co = Number((a.match(/font-size="([\d.]+)"/) || [])[1] ?? 15)
  return `<text${a.replace(/\sx="([-\d.]+)"/, (_, x) => ` x="${(Number(x) - BE_RONG(t, co) / 2).toFixed(2)}"`).replace(/\s*text-anchor="middle"/, '')}>${t}</text>`
})
/** ds = [[điểm, tên, hướng gợi ý (độ, 0 = phải, 90 = lên; bỏ trống = ra xa tâm)]] — trả các thẻ <text> đã đặt */
function datTen(nen, ds, tam) {
  const da = []
  for (const [p, t, goiY] of ds) {
    const g0 = goiY !== undefined ? goiY * Math.PI / 180 : Math.atan2(-(p.y - tam.y), p.x - tam.x)
    let chon = null
    for (const d of [22, 27, 33, 40]) {
      for (let i = 0; i < 24 && !chon; i++) {
        const k = Math.ceil(i / 2) * (i % 2 ? 1 : -1), g = g0 + k * Math.PI / 12
        const txt = label(P(p.x + d * Math.cos(g), p.y - d * Math.sin(g)), t, 0, 9)
        const loi = kiemSvg(doiTrai(svgDoc(3000, 3000, [...nen, ...da, txt].join('')))).filter((l) => l.startsWith(`"${t}"`))
        if (!loi.length) chon = txt
      }
      if (chon) break
    }
    if (!chon) throw new Error(`không tìm được chỗ đặt tên ${t}`)
    da.push(chon)
  }
  return da
}
/** xếp một hình: nét + điểm làm nền, rồi đặt tên */
function ve(ten, nen, ds, them = []) {
  const ps = ds.map(([p]) => p)
  const tam = tamCua(ps)
  const body = [...nen, diem(...ps)]
  hinh(ten, [...ps, ...them], [...body, ...datTen(body, ds, tam)])
}
const tri = (ox, oy, s) => ({ A: P(ox + 100 * s, oy), B: P(ox, oy + 190 * s), C: P(ox + 330 * s, oy + 190 * s) })   // nhọn, lệch: A trên, BC ngang
const canh = (A, B, C) => [seg(A, B), seg(B, C), seg(C, A)]

// 1) định nghĩa: A′B′C′ ∽ ABC (góc bằng nhau đánh 1 / 2 / 3 cung)
{
  const n = tri(0, 51.3, 0.48), l = tri(203, 0, 0.75)
  ve('dd_dinh_nghia', [...canh(n.A, n.B, n.C), ...canh(l.A, l.B, l.C),
    angleMark(n.A, n.B, n.C, 17, 1), angleMark(n.B, n.A, n.C, 17, 2), angleMark(n.C, n.A, n.B, 19, 3),
    angleMark(l.A, l.B, l.C, 24, 1), angleMark(l.B, l.A, l.C, 24, 2), angleMark(l.C, l.A, l.B, 26, 3)],
  [[n.A, 'A′'], [n.B, 'B′'], [n.C, 'C′'], [l.A, 'A'], [l.B, 'B'], [l.C, 'C']])
}
// 2) định lí cơ bản: M ∈ AB, N ∈ AC, MN ∥ BC
{
  const { A, B, C } = tri(0, 0, 0.95), M = lerp(A, B, 0.42), N = lerp(A, C, 0.42)
  ve('dd_co_ban', [...canh(A, B, C), seg(M, N)], [[A, 'A'], [B, 'B'], [C, 'C'], [M, 'M'], [N, 'N']])
}
// 3) mở rộng: a) kéo dài cùng phía (M, N ngoài đoạn AB, AC) · b) đồng hồ cát (M, N trên hai tia đối)
{
  const A = P(110, 20), B = add(A, P(-62, 85)), C = add(A, P(105, 85)), M = lerp(A, B, 1.65), N = lerp(A, C, 1.65)
  const A2 = P(440, 105), B2 = add(A2, P(-70, -85)), C2 = add(A2, P(105, -85)), M2 = lerp(A2, B2, -0.7), N2 = lerp(A2, C2, -0.7)
  const ya = Math.max(M.y, M2.y) + 52, ca = P((M.x + N.x) / 2, ya), cb = P((B2.x + C2.x) / 2, ya)
  ve('dd_co_ban_mo_rong', [seg(A, M), seg(A, N), seg(B, C), seg(M, N), seg(B2, M2), seg(C2, N2), seg(B2, C2), seg(M2, N2), num(ca, 'a)', 0, 7), num(cb, 'b)', 0, 7)],
    [[A, 'A'], [B, 'B'], [C, 'C'], [M, 'M'], [N, 'N'], [A2, 'A', 0], [B2, 'B'], [C2, 'C'], [M2, 'M'], [N2, 'N']], [ca, cb])
}
// 4–6) chứng minh ba trường hợp: A′B′C′ nhỏ (trái), ABC lớn (phải); M ∈ AB với AM = A′B′, MN ∥ BC (đỏ, nét đứt)
{
  const n = tri(0, 51.3, 0.48), l = tri(200, 0, 0.75), k = 0.48 / 0.75
  const M = lerp(l.A, l.B, k), N = lerp(l.A, l.C, k)
  ok(near(dist(l.A, M), dist(n.A, n.B)) && near(dist(l.A, N), dist(n.A, n.C)) && near(dist(M, N), dist(n.B, n.C)), 'AMN = A′B′C′')
  const nen = [...canh(n.A, n.B, n.C), ...canh(l.A, l.B, l.C), DO(M, N)]
  const ds = [[n.A, 'A′'], [n.B, 'B′'], [n.C, 'C′'], [l.A, 'A'], [l.B, 'B'], [l.C, 'C'], [M, 'M'], [N, 'N']]
  ve('dd_ccc_cm', [...nen, tick(l.A, M, 1), tick(n.A, n.B, 1), tick(l.A, N, 2), tick(n.A, n.C, 2), tick(M, N, 3), tick(n.B, n.C, 3)], ds)
  ve('dd_cgc_cm', [...nen, tick(l.A, M, 1), tick(n.A, n.B, 1), tick(l.A, N, 2), tick(n.A, n.C, 2), angleMark(l.A, l.B, l.C, 22), angleMark(n.A, n.B, n.C, 17)], ds)
  ve('dd_gg_cm', [...nen, tick(l.A, M, 1), tick(n.A, n.B, 1), angleMark(l.A, l.B, l.C, 22), angleMark(n.A, n.B, n.C, 17),
    angleMark(l.B, l.A, l.C, 22, 2), angleMark(n.B, n.A, n.C, 17, 2), angleMark(M, l.A, N, 20, 2)], ds)
}
// 7) chung góc: góc ADE = góc ACB. a) D ∈ tia AB, E ∈ tia AC · b) đối đỉnh: BD, CE cắt nhau tại A
{
  const { A, B, C } = tri(0, 0, 0.8), D = lerp(A, B, 0.62), E = lerp(A, C, dist(A, D) * dist(A, B) / dist(A, C) / dist(A, C))
  ok(near(goc(D, A, E), goc(C, A, B)), 'a) góc ADE = góc ACB')
  const A2 = P(470, 100), B2 = add(A2, P(-70, -80)), C2 = add(A2, P(115, -80))
  const D2 = add(A2, mul(unit(sub(A2, B2)), 0.85 * dist(A2, C2))), E2 = add(A2, mul(unit(sub(A2, C2)), 0.85 * dist(A2, B2)))
  ok(near(goc(D2, A2, E2), goc(C2, A2, B2)), 'b) góc ADE = góc ACB')
  const ya = Math.max(B.y, D2.y, E2.y) + 52, ca = P((B.x + C.x) / 2, ya), cb = P((B2.x + C2.x) / 2, ya)
  ve('dd_chung_goc', [...canh(A, B, C), seg(D, E), angleMark(D, A, E, 22), angleMark(C, A, B, 30),
    seg(B2, D2), seg(C2, E2), seg(B2, C2), seg(D2, E2), angleMark(D2, A2, E2, 22), angleMark(C2, A2, B2, 26), num(ca, 'a)', 0, 7), num(cb, 'b)', 0, 7)],
  [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D'], [E, 'E'], [A2, 'A', 0], [B2, 'B'], [C2, 'C'], [D2, 'D'], [E2, 'E']], [ca, cb])
}
// 8) MA² = MB·MC ⇔ góc MAB = góc MCA (B nằm giữa M và C)
{
  const M = P(0, 190), C = P(320, 190), A = P(110, 20), B = lerp(M, C, dist(M, A) ** 2 / dist(M, C) ** 2)
  ok(near(goc(A, M, B), goc(C, M, A)), 'góc MAB = góc MCA')
  ve('dd_cat_tuyen', [seg(M, A), seg(A, C), seg(M, C), seg(A, B), angleMark(A, M, B, 30), angleMark(C, M, A, 40)], [[M, 'M'], [A, 'A'], [B, 'B'], [C, 'C']])
}
// ── ví dụ ──
// VD1: ABC (8, 12, 10) đơn vị 14 px; DEF (DE 15, EF 18, FD 12) đơn vị 12 px, đặt lệch hướng để thứ tự đỉnh không đoán bằng mắt
{
  const u = 14, B = P(0, 150), C = P(12 * u, 150), A = P(4.5 * u, 150 - Math.sqrt(64 - 4.5 ** 2) * u)
  const v = 12, E = P(230, 150), F = P(230 + 18 * v, 150), D = P(230 + 11.25 * v, 150 - Math.sqrt(225 - 11.25 ** 2) * v)
  ok(near(dist(A, B), 8 * u) && near(dist(A, C), 10 * u) && near(dist(D, E), 15 * v) && near(dist(D, F), 12 * v), 'VD1 độ dài')
  const t1 = tamCua([A, B, C]), t2 = tamCua([D, E, F])
  ve('dd_vd_ccc', [...canh(A, B, C), ...canh(D, E, F), sideText(A, B, '8', t1), sideText(B, C, '12', t1), sideText(C, A, '10', t1),
    sideText(D, E, '15', t2), sideText(E, F, '18', t2), sideText(F, D, '12', t2)],
  [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D'], [E, 'E'], [F, 'F']])
}
// VD2: AB 9, AC 12, BC 10 (đơn vị 20 px), AD 4, AE 3
{
  const u = 20, B = P(0, 180), C = P(10 * u, 180), A = P(1.85 * u, 180 - Math.sqrt(81 - 1.85 ** 2) * u), D = lerp(A, B, 4 / 9), E = lerp(A, C, 3 / 12)
  ok(near(dist(A, C), 12 * u), 'VD2 AC')
  ve('dd_vd_chung_goc', [...canh(A, B, C), seg(D, E)], [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D'], [E, 'E']])
}
// VD3: AB 6, AC 9, BC 12 (đơn vị 24 px), D ∈ AC với AD = 4 ⇔ góc ABD = góc ACB
{
  const u = 24, B = P(0, 120), C = P(12 * u, 120), A = P(4.125 * u, 120 - Math.sqrt(36 - 4.125 ** 2) * u), D = lerp(A, C, 4 / 9)
  ok(near(dist(A, C), 9 * u) && near(goc(B, A, D), goc(C, A, B)), 'VD3')
  ve('dd_vd_gg', [...canh(A, B, C), seg(B, D), angleMark(B, A, D, 40), angleMark(C, A, B, 46)], [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D']])
}
// VD4: hình thang AB ∥ CD, AB 4, CD 9, BD 6, AD 5 (đơn vị 30 px)
{
  const u = 30, h = Math.sqrt(25 - 0.625 ** 2), D = P(0, 160), C = P(9 * u, 160), A = P(-0.625 * u, 160 - h * u), B = P(3.375 * u, 160 - h * u)
  ok(near(dist(B, D), 6 * u) && near(dist(A, D), 5 * u) && near(dist(B, C), 7.5 * u), 'VD4')
  ve('dd_vd_hinh_thang', [seg(A, B), seg(B, C), seg(C, D), seg(D, A), seg(B, D)], [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D']])
}
// VD5: góc ADE = góc ACB, AK phân giác (K ∈ BC), I = AK ∩ DE
{
  const { A, B, C } = tri(0, 0, 1), D = lerp(A, B, 0.68), E = lerp(A, C, dist(A, D) * dist(A, B) / dist(A, C) ** 2)
  const K = lerp(B, C, dist(A, B) / (dist(A, B) + dist(A, C))), I = inter(A, K, D, E)
  ok(near(goc(D, A, E), goc(C, A, B)) && near(goc(A, B, K), goc(A, K, C)), 'VD5')
  ve('dd_vd_phan_giac', [...canh(A, B, C), seg(D, E), seg(A, K), angleMark(D, A, E, 22), angleMark(C, A, B, 30), angleMark(A, B, K, 30, 2), angleMark(A, K, C, 44, 2)],
    [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D'], [E, 'E'], [I, 'I'], [K, 'K']])
}
// VD6: AB < BC, D ∈ BC với góc BAD = góc BCA (BD = AB²/BC), M, N trung điểm AD, AC
{
  const { A, B, C } = tri(0, 0, 1), D = lerp(B, C, dist(A, B) ** 2 / dist(B, C) ** 2), M = mid(A, D), N = mid(A, C)
  ok(near(goc(A, B, D), goc(C, B, A)), 'VD6')
  ve('dd_vd_trung_tuyen', [...canh(A, B, C), seg(A, D), seg(B, M), seg(B, N), angleMark(A, B, D, 30), angleMark(C, B, A, 40),
    tick(A, M, 1), tick(M, D, 1), tick(A, N, 2), tick(N, C, 2)],
  [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D'], [M, 'M'], [N, 'N']])
}
await xuatTat(RA)
