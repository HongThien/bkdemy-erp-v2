// THỬ sổ tay Đại 7 HK2 bằng máy: (1) đề và phương án của từng câu khớp cau-dang.json; (2) mọi dấu "=" là đồng nhất thức thì thử bằng số ngẫu nhiên, chỗ còn lại in ra đọc;
// (3) đáp số tính lại từ đề, độc lập với lời giải. Chạy từ gốc repo: node kho-rules/dai/lo/k7-hk2-so-tay/thu.mjs [doc]  (thêm "doc" để in hết các dấu "=" phải đọc tay)
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
const DAY = dirname(fileURLToPath(import.meta.url)), CAU = new Map(JSON.parse(readFileSync(join(DAY, '../k7-hk2-ban-do/cau-dang.json'), 'utf8')).map((c) => [c.id, c]))
const s = ['p1-ti-le-thuc.md', 'p2-da-thuc.md', 'p3-xac-suat.md', 'p4-thong-ke.md'].map((f) => readFileSync(join(DAY, f), 'utf8').replace(/\r\n/g, '\n')).join('\n\n')
// ---- (1) đề
const gon = (t) => t.replace(/\\,|\s+/g, '').replace(/[.;:,]+$/g, '').toLowerCase(), lech = [], dung = new Map(), thieu = []
let dang = ''
for (const khoi of s.split(/\n\s*\n/)) {
  const d = khoi.match(/^#### (\d+\.\d+\.\d+)\. (.*)/); if (d) { if (dang && !dung.get(dang)) thieu.push(dang); dang = d[1]; continue }
  const m = khoi.match(/^##VD\n@nguồn (\S+)\n([\s\S]*?)\nBài giải:/); if (!m) { if (khoi.startsWith('##VD')) lech.push('không đọc được: ' + khoi.slice(0, 80)); continue }
  dung.set(dang, [...(dung.get(dang) ?? []), m[1]]); if (m[1] === '-') continue
  const c = CAU.get(/^\d{4}$/.test(m[1]) ? 'T107000000' + m[1] : m[1]); if (!c) { lech.push('không có câu ' + m[1]); continue }
  if (c.nghi || (c.co_hinh && !/\[\[BĐ:/.test(m[2]))) lech.push(m[1] + ' còn cờ nghi / có hình')
  const goc = gon(c.de), de = m[2].split('\n').filter((x) => !/^[A-D]\. /.test(x) || !c.lua_chon), pa = m[2].split('\n').filter((x) => /^[A-D]\. /.test(x)).map((x) => gon(x.slice(3)))
  if (gon(de.join('')) !== goc) lech.push(`${dang} ${m[1]} ĐỀ KHÁC:\n     sổ : ${de.join(' / ').slice(0, 260)}\n     kho: ${c.de.replace(/\n/g, ' / ').slice(0, 330)}`)
  if (c.lua_chon && Object.values(c.lua_chon).map(gon).join('|') !== pa.join('|')) lech.push(`${dang} ${m[1]} PHƯƠNG ÁN KHÁC: ${pa.join(' | ')}  ≠  ${Object.values(c.lua_chon).map(gon).join(' | ')}`)
}
const ma = [...dung.values()].flat(); console.log(`Đề: ${ma.length} câu, ${dung.size} dạng có câu mẫu, dạng thiếu câu: ${thieu.join() || 'không'}; dùng hai lần: ${ma.filter((x, i) => ma.indexOf(x) !== i).join() || 'không'}; ${lech.length} chỗ đọc lại:`); lech.forEach((l) => console.log('  ', l))
// ---- (2) dấu "="
const raJs = (t) => {
  let s = t.replace(/\\left|\\right|\\,|\\ |cm\^2|m\^2/g, '').replace(/\{,\}/g, ',').replace(/(?<=\d),(?=\d)/g, '#T#').replace(/\./g, '*').replace(/#T#/g, '.').replace(/\[/g, '(').replace(/\]/g, ')')
  if (/\\(?!dfrac|frac)|\\ldots|…|\||;/.test(s)) return null
  const khop = (i) => { let d = 0; for (let j = i; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) return j } throw Error('ngoặc') }
  for (let i; (i = s.search(/\\d?frac/)) >= 0;) { const a = s.indexOf('{', i), b = khop(a), c = b + 1, d = khop(c); s = s.slice(0, i) + '((' + s.slice(a + 1, b) + ')/(' + s.slice(c + 1, d) + '))' + s.slice(d + 1) }
  s = s.replace(/\^\{([^}]*)\}/g, '^($1)').replace(/\s+/g, '').replace(/:/g, '/')
  if (/[^0-9a-zA-Z+\-*/^().]/.test(s) || /[A-Zf-g]\(/.test(s)) return null
  s = s.replace(/([0-9a-zA-Z)])(?=[a-zA-Z(])/g, '$1#').replace(/\)(?=[0-9])/g, ')#').replace(/#/g, '*').replace(/\^/g, '**')
  return s.replace(/(^|[(+\-*/])-([0-9a-zA-Z.]+|\([^()]*\))\*\*/g, '$1-1*$2**')
}
const tach = (c) => { const o = []; let d = 0, b = 0; [...c].forEach((k, i) => { if ('{([('.includes(k)) d++; else if ('})]'.includes(k)) d--; else if (k === '=' && d === 0) { o.push(c.slice(b, i)); b = i + 1 } }); o.push(c.slice(b)); return o }
const tinh = (js, tt, dn, sau = 0) => { if (sau > 5) return NaN; const t = js.replace(/[A-Za-z]/g, (v) => (v in tt ? `(${tt[v]})` : dn[v] ? `(${tinh(dn[v], tt, dn, sau + 1)})` : 'NaN')); try { return Function('return ' + t)() } catch { return NaN } }
let ok = 0; const doc = []; let nguon = ''
for (const khoi of s.split(/\n\s*\n/).filter((k) => k.startsWith('##VD'))) {
  nguon = khoi.match(/@nguồn (\S+)/)[1]; let truoc = null
  for (const dong of khoi.split('Bài giải:')[1].trim().split('\n')) for (const m of dong.matchAll(/\$([^$]*)\$/g)) {
    if (/\\(Rightarrow|ne|ge|le|in|begin|vdots)|[<>]/.test(m[1])) { truoc = null; continue }
    const v = tach(m[1]).map((x) => (x.trim() === '' ? 'TIEP' : raJs(x)))
    for (let i = 1; i < v.length; i++) {
      const t = v[i - 1] === 'TIEP' ? truoc : v[i - 1], b = v[i]; if (!t || !b) continue
      const kq = [0, 1, 2, 3].map((n) => { const tt = Object.fromEntries([...'abcdxyzkmn'].map((c, q) => [c, 2.37 + n * 1.618 + q * 0.7331 + (n * q) % 3])); return [tinh(t, tt, {}), tinh(b, tt, {})] })
      if (kq.every(([p, q]) => Math.abs(p - q) < 1e-7 * (1 + Math.abs(p)))) ok++; else doc.push(`${nguon}: ${m[1].slice(0, 120)}   [${i}] ${kq[0].map((k) => +k.toFixed?.(4)).join(' ≠ ')}`)
    }
    const cuoi = v[v.length - 1]; truoc = cuoi && cuoi !== 'TIEP' ? cuoi : null
  }
}
console.log(`Dấu "=": ${ok} đúng với số ngẫu nhiên, ${doc.length} là phương trình / giả thiết${process.argv[2] === 'doc' ? ':' : ' (chạy thêm "doc" để in)'}`)
// số cụ thể mà hai vế khác nhau là SAI chắc chắn
const sai = doc.filter((d) => { const t = d.slice(d.indexOf(':') + 1, d.lastIndexOf('[')); return !/[a-zA-Z]/.test(t.replace(/\\[a-z]+/g, '')) }); sai.forEach((d) => console.log('   ✗ SAI SỐ', d)); if (process.argv[2] === 'doc') doc.forEach((d) => console.log('  ', d))
// ---- (3) đáp số tính từ đề
const gan = (a, b) => Math.abs(a - b) < 1e-6 * (1 + Math.abs(b)), D = [], k = (t, o) => D.push([t, !!o])
k('2868', gan(12 / -32, 3 / -8)); k('5005', gan(15 / 9, 5 / 3)); k('4148', [11, -1].every((x) => gan((x - 5) / 4, 9 / (x - 5)))); k('4126', -2 * 5 === 1 * -10); k('2863', -3 * 14 === 6 * -7); k('2859', gan(3.6 / 5.04, 5 / 7)); k('5000?', gan(0.75 / 2.5, 0.3))
k('5188', 27 / 3 === 54 / 6 && 54 - 27 === 27); k('2675', gan(-10 / 5, -8 / 4) && gan(-8 / 4, -12 / 6) && -10 + 16 - 12 === -6); k('4338', 2 * -60 === 3 * -40 && -100 === -60 - 40); k('4200', 60 === 3 * 20 && 60 === 5 * 12 && 30 + 20 - 12 === 38)
k('ví dụ', 2 * 27 === 3 * 18 && 18 / 3 === 12 / 2 && 27 - 18 + 12 === 21); k('4339', 400 / 4 === 300 / 3 && 300 / 5 === 120 / 2 && 400 - 300 + 120 === 220); k('4985', 80 / 10 === 40 / 5 && 40 / 2 === 60 / 3 && 80 + 240 === 320 && 80 + 80 - 180 === -20)
k('2703', [[4, 6], [-4, -6]].every(([x, y]) => 3 * x === 2 * y && x * y === 24)); k('2771', 25 * 4 === 100); k('2884', [[-6, 9], [6, -9]].every(([x, y]) => x / -2 === y / 3 && x * x - y * y === -45)); k('5190', 16 + 36 + 3 * 64 === 244)
k('2897', gan(4 / 6, -6 / -9) && 4 + 6 === 10); k('2896', [[6, -6], [-9, 4], [-4, 9], [-1.8, 20], [3, -12]].every(([a, b]) => gan(a * b, -36))); k('2895', [[9, -3], [-12, 4], [27, -9], [15, -5], [18, -6]].every(([a, b]) => a === -3 * b)); k('2898', (() => { const z = 7, x = 30 / z; return gan(-10 / x, -z / 3) })())
k('3268', 35 + 40 + 45 === 120 && 35 / 7 === 40 / 8 && 45 / 9 === 5); k('2278', 12 / 4 === 15 / 5 && 18 / 6 === 3 && 12 + 15 - 18 === 9); k('2847', 12 * 5 === 60 && 15 * 4 === 60 && 10 * 6 === 60 && 37 === 12 + 15 + 10); k('3345', 80 * 3 === 240 && 60 * 4 === 240 && 40 * 6 === 240 && 180 === 80 + 60 + 40)
k('4151', gan((2023 * 3 - 2022 * 4 + 5) / (6 + 2025 * 4 - 2024 * 5), 1)); k('2850', gan((8 - 7 + 15) / (-8 + 21 - 18), -3.2))
{ const [b, d, q] = [1.7, 2.9, 1.3], a = b * q, c = d * q; k('2662', gan(a / (2 * a + b), c / (2 * c + d))); k('4972', gan((a * a - 3 * b * b) / (a + 2 * b) ** 2, (c * c - 3 * d * d) / (c + 2 * d) ** 2)) }
{ const [a, b, c, d] = [8, 4, 2, 1].map((x) => x * 1.1); k('2330', gan(((a + b + c) / (b + c + d)) ** 3, a / d)) }
{ const P = (x, y, z) => (1 + x / y) * (1 + y / z) * (1 + z / x); k('4413', gan(P(1.3, 2.2, -3.5), -1) && P(1, 1, 1) === 8 && gan((2.2 - 3.5 - 1.3) / 1.3, -2) && gan((1.3 + 2.2 + 3.5) / -3.5, -2)) }
k('2655', 3 * 4 === 2 * 6 && 2 * 10 === 5 * 4 && 4 * 6 * 10 === 240); k('3178', (3 * 5 + 3 * 15) / 2 === 30 && (75 + 15) / 3 === 30 && (45 + 75) / 4 === 30 && 23 === 3 + 5 + 15)
{ const [b, a, c] = [1.3, 2.1, -2.1]; k('2706', gan((3 * a + 2 * b + c) / (a + 2 * b - c), (3 * a - 2 * b + c) / (a - 2 * b - c))) }
{ const [a, b, c] = [1.3, 2.1, 0.7], x = a + 2 * b + c, y = 2 * a + b - c, z = 4 * a - 4 * b + c; k('4341', gan(a / (x + 2 * y + z), 1 / 9) && gan(b / (2 * x + y - z), 1 / 9) && gan(c / (4 * x - 4 * y + z), 1 / 9)) }
const X = [-1.7, 0.6, 2.3, 4.1], mo = (t, f, g) => k(t, X.every((x) => gan(f(x), g(x))))
k('2944', -9 - 16 - 25 === -50); k('2993', 0.25 * -4 + 0.5 * -64 === -33); k('3527', 8000 + 11000 * 8.5 === 101500); k('5177', 5 * 30000 + 3 * 15000 === 195000)
mo('3494', (x) => (-1.5 * x) ** 2 * -4 * x ** 3, (x) => -9 * x ** 5); mo('4410', (x) => x ** 5 - 2 * x ** 4 + 4 * x ** 3 - x ** 5 - 3 * x ** 3 + 2 * x - 5, (x) => -2 * x ** 4 + x ** 3 + 2 * x - 5); k('3487', -1 - 3 + 5 - 2 === -1); k('4360', 16 - 40 + 8 - 5 === -21)
k('5774', gan(-2 / 3 * 4.5 + 3, 0)); k('5776', gan(27 * (-1 / 3) ** 5 + 1 / 9, 0)); k('3508', [5, 7].every((x) => x * x - 12 * x + 35 === 0)); mo('3290', (x) => 6 - 2 * x + x ** 4 - 2 * x * x + 3 * x + 2 * x * x - x, (x) => x ** 4 + 6)
mo('4411', (x) => 5 * x ** 3 + 3 * x * x - 2 * x + 1 - 2 * x ** 3 + 5 * x - 4, (x) => 3 * x ** 3 + 3 * x * x + 3 * x - 3); mo('4286', (x) => 3 * x * x + 2 * x - 5 - (2 * x * x - 3 * x + 9), (x) => x * x + 5 * x - 14); mo('3089', (x) => x ** 3 + 2 * x * x - 2 * x + 5 - (6 * x * x - 3 * x), (x) => x ** 3 - 4 * x * x + x + 5)
mo('3498', (x) => 7 * x ** 3 - 2 * x * x + 8 * x + 4 + (-7 * x ** 3 + 5 * x * x - 10 * x - 4), (x) => 3 * x * x - 2 * x); mo('3499', (y) => -5 * y ** 4 + 2 * y ** 3 - 13 * y * y + 2 * y + 11 - (-5 * y ** 4 - 4 * y * y + 2 * y + 7), (y) => 2 * y ** 3 - 9 * y * y + 4)
mo('3514', (x) => (4 * x - 3) * (x + 2), (x) => 4 * x * x + 5 * x - 6); mo('5254', (x) => (x + 3) * (2 * x * x - x + 5), (x) => 2 * x ** 3 + 5 * x * x + 2 * x + 15); mo('5757', (x) => (x + 2) * (x - 1) - x * (2 * x - 5), (x) => -x * x + 6 * x - 2); mo('3124', (x) => 2 * x * (x - 3) + (x + 2) * (-2 * x + 5), (x) => -5 * x + 10); mo('hbt23c-008', (x) => (x + 1) * (x - 2) - x * (x + 2) + 3 * x, () => -2)
k('4291', 5 * 2 - 4 * -3 === 22); k('3239', (-30) * (729 - 81 + 9) + -27 * (5 - 729) === 6 * -27); mo('3123', (x) => (9 * x ** 4 - 12 * x ** 3 + 6 * x * x) / (-3 * x * x), (x) => -3 * x * x + 4 * x - 2); mo('4242', (x) => x ** 3 - x * x - 5 * x - 3, (x) => (x - 3) * (x * x + 2 * x + 1)); mo('3187', (x) => x ** 3 - x * x - 5 * x + 4, (x) => (x - 3) * (x * x + 2 * x + 1) + 7)
mo('5778', (x) => (6 * x ** 3 + 4 * x * x - 6 * x) / (2 * x) + (2 * x - 1) * (x * x + 5), (x) => 2 * x ** 3 + 2 * x * x + 12 * x - 8); { const x = 5 / 8; k('3176', gan((4 * x ** 3 - 2 * x * x + 3 * x) / (2 * x) - (x - 1) * (2 * x - 3), 1)) } mo('3363', (x) => (2 * x + 7 + x + 5) * x / 2, (x) => 1.5 * x * x + 6 * x); mo('3353', (x) => 4 * x * x + 4 * x - 3, (x) => (2 * x - 1) * (2 * x + 3))
{ const f = (x) => -x * x + 6 * x + 2; k('3280', f(0) === 2 && f(1) === 7 && f(-2) === -14) } { const f = (x) => x * x - 7 * x + 12; k('3385', f(0) === 12 && f(1) === 6 && f(2) === 2 && f(3) === 0) } { const f = (x) => x * x + 2 * x; k('4015', f(0) === 0 && f(-2) === 0) } k('3481', gan(0.6 * 4 - 2.4, 0) && gan(0.6 + 2.4, 3))
mo('3282', (x) => -3 * x ** 3 + 4 * x * (x * x - 1) + 8, (x) => x ** 3 - 4 * x + 11 - 3); k('4361', -16 - 12 - 2 + 30 === 0); k('3147', gan(1 - 9 + 11 - 1, 2))
{ let c = 9n ** 14n; for (let i = 13n; i >= 0n; i--) c += (i % 2n ? -10n : 10n) * 9n ** i; k('hbt23c-011 = ' + c, c === 1n) } k('3373', (-5n) ** 15n + 5n * (-5n) ** 14n + 3n * -125n - 24n === -399n)
{ const b = [1]; let P = [1]; const nh = (u, v) => { const o = Array(u.length + v.length - 1).fill(0); u.forEach((p, i) => v.forEach((q, j) => (o[i + j] += p * q))); return o }; P = nh(nh([2, 1], [2, 1]), [3, 0, -4, -1, 1]); k('3279 ' + P, P[0] === 12 && P.filter((_, i) => i % 2 === 0).reduce((u, v) => u + v) === -4) }
mo('3298', (x) => (x * x + x) / 2 - ((x - 1) ** 2 + x - 1) / 2, (x) => x); { const P = (x) => x * x + x - 2; mo('3283', (x) => 4 * P(x) - P(2 * x - 1), (x) => 6 * x - 6) } k('3365', Array.from({ length: 401 }, (_, i) => i - 200).filter((n) => n !== 1 && (10 * n * n + n - 10) % (n - 1) === 0).join() === '0,2')
{ let a = 0, b = 0; for (let i = 0; i <= 2026; i++) i % 2 ? a++ : b++; k('3346', a === 1013 && b === 1014) } k('3285', Array.from({ length: 99 }, (_, i) => i * i % 3).every((r) => r !== 2))
const de = (n, f) => Array.from({ length: n }, (_, i) => i + 1).filter(f).length, cap = (f) => { let n = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (f(a, b)) n++; return n / 36 }, nt = (n) => n > 1 && Array.from({ length: n - 2 }, (_, i) => i + 2).every((q) => n % q)
k('2686', de(12, nt) === 5); k('3157', 9 - 3 === 6); k('3112', de(6, (x) => 5 % x === 0) === 2 && de(6, (x) => x % 2 === 0 && x % 4) === 2); k('3185', de(10, nt) === 4); k('5739', de(20, (x) => x % 2 === 1 && x % 3 === 1) === 4); k('2687', 15 / 40 === 0.375); k('3148', de(2025, (x) => x % 12 === 0 && x % 15 === 0 && x % 36 === 0) + 1 === 12)
k('2313', gan(cap((a, b) => a - b === 3), 1 / 12)); k('Bài7b', gan(cap((a, b) => (a * b) % 2 === 0), 3 / 4)); { let n = 0, t = 0, e = 0, w = 0; for (let i = 1; i <= 7; i++) for (let j = i + 1; j <= 7; j++) { t++; if (j <= 4) n++ } for (let i = 1; i <= 6; i++) for (let j = i + 1; j <= 6; j++) { w++; if (i * j === 4) e++ } k('2641', gan(n / t, 2 / 7)); k('Bài5e', gan(e / w, 1 / 15)) }
const pt = (a, b) => ((b - a) / a) * 100, cong = (...x) => x.reduce((u, v) => u + v)
k('nt24-025', cong(3, 1, 5, 8, 6, 12, 6, 2) === 43 && cong(8, 6, 12, 6, 2) === 34); k('4047', 450 * 0.3 === 135); k('4065', cong(8, 10, 15, 22, 27, 30) === 112 && cong(12, 15, 14, 20, 31, 35) === 127 && pt(12, 15) === 25); k('4045', Math.round(cong(73, 58, 98, 205, 136, 87) / 6) === 110 && Math.round(pt(98, 205)) === 109)
k('2291', gan(240 * (100 - 10 - 45 - 15) / 100, 72)); k('4029', gan(180 * (100 - 20 - 25 - 15) / 100, 72)); k('4064', gan(120 / 0.6 * 0.25, 50) && gan(120 / 0.6 * 0.15, 30))
console.log('Đáp số:', D.filter((d) => d[1]).length + '/' + D.length + ' đúng', D.filter((d) => !d[1]).map((d) => '✗ ' + d[0]).join(' · ')); process.exitCode = sai.length || D.some((d) => !d[1]) ? 1 : 0
