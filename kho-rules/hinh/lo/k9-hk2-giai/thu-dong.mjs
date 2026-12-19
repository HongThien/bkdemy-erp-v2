// Thử bằng SỐ mọi khẳng định trong $…$ của lời giải trên toạ độ hình: = < > ≤ ≥, ⊥, ∥, △ = △, △ ∽ △ (đúng thứ tự đỉnh). Trả { sai:[], dat, boQua }.
// Dòng giả định (phản chứng, điều kiện dấu bằng…) kết bằng ` %k` ⇒ không thử, nhưng được đếm.
import { s, dot, cr, d } from '../k9-hk2-vao-kho-2/may.mjs'
const G = 180 / Math.PI, DUNG = 1e-6
const goc = (a, b, c) => { const u = s(a, b), v = s(c, b); return Math.atan2(Math.abs(cr(u, v)), dot(u, v)) * G }
class La extends Error {}                                                    // không hiểu ⇒ bỏ qua, không phải sai
const D = String.raw`[A-Z](?:_\{?[12]\}?|'|)`, tenD = (t) => (t.match(new RegExp(D, 'g')) ?? []).map((c) => c.replace(/[_{}]/g, ''))
export function tinh(bt, P, R = 1) {                                          // → { v, n: bậc độ dài (0 = số/góc, 1 = độ dài, 2 = diện tích) }
  let x = bt.replace(/\\(left|right|,|;|!|quad|displaystyle)/g, ' ').replace(/\{,\}/g, '.').replace(/\^\{?\\circ\}?/g, ' ').replace(/\\(?:text|mathrm)\{[^}]*\}/g, (m) => { if (/cm|dm|\bm\b/.test(m)) return ' '; throw new La(m) }), i = 0
  const ws = () => { while (/\s/.test(x[i] ?? '')) i++ }, an = (r) => { ws(); const m = x.slice(i).match(r); if (!m || m.index) return null; i += m[0].length; return m }
  const diem = (t) => tenD(t).map((c) => { if (!P[c]) throw new La('điểm ' + c); return P[c] })
  const nhom = () => { if (an(/^\{/)) { const v = cong(); if (!an(/^\}/)) throw new La('{'); return v } const m = an(/^\d/); if (m) return { v: +m[0], n: 0 }; return don() }
  function don() {
    let m
    if ((m = an(/^\\d?frac/))) { const a = nhom(), b = nhom(); return { v: a.v / b.v, n: a.n - b.n } }
    if ((m = an(/^\\sqrt(?!\[)/))) { const a = nhom(); return { v: Math.sqrt(a.v), n: a.n / 2 } }
    if ((m = an(/^\\widehat\s*\{([^}]*(?:\{[12]\})?[^}]*)\}/))) { const q = diem(m[1]); if (q.length !== 3) throw new La('góc'); return { v: goc(...q), n: 0 } }
    if ((m = an(/^\\(sin|cos|tan|cot)/))) { const a = don(); const v = a.v / G; return { v: { sin: Math.sin(v), cos: Math.cos(v), tan: Math.tan(v), cot: 1 / Math.tan(v) }[m[1]], n: 0 } }
    if (an(/^\\pi/)) return { v: Math.PI, n: 0 }
    if ((m = an(/^\(/))) { const a = cong(); if (!an(/^\)/)) throw new La('('); return a }
    if ((m = an(/^S_\{?(?:\\triangle\s*)?((?:[A-Z]'?){3,})\}?/))) { const q = diem(m[1]); let t = 0; q.forEach((a, j) => { t += cr(a, q[(j + 1) % q.length]) }); return { v: Math.abs(t) / 2, n: 2 } }
    if ((m = an(new RegExp(`^(${D})(${D})(?!${D})`)))) { const [a, b] = diem(m[0]); return { v: d(a, b), n: 1 } }
    if (an(/^R(?![A-Z_'])/)) return { v: R, n: 1 }
    if ((m = an(/^\d+(?:\.\d+)?/))) return { v: +m[0], n: 0 }
    throw new La(x.slice(i, i + 12))
  }
  function mu() { let a = don(); ws(); if (an(/^\^/)) { const b = nhom(); a = { v: a.v ** b.v, n: a.n * b.v } } return a }
  function nhan() { let a = mu(); for (;;) { ws(); if (an(/^(?:\\cdot|\\times)/)) { const b = mu(); a = { v: a.v * b.v, n: a.n + b.n } } else if (an(/^:/)) { const b = mu(); a = { v: a.v / b.v, n: a.n - b.n } } else if (/^(?:\\d?frac|\\sqrt|\\pi|\\sin|\\cos|\\tan|\\widehat|\(|S_|[A-Z\d])/.test(x.slice(i))) { const b = mu(); a = { v: a.v * b.v, n: a.n + b.n } } else return a } }
  function cong() { let dau = an(/^-/) ? -1 : 1, a = nhan(); a = { v: a.v * dau, n: a.n }; for (let m; (m = an(/^[+-]/));) { const b = nhan(); if (a.n !== b.n && a.v && b.v) throw new La('cộng khác bậc'); a = { v: a.v + (m[0] === '+' ? b.v : -b.v), n: a.n } } return a }
  const kq = cong(); ws(); if (i < x.length) throw new La('thừa ' + x.slice(i, i + 12)); if (!Number.isFinite(kq.v)) throw new La('vô hạn'); return kq
}
const gan = (a, b) => Math.abs(a - b) <= DUNG * (1 + Math.abs(a) + Math.abs(b))
export function thuLoiGiai(chu, P, R = 1) {
  const sai = [], tiLe = []; let dat = 0, boQua = 0, mien = 0; const bq = []
  for (const dong of chu.split('\n')) {
    if (/%k\s*$/.test(dong)) { mien++; continue }
    for (const [, toan] of dong.matchAll(/\$([^$]*)\$/g)) for (const me of toan.split(/\\(?:Rightarrow|Leftrightarrow|quad)|[,;](?![^{]*\})/)) {
      const t = me.trim(); if (!t) continue
      let m
      const tg = (x) => { const q = tenD(x.replace(/\\triangle/g, '')).map((c) => { if (!P[c]) throw new La(c); return P[c] }); if (q.length !== 3) throw new La(x); return [d(q[1], q[2]), d(q[2], q[0]), d(q[0], q[1])] }
      const ghi = (ok, vs = '') => { if (ok) dat++; else sai.push(`${t}${vs}  ← ${dong.trim().slice(0, 90)}`) }
      try {
        if (/\\backsim|\\sim/.test(t)) { const q = t.split(/\\backsim|\\sim/).map(tg); for (const z of q.slice(1)) ghi(gan(z[0] / q[0][0], z[1] / q[0][1]) && gan(z[0] / q[0][0], z[2] / q[0][2])) }
        else if (/^\\triangle[^=]*=\s*\\triangle/.test(t)) { const q = t.split('=').map(tg); for (const z of q.slice(1)) ghi(z.every((v, j) => gan(v, q[0][j]))) }
        else if ((m = t.match(new RegExp(`^((?:${D}){2})\\s*((?:\\\\(?:parallel|perp)\\s*(?:${D}){2}\\s*)+)$`)))) { let tr = m[1]; for (const [, o, x] of m[2].matchAll(new RegExp(`\\\\(parallel|perp)\\s*((?:${D}){2})`, 'g'))) { const [a, b, c, e] = [...tenD(tr), ...tenD(x)].map((c) => { if (!P[c]) throw new La(c); return P[c] }), u = s(b, a), v = s(e, c), l = Math.hypot(...u) * Math.hypot(...v); ghi(Math.abs(o === 'perp' ? dot(u, v) : cr(u, v)) / l < DUNG); tr = x } }
        else if (/[=<>]|\\[lg]e(?:qslant|q)?(?![a-z])/.test(t)) {
          const ve = t.split(/(=|<|>|\\leqslant|\\geqslant|\\leq?(?![a-z])|\\geq?(?![a-z]))/), gt = []
          for (let i = 0; i < ve.length; i += 2) try { gt[i] = tinh(ve[i].trim(), P, R) } catch (e) { if (!(e instanceof La)) throw e; boQua++; bq.push(ve[i].trim() + ' :: ' + e.message) }
          for (let i = 2, tr = 0; i < ve.length; i += 2) { const a = gt[tr], b = gt[i]; if (!a) { tr = i; continue } if (!b) continue
            const o = ve.slice(tr + 1, i + 1).filter((_, j) => j % 2 === 0).find((z) => z !== '=') ?? '='
            if (a.n !== b.n) { if (o === '=' && a.n * b.n === 0 && a.v && b.v) { const n = a.n || b.n; tiLe.push([(a.n ? b.v / a.v : a.v / b.v) ** (1 / n), t]) } }
            else if (o === '=') ghi(gan(a.v, b.v), ` (${a.v.toFixed(4)} ≠ ${b.v.toFixed(4)})`)
            else ghi(o === '<' ? a.v < b.v - 1e-9 : o === '>' ? a.v > b.v + 1e-9 : o[1] === 'l' ? a.v <= b.v + 1e-9 : a.v >= b.v - 1e-9, ` (${a.v.toFixed(4)} ; ${b.v.toFixed(4)})`)
            tr = i }
        }
      } catch (e) { if (!(e instanceof La)) throw e; boQua++; bq.push(t + ' :: ' + e.message) }
    }
  }
  for (const [v, t] of tiLe.slice(1)) if (Math.abs(v / tiLe[0][0] - 1) > 5e-3) sai.push(`${t}: số đo không cùng tỉ lệ với ${tiLe[0][1]} (${v.toFixed(3)} / ${tiLe[0][0].toFixed(3)})`)
  return { sai, dat: dat + Math.max(0, tiLe.length - 1), boQua, mien, bq }
}
