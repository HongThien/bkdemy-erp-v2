// Phép thử máy cho PHẦN 4 (xác suất): LIỆT KÊ hết các kết quả rồi đếm, so với dap_an trong chon-p4.json.
// Chạy: node kho-rules/dai/lo/k9-hk2-sach-bai-tap/thu-p4.mjs
import fs from 'node:fs'
const U = (f) => new URL(f, import.meta.url)
const J = JSON.parse(fs.readFileSync(U('chon-p4.json'), 'utf8'))
const UV = fs.readFileSync(U('ung-vien-4.txt'), 'utf8').split(/\r?\n/)
const goc = (ma) => { const i = UV.findIndex((l) => l.startsWith('@' + ma + ' ')); let j = i + 1; while (j < UV.length && !/^(@|====|####)/.test(UV[j])) j++; return UV.slice(i + 1, j).join('\n') }
const G = (ma) => J.de[ma] ?? goc(ma)
const DA = (ma) => J.dap_an[ma]
const gcd = (a, b) => (b ? gcd(b, a % b) : a)
const F = (n, d) => { const g = gcd(n, d); return d / g === 1 ? String(n / g) : `\\dfrac{${n / g}}{${d / g}}` }
const nz = (s) => String(s).replace(/\$|\s/g, '')
const cnt = (a, p) => a.filter(p).length
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i)
const prod = (...L) => L.reduce((A, l) => A.flatMap((x) => l.map((y) => [...x, y])), [[]])
const comb2 = (a) => a.flatMap((x, i) => a.slice(i + 1).map((y) => [x, y]))
const comb3 = (a) => a.flatMap((x, i) => comb2(a.slice(i + 1)).map(([y, z]) => [x, y, z]))
const perm = (a) => (a.length <= 1 ? [a] : a.flatMap((x, i) => perm([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p])))
const prime = (n) => n > 1 && range(2, Math.floor(Math.sqrt(n))).every((d) => n % d)
const sq = (n) => Number.isInteger(Math.sqrt(n))
const tkn = (ma, ...t) => { const d = nz(DA(ma)); const sai = t.filter((x) => !d.includes(nz(x))); return sai.length ? 'thiếu ' + sai.join(' | ') + ' trong "' + DA(ma) + '"' : null }
const P = (a, p) => F(cnt(a, p), a.length)
const nums = (ma) => G(ma).split('\n').filter((l) => l.startsWith('|')).flatMap((l) => l.split('|').slice(1, -1).map((s) => s.trim())).filter((s) => s !== '' && !isNaN(Number(s.replace(',', '.')))).map((s) => Number(s.replace(',', '.')))
const opts = (ma) => J.lua_chon[ma] ?? goc(ma).match(/⟦([\s\S]*?)⟧/)[1].split(' | ').map((s) => s.replace(/^[A-D]\.\s*/, ''))
// MCQ: chỉ đúng MỘT phương án chứa giá trị, và đó là chữ cái trong dap_an
const tn = (ma, val) => { const o = opts(ma).map((x) => nz(x).includes(nz(val))); if (o.filter(Boolean).length !== 1) return `phương án chứa ${val}: ${o.map((b, i) => (b ? 'ABCD'[i] : '')).join('')}`; return 'ABCD'[o.indexOf(true)] === DA(ma) ? null : `máy chọn ${'ABCD'[o.indexOf(true)]}, ghi ${DA(ma)}` }

const T = {}
// ---------- 4.1.1
T['4185'] = () => { const w = prod(['S', 'N'], ['S', 'N']).map((x) => x.join('')); const A = w.filter((x) => x === 'NN'), B = w.filter((x) => x.includes('S') && x.includes('N')), C = w.filter((x) => x.includes('S')); return tkn('4185', `\\{${w.join(';')}\\}`, `${w.length}phầntử`, `A=\\{${A.join(';')}\\}`, `B=\\{${B.join(';')}\\}`, `C=\\{${C.join(';')}\\}`) }
T['3526'] = () => { const w = range(1, 6); return tkn('3526', `\\{${w.join(';')}\\}`, `${w.length}phầntử`, P(w, (x) => x % 2)) }
T['2483'] = () => { const w = range(1, 6); return tkn('2483', `\\{${w.join(';')}\\}`, P(w, prime)) }
T['2539'] = () => { const w = range(1, 12); return tkn('2539', `\\{1;2;3;\\ldots;12\\}`, P(w, (x) => x % 3 === 0), P(w, prime)) }
T['dc10.62'] = () => { const w = prod(['AA', 'Aa'], ['BB', 'Bb', 'bB', 'bb']); return tkn('dc10.62', ...w.map(([a, b]) => `(${a};${b})`), `${w.length}phầntử`) }
// ---------- 4.1.2
T['3961'] = () => tn('3961', '\\dfrac{' + cnt(range(1, 100), (x) => x % 3 === 0) + '}{100}')
T['3949'] = () => { const n = cnt(range(0, 9999), (x) => x > 9000); return tn('3949', `\\dfrac{${n}}{10000}`) }
T['3920'] = () => { const q = [['Đức', 5, 0], ['Ai Cập', 7, 0], ['Hoa Kỳ', 8, 0], ['Singapore', 9, 1]]; const tot = q.reduce((s, x) => s + x[1], 0); const k = q.filter((x) => x[2]).reduce((s, x) => s + x[1], 0); return tot === 29 && tn('3920', `\\dfrac{${k}}{29}`) }
T['3566'] = () => tkn('3566', P(range(1, 24), sq))
T['3590'] = () => { const w = range(10, 39).filter((x) => x % 2); return tkn('3590', P(w, (x) => x % 3 === 0)) }
T['4153'] = () => tkn('4153', P(range(1, 20), (x) => 20 % x === 0))
T['3792'] = () => { const m = 30 / 40, h = 50 / 70; return m > h && tkn('3792', 'Minh', F(30, 40), F(50, 70)) }
T['4007'] = () => { const n = 13 + 10, N = 13 + 10 + 80; return tkn('4007', F(n, N), (n / N).toFixed(2).replace('.', '{,}')) }
T['4099'] = () => tkn('4099', P(range(50, 99), (x) => x % 7 === 1))
T['4288'] = () => tkn('4288', P(range(1, 52), (x) => x > 19 && x < 51))
T['2495'] = () => { const w = range(1, 60); return tkn('2495', `a)${P(w, (x) => x < 31)}`, `b)${P(w, (x) => x % 8 === 5)}`) }
T['3745'] = () => { const w = range(1, 200).map((x) => String(x).padStart(3, '0')); return tkn('3745', P(w, (s) => [...s].reduce((p, c) => p * Number(c), 1) === 3)) }
// ---------- 4.1.3
T['dc13.6'] = () => { const [a, b, c] = nums('dc13.6'); const N = nums('dc13.6').slice(-3); const n = N.reduce((x, y) => x + y, 0); return n === 100 && tkn('dc13.6', `P(A)=${(N[0] / n).toFixed(2).replace('.', '{,}')}`, `P(B)=${(N[1] / n).toFixed(2).replace('.', '{,}')}`, `P(C)=${(N[2] / n).toFixed(2).replace('.', '{,}')}`) }
T['3814'] = () => { const n = [24, 32, 36, 38, 30]; return n.reduce((x, y) => x + y, 0) === 160 && tkn('3814', F(n[4], 160)) }
T['ks16905.3'] = () => { const a = nums('ks16905.3'); return a.length === 20 && tkn('ks16905.3', P(a, (x) => x >= 115 && x <= 130)) }
T['3951'] = () => { const a = nums('3951'); return a.length === 40 && tkn('3951', `a)${P(a, (x) => x === 15)}`, `b)${P(a, (x) => x > 15)}`) }
T['ks19908.1'] = () => { const n = [8, 17, 12, 5]; const x = 150 - n.reduce((s, y) => s + y, 0); return tkn('ks19908.1', `Tầnsố${x}`, `${x / 1.5}\\%`, F(n[2] + n[3], 150)) }
T['2498'] = () => { const n = [3, 5, 6, 7, 9, 10]; const N = n.reduce((s, y) => s + y, 0); return tkn('2498', `a)${N}`, n.map((x) => `${String(x / N * 100).replace('.', '{,}')}\\%`).join(';'), F(n[0] + n[1], N)) }
T['2463'] = () => { const v = nums('2463').slice(0, 40); const g = (a, b) => cnt(v, (x) => x >= a && x < b); return v.length === 40 && tkn('2463', `S:${g(146, 152)}(${g(146, 152) / 0.4}\\%)`, `M:${g(152, 158)}(${g(152, 158) / 0.4}\\%)`, `L:${g(158, 164)}(${g(158, 164) / 0.4}\\%)`, `XL:${g(164, 171)}(${g(164, 171) / 0.4}\\%)`, F(cnt(v, (x) => x >= 158), 40)) }
const nam = [3, 8, 6, 9], nu = [4, 5, 4, 7]
T['dc10.65'] = () => { const N = [...nam, ...nu].reduce((s, x) => s + x, 0); return tkn('dc10.65', `a)${F(nu[3], N)}`, `b)${F(nam[0] + nu[0], N)}`, `c)${F(nam[1] + nam[2], N)}`) }
T['dc17.3'] = () => { const a = [7, 9, 9, 9], b = [9, 7, 8, 8]; const N = [...a, ...b].reduce((s, x) => s + x, 0); const S = (l) => l.reduce((s, x) => s + x, 0); return tkn('dc17.3', `P(A)=${F(S(a), N)}`, `P(B)=${F(a[0] + b[0], N)}`, `P(C)=${F(S(b.slice(0, 3)), N)}`) }
T['dc05.1'] = () => { const hi = [36, 35, 36, 35, 37, 36, 34], lo = [26, 24, 27, 25, 25, 22, 23]; const bd = hi.map((x, i) => x - lo[i]); const k = bd.indexOf(Math.max(...bd)); return tkn('dc05.1', `Thứ${k + 2}`, `${bd[k]}^\\circ`, `P(A)=${F(cnt(hi, (x) => x <= 35), 7)}`, `P(B)=${F(cnt(bd, (x) => x < 12), 7)}`) }
// ---------- 4.1.4
T['dc10.10'] = () => { const w = perm(['x', 'd', 't']); return tn('dc10.10', P(w, (p) => p[2] === 'x')) }
T['4160'] = () => { const w = perm(['V', 'B', 'A']); return tkn('4160', P(w, (p) => Math.abs(p.indexOf('B') - p.indexOf('A')) === 1)) }
T['4023'] = () => tkn('4023', P(prod(range(1, 6), range(1, 6)), ([a, b]) => a + b > 8))
T['4146'] = () => tkn('4146', P(prod(range(1, 6), range(1, 6)), ([a, b]) => a * b < a + b))
T['dc21.13'] = () => tkn('dc21.13', P(comb3([2, 4, 6, 8, 10]), ([a, b, c]) => a + b > c))
T['3982'] = () => tkn('3982', P(prod([1, 2, 3], [1, 2, 3], [1, 2, 3]), (x) => new Set(x).size === 3))
T['3995'] = () => tkn('3995', P(prod([0, 1, 2], [0, 1, 2], [0, 1, 2], [0, 1, 2]), ([a, b, c, d]) => a !== b && b !== c && c !== d && d !== a))
T['dc21.14'] = () => { const w = prod(['S', 'N'], [1, 2, 3, 4, 5]); return tkn('dc21.14', `P(E)=${P(w, ([, k]) => k % 2)}`, `P(F)=${P(w, ([c, k]) => k % 2 === 0 && c === 'S')}`, `P(G)=${P(w, ([c, k]) => k === 5 || c === 'N')}`) }
T['dc11.3'] = () => { const w = prod([5, 6, 7, 8, 9, 10], [4, 5, 7, 8, 9, 11]); return tkn('dc11.3', `a)${P(w, ([a, b]) => a > b)}`, `b)${P(w, ([a, b]) => a < b)}`, `c)${P(w, ([a, b]) => a === b)}`) }
T['3894'] = () => tkn('3894', P(prod([1, 2, 3], [2, 4, 6, 8], [1, 3, 5, 7, 9, 11]), (x) => (x[0] + x[1] + x[2]) % 2 === 1))
T['3820'] = () => { const the = range(1, 10).flatMap((n) => range(1, 4).map((k) => n)); return tkn('3820', P(comb2(the.map((x, i) => [x, i])), ([a, b]) => a[0] === b[0])) }
T['2680'] = () => { const w = prod([-1, 1], [-1, 1], [-1, 1]); const dich = (p) => { let x = 4; for (let i = 0; i < p.length; i++) { x += p[i]; if (x === 1 || x === 7) return i === p.length - 1 } return false }; return tkn('2680', P(w, dich)) }
// ---------- 4.1.5
T['dc10.27'] = () => { const t = range(0, 200).filter((x) => 5 / (5 + x) === 0.25); return t.length === 1 && tkn('dc10.27', `${t[0]}quả`) }
T['3865'] = () => { const x = range(0, 500).filter((v) => v / (30 + v) === 0.4); return x.length === 1 && tkn('3865', `${x[0]}viên`) }
T['dc21.10'] = () => { const r = range(0, 48).filter((d) => Math.abs(d / 48 - 0.92 * (48 - d) / 48) < 1e-12); return r.length === 1 && tkn('dc21.10', `${r[0]}viênbiđỏ`, `${48 - r[0]}viênbixanh`) }
T['2652'] = () => { const r = range(0, 36).filter((d) => d === 2 * (36 - d)); return r.length === 1 && tkn('2652', `a)${P(range(1, 36), (x) => x % 4 === 0)}`, `${r[0]}quảbóngđỏ`, `${36 - r[0]}quảbóngxanh`) }
// ---------- tổng hợp
T['3859'] = () => { const w = range(41, 99); return tkn('3859', `${w.length}kếtquả`, `a)${P(w, (x) => Math.floor(x / 10) + (x % 10) === 9)}`, `b)${P(w, (x) => x % 2 === 1)}`) }
T['2671'] = () => { const w = range(12, 17); const b = cnt(w, (x) => x % 3 === 2); return tkn('2671', `a)${P(w, (x) => 24 % x === 0)}`, `b)${P(w, (x) => x % 3 === 2)}`, `${120 * b / 6}lần`) }
T['dc21.11'] = () => { const q = ['c', 'c', 'c', 'h', 'h', 'd', 'd', 'd', 'd', 'd'], t = ['c', 'c', 'u', 'u', 'u', 'u', 'u', 's', 's', 's', 's']; return q.length === 10 && t.length === 11 && tkn('dc21.11', `P(A)=${P(q, (x) => x === 'd')}`, `P(B)=${P(t, (x) => x === 'u')}`, `b)${P([...q, ...t], (x) => x === 'c')}`) }
T['3827'] = () => { const w = prod(range(1, 6), range(1, 6)); const v = [w.length === 12, cnt(w, ([a, b]) => (a === 1) !== (b === 1)) === 6, cnt(w, ([a, b]) => a + b === 13) === 0, F(cnt(w, ([a, b]) => (a * b) % 2 === 0), 36) === F(3, 4)]; return tkn('3827', ...v.map((b, i) => `${'abcd'[i]})${b ? 'Đúng' : 'Sai'}`)) }
T['3750'] = () => { const w = prod([3, 4, 5], [0, 1, 2]).map(([a, b]) => 10 * a + b); const v = [w.length === 9, cnt(w, (x) => x % 5 === 0) === 2, F(cnt(w, (x) => x > 35), w.length) === F(2, 3), F(cnt(w, (x) => x % 3 === 0), w.length) === F(1, 2)]; return tkn('3750', ...v.map((b, i) => `${'abcd'[i]})${b ? 'Đúng' : 'Sai'}`)) }
T['dc10.21'] = () => { const w = prod([1, 2, 3], [1, 2, 3, 4, 5]); const E = cnt(w, ([a, b]) => a * b === 6), Fv = cnt(w, ([a, b]) => a * b < 5); const v = [w.length === 8, E === 2, Fv - E === 5, F(Fv, w.length) === F(7, 8)]; return tkn('dc10.21', ...v.map((b, i) => `${'abcd'[i]})${b ? 'Đúng' : 'Sai'}`)) }
T['3756'] = () => { const w = range(200, 999); const v = [w.length === 801, F(cnt(w, (x) => x < 300), w.length) === F(1, 8), F(cnt(w, (x) => x % 4 === 0), w.length) === F(1, 4), F(cnt(w, (x) => x < 300 && x % 4 === 0), w.length) === F(1, 32)]; return tkn('3756', ...v.map((b, i) => `${'abcd'[i]})${b ? 'Đúng' : 'Sai'}`)) }
T['3901'] = () => { // a) đỏ / tổng; b) vét cạn: 123 viên, ít nhất 106 viên thuộc ba màu lớn, mỗi màu tối đa 35 ⇒ tối đa 105 < 106
  const tot = 800 + 700 + 508 + 17; if (tot !== 2025) return 'tổng khác 2025'
  const toiDaMoiMau = 35, nhoNhat = 123 - 17
  return nhoNhat > 3 * toiDaMoiMau && tkn('3901', `a)${F(800, 2025)}`, 'CM') }

const chon = Object.values(J.chon).flat().concat(J.tong[1])
let dat = 0, hong = [], khong = []
for (const ma of chon) {
  if (!T[ma]) { khong.push(ma); continue }
  let r; try { r = T[ma]() } catch (e) { r = 'lỗi: ' + e.message }
  if (r === null || r === true || r === undefined) dat++; else hong.push(ma + ' → ' + (r === false ? 'sai' : r))
}
const { VE } = await import('./ve-p4.mjs')
const thieuHinh = chon.filter((m) => (J.de[m] ?? '').includes('[[BĐ]]') && !VE[m])
const thua = Object.keys(VE).filter((m) => !(J.de[m] ?? '').includes('[[BĐ]]'))
console.log(`Đạt ${dat}/${chon.length} câu chọn; có phép thử ${chon.length - khong.length}`)
if (hong.length) console.log('HỎNG:\n' + hong.join('\n'))
if (khong.length) console.log('Không có phép thử:', khong.join(', '))
if (thieuHinh.length) console.log('Thiếu hình:', thieuHinh.join(', '))
if (thua.length) console.log('Hình thừa:', thua.join(', '))
