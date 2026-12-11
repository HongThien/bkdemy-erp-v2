// Vẽ lại hình ĐỀ — K9 chu vi · diện tích hình tròn (Hình giải tích), gói A. Sơ đồ tối giản bằng nét.
//   node scripts/anh/ve_lai/K9-cv-dt-A.mjs <thu_muc_ra>
import { P, seg, segDash, dot, label, num, lerp, ray, angleMark, angleText, circle, sector, hinh, xuatTat } from '../ve_hinh_lib.mjs'

const RA = process.argv[2]
const f = (n) => Math.round(n * 100) / 100
const O = P(0, 0)
const GRAY = '#d9d9d9'
const disc = (o, r, color = GRAY) => `<circle cx="${o.x}" cy="${o.y}" r="${f(r)}" fill="${color}" stroke="none"/>`
const tick = (p, ang, s = 6) => { const a = ray(p, ang, s), b = ray(p, ang + 180, s); return seg(a, b) }

// 126 + 099: vành khuyên 1,5 cm và 6 cm (tỉ lệ 1 : 4)
function vanhKhuyen(ten) {
  const R = 160, r = 40
  hinh(ten, [P(-R, -R), P(R, R)], [
    disc(O, R), disc(O, r, '#fff'), circle(O, R), circle(O, r),
    seg(O, P(r, 0)), seg(O, ray(O, 50, R)), dot(O), label(O, 'O', -14, -4),
    num(P(r + 40, 0), '1,5 cm', 0, 7, 18),
    num(ray(O, 50, R * 0.66), '6 cm', -34, -4, 20),
  ], { pad: 30, padDuoi: 36 })
}
vanhKhuyen('T309000000126')
vanhKhuyen('T309000000099')

// 127: quạt giấy, bán kính 25 cm, góc AOB = 130°
{
  const R = 230, A = ray(O, 155, R), B = ray(O, 25, R)
  hinh('T309000000127', [A, B, O, P(0, -R + 20), P(0, 40)], [
    sector(O, A, B, R, GRAY), angleMark(O, A, B, R, 1), seg(O, A), seg(O, B),
    angleMark(O, A, B, 42, 1), angleText(O, A, B, '130°', 74, 22),
    dot(O), dot(A), dot(B), label(O, 'O', 0, 28), label(A, 'A', -20, 8), label(B, 'B', 20, 8),
    num(lerp(O, A, 0.5), '25 cm', -22, 40, 22),
  ], { pad: 40, padDuoi: 52 })
}

// 128: thành giếng, bán kính miệng giếng 0,7 m, thành rộng 0,3 m (0,7 : 0,3)
{
  const r = 100, R = r * 1.4286 | 0 || 143
  hinh('T309000000128', [P(-R, -R), P(R + 80, R)], [
    disc(O, R), disc(O, r, '#fff'), circle(O, R), circle(O, r),
    seg(O, P(R, 0)), tick(P(r, 0), 90), tick(P(R, 0), 90), dot(O), label(O, 'O', -14, -4),
    num(P(r * 0.5, 0), '0,7 m', 0, -10, 20), num(P(R + 42, 0), '0,3 m', 0, 7, 20),
  ], { pad: 30, padDuoi: 36 })
}

// 129: hồ nước bán kính 50 m, lối đi rộng 5 m (tỉ lệ 2,8 px/m)
{
  const k = 2.8, r = 50 * k, R = 55 * k
  hinh('T309000000129', [P(-R - 60, -R), P(R, R)], [
    disc(O, R), disc(O, r, '#fff'), circle(O, R), circle(O, r),
    seg(O, P(0, -r)), seg(P(-r, 0), P(-R, 0)), dot(O), label(O, 'O', 14, 20),
    num(P(0, -r * 0.5), '50 m', 36, 0, 20), num(P(-R - 28, 0), '5 m', 0, 7, 20),
  ], { pad: 30, padDuoi: 36 })
}

// 130: khăn trải bàn — mặt bàn đường kính 120 cm, khăn rủ 40 cm (1,4 px/cm)
{
  const k = 1.4, r = 60 * k, R = 100 * k
  hinh('T309000000130', [P(-R, -R), P(R, R)], [
    circle(O, R), circle(O, r),
    seg(P(-r, 0), P(r, 0)), seg(P(0, -r), P(0, -R)), tick(P(0, -r), 0), tick(P(0, -R), 0), dot(O), label(O, 'O', 18, 28),
    num(P(0, 0), '120 cm', 0, -10, 20), num(P(0, -(r + R) / 2), '40 cm', 46, 7, 20),
    num(P(0, r * 0.55), 'mặt bàn', 0, 0, 18), num(P(0, (r + R) / 2), 'khăn', 0, 7, 18),
  ], { pad: 30, padDuoi: 36 })
}

// 170: con lắc từ A đến B, OA = OB = 1,2 m, góc AOB = 60°
{
  const L = 250, A = ray(O, 240, L), B = ray(O, 300, L)
  hinh('T309000000170', [P(-L * 0.6, -30), P(L * 0.6, -30), A, B, P(0, L)], [
    seg(P(-L * 0.6, 0), P(L * 0.6, 0)),
    segDash(O, A), segDash(O, B),
    `<path d="M ${f(A.x)} ${f(A.y)} A ${L} ${L} 0 0 0 ${f(B.x)} ${f(B.y)}" fill="none"/>`,
    angleMark(O, A, B, 50, 1), angleText(O, A, B, '60°', 84, 20),
    dot(O), dot(A), dot(B), label(O, 'O', 0, -12), label(A, 'A', -16, 8), label(B, 'B', 16, 8),
    num(lerp(O, A, 0.5), '1,2 m', -34, -6, 22),
  ], { pad: 40, padDuoi: 52 })
}

// 111: bàn gồm hai nửa hình tròn đường kính AB = CD = 1,2 m ghép hai bên hình chữ nhật ABCD; BC dựng đúng tỉ lệ (đáp án không ghi)
{
  const AB = 200, BC = AB * (Math.PI * 0.36 / 1.2 / 1.2) * 1 // BC = π·0,6²/1,2 · (AB/1,2 m) ⇒ tính theo tỉ lệ thật
  const k = AB / 1.2, bc = (Math.PI * 0.36 / 1.2) * k
  const A = P(0, AB), B = P(0, 0), C = P(bc, 0), D = P(bc, AB), r = AB / 2
  hinh('T309000000111', [P(-r, 0), P(bc + r, 0), A, D], [
    `<path d="M ${B.x} ${B.y} A ${r} ${r} 0 0 0 ${A.x} ${A.y}" fill="none"/>`,
    `<path d="M ${C.x} ${C.y} A ${r} ${r} 0 0 1 ${D.x} ${D.y}" fill="none"/>`,
    seg(A, B), seg(B, C), seg(C, D), seg(D, A),
    dot(A), dot(B), dot(C), dot(D),
    label(A, 'A', -4, 28), label(B, 'B', -4, -14), label(C, 'C', 4, -14), label(D, 'D', 4, 28),
    num(P(-34, AB / 2), '1,2 m', 0, 7, 20),
  ], { pad: 36, padDuoi: 46 })
}

await xuatTat(RA)
