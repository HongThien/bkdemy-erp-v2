// ve_G32.mjs — hình VHB2 §16 bài 247 … 256 (trạm G32). Chạy từ thư mục repo:  node <TH>/ve/ve_G32.mjs  → hinh_G32\
// Dựng bằng toạ độ TOÁN HỌC (y hướng lên) rồi đổi sang toạ độ ảnh bằng mk(). Mọi dữ kiện dựng đúng + console.assert.
// Tên điểm / số đo KHÔNG đặt tay: dat() thử các chỗ quanh điểm, chọn chỗ đầu tiên mà kiemSvg (nhan_khong_de.mjs) không báo đè.
import { P, seg, segDash, tick, angleMark, rightAngle, dot, label, num, bien, hinh, xuatTat }
  from 'file:///C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/scripts/anh/ve_hinh_lib.mjs'
import { kiemSvg } from 'file:///C:/Users/WBPC/Desktop/BKERP/bkdemy-erp-v2/scripts/anh/nhan_khong_de.mjs'

const OUT = 'C:/Users/WBPC/AppData/Local/Temp/claude/s/697065144413/scratchpad/h8t4/hinh_G32'
const OPT = { pad: 40, padDuoi: 52 }
const RED = '#d1495b'
const dut = (a, b) => `<g stroke="${RED}">${segDash(a, b)}</g>`
const dotsRed = (...ps) => `<g fill="${RED}">${ps.map((p) => `<circle cx="${p.x.toFixed(2)}" cy="${p.y.toFixed(2)}" r="4.5" stroke="none"/>`).join('')}</g>`
const diem = (pts) => pts.map(dot).join('')
const near = (a, b, e = 1e-6, m = 'sai dữ kiện') => console.assert(Math.abs(a - b) < e, m, a, b)
// ── toán học (y lên) ──
const sub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y }), add = (a, b) => ({ x: a.x + b.x, y: a.y + b.y }), mul = (a, k) => ({ x: a.x * k, y: a.y * k })
const dt = (a, b) => a.x * b.x + a.y * b.y, cr = (a, b) => a.x * b.y - a.y * b.x, ln = (a) => Math.hypot(a.x, a.y), d = (a, b) => ln(sub(a, b))
const lp = (a, b, t) => add(a, mul(sub(b, a), t))
const ix = (a, b, c, e) => { const r = sub(b, a), s = sub(e, c); return lp(a, b, cr(sub(c, a), s) / cr(r, s)) }
const ft = (p, a, b) => { const v = sub(b, a); return lp(a, b, dt(sub(p, a), v) / dt(v, v)) }
const rt = (v, deg) => { const t = deg * Math.PI / 180; return { x: v.x * Math.cos(t) - v.y * Math.sin(t), y: v.x * Math.sin(t) + v.y * Math.cos(t) } }
const nm = (v) => mul(v, 1 / ln(v))
const an = (p, v, q) => Math.acos(dt(nm(sub(p, v)), nm(sub(q, v)))) * 180 / Math.PI
const cen = (...ps) => ({ x: ps.reduce((s, p) => s + p.x, 0) / ps.length, y: ps.reduce((s, p) => s + p.y, 0) / ps.length })
const mk = (k, ox, oy) => (p) => P(ox + k * p.x, oy - k * p.y)          // toán học → ảnh
// soát C: mũi tên đánh dấu song song (như ve_G29), n mũi
const muiTen = (a, b, n = 1, t = 0.5) => { let o = ''; for (let i = 0; i < n; i++) { const l = d(a, b), dx = (b.x - a.x) / l, dy = (b.y - a.y) / l, c = lp(a, b, t + (i - (n - 1) / 2) * 9 / l)
  o += `<path d="M ${(c.x - dx * 6 - dy * 6).toFixed(1)} ${(c.y - dy * 6 + dx * 6).toFixed(1)} L ${(c.x + dx * 2).toFixed(1)} ${(c.y + dy * 2).toFixed(1)} L ${(c.x - dx * 6 + dy * 6).toFixed(1)} ${(c.y - dy * 6 - dx * 6).toFixed(1)}" fill="none" stroke="#222" stroke-width="2"/>` } return o }

// ── đặt chữ tự động: it = { p, t, k: 'l' tên điểm nghiêng | 'n' số đo đứng | 'b' độ dài chữ, h: hướng ưu tiên (độ, 0=phải, 90=lên) } ──
const BE_RONG = (t, co) => [...t].reduce((s, ch) => s + co * (/[A-Z]/.test(ch) ? 0.68 : /[a-z0-9]/.test(ch) ? 0.5 : /['′’]/.test(ch) ? 0.28 : ch === '°' ? 0.4 : 0.5), 0)
const doiTrai = (svg) => svg.replace(/<rect\b[^>]*fill="#fff"[^>]*\/>/g, '').replace(/<text\b([^>]*)>([^<]*)<\/text>/g, (m, a, t) => {
  if (!/text-anchor="middle"/.test(a)) return m
  const co = Number((a.match(/font-size="([\d.]+)"/) || [])[1] ?? 15)
  return `<text${a.replace(/\sx="([-\d.]+)"/, (_, x) => ` x="${(Number(x) - BE_RONG(t, co) / 2).toFixed(2)}"`).replace(/\s*text-anchor="middle"/, '')}>${t}</text>`
})
const phanTu = (it, q, thatSu) => it.k === 'l' ? label(q, it.t, 0, 9) : it.k === 'n' ? num(q, it.t, 0, 7, it.size ?? 20) : (thatSu ? bien(q, it.t, 0, 7, it.size ?? 22) : num(q, it.t, 0, 7, it.size ?? 22))
function dat(body, items, tam) {
  const daDat = [], ra = []
  for (const it of items) {
    const huong = it.h ?? (Math.atan2(-(it.p.y - tam.y), it.p.x - tam.x) * 180 / Math.PI)
    const ung = []
    for (const r of [12, 15, 18, 22, 26, 31, 37, 44]) for (let a = 0; a < 360; a += 15) {
      const lech = Math.abs(((a - huong + 540) % 360) - 180)
      ung.push({ r, a, diem: r + lech * 0.14 + (it.h != null ? lech * 0.1 : 0) })
    }
    ung.sort((x, y) => x.diem - y.diem)
    let chon = null
    for (const c of ung) {
      const q = P(it.p.x + c.r * Math.cos(c.a * Math.PI / 180), it.p.y - c.r * Math.sin(c.a * Math.PI / 180))
      const svg = `<svg xmlns="http://www.w3.org/2000/svg"><g stroke="#222" stroke-width="2" fill="none">${body}${daDat.join('')}${phanTu(it, q, false)}</g></svg>`
      if (kiemSvg(doiTrai(svg)).length === 0) { chon = q; break }
    }
    if (!chon) { console.warn(`⚠ không đặt được "${it.t}"`); chon = P(it.p.x + 20, it.p.y - 20) }
    daDat.push(phanTu(it, chon, false)); ra.push(phanTu(it, chon, true))
  }
  return ra.join('')
}
const L = (p, t, h) => ({ p, t, k: 'l', h })
const N = (p, t, h, size) => ({ p, t, k: 'n', h, size })
const B = (p, t, h, size) => ({ p, t, k: 'b', h, size })
function fig(ten, pts, body, items, tam, opt = OPT) {
  const b = Array.isArray(body) ? body.join('') : body
  hinh(ten, pts, [b, dat(b, items, tam)], opt)
}

// ═════════ 247: AB<AC, BD và CE phân giác; Bx (∠DBx=∠DCE, cùng phía A đối với BD); F = Bx∩DA, G = Bx∩CE ═════════
{
  const S = mk(80, 50, 300)
  const Bm = { x: 0, y: 0 }, Cm = { x: 5.2, y: 0 }, Am = { x: 1.2, y: 3.8 }
  const AB = d(Am, Bm), AC = d(Am, Cm), BC = 5.2
  const Dm = lp(Am, Cm, AB / (AB + BC)), Em = lp(Am, Bm, AC / (AC + BC))
  const gC = an(Am, Cm, Em)
  const bd = nm(sub(Dm, Bm)), ba = nm(sub(Am, Bm)), sg = Math.sign(cr(bd, ba))
  const dirX = rt(bd, sg * gC)
  const Fm = ix(Bm, add(Bm, dirX), Am, Cm), Gm = ix(Bm, add(Bm, dirX), Cm, Em), Im = ix(Bm, Dm, Cm, Em)
  near(an(Dm, Bm, Fm), an(Dm, Cm, Em), 1e-6, '∠DBx=∠DCE'); near(an(Am, Bm, Dm), an(Dm, Bm, Cm), 1e-6, 'BD phân giác')
  console.assert(AB < AC && ((Fm.x - Am.x) * (Fm.x - Dm.x) < 0), 'F giữa A, D')
  const Xm = lp(Bm, Fm, 1.2)
  const [A, B_, C, D, E, F, G, I, X] = [Am, Bm, Cm, Dm, Em, Fm, Gm, Im, Xm].map(S)
  const g = cen(A, B_, C)
  const co = [seg(A, B_), seg(B_, C), seg(C, A), seg(B_, D), seg(C, E), seg(B_, X), angleMark(B_, D, X, 50, 1), angleMark(C, D, E, 52, 1), diem([A, B_, C, D, E, F, G])]
  const it = [L(A, 'A', 100), L(B_, 'B', 230), L(C, 'C', 330), L(D, 'D', 20), L(E, 'E', 170), L(F, 'F', 140), L(G, 'G', 330), L(X, 'x', 60)]
  fig('VHB2-247', [A, B_, C, X], co, it, g)
  fig('VHB2-247_a_lg', [A, B_, C, X], [...co, dotsRed(I)], [...it.map((o) => o.t === 'G' ? L(G, 'G', 150) : o), { p: I, t: 'I', k: 'l', h: 300 }], g)
}

// ═════════ 248a: AB=a, C đối xứng A qua B, DA=a, DC=2a, M trung điểm AB; tính DM ═════════
{
  const a = 3.6, S = mk(60, 60, 250)
  const Am = { x: 0, y: 0 }, Bm = { x: a, y: 0 }, Cm = { x: 2 * a, y: 0 }, Mm = { x: a / 2, y: 0 }
  const x = a * a / (4 * a), Dm = { x, y: Math.sqrt(a * a - x * x) }
  near(d(Dm, Am), a); near(d(Dm, Cm), 2 * a)
  const [A, B_, C, D, M] = [Am, Bm, Cm, Dm, Mm].map(S)
  const g = cen(A, C, D)
  const co = [seg(A, C), seg(A, D), seg(D, C), tick(A, M, 1, 0.5), tick(M, B_, 1, 0.5), diem([A, B_, C, D, M])]
  const it = [L(A, 'A', 225), L(B_, 'B', 270), L(C, 'C', 340), L(D, 'D', 90), L(M, 'M', 270),
    B(lp(A, D, 0.5), 'a', 180), B(lp(D, C, 0.5), '2a', 60), B(lp(A, B_, 0.62), 'a', 90)]   // soát C: cũ 0.78 đè vạch MB
  fig('VHB2-248a', [A, C, D], co, it, g)
  fig('VHB2-248a_lg', [A, C, D], [...co, dut(D, M)], it, g)
}

// ═════════ 249: ABCD hbh, M trong, ∠MAB=∠MCB; G, H = (qua M ∥ BC)∩AB, CD; F = (qua M ∥ AB)∩BC ═════════
{
  const S = mk(62, 40, 270)
  const u = { x: 4.4, y: 0 }, v = rt({ x: 3.9, y: 0 }, 70)
  const Am = { x: 0, y: 0 }, Bm = u, Dm = v, Cm = add(u, v)
  const th = 24
  const M0 = ix(Am, add(Am, rt(nm(u), th)), Cm, add(Cm, rt(nm(mul(v, -1)), -th)))
  near(an(Bm, Am, M0), an(Bm, Cm, M0), 1e-6, '∠MAB=∠MCB')
  const Gm = ix(M0, add(M0, v), Am, Bm), Hm = ix(M0, add(M0, v), Dm, Cm), Fm = ix(M0, add(M0, u), Bm, Cm)
  console.assert(d(Gm, Am) > 0 && d(Gm, Bm) > 0 && d(Fm, Bm) > 0 && d(Fm, Cm) > 0, 'G,F trong cạnh')
  const [A, B_, C, D, M, G, H, F] = [Am, Bm, Cm, Dm, M0, Gm, Hm, Fm].map(S)
  const g = cen(A, B_, C, D)
  const co = [seg(A, B_), seg(B_, C), seg(C, D), seg(D, A), seg(A, M), seg(C, M), seg(G, H), seg(M, F), angleMark(A, B_, M, 40, 1), angleMark(C, B_, M, 40, 1), muiTen(G, H, 1, 0.3), muiTen(B_, C, 1, 0.14), muiTen(M, F, 2, 0.22), muiTen(A, B_, 2, 0.25), diem([A, B_, C, D, M, G, H, F])]   // soát C: thêm mũi tên song song
  const it = [L(A, 'A', 225), L(B_, 'B', 315), L(C, 'C', 45), L(D, 'D', 135), L(M, 'M', 200), L(G, 'G', 270), L(H, 'H', 90), L(F, 'F', 0)]
  fig('VHB2-249', [A, B_, C, D], co, it, g)
  fig('VHB2-249_b_lg', [A, B_, C, D], [...co, dut(B_, M), dut(D, M), angleMark(H, D, M, 40, 2), angleMark(F, B_, M, 40, 2)], it, g)
}

// ═════════ 250: ABC cân tại A, BC=2a, M trung điểm BC, D∈AB, E∈AC, ∠DME=∠B ═════════
{
  const a = 2.4, S = mk(66, 50, 300)
  const Bm = { x: -a, y: 0 }, Cm = { x: a, y: 0 }, Am = { x: 0, y: 4.3 }, Mm = { x: 0, y: 0 }
  const gB = an(Am, Bm, Cm)
  const Dm = lp(Bm, Am, 0.42), Em = ix(Am, Cm, Mm, add(Mm, rt(sub(Dm, Mm), -gB)))
  near(an(Dm, Mm, Em), gB, 1e-6, '∠DME=∠B'); near(d(Bm, Dm) * d(Cm, Em), a * a, 1e-6, 'BD·CE=a²')
  const [A, B_, C, D, E, M] = [Am, Bm, Cm, Dm, Em, Mm].map(S)
  const g = cen(A, B_, C)
  const co = [seg(A, B_), seg(B_, C), seg(C, A), seg(M, D), seg(M, E), angleMark(C, A, B_, 40, 1), tick(B_, M, 2, 0.5), tick(M, C, 2, 0.5),
    angleMark(B_, A, C, 40, 1), angleMark(M, D, E, 34, 1), diem([A, B_, C, D, E, M])]
  const it = [L(A, 'A', 90), L(B_, 'B', 225), L(C, 'C', 315), L(M, 'M', 270), L(D, 'D', 180), L(E, 'E', 0)]
  fig('VHB2-250', [A, B_, C], co, it, g)
  fig('VHB2-250_b_lg', [A, B_, C], [...co, dut(D, E), angleMark(D, B_, M, 42, 2), angleMark(D, M, E, 42, 2)], it, g)   // soát C: bỏ cung ba ở E (không thuộc lời giải ý b)
  {   // ý c: tam giác đều cạnh 2a
    const Bq = { x: -a, y: 0 }, Cq = { x: a, y: 0 }, Aq = { x: 0, y: a * Math.sqrt(3) }
    const Dq = lp(Bq, Aq, 0.55), Eq = ix(Aq, Cq, Mm, add(Mm, rt(sub(Dq, Mm), -60)))
    const Iq = ft(Mm, Aq, Bq), Kq = ft(Mm, Aq, Cq), Hq = ft(Mm, Dq, Eq)
    near(d(Dq, Hq), d(Dq, Iq), 1e-6, 'DH=DI'); near(d(Eq, Hq), d(Eq, Kq), 1e-6, 'EH=EK'); near(d(Aq, Dq) + d(Dq, Eq) + d(Eq, Aq), 3 * a, 1e-6, 'chu vi 3a')
    const [A2, B2, C2, D2, E2, M2, I2, K2, H2] = [Aq, Bq, Cq, Dq, Eq, Mm, Iq, Kq, Hq].map(S)
    const g2 = cen(A2, B2, C2)
    fig('VHB2-250_c_lg', [A2, B2, C2], [seg(A2, B2), seg(B2, C2), seg(C2, A2), seg(M2, D2), seg(M2, E2), dut(D2, E2), dut(M2, I2), dut(M2, K2), dut(M2, H2),
      rightAngle(I2, A2, M2, 10), rightAngle(K2, A2, M2, 10), rightAngle(H2, D2, M2, 10),
      tick(D2, H2, 1, 0.5), tick(D2, I2, 1, 0.5), tick(E2, H2, 2, 0.5), tick(E2, K2, 2, 0.5),
      diem([A2, B2, C2, D2, E2, M2]), dotsRed(I2, K2, H2)],
    [L(A2, 'A', 90), L(B2, 'B', 225), L(C2, 'C', 315), L(M2, 'M', 270), L(D2, 'D', 180), L(E2, 'E', 0), L(I2, 'I', 180), L(K2, 'K', 0), L(H2, 'H', 90)], g2)
  }
}

// ═════════ 251*: hình vuông ABCD, O tâm, G∈BC, H∈CD, ∠GOH=45°, M trung điểm AB ═════════
{
  const s = 4.6, S = mk(66, 60, 60 + s * 66)
  const Am = { x: 0, y: s }, Bm = { x: s, y: s }, Cm = { x: s, y: 0 }, Dm = { x: 0, y: 0 }, Om = { x: s / 2, y: s / 2 }, Mm = lp(Am, Bm, 0.5)
  const Gm = lp(Bm, Cm, 0.62)
  let Hm = null
  for (const sg of [1, -1]) { const dir = rt(sub(Gm, Om), sg * 45), h = ix(Om, add(Om, dir), Dm, Cm); if (dt(sub(h, Om), dir) > 0 && h.x > 0 && h.x < s) { Hm = h; break } }
  near(an(Gm, Om, Hm), 45, 1e-6, '∠GOH=45°')
  const [A, B_, C, D, O, M, G, H] = [Am, Bm, Cm, Dm, Om, Mm, Gm, Hm].map(S)
  const g = cen(A, B_, C, D)
  const co = [seg(A, B_), seg(B_, C), seg(C, D), seg(D, A), seg(A, C), seg(B_, D), seg(O, G), seg(O, H),
    tick(M, B_, 2, 0.5), tick(A, M, 2, 0.5),   // soát C: bỏ vạch cạnh hình vuông (rơi vào đoạn con BG, DH)
    rightAngle(A, B_, D, 12), rightAngle(B_, C, A, 12), rightAngle(C, D, B_, 12), rightAngle(D, A, C, 12), angleMark(O, G, H, 34, 1),
    diem([A, B_, C, D, O, M, G, H])]
  const bd = lp(G, H, 0.5)
  const it = [L(A, 'A', 135), L(B_, 'B', 45), L(C, 'C', 315), L(D, 'D', 225), L(O, 'O', 160), L(M, 'M', 90), L(G, 'G', 0), L(H, 'H', 270), N(P((O.x + bd.x) / 2, (O.y + bd.y) / 2), '45°', 300, 17)]
  fig('VHB2-251', [A, B_, C, D], co, it, g, { pad: 44, padDuoi: 54 })
  fig('VHB2-251_lg', [A, B_, C, D], [seg(A, B_), seg(B_, C), seg(C, D), seg(D, A), seg(A, C), seg(B_, D), seg(O, G), seg(O, H), dut(A, H), dut(M, G),
    rightAngle(D, A, H, 12), rightAngle(B_, M, G, 12), angleMark(O, G, H, 34, 1), diem([A, B_, C, D, O, M, G, H])], it, g, { pad: 44, padDuoi: 54 })
}

// ═════════ 252: lục giác ABCDEF (∠B=∠D=∠F; AB=BC, CD=DE, EF=FA); K đối xứng F qua AE ═════════
{
  const beta = 110, S = mk(48, 90, 270)
  const Am = { x: 0, y: 0 }, Cm = { x: 5.6, y: 0.6 }, Em = { x: 2.4, y: 4.6 }
  const apex = (X, Y) => { const m = lp(X, Y, 0.5), t = d(X, Y) / 2 / Math.tan(beta / 2 * Math.PI / 180), n = nm({ x: -(Y.y - X.y), y: Y.x - X.x }); return add(m, mul(n, -t)) }
  const Bm = apex(Am, Cm), Dm = apex(Cm, Em), Fm = apex(Em, Am)
  near(an(Am, Bm, Cm), beta, 1e-6, '∠B'); near(an(Cm, Dm, Em), beta, 1e-6, '∠D'); near(an(Em, Fm, Am), beta, 1e-6, '∠F')
  const Km = add(Fm, mul(sub(ft(Fm, Am, Em), Fm), 2))
  near(d(Km, Am), d(Fm, Am), 1e-6, 'KA=FA'); near(d(Km, Em), d(Fm, Em), 1e-6, 'KE=FE')
  const [A, B_, C, D, E, F, K] = [Am, Bm, Cm, Dm, Em, Fm, Km].map(S)
  const g = cen(A, B_, C, D, E, F)
  const co = [seg(A, B_), seg(B_, C), seg(C, D), seg(D, E), seg(E, F), seg(F, A), seg(A, E), seg(A, K), seg(E, K),
    tick(A, B_, 1, 0.5), tick(B_, C, 1, 0.5), tick(C, D, 2, 0.5), tick(D, E, 2, 0.5), tick(E, F, 3, 0.5), tick(F, A, 3, 0.5), tick(A, K, 3, 0.5), tick(E, K, 3, 0.5),
    angleMark(B_, A, C, 26, 1), angleMark(D, C, E, 26, 1), angleMark(F, E, A, 26, 1), diem([A, B_, C, D, E, F, K])]
  const it = [L(A, 'A', 225), L(B_, 'B', 270), L(C, 'C', 350), L(D, 'D', 20), L(E, 'E', 80), L(F, 'F', 160), L(K, 'K', 0)]
  fig('VHB2-252', [A, B_, C, D, E, F], co, it, g, { pad: 44, padDuoi: 52 })
  fig('VHB2-252_lg', [A, B_, C, D, E, F], [...co, dut(A, C), dut(C, E), dut(B_, K), dut(D, K)], [...it.filter((o) => o.t !== 'K'), L(K, 'K', 290)], g, { pad: 44, padDuoi: 52 })
}

// ═════════ 256: hai hình vuông ABCD (lớn), A'B'C'D' (nhỏ) cùng phía AB, C', D' ∈ AB ═════════
{
  const Lc = 5.2, c = 1.5, dd = 3.4, s = dd - c, S = mk(54, 50, 290)
  const Am = { x: 0, y: 0 }, Bm = { x: Lc, y: 0 }, Cm = { x: Lc, y: Lc }, Dm = { x: 0, y: Lc }
  const C1m = { x: c, y: 0 }, D1m = { x: dd, y: 0 }, B1m = { x: c, y: s }, A1m = { x: dd, y: s }
  const Om = ix(Am, A1m, Bm, B1m)
  near(Math.abs(cr(sub(Cm, Om), sub(C1m, Om))), 0, 1e-9, 'C,O,C′'); near(Math.abs(cr(sub(Dm, Om), sub(D1m, Om))), 0, 1e-9, 'D,O,D′')
  const [A, B_, C, D, C1, D1, B1, A1, O] = [Am, Bm, Cm, Dm, C1m, D1m, B1m, A1m, Om].map(S)
  const g = cen(A, B_, C, D)
  const co = [seg(A, B_), seg(B_, C), seg(C, D), seg(D, A), seg(C1, D1), seg(D1, A1), seg(A1, B1), seg(B1, C1),
    tick(B_, C, 1, 0.5), tick(C, D, 1, 0.5), tick(D, A, 1, 0.5), tick(C1, D1, 2, 0.5), tick(D1, A1, 2, 0.5), tick(A1, B1, 2, 0.5), tick(B1, C1, 2, 0.5),
    rightAngle(A, B_, D, 12), rightAngle(C1, D1, B1, 10), diem([A, B_, C, D, C1, D1, B1, A1])]
  const it = [L(A, 'A', 225), L(B_, 'B', 315), L(C, 'C', 45), L(D, 'D', 135), L(C1, 'C′', 250), L(D1, 'D′', 290), L(B1, 'B′', 135), L(A1, 'A′', 45)]
  fig('VHB2-256', [A, B_, C, D], co, it, g, { pad: 44, padDuoi: 56 })
  fig('VHB2-256_lg', [A, B_, C, D], [...co, dut(A, A1), dut(B_, B1), dut(C, C1), dut(D, D1), dotsRed(O)], [...it, { p: O, t: 'O', k: 'l', h: 90 }], g, { pad: 44, padDuoi: 56 })
}

await xuatTat(OUT)
