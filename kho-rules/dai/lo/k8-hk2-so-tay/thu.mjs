// THỬ bằng máy mọi dòng biến đổi của sổ tay: đổi công thức LaTeX ra số, thay biến bằng số ngẫu nhiên, so hai vế từng dấu "=" liền nhau (kể cả dòng mở đầu bằng "=").
// Biểu thức có tên (A, B, P…) lấy định nghĩa ở đề. Dòng KHÔNG phải đồng nhất thức (phương trình, điều kiện) được in ra để đọc lại; đáp số của chúng thử ở phần DAP.
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
const DAY = dirname(fileURLToPath(import.meta.url))
const raJs = (t) => {
  let s = t.replace(/\\left|\\right|\\,/g, '').replace(/\\cdot/g, '*').replace(/\[/g, '(').replace(/\]/g, ')')
  if (/\\(?!dfrac|frac)|\\ldots|…|\|/.test(s)) return null
  const khop = (i) => { let d = 0; for (let j = i; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) return j } throw Error('ngoặc') }
  for (let i; (i = s.search(/\\d?frac/)) >= 0;) { const a = s.indexOf('{', i), b = khop(a), c = b + 1, d = khop(c); s = s.slice(0, i) + '((' + s.slice(a + 1, b) + ')/(' + s.slice(c + 1, d) + '))' + s.slice(d + 1) }
  s = s.replace(/\^\{([^}]*)\}/g, '^($1)').replace(/\s+/g, '').replace(/:/g, '/')
  if (/[^0-9a-zA-Z+\-*/^().]/.test(s)) return null
  s = s.replace(/([0-9a-zA-Z)])(?=[a-zA-Z(])/g, '$1#').replace(/\)(?=[0-9])/g, ')#')
  // nhân ngầm buộc chặt hơn chia: chỉ gặp chia ở "X : Y" với Y là phân số trong ngoặc nên dùng * là đủ
  return s.replace(/#/g, '*').replace(/\^/g, '**').replace(/(^|[(+\-*/])-([0-9a-zA-Z]+|\([^()]*\))\*\*/g, '$1-1*$2**')
}
const tach = (c) => { const o = []; let d = 0, b = 0; [...c].forEach((k, i) => { if ('{([('.includes(k)) d++; else if ('})]'.includes(k)) d--; else if (k === '=' && d === 0) { o.push(c.slice(b, i)); b = i + 1 } }); o.push(c.slice(b)); return o }
const BIEN = 'abcxyzk'
const tinh = (js, tt, dn, sau = 0) => { if (sau > 5) return NaN; const t = js.replace(/[A-Za-z]/g, (v) => (v in tt ? `(${tt[v]})` : dn[v] ? `(${tinh(dn[v], tt, dn, sau + 1)})` : 'NaN')); try { return Function('return ' + t)() } catch { return NaN } }
const s = readFileSync(join(DAY, 'p1-phan-thuc.md'), 'utf8').replace(/\r\n/g, '\n'); let so = 0, dung = 0; const doc = []
for (const khoi of s.split(/\n\s*\n/).filter((k) => k.startsWith('##VD'))) {
  so++; const [de, giai] = khoi.split('Bài giải:'), dn = {}
  for (const m of de.matchAll(/\$([A-Z])=([^$]*)\$/g)) { const j = raJs(m[2]); if (j) dn[m[1]] ??= j }
  let truoc = null
  for (const dong of giai.trim().split('\n')) for (const m of dong.matchAll(/\$([^$]*)\$/g)) {
    if (/\\(Rightarrow|ne|ge|le|in|begin)|[<>]/.test(m[1])) { truoc = null; continue }
    const v = tach(m[1]).map((x) => (x.trim() === '' ? 'TIEP' : raJs(x)))
    for (let i = 0; i < v.length; i++) {
      const a = i ? v[i - 1] : null, b = v[i]; const t = a === 'TIEP' ? truoc : a
      if (a === null && i) { continue } if (!i || !t || !b) continue
      const thu = Array.from({ length: 4 }, (_, n) => Object.fromEntries([...BIEN].map((c, q) => [c, 2.37 + n * 1.618 + q * 0.7331 + (n * q) % 3])))
      const kq = thu.map((tt) => [tinh(t, tt, dn), tinh(b, tt, dn)])
      if (kq.every(([p, q]) => Math.abs(p - q) < 1e-7 * (1 + Math.abs(p)))) dung++; else doc.push(`Câu ${so}: ${m[1].slice(0, 110)}   [${i}] ${kq[0].map((k) => +k.toFixed?.(4)).join(' ≠ ')}`)
    }
    const cuoi = v[v.length - 1]; truoc = cuoi && cuoi !== 'TIEP' ? cuoi : null
    if (v.length > 1 && /^[A-Z]$/.test(v[0] ?? '') && cuoi && !dn[v[0]]) dn[v[0]] = cuoi
  }
}
console.log(`${so} câu · ${dung} dấu "=" đúng với số ngẫu nhiên · ${doc.length} dấu "=" không phải đồng nhất thức, đọc lại:`); doc.forEach((d) => console.log('  ', d))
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
console.log('Đáp số:', D.filter((d) => d[1]).length + '/' + D.length + ' đúng', D.filter((d) => !d[1]).map((d) => '✗ ' + d[0]).join(' · ')); process.exitCode = D.every((d) => d[1]) ? 0 : 1
