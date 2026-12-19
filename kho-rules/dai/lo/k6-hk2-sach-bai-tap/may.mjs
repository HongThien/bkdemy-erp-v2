// Máy chọn SƠ BỘ câu cho sách bài tập Đại 6 HK2 + tính thử đáp số, in ra để người đọc duyệt. Danh sách chốt nằm ở chon.mjs. Chỉ đọc tệp.
// node …/may.mjs <số phần> [từ nhóm] [đến nhóm]   ·   XEM=1 … thì in câu ĐÃ CHỌN trong chon.mjs thay vì chọn lại
import { pathToFileURL } from 'node:url'
import { CAY, CAU, sachDe, ghep } from '../k6-hk2-so-tay/ghep.mjs'
export const SO_CAU = Object.fromEntries('1.1.1 26,1.1.2 7,1.2.1 9,1.2.2 16,1.2.3 8,1.2.4 1,1.3.1 28,1.3.2 3,1.4.1 8,1.4.2 12,1.4.3 4,1.4.4 12,1.5.1 9,1.5.2 14,1.5.3 9,1.6.1 14,1.6.2 8,1.6.3 10,1.6.4 8,1.7.1 16,1.7.2 16,1.8.1 16,1.8.2 14,1.8.3 12,1.9.1 26,1.10.1 14,1.10.2 9,1.10.3 9,1.11.1 30,1.12.1 8,1.12.2 14,1.12.3 8,1.12.4 10,1.12.5 12,1.13.1 24,1.14.1 24,1.15.1 24,1.16.1 14,1.16.2 10,1.16.3 14,1.16.4 8,1.16.5 14,1.17.1 12,1.17.2 9,1.17.3 8,1.17.4 5,1.17.5 1,1.17.6 12,1.17.7 10,1.17.8 8,1.17.9 4,1.17.10 8,1.18.1 5,1.18.2 8,1.19.1 10,1.19.2 2,1.19.3 14,1.19.4 10,1.20.1 18,1.20.2 13,1.22.1 30,2.1.1 30,2.2.1 10,2.2.2 16,2.3.1 18,2.3.2 14,2.4.1 16,2.4.2 14,2.5.1 15,2.6.1 14,2.6.2 7,2.6.3 12,2.6.4 16,2.7.1 30,2.8.1 20,2.8.2 10,2.9.1 8,2.9.2 7,2.10.1 20,2.10.2 12,2.11.1 32,2.12.1 9,2.12.2 8,2.13.1 18,2.13.2 12,2.13.3 12,2.13.4 3,2.13.5 8,3.1.1 22,3.1.2 22,3.2.1 36'.split(',').map((s) => s.split(' ')))
// câu người đọc đã loại: đề sai, không phương án đúng, thiếu bảng/hình, trùng ý câu khác
export const BO = new Set('B081-06.001 g181.2 n21.46 g147.4 g002.5 g010.1 n06.5 B085-05.048 g200.7 g210.17 vLS02.15 n23.29 n22.68 n31.62 B085-05.057 n33.88 n22.72 vNBK02.71 n36.42 n07.16 g228.17 n26.56 n32.53 B085-07.192 B085-07.198 g147.15 n29.41 vNL02.3 n22.4 n28.17 vLS02.14 B082-04.008 B082-09.013 B081-09.012 B082-08.010 xAMS.2 d146.15 B085-07.116 B085-07.115 n18.70 n18.71 n18.75 n18.76 B081-11.001 B082-08.001 B081-11.003 B082-10.002 B082-09.004 B081-09.003 B081-09.001 B081-06.004 B082-07.005 B086-04.048 xVP.2 B082-08.009 B082-09.018 xNBK.1 B082-07.016 B085-08.016 B082-12.012 B085-05.046 B081-09.011 n21.98 pt001.101 n18.51 g135.5 n18.50 c097.17'.split(' '))
const TT = new Map(CAY.map((d, i) => [d.ma, i]))
export const MAU = new Set(ghep().dung.map((d) => d.ma))
export const dangCuoi = (q) => CAY[Math.max(...q.dangs.map((m) => TT.get(m)))]
// ── tính thử
export const raJs = (t) => {
  let s = t.replace(/\\left|\\right|[;.,]\s*$|\\bigl|\\bigr/g, '').replace(/\\,/g, '').replace(/\{,\}/g, '_').replace(/\\%/g, '%').replace(/\\cdot|\\times/g, '.').replace(/\\[td]?frac/g, '\\dfrac').replace(/\[/g, '(').replace(/\]/g, ')').replace(/\\([{}])/g, (m, c) => (c === '{' ? '(' : ')'))
  if (/\\(?!dfrac)|…|\||\.\.\./.test(s) || /^\s*$/.test(s)) return null
  const khop = (i) => { let d = 0; for (let j = i; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) return j } return -1 }
  for (let i; (i = s.search(/\\dfrac/)) >= 0;) { const a = s.indexOf('{', i), b = khop(a), c = b + 1, d = khop(c); if (a < 0 || b < 0 || s[c] !== '{' || d < 0) return null; const hon = /\d$/.test(s.slice(0, i).trim()); s = s.slice(0, i).trimEnd() + (hon ? '§' : '') + '((' + s.slice(a + 1, b) + ')/(' + s.slice(c + 1, d) + '))' + s.slice(d + 1) }
  s = s.replace(/(\d+)§(\(\(\d+\)\/\(\d+\)\))/g, '($1+$2)').replace(/\^\{([^}]*)\}/g, '^($1)').replace(/\s+/g, '').replace(/:/g, '/').replace(/\./g, '*').replace(/[_,]/g, '.').replace(/(\d+(?:\.\d+)?)%/g, '($1/100)').replace(/[{}]/g, '')
  if (/[^0-9a-zA-Z+\-*/^().]/.test(s) || s === '') return null
  s = s.replace(/([0-9a-zA-Z)])(?=[a-zA-Z(])/g, '$1*').replace(/\)(?=[0-9])/g, ')*').replace(/\^/g, '**')
  return s.replace(/(^|[(+\-*/])-([0-9a-zA-Z]+|\([^()]*\))\*\*/g, '$1-1*$2**')
}
const tinh = (j) => { try { return /[a-z]/i.test(j) ? NaN : Function('return ' + j)() } catch { return NaN } }
export const ps = (v) => { if (!isFinite(v)) return 'x'; for (let m = 1; m < 20000; m++) if (Math.abs(v * m - Math.round(v * m)) < 1e-8 * Math.max(1, Math.abs(v * m))) return Math.round(v * m) + (m > 1 ? '/' + m : ''); return v.toPrecision(6) }
export const nghiem = (a, b) => { let h; try { h = Function('x', `return (${a})-(${b})`) } catch { return null } const o = new Set(), B = 1 / 8; for (let x = -400.0137; x < 400; x += B) { const p = h(x), q = h(x + B); if (!isFinite(p * q) || p * q > 0) continue; let l = x, r = x + B; for (let i = 0; i < 60; i++) { const g = (l + r) / 2; h(l) * h(g) <= 0 ? (r = g) : (l = g) } if (Math.abs(h(l)) < 1e-6) o.add(ps(+l.toFixed(10))) } return [...o] }
export const thuDap = (de) => {
  const [than, ...pa] = de.split(/\n(?=[A-D]\. )/), ra = []
  for (const [, m] of than.matchAll(/\$([^$]*)\$/g)) {
    const v = m.split('=').map(raJs); if (v.some((x) => !x)) continue
    if (v.length === 2 && v.some((x) => /x/.test(x)) && !v.some((x) => /[a-wyzA-Z]/.test(x))) ra.push('x=' + (nghiem(...v)?.join(' | ') ?? '?'))
    else if (/[+*/-]/.test(v.at(-1).replace(/^-|^\(\(-?\d+\)\/\(-?\d+\)\)$/g, '')) && !/[a-z]/i.test(v.at(-1))) ra.push(ps(tinh(v.at(-1))))
  }
  let chon = ''; if (pa.length === 4 && ra.length) { const c = ra.at(-1).replace('x=', ''), g = pa.map((p) => { const t = p.slice(3).match(/\$([^$]*)\$/)?.[1], j = t && raJs(t.split('=').pop()); return j ? ps(tinh(j)) : '' }); chon = g.map((x, i) => (x === c ? 'ABCD'[i] : '')).join('') || '?' }
  return { ra, chon }
}
// ── chọn sơ bộ
const bieu = (s) => [...s.split(/\n(?=[A-D]\. )/)[0].matchAll(/\$([^$]*)\$/g)].map((m) => m[1].replace(/\\left|\\right|\\,|\s|^[A-Z]=|[.,;]$/g, '')).filter((x) => /[+\-:.=]|dfrac.*dfrac/.test(x)).join('|')
const khuon = (s) => s.replace(/\{,\}/g, ',').replace(/\d+(,\d+)?/g, '#').replace(/^[^$]*\$/, '$').replace(/\s+/g, '')
const chuM = (s) => new Set((s.toLowerCase().replace(/\$[^$]*\$/g, ' ').match(/[\p{L}]{2,}/gu) ?? []))
const giong = (a, b) => { if (a.size < 12 || b.size < 12) return 0; let n = 0; for (const x of a) if (b.has(x)) n++; return n / Math.min(a.size, b.size) }
const de = new Map(); export const deSach = (id) => { if (!de.has(id)) de.set(id, sachDe(CAU.get(id).de, id)); return de.get(id) }
const tn = (s) => /\nB\. /.test(s)
export const chonMay = () => {
  const ra = {}, daBieu = new Set([...MAU].map((m) => bieu(deSach(m))).filter((b) => b.length > 8))
  for (const d of CAY) {
    const n = +(SO_CAU[d.so] ?? 0), hop = [...CAU.values()].filter((q) => dangCuoi(q) === d && !BO.has(q.id) && !MAU.has(q.id) && !q.hinh && !/\[\?\]|\?\?|hình (vẽ|bên|dưới|sau)|như hình|biểu đồ (sau|dưới|bên)/i.test(q.de) && q.de.length < 900)
    const diem = (q) => (q.loai === 'DE' ? 4 : 0) + (q.chac === 'chac' ? 3 : 0) + Math.min(q.nguon_ds?.length ?? 1, 4) + (q.dap_an ? 1 : 0)
    hop.sort((a, b) => diem(b) - diem(a)); const lay = [], k = new Map(), chu = []; let soTN = 0
    for (const vong of [1, 2]) for (const q of hop) { // vòng 1: mỗi khuôn một câu; vòng 2: cho câu thứ hai cùng khuôn
      if (lay.length >= n) break; if (lay.includes(q)) continue
      const s = deSach(q.id), b = bieu(s), kh = khuon(s), w = chuM(s)
      if ((b.length > 8 && daBieu.has(b)) || (k.get(kh) ?? 0) >= vong || chu.some((c) => giong(c, w) > 0.82) || (tn(s) && soTN >= n * 0.45 && vong === 1)) continue
      lay.push(q); if (tn(s)) soTN++; if (b.length > 8) daBieu.add(b); k.set(kh, (k.get(kh) ?? 0) + 1); chu.push(w)
    }
    const dai = (q) => deSach(q.id).replace(/\\[a-zA-Z]+|[${}\\]/g, '').length
    ra[d.so] = lay.sort((a, b) => tn(deSach(b.id)) - tn(deSach(a.id)) || dai(a) - dai(b)).map((q) => q.id)
  }
  return ra
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [, , p, tu = '0.0', den = '9.99'] = process.argv, v = (s) => s.split('.').map(Number).reduce((a, x) => a * 100 + x, 0)
  const CHON = process.env.XEM ? (await import('./chon.mjs')).CHON : chonMay(); let tong = 0
  for (const d of CAY) { const l = Array.isArray(CHON[d.so]) ? CHON[d.so] : (CHON[d.so] ?? '').split(' ').filter(Boolean); tong += l.length; if (d.phan != p || v(d.nso) < v(tu) || v(d.nso) > v(den)) continue
    console.log(`\n== ${d.so} ${d.ten} · ${l.length}`); for (const id of l) { const q = CAU.get(id), s = deSach(id), { ra, chon } = thuDap(s), da = (q.dap_an ?? '').trim(); console.log(`${id}${q.chac === 'chac' ? '' : '~'}: ${s.replace(/\n/g, ' / ').replace(/\\dfrac\{([^{}]*)\}\{([^{}]*)\}/g, (m, a, b) => `(${a}/${b})`).replace(/\\left|\\right/g, '').replace(/\{,\}/g, ',')}${ra.length ? ' ⇒ ' + ra.join(' ; ') : ''}${/^[A-D]$/.test(da) ? ` ⟦${da}${chon ? (chon === da ? '✔' : ' máy ' + chon) : ''}⟧` : da ? ` ⟦${da.slice(0, 30).replace(/\n/g, ' ')}⟧` : ''}`) } }
  console.log('\nTổng cả sách', tong)
}
