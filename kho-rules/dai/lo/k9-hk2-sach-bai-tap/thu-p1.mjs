// THỬ ĐÁP SỐ PHẦN 1 (hàm số y=ax², phương trình bậc hai, Viète) bằng máy: giải số phương trình lấy từ ĐỀ (hệ số rút bằng cách tính đa thức tại x=0,±1,
// không dùng phương trình đã thu gọn trong lời giải), quét lưới tham số m, dò nghiệm của điều kiện, so với đáp số trong chon-p1.json.
// Chạy: node kho-rules/dai/lo/k9-hk2-sach-bai-tap/thu-p1.mjs
import { readFileSync } from 'node:fs'
const J = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), 'utf8'))
const C = J('chon-p1.json'), DE = J('de-p1.json'), DA = C.dap_an
const w = Math.sqrt, ab = Math.abs
const gan = (a, b, e = 1e-7) => ab(a - b) < e * (1 + ab(b))
const kq = [], da = new Set()
const k = (ma, ok, chu) => { if (!(ma in DA)) throw Error('không có ' + ma); da.add(ma); const thieu = [].concat(chu ?? []).filter((t) => !DA[ma].includes(t)); kq.push([ma, !!ok && !thieu.length, thieu.join(' | ')]) }
const kc = (ma, flags) => { const n = flags.filter(Boolean).length; k(ma, n === 1 && DA[ma] === 'ABCD'[flags.indexOf(true)]) }
const sd = (ma, flags) => k(ma, DA[ma] === flags.map((v, i) => 'abcd'[i] + ') ' + (v ? 'Đúng' : 'Sai')).join('; '))
// ---------- công cụ
const co = (f) => { const f0 = f(0), f1 = f(1), g = f(-1); return [(f1 + g) / 2 - f0, (f1 - g) / 2, f0] } // hệ số a,b,c của đa thức bậc ≤2 từ giá trị tại 0, ±1
const rts = (a, b, c) => { if (ab(a) < 1e-12) return ab(b) < 1e-12 ? [] : [-c / b]; const d = b * b - 4 * a * c; if (d < -1e-9) return []; if (ab(d) <= 1e-9) return [-b / 2 / a]; const s = w(d); return [(-b - s) / 2 / a, (-b + s) / 2 / a].sort((x, y) => x - y) }
const NG = (f) => rts(...co(f))
const la = (r, d, e = 1e-6) => r.length === d.length && r.every((x, i) => gan(x, d[i], e))
const ng = (a, b, c) => { const d = b * b - 4 * a * c; if (ab(a) < 1e-12 || d < -1e-9) return null; const s = w(Math.max(d, 0)), r = [(-b - s) / 2 / a, (-b + s) / 2 / a]; return r[0] <= r[1] ? r : [r[1], r[0]] }
const so = (a, b, c) => { if (ab(a) < 1e-12) return ab(b) < 1e-12 ? (ab(c) < 1e-12 ? 99 : 0) : 1; const d = b * b - 4 * a * c; return ab(d) < 1e-9 ? 1 : d < 0 ? 0 : 2 }
const X = (f) => (m) => co((x) => f(x, m)) // đa thức theo x và tham số m -> hệ số
// dò nghiệm m của điều kiện g(x1,x2,m)=0 (x1≤x2; hai thứ tự trừ khi xep); pb: bắt buộc hai nghiệm phân biệt
const tim = (pt, g, o = {}) => {
  const lo = o.lo ?? -50, hi = o.hi ?? 50, st = o.st ?? 0.001, out = [], N = Math.round((hi - lo) / st)
  const F = (m, sw) => { const r = ng(...pt(m)); if (!r) return NaN; if (o.pb && r[1] - r[0] < 1e-9) return NaN; return sw ? g(r[1], r[0], m) : g(r[0], r[1], m) }
  const them = (z) => { if (!out.some((y) => ab(y - z) < 1e-5)) out.push(z) }
  for (const sw of o.xep ? [0] : [0, 1]) {
    let pm = lo, pf = F(lo, sw)
    for (let i = 1; i <= N; i++) {
      const m = lo + i * st, f = F(m, sw), fin = Number.isFinite(f), pfin = Number.isFinite(pf)
      if (fin && pfin && pf * f <= 0 && ab(pf - f) < 1e3) {
        let u = pm, v = m; for (let j = 0; j < 100; j++) { const c = (u + v) / 2, fc = F(c, sw); if (!Number.isFinite(fc)) break; if (F(u, sw) * fc <= 0) v = c; else u = c }
        const z = (u + v) / 2, fz = F(z, sw); if (Number.isFinite(fz) && ab(fz) < 1e-6) them(z)
      } else if (fin !== pfin && !o.pb) { // biên miền có nghiệm (nghiệm kép)
        let u = fin ? m : pm, v = fin ? pm : m; for (let j = 0; j < 100; j++) { const c = (u + v) / 2; if (Number.isFinite(F(c, sw))) u = c; else v = c }
        const fz = F(u, sw); if (Number.isFinite(fz) && ab(fz) < 1e-3) them(u)
      }
      pm = m; pf = f
    }
    { const v = []; for (let i = 0; i <= N; i++) v.push(Math.abs(F(lo + i * st, sw)))
      for (let i = 1; i < N; i++) if (v[i] < 1e-3 && v[i] <= v[i - 1] && v[i] <= v[i + 1]) { let u = lo + (i - 1) * st, e = lo + (i + 1) * st; for (let j = 0; j < 200; j++) { const c1 = u + (e - u) / 3, c2 = e - (e - u) / 3; if (Math.abs(F(c1, sw)) < Math.abs(F(c2, sw))) e = c2; else u = c1 } const z = (u + e) / 2; if (Math.abs(F(z, sw)) < 1e-7) them(z) } }
  }
  return out.sort((a, b) => a - b)
}
const kepM = (pt, lo = -50, hi = 50, st = 1e-3) => { const out = [], dd = (m) => { const [a, b, c] = pt(m); return b * b - 4 * a * c }; let pm = lo, pf = dd(lo)
  for (let i = 1; i <= Math.round((hi - lo) / st); i++) { const m = lo + i * st, f = dd(m)
    if (ab(f) < 1e-9 && ab(pt(m)[0]) > 1e-9) { if (!out.some((y) => ab(y - m) < 1e-4)) out.push(m) } else if (pf * f < 0) { let u = pm, v = m; for (let j = 0; j < 100; j++) { const c = (u + v) / 2; if (dd(u) * dd(c) <= 0) v = c; else u = c } const z = (u + v) / 2; if (ab(pt(z)[0]) > 1e-9 && !out.some((y) => ab(y - z) < 1e-4)) out.push(z) }
    pm = m; pf = f }
  return out.sort((a, b) => a - b) }
const kh = (ok, pred, o = {}) => { const lo = o.lo ?? -20, hi = o.hi ?? 20, n = 6000; for (let i = 0; i <= n; i++) { const m = lo + (hi - lo) * i / n + 1.23e-4; if (!!ok(m) !== !!pred(m)) return false } for (const m of o.sp ?? []) if (!!ok(m) !== !!pred(m)) return false; return true }
const ex = (pt, f, lo = -50, hi = 50, st = 1e-3, sg = 1) => { let t = [Infinity, NaN]; for (let i = 0; i <= Math.round((hi - lo) / st); i++) { const m = lo + i * st, r = ng(...pt(m)); if (r) { const v = sg * f(r[0], r[1], m); if (v < t[0]) t = [v, m] } } return [sg * t[0], t[1]] } // cực trị (sg=1: nhỏ nhất, -1: lớn nhất)
const S2 = (a, b) => a * a + b * b
const shoe = (...p) => Math.abs(p.reduce((t, [x, y], i) => { const [u, v] = p[(i + 1) % p.length]; return t + x * v - u * y }, 0)) / 2
const hai = (r) => (f) => f(r[0], r[1]) && f(r[1], r[0]) // biểu thức đúng với cả hai thứ tự nghiệm
const dn2 = (a, b) => a * b
// ================= NHÓM 1.1 =================
kc('dc24.4', [-16, 1 / 16, -1 / 16, 16].map((a) => gan(a * 16, -1)))
k('dc10.24', gan(1 * (-2) ** 2, 4), '$a=1$')
k('dc06.3', gan(-5 * (-1) ** 2, 2 * -1 - 3), '$a=-5$')
k('dc06.4', gan((2 * -0.5 + 5) * ((4 - 1) / 3) ** 2, 4) && gan(3 * ((4 - 1) / 3) + 1, 4), '$a=-\\dfrac{1}{2}$')
k('dc10.30', gan(-1 * 9, -9) && gan(-1 * 0, 0) && gan(-1 * 9, -9) && gan(-1 * (3 * w(3)) ** 2, -27), ['$m=-1$', '$f(0)=0$, $f(3)=-9$', '$x_0=\\pm3\\sqrt{3}$'])
kc('3959', [[-2, 1], [-1, 2], [2, -1], [1, -2]].map(([x, y]) => gan(-2 * x * x, y)))
kc('3972', [-12, 2 / 3, 12, -2 / 3].map((v) => gan(v, 3 * (-2) ** 2)))
kc('dc04.1', [[2, -4], [-2, 4], [1, 1], [w(2), -1]].map(([x, y]) => gan(-x * x, y)))
{ const bt = [[-2, 8], [3, 12], [-1, 2], [3, 18]].map(([x, y]) => gan(2 * x * x, y)); kc('dc04.2', bt.map((v) => !v)) }
kc('dc24.1', [(x) => x * x / 5, (x) => x * x, (x) => 5 * x * x, (x) => 2 * x + 5].map((f) => gan(f(-2.5), 0)))
{ const f = (x) => -2 * x * x; k('dc06.2', gan(f(-3), -18) && la(NG((x) => f(x) + 8), [-2, 2]) && la(NG((x) => f(x) - 2 * x), [-1, 0]) && gan(f(-1), -2), ['$(-3;-18)$', '$(2;-8)$ và $(-2;-8)$', '$(0;0)$ và $(-1;-2)$']) }
{ const m = 4, f = (x) => (m - 2) * x * x; k('dc06.5', gan(f(-2), 8) && la(NG((x) => f(x) - 4), [-w(2), w(2)]) && la(NG((x) => f(x) - x), [0, 0.5]) && la(NG((x) => f(x) + x), [-0.5, 0]) && gan(f(0.5), 0.5), ['$m=4$', '$(\\sqrt{2};4)$', '$\\left(\\dfrac{1}{2};\\dfrac{1}{2}\\right)$']) }
sd('dc24.22', [gan(9 * (9 / 5), 5), la(NG((x) => 2 * x * x - 3), [-w(1.5), w(1.5)]), la(NG((x) => -x * x - 2 * x), [-2, 0]), gan(9 * (9 / 2), 2)])
// 1.1.3
{ const a = 120 / 4, F = (v) => a * v * v; sd('dc10.17', [a === 30, F(10) === 300, gan(w(12000 / a), 15), F(90 / 3.6) > 12000]) }
k('2510', gan(5 * 36, 180) && la(NG((t) => 5 * t * t - 180), [-6, 6]), '$6$ giây')
k('2593', gan(0.5 * 2 * 5.4 ** 2, 29.16), '$29{,}16$')
{ const he = (x) => { const s = 1.5 * x; return w(s * (s - x) ** 3) }; k('dc04.16', [3, 6, 8].every((x) => gan(he(x), x * x * w(3) / 4)) && gan(he(3), 9 * w(3) / 4) && gan(he(6), 9 * w(3)) && gan(he(8), 16 * w(3)), ['$S=\\dfrac{\\sqrt{3}}{4}x^2$', '$16\\sqrt{3}']) }
k('dc03.6', gan(4.9 * 9, 44.1) && la(NG((t) => 4.9 * t * t - 122.5), [-5, 5]), ['$44{,}1$', '$5$ giây'])
k('dc14.3', gan(0.31 * 16, 4.96) && gan(0.31 * 36, 11.16) && la(NG((v) => 0.31 * v * v - 19.84), [-8, 8]), ['$4{,}96$', '$11{,}16$', '$8$ m/s'])
{ const a = 225 / 25; k('dc03.7', a === 9 && la(NG((t) => a * t * t - 3600), [-20, 20]), ['$a=9$', '$20$ giây']) }
{ const t = w(461 / 4.9); k('dc14.2', gan(461 - 4.9 * 9, 416.9) && gan(461 - 4.9 * 36, 284.6) && Math.round(t * 10) / 10 === 9.7, ['$416{,}9$', '$284{,}6$', '$9{,}7$']) }
{ const pi = 3.14, L = (T) => 9.81 / (4 * pi * pi) * T * T, T = w(8 * 4 * pi * pi / 9.81); k('dc15.6', Math.round(L(3)) === 2 && Math.round(T) === 6 && gan(L(T), 8), ['khoảng $2$ m', 'khoảng $6$ giây']) }
{ const a = 12000 / 400; k('dc07.5', a === 30 && 30 * 15 * 15 === 6750 && gan(90 / 3.6, 25) && a * 25 * 25 > 16000, ['$a=30$', '$6750$ N', '18750']) }
{ const a = 75 / 200 ** 2, y = (x) => a * x * x, xm = w(27 / a); k('dc18.1', gan(a, 3 / 1600) && gan(y(100), 18.75) && gan(xm, 120) && gan(w(xm * xm + 27 * 27), 123), ['$a=\\dfrac{3}{1600}$', '$CH=18{,}75$', '$OM=ON=123$']) }
// ================= NHÓM 1.2 =================
k('3550', gan(2 * 4, 8), '$a=2$')
{ const f = (x) => x * x / 2; k('dc06.1', gan(f(2), 2) && !gan(f(-1), 4) && gan(f(1), 0.5) && gan(f(2), 2), ['$M$ và $P$ thuộc đồ thị, $N$ không thuộc']) }
{ const a = -4 / 16; k('dc22.3', gan(a * 16, -4) && gan(a * 4, -1) && !gan(a * 4, 1), ['$a=-\\dfrac{1}{4}$', '$E$ thuộc đồ thị, $F$ không thuộc']) }
{ const f = (x) => -x * x / 2, A = [-2, f(-2)], B = [1, f(1)], s = (B[1] - A[1]) / (B[0] - A[0]), b = A[1] - s * A[0]; k('dc09.5', gan(s, 0.5) && gan(b, -1) && gan(f(1), -0.5), ['$y=\\dfrac{1}{2}x-1$']) }
k('dc03.1', la(NG((x) => x * x - 16), [-4, 4]) && la(NG((x) => x * x - x), [0, 1]) && gan(1, 1 * 1), ['$(4;16)$ và $(-4;16)$', '$(1;1)$ và $(-1;1)$'])
{ const m = 1 / 4; k('dc24.27', gan(m * 4, 1) && la(NG((x) => x - x * x / 2), [0, 2]) && gan(-4 / 2, -2), ['$m=\\dfrac{1}{4}$', '$(0;0)$ và $(2;-2)$']) }
{ const A = (x) => 1.5 * x * x, B = (x) => -x * x; k('dc16.1', gan(A(-1.5), 27 / 8) && gan(B(-1.5), -9 / 4), ['$A\\left(-\\dfrac{3}{2};\\dfrac{27}{8}\\right)$', '$B\\left(-\\dfrac{3}{2};-\\dfrac{9}{4}\\right)$']) }
{ const f = (x) => -x * x / 3; k('dc04.12', [-3, -2, -1, 0, 1, 2, 3].every((x, i) => gan(f(x), [-3, -4 / 3, -1 / 3, 0, -1 / 3, -4 / 3, -3][i])) && gan(f(6), -12) && gan(f(-2 * w(3)), -4) && la(NG((x) => f(x) + 27), [-9, 9]), ['$(6;-12)$', '$(-2\\sqrt{3};-4)$', '$(9;-27)$']) }
{ const a = 4 / 16; k('dc18.2', gan(a * 16, 4) && gan(a * 4, 1), ['$a=\\dfrac{1}{4}$']) }
{ const mm = [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6], A = mm.filter((m) => gan((m * m - 1) / 4, 2)), B = mm.filter((m) => gan(m * m - 1, 3)); k('dc03.4', A.join() === '-3,3' && B.join() === '-2,2' && 3 * -1 + 2 * 3 === 3 && 2 * -1 + 3 === 1, ['$m=\\pm3$', '$m=\\pm2$', '$y=8x^2$', '$y=3x^2$']) }
{ const a = 1; k('dc15.2', a * 1 === 1 && gan(a * 9, 9) && la(NG((x) => x * x - 8), [-2 * w(2), 2 * w(2)]) && la(NG((x) => 2 * x * x - x), [0, 0.5]) && gan(0.25, 0.5 ** 2), ['$a=1$', '$b=9$', '$x=\\pm2\\sqrt{2}$', '$\\left(\\dfrac{1}{2};\\dfrac{1}{4}\\right)$']) }
k('dc03.5', gan(4 / 4, 1) && la(NG((x) => x * x - 8), [-2 * w(2), 2 * w(2)]) && [-3, -2, -1, 0, 1, 2, 3].filter((m) => m ** 3 === m ** 2).join() === '0,1' && la(NG((x) => x * x - x), [0, 1]), ['$(2\\sqrt{2};8)$', '$m=0$ hoặc $m=1$', '$(1;1)$ và $(-1;1)$'])
kc('dc10.1', [[-2], [-5, -1, -0.1], [-1, 1], [0.1, 1, 5]].map((s) => s.every((a) => [-3, -1, 0.5, 2].every((x) => a * x * x >= 0))))
// ================= NHÓM 1.3 =================
kc('3924', [false, co((x) => 3 * x * x + 2 * x - 1)[0] !== 0, false, false])
{ const a = 2, b = 3, c = 1, r = NG((x) => a * x * x - 2 * b * x + c), s = w(b * b - a * c), op = [[(-b + s) / a, (-b - s) / a], [(b + s) / a, (b - s) / a], [(-b + w(b * b - 4 * a * c)) / a, (-b - w(b * b - 4 * a * c)) / a], [(b + w(b * b - 4 * a * c)) / (2 * a), (b - w(b * b - 4 * a * c)) / (2 * a)]]
  kc('3947', op.map((p) => la(r, [...p].sort((x, y) => x - y)))) }
{ const r = NG((x) => 2 * x * x - 3 * x + 1), c = co((x) => 2 * x * x - 3 * x + 1); sd('dc10.18', [c[0] === 2 && c[1] === 3 && c[2] === 1, c[0] + c[1] + c[2] === 0, r.every((x) => x > 0), gan(r[0] * r[1], 1)]) }
k('2608', la(NG((x) => x * x - 6 * x - 7), [-1, 7]), '$x=7$ hoặc $x=-1$')
k('2607', la(NG((x) => 3 * x * x + 8 * x - 3), [-3, 1 / 3]), '$x=\\dfrac{1}{3}$ hoặc $x=-3$')
k('2494', la(NG((x) => 3 * x * x + 7 * x + 2), [-2, -1 / 3]), '$x=-\\dfrac{1}{3}$ hoặc $x=-2$')
k('2557', la(NG((x) => x * x - 9 * x + 10), [(9 - w(41)) / 2, (9 + w(41)) / 2]), '$x=\\dfrac{9\\pm\\sqrt{41}}{2}$')
k('2574', la(NG((x) => 3 * x * x - x - 5), [(1 - w(61)) / 6, (1 + w(61)) / 6]), '$x=\\dfrac{1\\pm\\sqrt{61}}{6}$')
k('2496', la(NG((x) => 2 * x * x - (x + 1) ** 2 - (x - 3)), [1, 2]), '$x=1$ hoặc $x=2$')
k('2478', la(NG((x) => x * x + 6 * w(2) * x + 2), [-3 * w(2) - 4, -3 * w(2) + 4]), '$x=-3\\sqrt{2}+4$ hoặc $x=-3\\sqrt{2}-4$')
k('2609', la(NG((x) => 5 * x * x + 2 * w(10) * x + 2), [-w(10) / 5]), '$x=-\\dfrac{\\sqrt{10}}{5}$ (nghiệm kép)')
k('2527', la(NG((x) => x * x - w(3) * x + w(3) - 1), [w(3) - 1, 1]), '$x=1$ hoặc $x=\\sqrt{3}-1$')
k('2455', la(NG((x) => 3 * x * x - (2 * w(6) + 3) * x + 2 * w(6)), [1, 2 * w(6) / 3]), '$x=1$ hoặc $x=\\dfrac{2\\sqrt{6}}{3}$')
k('3599', la(NG((x) => x * x - 6 * x - 14), [3 - w(23), 3 + w(23)]), '$x=3\\pm\\sqrt{23}$')
k('3505', NG((x) => 3 * x * x - 4 * x + 5).length === 0 && gan(4 - 15, -11) && DE['3505'].includes('$3x^2-4x+5=0$'), ["$\\Delta'=-11<0$"])
k('dc06.7', NG((x) => 3 * x * x + 7 * x + 5).length === 0 && la(NG((x) => x * x - 5 * x + 3), [(5 - w(13)) / 2, (5 + w(13)) / 2]) && la(NG((x) => x * x - (1 + w(3)) * x + w(3)), [1, w(3)]), ['a) vô nghiệm', '$x=\\dfrac{5\\pm\\sqrt{13}}{2}$', '$x=1$ hoặc $x=\\sqrt{3}$'])
k('dc06.6', la(NG((x) => 2 * x * x - 9 * x + 10), [2, 2.5]) && la(NG((x) => 0.2 * x * x + 0.4 * x - 7), [-7, 5]) && la(NG((x) => x * x - w(5) * x + 1), [(w(5) - 1) / 2, (w(5) + 1) / 2]), ['a) $x=2$ hoặc $x=\\dfrac{5}{2}$', '$x=5$ hoặc $x=-7$'])
k('dc03.10', la(NG((x) => (x + 1) ** 2 - 4 * (x * x - 2 * x + 1)), [1 / 3, 3]) && la(NG((x) => x * x + 7 * x - 3 - (x * (x - 1) - 1)), [0.25]) && la(NG((x) => 2 * x * x - 5 * x - 3 - ((x + 1) * (x - 1) + 3)), [(5 - 3 * w(5)) / 2, (5 + 3 * w(5)) / 2]) && la(NG((x) => 5 * x * x - x - 3 - (2 * x * (x - 1) - 1 + x * x)), [(-1 - w(17)) / 4, (-1 + w(17)) / 4]), ['a) $x=3$ hoặc $x=\\dfrac{1}{3}$', 'b) $x=\\dfrac{1}{4}$', '$x=\\dfrac{5\\pm3\\sqrt{5}}{2}$', '$x=\\dfrac{-1\\pm\\sqrt{17}}{4}$'])
{ const E = [[(x) => -7 * x * x, [0]], [(x) => (x - 3) ** 2, [3]], [(x) => (x - 7) ** 2 - 9, [4, 10]], [(x) => (x + 5) ** 2 + 2, []], [(x) => 4 * x * x - 100, [-5, 5]], [(x) => x * x - 12 * x + 36 - 4, [4, 8]], [(x) => (x - 5) ** 2 - 7, [5 - w(7), 5 + w(7)]], [(x) => 2 * x * x + 9 * x, [-4.5, 0]], [(x) => 3 * x * x - 5 * x, [0, 5 / 3]], [(x) => 2 * x * x - 8 * x, [0, 4]], [(x) => 3 * x * x + 11 * x, [-11 / 3, 0]], [(x) => x * x - 5, [-w(5), w(5)]]]
  k('dc04.18', E.every(([f, d]) => la(NG(f), d)), ['d) vô nghiệm', 'g) $x=5\\pm\\sqrt{7}$', 'h) $x=0$ hoặc $x=-\\dfrac{9}{2}$', 'k) $x=0$ hoặc $x=-\\dfrac{11}{3}$', 'l) $x=\\pm\\sqrt{5}$']) }
{ const E = [[(x) => (2 * x + 1) ** 2 - 8 * x, [0.5]], [(x) => (2 * x - 3) ** 2 - (11 * x - 19), [1.75, 4]], [(x) => (3 * x - 1) * (x + 1) - 15, [-8 / 3, 2]], [(x) => 3 * (x * x - 1) - 8 * x, [-1 / 3, 3]], [(x) => 2 * x * x + 3 * x - (x - 1) * (x - 2), [-3 - w(11), -3 + w(11)]]]
  k('dc10.35', E.every(([f, d]) => la(NG(f), d)), ['a) $x=\\dfrac{1}{2}$', '$x=4$ hoặc $x=\\dfrac{7}{4}$', '$x=-3\\pm\\sqrt{11}$']) }
k('dc06.8', la(NG((x) => -3 * x * x + 8 * x - 5), [1, 5 / 3]) && la(NG((x) => x * x + (1 - w(5)) * x - w(5)), [-1, w(5)]) && la(NG((x) => -w(3) * x * x - (1 - w(3)) * x + 1), [-w(3) / 3, 1]) && la(NG((x) => (3 - w(7)) * x * x - 2 * w(7) * x - (3 + w(7))), [-1, 8 + 3 * w(7)]), ['$x=-1$ hoặc $x=\\sqrt{5}$', '$x=-1$ hoặc $x=8+3\\sqrt{7}$'])
k('dc12.1', la(NG((x) => -w(3) * x * x - 7 * x), [-7 / w(3), 0]) && la(NG((x) => x * x - 5 * x + 2), [(5 - w(17)) / 2, (5 + w(17)) / 2]) && la(NG((x) => 2 * x * x - 2023 * x - 2025), [-1, 1012.5]) && la(NG((x) => 2 * x * x + 2 * w(11) * x - 7), [(-w(11) - 5) / 2, (-w(11) + 5) / 2]) && la(NG((x) => x * x - w(2) * x - 3), [(w(2) - w(14)) / 2, (w(2) + w(14)) / 2]) && la(NG((x) => w(3) * x * x - (1 - w(3)) * x - 1), [-1, w(3) / 3]), ['$x=-1$ hoặc $x=\\dfrac{2025}{2}$', '$x=\\dfrac{\\sqrt{2}\\pm\\sqrt{14}}{2}$', '$x=-1$ hoặc $x=\\dfrac{\\sqrt{3}}{3}$'])
{ const E = [[(x) => x * x - 5 * x + 6, [2, 3]], [(x) => x * x - 6 * x + 8, [2, 4]], [(x) => x * x - 7 * x + 10, [2, 5]], [(x) => x * x + 7 * x - 8, [-8, 1]], [(x) => 2 * x * x - 3 * x - 5, [-1, 2.5]], [(x) => 5 * x * x - 2 * w(5) * x + 1, [w(5) / 5]], [(x) => x * x + 16 * x + 39, [-13, -3]], [(x) => x * x + 2 * w(3) * x - 6, [-w(3) - 3, -w(3) + 3]], [(x) => -7 * x * x - 3 * x + 10, [-10 / 7, 1]], [(x) => w(2) * x * x - 3 * x + 5, []]]
  k('dc04.19', E.every(([f, d]) => la(NG(f), d)), ['f) $x=\\dfrac{\\sqrt{5}}{5}$ (nghiệm kép)', 'h) $x=-\\sqrt{3}\\pm3$', 'j) vô nghiệm', 'i) $x=1$, $x=-\\dfrac{10}{7}$']) }
{ const E = [[(x) => 2 * x * x + 5 * x - 7, [-3.5, 1]], [(x) => 4 * x * x - 5 * x - 9, [-1, 2.25]], [(x) => -2 * x * x - 11 * x - 9, [-4.5, -1]], [(x) => 8 / 3 * x * x + 6 * x + 10 / 3, [-1.25, -1]], [(x) => x * x - (1 + w(2)) * x + w(2), [1, w(2)]], [(x) => w(3) * x * x + (2 - w(3)) * x - 2, [-2 * w(3) / 3, 1]], [(x) => (3 + w(2)) * x * x - (1 + w(2)) * x - 2, [(2 * w(2) - 6) / 7, 1]], [(x) => (1 - w(2)) * x * x - 2 * x - 2 * w(2) * x + 1 + 3 * w(2), [-7 - 4 * w(2), 1]]]
  k('dc04.21', E.every(([f, d]) => la(NG(f), d)), ['g) $x=1$, $x=\\dfrac{2\\sqrt{2}-6}{7}$', 'h) $x=1$, $x=-7-4\\sqrt{2}$', 'd) $x=-1$, $x=-\\dfrac{5}{4}$']) }
k('dc09.6', la(NG((x) => 2 * x * x + 5 * x + 1), [(-5 - w(17)) / 4, (-5 + w(17)) / 4]) && la(NG((x) => 5 * x * x - x - 2), [(1 - w(41)) / 10, (1 + w(41)) / 10]) && NG((x) => 11 * x * x - x / 2 + 9).length === 0 && la(NG((x) => 3 * x * x - 2 * w(6) * x + 2), [w(6) / 3]), ['$x=\\dfrac{-5\\pm\\sqrt{17}}{4}$', '$x=\\dfrac{1\\pm\\sqrt{41}}{10}$', 'c) vô nghiệm', '$x=\\dfrac{\\sqrt{6}}{3}$ (nghiệm kép)'])
// ================= NHÓM 1.4 =================
{ const ok = (m) => so(...co((x) => -2 * x * x - 4 * x + 9)) === 2; kc('dc04.3', [false, false, ok(0), false]) }
{ const bac2 = (m) => ab(co((x) => (m + 1) * x * x - 2 * m * x + 1)[0]) > 1e-12; const P = [(m) => m === 1, (m) => m === 0, (m) => m !== -1, () => true]; kc('dc24.5', P.map((p) => [-3, -1, 0, 1, 2.5].every((m) => !!p(m) === bac2(m)))) }
{ const ok = (m) => so(...X((x, m) => x * x - 2 * (m - 1) * x - 4 * m)(m)) >= 1; kc('dc24.7', [(m) => m >= -1, () => true, (m) => m > -1, (m) => m <= -1].map((p) => kh(ok, p, { sp: [-1] }))) }
{ const K = kepM(X((x, m) => x * x + m * x - m)); kc('dc24.10', [la(K, [-4, 0]), la(K, [0]), la(K, [-4]), la(K, [0, 4])]) }
{ const ok = (m) => so(...X((x, m) => (m - 1) * x * x + m * x + 1)(m)) === 2; kc('dc04.6', [(m) => m === 1, (m) => m !== 1 && m !== 2, (m) => m !== 2, () => true].map((p) => kh(ok, p, { sp: [1, 2] }))) }
{ const s = (m) => so(...X((x, m) => x * x + x - m)(m)); k('dc22.7', kh((m) => s(m) === 0, (m) => m < -0.25) && s(-0.25) === 1 && kh((m) => s(m) === 2, (m) => m > -0.25) && la(kepM(X((x, m) => x * x + x - m)), [-0.25]), ['a) $m<-\\dfrac{1}{4}$', 'b) $m=-\\dfrac{1}{4}$', 'c) $m>-\\dfrac{1}{4}$']) }
{ const a = (m) => so(...X((x, m) => x * x - 2 * m * x + m * m + 3 * m)(m)) === 2, b = (m) => so(...X((x, m) => (m - 2) * x * x + 3 * x - 1)(m)) === 2
  k('dc06.10', kh(a, (m) => m < 0, { sp: [0] }) && kh(b, (m) => m > -0.25 && m !== 2, { sp: [2, -0.25] }), ['a) $m<0$', 'b) $m>-\\dfrac{1}{4}$ và $m\\ne2$']) }
{ const Ka = kepM(X((x, m) => 3 * x * x + m * x + 12)), Kb = kepM(X((x, m) => (m + 3) * x * x - m * x + m))
  k('dc06.9', la(Ka, [-12, 12]) && la(NG((x) => 3 * x * x + 12 * x + 12), [-2]) && la(NG((x) => 3 * x * x - 12 * x + 12), [2]) && la(Kb, [-4, 0]) && la(NG((x) => 3 * x * x), [0]) && la(NG((x) => -x * x + 4 * x - 4), [2]), ['$m=12$ (nghiệm kép $x=-2$)', '$m=-12$ (nghiệm kép $x=2$)', '$m=0$ (nghiệm kép $x=0$)', '$m=-4$ (nghiệm kép $x=2$)']) }
{ const s = (m) => so(...X((x, m) => m * x * x + (2 * m - 1) * x + m + 2)(m)), t = 1 / 12
  k('dc10.37', kh((m) => s(m) === 2, (m) => m < t && m !== 0, { sp: [0, t] }) && la(kepM(X((x, m) => m * x * x + (2 * m - 1) * x + m + 2)), [t]) && kh((m) => s(m) === 0, (m) => m > t, { sp: [t] }) && kh((m) => s(m) >= 1, (m) => m <= t, { sp: [0, t] }), ['a) $m<\\dfrac{1}{12}$ và $m\\ne0$', 'b) $m=\\dfrac{1}{12}$', 'c) $m>\\dfrac{1}{12}$', 'd) $m\\le\\dfrac{1}{12}$']) }
{ const pt = X((x, m) => m * x * x - 2 * (m + 1) * x + 3), s = (m) => so(...pt(m))
  k('dc22.9', kh((m) => s(m) === 2, (m) => m !== 0, { sp: [0] }) && kepM(pt).length === 0 && kh((m) => s(m) === 0, () => false, { sp: [0] }) && kh((m) => s(m) === 1, (m) => m === 0, { sp: [0] }), ['a) $m\\ne0$', 'b) không có $m$', 'c) không có $m$', 'd) $m=0$']) }
{ const pt = X((x, m) => (m - 2) * x * x - 2 * (m + 1) * x + m), s = (m) => so(...pt(m)), t = -0.25
  k('dc18.4', kh((m) => s(m) === 2, (m) => m > t && m !== 2, { sp: [2, t] }) && la(kepM(pt), [t]) && kh((m) => s(m) === 0, (m) => m < t, { sp: [t] }) && kh((m) => s(m) === 1, (m) => m === 2 || m === t, { sp: [2, t] }) && kh((m) => s(m) >= 1, (m) => m >= t, { sp: [2, t] }), ['a) $m>-\\dfrac{1}{4}$ và $m\\ne2$', 'b) $m=-\\dfrac{1}{4}$', 'c) $m<-\\dfrac{1}{4}$', 'd) $m=2$ hoặc $m=-\\dfrac{1}{4}$', 'e) $m\\ge-\\dfrac{1}{4}$']) }
{ const pt = X((x, m) => m * x * x - 2 * (m - 1) * x + m - 1), s = (m) => so(...pt(m))
  k('dc15.10', la(NG((x) => -2 * x * x - 2 * (-2 - 1) * x - 2 - 1), [(3 - w(3)) / 2, (3 + w(3)) / 2]) && kh((m) => s(m) === 2, (m) => m < 1 && m !== 0, { sp: [0, 1] }) && la(kepM(pt), [1]) && la(NG((x) => x * x), [0]) && kh((m) => s(m) === 1, (m) => m === 0 || m === 1, { sp: [0, 1] }) && kh((m) => s(m) >= 1, (m) => m <= 1, { sp: [0, 1] }), ['a) $x=\\dfrac{3\\pm\\sqrt{3}}{2}$', 'b) $m<1$ và $m\\ne0$', 'c) $m=1$ (nghiệm kép $x=0$)', 'd) $m=0$ hoặc $m=1$', 'e) $m\\le1$']) }
k('dc10.38', kh((m) => so(...X((x, m) => x * x + 4 * m * x - 8 * m - 4)(m)) >= 1, () => true, { sp: [-1] }) && kh((m) => so(...X((x, m) => m * x * x - 4 * (m - 1) * x - 8)(m)) >= 1, () => true, { sp: [0] }), 'CM')
k('dc03.15', kh((m) => so(...X((x, m) => x * x - 2 * (m + 2) * x - m - 7)(m)) === 2, () => true) && kh((m) => so(...X((x, m) => x * x - 4 * m * x - 4 * m - 2)(m)) === 2, () => true), 'CM')
k('dc15.8', kh((m) => so(...X((x, m) => x * x - 2 * m * x + 2 * m - 5)(m)) === 2, () => true) && kh((m) => so(...X((x, m) => x * x - m * x - 1 + m)(m)) >= 1, () => true, { sp: [2] }) && kh((m) => so(...X((x, m) => x * x - 2 * (m + 1) * x + 4 * m)(m)) >= 1, () => true, { sp: [1] }) && kh((m) => so(...X((x, m) => x * x - (m + 3) * x + m + 2)(m)) >= 1, () => true, { sp: [-1] }), 'CM')
{ const pt = X((x, m) => (2 * m - 3) * x * x - 2 * (m - 2) * x - 1), s = (m) => so(...pt(m))
  k('dc22.10', la(NG((x) => (2 * 2 - 3) * x * x - 2 * (2 - 2) * x - 1), [-1, 1]) && kh((m) => s(m) >= 1, () => true, { sp: [1.5, 1] }) && kh((m) => s(m) === 2, (m) => m !== 1.5 && m !== 1, { sp: [1.5, 1] }), ['a) $x=1$ hoặc $x=-1$', 'c) $m\\ne\\dfrac{3}{2}$ và $m\\ne1$']) }
// ================= NHÓM 1.5 =================
{ const f = (x, m) => x * x - (3 * m + 1) * x + m - 5; kc('3960', [3 / 4, 5 / 4, -3 / 2, -5 / 2].map((m) => gan(f(-1, m), 0))) }
{ const r = NG((m) => 4 * m * 4 - 2 - 14 * m * m); kc('dc24.8', [1 / 7, 2 / 7, 6 / 7, 8 / 7].map((v) => gan(r[0] * r[1], v))) }
k('dc10.45', gan(3 * 9 - 6 - 21, 0) && la(NG((x) => 3 * x * x + 2 * x - 21), [-3, 7 / 3]), 'Nghiệm kia $x=\\dfrac{7}{3}$')
{ const r = (1 + w(7)) / 2, a = 2 * (r - 1) ** 2 + 2 * r; k('4278', la(NG((x) => 2 * (x - 1) ** 2 + 2 * x - a), [(1 - w(7)) / 2, r]), '$x=\\dfrac{1-\\sqrt{7}}{2}$') }
{ const m = -(1 + 1), r = NG((x) => x * x + x + m); k('2611', la(r, [-2, 1]) && gan(2024 * 1 + 2025 * -2, -2026), '$A=-2026$') }
{ const r = NG((m) => (m - 2) * 9 + (m * m + 1) * 3 + 3 * m); k('dc10.25', la(r, [-5, 1]) && gan(r[0] + r[1], -4) && r.every((m) => m !== 2), '$-4$') }
{ const r = (1 - w(3)) / 2, b = (1 - r * r) / r, rr = NG((x) => -x * x - b * x + 1); k('3728', gan(1 / rr[0] + 1 / rr[1], -(3 + w(3)) / 2) && rr.some((x) => gan(x, r)), '$-\\dfrac{3+\\sqrt{3}}{2}$') }
{ const r = (5 - w(13)) / 2, m = (r * r + 3) / r, rr = NG((x) => x * x - m * x + 3); k('3735', gan(w(S2(rr[0], rr[1])), w(19)) && rr.every((x) => x > 0), '$\\sqrt{19}$') }
{ const r = (1 - w(5)) / 2, m = r - r * r, rr = NG((x) => x * x - (x - m)); k('3876', gan(1 / rr[0] + 1 / rr[1] - 2026 / (rr[0] + rr[1] - 2), 2025), '$2025$') }
{ const s = (m) => so(...X((x, m) => x * x - 4 * x - m + 2)(m)); k('dc04.32', la(NG((x) => x * x - 4 * x - -2 + 2), [2]) && gan(9 - 12 - -1 + 2, 0) && la(NG((x) => x * x - 4 * x - -1 + 2), [1, 3]) && kh((m) => s(m) === 0, (m) => m < -2, { sp: [-2] }), ['a) $x=2$ (nghiệm kép)', '$m=-1$, nghiệm còn lại $x=1$', 'c) $m<-2$']) }
k('dc09.7', la(NG((x) => x * x - -1 * x - 3), [(-1 - w(13)) / 2, (-1 + w(13)) / 2]) && kh((m) => so(...X((x, m) => x * x - m * x - 3)(m)) === 2, () => true) && gan(1 + 2 - 3, 0) && la(NG((x) => x * x - 2 * x - 3), [-1, 3]), ['a) $x=\\dfrac{-1\\pm\\sqrt{13}}{2}$', 'c) $m=2$, nghiệm còn lại $x=3$'])
{ const s = (m) => so(...X((x, m) => x * x - m * x + 3 - m)(m)); k('dc15.9', la(NG((x) => x * x - 7 * x + 3 - 7), [(7 - w(65)) / 2, (7 + w(65)) / 2]) && gan(9 - 3 * 3 + 3 - 3, 0) && la(NG((x) => x * x - 3 * x + 3 - 3), [0, 3]) && la(kepM(X((x, m) => x * x - m * x + 3 - m)), [-6, 2]) && la(NG((x) => x * x - 2 * x + 1), [1]) && la(NG((x) => x * x + 6 * x + 9), [-3]) && kh((m) => s(m) === 2, (m) => m < -6 || m > 2, { sp: [-6, 2] }), ['a) $x=\\dfrac{7\\pm\\sqrt{65}}{2}$', 'b) $m=3$, nghiệm còn lại $x=0$', 'c) $m=2$ ($x=1$) hoặc $m=-6$ ($x=-3$)', 'd) $m<-6$ hoặc $m>2$']) }
{ const L = LCget('dc24.11'); const P = (i) => (x, m) => [x * x - x + m * (1 - m), x * x + m * (1 - m) * x - 1, x * x + x - m * (1 - m), x * x + x + m * (1 - m)][i]; kc('dc24.11', [0, 1, 2, 3].map((i) => [0.3, 0.6, -1.2, 2.5].every((m) => gan(P(i)(m, m), 0) && gan(P(i)(1 - m, m), 0)))) }
function LCget(ma) { return C.lua_chon[ma] }
kc('dc04.8', [[-1, 2, 3], [-1, -3, 2], [1, -2, 3], [1, -3, 2]].map((c) => { const r = ng(...c); return !!r && gan(r[0] + r[1], 2) && gan(r[0] * r[1], -3) }))
kc('dc04.7', [[-2, -7], [2, -11], [2, 7], [-4, -5]].map(([u, v]) => u + v === -9 && u * v === 14))
k('dc15.18', la(NG((x) => x * x - 5 * x - 14), [-2, 7]) && la(NG((x) => x * x - 5 * x - 24), [-3, 8]), ['a) $7$ và $-2$', 'b) $8$ và $-3$'])
k('dc12.3', la(NG((x) => (x + 3) * (x - 2) - (x * x + x - 6)), []) && la(NG((x) => x * x + x - 6), [-3, 2]) && la(NG((x) => x * x - 2 * w(2) * x - 23), [w(2) - 5, w(2) + 5]), ['a) $x^2+x-6=0$', 'b) $x^2-2\\sqrt{2}x-23=0$'])
{ const T = [[3, 2, [1, 2]], [1, -2, [-1, 2]], [5, 6, [2, 3]], [1, -6, [-2, 3]], [7, 12, [3, 4]], [-1, -12, [-4, 3]]]; k('dc04.23', T.every(([s, p, d]) => la(NG((x) => x * x - s * x + p), d)), ['a) $1$ và $2$', 'b) $2$ và $-1$', 'd) $3$ và $-2$', 'f) $3$ và $-4$']) }
// ================= NHÓM 1.6 =================
kc('3968', [[1, 5, -5], [-1, 5, 5], [1, 5, 5], [1, -5, 8]].map((c) => { const r = ng(...c); return !!r && gan(r[0] + r[1], 5) }))
{ const r = ng(1, -5, 2); kc('dc24.12', [20, 21, 22, 23].map((v) => gan(S2(...r), v))) }
{ const r = ng(1, 5, -1); k('4272', gan(r[0] ** 3 + r[1] ** 3, -140), '$-140$') }
{ const r = ng(1, 4, -6); k('4299', gan(1 / (r[0] + 3) + 1 / (r[1] + 3), -2 / 9), '$A=-\\dfrac{2}{9}$') }
{ const r = ng(1, 4, -3), g = (x1, x2) => { const g0 = x2 * x2 - 0 * x2 - x1 * (0 - x1), g1 = x2 * x2 - x2 - x1 * (1 - x1); return -g0 / (g1 - g0) }; k('3587', gan(g(...r), -5.5) && gan(g(r[1], r[0]), -5.5), '$m=-\\dfrac{11}{2}$') }
{ const r = ng(2, -4, -5), A = (x1, x2) => (x1 + 2 * x2) * (x1 - x2) + 3 * x2 * x2; k('4057', gan(A(r[0], r[1]), 6.5) && gan(A(r[1], r[0]), 6.5), '$A=\\dfrac{13}{2}$') }
{ const r = ng(1, 8, -6), g = (x1, x2) => { const f = (m) => (70 - m * x1 * x1) / x2 - (x1 + m * x2); const f0 = f(0), f1 = f(1); return -f0 / (f1 - f0) }; k('3661', gan(g(...r), 1) && gan(g(r[1], r[0]), 1), '$m=1$') }
{ const r = ng(1, -3, 1), N = [0, 1, 2, 3, 4].filter((m) => (1 - r[0]) ** 2 - m > r[1] * (2 - r[1]) + 1e-9); k('4157', N.join() === '0,1', '$m\\in\\{0;1\\}$') }
{ const r = ng(1, -5, 1); k('dc16.7', r[0] > 0 && gan(ab(r[0] - r[1]) / (w(r[0]) + w(r[1])), w(3)), '$M=\\sqrt{3}$') }
{ const r = ng(1, -5, -1), [a, b] = r; k('dc03.22', gan(a * a + b * b - a - b, 22) && gan(a ** 4 + b ** 4, 727) && gan(1 / a ** 3 + 1 / b ** 3, -140) && gan(ab(a - b), w(29)), ['a) $22$; b) $727$; c) $-140$; d) $\\sqrt{29}$']) }
{ const [a, b] = NG((x) => -3 * x * x - 5 * x - 2), v = [a * a + b * b, a ** 3 + b ** 3, a + 1 / a + 1 / b + b, 1 / (a + 3) + 1 / (b + 3), (a - 3) / a ** 2 + (b - 3) / b ** 2, a / (b + 2) + b / (a + 2)], e = [13 / 9, -35 / 27, -25 / 6, 13 / 14, -49 / 4, -17 / 12]; k('dc22.11', v.every((x, i) => gan(x, e[i])), ['a) $\\dfrac{13}{9}$', 'b) $-\\dfrac{35}{27}$', 'c) $-\\dfrac{25}{6}$', 'd) $\\dfrac{13}{14}$', 'e) $-\\dfrac{49}{4}$', 'f) $-\\dfrac{17}{12}$']) }
{ const [a, b] = NG((x) => x * x - 2 * x - 1), v = [5 * a * b * b + 5 * b * a * a, a * a + b * b, 2 * b * a ** 3 + 2 * a * b ** 3, a / b + b / a, 3 / a + 3 / b, (a + 1) / b + (b + 1) / a, a / (b + 2) + b / (a + 2), (a - 1) / b + (b - 1) / a, (a * a + 2) / b + (b * b + 2) / a], e = [-10, 6, -12, -6, -6, -8, 10 / 7, -4, -18]; k('dc04.22', v.every((x, i) => gan(x, e[i])), ['a) $-10$; b) $6$; c) $-12$; d) $-6$; e) $-6$; f) $-8$; g) $\\dfrac{10}{7}$; h) $-4$; i) $-18$']) }
{ const r = ng(2, -w(2), -3), A = (x1, x2) => x1 / x2 - 3 / (2 * x1 * x1); kc('3676', [-7 / 3, 8 / 3, -12 / 5, -2].map((v) => gan(A(...r), v))) }
{ const r = ng(1, -3, -1), H = (x1, x2) => x1 ** 3 + 10 * x2 + 1992; k('3869', gan(H(...r), 2025) && gan(H(r[1], r[0]), 2025), '$H=2025$') }
{ const r = ng(1, -6, 4), A = (x1, x2) => x1 * x1 + 3 * x2 + 12 / x1; k('4088', gan(A(...r), 32) && gan(A(r[1], r[0]), 32), '$A=32$') }
{ const r = ng(1, -3, 1), P = (x1, x2) => w(x1 * x2) / (3 * x1 - x1 * x1); k('3892', gan(P(...r), 1) && gan(P(r[1], r[0]), 1), '$P=1$') }
{ const r = ng(1, -3, -5), A = (x1, x2) => x1 * x1 + 3 * x2; k('3498', 25 + 0 * 1 > 0 && 9 + 20 > 0 && gan(A(...r), 14) && gan(A(r[1], r[0]), 14), ['a) CM', '$A=14$']) }
{ const r = ng(2, -3, -4), A = (x1, x2) => 2 * (x1 - x2) ** 2 - 4 * x1 * (x1 - 1.5); k('4136', gan(A(...r), 12.5) && gan(A(r[1], r[0]), 12.5), '$A=\\dfrac{25}{2}$') }
{ const r = ng(1, -3, 1), Q = (x1, x2) => (3 * x2 - 1) / x1 + 3 * x1 / x2 - x1; k('3668', gan(Q(...r), 18) && gan(Q(r[1], r[0]), 18), '$Q=18$') }
{ const r = ng(1, -3, -2025), P = (x1, x2) => w(x1 + 2026) - ab(x2 + 2027); k('3898', gan(P(...r), -2029), '$P=-2029$') }
{ const r = ng(1, -4, 2), M = (x1, x2) => w(x1 * x1 + 16 * x2 + 4 * x1 * x2 - 8) - 2 * x1 - 3 * x2; k('3634', gan(M(...r), -4) && gan(M(r[1], r[0]), -4), '$m=-4$') }
{ const r = ng(1, -4, 2), K = (x1, x2) => { const a = x1 * (x1 - 3) + x2 * x2 + 3 * x1 - 15; return a }; k('3581', gan(K(...r), -3) && gan(K(r[1], r[0]), -3) && gan(5 - 14, -9), '$m<-3$') }
{ const [a, b] = NG((x) => 2 * x * x - 7 * x + 4), f = (y) => 8 * y * y - 38 * y - 127; k('dc06.11', gan(a ** 3 + b ** 3, 175 / 8) && gan(w(a) + w(b), w(3.5 + 2 * w(2))) && gan(f(a * a - b), 0) && gan(f(b * b - a), 0), ['$A=\\dfrac{175}{8}$', '$B=\\sqrt{\\dfrac{7}{2}+2\\sqrt{2}}$', '$8x^2-38x-127=0$']) }
// ================= NHÓM 1.7 =================
{ const s = tim((b) => [2, b, -10], (x1, x2) => ab(x1 - x2) - 4.5, { xep: 1 }); kc('3679', [s.length === 3, s.length === 2 && la(s, [-1, 1]), s.length === 1, s.length === 0]) }
k('3485', la(tim((m) => [1, 3, m], (a, b) => S2(a, b) - 2025, { lo: -1100, hi: -900, st: 0.01, xep: 1 }), [-1008]), '$m=-1008$')
k('4183', la(tim(X((x, m) => x * x + (1 - m) * x - m), (a, b) => S2(a, b) - 5, { pb: 1, xep: 1 }), [-2, 2]), '$m=2$ hoặc $m=-2$')
k('3912', la(tim(X((x, m) => x * x - 2 * m * x + 4 * m - 4), (a, b) => S2(a, b) - 8, { xep: 1 }), [0, 2]), '$m=0$ hoặc $m=2$')
k('2622', la(NG((x) => x * x - 2 * x + 0 - 1), [1 - w(2), 1 + w(2)]) && la(tim(X((x, m) => x * x - 2 * x + m - 1), (a, b) => 3 / (a * b) - a - b - 2, { pb: 1, xep: 1 }), [1.75]), ['a) $x=1\\pm\\sqrt{2}$', 'b) $m=\\dfrac{7}{4}$'])
k('2536', la(tim(X((x, m) => x * x - 6 * x + m - 1), (a, b) => a * b + 1 - 1 / a - 1 / b, { pb: 1, xep: 1 }), [-2, 3]), '$m=3$ hoặc $m=-2$')
k('4042', la(tim(X((x, m) => x * x - 4 * x + 2 * m + 1), (a, b, m) => a * a + (a + b) * b - (4 * m * m + 3), { pb: 1 }), [-2]), '$m=-2$')
k('3473', la(NG((x) => x * x - 2 * (3 - 2) * x + 9 - 15), [1 - w(7), 1 + w(7)]) && la(tim(X((x, m) => x * x - 2 * (m - 2) * x + m * m - 5 * m), (a, b) => S2(a, b) - a * b - 46, { pb: 1, xep: 1 }), [6]), ['a) $x=1\\pm\\sqrt{7}$', 'b) $m=6$'])
{ const s = tim(X((x, m) => x * x - (2 * m - 1) * x - m), (a, b) => 1 / a + 1 / b - a * b, { xep: 1 }), r = ng(1, -(2 * s[0] - 1), -s[0]); k('3594', la(s, [1]) && gan(r[0] / r[1] + r[1] / r[0], -3), '$A=-3$') }
{ const s = tim(X((x, m) => x * x - (m + 1) * x + m), (a, b) => w(a) + w(b) - 4, { xep: 1 }), r = ng(1, -(s[0] + 1), s[0]); k('3803', la(s, [9]) && gan(r[0] ** 3 + r[1] ** 3, 730), '$730$') }
k('4265', kh((m) => so(...X((x, m) => x * x - (2 * m - 1) * x + m * m - 2)(m)) === 0, (m) => m > 2.25, { sp: [2.25] }) && la(tim(X((x, m) => x * x - (2 * m - 1) * x + m * m - 2), (a, b) => a * b - 2 * (a + b), { xep: 1 }), [0]), ['a) $m>\\dfrac{9}{4}$', 'b) $m=0$'])
k('3760', la(NG((x) => x * x - 2 * w(3) * x - 5), [w(3) - 2 * w(2), w(3) + 2 * w(2)]) && la(tim(X((x, m) => x * x - 2 * m * x - 5), (a, b, m) => 1 / (a - 1) + 1 / (b - 1) - (m - 1) / 2, { xep: 1 }), [-4, 1]), ['a) $x=\\sqrt{3}\\pm2\\sqrt{2}$', 'b) $m=1$ hoặc $m=-4$'])
k('dc16.11', la(tim(X((x, m) => x * x + 2 * x + m), (a, b) => 3 * a + 2 * b - 1, { lo: -100 }), [-35]), '$m=-35$')
k('2460', la(NG((x) => x * x - 3 * x + 1), [(3 - w(5)) / 2, (3 + w(5)) / 2]) && la(tim(X((x, m) => x * x - 3 * x + m), (a, b) => a - 2 * b - 6, { pb: 1, lo: -100 }), [-4]), ['a) $x=\\dfrac{3\\pm\\sqrt{5}}{2}$', 'b) $m=-4$'])
k('3940', la(tim(X((x, m) => x * x - (2 * m - 1) * x + m * m - 1), (a, b) => a - 3 * b - 1, { pb: 1 }), [-5, 1]), '$m=1$ hoặc $m=-5$')
k('dc03.24', la(NG((x) => x * x + 5 * x - 3), [(-5 - w(37)) / 2, (-5 + w(37)) / 2]) && la(tim(X((x, m) => x * x + 5 * x + m), (a, b) => 9 * a + 2 * b - 18, { pb: 1, lo: -100 }), [-36]), ['a) $x=\\dfrac{-5\\pm\\sqrt{37}}{2}$', 'b) $m=-36$'])
k('dc06.17', la(tim(X((x, m) => x * x - 4 * x - m * m + 3), (a, b) => b + 5 * a), [-2 * w(2), 2 * w(2)]), '$m=\\pm2\\sqrt{2}$')
{ const s = tim(X((x, m) => x * x + m * x - 3), (a, b) => ab(a) - ab(b) - 5, { xep: 1 }), r = ng(1, s[0], -3); k('4050', la(s, [5]) && gan(S2(...r), 31), '$A=31$') }
{ const s = tim(X((x, m) => x * x - 2 * x + m), (a, b) => 2 * a + 3 * b - 1, { lo: -100 }), r = ng(1, -2, s[0]), A = (x1, x2) => x1 * (x1 * x1 + x2) + x2 * (x2 * x2 - x1); k('dc13.16', la(s, [-15]) && gan(A(...r), 98) && gan(A(r[1], r[0]), 98), '$A=98$') }
k('dc06.18', la(tim(X((x, m) => x * x - 2 * (m + 1) * x + m * m + 2), (a, b, m) => a * a + 2 * (m + 1) * b - 12 * m - 2, { pb: 1 }), [4 / 3]), '$m=\\dfrac{4}{3}$')
{ const s = tim((m) => co((x) => x * x - 2 * x - m * m - 3), (a, b) => a * a + 2 * ab(b) - 15, { xep: 1 }); k('4171', la(s, [-2 * w(2), 2 * w(2)]) && gan(w(s[1] * s[1] - 4), 2), '$P=2$') }
k('4035', la(tim(X((x, m) => x * x - (2 * m - 1) * x + m * m - m), (a, b) => w(a) - w(2 * b), { pb: 1 }), [2]), '$m=2$')
k('2472', la(NG((m) => 9 + 3 * (m + 2) + 2 * m), [-3]) && la(NG((x) => x * x + (-3 + 2) * x - 6), [-2, 3]) && la(tim(X((x, m) => x * x + (m + 2) * x + 2 * m), (a, b) => 2 * a + 3 * b - 1), [-3.5, -5 / 3]), ['a) $x=-2$', 'b) $m=-\\dfrac{5}{3}$ hoặc $m=-\\dfrac{7}{2}$'])
k('3747', la(NG((x) => x * x + 2 * (0 - 1) * x + 4 * 0 - 8), [-2, 4]) && la(tim(X((x, m) => x * x + 2 * (m - 1) * x + 4 * m - 8), (a, b) => a + 2 * b - 2), [-1, 1]), ['a) $x=4$ hoặc $x=-2$', 'b) $m=1$ hoặc $m=-1$'])
k('dc07.7', la(NG((x) => x * x - 2 * (-2 - 1) * x - 2 * -2 + 1), [-5, -1]) && la(tim(X((x, m) => x * x - 2 * (m - 1) * x - 2 * m + 1), (a, b) => a + 2 * b - 5), [2, 4]), ['a) $x=-1$ hoặc $x=-5$', 'b) $m=2$ hoặc $m=4$'])
k('dc14.9', kh((m) => so(...X((x, m) => x * x - 2 * (m - 3) * x + 2 * m - 7)(m)) >= 1, () => true, { sp: [4] }) && la(tim(X((x, m) => x * x - 2 * (m - 3) * x + 2 * m - 7), (a, b) => b - 2 * a - 1), [3.5, 5]), ['a) CM', 'b) $m=5$ hoặc $m=\\dfrac{7}{2}$'])
{ const E = [[(x) => 3 * x * x - 7 * x + 4, [1, 4 / 3]], [(x) => -2 * x * x + 9 * x + 11, [-1, 5.5]], [(x) => x * x + 3 * x + 112, []], [(x) => 3 * x * x - w(5) * x - 2, [(w(5) - w(29)) / 6, (w(5) + w(29)) / 6]], [(x) => w(3) * x * x - (2 + w(3)) * x + 2, [1, 2 * w(3) / 3]], [(x) => x * x - w(7) * (x - 1), []]]
  const ok = E.every(([f, d]) => la(NG(f), d)) && [-3, 0.5, 2, 7].every((m) => la(NG((x) => x * x + (m - 4) * x + m - 5), [-1, 5 - m].sort((a, b) => a - b)) && la(NG((x) => 3 * x * x + (2 * m - 1) * x - 2 * (m + 1)), [1, -2 * (m + 1) / 3].sort((a, b) => a - b)))
  k('dc14.5', ok, ['c) vô nghiệm', 'd) $x=\\dfrac{\\sqrt{5}\\pm\\sqrt{29}}{6}$', 'e) $x=1$, $x=\\dfrac{2\\sqrt{3}}{3}$', 'f) vô nghiệm', 'g) $x=-1$, $x=5-m$', 'h) $x=1$, $x=-\\dfrac{2(m+1)}{3}$']) }
kc('dc04.5', [[1, 3, 6], [2, 3, 6], [1, 5, 6], [-1, 0, 4]].map((c) => { const r = ng(...c); return !!r && r[1] < 0 }))
{ const r = ng(1, -5, 3); sd('dc24.20', [r[0] * r[1] < 0, gan(r[0] + r[1], 5), gan(S2(...r), 19), r.every((x) => gan(3 / x ** 2 - 5 / x + 1, 0))]) }
{ const R = (m) => ng(1, -8, m), good = (m) => { const r = R(m); return !!r && r[1] - r[0] > 1e-9 && r[0] > 0 }, M = [2, 3].map((x) => 8 * x - x * x).sort((a, b) => a - b), s = tim(X((x, m) => x * x - 8 * x + m), (a, b) => a - 7 * b * b, { lo: -100 })
  sd('dc24.21', [R(17) !== null, kh(good, (m) => m > 0 && m < 16), M.join() === '12,15' && [12, 15].every((m) => R(m).some((x) => x === 2 || x === 3)), s.length === 1]) }
k('dc04.35', kh((m) => { const r = ng(1, 2, m); return r && r[0] < 0 && r[1] > 0 }, (m) => m < 0, { sp: [0] }) && la(tim(X((x, m) => x * x + 2 * x + m), (a, b) => a + 2 * b - 1, { lo: -100 }), [-15]), ['a) $m<0$', 'b) $m=-15$'])
k('dc06.13', kh((m) => { const r = ng(1, -2, m); return r && r[1] - r[0] > 1e-9 && r[0] > 0 }, (m) => m > 0 && m < 1, { sp: [0, 1] }) && la(tim(X((x, m) => x * x - 2 * x + m), (a, b) => a / b + b / a + 10 / 3, { pb: 1, xep: 1 }), [-3]), ['a) $0<m<1$', 'b) $m=-3$'])
k('dc15.14', la(NG((m) => 4 - 4 * (m + 1) + m - 4), [-4 / 3]) && la(NG((x) => x * x - 2 * (-4 / 3 + 1) * x + -4 / 3 - 4), [-8 / 3, 2]) && kh((m) => { const r = ng(1, -2 * (m + 1), m - 4); return r && r[0] < 0 && r[1] > 0 }, (m) => m < 4, { sp: [4] }) && la(tim(X((x, m) => x * x - 2 * (m + 1) * x + m - 4), (a, b, m) => a * (b - 5) + b * (a - 5) - (3 * m * m - 10 * m - 19), { pb: 1, xep: 1 }), [-1 / 3, 1]), ['a) $m=-\\dfrac{4}{3}$, nghiệm còn lại $x=-\\dfrac{8}{3}$', 'b) $m<4$', 'c) $m=1$ hoặc $m=-\\dfrac{1}{3}$'])
{ const d2 = (r) => !!r && r[1] - r[0] > 1e-9
  k('dc04.34', kh((m) => { const r = ng(1, -2 * (m - 1), m + 1); return d2(r) && r[0] < 0 && r[1] > 0 }, (m) => m < -1, { sp: [-1] }) && kh((m) => so(1, -8, 2 * m + 6) === 2, (m) => m < 5, { sp: [5] }) && kh((m) => { const r = ng(1, -2 * (m - 3), 8 - 4 * m); return d2(r) && r[1] < 0 }, (m) => m < 2 && m !== 1, { sp: [1, 2] }) && kh((m) => { const r = ng(1, -6, 2 * m + 1); return d2(r) && r[0] > 0 }, (m) => m > -0.5 && m < 4, { sp: [-0.5, 4] }) && kh((m) => { const r = ng(1, -2 * (m - 1), -3 - m); return !!r && new Set(r.filter((x) => x > 1e-9).map((x) => Math.round(x * 1e9))).size === 1 }, (m) => m > -3, { sp: [-3] }), ['a) $m<-1$', 'b) $m<5$', 'c) $m<2$ và $m\\ne1$', 'd) $-\\dfrac{1}{2}<m<4$', 'e) $m>-3$']) }
{ const L = []; for (let m = -100; m <= 100; m += 0.125) { const r = ng(1, -2, -m - 1); if (r && r[1] - r[0] > 1e-9 && r.every((x) => ab(x - Math.round(x)) < 1e-9 && x >= -1e-9)) L.push(m) } k('3575', L.join() === '-1', '$m=-1$') }
{ const L = []; for (let m = -100; m <= 100; m += 0.125) { const r = ng(1, -(m - 2), -3); if (r && r[1] - r[0] > 1e-9 && r.every((x) => ab(x - Math.round(x)) < 1e-9)) L.push(m) } k('dc11.31', L.join() === '0,4', '$m=0$ hoặc $m=4$') }
k('dc14.11', kh((m) => so(...X((x, m) => x * x - (2 * m - 1) * x - 3)(m)) === 2, () => true) && la(tim(X((x, m) => x * x - (2 * m - 1) * x - 3), (a, b) => ab(a) - ab(b) - 5, { xep: 1 }), [-2]), ['CM', '$m=-2$'])
k('dc06.16', kh((m) => so(...X((x, m) => x * x - 2 * (m + 1) * x + 2 * m)(m)) === 2, () => true) && la(tim(X((x, m) => x * x - 2 * (m + 1) * x + 2 * m), (a, b) => (a > 0 && b > 0 ? a * a + b * b - 12 : NaN), { pb: 1, xep: 1 }), [1]), ['a) CM', 'b) $m=1$'])
k('dc14.10', kh((m) => so(...X((x, m) => x * x + (m + 1) * x - m / 2 - 3 / 4)(m)) === 2, (m) => m !== -2, { sp: [-2] }) && la(tim(X((x, m) => x * x + (m + 1) * x - m / 2 - 3 / 4), (a, b) => (a < 0 && b > 0 ? b - 4 * ab(a) : NaN), { xep: 1 }), [-11 / 8]), ['a) $m\\ne-2$', 'b) $m=-\\dfrac{11}{8}$'])
{ const L = []; for (let m = -100; m <= 100; m += 0.125) { const r = ng(1, m + 2, -m - 4); if (r && r[1] - r[0] > 1e-9 && r.every((x) => ab(x - Math.round(x)) < 1e-9)) L.push(m) }
  k('dc07.10', kh((m) => so(...X((x, m) => x * x + (m + 2) * x - m - 4)(m)) === 2, () => true) && kh((m) => { const r = ng(1, m + 2, -m - 4); return !!r && r[0] < 0 && r[1] >= 0 }, (m) => m > -4, { sp: [-4] }) && L.join() === '-4', ['a) CM', 'b) $m>-4$', 'c) $m=-4$']) }
{ const pt = X((x, m) => x * x - m * x - 8), M = (x1, x2) => (2 * x1 * x1 + 5 * x1 - 16) / (3 * x1) - (2 * x2 * x2 + 5 * x2 - 16) / (3 * x2); k('4210', kh((m) => so(...pt(m)) === 2, () => true) && [-3, 0.5, 1, 5].every((m) => { const r = ng(...pt(m)); return gan(M(...r) + 1, 1) && gan(M(r[1], r[0]) + 1, 1) }), ['CM', '$M=0$']) }
{ const pt = X((x, m) => x * x + m * x + m + 3)
  const f = [-10, -7, -5, -2, 6, 8, 12].every((m) => { const r = ng(...pt(m)); return r && gan(r[0] * r[1] + r[0] + r[1], 3) })
  k('dc22.12', la(NG((x) => x * x - 2 * x + 1), [1]) && la(tim(pt, (a, b) => S2(a, b) - 9, { xep: 1, lo: -100 }), [-3]) && la(tim(pt, (a, b) => 2 * a + 3 * b - 5, { lo: -100 }), [-7 / 3, -2]) && gan(9 - 3 * 6 + 6 + 3, 0) && la(NG((x) => x * x + 6 * x + 9), [-3]) && kh((m) => { const r = ng(1, m, m + 3); return !!r && r[0] < 0 && r[1] > 0 }, (m) => m < -3, { sp: [-3] }) && f, ['a) $x=1$ (nghiệm kép)', 'b) $m=-3$', 'c) $m=-2$ hoặc $m=-\\dfrac{7}{3}$', 'd) $m=6$, nghiệm còn lại $x=-3$', 'e) $m<-3$', 'f) $x_1x_2+x_1+x_2=3$']) }
{ const pt = X((x, m) => x * x - (2 * m + 1) * x + 2 * m - 4), r5 = (m) => ng(...pt(m))
  k('dc07.9', kh((m) => so(...pt(m)) === 2, () => true) && [-3, 0, 1, 4].every((m) => { const r = r5(m); return gan(r[0] + r[1] - r[0] * r[1], 5) }) && kh((m) => r5(m)[0] > 0, (m) => m > 2, { sp: [2] }) && kh((m) => { const r = r5(m); return r[0] < 0 && r[1] > 0 && -r[0] > r[1] }, (m) => m < -0.5, { sp: [-0.5] }) && tim(pt, (a, b) => a - 3 * b).length === 0 && la(tim(pt, (a, b) => ab(a - b) - 4, { xep: 1 }), [0.5]) && la(tim(pt, (a, b) => ab(a) + ab(b) - 5, { xep: 1 }), [-1, 2]), ['a) CM', 'b) $x_1+x_2-x_1x_2=5$', 'c) $m>2$', 'd) $m<-\\dfrac{1}{2}$', 'e) không có $m$', 'f) $m=\\dfrac{1}{2}$', 'g) $m=2$ hoặc $m=-1$']) }
{ const m = ex(X((x, m) => x * x - 2 * m * x + 2 * m - 3), S2); k('dc16.10', kh((m) => so(...X((x, m) => x * x - 2 * m * x + 2 * m - 3)(m)) === 2, () => true) && gan(m[0], 5, 1e-6) && gan(m[1], 0.5, 1e-3), '$A_{\\min}=5$ khi $m=\\dfrac{1}{2}$') }
{ const pt = X((x, m) => x * x - m * x + m - 1), m = ex(pt, S2); k('dc06.12', kh((m) => so(...pt(m)) >= 1, () => true, { sp: [2] }) && gan(m[0], 1, 1e-6) && gan(m[1], 1, 1e-3), ['a) CM', '$A_{\\min}=1$ khi $m=1$']) }
{ const pt = X((x, m) => x * x - 2 * (m - 1) * x + m * m - 4), m = ex(pt, (a, b, m) => a * a + b * b + a * b + m * m, -50, 2.4999); k('dc15.16', kh((m) => so(...pt(m)) === 2, (m) => m < 2.5, { sp: [2.5] }) && gan(m[0], 4, 1e-6) && gan(m[1], 1, 1e-3), ['a) $m<\\dfrac{5}{2}$', '$P_{\\min}=4$ khi $m=1$']) }
{ const pt = X((x, m) => x * x - 2 * (m - 3) * x - 2 * (m - 1)), m = ex(pt, S2); k('dc11.53', kh((m) => so(...pt(m)) === 2, () => true) && gan(m[0], 7, 1e-6) && gan(m[1], 2.5, 1e-3), ['a) CM', '$T_{\\min}=7$ khi $m=\\dfrac{5}{2}$']) }
{ const pt = X((x, m) => x * x - (m - 1) * x - m * m + m - 2), m = ex(pt, S2); k('dc06.15', kh((m) => { const r = ng(...pt(m)); return !!r && r[0] < 0 && r[1] > 0 }, () => true) && gan(m[0], 11 / 3, 1e-6) && gan(m[1], 2 / 3, 1e-3), ['a) CM', 'b) $m=\\dfrac{2}{3}$ (giá trị nhỏ nhất $\\dfrac{11}{3}$)']) }
{ const pt = X((x, m) => x * x + 2 * (m - 1) * x - 2 * m + 5), s = (m) => so(...pt(m)), f = (a, b) => 12 - 10 * a * b - S2(a, b), M = ex(pt, f, -50, 50, 1e-3, -1)
  k('dc06.14', kh((m) => s(m) === 0, (m) => ab(m) < 2, { sp: [2, -2] }) && s(2) === 1 && s(-2) === 1 && la(NG((x) => x * x + 2 * (3 - 1) * x - 6 + 5), [-2 - w(5), -2 + w(5)]) && kh((m) => { const r = ng(...pt(m)); return !!r && r[1] - r[0] > 1e-9 && ab(r[0] / r[1] + r[1] / r[0] - 2) < 1e-9 }, () => false) && [2, -2].every((m) => { const r = ng(...pt(m)); return gan(r[0] / r[1] + r[1] / r[0], 2) && gan(r[0], 1 - m) }) && ab(M[1]) >= 2 && gan(M[0], 4, 1e-5) && gan(M[1], 3, 1e-3), ['a) $|m|<2$: vô nghiệm', '$|m|>2$: $x=1-m\\pm\\sqrt{m^2-4}$', 'b) $m=2$ hoặc $m=-2$', 'c) $m=3$ (giá trị lớn nhất $4$)']) }
{ const pt = X((x, m) => x * x - 2 * (m + 1) * x + 4 * m), r = (m) => ng(...pt(m)), A = ex(pt, (a, b) => 2 * a * a + 2 * b * b - a * b)
  k('dc22.13', la(kepM(pt), [1]) && la(NG((x) => x * x - 4 * x + 4), [2]) && gan(16 - 8 * 3 + 4 * 2, 0) && la(NG((x) => x * x - 6 * x + 8), [2, 4]) && kh((m) => r(m)[0] * r(m)[1] > 0, (m) => m > 0, { sp: [0, 1] }) && kh((m) => r(m)[0] * r(m)[1] < 0, (m) => m < 0, { sp: [0] }) && kh((m) => r(m)[0] > 0, (m) => m > 0, { sp: [0] }) && kh((m) => r(m)[1] < 0, () => false) && la(tim(pt, (a, b) => a - 2 * b), [0.5, 2]) && la(tim(pt, (a, b) => 2 * a - b + 2), [0, 3]) && gan(A[0], 7.5, 1e-6) && gan(A[1], 0.25, 1e-3), ['a) $m=1$, $x=2$', 'b) $m=2$, nghiệm còn lại $x=2$', 'cùng dấu: $m>0$, trái dấu: $m<0$', 'cùng âm: không có $m$', 'e) $m=2$ hoặc $m=\\dfrac{1}{2}$', 'f) $m=3$ hoặc $m=0$', 'g) $m=\\dfrac{1}{4}$ (giá trị nhỏ nhất $\\dfrac{15}{2}$)']) }
// ================= NHÓM 1.8 =================
{ const P = NG((x) => -x * x / 2 - 2 * x).map((x) => [x, 2 * x]); kc('dc24.3', [P.length === 1 && gan(P[0][0], 0), P.length === 1 && gan(P[0][0], -4), P.some((p) => gan(p[0], 0) && gan(p[1], -4)), la(P.map((p) => p[0]), [-4, 0]) && P.every((p) => gan(p[1], 2 * p[0]) && gan(p[1], -(p[0] ** 2) / 2))]) }
{ const r = NG((x) => 2 * x * x - (7 * x - 5)); k('3523', la(r, [1, 2.5]) && gan(2 * r[0] ** 2, 2) && gan(2 * r[1] ** 2, 12.5), ['b) $(1;2)$ và $\\left(\\dfrac{5}{2};\\dfrac{25}{2}\\right)$']) }
{ const r = NG((x) => x * x - (5 * x - 6)); k('4176', la(r, [2, 3]) && gan(r[0] ** 2, 4) && gan(r[1] ** 2, 9), ['b) $(2;4)$ và $(3;9)$']) }
{ const m = 18 / 9 + 3, r = NG((x) => (m - 3) * x * x - (-7 * x + 4)); k('2457', m === 5 && la(r, [-4, 0.5]) && gan(2 * 16, 32) && gan(2 * 0.25, 0.5), ['a) $m=5$', '$\\left(\\dfrac{1}{2};\\dfrac{1}{2}\\right)$ và $(-4;32)$']) }
{ const m = 1 - 3, r = NG((x) => (1 - m) * x * x - (2 * x + 1)); k('4236', m === -2 && la(r, [-1 / 3, 1]) && gan(3 * r[0] ** 2, 1 / 3) && gan(3 * r[1] ** 2, 3), ['a) $m=-2$', '$(1;3)$ và $\\left(-\\dfrac{1}{3};\\dfrac{1}{3}\\right)$']) }
{ const r = NG((x) => x * x / 4 - (x / 2 + 2)), b = 1 - 0.5 * 2; k('dc10.33', la(r, [-2, 4]) && gan(r[0] ** 2 / 4, 1) && gan(r[1] ** 2 / 4, 4) && b === 0, ['b) $(4;4)$ và $(-2;1)$', 'c) $y=\\dfrac{1}{2}x$']) }
{ const f = (x) => 2 * x * x, r = NG((x) => f(x) - (-x + 6)); k('dc14.1', gan(f(-2), 8) && gan(f(-1), 2) && !gan(f(2), 6) && !gan(f(-5), -50) && la(NG((x) => f(x) - 2), [-1, 1]) && la(r, [-2, 1.5]) && gan(f(-2), 8) && gan(f(1.5), 4.5), ['a) $a=2$', 'c) $B$ thuộc đồ thị, $C$ và $D$ không thuộc', 'd) $(1;2)$ và $(-1;2)$', 'e) $\\left(\\dfrac{3}{2};\\dfrac{9}{2}\\right)$ và $(-2;8)$']) }
k('dc03.18', gan(2 * 2 * 1 + 2 * 2 - 3, 5) && la(kepM(X((x, m) => x * x - (2 * m * x + 2 * m - 3))), [-3, 1]), ['a) $m=2$', 'b) $m=1$ hoặc $m=-3$'])
{ const pt = X((x, m) => x * x - (-m * x + 2)), Q = (a, b) => a * (b - a - 2) + b * (a - b - 2), M = ex(pt, Q, -50, 50, 1e-3, -1); k('dc16.2', kh((m) => so(...pt(m)) === 2, () => true) && gan(M[0], -7, 1e-6) && gan(M[1], 1, 1e-3), ['a) CM', '$Q_{\\max}=-7$ khi $m=1$']) }
k('dc03.20', la(tim(X((x, m) => 2 * x * x - (2 * x + m)), (a, b) => (a - 3) * (b - 3) - 5, { pb: 1, xep: 1 }), [2]), '$m=2$')
k('dc12.10', la(tim(X((x, m) => x * x - (x + m - 1)), (a, b) => 4 * (1 / a + 1 / b) - a * b + 3, { pb: 1, xep: 1 }), [2]), '$m=2$')
k('dc03.19', la(NG((m) => -9 - (3 * m + 1 - m * m)), [-2, 5]) && la(tim(X((x, m) => x * x - (3 * m * x + 1 - m * m)), (a, b) => a + b - 2 * a * b, { pb: 1, xep: 1 }), [-0.5, 2]), ['a) $m=5$ hoặc $m=-2$', 'b) $m=2$ hoặc $m=-\\dfrac{1}{2}$'])
k('dc04.39', la(NG((x) => x * x - (-x + 1 + 1)), [-2, 1]) && gan(4, (-2) ** 2) && la(tim(X((x, m) => x * x - (m * x + 1 - m)), (a, b) => w(a) + w(b) - 3, { pb: 1, xep: 1 }), [5]), ['a) $(1;1)$ và $(-2;4)$', 'b) $m=5$'])
k('dc04.38', kh((m) => so(...X((x, m) => x * x - ((m + 2) * x - m))(m)) === 2, () => true) && la(tim(X((x, m) => x * x - ((m + 2) * x - m)), (a, b) => 1 / a + 1 / b - 1 / (a + b - 2), { pb: 1, xep: 1 }), [-1]), ['a) CM', 'b) $m=-1$'])
k('dc04.37', kh((m) => so(...X((x, m) => x * x - (m * x - m + 2))(m)) === 2, () => true) && la(tim(X((x, m) => x * x - (m * x - m + 2)), (a, b) => (a > 0 && b > 0 ? a ** 3 + b ** 3 - 18 : NaN), { pb: 1, xep: 1 }), [3]), ['a) CM', 'b) $m=3$'])
{ const r = NG((x) => -2 * x * x - (-3 * x - 5)), y = (x) => -2 * x * x; k('dc15.34', la(r, [-1, 2.5]) && gan(y(2.5), -12.5) && gan(shoe([0, 0], [r[0], y(r[0])], [r[1], y(r[1])]), 35 / 4), ['b) $A(-1;-2)$', '$B\\left(\\dfrac{5}{2};-\\dfrac{25}{2}\\right)$', '$S_{OAB}=\\dfrac{35}{4}$']) }
{ const f = (x) => -x * x / 2, r = NG((x) => f(x) - (x / 2 - 3)), A = [r[1], f(r[1])], B = [r[0], f(r[0])]; k('dc15.3', gan(f(-2), -2) && la(NG((x) => f(x) + 2), [-2, 2]) && la(r, [-3, 2]) && gan(B[1], -4.5) && gan(A[1], -2) && gan(shoe(A, [A[0], 0], [B[0], 0], B), 65 / 4), ['b) $M(-2;-2)$', 'c) $(2;-2)$ và $(-2;-2)$', 'd) $(2;-2)$ và $\\left(-3;-\\dfrac{9}{2}\\right)$', '$S_{AHEB}=\\dfrac{65}{4}$']) }
{ const m = 1 - 3, r = NG((x) => (m + 3) * x * x - (2 * x + 3)), A = [r[0], r[0] ** 2], B = [r[1], r[1] ** 2]; k('dc12.8', m === -2 && la(r, [-1, 3]) && la(NG((x) => x * x - 16), [-4, 4]) && gan(shoe([0, 0], A, B), 6), ['a) $m=-2$', '$(4;16)$ và $(-4;16)$', '$S_{AOB}=6$']) }
// ================= TỔNG HỢP =================
{ let ok = true; for (let m = 4.5; m <= 40; m += 0.5) { const r = ng(1, -m, 4); if (!r || r[1] - r[0] < 1e-9) ok = false; else for (const [x1, x2] of [[r[0], r[1]], [r[1], r[0]]]) { const l = x1 ** 5 * x2 + 4 * (m * x2 - 4) ** 2, rr = 4 * m ** 4 - 64 * m * m + 128; if (!gan(l, rr, 1e-9)) ok = false } } k('3928', ok, 'CM') }
{ const P = new Set(); for (let t = -40; t <= 40; t += 0.0625) { if (ab(t) < 1e-9) continue; const orig = [t, -6, 8]; if (so(...orig) !== 0) continue; for (const i of [0, 1, 2]) { const c = [...orig]; c[i] = -c[i]; const r = ng(...c); if (r && gan(r[0], -1) && gan(r[1], 4)) P.add(Math.round((12 * orig[1] + 4 * orig[2]) / orig[0] * 1e6) / 1e6) } } k('3965', [...P].join() === '-20', '$P=-20$') }
{ const s = tim(X((x, a) => x * x - (2 * a + 3) * x + 3), (x1, x2) => w(x1 + x2) - x1 * x2, { xep: 1 }), r = ng(1, -(2 * s[0] + 3), 3), A = (x1, x2) => x1 * x1 * x2 / (9 - x1) + x1 * x2 * x2 / (9 - x2); k('dc13.15', la(s, [3]) && gan(A(...r), 75) && gan(A(r[1], r[0]), 75), '$A=75$') }
{ const L = []; for (let a = 0; a <= 40; a++) for (let b = 0; b < a; b++) { const r = ng(3, 3 * (a + b), 4 * a * b); if (r && r[1] - r[0] > 1e-9) { const [x1, x2] = r; if (gan((x1 + 1) * x1 + (x2 + 1) * x2, (x1 + 1) * (x2 + 1))) L.push([a, b].join('/')) } } k('3977', L.join() === '1/0', '$a=1$, $b=0$') }
{ const y = (x) => -x * x + 4; let best = [0, 0]; for (let i = 1; i < 2000000; i++) { const x = i * 1e-6, S = 2 * x * (4 - x * x); if (S > best[0]) best = [S, x] } k('dc16.18', gan(y(2), 0) && gan(y(0), 4) && gan(best[0], 32 * w(3) / 9, 1e-9) && gan(best[1], 2 / w(3), 1e-5) && gan(2 * best[1], 4 * w(3) / 3, 1e-5) && gan(y(best[1]), 8 / 3, 1e-5), ['$\\dfrac{4\\sqrt{3}}{3}$', '$\\dfrac{8}{3}$', '$\\dfrac{32\\sqrt{3}}{9}']) }
{ const pt = X((x, m) => x * x - 2 * (m - 2) * x - 6 * m), M = ex(pt, (a, b) => S2(a, b) - 3 * a * b)
  k('dc24.26', la(NG((m) => 4 - 4 * (m - 2) - 6 * m), [1.2]) && la(NG((x) => x * x - 2 * (1.2 - 2) * x - 6 * 1.2), [-3.6, 2]) && kh((m) => so(...pt(m)) === 2, () => true) && la(tim(pt, (a, b) => a / b + b / a + 2, { pb: 1, xep: 1 }), [2]) && la(tim(pt, (a, b) => a + 3 * b, { pb: 1 }), [3 - w(5), 3 + w(5)]) && gan(M[0], 15 / 4, 1e-6) && gan(M[1], -1.75, 1e-3) && la(tim(pt, (a, b, m) => a * a - 2 * m * a - 2 * b * (2 - a), { pb: 1 }), [8 / 7]), ['a) $m=\\dfrac{6}{5}$, nghiệm còn lại $x=-\\dfrac{18}{5}$', 'c) $m=2$', 'd) $m=3\\pm\\sqrt{5}$', 'e) $M_{\\min}=\\dfrac{15}{4}$ khi $m=-\\dfrac{7}{4}$', 'f) $m=\\dfrac{8}{7}$']) }
// ================= KẾT QUẢ =================
const tat = Object.values(C.chon).flat().concat(C.tong[1])
const chua = tat.filter((m) => !da.has(m))
const hong = kq.filter(([, ok]) => !ok)
const dinh = tat.filter((m) => { const t = (DE[m] ?? '') + (DA[m] ?? ''); return (t.match(/\$/g) ?? []).length % 2 })
console.log(`ĐẠT ${kq.length - hong.length}/${kq.length} phép thử; số câu chọn ${tat.length}`)
if (hong.length) console.log('HỎNG:', hong.map(([m, , t]) => m + (t ? ' (thiếu: ' + t + ')' : '')).join('\n  '))
if (chua.length) console.log('Chưa có phép thử:', chua.join(', '))
if (dinh.length) console.log('Lẻ dấu $:', dinh.join(', '))
