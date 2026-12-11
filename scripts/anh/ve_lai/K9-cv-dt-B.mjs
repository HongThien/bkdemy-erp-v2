// Vẽ lại hình ĐỀ — K9 chu vi · diện tích hình tròn (Hình giải tích), gói B.
//   node scripts/anh/ve_lai/K9-cv-dt-B.mjs <thu_muc_ra>
// Ảnh cũ là tranh / ảnh quét ⇒ sơ đồ tối giản; không ghi đáp số / đại lượng đề hỏi.
import { P, seg, segDash, num, ray, hinh, xuatTat } from '../ve_hinh_lib.mjs'
import { kiemSvg } from '../nhan_khong_de.mjs'

const RA = process.argv[2]
const f = (n) => Math.round(n * 100) / 100
const XAM = '#d9d9d9'
const O = P(0, 0)
const norm = (v) => { const l = Math.hypot(v.x, v.y) || 1; return P(v.x / l, v.y / l) }
const tp = (p, t) => P(p.x + t.x, p.y + t.y)
const mul = (v, k) => P(v.x * k, v.y * k)

/** Đường kích thước a→b lệch `off` px về phía `n` (vectơ pháp tuyến đơn vị), có gạch chặn hai đầu; chữ t cách thêm `tx` px */
function dim(a, b, n, off, t, tx = 22, size = 22) {
  const a2 = tp(a, mul(n, off)), b2 = tp(b, mul(n, off)), m = P((a2.x + b2.x) / 2, (a2.y + b2.y) / 2)
  const tk = (p) => seg(tp(p, mul(n, -6)), tp(p, mul(n, 6)))
  const tpos = tp(m, mul(n, tx))
  return seg(a2, b2) + tk(a2) + tk(b2) + num(tpos, t, 0, size * 0.34, size)
}
const arc = (c, r, p, q, sweep = 1) => `<path d="M ${f(p.x)} ${f(p.y)} A ${r} ${r} 0 0 ${sweep} ${f(q.x)} ${f(q.y)}" fill="none"/>`

// ── T309000000195+196 — khăn trải bàn Ø160 phủ bàn Ø108 (nhìn từ trên xuống)
{
  const k = 1.0, R = 160 / 2 * 1.7 * k, r = 108 / 2 * 1.7 * k // 152 và 102,6
  hinh('T309000000195+T309000000196', [P(-R, -R), P(R, R + 20)], [
    `<circle cx="0" cy="0" r="${f(R)}" fill="none"/>`,
    `<circle cx="0" cy="0" r="${f(r)}" fill="none"/>`,
    dim(P(-R, R + 0), P(R, R + 0), P(0, 1), 22, '160 cm', 34),
    seg(P(-r, 0), P(r, 0)) + seg(P(-r, -6), P(-r, 6)) + seg(P(r, -6), P(r, 6)) + num(P(0, -12), '108 cm', 0, 0, 22),
  ], { pad: 30, padDuoi: 70 })
}

// ── T309000000197+198 — pizza Ø20 cm cắt 8 miếng đều
{
  const R = 150
  const rays = []
  for (let i = 0; i < 8; i++) rays.push(seg(O, ray(O, 22.5 + 45 * i, R)))
  hinh('T309000000197+T309000000198', [P(-R, -R), P(R, R)], [
    `<circle cx="0" cy="0" r="${R}" fill="none"/>`, ...rays,
    dim(P(-R, R), P(R, R), P(0, 1), 22, '20 cm', 34),
  ], { pad: 30, padDuoi: 70 })
}

// ── T309000000199+200 — quạt giấy: hình quạt R = 25 cm, góc 150°, phần nan (không dán giấy) bán kính 10 cm
{
  const k = 9, R = 25 * k, r = 10 * k
  const L = [165, 15] // hai nan ngoài cùng, đối xứng qua trục đứng ⇒ góc 150°
  const oL = ray(O, L[0], R), oR = ray(O, L[1], R), iL = ray(O, L[0], r), iR = ray(O, L[1], r)
  const spokes = [135, 45].map((a) => seg(O, ray(O, a, r)))
  const nR = P(Math.sin(15 * Math.PI / 180), Math.cos(15 * Math.PI / 180)) // pháp tuyến xuống dưới của tia 15°
  const nL = P(-Math.sin(15 * Math.PI / 180), Math.cos(15 * Math.PI / 180))
  hinh('T309000000199+T309000000200', [oL, oR, P(0, -R), P(0, 0)], [
    `<path d="M ${f(oL.x)} ${f(oL.y)} A ${R} ${R} 0 0 1 ${f(oR.x)} ${f(oR.y)} L ${f(iR.x)} ${f(iR.y)} A ${r} ${r} 0 0 0 ${f(iL.x)} ${f(iL.y)} Z" fill="${XAM}" stroke="none"/>`,
    arc(O, R, oL, oR), arc(O, r, iL, iR), seg(O, oL), seg(O, oR), ...spokes,
    // 25 cm dọc nan phải; 10 cm dọc nan trái (đến mép phần giấy)
    dim(O, oR, nR, 20, '25 cm', 30),
    dim(O, iL, nL, 20, '10 cm', 30),
    num(ray(O, 90, 46), '150°', 0, 8, 22),
  ], { pad: 30, padDuoi: 70 })
}

// ── T309000000201+202 — quạt giấy nửa hình tròn R = 2,2 dm; phần giấy dài 1,6 dm ⇒ phần nan bán kính 0,6 dm
{
  const k = 100, R = 2.2 * k, r = 0.6 * k
  const a = P(-R, 0), b = P(R, 0), c = P(-r, 0), d = P(r, 0)
  hinh('T309000000201+T309000000202', [P(-R, -R), b, P(0, 0)], [
    `<path d="M ${-R} 0 A ${R} ${R} 0 0 1 ${R} 0 L ${r} 0 A ${r} ${r} 0 0 0 ${-r} 0 Z" fill="${XAM}" stroke="none"/>`,
    arc(O, R, a, b), arc(O, r, c, d), seg(a, c), seg(d, b), segDash(c, d),
    dim(a, O, P(0, 1), 22, '2,2 dm', 34),
    dim(d, b, P(0, 1), 22, '1,6 dm', 34),
  ], { pad: 30, padDuoi: 70 })
}

// ── T309000000100 — mảnh vải = 1/4 hình vành khuyên, bán kính 3 dm và 5 dm
{
  const k = 44, R = 5 * k, r = 3 * k
  const aL = 135, aR = 45
  const oL = ray(O, aL, R), oR = ray(O, aR, R), iL = ray(O, aL, r), iR = ray(O, aR, r)
  const nR = P(Math.cos(-45 * Math.PI / 180), -Math.sin(-45 * Math.PI / 180)) // (0,707 ; 0,707)
  const nL = P(-nR.x, nR.y)
  hinh('T309000000100', [oL, oR, P(0, -R), P(0, 40), P(oR.x + 70, oR.y + 70), P(oL.x - 70, oL.y + 70)], [
    `<path d="M ${f(oL.x)} ${f(oL.y)} A ${R} ${R} 0 0 1 ${f(oR.x)} ${f(oR.y)} L ${f(iR.x)} ${f(iR.y)} A ${r} ${r} 0 0 0 ${f(iL.x)} ${f(iL.y)} Z" fill="${XAM}" stroke="none"/>`,
    arc(O, R, oL, oR), arc(O, r, iL, iR), seg(iL, oL), seg(iR, oR), segDash(O, iL), segDash(O, iR),
    dim(O, iL, nL, 16, '3 dm', 30),
    dim(O, oR, nR, 16, '5 dm', 30),
  ], { pad: 30, padDuoi: 40 })
}

await xuatTat(RA)

// kiểm nhãn đè nét
import { readdirSync, readFileSync } from 'node:fs'
for (const fn of readdirSync(RA).filter((x) => x.endsWith('.svg'))) {
  const loi = kiemSvg(readFileSync(`${RA}/${fn}`, 'utf8'))
  console.log(loi.length ? `⚠ ${fn}: ${loi.join(' | ')}` : `ok ${fn}`)
}
