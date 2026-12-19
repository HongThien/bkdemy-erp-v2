// THỬ bằng máy mọi dòng biến đổi của sổ tay: đổi công thức LaTeX ra số, thay biến bằng số ngẫu nhiên, so hai vế từng dấu "=" liền nhau (kể cả dòng mở đầu bằng "=").
// Phần 2–5: dòng là phương trình thì thay NGHIỆM (bảng NGHIEM, tính riêng từ đề ở phần ĐÁP SỐ) vào, hai vế phải bằng nhau; dòng nào không thử được thì in ra.
// Biểu thức có tên (A, B, P…) lấy định nghĩa ở đề. Dòng KHÔNG phải đồng nhất thức (phương trình, điều kiện) được in ra để đọc lại; đáp số của chúng thử ở phần DAP.
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SO_LIEU } from './hinh.mjs'
const DAY = dirname(fileURLToPath(import.meta.url))
const raJs = (t) => {
  let s = t.replace(/\\left|\\right|\\,|;$/g, '').replace(/\{,\}/g, '.').replace(/\\%/g, '/100').replace(/\\sqrt\{(\d+)\}/g, (m, n) => '(' + Math.sqrt(+n) + ')').replace(/\\cdot/g, '*').replace(/\[/g, '(').replace(/\]/g, ')')
  if (/\\(?!dfrac|frac)|\\ldots|…|\|/.test(s)) return null
  const khop = (i) => { let d = 0; for (let j = i; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) return j } throw Error('ngoặc') }
  for (let i; (i = s.search(/\\d?frac/)) >= 0;) { const a = s.indexOf('{', i), b = khop(a), c = b + 1, d = khop(c); s = s.slice(0, i) + '((' + s.slice(a + 1, b) + ')/(' + s.slice(c + 1, d) + '))' + s.slice(d + 1) }
  s = s.replace(/\^\{([^}]*)\}/g, '^($1)').replace(/\s+/g, '').replace(/:/g, '/')
  if (/[^0-9a-zA-Z+\-*/^().]/.test(s) || s === '') return null
  s = s.replace(/([0-9a-zA-Z)])(?=[a-zA-Z(])/g, '$1#').replace(/\)(?=[0-9])/g, ')#')
  // nhân ngầm buộc chặt hơn chia: chỉ gặp chia ở "X : Y" với Y là phân số trong ngoặc nên dùng * là đủ
  return s.replace(/#/g, '*').replace(/\^/g, '**').replace(/(^|[(+\-*/])-([0-9a-zA-Z]+|\([^()]*\))\*\*/g, '$1-1*$2**')
}
const tach = (c) => { const o = []; let d = 0, b = 0; [...c].forEach((k, i) => { if ('{([('.includes(k)) d++; else if ('})]'.includes(k)) d--; else if (k === '=' && d === 0) { o.push(c.slice(b, i)); b = i + 1 } }); o.push(c.slice(b)); return o }
const BIEN = 'abcxyzkm'
const tinh = (js, tt, dn, sau = 0) => { if (sau > 5) return NaN; const t = js.replace(/[A-Za-z]/g, (v) => (v in tt ? `(${tt[v]})` : dn[v] ? `(${tinh(dn[v], tt, dn, sau + 1)})` : 'NaN')); try { return Function('return ' + t)() } catch { return NaN } }
// nghiệm của từng câu: mỗi phần tử là một bộ giá trị; phương trình trong lời giải phải đúng với ít nhất một bộ
const X = (...v) => v.map((x) => ({ x })), M_ = (...v) => v.map((m) => ({ m })), AB = (a, b) => [{ a, b }]
const NGHIEM = {
  3316: X(-12 / 7), 4527: X(4), 3762: X(3), 3332: X(-8), 1985: X(1), 3368: X(2), 3828: X(-10), 4595: X(357), 3588: X(0), T18T000000404: X(0, -1), 4512: X(3, -9), 3218: [{ m: -3, x: -2 }], 3153: [{ m: 2, x: -4 }],
  4128: [{ m: -1, x: 5 }], 4481: [{ m: 0, x: 2 }, { m: -2, x: 2 }, { m: -1, x: 3 }], 5360: [{ m: -1, x: 0 }, { m: 3, x: 4 / 11 }], 4474: X(10), 3339: X(15), 3788: X(15), 3679: X(11), 3471: X(25), 4442: X(125), 3472: X(60), 3406: X(60), 3475: X(320), 3474: X(280), 3411: X(160), 3876: X(420), 3409: X(10, -8), 3286: X(150), 3609: X(28), 3463: X(30), 3779: X(60), 3410: X(60), 3499: X(2.5), 3546: X(60), 3549: X(36), 3667: X(36),
  3341: M_(1, 0), 3744: X(0, 1, 3), 3540: M_(0, 6), 3563: [{ x: 0, y: 4 }, { x: -2, y: 0 }, { m: 2 }], 3538: [{ x: 0, y: 3 }, { x: -1, y: 1 }, { x: 0, y: 4 }, { x: 4, y: 0 }], 3439: [{ a: 2, b: 2, x: 1, y: 4 }], 3442: [{ b: 7, x: 1, y: 5 }], 3748: AB(-2, 5), 3438: AB(-5 / 3, 1 / 3), 3560: M_(3), 3536: M_(0.5, -3), 3443: [{ b: 12, x: -1, y: 8 }, { x: 1, y: 7 }], 3444: [{ b: 2, x: 2, y: 0 }, { x: 1, y: 4 }], 3299: X(-4), 3604: [{ x: 1 / 3 }, { m: 3.5 }], 4508: M_(2, 1.5), 4505: [{ x: 1 }, { x: -3 }, { x: -1, y: 2 }], 3451: M_(1, -7), 4687: [{ x: 5 / 6, y: 1 / 6 }, { m: -6 }], 4064: [{ x: 12, y: 1500 }], 3015: [{ x: 7, y: 167500 }], 4087: [{ x: 270, y: 4500 }],
}
let so = 0, dung = 0, dungNghiem = 0; const doc = [], docP1 = []
for (const tep of ['p1-phan-thuc.md', 'p2a-phuong-trinh.md', 'p2b-ham-so.md', 'p3-xac-suat.md', 'p4-hinh-chop.md', 'p5-du-lieu.md']) for (const khoi of readFileSync(join(DAY, tep), 'utf8').replace(/\r\n/g, '\n').split(/\n\s*\n/).filter((k) => k.startsWith('##VD'))) {
  so++; const [de, giai] = khoi.split('Bài giải:'), dn = {}, ma = khoi.match(/@nguồn (\S+)/)[1], p1 = tep.startsWith('p1'), bo = NGHIEM[ma] ?? []
  if (!giai) throw new Error('thiếu lời giải: ' + ma)
  if (p1) for (const m of de.matchAll(/\$([A-Z])=([^$]*)\$/g)) { const j = raJs(m[2]); if (j) dn[m[1]] ??= j }
  let truoc = null
  for (const dong of giai.trim().split('\n')) for (const m of dong.matchAll(/\$([^$]*)\$/g)) {
    if (/\\(Rightarrow|ne|ge|le|in|begin)(?![a-z])|[<>]/.test(m[1])) { truoc = null; continue }
    const gon = m[1].replace(/\\approx/g, '=~'), v = tach(gon).map((x) => (x.trim() === '' ? 'TIEP' : raJs(x.replace(/^~/, ''))))
    const xap = tach(gon).map((x) => x.startsWith('~'))
    for (let i = 1; i < v.length; i++) {
      const t = v[i - 1] === 'TIEP' ? truoc : v[i - 1], b = v[i]; if (!t || !b) continue
      const thu = Array.from({ length: 4 }, (_, n) => Object.fromEntries([...BIEN].map((c, q) => [c, 2.37 + n * 1.618 + q * 0.7331 + (n * q) % 3])))
      const bang = (p, q) => Math.abs(p - q) < (xap[i] ? 0.02 : 1e-7) * (1 + Math.abs(p)), kq = thu.map((tt) => [tinh(t, tt, dn), tinh(b, tt, dn)])
      if (kq.every(([p, q]) => bang(p, q))) dung++
      else if (bo.some((tt) => bang(tinh(t, tt, dn), tinh(b, tt, dn)))) dungNghiem++
      else (p1 ? docP1 : doc).push(`${ma}: ${m[1].slice(0, 110)}   [${i}] ${kq[0].map((k) => +k.toFixed?.(4)).join(' ≠ ')}`)
    }
    const cuoi = v[v.length - 1]; truoc = cuoi && cuoi !== 'TIEP' ? cuoi : null
    if (p1 && v.length > 1 && /^[A-Z]$/.test(v[0] ?? '') && cuoi && !dn[v[0]]) dn[v[0]] = cuoi
  }
}
console.log(`${so} câu · ${dung} dấu "=" đúng với số ngẫu nhiên · ${dungNghiem} dấu "=" của phương trình đúng khi thay nghiệm · Phần 1 còn ${docP1.length} dấu "=" của phương trình (đã đọc lại 19/12) · Phần 2–5 còn ${doc.length} dấu "=" phải đọc lại:`); doc.forEach((d) => console.log('  ', d))
// ---- ĐÁP SỐ của phương trình, số nguyên, lớn nhất – nhỏ nhất, bài có điều kiện: tính thẳng từ ĐỀ, độc lập với lời giải
const gan = (a, b) => Math.abs(a - b) < 1e-6, D = [], k = (ten, ok) => D.push([ten, ok]), ng = (f, loai) => { const o = []; for (let x = -2000; x <= 2000; x++) if (!loai.includes(x) && gan(f(x), Math.round(f(x)))) o.push(x); return o.join() }
const M = (x) => (x + 2) / (x + 3) - 5 / (x * x + x - 6) + 1 / (2 - x), Q = (x) => (1 - (x - 11) / (x + 1)) / ((3 + x) / (x - 3) - 36 / (9 - x * x) - (x - 3) / (x + 3))
const cuc = (f, loai, dau) => { let t = null; for (let i = -400000; i <= 400000; i++) { const x = i / 8000; if (loai.some((l) => Math.abs(l - x) < 1e-9)) continue; const v = dau * f(x); if (!t || v > t[0]) t = [v, x] } return [dau * t[0], t[1]] }
k('4231', gan((2 * 3 - 1) / (9 - 3), 5 / 6)); k('4235', gan(6 / 2, 3)); k('M=-3', gan(M(2.5), -3)); k('Q=-x', gan(Q(1), -1) && gan(Q(5), 2 / 6))
k('3379 nguyên', ng((x) => x / (x - 4) * ((2 * x - 1) / (x + 1) - (x + 1) / (x - 1) - 4 / (1 - x * x)), [1, -1, 4]) === '-2,0')
k('3377 nguyên dương', ng(M, [-3, 2]) === '0,1,3,4' && M(0) > 0 && M(1) > 0 && M(3) < 0 && gan(M(4), 0))
k('4591 nguyên', ng((x) => (1 - x) / (2 + x) - (x - 1) / (x - 2) + (4 - x ** 3) / (4 - x * x), [2, -2]) === '-8,-5,-4,-3,-1,0,1,4')
let c = cuc((x) => (1 / (x - 2) - x * x / (8 - x ** 3) * (x * x + 2 * x + 4) / (x + 2)) * (x * x - 4), [2, -2], -1); k('4679 nhỏ nhất ' + c, gan(c[0], 7 / 4) && gan(c[1], -0.5))
c = cuc((x) => (2 * x * x - 4 * x + 7) / (x * x - 2 * x + 2), [], 1); k('3384 lớn nhất ' + c, gan(c[0], 5) && gan(c[1], 1)); c = cuc((x) => (3 + 8 * x) / (4 * x * x + 1), [], 1); k('4521 lớn nhất ' + c, gan(c[0], 4) && gan(c[1], 0.25))
const P = (x) => ((x + 2) / (x - 2) - (x - 2) / (x + 2) - 16 / (4 - x * x)) / ((x + 1) / (x * x - 2 * x)); let t = [-1e9]; for (let x = -5000; x < 0; x++) if (x !== -1 && x !== -2 && P(x) > t[0] + 1e-9) t = [P(x), x]; k('3383 lớn nhất ' + t, gan(t[0], 12) && t[1] === -3)
{ const [a, b] = [1.7, -4.2], cc = 2025 / a / b; k('2973', gan(2025 * a / (a * b + 2025 * a + 2025) + b / (b * cc + b + 2025) + cc / (a * cc + cc + 1), 1)) }
{ const [a, b] = [1.7, 2.9], cc = -a - b; k('4155', gan(((a - b) / cc + (b - cc) / a + (cc - a) / b) * (cc / (a - b) + a / (b - cc) + b / (cc - a)), 9)) }
{ const [x, y, z] = [1.3, 2.9, 5.1]; k('4240', gan(x * x / (x + y) + y * y / (y + z) + z * z / (z + x), y * y / (x + y) + z * z / (y + z) + x * x / (z + x))) }
{ const a = 1, b = 2, f = (c) => a / (b + c) + b / (c + a) + c / (a + b) - 1; let l = -0.9, r = 5; let z = null; for (let i = -5000; i < -1005; i++) { const u = i / 1000, v = u + 0.001; if (f(u) * f(v) < 0 && Math.abs(f(u)) < 5) { l = u; r = v; for (let n = 0; n < 80; n++) { const m = (l + r) / 2; f(l) * f(m) <= 0 ? (r = m) : (l = m) } z = l } } k('4152 c=' + z, z !== null && gan(a * a / (b + z) + b * b / (z + a) + z * z / (a + b), 0)) }
k('4637', Array.from({ length: 2000 }, (_, i) => -10 + i / 100 + 0.003).every((x) => ((x + 2) / (x - 1) > 0) === (x > 1 || x < -2)))
{ const x = 1.37; let v = 1 / x; for (let i = 0; i < 10; i++) v += 1 / (x + i) / (x + i + 1); k('4575', gan(v, (x + 20) / x / (x + 10))) }
{ const C = (x) => ((x - 1) / x / x) / (1 / x - x / (2 * x + 1) + (2 * x * x - 3 * x - 1) / x / (2 * x + 1)); c = cuc(C, [0, -0.5, 1], -1); k('3378 ≥ -1 ' + c, gan(c[0], -1) && gan(c[1], -1)) }
k('2985', gan((4 / 12 + 4 / 15) * 60, 36)); k('1937', gan(120 / 20 - 120 / 23, 360 / 20 / 23))
// ---- ĐÁP SỐ Phần 2–5: quét nghiệm / đếm hết / mô phỏng thẳng từ đề
const giai = (L, R, loai = [], tu = -500, den = 500, b = 1 / 64) => { const o = [], h = (x) => L(x) - R(x); for (let x = tu + 0.0031; x < den; x += b) { const p = h(x), q = h(x + b); if (!isFinite(p) || !isFinite(q) || p * q > 0) continue; let l = x, r = x + b; for (let n = 0; n < 90; n++) { const m = (l + r) / 2; h(l) * h(m) <= 0 ? (r = m) : (l = m) } if (Math.abs(h(l)) < 1e-5 && !loai.some((t) => Math.abs(t - l) < 1e-6)) o.push(l) } return o }
const pt = (ten, ds, ...a) => { const r = giai(...a); k(ten + ' ' + r.map((x) => +x.toFixed(5)), r.length === ds.length && r.every((x, i) => Math.abs(x - ds[i]) < 1e-5)) }
pt('3316', [-12 / 7], (x) => 7 * x + 12, () => 0); pt('4527', [4], (x) => 15 - 4 * x, (x) => x - 5); pt('3762', [3], (x) => 3 * (2 * x - 5), (x) => 13 - 5 * (x - 1)); pt('3332', [-8], (x) => x * x - 2 * x * (3 * x + 1), (x) => -5 * (x * x + 1) + 21)
pt('1985', [1], (x) => (5 * x - 2) / 3, (x) => (5 - 3 * x) / 2); pt('3368', [2], (x) => (5 * x + 2) / 6 - (8 * x - 1) / 3, (x) => (4 * x + 2) / 5 - 5); pt('3828', [-10], (x) => (x + 1) / 9 + (x + 3) / 7, (x) => (x + 5) / 5 + (x + 7) / 3); pt('4595', [357], (x) => (x - 342) / 15 + (x - 323) / 17 + (x - 300) / 19 + (x - 273) / 21, () => 10)
pt('3588', [0], (x) => x / (x - 1) + (2 - x) / (x + 1), (x) => (7 * x + 2) / (1 - x * x), [1, -1]); pt('00404', [-1], (x) => (x + 2) / (x - 2) - 1 / x, (x) => 2 / x / (x - 2), [0, 2]); pt('4512', [-9, 3], (x) => 1 / (x * x + 3 * x + 2) + 1 / (x * x + 5 * x + 6) + 1 / (x * x + 7 * x + 12) + 1 / (x * x + 9 * x + 20), () => 1 / 8, [-1, -2, -3, -4, -5])
{ const [a, b, c] = [2, 5, 11]; pt('3832', [18], (x) => (x - a) / (b + c) + (x - b) / (c + a) + (x - c) / (a + b), () => 3) }
pt('3218', [-3], (m) => 2 * -2 - m, () => -2 + 1); pt('3153', [2], (m) => -4 / 2 + m, () => 0); k('4128', [1, 7].every((x) => (2 * 1 - 2) * x === -1 + 1)); pt('4481b', [-2, 0], (m) => (m * m + 2 * m + 3) * 2 - 6, () => 0); c = cuc((m) => 6 / (m * m + 2 * m + 3), [], 1); k('4481c ' + c, gan(c[0], 3) && gan(c[1], -1)); k('5360', ng((m) => (m + 1) / (m * m + 2), []) === '-1')
k('3296', [[21, -1], [3, 3]].map(([a, b]) => a === b).join() === 'false,true'); k('4459', [-9 + 9, 24 - 16, 6].map((v) => v === 0).join() === 'true,false,false')
// lời văn: thử thẳng kết luận vào dữ kiện của đề
k('4474', 90 === 30 + 6 * 10); k('3339', 15 * 10 + 25 * 14 === 500); k('3788', 15 * 160000 + 235 * 144000 === 36240000); k('3679', 65 - 61 === 4 && 65 + 61 === 2 * (14 + 10 + 6 + 33) && 65 - 11 + 61 - 11 === 104)
k('3471', 2 * (25 + 55) === 160 && 35 * 45 - 25 * 55 === 200); k('4442', 2 * (125 + 100) === 450 && 125 * 0.8 + 100 * 1.25 === 225); k('3472', 60 + 80 === 140 && gan(66 + 84, 150)); k('3406', gan(60 * 0.1 + 50 * 0.08, 10) && 60 + 50 + 10 === 120); k('3475', gan((320 * 0.05 + 80 * 0.2) / 400, 0.08)); k('3474', gan(280 * 1.08 + 120 * 1.075, 431.4)); k('3411', gan(160 * 0.07 + 440 * 0.075, 44.2) && 160 + 440 === 600)
k('3876', 420 / 30 - 440 / 40 === 3); k('3409', 120 / 8 - 120 / 10 === 3); k('3286', 3 * 250 + 5 * 150 === 1500); k('3609', gan(12 / 28 + 12 / 21, 1) && gan(8 / 28 + 15 / 21, 1)); k('3463', gan(30 / 12 - 30 / 15, 0.5)); k('3779', gan(6 + 60 / 40 + 0.5 + 60 / 30, 10)); k('3410', gan(0.5 + 35 / 35 - 60 / 50, 0.3)); k('3499', gan(2.5 * 40 + 2 * 50, 200)); k('3546', 3.5 * 60 === 3 * 70); k('3549', 8 * 40 === 10 * 32); k('3667', gan(36 / 1.5 - 36 / 3, 12))
// hàm số
const F = (a, b) => (x) => a * x + b, GD = (f, g) => giai(f, g)[0]
pt('3341', [0, 1], (m) => m * m - m, () => 0, [], -5, 5); k('4346', [[-5, 4], [0.5, 0], [0.75, -3], [4.5, -6]].map(([x, y]) => -2 * x + 3 === y).join() === 'false,false,false,true'); pt('3540a', [0], (m) => (m - 3) + 5, () => 2); pt('3540b', [6], (m) => -(m - 3) + 5, () => 2)
k('3943', [[4, 3], [4, -1], [0, -1], [0, 3]].every((p, i, A) => gan(Math.hypot(p[0] - A[(i + 1) % 4][0], p[1] - A[(i + 1) % 4][1]), 4)) && gan(Math.hypot(4, 4), Math.hypot(-4, 4)))
k('3456', [-3, 0, 0.2].every((m) => 1 - 4 * m > 0) && [0.3, 5].every((m) => 1 - 4 * m < 0)); k('3439', F(2, 2)(0) === 2); k('3442', F(-2, 7)(1) === 5); k('3748', F(-2, 5)(2) === 1 && F(-2, 5)(0) === 5); k('3438', gan(F(-5 / 3, 1 / 3)(-1), 2) && gan(F(-5 / 3, 1 / 3)(2), -3))
{ const d = [[2, -4], [-2, 1], [-2, 2], [-1, 0], [2, 1], [-1, -10]], ss = []; d.forEach((p, i) => d.forEach((q, j) => i < j && p[0] === q[0] && p[1] !== q[1] && ss.push(`${i + 1}${j + 1}`))); k('3797 ' + ss, ss.join() === '15,23,46') }
k('3560', 3 - 1 === 2 && -6 + 3 !== 3); k('3536', 2 * 0.5 + 1 === 2 && 1 - 3 !== 1.5); k('3443', F(4, 12)(-1) === 8); k('3444', F(-1, 2)(2) === 0); k('3299', F(3, 12)(-4) === 0); k('3604', gan(GD(F(2, 3), F(-1, 4)), 1 / 3) && gan(F(2, 3)(1 / 3), 11 / 3) && gan(F(3.5, 2.5)(1 / 3), 11 / 3)); k('4508', F(1, 2)(0) === 2 && F(0.5, 1.5)(-3) === 0); k('3563', F(1, 4)(0) === F(2, 4)(0))
k('4505', F(-1, 1)(1) === 0 && F(1, 3)(-3) === 0 && F(-1, 1)(-1) === 2 && F(1, 3)(-1) === 2 && Math.abs((-3 - 1) * (2 - 0)) / 2 === 4); pt('3451', [-7, 1], (m) => Math.abs((m + 1) * (m + 1) / (2 - m)) / 2, () => 2, [2], -100, 100); k('4687', gan(F(-7, 6)(5 / 6), 1 / 6) && gan(5 / 6 - 2 / 3, 1 / 6))
k('4064', 900 + 12 * 50 === 1500); k('3015', 4 * 25000 + 3 * 22500 === 167500 && [5, 9].every((x) => 100000 + 22500 * (x - 4) === 22500 * x + 10000)); k('4087', 2 * 900 + 10 * 270 === 4500); k('3932', Array.from({ length: 200 }, (_, i) => i + 40).every((x) => { const a = x < 50 ? 5 * x + 20 : 5 * x + 10, b = 4.8 * x + 30; return x < 100 ? a < b : x === 100 ? gan(a, b) : a > b }))
// xác suất: đếm hết các kết quả
const day = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), nt = (n) => n > 1 && day(2, n - 1).every((d) => n % d), cp = (n) => Number.isInteger(Math.sqrt(n)), xs = (A, d) => A.filter(d).length / A.length, HAI = day(1, 6).flatMap((a) => day(1, 6).map((b) => [a, b])), T10 = day(10, 99)
k('De4', day(3, 8).length === 6); k('3803', day(11, 20).filter((n) => n % 3 === 0).join() === '12,15,18' && day(11, 20).filter(nt).join() === '11,13,17,19'); k('3126', day(1, 12).filter(nt).length === 5); k('3503', gan(xs(day(1, 20), cp), 1 / 5)); k('3481', [[(n) => String(n).includes('5'), 1 / 5], [(n) => n % 11 === 0, 1 / 10], [(n) => n > 70, 29 / 90], [(n) => !String(n).includes('3'), 4 / 5]].every(([d, v]) => gan(xs(T10, d), v)))
k('3806', [[(n) => n !== 6, 5 / 6], [(n) => n < 3, 1 / 3], [(n) => n > 2, 2 / 3]].every(([d, v]) => gan(xs(day(1, 6), d), v))); k('3482', [[([a, b]) => a + b >= 10, 1 / 6], [([a, b]) => (a + b) % 3 === 0, 1 / 3], [([a, b]) => nt(a + b), 5 / 12], [([a, b]) => Math.abs(a - b) > 4, 1 / 18]].every(([d, v]) => gan(xs(HAI, d), v)) && day(2, 12).map((t) => HAI.filter(([a, b]) => a + b === t).length).join() === '1,2,3,4,5,6,5,4,3,2,1')
k('3559', [[(n) => n < 6, 5 / 8], [(n) => n % 4 === 2, 1 / 4], [(n) => n % 3 === 0, 1 / 4]].every(([d, v]) => gan(xs(day(1, 8), d), v))); k('3805', gan(xs(day(1, 12), nt), 5 / 12) && gan(xs(day(1, 12), cp), 1 / 4)); k('3480', 10 + 6 + 7 + 7 === 30 && gan(10 / 30, 1 / 3)); k('3479', 25 + 40 + 12 + 10 + 15 === 102 && gan(52 / 102, 26 / 51) && gan(87 / 102, 29 / 34)); k('4218', gan(2 / 20, 1 / 10))
{ const A = []; for (let i = 0; i < 7; i++) for (let j = i + 1; j < 7; j++) A.push([i, j]); k('3845', gan(xs(A, (p) => p.some((i) => i < 3)), 5 / 7)) }
{ const A = [], P = day(0, 7).map((i) => [Math.cos(i * Math.PI / 4), Math.sin(i * Math.PI / 4)]), g = (p, q, r) => Math.abs((q[0] - p[0]) * (r[0] - p[0]) + (q[1] - p[1]) * (r[1] - p[1])) < 1e-9; for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) for (let l = j + 1; l < 8; l++) A.push([P[i], P[j], P[l]]); k('2931', A.length === 56 && gan(xs(A, ([a, b, c]) => g(a, b, c) || g(b, a, c) || g(c, a, b)), 3 / 7)) }
{ let m = 0; for (let v = 0; v <= 20; v++) for (let x = 0; x <= 18; x++) for (let d = 0; d <= 26; d++) if (v < 13 || x < 10 || d < 9) m = Math.max(m, v + x + d); k('2911', m + 1 === 57) }
k('4677', gan((49 - 21) / 49, 4 / 7)); k('3552', 14 + 18 + 9 + 7 + 6 + 6 === 60 && gan((14 + 18 + 7 + 6) / 60, 3 / 4)); k('3243', gan((40 - 12 - 17) / 40, 11 / 40)); k('3632', gan(12 / 48, 1 / 4) && gan(xs(day(1, 10), (n) => n > 1 && !nt(n)), 1 / 2)); k('3477', gan(5 / 30 * 12000, 2000)); k('4365', gan(148 / 200, 0.74) && Math.round(0.74 * 80) === 59)
k('3708', 4 + 15 + 12 + 11 + 8 + 7 + 3 === 60 && gan(12 / 60, 1 / 5) && gan(18 / 60, 3 / 10) && 4 + 15 + 12 === 31); k('3551', 12 + 40 + 24 + 4 === 80 && gan(64 / 80, 4 / 5)); k('3249', gan(xs(SO_LIEU['tu-hoc'], (v) => v > 170), 3 / 7)); k('3944', gan(xs(SO_LIEU['so-ve'], (v) => v > 150), 4 / 7))
// hình chóp: dựng toạ độ rồi đo lại
const kc = (p, q) => Math.hypot(...p.map((v, i) => v - q[i])), dtTG = (a, b, c) => { const [x, y, z] = [kc(a, b), kc(b, c), kc(c, a)], s = (x + y + z) / 2; return Math.sqrt(s * (s - x) * (s - y) * (s - z)) }
const CH = (n, a, h) => { const R = a / 2 / Math.sin(Math.PI / n), P = day(0, n - 1).map((i) => [R * Math.cos(2 * Math.PI * i / n), R * Math.sin(2 * Math.PI * i / n), 0]), S = [0, 0, h], O = [0, 0, 0]; return { xq: P.reduce((t, p, i) => t + dtTG(S, p, P[(i + 1) % n]), 0), day: P.reduce((t, p, i) => t + dtTG(O, p, P[(i + 1) % n]), 0), ben: kc(S, P[0]), d: Math.hypot(h, R * Math.cos(Math.PI / n)), get V() { return this.day * h / 3 } } }
const caoTuD = (n, a, d) => Math.sqrt(d * d - (a / 2 / Math.tan(Math.PI / n)) ** 2)
k('3808', gan(CH(3, 11, caoTuD(3, 11, 7)).xq, 115.5)); k('TM13521', Math.abs(CH(3, 12, 10).V - 207.8) < 0.06); k('3221', gan(CH(4, 4, 6).V, 32)); k('25716', gan(CH(4, 6.5, 12).V, 169)); k('VD 10;13', gan(CH(4, 10, caoTuD(4, 10, 13)).xq, 260)); k('VD 144;10', gan(CH(4, 12, caoTuD(4, 12, 10)).xq, 240)); { const h = CH(4, 14, caoTuD(4, 14, 25)); k('VD 56;25', gan(h.xq + h.day, 896)) }
k('25206', gan(caoTuD(4, 10, 13), 12)); k('3200', gan(CH(4, 5 * Math.SQRT2, 12).ben, 13) && gan(CH(4, 5 * Math.SQRT2, 12).V, 200)); k('3140', gan(CH(4, 6, caoTuD(4, 6, 5)).xq * 500, 30000)); k('3425', gan(7.5 * 7.5 * 5 + CH(4, 7.5, 8).V, 431.25)); { const h = Math.sqrt(100 - 72), m = CH(4, 12, h); k('3207', gan(m.ben, 10) && gan(m.xq * 10 * 17000, 32640000)) }
// dữ liệu: lấy số từ chính số liệu đã vẽ biểu đồ
const SL = SO_LIEU; k('3418', SL['nguoi-gia'][2] === 8.1 && SL['nguoi-gia'].every((v, i, a) => !i || v > a[i - 1]) && (0.081 * 76.3).toFixed(1) === '6.2'); { const [A, B] = SL['cua-hang'], t = [...A, ...B].reduce((a, b) => a + b, 0); k('3183', A[1] + B[1] === 1222 && t === 2715 && (122200 / t).toFixed(1) === '45.0') }
{ const t = SL.than.reduce((a, b) => a + b, 0); k('4061', gan(t, 163.9) && (4290 / t).toFixed(1) === '26.2' && (1200 / 35.5).toFixed(1) === '33.8') } k('3417', SL.qua.every((p, i) => gan(p * 3, SL['qua-cot'][i]))); k('3419', Math.round(500 / 138) === 4 && SL['chieu-cao'][1] - SL['chieu-cao'][0] === 5)
console.log('Đáp số:', D.filter((d) => d[1]).length + '/' + D.length + ' đúng', D.filter((d) => !d[1]).map((d) => '✗ ' + d[0]).join(' · ')); process.exitCode = D.every((d) => d[1]) ? 0 : 1
